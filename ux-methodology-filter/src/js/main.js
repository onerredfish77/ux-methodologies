import { methodologies } from '../data/methodologies.js';
import { filterConfig } from '../data/filterConfig.js';

class UXMethodologyFilter {
    constructor() {
        this.methodologies = methodologies;
        this.filterConfig = filterConfig;
        this.activeFilters = {};
        this.filteredMethodologies = [...methodologies];
        
        this.init();
    }

    init() {
        this.renderFilters();
        this.renderMethodologies();
        this.bindEvents();
        this.updateResultsCount();
    }

    bindEvents() {
        // Clear all filters button
        document.getElementById('clearAllBtn').addEventListener('click', () => {
            this.clearAllFilters();
        });

        // Mobile filter toggle
        document.getElementById('mobileFilterToggle').addEventListener('click', () => {
            this.toggleMobileFilters();
        });

        // Close mobile filters
        document.getElementById('closeMobileFilters').addEventListener('click', () => {
            this.closeMobileFilters();
        });

        // Close mobile filters on overlay click
        document.getElementById('mobileFilterOverlay').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) {
                this.closeMobileFilters();
            }
        });
    }

    renderFilters() {
        const filtersContainer = document.getElementById('filtersContainer');
        const mobileFiltersContainer = document.getElementById('mobileFiltersContainer');
        
        let filtersHTML = '';

        Object.entries(this.filterConfig).forEach(([key, config]) => {
            const filterGroupHTML = `
                <div class="filter-group">
                    <h3>${config.label}</h3>
                    <p>${config.description}</p>
                    <div class="filter-options">
                        ${config.options.map(option => `
                            <div class="filter-option">
                                <input 
                                    type="checkbox" 
                                    id="${key}-${this.sanitizeId(option)}" 
                                    value="${option}"
                                    data-filter-key="${key}"
                                    onchange="methodologyFilter.handleFilterChange(event)"
                                >
                                <label for="${key}-${this.sanitizeId(option)}">${option}</label>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
            filtersHTML += filterGroupHTML;
        });

        filtersContainer.innerHTML = filtersHTML;
        mobileFiltersContainer.innerHTML = filtersHTML;
    }

    sanitizeId(str) {
        return str.toLowerCase().replace(/[^a-z0-9]/g, '-');
    }

    handleFilterChange(event) {
        const filterKey = event.target.dataset.filterKey;
        const filterValue = event.target.value;
        const isChecked = event.target.checked;

        if (!this.activeFilters[filterKey]) {
            this.activeFilters[filterKey] = [];
        }

        if (isChecked) {
            this.activeFilters[filterKey].push(filterValue);
        } else {
            this.activeFilters[filterKey] = this.activeFilters[filterKey].filter(
                value => value !== filterValue
            );
            if (this.activeFilters[filterKey].length === 0) {
                delete this.activeFilters[filterKey];
            }
        }

        // Sync checkboxes between desktop and mobile
        this.syncCheckboxes(filterKey, filterValue, isChecked);

        this.applyFilters();
        this.updateActiveFiltersCount();
    }

    syncCheckboxes(filterKey, filterValue, isChecked) {
        const desktopCheckbox = document.querySelector(`#filtersContainer input[data-filter-key="${filterKey}"][value="${filterValue}"]`);
        const mobileCheckbox = document.querySelector(`#mobileFiltersContainer input[data-filter-key="${filterKey}"][value="${filterValue}"]`);
        
        if (desktopCheckbox) desktopCheckbox.checked = isChecked;
        if (mobileCheckbox) mobileCheckbox.checked = isChecked;
    }

    applyFilters() {
        if (Object.keys(this.activeFilters).length === 0) {
            this.filteredMethodologies = [...this.methodologies];
        } else {
            this.filteredMethodologies = this.methodologies.filter(methodology => {
                return Object.entries(this.activeFilters).every(([filterKey, filterValues]) => {
                    return filterValues.some(filterValue => 
                        methodology.filters[filterKey] && 
                        methodology.filters[filterKey].includes(filterValue)
                    );
                });
            });
        }

        this.renderMethodologies();
        this.updateResultsCount();
    }

    renderMethodologies() {
        const methodologyGrid = document.getElementById('methodologyGrid');
        const emptyState = document.getElementById('emptyState');

        if (this.filteredMethodologies.length === 0) {
            methodologyGrid.style.display = 'none';
            emptyState.style.display = 'block';
            return;
        }

        methodologyGrid.style.display = 'grid';
        emptyState.style.display = 'none';

        const methodologiesHTML = this.filteredMethodologies.map(methodology => `
            <div class="methodology-card" data-methodology-id="${methodology.id}">
                <h3>${methodology.name}</h3>
                <p>${methodology.description}</p>
                <div class="methodology-tags">
                    ${this.getMethodologyTags(methodology).map(tag => 
                        `<span class="methodology-tag">${tag}</span>`
                    ).join('')}
                </div>
            </div>
        `).join('');

        methodologyGrid.innerHTML = methodologiesHTML;
    }

    getMethodologyTags(methodology) {
        const tags = [];
        
        // Add timeline tag
        if (methodology.filters.timeline && methodology.filters.timeline.length > 0) {
            tags.push(methodology.filters.timeline[0]);
        }
        
        // Add team size tag
        if (methodology.filters.teamSize && methodology.filters.teamSize.length > 0) {
            tags.push(methodology.filters.teamSize[0]);
        }
        
        // Add primary goal tag
        if (methodology.filters.primaryGoal && methodology.filters.primaryGoal.length > 0) {
            tags.push(methodology.filters.primaryGoal[0]);
        }

        return tags.slice(0, 3); // Limit to 3 tags
    }

    updateResultsCount() {
        const resultsCount = document.getElementById('resultsCount');
        const count = this.filteredMethodologies.length;
        const methodologyText = count === 1 ? 'methodology' : 'methodologies';
        resultsCount.textContent = `${count} ${methodologyText} match your criteria`;
    }

    updateActiveFiltersCount() {
        const activeFiltersCount = document.getElementById('activeFiltersCount');
        const clearAllBtn = document.getElementById('clearAllBtn');
        
        const totalActiveFilters = Object.values(this.activeFilters).reduce(
            (total, filters) => total + filters.length, 0
        );

        const filterText = totalActiveFilters === 1 ? 'filter' : 'filters';
        activeFiltersCount.textContent = `${totalActiveFilters} ${filterText} active`;
        
        clearAllBtn.disabled = totalActiveFilters === 0;
    }

    clearAllFilters() {
        this.activeFilters = {};
        
        // Uncheck all checkboxes
        document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
            checkbox.checked = false;
        });

        this.applyFilters();
        this.updateActiveFiltersCount();
    }

    toggleMobileFilters() {
        const overlay = document.getElementById('mobileFilterOverlay');
        overlay.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    closeMobileFilters() {
        const overlay = document.getElementById('mobileFilterOverlay');
        overlay.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Initialize the application
const methodologyFilter = new UXMethodologyFilter();

// Make it globally accessible for event handlers
window.methodologyFilter = methodologyFilter;

// Global function for clearing filters (used in empty state)
window.clearAllFilters = () => {
    methodologyFilter.clearAllFilters();
};

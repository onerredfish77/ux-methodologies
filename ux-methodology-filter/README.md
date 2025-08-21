# UX Methodology Selector

An interactive web application that helps organizations select appropriate UX methodologies based on their specific context, constraints, and goals.

## Features

- **20 UX Methodologies**: Comprehensive database of methodologies from Design Thinking to A/B Testing
- **10 Filter Categories**: Filter by maturity, timeline, team size, budget, and more
- **Real-time Filtering**: Results update instantly as filters are applied
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Accessibility**: WCAG 2.1 AA compliant

## Project Status

✅ **ALL PHASES COMPLETED**
- [x] Phase 1: Project Setup and Structure
- [x] Phase 2: Data Implementation
- [x] Phase 3: HTML Structure
- [x] Phase 4: CSS Styling
- [x] Phase 5: JavaScript Implementation
- [x] Phase 6: Testing and Quality Assurance
- [x] Phase 7: Deployment and Documentation

## Project Structure

```
ux-methodology-filter/
├── index.html                    # Main application file
├── package.json                  # Project configuration
├── README.md                     # This file
├── testing-checklist.md          # QA testing checklist
├── user-testing-script.md        # User testing scenarios
├── deployment-guide.md           # Deployment instructions
└── src/
    ├── data/
    │   ├── methodologies.js       # 20 UX methodologies database
    │   └── filterConfig.js        # Filter configuration
    ├── js/
    │   └── main.js               # Main application logic
    └── styles/
        └── main.css              # Complete styling
```

## Technology Stack

- **HTML5, CSS3, JavaScript (ES6+)** - Core technologies
- **CSS Grid and Flexbox** - Layout systems
- **ES6 Modules** - Code organization
- **No backend required** - Client-side only application

## Usage

1. Visit the application in your browser
2. Select filters that match your project context
3. Browse the filtered methodology cards
4. Click "Clear All" to reset filters

## Filter Categories

- Organization Maturity Level
- Timeline Available  
- Team Size & Resources
- Project Phase
- Primary Goal
- Organizational Structure
- Budget/Resource Constraints
- User Access/Availability
- Risk Tolerance
- Stakeholder Involvement Level

## Development

To run locally:
```bash
# Navigate to project directory
cd ux-methodology-filter

# Start local server (Python 3)
python -m http.server 8000

# Or use any other local server
# Visit http://localhost:8000
```

## Testing

Use the provided testing documentation:
- `testing-checklist.md` - Comprehensive QA checklist
- `user-testing-script.md` - User testing scenarios

## Deployment

See `deployment-guide.md` for detailed deployment instructions. The application can be deployed to any static hosting service like Netlify, Vercel, or GitHub Pages.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly using the provided checklists
5. Submit a pull request

## License

MIT License

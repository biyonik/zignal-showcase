# Zignal Showcase

Showcase application demonstrating [Zignal](https://github.com/biyonik/zignal) form library capabilities.

## Features Demonstrated

- **Form Gallery**: All form field types with Native HTML and Angular Material adapters
- **User Registration**: Conditional fields, validation rules, async validation
- **E-Commerce Checkout**: Multi-step form wizard with payment options

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
ng serve

# Open browser at http://localhost:4200
```

## Zignal Library Features

- ⚡ **Signal-First Architecture** - Built with Angular Signals
- 🔒 **Zod Validation** - Type-safe schema validation
- 🎨 **UI Adapters** - Native HTML or Angular Material
- 📦 **Schema-Driven** - Declarative form definitions
- 🔄 **Repeating Sections** - Dynamic arrays
- 👁️ **Conditional Fields** - Expression-based visibility

## Project Structure

```
src/
├── app/
│   ├── pages/
│   │   ├── home.component.ts      # Landing page
│   │   ├── forms.component.ts     # Form gallery
│   │   ├── registration.component.ts
│   │   └── checkout.component.ts
│   ├── app.component.ts
│   └── app.routes.ts
├── libs/
│   └── zignal/                    # Zignal library (built)
└── styles.scss
```

## License

MIT

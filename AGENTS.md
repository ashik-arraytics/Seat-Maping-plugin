# AGENTS.md - Seat Mapping Plugin

## Overview

This is a WordPress plugin for visual seat mapping and table reservations. It uses React for the frontend/admin interfaces with Konva for canvas-based seat rendering, and WordPress REST API for data persistence.

## Project Structure

```
seat-mapping-plugin/
├── src/
│   ├── admin/           # Admin React components and hooks
│   │   ├── index.js
│   │   ├── components/
│   │   └── hooks/
│   │       └── useCanvasManager.js
│   └── frontend/        # Frontend React components and hooks
│       ├── index.js
│       ├── components/
│       └── hooks/
│           └── useBookingManager.js
├── assets/js/           # Compiled JavaScript (built by webpack)
├── includes/            # PHP includes
├── templates/           # PHP templates
└── seat-mapping-plugin.php  # Main plugin file
```

## Build/Lint/Test Commands

### Build Commands

```bash
# Install dependencies
npm install

# Development mode with hot reload
npm run start
# or
npm run dev

# Production build
npm run build
```

### Lint Commands

```bash
# Lint JavaScript files
npm run lint:js

# Lint CSS/SCSS files
npm run lint:css

# Format code (if Prettier is configured)
npx prettier --write "src/**/*.js"
```

### Testing

**No test framework is currently configured.** To add tests:

```bash
# Install Jest and React Testing Library
npm install --save-dev jest @testing-library/react @testing-library/jest-dom jest-environment-jsdom

# Add to package.json scripts:
# "test": "jest",
# "test:watch": "jest --watch",
# "test:coverage": "jest --coverage"
```

To run a single test file (once configured):
```bash
npm test -- --testPathPattern=useBookingManager
# or
npm test -- path/to/test/file.test.js
```

## Code Style Guidelines

### General Principles

- Use WordPress packages (`@wordpress/element`, `@wordpress/api-fetch`, `@wordpress/i18n`)
- Follow WordPress JavaScript coding standards
- Use functional components with hooks (no class components)
- Use ESLint with WordPress config

### JavaScript/React

#### Imports

```javascript
// WordPress packages first (alphabetical within group)
import { useState, useCallback } from 'react';
import apiFetch from '@wordpress/api-fetch';
import { __ } from '@wordpress/i18n';

// Then local imports
import SeatBookingInterface from './components/SeatBookingInterface';
import { useBookingManager } from './hooks/useBookingManager';
```

#### Naming Conventions

- **Files**: kebab-case (e.g., `use-booking-manager.js`, `seat-booking-interface.js`)
- **Components**: PascalCase (e.g., `SeatBookingInterface`, `BookingsManager`)
- **Hooks**: camelCase with "use" prefix (e.g., `useBookingManager`, `useCanvasManager`)
- **Constants**: SCREAMING_SNAKE_CASE (e.g., `SEAT_MAPPING_PLUGIN_VERSION`)
- **Variables/Functions**: camelCase
- **CSS Classes**: kebab-case

#### Component Structure

```javascript
import { useState, useCallback } from 'react';
import apiFetch from '@wordpress/api-fetch';

export const ComponentName = ({ prop1, prop2 }) => {
    const [state, setState] = useState(null);

    const handleAction = useCallback(() => {
        // implementation
    }, [dependencies]);

    return (
        <div className="component-name">
            {/* JSX */}
        </div>
    );
};
```

#### State Management

- Use `useState` for local component state
- Use `useCallback` for functions passed as props or dependencies
- Use `useRef` for mutable values that don't trigger re-renders
- Custom hooks for shared logic (always return object with named properties)

#### Error Handling

```javascript
const fetchData = useCallback(async () => {
    try {
        const response = await apiFetch({ path: '/seatmap/v1/endpoint' });
        if (response.success) {
            setData(response.data);
        } else {
            throw new Error(response.message || 'Operation failed');
        }
    } catch (error) {
        console.error('Error description:', error);
        throw error; // Re-throw for callers to handle
    }
}, [dependencies]);
```

#### WordPress REST API

- Use `@wordpress/api-fetch` for all API calls
- Endpoint prefix: `/seatmap/v1/`
- Use proper permission callbacks
- Return `rest_ensure_response()` for responses

### PHP

#### File Header

```php
<?php
/**
 * Plugin Name: Seat Mapping Plugin
 * Description: A WordPress plugin for creating visual seat maps.
 * Version: 1.0.0
 * Author: Your Name
 * License: GPL v2 or later
 * Text Domain: seat-mapping-plugin
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}
```

#### Naming Conventions

- **Classes**: PascalCase (e.g., `SeatMappingPlugin`)
- **Methods**: camelCase
- **Constants**: SCREAMING_SNAKE_CASE
- **Hooks/Filters**: lowercase with underscores (e.g., `seat_mapping_before_save`)

#### WordPress Integration

- Use proper hook priorities (default 10)
- Register REST routes in `rest_api_init`
- Use `$this` for method calls in classes
- Nonce verification for AJAX/admin operations
- Use `wp_localize_script` for passing data to JS

### CSS/SCSS

- Use kebab-case for class names
- Follow BEM-like naming for complex components
- Use CSS custom properties for colors (defined in colorSettings)
- Target element class names, not IDs (for reusability)

## WordPress REST API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/seatmap/v1/layout` | Get room layout | Public |
| POST | `/seatmap/v1/layout` | Save room layout | Admin |
| POST | `/seatmap/v1/book` | Create booking | Public |
| GET | `/seatmap/v1/bookings` | Get bookings | Public |

## Common Development Tasks

### Adding a New REST Endpoint

1. Add route in `register_rest_routes()` method
2. Implement callback method
3. Add permission check
4. Test with cURL or Postman

### Adding a New Admin Page

1. Add menu item in `add_admin_menu()`
2. Create page callback method
3. Add React component in `src/admin/components/`
4. Register in webpack entry if new bundle needed

### Adding a New Frontend Feature

1. Create React component in `src/frontend/components/`
2. Add hook logic in `src/frontend/hooks/`
3. Import and use in main entry point
4. Build and test on demo page

## Additional Notes

- This is a WordPress plugin - follow WordPress coding standards
- The plugin creates a custom post type `seat_booking` for storing bookings
- Layouts are stored in WordPress options with key pattern `seat_mapping_layout_{room_id}`
- Build output goes to `assets/js/` directory

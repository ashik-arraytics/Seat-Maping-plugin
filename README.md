# Seat Mapping Plugin

A WordPress plugin for creating visual seat maps and managing table reservations using React + Konva.

## Features

### Admin Features (Seat Map Builder)

- **Canvas Setup**: Define room dimensions and upload background images
- **Table Properties**: Configure table name, layout (Round/Square/Horizontal/Vertical), and seat capacity
- **Canvas Interactions**: Drag & drop tables, resize, rotate, and delete tables
- **Color Settings**: Define global colors for different seat statuses
- **Save Layout**: Save entire canvas state as JSON in WordPress database
- **Undo/Redo**: Manage canvas changes with history

### Frontend Features (Seat Booking UI)

- **Interactive Seat Map**: Render seat map with tables and seats
- **Real-time Availability**: Show seat availability with color coding
- **Booking Form**: Customer information and date/time selection
- **Seat Selection**: Click to select/deselect seats
- **Booking Management**: View and manage reservations

## Installation

1. Upload the plugin folder to `/wp-content/plugins/`
2. Activate the plugin through the 'Plugins' menu in WordPress
3. Install dependencies:
   ```bash
   cd /wp-content/plugins/seat-mapping-plugin
   npm install
   ```
4. Build the assets:
   ```bash
   npm run build
   ```

## Usage

### Admin Dashboard

1. Go to **Seat Mapping** in your WordPress admin menu
2. Use the **Seat Map Builder** to create your layout:

   - Set room dimensions
   - Add tables with different layouts
   - Configure colors for different seat statuses
   - Save your layout

3. Use the **Bookings** page to manage reservations

### Frontend Integration

Add the seat booking interface to any page or post using the shortcode:

```
[seat_booking room_id="default" width="100%" height="600px"]
```

**Shortcode Parameters:**

- `room_id`: The room identifier (default: "default")
- `width`: Container width (default: "100%")
- `height`: Container height (default: "600px")

### REST API Endpoints

The plugin provides the following REST API endpoints:

- `GET /wp-json/seatmap/v1/layout?room_id={id}` - Get layout data
- `POST /wp-json/seatmap/v1/layout` - Save layout data
- `POST /wp-json/seatmap/v1/book` - Create a booking
- `GET /wp-json/seatmap/v1/bookings` - Get bookings

## Data Structure

### Layout Data

```json
{
	"room": {
		"id": "room_1",
		"name": "Main Dining Hall",
		"width": 1200,
		"height": 800,
		"backgroundImage": ""
	},
	"colorSettings": {
		"available": "#3B82F6",
		"booked": "#FF6644",
		"reserved": "#AEAB00",
		"outOfService": "#9E9E9E",
		"selected": "#18CA75"
	},
	"tables": [
		{
			"id": "T1",
			"name": "Table 1",
			"layout": "round",
			"capacity": 6,
			"position": { "x": 200, "y": 150 },
			"rotation": 0,
			"status": "available",
			"seats": [
				{
					"id": "T1-S1",
					"position": { "x": 180, "y": 120 },
					"status": "available"
				}
			]
		}
	]
}
```

### Booking Data

```json
{
	"user": {
		"name": "John Doe",
		"email": "john@example.com",
		"phone": "+123456789"
	},
	"reservation": {
		"roomId": "room_1",
		"tableId": "T1",
		"seats": ["T1-S1", "T1-S2"],
		"datetime": "2025-10-02T19:30:00",
		"status": "pending"
	}
}
```

## Development

### Building Assets

For development:

```bash
npm run start
```

For production:

```bash
npm run build
```

### File Structure

```
seat-mapping-plugin/
├── src/
│   ├── admin/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── index.js
│   └── frontend/
│       ├── components/
│       ├── hooks/
│       └── index.js
├── assets/
│   ├── css/
│   └── js/
├── includes/
│   └── shortcode.php
├── seat-mapping-plugin.php
├── package.json
└── webpack.config.js
```

## Requirements

- WordPress 5.0+
- PHP 7.4+
- Node.js 14+
- Modern browser with JavaScript enabled

## License

GPL v2 or later

## Support

For support and feature requests, please contact the plugin developer.

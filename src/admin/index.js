import { render } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import SeatMapBuilder from './components/SeatMapBuilder';
import BookingsManager from './components/BookingsManager';

// Get the current page from the URL
const currentPage = window.location.href.includes('seat-mapping-bookings') ? 'bookings' : 'builder';

const App = () => {
    if (currentPage === 'bookings') {
        return <BookingsManager />;
    }
    
    return <SeatMapBuilder />;
};

// Render the app
const container = document.getElementById('seat-mapping-admin') || document.getElementById('seat-mapping-bookings');
if (container) {
    render(<App />, container);
}


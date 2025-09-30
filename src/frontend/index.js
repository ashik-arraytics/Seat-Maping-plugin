import { render } from '@wordpress/element';
import SeatBookingInterface from './components/SeatBookingInterface';

// Find all seat booking containers on the page
const containers = document.querySelectorAll('.seat-booking-container');

containers.forEach(container => {
    const roomId = container.dataset.roomId || 'default';
    render(<SeatBookingInterface roomId={roomId} />, container);
});


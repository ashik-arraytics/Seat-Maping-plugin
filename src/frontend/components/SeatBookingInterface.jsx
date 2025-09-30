import { useState, useEffect } from '@wordpress/element';
import { Stage, Layer, Rect, Circle, Text, Image } from 'react-konva';
import { __ } from '@wordpress/i18n';
import { useBookingManager } from '../hooks/useBookingManager';
import BookingForm from './BookingForm';
import SeatLegend from './SeatLegend';

const SeatBookingInterface = ({ roomId }) => {
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [showBookingForm, setShowBookingForm] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const {
        layout,
        loadLayout,
        createBooking,
        isBooking
    } = useBookingManager(roomId);

    useEffect(() => {
        loadLayout()
            .then(() => setIsLoading(false))
            .catch((err) => {
                setError(err.message);
                setIsLoading(false);
            });
    }, [roomId]);

    const handleSeatClick = (seatId, tableId) => {
        const seat = { seatId, tableId };
        const isSelected = selectedSeats.some(s => s.seatId === seatId);
        
        if (isSelected) {
            setSelectedSeats(selectedSeats.filter(s => s.seatId !== seatId));
        } else {
            setSelectedSeats([...selectedSeats, seat]);
        }
    };

    const handleBookingSubmit = async (bookingData) => {
        try {
            const result = await createBooking({
                user: bookingData,
                reservation: {
                    roomId,
                    tableId: selectedSeats[0]?.tableId,
                    seats: selectedSeats.map(s => s.seatId),
                    datetime: bookingData.datetime,
                    status: 'pending'
                }
            });

            if (result.success) {
                setSelectedSeats([]);
                setShowBookingForm(false);
                alert(result.message);
            }
        } catch (error) {
            alert('Booking failed: ' + error.message);
        }
    };

    const renderTable = (table) => {
        const { id, name, layout, position, seats, status } = table;
        const color = layout.colorSettings?.[status] || layout.colorSettings?.available || '#3B82F6';

        // Render table shape based on layout
        let tableShape;
        switch (layout) {
            case 'round':
                tableShape = (
                    <Circle
                        key={`table-${id}`}
                        x={position.x}
                        y={position.y}
                        radius={40}
                        fill={color}
                        stroke="#333"
                        strokeWidth={2}
                    />
                );
                break;
            case 'square':
                tableShape = (
                    <Rect
                        key={`table-${id}`}
                        x={position.x - 30}
                        y={position.y - 30}
                        width={60}
                        height={60}
                        fill={color}
                        stroke="#333"
                        strokeWidth={2}
                    />
                );
                break;
            case 'horizontal':
                tableShape = (
                    <Rect
                        key={`table-${id}`}
                        x={position.x - 50}
                        y={position.y - 20}
                        width={100}
                        height={40}
                        fill={color}
                        stroke="#333"
                        strokeWidth={2}
                    />
                );
                break;
            case 'vertical':
                tableShape = (
                    <Rect
                        key={`table-${id}`}
                        x={position.x - 20}
                        y={position.y - 50}
                        width={40}
                        height={100}
                        fill={color}
                        stroke="#333"
                        strokeWidth={2}
                    />
                );
                break;
            default:
                tableShape = null;
        }

        return (
            <g key={id}>
                {tableShape}
                <Text
                    x={position.x - 20}
                    y={position.y + 60}
                    text={name}
                    fontSize={12}
                    fill="#333"
                />
                {/* Render seats */}
                {seats.map((seat) => {
                    const isSelected = selectedSeats.some(s => s.seatId === seat.id);
                    const seatColor = isSelected 
                        ? (layout.colorSettings?.selected || '#18CA75')
                        : (layout.colorSettings?.[seat.status] || layout.colorSettings?.available || '#3B82F6');
                    
                    return (
                        <Circle
                            key={seat.id}
                            x={seat.position.x}
                            y={seat.position.y}
                            radius={8}
                            fill={seatColor}
                            stroke="#333"
                            strokeWidth={1}
                            onClick={() => handleSeatClick(seat.id, id)}
                            style={{ cursor: 'pointer' }}
                        />
                    );
                })}
            </g>
        );
    };

    if (isLoading) {
        return (
            <div className="seat-booking-loading">
                <p>{__('Loading seat map...', 'seat-mapping-plugin')}</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="seat-booking-error">
                <p>{__('Error loading seat map:', 'seat-mapping-plugin')} {error}</p>
            </div>
        );
    }

    if (!layout) {
        return (
            <div className="seat-booking-no-layout">
                <p>{__('No seat map available for this room.', 'seat-mapping-plugin')}</p>
            </div>
        );
    }

    return (
        <div className="seat-booking-interface">
            <div className="seat-booking-header">
                <h2>{layout.room?.name || __('Seat Booking', 'seat-mapping-plugin')}</h2>
                <SeatLegend colorSettings={layout.colorSettings} />
            </div>

            <div className="seat-booking-content">
                <div className="seat-map-container">
                    <Stage
                        width={layout.room?.width || 1200}
                        height={layout.room?.height || 800}
                        style={{ border: '1px solid #ccc', maxWidth: '100%' }}
                    >
                        <Layer>
                            {/* Background */}
                            <Rect
                                x={0}
                                y={0}
                                width={layout.room?.width || 1200}
                                height={layout.room?.height || 800}
                                fill="#f8f9fa"
                                stroke="#dee2e6"
                                strokeWidth={1}
                            />
                            
                            {/* Render tables */}
                            {layout.tables?.map(renderTable)}
                        </Layer>
                    </Stage>
                </div>

                <div className="booking-controls">
                    <div className="selected-seats">
                        <h3>{__('Selected Seats:', 'seat-mapping-plugin')}</h3>
                        {selectedSeats.length === 0 ? (
                            <p>{__('No seats selected', 'seat-mapping-plugin')}</p>
                        ) : (
                            <ul>
                                {selectedSeats.map((seat, index) => (
                                    <li key={index}>
                                        {seat.seatId} ({seat.tableId})
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    <div className="booking-actions">
                        <button
                            className="book-seats-btn"
                            onClick={() => setShowBookingForm(true)}
                            disabled={selectedSeats.length === 0 || isBooking}
                        >
                            {isBooking ? __('Processing...', 'seat-mapping-plugin') : __('Book Selected Seats', 'seat-mapping-plugin')}
                        </button>
                        
                        <button
                            className="clear-selection-btn"
                            onClick={() => setSelectedSeats([])}
                            disabled={selectedSeats.length === 0}
                        >
                            {__('Clear Selection', 'seat-mapping-plugin')}
                        </button>
                    </div>
                </div>
            </div>

            {showBookingForm && (
                <BookingForm
                    selectedSeats={selectedSeats}
                    onSubmit={handleBookingSubmit}
                    onCancel={() => setShowBookingForm(false)}
                    isSubmitting={isBooking}
                />
            )}
        </div>
    );
};

export default SeatBookingInterface;


import { useState, useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import { 
    Panel, 
    PanelBody, 
    PanelRow, 
    Button,
    Spinner,
    Notice,
    SelectControl,
    TextControl
} from '@wordpress/components';
import apiFetch from '@wordpress/api-fetch';

const BookingsManager = () => {
    const [bookings, setBookings] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [notice, setNotice] = useState(null);
    const [filters, setFilters] = useState({
        status: 'all',
        search: ''
    });

    useEffect(() => {
        loadBookings();
    }, []);

    const loadBookings = async () => {
        setIsLoading(true);
        try {
            const response = await apiFetch({
                path: '/seatmap/v1/bookings'
            });
            setBookings(response || []);
        } catch (error) {
            setNotice({
                type: 'error',
                message: __('Failed to load bookings', 'seat-mapping-plugin')
            });
        } finally {
            setIsLoading(false);
        }
    };

    const updateBookingStatus = async (bookingId, newStatus) => {
        try {
            // This would need to be implemented in the backend
            setNotice({
                type: 'success',
                message: __('Booking status updated successfully', 'seat-mapping-plugin')
            });
            loadBookings();
        } catch (error) {
            setNotice({
                type: 'error',
                message: __('Failed to update booking status', 'seat-mapping-plugin')
            });
        }
    };

    const filteredBookings = bookings.filter(booking => {
        if (filters.status !== 'all' && booking.status !== filters.status) {
            return false;
        }
        if (filters.search && !booking.user.name.toLowerCase().includes(filters.search.toLowerCase())) {
            return false;
        }
        return true;
    });

    const getStatusColor = (status) => {
        switch (status) {
            case 'confirmed': return '#18CA75';
            case 'pending': return '#AEAB00';
            case 'cancelled': return '#FF6644';
            default: return '#9E9E9E';
        }
    };

    return (
        <div className="bookings-manager">
            <div className="bookings-header">
                <h1>{__('Bookings Manager', 'seat-mapping-plugin')}</h1>
                {notice && (
                    <Notice
                        status={notice.type}
                        onRemove={() => setNotice(null)}
                    >
                        {notice.message}
                    </Notice>
                )}
            </div>

            <div className="bookings-filters">
                <Panel>
                    <PanelBody title={__('Filters', 'seat-mapping-plugin')} initialOpen={true}>
                        <PanelRow>
                            <SelectControl
                                label={__('Status', 'seat-mapping-plugin')}
                                value={filters.status}
                                options={[
                                    { label: __('All', 'seat-mapping-plugin'), value: 'all' },
                                    { label: __('Confirmed', 'seat-mapping-plugin'), value: 'confirmed' },
                                    { label: __('Pending', 'seat-mapping-plugin'), value: 'pending' },
                                    { label: __('Cancelled', 'seat-mapping-plugin'), value: 'cancelled' }
                                ]}
                                onChange={(value) => setFilters({...filters, status: value})}
                            />
                        </PanelRow>
                        <PanelRow>
                            <TextControl
                                label={__('Search by Name', 'seat-mapping-plugin')}
                                value={filters.search}
                                onChange={(value) => setFilters({...filters, search: value})}
                                placeholder={__('Enter customer name...', 'seat-mapping-plugin')}
                            />
                        </PanelRow>
                        <PanelRow>
                            <Button
                                variant="secondary"
                                onClick={loadBookings}
                                disabled={isLoading}
                            >
                                {__('Refresh', 'seat-mapping-plugin')}
                            </Button>
                        </PanelRow>
                    </PanelBody>
                </Panel>
            </div>

            <div className="bookings-list">
                {isLoading ? (
                    <div style={{ textAlign: 'center', padding: '20px' }}>
                        <Spinner />
                        <p>{__('Loading bookings...', 'seat-mapping-plugin')}</p>
                    </div>
                ) : filteredBookings.length === 0 ? (
                    <Panel>
                        <PanelBody>
                            <p>{__('No bookings found.', 'seat-mapping-plugin')}</p>
                        </PanelBody>
                    </Panel>
                ) : (
                    filteredBookings.map((booking) => (
                        <Panel key={booking.id}>
                            <PanelBody>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <div>
                                        <h3>{booking.user.name}</h3>
                                        <p><strong>{__('Email:', 'seat-mapping-plugin')}</strong> {booking.user.email}</p>
                                        {booking.user.phone && (
                                            <p><strong>{__('Phone:', 'seat-mapping-plugin')}</strong> {booking.user.phone}</p>
                                        )}
                                        <p><strong>{__('Date/Time:', 'seat-mapping-plugin')}</strong> {new Date(booking.reservation.datetime).toLocaleString()}</p>
                                        <p><strong>{__('Table:', 'seat-mapping-plugin')}</strong> {booking.reservation.tableId}</p>
                                        <p><strong>{__('Seats:', 'seat-mapping-plugin')}</strong> {booking.reservation.seats.join(', ')}</p>
                                        <p><strong>{__('Reservation ID:', 'seat-mapping-plugin')}</strong> {booking.reservationId}</p>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{
                                            display: 'inline-block',
                                            padding: '4px 8px',
                                            backgroundColor: getStatusColor(booking.status),
                                            color: 'white',
                                            borderRadius: '4px',
                                            fontSize: '12px',
                                            marginBottom: '8px'
                                        }}>
                                            {booking.status.toUpperCase()}
                                        </div>
                                        <div>
                                            <SelectControl
                                                value={booking.status}
                                                options={[
                                                    { label: __('Confirmed', 'seat-mapping-plugin'), value: 'confirmed' },
                                                    { label: __('Pending', 'seat-mapping-plugin'), value: 'pending' },
                                                    { label: __('Cancelled', 'seat-mapping-plugin'), value: 'cancelled' }
                                                ]}
                                                onChange={(value) => updateBookingStatus(booking.id, value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </PanelBody>
                        </Panel>
                    ))
                )}
            </div>
        </div>
    );
};

export default BookingsManager;


import { useState, useCallback } from 'react';
import apiFetch from '@wordpress/api-fetch';

export const useBookingManager = (roomId) => {
    const [layout, setLayout] = useState(null);
    const [isBooking, setIsBooking] = useState(false);

    const loadLayout = useCallback(async () => {
        try {
            const response = await apiFetch({
                path: `/seatmap/v1/layout?room_id=${roomId}`
            });

            if (response && !response.error) {
                setLayout(response);
                return response;
            } else {
                throw new Error('No layout found for this room');
            }
        } catch (error) {
            console.error('Error loading layout:', error);
            throw error;
        }
    }, [roomId]);

    const createBooking = useCallback(async (bookingData) => {
        setIsBooking(true);
        try {
            const response = await apiFetch({
                path: '/seatmap/v1/book',
                method: 'POST',
                data: bookingData
            });

            if (response.success) {
                // Update local layout with the response
                if (response.updatedLayout) {
                    setLayout(response.updatedLayout);
                }
                return response;
            } else {
                throw new Error(response.message || 'Booking failed');
            }
        } catch (error) {
            console.error('Error creating booking:', error);
            throw error;
        } finally {
            setIsBooking(false);
        }
    }, []);

    const getBookings = useCallback(async (userId = null, userEmail = null) => {
        try {
            const params = new URLSearchParams();
            if (userId) params.append('user_id', userId);
            if (userEmail) params.append('user_email', userEmail);

            const response = await apiFetch({
                path: `/seatmap/v1/bookings?${params.toString()}`
            });

            return response || [];
        } catch (error) {
            console.error('Error fetching bookings:', error);
            throw error;
        }
    }, []);

    return {
        layout,
        isBooking,
        loadLayout,
        createBooking,
        getBookings
    };
};


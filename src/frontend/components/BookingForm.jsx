import { useState } from 'react';
import { __ } from '@wordpress/i18n';

const BookingForm = ({ selectedSeats, onSubmit, onCancel, isSubmitting }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        datetime: ''
    });

    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = __('Name is required', 'seat-mapping-plugin');
        }

        if (!formData.email.trim()) {
            newErrors.email = __('Email is required', 'seat-mapping-plugin');
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = __('Please enter a valid email', 'seat-mapping-plugin');
        }

        if (!formData.datetime) {
            newErrors.datetime = __('Date and time is required', 'seat-mapping-plugin');
        } else {
            const selectedDate = new Date(formData.datetime);
            const now = new Date();
            if (selectedDate <= now) {
                newErrors.datetime = __('Please select a future date and time', 'seat-mapping-plugin');
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (validateForm()) {
            onSubmit(formData);
        }
    };

    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
        
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors(prev => ({
                ...prev,
                [field]: ''
            }));
        }
    };

    return (
        <div className="booking-form-overlay">
            <div className="booking-form-modal">
                <div className="booking-form-header">
                    <h3>{__('Complete Your Booking', 'seat-mapping-plugin')}</h3>
                    <button 
                        className="close-btn"
                        onClick={onCancel}
                        disabled={isSubmitting}
                    >
                        ×
                    </button>
                </div>

                <div className="booking-form-content">
                    <div className="selected-seats-summary">
                        <h4>{__('Selected Seats:', 'seat-mapping-plugin')}</h4>
                        <ul>
                            {selectedSeats.map((seat, index) => (
                                <li key={index}>
                                    {seat.seatId} ({seat.tableId})
                                </li>
                            ))}
                        </ul>
                    </div>

                    <form onSubmit={handleSubmit} className="booking-form">
                        <div className="form-group">
                            <label htmlFor="name">
                                {__('Full Name', 'seat-mapping-plugin')} *
                            </label>
                            <input
                                type="text"
                                id="name"
                                value={formData.name}
                                onChange={(e) => handleInputChange('name', e.target.value)}
                                className={errors.name ? 'error' : ''}
                                disabled={isSubmitting}
                            />
                            {errors.name && <span className="error-message">{errors.name}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">
                                {__('Email Address', 'seat-mapping-plugin')} *
                            </label>
                            <input
                                type="email"
                                id="email"
                                value={formData.email}
                                onChange={(e) => handleInputChange('email', e.target.value)}
                                className={errors.email ? 'error' : ''}
                                disabled={isSubmitting}
                            />
                            {errors.email && <span className="error-message">{errors.email}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="phone">
                                {__('Phone Number', 'seat-mapping-plugin')}
                            </label>
                            <input
                                type="tel"
                                id="phone"
                                value={formData.phone}
                                onChange={(e) => handleInputChange('phone', e.target.value)}
                                disabled={isSubmitting}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="datetime">
                                {__('Date & Time', 'seat-mapping-plugin')} *
                            </label>
                            <input
                                type="datetime-local"
                                id="datetime"
                                value={formData.datetime}
                                onChange={(e) => handleInputChange('datetime', e.target.value)}
                                className={errors.datetime ? 'error' : ''}
                                disabled={isSubmitting}
                                min={new Date().toISOString().slice(0, 16)}
                            />
                            {errors.datetime && <span className="error-message">{errors.datetime}</span>}
                        </div>

                        <div className="form-actions">
                            <button
                                type="button"
                                onClick={onCancel}
                                className="cancel-btn"
                                disabled={isSubmitting}
                            >
                                {__('Cancel', 'seat-mapping-plugin')}
                            </button>
                            <button
                                type="submit"
                                className="submit-btn"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? __('Processing...', 'seat-mapping-plugin') : __('Confirm Booking', 'seat-mapping-plugin')}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default BookingForm;


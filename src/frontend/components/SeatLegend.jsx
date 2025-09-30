import { __ } from '@wordpress/i18n';

const SeatLegend = ({ colorSettings }) => {
    if (!colorSettings) return null;

    const legendItems = [
        { key: 'available', label: __('Available', 'seat-mapping-plugin') },
        { key: 'booked', label: __('Booked', 'seat-mapping-plugin') },
        { key: 'reserved', label: __('Reserved', 'seat-mapping-plugin') },
        { key: 'outOfService', label: __('Out of Service', 'seat-mapping-plugin') },
        { key: 'selected', label: __('Selected', 'seat-mapping-plugin') }
    ];

    return (
        <div className="seat-legend">
            <h4>{__('Legend', 'seat-mapping-plugin')}</h4>
            <div className="legend-items">
                {legendItems.map((item) => (
                    <div key={item.key} className="legend-item">
                        <div 
                            className="legend-color"
                            style={{ backgroundColor: colorSettings[item.key] || '#ccc' }}
                        ></div>
                        <span className="legend-label">{item.label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SeatLegend;


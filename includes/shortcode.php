<?php
/**
 * Shortcode functionality for Seat Mapping Plugin
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

class SeatMappingShortcode {
    
    public function __construct() {
        add_shortcode('seat_booking', array($this, 'render_seat_booking_shortcode'));
    }
    
    /**
     * Render the seat booking interface shortcode
     * 
     * Usage: [seat_booking room_id="default"]
     * 
     * @param array $atts Shortcode attributes
     * @return string HTML output
     */
    public function render_seat_booking_shortcode($atts) {
        $atts = shortcode_atts(array(
            'room_id' => 'default',
            'width' => '100%',
            'height' => '600px'
        ), $atts, 'seat_booking');
        
        // Enqueue frontend scripts
        wp_enqueue_script('seat-mapping-frontend');
        wp_enqueue_style('seat-mapping-frontend');
        
        // Generate unique container ID
        $container_id = 'seat-booking-' . uniqid();
        
        ob_start();
        ?>
        <div 
            id="<?php echo esc_attr($container_id); ?>" 
            class="seat-booking-container" 
            data-room-id="<?php echo esc_attr($atts['room_id']); ?>"
            style="width: <?php echo esc_attr($atts['width']); ?>; height: <?php echo esc_attr($atts['height']); ?>;"
        >
            <!-- React component will be rendered here -->
        </div>
        <?php
        return ob_get_clean();
    }
}

// Initialize shortcode
new SeatMappingShortcode();


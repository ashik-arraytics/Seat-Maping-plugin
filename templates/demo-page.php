<?php
/**
 * Demo page template for Seat Mapping Plugin
 * 
 * This file can be used as a reference for creating custom page templates
 * that include the seat booking functionality.
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

get_header(); ?>

<div class="container">
    <div class="row">
        <div class="col-12">
            <h1><?php echo esc_html__('Restaurant Seat Booking', 'seat-mapping-plugin'); ?></h1>
            <p><?php echo esc_html__('Select your preferred seats and make a reservation.', 'seat-mapping-plugin'); ?></p>
            
            <!-- Seat Booking Interface -->
            <?php echo do_shortcode('[seat_booking room_id="default" width="100%" height="700px"]'); ?>
            
            <div class="booking-info">
                <h3><?php echo esc_html__('How to Book', 'seat-mapping-plugin'); ?></h3>
                <ol>
                    <li><?php echo esc_html__('Click on available seats to select them', 'seat-mapping-plugin'); ?></li>
                    <li><?php echo esc_html__('Click "Book Selected Seats" button', 'seat-mapping-plugin'); ?></li>
                    <li><?php echo esc_html__('Fill in your details and preferred date/time', 'seat-mapping-plugin'); ?></li>
                    <li><?php echo esc_html__('Confirm your booking', 'seat-mapping-plugin'); ?></li>
                </ol>
                
                <h3><?php echo esc_html__('Seat Status Legend', 'seat-mapping-plugin'); ?></h3>
                <ul>
                    <li><span style="color: #3B82F6;">●</span> <?php echo esc_html__('Available - Ready to book', 'seat-mapping-plugin'); ?></li>
                    <li><span style="color: #FF6644;">●</span> <?php echo esc_html__('Booked - Already reserved', 'seat-mapping-plugin'); ?></li>
                    <li><span style="color: #AEAB00;">●</span> <?php echo esc_html__('Reserved - Temporarily held', 'seat-mapping-plugin'); ?></li>
                    <li><span style="color: #9E9E9E;">●</span> <?php echo esc_html__('Out of Service - Not available', 'seat-mapping-plugin'); ?></li>
                    <li><span style="color: #18CA75;">●</span> <?php echo esc_html__('Selected - Your selection', 'seat-mapping-plugin'); ?></li>
                </ul>
            </div>
        </div>
    </div>
</div>

<style>
.booking-info {
    margin-top: 30px;
    padding: 20px;
    background: #f8f9fa;
    border-radius: 8px;
    border: 1px solid #dee2e6;
}

.booking-info h3 {
    color: #1d2327;
    margin-bottom: 15px;
}

.booking-info ol,
.booking-info ul {
    margin-left: 20px;
}

.booking-info li {
    margin-bottom: 8px;
    line-height: 1.5;
}

.booking-info ul li {
    display: flex;
    align-items: center;
    gap: 8px;
}
</style>

<?php get_footer(); ?>


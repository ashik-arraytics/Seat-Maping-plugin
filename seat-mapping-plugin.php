<?php
/**
 * Plugin Name: Seat Mapping Plugin
 * Plugin URI: https://example.com/seat-mapping-plugin
 * Description: A WordPress plugin for creating visual seat maps and managing table reservations.
 * Version: 1.0.0
 * Author: Your Name
 * License: GPL v2 or later
 * Text Domain: seat-mapping-plugin
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

// Define plugin constants
define('SEAT_MAPPING_PLUGIN_VERSION', '1.0.0');
define('SEAT_MAPPING_PLUGIN_URL', plugin_dir_url(__FILE__));
define('SEAT_MAPPING_PLUGIN_PATH', plugin_dir_path(__FILE__));
define('SEAT_MAPPING_PLUGIN_BASENAME', plugin_basename(__FILE__));

/**
 * Main plugin class
 */
class SeatMappingPlugin {
    
    public function __construct() {
        add_action('init', array($this, 'init'));
        add_action('wp_enqueue_scripts', array($this, 'enqueue_frontend_scripts'));
        add_action('admin_enqueue_scripts', array($this, 'enqueue_admin_scripts'));
        add_action('admin_menu', array($this, 'add_admin_menu'));
        add_action('rest_api_init', array($this, 'register_rest_routes'));
        register_activation_hook(__FILE__, array($this, 'activate'));
        register_deactivation_hook(__FILE__, array($this, 'deactivate'));
    }
    
    public function init() {
        // Load text domain
        load_plugin_textdomain('seat-mapping-plugin', false, dirname(plugin_basename(__FILE__)) . '/languages');
    }
    
    public function enqueue_frontend_scripts() {
        // Enqueue React and ReactDOM from WordPress
        wp_enqueue_script('react');
        wp_enqueue_script('react-dom');
        
        wp_enqueue_script(
            'seat-mapping-frontend',
            SEAT_MAPPING_PLUGIN_URL . 'assets/js/frontend.js',
            array('jquery', 'react', 'react-dom', 'wp-element', 'wp-i18n'),
            SEAT_MAPPING_PLUGIN_VERSION,
            true
        );
        
        wp_enqueue_style(
            'seat-mapping-frontend',
            SEAT_MAPPING_PLUGIN_URL . 'assets/css/frontend.css',
            array(),
            SEAT_MAPPING_PLUGIN_VERSION
        );
        
        // Localize script for AJAX
        wp_localize_script('seat-mapping-frontend', 'seatMappingAjax', array(
            'ajax_url' => admin_url('admin-ajax.php'),
            'rest_url' => rest_url('seatmap/v1/'),
            'nonce' => wp_create_nonce('seat_mapping_nonce')
        ));
    }
    
    public function enqueue_admin_scripts($hook) {
        if (strpos($hook, 'seat-mapping') !== false) {
            // Enqueue React and ReactDOM from WordPress
            wp_enqueue_script('react');
            wp_enqueue_script('react-dom');
            
            wp_enqueue_script(
                'seat-mapping-admin',
                SEAT_MAPPING_PLUGIN_URL . 'assets/js/admin.js',
                array('jquery', 'react', 'react-dom', 'wp-element', 'wp-components', 'wp-i18n'),
                SEAT_MAPPING_PLUGIN_VERSION,
                true
            );
            
            wp_enqueue_style(
                'seat-mapping-admin',
                SEAT_MAPPING_PLUGIN_URL . 'assets/css/admin.css',
                array('wp-components'),
                SEAT_MAPPING_PLUGIN_VERSION
            );
            
            // Localize script
            wp_localize_script('seat-mapping-admin', 'seatMappingAdmin', array(
                'ajax_url' => admin_url('admin-ajax.php'),
                'rest_url' => rest_url('seatmap/v1/'),
                'nonce' => wp_create_nonce('seat_mapping_admin_nonce')
            ));
        }
    }
    
    public function add_admin_menu() {
        add_menu_page(
            __('Seat Mapping', 'seat-mapping-plugin'),
            __('Seat Mapping', 'seat-mapping-plugin'),
            'manage_options',
            'seat-mapping',
            array($this, 'admin_page'),
            'dashicons-layout',
            30
        );
        
        add_submenu_page(
            'seat-mapping',
            __('Seat Map Builder', 'seat-mapping-plugin'),
            __('Seat Map Builder', 'seat-mapping-plugin'),
            'manage_options',
            'seat-mapping',
            array($this, 'admin_page')
        );
        
        add_submenu_page(
            'seat-mapping',
            __('Bookings', 'seat-mapping-plugin'),
            __('Bookings', 'seat-mapping-plugin'),
            'manage_options',
            'seat-mapping-bookings',
            array($this, 'bookings_page')
        );
    }
    
    public function admin_page() {
        echo '<div id="seat-mapping-admin"></div>';
    }
    
    public function bookings_page() {
        echo '<div id="seat-mapping-bookings"></div>';
    }
    
    public function register_rest_routes() {
        register_rest_route('seatmap/v1', '/layout', array(
            'methods' => 'GET',
            'callback' => array($this, 'get_layout'),
            'permission_callback' => '__return_true'
        ));
        
        register_rest_route('seatmap/v1', '/layout', array(
            'methods' => 'POST',
            'callback' => array($this, 'save_layout'),
            'permission_callback' => array($this, 'check_admin_permission')
        ));
        
        register_rest_route('seatmap/v1', '/book', array(
            'methods' => 'POST',
            'callback' => array($this, 'create_booking'),
            'permission_callback' => '__return_true'
        ));
        
        register_rest_route('seatmap/v1', '/bookings', array(
            'methods' => 'GET',
            'callback' => array($this, 'get_bookings'),
            'permission_callback' => '__return_true'
        ));
    }
    
    public function check_admin_permission() {
        return current_user_can('manage_options');
    }
    
    public function get_layout($request) {
        $room_id = $request->get_param('room_id') ?: 'default';
        $layout = get_option('seat_mapping_layout_' . $room_id, null);
        
        if (!$layout) {
            return new WP_Error('no_layout', 'No layout found for this room', array('status' => 404));
        }
        
        return rest_ensure_response(json_decode($layout, true));
    }
    
    public function save_layout($request) {
        $room_id = $request->get_param('room_id') ?: 'default';
        $layout_data = $request->get_json_params();
        
        $result = update_option('seat_mapping_layout_' . $room_id, json_encode($layout_data));
        
        if ($result) {
            return rest_ensure_response(array(
                'success' => true,
                'message' => 'Layout saved successfully'
            ));
        } else {
            return new WP_Error('save_failed', 'Failed to save layout', array('status' => 500));
        }
    }
    
    public function create_booking($request) {
        $booking_data = $request->get_json_params();
        
        // Validate booking data
        if (empty($booking_data['user']['name']) || empty($booking_data['user']['email'])) {
            return new WP_Error('invalid_data', 'Name and email are required', array('status' => 400));
        }
        
        // Check seat availability
        $room_id = $booking_data['reservation']['roomId'];
        $layout = get_option('seat_mapping_layout_' . $room_id, null);
        
        if (!$layout) {
            return new WP_Error('no_layout', 'No layout found for this room', array('status' => 404));
        }
        
        $layout_data = json_decode($layout, true);
        
        // Update seat statuses
        foreach ($booking_data['reservation']['seats'] as $seat_id) {
            foreach ($layout_data['tables'] as &$table) {
                foreach ($table['seats'] as &$seat) {
                    if ($seat['id'] === $seat_id) {
                        if ($seat['status'] !== 'available') {
                            return new WP_Error('seat_unavailable', 'Seat ' . $seat_id . ' is not available', array('status' => 409));
                        }
                        $seat['status'] = 'booked';
                    }
                }
            }
        }
        
        // Save updated layout
        update_option('seat_mapping_layout_' . $room_id, json_encode($layout_data));
        
        // Save booking record
        $booking_id = wp_insert_post(array(
            'post_type' => 'seat_booking',
            'post_status' => 'publish',
            'post_title' => 'Booking for ' . $booking_data['user']['name'],
            'meta_input' => array(
                'booking_data' => json_encode($booking_data),
                'booking_status' => 'confirmed'
            )
        ));
        
        return rest_ensure_response(array(
            'success' => true,
            'message' => 'Your seats have been booked successfully!',
            'reservationId' => 'R' . $booking_id,
            'updatedLayout' => $layout_data
        ));
    }
    
    public function get_bookings($request) {
        $user_id = $request->get_param('user_id');
        $user_email = $request->get_param('user_email');
        
        $args = array(
            'post_type' => 'seat_booking',
            'post_status' => 'publish',
            'posts_per_page' => -1
        );
        
        if ($user_id) {
            $args['author'] = $user_id;
        }
        
        $bookings = get_posts($args);
        $booking_list = array();
        
        foreach ($bookings as $booking) {
            $booking_data = json_decode(get_post_meta($booking->ID, 'booking_data', true), true);
            
            if ($user_email && $booking_data['user']['email'] !== $user_email) {
                continue;
            }
            
            $booking_list[] = array(
                'id' => $booking->ID,
                'reservationId' => 'R' . $booking->ID,
                'user' => $booking_data['user'],
                'reservation' => $booking_data['reservation'],
                'status' => get_post_meta($booking->ID, 'booking_status', true),
                'date' => $booking->post_date
            );
        }
        
        return rest_ensure_response($booking_list);
    }
    
    public function activate() {
        // Create custom post type for bookings
        $this->create_booking_post_type();
        
        // Flush rewrite rules
        flush_rewrite_rules();
    }
    
    public function deactivate() {
        // Flush rewrite rules
        flush_rewrite_rules();
    }
    
    private function create_booking_post_type() {
        register_post_type('seat_booking', array(
            'labels' => array(
                'name' => 'Seat Bookings',
                'singular_name' => 'Seat Booking'
            ),
            'public' => false,
            'show_ui' => true,
            'show_in_menu' => 'seat-mapping',
            'supports' => array('title', 'custom-fields')
        ));
    }
}

// Include shortcode functionality
require_once SEAT_MAPPING_PLUGIN_PATH . 'includes/shortcode.php';

// Initialize the plugin
new SeatMappingPlugin();

<?php

// Debug is enabled only for admin
// define('DEBUG', true);
define('DEBUG', current_user_can('manage_options') ? true : false);

/**
 * Hide errors from screen display on production
 */
if (!defined('DEBUG') || !DEBUG) {
	error_reporting(E_ALL & ~E_NOTICE & ~E_WARNING & ~E_DEPRECATED);
	@ini_set('display_errors', 0);
	@ini_set('log_errors', 1);
}

if (!defined('S_VERSION')) {
	define('S_VERSION', DEBUG ? microtime(true) : '1.0.0');
}



function enqueue_theme_scripts()
{
	if (is_admin()) {
		return;
	}

	// Styles
	wp_enqueue_style(
		'mystyx-fonts',
		get_template_directory_uri() . '/assets/css/fonts.css',
		array(),
		S_VERSION,
		'all'
	);
	wp_enqueue_style(
		'mystyx-styles',
		get_template_directory_uri() . '/assets/css/main.css',
		array(),
		S_VERSION,
		'all'
	);
	wp_enqueue_style(
		'bundle-styles',
		get_template_directory_uri() . '/assets/js/build/styles/vendor.bundle.css',
		array('mystyx-styles'),
		S_VERSION
	);


	// Scripts
	wp_enqueue_script_module(
		'js-vendor-script',
		get_template_directory_uri() . '/assets/js/build/vendor.bundle.js',
		array(),
		S_VERSION
	);
	wp_enqueue_script_module(
		'mystyx-main',
		get_template_directory_uri() . '/assets/js/build/main.bundle.js',
		array('js-vendor-script'),
		S_VERSION,
		array('in_footer' => true)
	);
	wp_enqueue_script_module(
		'mystyx-react',
		get_template_directory_uri() . '/assets/js/build/profile.bundle.js',
		array('js-vendor-script'),
		S_VERSION,
		array('in_footer' => false)
	);
}
add_action('wp_enqueue_scripts', 'enqueue_theme_scripts');

// Yoast
add_theme_support('title-tag');

// Global Script Data Injection
add_action('wp_head', function () {
	echo '
		<script>
			const THEME_DATA = ' . json_encode(array(
			'spriteUrl' => get_theme_file_uri('/assets/images/icons/sprite.svg') . '?v=' . S_VERSION,
			'assetsUrl' => get_template_directory_uri() . '/assets',
			'homeUrl' => home_url(),
		)) . ';
		</script>';
}, 1);

// Edit Page Settings
if (is_admin()) {
	add_filter('use_block_editor_for_post', '__return_false', 10);
	add_theme_support('post-thumbnails');

	// Add MIME Support
	function add_file_types_to_uploads($mimes)
	{
		$mimes['svg'] = 'image/svg+xml';
		return $mimes;
	}
	add_filter('upload_mimes', 'add_file_types_to_uploads');
}

// ACF Custom Fields
require_once get_template_directory() . '/inc/acf-fields.php';

// Custom Post Types (CPT)
require_once get_template_directory() . '/inc/custom-post-types.php';
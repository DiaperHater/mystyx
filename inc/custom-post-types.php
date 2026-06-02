<?php
/**
 * Custom Post Types
 */
function mystyx_test_custom_post_type()
{
  $args = [
    'labels' => [
      'name' => 'Test CPT',
      'singular_name' => 'Test'
    ],
    'public' => true,
    'has_archive' => false,
    'rewrite' => ['slug' => 'test'],
    'menu_icon' => 'dashicons-location',
    'supports' => ['title'],
    'show_in_rest' => true,
  ];
  register_post_type('test', $args);
}
add_action('init', 'mystyx_test_custom_post_type');

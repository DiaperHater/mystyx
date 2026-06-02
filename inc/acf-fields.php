<?php
// Global Fields
function mystyx_add_global_fields_options_page()
{
	if (function_exists('acf_add_options_page')) {

		acf_add_options_page(array(
			'page_title' => 'Global Fields',
			'menu_title' => 'Global Fields',
			'menu_slug' => 'global-fields',
			'position' => '2.2',
			'capability' => 'edit_posts',
			'redirect' => false,
			'icon_url' => 'dashicons-media-spreadsheet',
		));

		acf_add_options_page(array(
			'page_title' => "Global Fields",
			'menu_title' => "Global Fields",
			'menu_slug' => "global-fields",
			'parent_slug' => "global-fields",
		));
	}

}
add_action('acf/init', 'mystyx_add_global_fields_options_page');

function mystyx_global_fields()
{
	if (function_exists('acf_add_local_field_group')) {
		acf_add_local_field_group(array(
			'key' => "global_fields",
			'title' => "Global Fields",
			'fields' => array(
				array(
					'key' => 'global_text',
					'name' => 'global_text',
					'label' => 'Text',
					'type' => 'text',
					'placeholder' => '',
				),
			),
			'location' => array(
				array(
					array(
						'param' => 'options_page',
						'operator' => '==',
						'value' => "global-fields",
					),
				),
			),
		));
	}
}
add_action('acf/init', 'mystyx_global_fields');


// Home Page
function mystyx_home_page()
{
	$front_page_id = get_option('page_on_front');

	// Home Hero
	acf_add_local_field_group(array(
		'key' => 'group_mystyx_hello_world',
		'title' => 'Hello World',
		'menu_order' => 2,
		'fields' => array(
		array(
			'key' => 'hello_world',
			'name' => 'hello_world',
			'label' => 'hello_world',
			'type' => 'text',
			'placeholder' => '',
		),
		),
		'location' => array(
			array(
				array(
					'param' => 'page',
					'operator' => '==',
					'value' => $front_page_id,
				),
			),
		),
	));
}
add_action('acf/init', 'mystyx_home_page');
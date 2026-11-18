<?php
/**
 * Theme customizer settings.
 *
 * @package AventurasDeBeto
 */

defined( 'ABSPATH' ) || exit;

add_action( 'customize_register', function ( $wp_customize ) {
	$wp_customize->add_section( 'beto_footer', [
		'title'       => __( 'Pie de página', 'aventuras-de-beto' ),
		'description' => __( 'Configura el fondo y el texto del copyright. El logo se toma del logo del sitio.', 'aventuras-de-beto' ),
		'priority'    => 160,
	] );

	$wp_customize->add_setting( 'beto_footer_background', [
		'default'           => 0,
		'sanitize_callback' => 'absint',
	] );
	$wp_customize->add_control( new WP_Customize_Media_Control( $wp_customize, 'beto_footer_background', [
		'label'       => __( 'Imagen de fondo', 'aventuras-de-beto' ),
		'description' => __( 'Opcional. Si no eliges una imagen, se mantiene el espacio del pie con fondo crema.', 'aventuras-de-beto' ),
		'section'     => 'beto_footer',
		'mime_type'   => 'image',
	] ) );

	$wp_customize->add_setting( 'beto_footer_copyright', [
		'default'           => __( 'Todos los derechos reservados', 'aventuras-de-beto' ),
		'sanitize_callback' => 'sanitize_text_field',
	] );
	$wp_customize->add_control( 'beto_footer_copyright', [
		'label'   => __( 'Texto de copyright', 'aventuras-de-beto' ),
		'section' => 'beto_footer',
		'type'    => 'text',
	] );
} );

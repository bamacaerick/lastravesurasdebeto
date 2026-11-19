<?php
/**
 * Theme customizer settings.
 *
 * @package TravesurasDeBeto
 */

defined( 'ABSPATH' ) || exit;

add_action( 'customize_register', function ( $wp_customize ) {
	$wp_customize->add_section( 'beto_footer', [
		'title'       => __( 'Pie de página', 'travesuras-de-beto' ),
		'description' => __( 'Configura el fondo y el texto del copyright. El logo se toma del logo del sitio.', 'travesuras-de-beto' ),
		'priority'    => 160,
	] );

	$wp_customize->add_setting( 'beto_footer_background', [
		'default'           => 0,
		'sanitize_callback' => 'absint',
	] );
	$wp_customize->add_control( new WP_Customize_Media_Control( $wp_customize, 'beto_footer_background', [
		'label'       => __( 'Imagen de fondo', 'travesuras-de-beto' ),
		'description' => __( 'Opcional. Si no eliges una imagen, se mantiene el espacio del pie con fondo crema.', 'travesuras-de-beto' ),
		'section'     => 'beto_footer',
		'mime_type'   => 'image',
	] ) );

	$wp_customize->add_setting( 'beto_footer_copyright', [
		'default'           => __( 'Todos los derechos reservados', 'travesuras-de-beto' ),
		'sanitize_callback' => 'sanitize_text_field',
	] );
	$wp_customize->add_control( 'beto_footer_copyright', [
		'label'   => __( 'Texto de copyright', 'travesuras-de-beto' ),
		'section' => 'beto_footer',
		'type'    => 'text',
	] );
} );

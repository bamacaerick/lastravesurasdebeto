<?php
/**
 * Permisos para subir SVG. La limpieza de los archivos la hace el plugin Safe SVG.
 *
 * @package TravesurasDeBeto
 */

defined( 'ABSPATH' ) || exit;

// Safe SVG limpia cada archivo. Sin el plugin activo no se permite subir SVG.
function beto_can_upload_svg( $user = null ) {
	if ( ! class_exists( 'SafeSvg\\safe_svg' ) ) {
		return false;
	}

	return $user ? user_can( $user, 'manage_options' ) : current_user_can( 'manage_options' );
}

// Prioridad alta para decidir después de los filtros del plugin.
add_filter( 'upload_mimes', function ( $mimes, $user = null ) {
	if ( beto_can_upload_svg( $user ) ) {
		$mimes['svg'] = 'image/svg+xml';
	} else {
		unset( $mimes['svg'], $mimes['svgz'] );
	}

	return $mimes;
}, 99, 2 );

add_filter( 'wp_check_filetype_and_ext', function ( $data, $file, $filename ) {
	if ( beto_can_upload_svg() && preg_match( '/\.svg$/i', $filename ) ) {
		$data['ext']  = 'svg';
		$data['type'] = 'image/svg+xml';
	}
	return $data;
}, 10, 3 );

// El plugin admite por defecto a quien pueda subir archivos; aquí solo administradores.
add_filter( 'safe_svg_current_user_can_upload', function ( $can_upload ) {
	return $can_upload && current_user_can( 'manage_options' );
} );

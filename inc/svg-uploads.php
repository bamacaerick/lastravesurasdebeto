<?php
/**
 * Allow safe SVG uploads for block icons.
 *
 * @package TravesurasDeBeto
 */

defined( 'ABSPATH' ) || exit;

/**
 * Get the small set of SVG elements and attributes used by button icons.
 *
 * @return array<string, array<string, bool>>
 */
function beto_allowed_svg_tags() {
	return [
		'svg'      => [ 'xmlns' => true, 'viewbox' => true, 'width' => true, 'height' => true, 'fill' => true, 'stroke' => true, 'stroke-width' => true, 'stroke-linecap' => true, 'stroke-linejoin' => true, 'fill-rule' => true, 'clip-rule' => true, 'role' => true, 'aria-hidden' => true, 'focusable' => true, 'preserveaspectratio' => true ],
		'g'        => [ 'fill' => true, 'stroke' => true, 'stroke-width' => true, 'stroke-linecap' => true, 'stroke-linejoin' => true, 'fill-rule' => true, 'clip-rule' => true, 'transform' => true, 'opacity' => true ],
		'path'     => [ 'd' => true, 'fill' => true, 'stroke' => true, 'stroke-width' => true, 'stroke-linecap' => true, 'stroke-linejoin' => true, 'fill-rule' => true, 'clip-rule' => true, 'transform' => true, 'opacity' => true ],
		'circle'   => [ 'cx' => true, 'cy' => true, 'r' => true, 'fill' => true, 'stroke' => true, 'stroke-width' => true, 'opacity' => true ],
		'ellipse'  => [ 'cx' => true, 'cy' => true, 'rx' => true, 'ry' => true, 'fill' => true, 'stroke' => true, 'stroke-width' => true, 'opacity' => true ],
		'rect'     => [ 'x' => true, 'y' => true, 'width' => true, 'height' => true, 'rx' => true, 'ry' => true, 'fill' => true, 'stroke' => true, 'stroke-width' => true, 'opacity' => true ],
		'line'     => [ 'x1' => true, 'y1' => true, 'x2' => true, 'y2' => true, 'stroke' => true, 'stroke-width' => true, 'stroke-linecap' => true, 'opacity' => true ],
		'polyline' => [ 'points' => true, 'fill' => true, 'stroke' => true, 'stroke-width' => true, 'stroke-linecap' => true, 'stroke-linejoin' => true, 'opacity' => true ],
		'polygon'  => [ 'points' => true, 'fill' => true, 'stroke' => true, 'stroke-width' => true, 'stroke-linecap' => true, 'stroke-linejoin' => true, 'opacity' => true ],
	];
}

/**
 * Limpia el contenido de un SVG con la lista de etiquetas permitidas.
 *
 * @param mixed $contents Contenido original del archivo.
 * @return string|false SVG limpio, o false si no queda un SVG válido.
 */
function beto_sanitize_svg( $contents ) {
	if ( ! is_string( $contents ) || ! preg_match( '/<svg(?:\s|>)/i', $contents ) ) {
		return false;
	}

	$sanitized = wp_kses( $contents, beto_allowed_svg_tags() );

	return preg_match( '/<svg(?:\s|>)/i', $sanitized ) ? $sanitized : false;
}

/**
 * Limpia un SVG antes de que WordPress mueva el archivo a la biblioteca.
 *
 * @param array $file Datos del archivo subido.
 * @return array
 */
function beto_sanitize_svg_file( $file ) {
	if ( ! isset( $file['name'] ) || ! preg_match( '/\.svg$/i', $file['name'] ) ) {
		return $file;
	}

	$contents  = isset( $file['tmp_name'] ) && is_readable( $file['tmp_name'] ) ? file_get_contents( $file['tmp_name'] ) : false;
	$sanitized = beto_sanitize_svg( $contents );

	if ( false === $sanitized || false === file_put_contents( $file['tmp_name'], $sanitized ) ) {
		$file['error'] = __( 'No se pudo limpiar el SVG para subirlo de forma segura.', 'travesuras-de-beto' );
	}

	return $file;
}

// Subidas desde el formulario y subidas "sideload" (API REST, importaciones).
add_filter( 'wp_handle_upload_prefilter', 'beto_sanitize_svg_file' );
add_filter( 'wp_handle_sideload_prefilter', 'beto_sanitize_svg_file' );

// Subidas que escriben el contenido directamente (XML-RPC).
add_filter( 'wp_upload_bits', function ( $upload ) {
	if ( ! is_array( $upload ) || ! isset( $upload['name'] ) || ! preg_match( '/\.svg$/i', $upload['name'] ) ) {
		return $upload;
	}

	$sanitized = beto_sanitize_svg( $upload['bits'] ?? false );
	if ( false === $sanitized ) {
		return __( 'No se pudo limpiar el SVG para subirlo de forma segura.', 'travesuras-de-beto' );
	}

	$upload['bits'] = $sanitized;
	return $upload;
} );

// Solo quienes administran el sitio pueden subir SVG.
add_filter( 'upload_mimes', function ( $mimes, $user = null ) {
	$allowed = $user ? user_can( $user, 'manage_options' ) : current_user_can( 'manage_options' );

	if ( $allowed ) {
		$mimes['svg'] = 'image/svg+xml';
	} else {
		unset( $mimes['svg'] );
	}

	return $mimes;
}, 10, 2 );

add_filter( 'wp_check_filetype_and_ext', function ( $data, $file, $filename ) {
	if ( current_user_can( 'manage_options' ) && preg_match( '/\.svg$/i', $filename ) ) {
		$data['ext']  = 'svg';
		$data['type'] = 'image/svg+xml';
	}
	return $data;
}, 10, 3 );

// El plugin Safe SVG tiene su propio permiso y por defecto admite a quien pueda subir archivos.
add_filter( 'safe_svg_current_user_can_upload', function ( $can_upload ) {
	return $can_upload && current_user_can( 'manage_options' );
} );

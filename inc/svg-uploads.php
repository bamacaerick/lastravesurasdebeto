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

add_filter( 'upload_mimes', function ( $mimes ) {
	$mimes['svg'] = 'image/svg+xml';
	return $mimes;
} );

add_filter( 'wp_check_filetype_and_ext', function ( $data, $file, $filename ) {
	if ( preg_match( '/\.svg$/i', $filename ) ) {
		$data['ext']  = 'svg';
		$data['type'] = 'image/svg+xml';
	}
	return $data;
}, 10, 3 );

add_filter( 'wp_handle_upload_prefilter', function ( $file ) {
	if ( ! isset( $file['name'] ) || ! preg_match( '/\.svg$/i', $file['name'] ) ) {
		return $file;
	}

	$contents = isset( $file['tmp_name'] ) && is_readable( $file['tmp_name'] ) ? file_get_contents( $file['tmp_name'] ) : false;
	if ( ! is_string( $contents ) || ! preg_match( '/<svg(?:\s|>)/i', $contents ) ) {
		$file['error'] = __( 'El archivo no contiene un SVG válido.', 'travesuras-de-beto' );
		return $file;
	}

	$sanitized = wp_kses( $contents, beto_allowed_svg_tags() );
	if ( ! preg_match( '/<svg(?:\s|>)/i', $sanitized ) || false === file_put_contents( $file['tmp_name'], $sanitized ) ) {
		$file['error'] = __( 'No se pudo limpiar el SVG para subirlo de forma segura.', 'travesuras-de-beto' );
	}

	return $file;
} );

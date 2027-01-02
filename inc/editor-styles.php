<?php
/**
 * Hoja de estilos del editor leída desde el disco.
 *
 * @package TravesurasDeBeto
 */

defined( 'ABSPATH' ) || exit;

/*
 * TailPress registra dist/*.css con su URL y WordPress la descarga del propio sitio cada vez
 * que abre el editor. Si esa petición falla, el editor queda sin estilos y sin aviso. Con la
 * ruta relativa al tema, WordPress lee el archivo directamente.
 */
function beto_local_editor_styles() {
	global $editor_styles;

	if ( empty( $editor_styles ) ) {
		return;
	}

	$dist_url = get_theme_file_uri( 'dist/' );

	foreach ( $editor_styles as $index => $style ) {
		if ( str_starts_with( $style, $dist_url ) ) {
			$editor_styles[ $index ] = 'dist/' . substr( $style, strlen( $dist_url ) );
		}
	}
}
add_action( 'admin_init', 'beto_local_editor_styles', PHP_INT_MAX );

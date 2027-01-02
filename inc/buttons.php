<?php
/**
 * Botón compartido por los bloques: texto, enlace e icono.
 * La vista del editor equivalente está en blocks/shared/button.js.
 *
 * @package TravesurasDeBeto
 */

defined( 'ABSPATH' ) || exit;

/**
 * SVG de los iconos disponibles. Son fijos del tema, no vienen del usuario.
 *
 * @param string $icon whatsapp, youtube, arrow o none.
 * @return string
 */
function beto_button_icon( $icon ) {
	$paths = [
		'whatsapp' => '<path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.3-4.8a8.5 8.5 0 1 1 16.2-3.9Z"/><path d="M8.3 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.9c.1.2 0 .4-.1.6l-.6.7c-.2.2-.2.4 0 .6.5.9 1.3 1.7 2.2 2.2.2.1.4.1.6-.1l.8-1c.2-.2.4-.3.7-.2l1.8.9c.3.1.4.3.4.5 0 .4-.2 1.2-.7 1.6-.5.5-1.2.8-2 .8s-2-.4-3.4-1.2c-1.7-1-3.1-2.7-3.5-3.2-.4-.6-1.1-1.6-1.1-2.7s.5-1.7.8-2.1Z" fill="currentColor" stroke="none"/>',
		'youtube'  => '<path d="M5 5.5h14a2.5 2.5 0 0 1 2.5 2.5v8a2.5 2.5 0 0 1-2.5 2.5H5A2.5 2.5 0 0 1 2.5 16V8A2.5 2.5 0 0 1 5 5.5Z"/><path d="m10 9 5 3-5 3Z"/>',
		'arrow'    => '<path d="M5 12h13M12 5l7 7-7 7"/>',
	];

	if ( ! isset( $paths[ $icon ] ) ) {
		return '';
	}

	return '<svg class="beto-button-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' . $paths[ $icon ] . '</svg>';
}

/**
 * Icono de un botón: uno de la lista o una imagen subida a la biblioteca.
 *
 * @param string $icon    whatsapp, youtube, arrow, custom o none.
 * @param int    $icon_id Adjunto que se usa cuando $icon es custom.
 * @return string
 */
function beto_button_icon_markup( $icon, $icon_id = 0 ) {
	if ( 'custom' !== $icon ) {
		return beto_button_icon( $icon );
	}

	if ( ! $icon_id || 0 !== strpos( (string) get_post_mime_type( $icon_id ), 'image/' ) ) {
		return '';
	}

	$url = wp_get_attachment_url( $icon_id );

	return $url ? '<img class="beto-button-icon" src="' . esc_url( $url ) . '" alt="" width="24" height="24" aria-hidden="true">' : '';
}

/**
 * Imprime un botón. No imprime nada si falta el texto o el enlace.
 *
 * @param array $args text, url, icon, icon_id, class y style.
 */
function beto_button( array $args ) {
	$text = isset( $args['text'] ) && is_string( $args['text'] ) ? trim( $args['text'] ) : '';
	$url  = isset( $args['url'] ) && is_string( $args['url'] ) ? trim( $args['url'] ) : '';

	if ( '' === $text || '' === $url ) {
		return;
	}

	printf(
		'<a class="%1$s" href="%2$s" style="%3$s"><span>%4$s</span>%5$s</a>',
		esc_attr( $args['class'] ?? '' ),
		esc_url( $url ),
		esc_attr( $args['style'] ?? '' ),
		esc_html( $text ),
		beto_button_icon_markup( $args['icon'] ?? 'none', absint( $args['icon_id'] ?? 0 ) ) // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- SVG fijo del tema o imagen escapada.
	);
}

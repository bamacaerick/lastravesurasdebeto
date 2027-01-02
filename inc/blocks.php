<?php
/**
 * Register the theme's custom Gutenberg blocks.
 *
 * @package TravesurasDeBeto
 */

defined( 'ABSPATH' ) || exit;

/**
 * Convert a supported YouTube URL to a privacy-enhanced embed URL.
 *
 * @param string $url YouTube watch, short, or embed URL.
 * @return string
 */
function beto_youtube_embed_url( string $url ) : string {
	$parts = wp_parse_url( $url );
	if ( ! is_array( $parts ) ) {
		return '';
	}

	$host = isset( $parts['host'] ) ? strtolower( $parts['host'] ) : '';
	$video_id = '';

	if ( in_array( $host, [ 'youtu.be', 'www.youtu.be' ], true ) && ! empty( $parts['path'] ) ) {
		$video_id = trim( $parts['path'], '/' );
	} elseif ( in_array( $host, [ 'youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtube-nocookie.com', 'www.youtube-nocookie.com' ], true ) ) {
		$query = [];
		if ( ! empty( $parts['query'] ) ) {
			wp_parse_str( $parts['query'], $query );
		}
		if ( isset( $query['v'] ) ) {
			$video_id = $query['v'];
		} elseif ( ! empty( $parts['path'] ) && preg_match( '#^/(?:embed|shorts|live)/([^/]+)#', $parts['path'], $matches ) ) {
			$video_id = $matches[1];
		}
	}

	if ( ! is_string( $video_id ) || ! preg_match( '/^[A-Za-z0-9_-]{11}$/', $video_id ) ) {
		return '';
	}

	return 'https://www.youtube-nocookie.com/embed/' . rawurlencode( $video_id ) . '?autoplay=1&rel=0';
}

add_action( 'init', function () {
	$blocks = [ 'hero', 'video-card', 'conscious-section', 'section-container', 'section-heading', 'audience-cards' ];

	$button_file = get_theme_file_path( '/blocks/shared/button.js' );
	wp_register_script(
		'travesuras-de-beto-button',
		get_theme_file_uri( '/blocks/shared/button.js' ),
		[ 'wp-element', 'wp-components', 'wp-i18n' ],
		file_exists( $button_file ) ? (string) filemtime( $button_file ) : null,
		true
	);

	foreach ( $blocks as $slug ) {
		$editor_file = get_theme_file_path( '/blocks/' . $slug . '/editor.js' );
		$editor_handle = 'travesuras-de-beto-' . $slug . '-editor';

		$dependencies = [ 'wp-blocks', 'wp-element', 'wp-block-editor', 'wp-components', 'wp-i18n' ];
		if ( in_array( $slug, [ 'section-heading', 'audience-cards' ], true ) ) {
			$dependencies[] = 'travesuras-de-beto-button';
		}

		wp_register_script(
			$editor_handle,
			get_theme_file_uri( '/blocks/' . $slug . '/editor.js' ),
			$dependencies,
			file_exists( $editor_file ) ? (string) filemtime( $editor_file ) : null,
			true
		);

		if ( 'hero' === $slug ) {
			wp_localize_script( $editor_handle, 'BetoHeroBlock', [
				'cloudBase' => get_theme_file_uri( '/resources/images/hero/' ),
			] );
		}

		register_block_type(
			get_theme_file_path( '/blocks/' . $slug ),
			[ 'editor_script_handles' => [ $editor_handle ] ]
		);
	}
} );

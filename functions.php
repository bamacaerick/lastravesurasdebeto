<?php
/**
 * Theme setup for Las aventuras de Beto.
 *
 * @package AventurasDeBeto
 */

defined( 'ABSPATH' ) || exit;

use TailPress\Framework\Theme;
use TailPress\Framework\Assets\ViteCompiler;

require_once get_template_directory() . '/vendor/autoload.php';
require_once get_template_directory() . '/inc/svg-uploads.php';
require_once get_template_directory() . '/inc/blocks.php';
require_once get_template_directory() . '/inc/customizer.php';

add_action( 'after_setup_theme', function () {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'automatic-feed-links' );
	add_theme_support( 'editor-styles' );
	add_theme_support( 'html5', [
		'comment-list',
		'comment-form',
		'search-form',
		'gallery',
		'caption',
		'style',
		'script',
	] );
	add_theme_support( 'custom-logo', [
		'height'      => 250,
		'width'       => 460,
		'flex-height' => true,
		'flex-width'  => true,
	] );

	register_nav_menus( [
		'primary' => __( 'Menú principal', 'aventuras-de-beto' ),
		'footer'  => __( 'Menú del pie', 'aventuras-de-beto' ),
	] );
} );

Theme::instance()
	->assets( fn( $manager ) => $manager
		->withCompiler( new ViteCompiler, fn( $compiler ) => $compiler
			->registerAsset( 'resources/css/app.css' )
			->registerAsset( 'resources/js/app.js' )
			->editorStyleFile( 'resources/css/editor-style.css' )
		)
		->enqueueAssets()
	);

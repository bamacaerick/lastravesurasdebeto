<?php
/**
 * Title: Página de inicio de Beto
 * Slug: travesuras-de-beto/home
 * Categories: featured
 * Block Types: core/post-content
 * Post Types: page
 * Description: Portada, video, las tres secciones del diseño y sus botones.
 *
 * @package TravesurasDeBeto
 */

defined( 'ABSPATH' ) || exit;

// Los botones quedan sin enlace: se completan en el editor y hasta entonces no se muestran.
$block = static function ( $name, array $attributes = [], $inner = '' ) {
	return get_comment_delimited_block_content( $name, $attributes, $inner ) . "\n";
};
$paragraph = static function ( $html ) use ( $block ) {
	return $block( 'core/paragraph', [], '<p>' . wp_kses_post( $html ) . '</p>' );
};
$section = static function ( $color, $inner ) use ( $block ) {
	return $block( 'travesuras-de-beto/section-container', [ 'backgroundColor' => $color ], $inner );
};

$columns = $block(
	'core/columns',
	[],
	'<div class="wp-block-columns">'
	. $block(
		'core/column',
		[ 'verticalAlignment' => 'bottom' ],
		'<div class="wp-block-column is-vertically-aligned-bottom">' . $block( 'core/image', [], '<figure class="wp-block-image"><img alt=""/></figure>' ) . '</div>'
	)
	. $block(
		'core/column',
		[],
		'<div class="wp-block-column">'
		. $block(
			'travesuras-de-beto/section-heading',
			[
				'textAlign'    => 'left',
				'title'        => __( '¿Qué están viendo nuestros niños?', 'travesuras-de-beto' ),
				'content'      => '',
				'titleColor'   => '#9E120D',
				'contentColor' => '#9E120D',
				'buttonText'   => __( 'Conoce a Beto', 'travesuras-de-beto' ),
				'buttonIcon'   => 'youtube',
			],
			$paragraph( __( 'Hoy nuestros hijos tienen acceso a miles de videos, pero <strong>no todo lo que entretiene también edifica.</strong>', 'travesuras-de-beto' ) )
			. $paragraph( __( 'Queremos que aprendan, conozcan la Biblia y, sobre todo, <strong>conozcan a Cristo desde pequeños.</strong>', 'travesuras-de-beto' ) )
			. $paragraph( __( 'Por eso nació <strong>Las Travesuras de Beto</strong>: para enseñar, divertir y sembrar la Palabra de Dios en sus corazones.', 'travesuras-de-beto' ) )
		)
		. '</div>'
	)
	. '</div>'
);

$items = '';
foreach ( [
	__( 'Crear nuevos episodios', 'travesuras-de-beto' ),
	__( 'Mejorar nuestras producciones', 'travesuras-de-beto' ),
	__( 'Crear materiales para niños y familias', 'travesuras-de-beto' ),
	__( 'Llegar a más niños con contenido cristiano', 'travesuras-de-beto' ),
	__( '¡Y mucho más!', 'travesuras-de-beto' ),
] as $item ) {
	$items .= $block( 'core/list-item', [], '<li>' . esc_html( $item ) . '</li>' );
}

$support = $block(
	'travesuras-de-beto/section-heading',
	[
		'title'       => __( 'Ayúdanos a alcanzar a miles de niños para Cristo', 'travesuras-de-beto' ),
		'content'     => __( 'Si este proyecto ha sido de bendición para ti y quieres ayudarnos a que muchos niños conozcan a Jesús, puedes apoyarnos mediante una <strong>ofrenda voluntaria.</strong>', 'travesuras-de-beto' ),
		'buttonText'  => __( '¡Quiero apoyar!', 'travesuras-de-beto' ),
		'buttonColor' => '#2B4459',
	],
	$paragraph( '<strong>' . __( 'Tu apoyo nos permite:', 'travesuras-de-beto' ) . '</strong>' )
	. $block( 'core/list', [], '<ul class="wp-block-list">' . $items . '</ul>' )
);

// phpcs:disable WordPress.Security.EscapeOutput.OutputNotEscaped -- Marcado de bloques; los textos se filtran arriba.
echo $block( 'travesuras-de-beto/hero' );
echo $block( 'travesuras-de-beto/video-card' );
echo $section( '#F7BF8D', $columns );
echo $section( '#FFFDE6', $block( 'travesuras-de-beto/section-heading' ) . $block( 'travesuras-de-beto/audience-cards' ) );
echo $section( '#9DDEE5', $support );

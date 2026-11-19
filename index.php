<?php
/**
 * Main fallback template.
 *
 * @package TravesurasDeBeto
 */

defined( 'ABSPATH' ) || exit;

get_header();
?>
<main id="main" class="site-main">
	<?php if ( have_posts() ) : ?>
		<?php while ( have_posts() ) : the_post(); ?>
			<article id="post-<?php the_ID(); ?>" <?php post_class( 'site-entry' ); ?>>
				<h2 class="site-entry__title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
				<div class="site-entry__content"><?php the_excerpt(); ?></div>
			</article>
		<?php endwhile; ?>
		<?php the_posts_pagination(); ?>
	<?php else : ?>
		<p><?php esc_html_e( 'Todavía no hay contenido.', 'travesuras-de-beto' ); ?></p>
	<?php endif; ?>
</main>
<?php
get_footer();

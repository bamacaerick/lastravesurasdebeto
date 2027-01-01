<?php
/**
 * Static front page template.
 *
 * @package TravesurasDeBeto
 */

defined( 'ABSPATH' ) || exit;

// Si la portada muestra las últimas entradas, usa el listado normal del blog.
if ( is_home() ) {
	get_template_part( 'index' );
	return;
}

get_header();
?>
<main id="main" class="site-main site-main--front">
	<?php while ( have_posts() ) : the_post(); ?>
		<div class="site-entry__content"><?php the_content(); ?></div>
	<?php endwhile; ?>
</main>
<?php
get_footer();

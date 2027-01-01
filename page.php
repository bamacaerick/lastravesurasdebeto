<?php
/**
 * Static page template.
 *
 * @package TravesurasDeBeto
 */

defined( 'ABSPATH' ) || exit;

get_header();
?>
<main id="main" class="site-main">
	<?php while ( have_posts() ) : the_post(); ?>
		<article id="post-<?php the_ID(); ?>" <?php post_class( 'site-entry' ); ?>>
			<header class="site-entry__header"><h1 class="site-entry__title"><?php the_title(); ?></h1></header>
			<div class="site-entry__content"><?php the_content(); ?></div>
		</article>
	<?php endwhile; ?>
</main>
<?php
get_footer();

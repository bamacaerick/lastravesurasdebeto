<?php
/**
 * Static front page template.
 *
 * @package TravesurasDeBeto
 */

defined( 'ABSPATH' ) || exit;

get_header();
?>
<main id="main" class="site-main site-main--front">
	<?php while ( have_posts() ) : the_post(); ?>
		<div class="site-entry__content"><?php the_content(); ?></div>
	<?php endwhile; ?>
</main>
<?php
get_footer();

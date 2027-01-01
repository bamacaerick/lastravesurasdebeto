<?php
/**
 * Not found template.
 *
 * @package TravesurasDeBeto
 */

defined( 'ABSPATH' ) || exit;

get_header();
?>
<main id="main" class="site-main">
	<section class="site-entry">
		<h1><?php esc_html_e( 'No encontramos esa página', 'travesuras-de-beto' ); ?></h1>
		<p><?php esc_html_e( 'La dirección puede haber cambiado o ya no estar disponible.', 'travesuras-de-beto' ); ?></p>
		<a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Volver al inicio', 'travesuras-de-beto' ); ?></a>
	</section>
</main>
<?php
get_footer();

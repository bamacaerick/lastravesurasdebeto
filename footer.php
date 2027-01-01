<?php
/**
 * Theme footer.
 *
 * @package TravesurasDeBeto
 */

defined( 'ABSPATH' ) || exit;
$footer_background_id  = absint( get_theme_mod( 'beto_footer_background', 0 ) );
$footer_background_url = $footer_background_id ? wp_get_attachment_image_url( $footer_background_id, 'full' ) : false;
$footer_copyright      = get_theme_mod( 'beto_footer_copyright', __( 'Todos los derechos reservados', 'travesuras-de-beto' ) );
$footer_style           = $footer_background_url ? 'background-image: url("' . esc_url( $footer_background_url ) . '");' : '';
?>
	<footer id="colophon" class="site-footer<?php echo $footer_background_url ? ' site-footer--has-image' : ''; ?>" style="<?php echo esc_attr( $footer_style ); ?>">
		<div class="site-footer__inner">
			<div class="site-footer__brand">
				<?php if ( has_custom_logo() ) : ?>
					<?php the_custom_logo(); ?>
				<?php else : ?>
					<a class="site-footer__site-name" href="<?php echo esc_url( home_url( '/' ) ); ?>" rel="home">
						<?php bloginfo( 'name' ); ?>
					</a>
				<?php endif; ?>
			</div>
			<p class="site-footer__copyright">
				<?php echo esc_html( $footer_copyright ); ?> <?php echo esc_html( wp_date( 'Y' ) ); ?>
			</p>
		</div>
	</footer>
</div>

<?php wp_footer(); ?>
</body>
</html>

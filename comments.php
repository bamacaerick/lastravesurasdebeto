<?php
/**
 * Comments template.
 *
 * @package TravesurasDeBeto
 */

defined( 'ABSPATH' ) || exit;

if (post_password_required()) {
    return;
}
?>

<div id="comments" class="comments-area my-10 sm:my-20 mx-auto max-w-3xl">
    <?php if (have_comments()): ?>
        <h2 class="comments-title text-3xl font-medium text-zinc-900 mb-8">
            <?php
            printf(
                esc_html(_nx(
                    '%s comentario',
                    '%s comentarios',
                    get_comments_number(),
                    'título de los comentarios',
                    'travesuras-de-beto'
                )),
                esc_html(number_format_i18n(get_comments_number()))
            );
            ?>
        </h2>

        <ol class="comment-list [&_.children]:ml-20 [&_.children_>_li]:mt-8 mb-12">
            <?php
            wp_list_comments([
                'format'      => 'html5',
                'style'       => 'ol',
                'short_ping'  => true,
                'avatar_size' => 56,
                'walker'      => new \TailPress\Walkers\CommentWalker(),
            ]);
            ?>
        </ol>

        <?php if (get_comment_pages_count() > 1 && get_option('page_comments')): ?>
            <nav class="comment-navigation flex justify-between" id="comment-nav-above" aria-label="<?php esc_attr_e('Navegación de comentarios', 'travesuras-de-beto'); ?>">
                <div class="nav-previous">
                    <?php previous_comments_link(esc_html__('&larr; Comentarios anteriores', 'travesuras-de-beto')); ?>
                </div>
                <div class="nav-next">
                    <?php next_comments_link(esc_html__('Comentarios más recientes &rarr;', 'travesuras-de-beto')); ?>
                </div>
            </nav>
        <?php endif; ?>
    <?php endif; ?>

    <?php if (!comments_open() && get_comments_number() && post_type_supports(get_post_type(), 'comments')): ?>
        <p class="no-comments text-zinc-600"><?php esc_html_e('Los comentarios están cerrados.', 'travesuras-de-beto'); ?></p>
    <?php endif; ?>

    <?php
        // Los campos, sus etiquetas, el aviso de sesión y la casilla de cookies son los de WordPress.
        comment_form([
            'class_submit' => 'submit beto-comment-submit',
        ]);
    ?>
</div>

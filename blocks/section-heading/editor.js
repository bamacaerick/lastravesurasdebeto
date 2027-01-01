( function ( wp ) {
	var el = wp.element.createElement;
	var Fragment = wp.element.Fragment;
	var registerBlockType = wp.blocks.registerBlockType;
	var RichText = wp.blockEditor.RichText;
	var InnerBlocks = wp.blockEditor.InnerBlocks;
	var InspectorControls = wp.blockEditor.InspectorControls;
	var PanelBody = wp.components.PanelBody;
	var ColorPalette = wp.components.ColorPalette;
	var TextControl = wp.components.TextControl;
	var __ = wp.i18n.__;

	registerBlockType( 'travesuras-de-beto/section-heading', {
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var blockProps = wp.blockEditor.useBlockProps( { className: 'beto-section-heading' } );
			var childBlocks = [ 'core/paragraph', 'core/list', 'core/heading' ];
			var colors = [
				{ name: __( 'Verde azulado', 'travesuras-de-beto' ), color: '#13454D' },
				{ name: __( 'Turquesa oscuro', 'travesuras-de-beto' ), color: '#1A626C' },
				{ name: __( 'Naranja', 'travesuras-de-beto' ), color: '#EF8E30' },
				{ name: __( 'Rojo Beto', 'travesuras-de-beto' ), color: '#B51610' },
				{ name: __( 'Blanco', 'travesuras-de-beto' ), color: '#FFFFFF' },
			];

			return el(
				Fragment,
				null,
				el(
					InspectorControls,
					null,
					el(
						PanelBody,
						{ title: __( 'Colores del encabezado', 'travesuras-de-beto' ), initialOpen: true },
						el( 'p', { className: 'components-base-control__label' }, __( 'Color del título', 'travesuras-de-beto' ) ),
						el( ColorPalette, {
							value: attributes.titleColor,
							clearable: false,
							disableCustomColors: false,
							colors: colors,
							onChange: function ( value ) { if ( value ) { setAttributes( { titleColor: value } ); } },
						} ),
						el( 'p', { className: 'components-base-control__label' }, __( 'Color del contenido', 'travesuras-de-beto' ) ),
						el( ColorPalette, {
							value: attributes.contentColor,
							clearable: false,
							disableCustomColors: false,
							colors: colors,
							onChange: function ( value ) { if ( value ) { setAttributes( { contentColor: value } ); } },
						} )
					),
					el(
						PanelBody,
						{ title: __( 'Botón opcional', 'travesuras-de-beto' ), initialOpen: false },
						el( TextControl, {
							label: __( 'Texto del botón', 'travesuras-de-beto' ),
							help: __( 'Déjalo vacío para ocultar el botón.', 'travesuras-de-beto' ),
							value: attributes.buttonText,
							onChange: function ( value ) { setAttributes( { buttonText: value } ); },
						} ),
						el( TextControl, {
							label: __( 'Enlace del botón', 'travesuras-de-beto' ),
							help: __( 'Sin enlace, este botón no se muestra en el sitio.', 'travesuras-de-beto' ),
							type: 'url',
							value: attributes.buttonUrl,
							onChange: function ( value ) { setAttributes( { buttonUrl: value } ); },
						} ),
						el( 'p', { className: 'components-base-control__label' }, __( 'Color del botón', 'travesuras-de-beto' ) ),
						el( ColorPalette, {
							value: attributes.buttonColor,
							clearable: false,
							disableCustomColors: false,
							colors: colors,
							onChange: function ( value ) { if ( value ) { setAttributes( { buttonColor: value } ); } },
						} )
					)
				),
				el(
					'header',
					blockProps,
					el( RichText, {
						tagName: 'h2',
						className: 'beto-section-heading__title',
						value: attributes.title,
						style: { color: attributes.titleColor || '#13454D' },
						allowedFormats: [ 'core/bold', 'core/italic' ],
						placeholder: __( 'Escribe el título de la sección…', 'travesuras-de-beto' ),
						onChange: function ( value ) { setAttributes( { title: value } ); },
					} ),
					el( RichText, {
						tagName: 'div',
						className: 'beto-section-heading__content',
						value: attributes.content,
						style: { color: attributes.contentColor || '#13454D' },
						allowedFormats: [ 'core/bold', 'core/italic', 'core/link' ],
						placeholder: __( 'Escribe el texto de introducción…', 'travesuras-de-beto' ),
						onChange: function ( value ) { setAttributes( { content: value } ); },
					} ),
					el(
						'div',
						{ className: 'beto-section-heading__inner-content' },
						el( InnerBlocks, {
							allowedBlocks: childBlocks,
							templateLock: false,
							renderAppender: InnerBlocks.ButtonBlockAppender,
						} )
					),
					attributes.buttonText ? el(
						attributes.buttonUrl ? 'a' : 'span',
						{
							className: 'beto-section-heading__button',
							href: attributes.buttonUrl || undefined,
							style: { '--beto-section-heading-button': attributes.buttonColor || '#1A626C' },
							onClick: attributes.buttonUrl ? function ( event ) { event.preventDefault(); } : undefined,
						},
						attributes.buttonText
					) : null,
					attributes.buttonText && ! attributes.buttonUrl ? el( 'p', { className: 'beto-editor-hint' }, __( 'Sin enlace, este botón no se muestra en el sitio.', 'travesuras-de-beto' ) ) : null
				)
			);
		},
		save: function () {
			return el( InnerBlocks.Content );
		},
	} );
} )( window.wp );

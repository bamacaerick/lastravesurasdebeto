( function ( wp ) {
	var el = wp.element.createElement;
	var Fragment = wp.element.Fragment;
	var registerBlockType = wp.blocks.registerBlockType;
	var RichText = wp.blockEditor.RichText;
	var InnerBlocks = wp.blockEditor.InnerBlocks;
	var InspectorControls = wp.blockEditor.InspectorControls;
	var PanelBody = wp.components.PanelBody;
	var ColorPalette = wp.components.ColorPalette;
	var useInnerBlocksProps = wp.blockEditor.useInnerBlocksProps;
	var useSettings = wp.blockEditor.useSettings;
	var __ = wp.i18n.__;

	registerBlockType( 'travesuras-de-beto/section-heading', {
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var blockProps = wp.blockEditor.useBlockProps( { className: 'beto-section-heading' + ( attributes.textAlign === 'left' ? ' beto-section-heading--left' : '' ) } );
			var childBlocks = [ 'core/paragraph', 'core/list', 'core/heading' ];
			var colors = useSettings( 'color.palette' )[ 0 ];
			var buttonKeys = { text: 'buttonText', url: 'buttonUrl', icon: 'buttonIcon', iconId: 'buttonIconId', iconUrl: 'buttonIconUrl' };
			var button = { text: attributes.buttonText, url: attributes.buttonUrl, icon: attributes.buttonIcon, iconId: attributes.buttonIconId, iconUrl: attributes.buttonIconUrl };
			var innerBlocksProps = useInnerBlocksProps(
				{ className: 'beto-section-heading__inner-content', style: { color: attributes.contentColor || '#13454D' } },
				{ allowedBlocks: childBlocks, templateLock: false, renderAppender: InnerBlocks.ButtonBlockAppender }
			);

			return el(
				Fragment,
				null,
				el(
					InspectorControls,
					null,
					el(
						PanelBody,
						{ title: __( 'Diseño del encabezado', 'travesuras-de-beto' ), initialOpen: true },
						el( wp.components.SelectControl, {
							label: __( 'Alineación del texto', 'travesuras-de-beto' ),
							value: attributes.textAlign,
							options: [
								{ label: __( 'Centrado', 'travesuras-de-beto' ), value: 'center' },
								{ label: __( 'A la izquierda (para columnas)', 'travesuras-de-beto' ), value: 'left' },
							],
							onChange: function ( value ) { setAttributes( { textAlign: value } ); },
						} ),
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
						window.betoButton.controls( button, function ( changes ) {
							var values = {};
							Object.keys( changes ).forEach( function ( key ) { values[ buttonKeys[ key ] ] = changes[ key ]; } );
							setAttributes( values );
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
					el( 'div', innerBlocksProps ),
					window.betoButton.preview( button, 'beto-section-heading__button', { '--beto-section-heading-button': attributes.buttonColor || '#1A626C' } )
				)
			);
		},
		save: function () {
			return el( InnerBlocks.Content );
		},
	} );
} )( window.wp );

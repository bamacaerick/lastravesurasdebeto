( function ( wp ) {
	var el = wp.element.createElement;
	var Fragment = wp.element.Fragment;
	var registerBlockType = wp.blocks.registerBlockType;
	var InnerBlocks = wp.blockEditor.InnerBlocks;
	var InspectorControls = wp.blockEditor.InspectorControls;
	var MediaUpload = wp.blockEditor.MediaUpload;
	var MediaUploadCheck = wp.blockEditor.MediaUploadCheck;
	var PanelBody = wp.components.PanelBody;
	var Button = wp.components.Button;
	var ColorPalette = wp.components.ColorPalette;
	var RangeControl = wp.components.RangeControl;
	var __ = wp.i18n.__;

	registerBlockType( 'travesuras-de-beto/section-container', {
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var blockProps = wp.blockEditor.useBlockProps( {
				className: 'beto-section-container',
				style: { '--beto-section-bg': attributes.backgroundColor || 'transparent' },
			} );
			var allowedBlocks = [
				'travesuras-de-beto/section-heading',
				'travesuras-de-beto/audience-cards',
				'travesuras-de-beto/video-card',
				'travesuras-de-beto/conscious-section',
				'core/heading',
				'core/paragraph',
				'core/image',
				'core/buttons',
				'core/list',
			];

			return el(
				Fragment,
				null,
				el(
					InspectorControls,
					null,
					el(
						PanelBody,
						{ title: __( 'Fondo de la sección', 'travesuras-de-beto' ), initialOpen: true },
						el( 'p', { className: 'components-base-control__label' }, __( 'Color de fondo', 'travesuras-de-beto' ) ),
						el( ColorPalette, {
							value: attributes.backgroundColor,
							clearable: true,
							disableCustomColors: false,
							colors: [
								{ name: __( 'Crema', 'travesuras-de-beto' ), color: '#FFFEEC' },
								{ name: __( 'Durazno', 'travesuras-de-beto' ), color: '#F7BF8D' },
								{ name: __( 'Celeste', 'travesuras-de-beto' ), color: '#A3D9E9' },
								{ name: __( 'Amarillo', 'travesuras-de-beto' ), color: '#FFE900' },
							],
							onChange: function ( value ) { setAttributes( { backgroundColor: value || '' } ); },
						} ),
						el(
							MediaUploadCheck,
							null,
							el( MediaUpload, {
								allowedTypes: [ 'image' ],
								value: attributes.backgroundImageId,
								onSelect: function ( media ) { setAttributes( { backgroundImageId: media.id, backgroundImageUrl: media.url } ); },
								render: function ( mediaUpload ) {
									return el( Button, { variant: 'secondary', onClick: mediaUpload.open }, attributes.backgroundImageId ? __( 'Cambiar imagen de fondo', 'travesuras-de-beto' ) : __( 'Añadir imagen de fondo', 'travesuras-de-beto' ) );
								},
							} )
						),
						attributes.backgroundImageId ? el( Button, {
							variant: 'link',
							isDestructive: true,
							onClick: function () { setAttributes( { backgroundImageId: 0, backgroundImageUrl: '' } ); },
						}, __( 'Quitar imagen de fondo', 'travesuras-de-beto' ) ) : null,
						attributes.backgroundImageId ? el( RangeControl, {
							label: __( 'Intensidad de la imagen', 'travesuras-de-beto' ),
							value: attributes.backgroundImageOpacity,
							min: 0,
							max: 100,
							onChange: function ( value ) { setAttributes( { backgroundImageOpacity: value } ); },
						} ) : null
					)
				),
				el(
					'section',
					blockProps,
					attributes.backgroundImageUrl ? el( 'span', {
						className: 'beto-section-container__background',
						'aria-hidden': true,
						style: {
							backgroundImage: 'url("' + attributes.backgroundImageUrl + '")',
							opacity: ( attributes.backgroundImageOpacity || 0 ) / 100,
						},
					} ) : null,
					el(
						'div',
						{ className: 'beto-section-container__inner' },
						el( InnerBlocks, { allowedBlocks: allowedBlocks, renderAppender: InnerBlocks.ButtonBlockAppender } )
					)
				)
			);
		},
		save: function () {
			return el( InnerBlocks.Content );
		},
	} );
} )( window.wp );

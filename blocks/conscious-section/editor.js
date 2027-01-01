( function ( wp ) {
	var el = wp.element.createElement;
	var Fragment = wp.element.Fragment;
	var registerBlockType = wp.blocks.registerBlockType;
	var RichText = wp.blockEditor.RichText;
	var InspectorControls = wp.blockEditor.InspectorControls;
	var MediaUpload = wp.blockEditor.MediaUpload;
	var MediaUploadCheck = wp.blockEditor.MediaUploadCheck;
	var PanelBody = wp.components.PanelBody;
	var Button = wp.components.Button;
	var TextControl = wp.components.TextControl;
	var RadioControl = wp.components.RadioControl;
	var ToggleControl = wp.components.ToggleControl;
	var RangeControl = wp.components.RangeControl;
	var ColorPalette = wp.components.ColorPalette;
	var __ = wp.i18n.__;

	registerBlockType( 'travesuras-de-beto/conscious-section', {
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var imageOnRight = attributes.mediaSide === 'right';
			var blockProps = wp.blockEditor.useBlockProps( {
				className: 'beto-conscious-section beto-conscious-section--image-' + ( imageOnRight ? 'right' : 'left' ) + ( attributes.showPattern ? ' beto-conscious-section--pattern' : '' ),
				style: {
					'--beto-conscious-bg': attributes.backgroundColor || '#F7BF8D',
					'--beto-conscious-text': attributes.textColor || '#9E120D',
				},
			} );

			return el(
				Fragment,
				null,
				el(
					InspectorControls,
					null,
					el(
						PanelBody,
						{ title: __( 'Diseño de la sección', 'travesuras-de-beto' ), initialOpen: true },
						el( RadioControl, {
							label: __( 'Ubicación de la imagen', 'travesuras-de-beto' ),
							selected: attributes.mediaSide,
							options: [
								{ label: __( 'Imagen a la izquierda', 'travesuras-de-beto' ), value: 'left' },
								{ label: __( 'Imagen a la derecha', 'travesuras-de-beto' ), value: 'right' },
							],
							onChange: function ( value ) { setAttributes( { mediaSide: value } ); },
						} ),
						el( ToggleControl, {
							label: __( 'Patrón de televisores', 'travesuras-de-beto' ),
							checked: attributes.showPattern,
							onChange: function ( value ) { setAttributes( { showPattern: value } ); },
						} ),
						el( 'p', { className: 'components-base-control__label' }, __( 'Color de fondo', 'travesuras-de-beto' ) ),
						el( ColorPalette, {
							value: attributes.backgroundColor,
							clearable: false,
							disableCustomColors: false,
							colors: [
								{ name: __( 'Durazno Beto', 'travesuras-de-beto' ), color: '#F7BF8D' },
								{ name: __( 'Celeste', 'travesuras-de-beto' ), color: '#A3D9E9' },
								{ name: __( 'Amarillo', 'travesuras-de-beto' ), color: '#FFE900' },
								{ name: __( 'Crema', 'travesuras-de-beto' ), color: '#FFFEEC' },
							],
							onChange: function ( value ) { if ( value ) { setAttributes( { backgroundColor: value } ); } },
						} ),
						el( 'p', { className: 'components-base-control__label' }, __( 'Color de texto', 'travesuras-de-beto' ) ),
						el( ColorPalette, {
							value: attributes.textColor,
							clearable: false,
							disableCustomColors: false,
							colors: [
								{ name: __( 'Rojo Beto', 'travesuras-de-beto' ), color: '#9E120D' },
								{ name: __( 'Verde azulado', 'travesuras-de-beto' ), color: '#13454D' },
							],
							onChange: function ( value ) { if ( value ) { setAttributes( { textColor: value } ); } },
						} ),
						el(
							MediaUploadCheck,
							null,
							el( MediaUpload, {
								allowedTypes: [ 'image' ],
								value: attributes.backgroundImageId,
								onSelect: function ( media ) {
									setAttributes( { backgroundImageId: media.id, backgroundImageUrl: media.url } );
								},
								render: function ( mediaUpload ) {
									return el(
										Button,
										{ variant: 'secondary', onClick: mediaUpload.open },
										attributes.backgroundImageId ? __( 'Cambiar imagen de fondo', 'travesuras-de-beto' ) : __( 'Seleccionar imagen de fondo', 'travesuras-de-beto' )
									);
								},
							} )
						),
						attributes.backgroundImageId ? el( Button, {
							variant: 'link',
							isDestructive: true,
							onClick: function () { setAttributes( { backgroundImageId: 0, backgroundImageUrl: '' } ); },
						}, __( 'Quitar imagen de fondo', 'travesuras-de-beto' ) ) : null,
						attributes.backgroundImageId ? el( RangeControl, {
							label: __( 'Intensidad de la imagen de fondo', 'travesuras-de-beto' ),
							value: attributes.backgroundImageOpacity,
							min: 0,
							max: 100,
							onChange: function ( value ) { setAttributes( { backgroundImageOpacity: value } ); },
						} ) : null
					),
					el(
						PanelBody,
						{ title: __( 'Imagen de Beto y video', 'travesuras-de-beto' ), initialOpen: true },
						el(
							MediaUploadCheck,
							null,
							el( MediaUpload, {
								allowedTypes: [ 'image' ],
								value: attributes.imageId,
								onSelect: function ( media ) {
									setAttributes( { imageId: media.id, imageUrl: media.url, imageAlt: media.alt || media.title || 'Beto' } );
								},
								render: function ( mediaUpload ) {
									return el(
										Button,
										{ variant: 'secondary', onClick: mediaUpload.open },
										attributes.imageId ? __( 'Cambiar imagen de Beto', 'travesuras-de-beto' ) : __( 'Seleccionar imagen de Beto', 'travesuras-de-beto' )
									);
								},
							} )
						),
						attributes.imageId ? el( Button, {
							variant: 'link',
							isDestructive: true,
							onClick: function () { setAttributes( { imageId: 0, imageUrl: '', imageAlt: '' } ); },
						}, __( 'Quitar imagen', 'travesuras-de-beto' ) ) : null,
						attributes.imageId ? el( TextControl, {
							label: __( 'Texto alternativo', 'travesuras-de-beto' ),
							value: attributes.imageAlt,
							onChange: function ( value ) { setAttributes( { imageAlt: value } ); },
						} ) : null,
						el( TextControl, {
							label: __( 'Texto del botón', 'travesuras-de-beto' ),
							value: attributes.buttonText,
							onChange: function ( value ) { setAttributes( { buttonText: value } ); },
						} ),
						el( TextControl, {
							label: __( 'Enlace del video de YouTube', 'travesuras-de-beto' ),
							help: __( 'Pega el enlace normal, corto o de inserción de YouTube.', 'travesuras-de-beto' ),
							type: 'url',
							value: attributes.videoUrl,
							onChange: function ( value ) { setAttributes( { videoUrl: value } ); },
						} )
					)
				),
				el(
					'section',
					blockProps,
					attributes.backgroundImageUrl ? el( 'span', {
						className: 'beto-conscious-section__background',
						'aria-hidden': true,
						style: {
							backgroundImage: 'url("' + attributes.backgroundImageUrl + '")',
							opacity: ( attributes.backgroundImageOpacity || 0 ) / 100,
						},
					} ) : null,
					attributes.showPattern ? el( 'span', { className: 'beto-conscious-section__pattern', 'aria-hidden': true } ) : null,
					el(
						'div',
						{ className: 'beto-conscious-section__inner' },
						el(
							'div',
							{ className: 'beto-conscious-section__visual' },
							attributes.imageUrl ? el( 'img', { className: 'beto-conscious-section__image', src: attributes.imageUrl, alt: attributes.imageAlt || 'Beto' } ) : el( 'div', { className: 'beto-conscious-section__image-placeholder' }, __( 'Selecciona aquí la imagen de Beto', 'travesuras-de-beto' ) )
						),
						el(
							'div',
							{ className: 'beto-conscious-section__copy' },
							el( RichText, {
								tagName: 'h2',
								className: 'beto-conscious-section__title',
								value: attributes.title,
								allowedFormats: [ 'core/bold', 'core/italic' ],
								placeholder: __( 'Escribe el título…', 'travesuras-de-beto' ),
								onChange: function ( value ) { setAttributes( { title: value } ); },
							} ),
							el( RichText, {
								tagName: 'div',
								className: 'beto-conscious-section__content',
								value: attributes.content,
								allowedFormats: [ 'core/bold', 'core/italic', 'core/link' ],
								placeholder: __( 'Escribe el contenido…', 'travesuras-de-beto' ),
								onChange: function ( value ) { setAttributes( { content: value } ); },
							} ),
							el(
								'button',
								{ className: 'beto-conscious-section__button', type: 'button', style: { '--beto-conscious-text': attributes.textColor || '#9E120D' }, onClick: function ( event ) { event.preventDefault(); } },
								el( 'span', null, attributes.buttonText ),
								el( 'svg', { viewBox: '0 0 24 18', 'aria-hidden': true, focusable: false }, el( 'path', { d: 'M23.5 2.8a3 3 0 0 0-2.1-2.1C19.5.2 12 .2 12 .2s-7.5 0-9.4.5A3 3 0 0 0 .5 2.8C0 4.7 0 9 0 9s0 4.3.5 6.2a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 13.3 24 9 24 9s0-4.3-.5-6.2ZM9.6 12.8V5.2L16 9l-6.4 3.8Z', fill: 'currentColor' } ) )
							)
						)
					)
				)
			);
		},
		save: function () {
			return null;
		},
	} );
} )( window.wp );

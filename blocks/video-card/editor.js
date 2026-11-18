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
	var ColorPalette = wp.components.ColorPalette;
	var __ = wp.i18n.__;

	registerBlockType( 'aventuras-de-beto/video-card', {
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var isMediaLeft = attributes.mediaSide === 'left';
			var blockProps = wp.blockEditor.useBlockProps( {
				className: 'beto-video-card' + ( isMediaLeft ? ' beto-video-card--media-left' : ' beto-video-card--media-right' ) + ( attributes.overlap ? ' beto-video-card--overlap' : '' ),
				style: { '--beto-video-card-bg': attributes.backgroundColor || '#FFE900' },
			} );

			return el(
				Fragment,
				null,
				el(
					InspectorControls,
					null,
					el(
						PanelBody,
						{ title: __( 'Diseño de la tarjeta', 'aventuras-de-beto' ), initialOpen: true },
						el( RadioControl, {
							label: __( 'Ubicación de la miniatura', 'aventuras-de-beto' ),
							selected: attributes.mediaSide,
							options: [
								{ label: __( 'Imagen a la derecha', 'aventuras-de-beto' ), value: 'right' },
								{ label: __( 'Imagen a la izquierda', 'aventuras-de-beto' ), value: 'left' },
							],
							onChange: function ( value ) { setAttributes( { mediaSide: value } ); },
						} ),
						el( ToggleControl, {
							label: __( 'Superponer entre secciones', 'aventuras-de-beto' ),
							checked: attributes.overlap,
							onChange: function ( value ) { setAttributes( { overlap: value } ); },
						} ),
						el( 'p', { className: 'components-base-control__label' }, __( 'Color de fondo', 'aventuras-de-beto' ) ),
						el( ColorPalette, {
							value: attributes.backgroundColor,
							clearable: false,
							disableCustomColors: false,
							colors: [
								{ name: __( 'Amarillo Beto', 'aventuras-de-beto' ), color: '#FFE900' },
								{ name: __( 'Celeste', 'aventuras-de-beto' ), color: '#A3D9E9' },
								{ name: __( 'Durazno', 'aventuras-de-beto' ), color: '#F7BF8D' },
								{ name: __( 'Crema', 'aventuras-de-beto' ), color: '#FFFEEC' },
							],
							onChange: function ( value ) { if ( value ) { setAttributes( { backgroundColor: value } ); } },
						} )
					),
					el(
						PanelBody,
						{ title: __( 'Miniatura y video', 'aventuras-de-beto' ), initialOpen: true },
						el(
							MediaUploadCheck,
							null,
							el( MediaUpload, {
								allowedTypes: [ 'image' ],
								value: attributes.imageId,
								onSelect: function ( media ) {
									setAttributes( {
										imageId: media.id,
										imageUrl: media.url,
										imageAlt: media.alt || media.title || '',
									} );
								},
								render: function ( mediaUpload ) {
									return el(
										Button,
										{ variant: 'secondary', onClick: mediaUpload.open },
										attributes.imageId ? __( 'Cambiar miniatura', 'aventuras-de-beto' ) : __( 'Seleccionar miniatura', 'aventuras-de-beto' )
									);
								},
							} )
						),
						attributes.imageId ? el( Button, {
							variant: 'link',
							isDestructive: true,
							onClick: function () { setAttributes( { imageId: 0, imageUrl: '', imageAlt: '' } ); },
						}, __( 'Quitar miniatura', 'aventuras-de-beto' ) ) : null,
						attributes.imageId ? el( TextControl, {
							label: __( 'Texto alternativo de la miniatura', 'aventuras-de-beto' ),
							value: attributes.imageAlt,
							onChange: function ( value ) { setAttributes( { imageAlt: value } ); },
						} ) : null,
						el( TextControl, {
							label: __( 'Enlace del video de YouTube', 'aventuras-de-beto' ),
							help: __( 'Pega el enlace normal, corto o de inserción de YouTube.', 'aventuras-de-beto' ),
							type: 'url',
							value: attributes.videoUrl,
							onChange: function ( value ) { setAttributes( { videoUrl: value } ); },
						} )
					)
				),
				el(
					'section',
					blockProps,
					el(
						'div',
						{ className: 'beto-video-card__inner' },
						el(
							'div',
							{ className: 'beto-video-card__copy' },
							el( RichText, {
								tagName: 'h2',
								className: 'beto-video-card__title',
								value: attributes.title,
								allowedFormats: [ 'core/bold', 'core/italic' ],
								placeholder: __( 'Escribe el título…', 'aventuras-de-beto' ),
								onChange: function ( value ) { setAttributes( { title: value } ); },
							} ),
							el( RichText, {
								tagName: 'div',
								className: 'beto-video-card__content',
								value: attributes.content,
								allowedFormats: [ 'core/bold', 'core/italic', 'core/link' ],
								placeholder: __( 'Escribe el contenido…', 'aventuras-de-beto' ),
								onChange: function ( value ) { setAttributes( { content: value } ); },
							} )
						),
						el(
							'div',
							{ className: 'beto-video-card__media' },
							attributes.imageUrl ? el(
								'button',
								{ className: 'beto-video-card__play', type: 'button', onClick: function ( event ) { event.preventDefault(); } },
								el( 'img', { className: 'beto-video-card__thumbnail', src: attributes.imageUrl, alt: attributes.imageAlt || '' } ),
								el(
									'span',
									{ className: 'beto-video-card__play-icon', 'aria-hidden': true },
									el( 'svg', { viewBox: '0 0 28 20', focusable: false }, el( 'path', { d: 'M27.4 3.1a3.5 3.5 0 0 0-2.5-2.5C22.7 0 14 0 14 0S5.3 0 3.1.6A3.5 3.5 0 0 0 .6 3.1C0 5.3 0 10 0 10s0 4.7.6 6.9a3.5 3.5 0 0 0 2.5 2.5C5.3 20 14 20 14 20s8.7 0 10.9-.6a3.5 3.5 0 0 0 2.5-2.5C28 14.7 28 10 28 10s0-4.7-.6-6.9ZM11.2 14.3V5.7l7.3 4.3-7.3 4.3Z', fill: 'currentColor' } ) )
								)
							) : el( 'div', { className: 'beto-video-card__thumbnail-placeholder' }, __( 'Selecciona la miniatura del video', 'aventuras-de-beto' ) )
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

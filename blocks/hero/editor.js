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
	var ColorPalette = wp.components.ColorPalette;
	var __ = wp.i18n.__;

	// Texto negro o blanco, según cuál contraste más con el color del botón (igual que render.php).
	function buttonTextColor( color ) {
		var hex = color.replace( '#', '' );
		if ( hex.length === 3 ) {
			hex = hex.replace( /./g, '$&$&' );
		}
		var luminance = [ 0.2126, 0.7152, 0.0722 ].reduce( function ( total, weight, index ) {
			var channel = parseInt( hex.substr( index * 2, 2 ), 16 ) / 255;
			return total + weight * ( channel <= 0.04045 ? channel / 12.92 : Math.pow( ( channel + 0.055 ) / 1.055, 2.4 ) );
		}, 0 );
		return luminance > 0.179 ? '#000000' : '#FFFFFF';
	}

	registerBlockType( 'travesuras-de-beto/hero', {
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			// El contenedor del editor envuelve el hero y su onda, igual que las dos piezas de render.php.
			var blockProps = wp.blockEditor.useBlockProps();
			var heroProps = {
				className: 'beto-hero beto-hero--editor',
				style: {
					'--beto-hero-button-color': attributes.buttonColor || '#EF8E30',
					'--beto-hero-button-text': buttonTextColor( attributes.buttonColor || '#EF8E30' ),
				},
			};
			var cloudNames = [
				'cloud-one.svg',
				'cloud-two.svg',
				'cloud-three.svg',
				'cloud-four.svg',
				'cloud-five.svg',
				'cloud-six.svg',
				'cloud-seven.svg',
				'cloud-eight.svg',
			];

			function wavePicker( idKey, urlKey, addLabel, changeLabel ) {
				function update( id, url ) {
					var values = {};
					values[ idKey ] = id;
					values[ urlKey ] = url;
					setAttributes( values );
				}
				return el( 'div', { className: 'components-base-control' },
					el( MediaUploadCheck, null,
						el( MediaUpload, {
							allowedTypes: [ 'image' ],
							value: attributes[ idKey ],
							onSelect: function ( media ) { update( media.id, media.url ); },
							render: function ( mediaUpload ) {
								return el( Button, { variant: 'secondary', onClick: mediaUpload.open }, attributes[ idKey ] ? changeLabel : addLabel );
							},
						} )
					),
					attributes[ idKey ] ? el( Button, { variant: 'link', isDestructive: true, onClick: function () { update( 0, '' ); } }, __( 'Usar la original', 'travesuras-de-beto' ) ) : null
				);
			}

			return el(
				Fragment,
				null,
				el(
					InspectorControls,
					null,
					el(
						PanelBody,
						{ title: __( 'Imagen de Beto', 'travesuras-de-beto' ), initialOpen: true },
						el(
							MediaUploadCheck,
							null,
							el( MediaUpload, {
								allowedTypes: [ 'image' ],
								value: attributes.puppetId,
								onSelect: function ( media ) {
									setAttributes( {
										puppetId: media.id,
										puppetUrl: media.url,
										puppetAlt: media.alt || media.title || 'Beto',
									} );
								},
								render: function ( mediaUpload ) {
									return el(
										Button,
										{ variant: 'secondary', onClick: mediaUpload.open, className: 'beto-hero-editor__media-button' },
										attributes.puppetId ? __( 'Cambiar imagen de Beto', 'travesuras-de-beto' ) : __( 'Seleccionar imagen de Beto', 'travesuras-de-beto' )
									);
								},
							} )
						),
						attributes.puppetId ? el(
							Button,
							{
								variant: 'link',
								isDestructive: true,
								onClick: function () {
									setAttributes( { puppetId: 0, puppetUrl: '', puppetAlt: 'Beto' } );
								},
							},
							__( 'Quitar imagen', 'travesuras-de-beto' )
						) : null,
						attributes.puppetId ? el( TextControl, {
							label: __( 'Texto alternativo', 'travesuras-de-beto' ),
							value: attributes.puppetAlt,
							onChange: function ( value ) { setAttributes( { puppetAlt: value } ); },
						} ) : null
					),
					el(
						PanelBody,
						{ title: __( 'Ondas del cielo y del borde', 'travesuras-de-beto' ), initialOpen: false },
						el( 'p', { className: 'components-base-control__help' }, __( 'Banda del cielo: forma clara pegada arriba. Onda inferior: color de la sección siguiente abajo y transparente arriba.', 'travesuras-de-beto' ) ),
						wavePicker( 'topWaveId', 'topWaveUrl', __( 'Subir banda del cielo', 'travesuras-de-beto' ), __( 'Cambiar banda del cielo', 'travesuras-de-beto' ) ),
						wavePicker( 'waveId', 'waveUrl', __( 'Subir onda inferior', 'travesuras-de-beto' ), __( 'Cambiar onda inferior', 'travesuras-de-beto' ) )
					),
					el(
						PanelBody,
						{ title: __( 'Botón de WhatsApp', 'travesuras-de-beto' ), initialOpen: false },
						el( TextControl, {
							label: __( 'Texto del botón', 'travesuras-de-beto' ),
							value: attributes.buttonText,
							onChange: function ( value ) { setAttributes( { buttonText: value } ); },
						} ),
						el( TextControl, {
							label: __( 'Enlace de WhatsApp', 'travesuras-de-beto' ),
							help: __( 'Usa un enlace como https://wa.me/50212345678. Sin enlace, el botón no se muestra en el sitio.', 'travesuras-de-beto' ),
							type: 'url',
							value: attributes.buttonUrl,
							onChange: function ( value ) { setAttributes( { buttonUrl: value } ); },
						} ),
						el( 'p', { className: 'components-base-control__label' }, __( 'Color del botón', 'travesuras-de-beto' ) ),
						el( ColorPalette, {
							value: attributes.buttonColor,
							clearable: false,
							disableCustomColors: false,
							colors: [
								{ name: __( 'Naranja Beto', 'travesuras-de-beto' ), color: '#EF8E30' },
								{ name: __( 'Verde azulado', 'travesuras-de-beto' ), color: '#13454D' },
								{ name: __( 'Amarillo', 'travesuras-de-beto' ), color: '#FFE900' },
							],
							onChange: function ( value ) { if ( value ) { setAttributes( { buttonColor: value } ); } },
						} )
					)
				),
				el(
					'div',
					blockProps,
				el(
					'section',
					heroProps,
					el( 'img', { className: 'beto-hero__sky', src: attributes.topWaveUrl || window.BetoHeroBlock.cloudBase + 'hero-top-wave.svg', alt: '', 'aria-hidden': true } ),
					el( 'span', { className: 'beto-hero__sun', 'aria-hidden': true } ),
					el(
						'div',
						{ className: 'beto-hero__clouds', 'aria-hidden': true },
						cloudNames.map( function ( cloud, index ) {
							return el( 'span', { key: cloud, className: 'beto-hero__cloud beto-hero__cloud--' + [ 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight' ][ index ] },
								el( 'img', { src: window.BetoHeroBlock.cloudBase + cloud, alt: '', width: 300, height: 160 } )
							);
						} )
					),
					el(
						'div',
						{ className: 'beto-hero__inner' },
						el(
							'div',
							{ className: 'beto-hero__copy' },
							el( RichText, {
								tagName: 'h1',
								className: 'beto-hero__title',
								value: attributes.title,
								allowedFormats: [ 'core/bold', 'core/italic' ],
								placeholder: __( 'Escribe el título…', 'travesuras-de-beto' ),
								onChange: function ( value ) { setAttributes( { title: value } ); },
							} ),
							el( RichText, {
								tagName: 'div',
								className: 'beto-hero__content',
								value: attributes.content,
								allowedFormats: [ 'core/bold', 'core/italic', 'core/link' ],
								placeholder: __( 'Escribe el contenido…', 'travesuras-de-beto' ),
								onChange: function ( value ) { setAttributes( { content: value } ); },
							} ),
							el(
								'a',
								{ className: 'beto-hero__button', href: attributes.buttonUrl || '#', style: { '--beto-hero-button-color': attributes.buttonColor || '#EF8E30' }, onClick: function ( event ) { event.preventDefault(); } },
								el( 'span', null, attributes.buttonText ),
								el(
									'svg',
									{ className: 'beto-hero__button-icon', viewBox: '0 0 24 24', 'aria-hidden': true, focusable: false },
									el( 'path', { d: 'M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.3-4.8a8.5 8.5 0 1 1 16.2-3.9Z', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } ),
									el( 'path', { d: 'M8.3 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.9c.1.2 0 .4-.1.6l-.6.7c-.2.2-.2.4 0 .6.5.9 1.3 1.7 2.2 2.2.2.1.4.1.6-.1l.8-1c.2-.2.4-.3.7-.2l1.8.9c.3.1.4.3.4.5 0 .4-.2 1.2-.7 1.6-.5.5-1.2.8-2 .8s-2-.4-3.4-1.2c-1.7-1-3.1-2.7-3.5-3.2-.4-.6-1.1-1.6-1.1-2.7s.5-1.7.8-2.1Z', fill: 'currentColor' } )
								)
							),
							attributes.buttonText && ! attributes.buttonUrl ? el( 'p', { className: 'beto-editor-hint' }, __( 'Sin enlace, este botón no se muestra en el sitio.', 'travesuras-de-beto' ) ) : null
						),
						el(
							'div',
							{ className: 'beto-hero__visual' },
							attributes.puppetUrl ? el( 'img', { className: 'beto-hero__puppet', src: attributes.puppetUrl, alt: attributes.puppetAlt || 'Beto' } ) : el( 'div', { className: 'beto-hero__image-placeholder' }, __( 'Selecciona aquí la imagen de Beto', 'travesuras-de-beto' ) )
						)
					)
				),
				el( 'div', { className: 'beto-hero__divider', 'aria-hidden': true },
					el( 'img', { src: attributes.waveUrl || window.BetoHeroBlock.cloudBase + 'hero-bottom-wave.svg', alt: '', width: 1728, height: 153 } )
				)
				)
			);
		},
		save: function () {
			return null;
		},
	} );
} )( window.wp );

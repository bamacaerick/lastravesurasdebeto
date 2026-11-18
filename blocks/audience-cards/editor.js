( function ( wp ) {
	var el = wp.element.createElement;
	var Fragment = wp.element.Fragment;
	var registerBlockType = wp.blocks.registerBlockType;
	var RichText = wp.blockEditor.RichText;
	var InspectorControls = wp.blockEditor.InspectorControls;
	var PanelBody = wp.components.PanelBody;
	var TextareaControl = wp.components.TextareaControl;
	var TextControl = wp.components.TextControl;
	var MediaUpload = wp.blockEditor.MediaUpload;
	var MediaUploadCheck = wp.blockEditor.MediaUploadCheck;
	var Button = wp.components.Button;
	var ColorPalette = wp.components.ColorPalette;
	var __ = wp.i18n.__;

	registerBlockType( 'aventuras-de-beto/audience-cards', {
		edit: function ( props ) {
			var cards = Array.isArray( props.attributes.cards ) ? props.attributes.cards : [];
			var setAttributes = props.setAttributes;
			var blockProps = wp.blockEditor.useBlockProps( { className: 'beto-audience-cards' } );
			var colors = [
				{ name: __( 'Celeste', 'aventuras-de-beto' ), color: '#9DDEE5' },
				{ name: __( 'Amarillo', 'aventuras-de-beto' ), color: '#FFE900' },
				{ name: __( 'Naranja', 'aventuras-de-beto' ), color: '#F28E2B' },
				{ name: __( 'Crema', 'aventuras-de-beto' ), color: '#FFFEEC' },
			];

			function updateCard( index, key, value ) {
				var values = {};
				values[key] = value;
				updateCardValues( index, values );
			}

			function updateCardValues( index, values ) {
				var updated = cards.map( function ( card, cardIndex ) {
					return cardIndex === index ? Object.assign( {}, card, values ) : card;
				} );
				setAttributes( { cards: updated } );
			}

			return el(
				Fragment,
				null,
				el(
					InspectorControls,
					null,
					cards.map( function ( card, index ) {
						return el(
							PanelBody,
							{ key: 'card-panel-' + index, title: __( 'Tarjeta ', 'aventuras-de-beto' ) + ( index + 1 ), initialOpen: index === 0 },
							el( TextareaControl, {
								label: __( 'Elementos de la lista (uno por línea)', 'aventuras-de-beto' ),
								value: card.items || '',
								rows: 7,
								onChange: function ( value ) { updateCard( index, 'items', value ); },
							} ),
							el( TextControl, {
								label: __( 'Texto del botón', 'aventuras-de-beto' ),
								value: card.buttonText || '',
								onChange: function ( value ) { updateCard( index, 'buttonText', value ); },
							} ),
							el( TextControl, {
								label: __( 'Enlace del botón', 'aventuras-de-beto' ),
								type: 'url',
								value: card.buttonUrl || '',
								onChange: function ( value ) { updateCard( index, 'buttonUrl', value ); },
							} ),
							el( 'div', { className: 'beto-audience-cards__icon-control' },
								el( 'p', { className: 'components-base-control__label' }, __( 'Icono SVG del botón (opcional)', 'aventuras-de-beto' ) ),
								el( MediaUploadCheck, null,
									el( MediaUpload, {
										allowedTypes: [ 'image/svg+xml' ],
										value: card.buttonIconId || 0,
										onSelect: function ( media ) {
											updateCardValues( index, { buttonIconId: media.id || 0, buttonIconUrl: media.url || '' } );
										},
										render: function ( mediaUpload ) {
											return el( Button, { variant: 'secondary', onClick: mediaUpload.open }, card.buttonIconUrl ? __( 'Cambiar icono SVG', 'aventuras-de-beto' ) : __( 'Subir o elegir icono SVG', 'aventuras-de-beto' ) );
										},
									} )
								),
								card.buttonIconUrl ? el( Button, {
									variant: 'link',
									isDestructive: true,
									onClick: function () {
										updateCardValues( index, { buttonIconId: 0, buttonIconUrl: '' } );
									},
								}, __( 'Quitar icono', 'aventuras-de-beto' ) ) : null,
								el( 'p', { className: 'components-help' }, __( 'Puedes subirlo desde tu computadora o elegirlo de la biblioteca.', 'aventuras-de-beto' ) )
							),
							el( 'p', { className: 'components-base-control__label' }, __( 'Color de la tarjeta', 'aventuras-de-beto' ) ),
							el( ColorPalette, {
								value: card.backgroundColor,
								clearable: false,
								disableCustomColors: false,
								colors: colors,
								onChange: function ( value ) { if ( value ) { updateCard( index, 'backgroundColor', value ); } },
							} )
						);
					} )
				),
				el(
					'div',
					blockProps,
					el(
						'div',
						{ className: 'beto-audience-cards__grid' },
						cards.map( function ( card, index ) {
							var items = ( card.items || '' ).split( /\r\n|\r|\n/ ).filter( function ( item ) { return item.trim() !== ''; } );
							return el(
								'article',
								{ key: 'card-' + index, className: 'beto-audience-cards__card', style: { '--beto-audience-card-bg': card.backgroundColor || colors[index % colors.length].color } },
								el( RichText, {
									tagName: 'h3',
									className: 'beto-audience-cards__title',
									value: card.title || '',
									allowedFormats: [ 'core/bold', 'core/italic' ],
									placeholder: __( 'Título de la tarjeta…', 'aventuras-de-beto' ),
									onChange: function ( value ) { updateCard( index, 'title', value ); },
								} ),
								el( 'ul', { className: 'beto-audience-cards__list' }, items.map( function ( item, itemIndex ) { return el( 'li', { key: 'item-' + itemIndex }, item ); } ) ),
								el( 'span', { className: 'beto-audience-cards__button' },
									el( 'span', null, card.buttonText || __( 'Botón', 'aventuras-de-beto' ) ),
									card.buttonIconUrl ? el( 'img', { src: card.buttonIconUrl, alt: '', 'aria-hidden': true } ) : el( 'span', { 'aria-hidden': true }, '→' )
								)
							);
						} )
					)
				)
			);
		},
		save: function () {
			return null;
		},
	} );
} )( window.wp );

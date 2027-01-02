( function ( wp ) {
	var el = wp.element.createElement;
	var Fragment = wp.element.Fragment;
	var registerBlockType = wp.blocks.registerBlockType;
	var RichText = wp.blockEditor.RichText;
	var InspectorControls = wp.blockEditor.InspectorControls;
	var PanelBody = wp.components.PanelBody;
	var TextareaControl = wp.components.TextareaControl;
	var ColorPalette = wp.components.ColorPalette;
	var useSettings = wp.blockEditor.useSettings;
	var __ = wp.i18n.__;

	registerBlockType( 'travesuras-de-beto/audience-cards', {
		edit: function ( props ) {
			var cards = Array.isArray( props.attributes.cards ) ? props.attributes.cards : [];
			var setAttributes = props.setAttributes;
			var blockProps = wp.blockEditor.useBlockProps( { className: 'beto-audience-cards' } );
			var colors = useSettings( 'color.palette' )[ 0 ];
			var buttonKeys = { text: 'buttonText', url: 'buttonUrl', icon: 'buttonIcon', iconId: 'buttonIconId', iconUrl: 'buttonIconUrl' };

			function buttonValues( card ) {
				return { text: card.buttonText, url: card.buttonUrl, icon: card.buttonIcon, iconId: card.buttonIconId, iconUrl: card.buttonIconUrl };
			}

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
							{ key: 'card-panel-' + index, title: __( 'Tarjeta ', 'travesuras-de-beto' ) + ( index + 1 ), initialOpen: index === 0 },
							el( TextareaControl, {
								label: __( 'Elementos de la lista (uno por línea)', 'travesuras-de-beto' ),
								value: card.items || '',
								rows: 7,
								onChange: function ( value ) { updateCard( index, 'items', value ); },
							} ),
							window.betoButton.controls( buttonValues( card ), function ( changes ) {
								var values = {};
								Object.keys( changes ).forEach( function ( key ) { values[ buttonKeys[ key ] ] = changes[ key ]; } );
								updateCardValues( index, values );
							} ),
							el( 'p', { className: 'components-base-control__label' }, __( 'Color de la tarjeta', 'travesuras-de-beto' ) ),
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
								{ key: 'card-' + index, className: 'beto-audience-cards__card', style: { '--beto-audience-card-bg': card.backgroundColor || '#9DDEE5' } },
								el( RichText, {
									tagName: 'h3',
									className: 'beto-audience-cards__title',
									value: card.title || '',
									allowedFormats: [ 'core/bold', 'core/italic' ],
									placeholder: __( 'Título de la tarjeta…', 'travesuras-de-beto' ),
									onChange: function ( value ) { updateCard( index, 'title', value ); },
								} ),
								el( 'ul', { className: 'beto-audience-cards__list' }, items.map( function ( item, itemIndex ) { return el( 'li', { key: 'item-' + itemIndex }, item ); } ) ),
								card.buttonText ? el( 'div', { className: 'beto-audience-cards__action' },
									window.betoButton.preview( buttonValues( card ), 'beto-audience-cards__button' )
								) : null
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

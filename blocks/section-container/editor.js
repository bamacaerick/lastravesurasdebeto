( function ( wp ) {
	var el = wp.element.createElement;
	var Fragment = wp.element.Fragment;
	var registerBlockType = wp.blocks.registerBlockType;
	var InnerBlocks = wp.blockEditor.InnerBlocks;
	var useInnerBlocksProps = wp.blockEditor.useInnerBlocksProps;
	var useSettings = wp.blockEditor.useSettings;
	var InspectorControls = wp.blockEditor.InspectorControls;
	var MediaUpload = wp.blockEditor.MediaUpload;
	var MediaUploadCheck = wp.blockEditor.MediaUploadCheck;
	var PanelBody = wp.components.PanelBody;
	var Button = wp.components.Button;
	var ColorPalette = wp.components.ColorPalette;
	var RangeControl = wp.components.RangeControl;
	var SelectControl = wp.components.SelectControl;
	var __ = wp.i18n.__;

	registerBlockType( 'travesuras-de-beto/section-container', {
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var isRepeat = attributes.backgroundMode === 'repeat';
			var palette = useSettings( 'color.palette' )[ 0 ];
			// Mismas clases y estilos que render.php, para que el editor se vea como el sitio.
			var blockProps = wp.blockEditor.useBlockProps( {
				className: 'beto-section-container' + ( attributes.separatorUrl ? ' beto-section-container--separator' : '' ),
				style: { backgroundColor: attributes.backgroundColor || 'transparent' },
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
			var innerBlocksProps = useInnerBlocksProps(
				{ className: 'beto-section-container__inner' },
				{ allowedBlocks: allowedBlocks, renderAppender: InnerBlocks.ButtonBlockAppender }
			);

			function imagePicker( idKey, urlKey, addLabel, changeLabel, removeLabel ) {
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
					attributes[ idKey ] ? el( Button, { variant: 'link', isDestructive: true, onClick: function () { update( 0, '' ); } }, removeLabel ) : null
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
						{ title: __( 'Fondo de la sección', 'travesuras-de-beto' ), initialOpen: true },
						el( 'p', { className: 'components-base-control__label' }, __( 'Color de fondo', 'travesuras-de-beto' ) ),
						el( ColorPalette, {
							value: attributes.backgroundColor,
							clearable: true,
							disableCustomColors: false,
							colors: palette,
							onChange: function ( value ) { setAttributes( { backgroundColor: value || '' } ); },
						} ),
						imagePicker( 'backgroundImageId', 'backgroundImageUrl', __( 'Subir imagen o patrón', 'travesuras-de-beto' ), __( 'Cambiar imagen o patrón', 'travesuras-de-beto' ), __( 'Quitar imagen o patrón', 'travesuras-de-beto' ) ),
						attributes.backgroundImageId ? el( SelectControl, {
							label: __( 'Cómo mostrar la imagen', 'travesuras-de-beto' ),
							value: attributes.backgroundMode,
							options: [
								{ label: __( 'Cubrir la sección', 'travesuras-de-beto' ), value: 'cover' },
								{ label: __( 'Repetir como patrón', 'travesuras-de-beto' ), value: 'repeat' },
							],
							onChange: function ( value ) { setAttributes( { backgroundMode: value } ); },
						} ) : null,
						attributes.backgroundImageId && isRepeat ? el( RangeControl, {
							label: __( 'Tamaño del patrón (px)', 'travesuras-de-beto' ),
							value: attributes.patternSize,
							min: 40,
							max: 800,
							onChange: function ( value ) { setAttributes( { patternSize: value || 240 } ); },
						} ) : null,
						attributes.backgroundImageId ? el( RangeControl, {
							label: __( 'Intensidad de la imagen', 'travesuras-de-beto' ),
							value: attributes.backgroundImageOpacity,
							min: 0,
							max: 100,
							onChange: function ( value ) { setAttributes( { backgroundImageOpacity: value } ); },
						} ) : null
					),
					el(
						PanelBody,
						{ title: __( 'Separador inferior', 'travesuras-de-beto' ), initialOpen: false },
						el( 'p', { className: 'components-base-control__help' }, __( 'Sube la forma con el color de la sección siguiente y el resto transparente.', 'travesuras-de-beto' ) ),
						imagePicker( 'separatorId', 'separatorUrl', __( 'Subir separador', 'travesuras-de-beto' ), __( 'Cambiar separador', 'travesuras-de-beto' ), __( 'Quitar separador', 'travesuras-de-beto' ) )
					)
				),
				el(
					'section',
					blockProps,
					attributes.backgroundImageUrl ? el( 'span', {
						className: 'beto-section-container__background' + ( isRepeat ? ' beto-section-container__background--repeat' : '' ),
						'aria-hidden': true,
						style: {
							backgroundImage: 'url("' + attributes.backgroundImageUrl + '")',
							backgroundSize: isRepeat ? attributes.patternSize + 'px auto' : undefined,
							opacity: attributes.backgroundImageOpacity / 100,
						},
					} ) : null,
					el( 'div', innerBlocksProps ),
					attributes.separatorUrl ? el( 'img', { className: 'beto-section-container__separator', src: attributes.separatorUrl, alt: '', 'aria-hidden': true } ) : null
				)
			);
		},
		save: function () {
			return el( InnerBlocks.Content );
		},
	} );
} )( window.wp );

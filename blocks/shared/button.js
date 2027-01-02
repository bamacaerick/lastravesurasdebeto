// Vista de editor del botón compartido. Debe coincidir con inc/buttons.php.
( function ( wp ) {
	var el = wp.element.createElement;
	var __ = wp.i18n.__;

	var paths = {
		whatsapp: [ { d: 'M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.3-4.8a8.5 8.5 0 1 1 16.2-3.9Z' }, { d: 'M8.3 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.9c.1.2 0 .4-.1.6l-.6.7c-.2.2-.2.4 0 .6.5.9 1.3 1.7 2.2 2.2.2.1.4.1.6-.1l.8-1c.2-.2.4-.3.7-.2l1.8.9c.3.1.4.3.4.5 0 .4-.2 1.2-.7 1.6-.5.5-1.2.8-2 .8s-2-.4-3.4-1.2c-1.7-1-3.1-2.7-3.5-3.2-.4-.6-1.1-1.6-1.1-2.7s.5-1.7.8-2.1Z', fill: 'currentColor', stroke: 'none' } ],
		youtube: [ { d: 'M5 5.5h14a2.5 2.5 0 0 1 2.5 2.5v8a2.5 2.5 0 0 1-2.5 2.5H5A2.5 2.5 0 0 1 2.5 16V8A2.5 2.5 0 0 1 5 5.5Z' }, { d: 'm10 9 5 3-5 3Z' } ],
		arrow: [ { d: 'M5 12h13M12 5l7 7-7 7' } ],
	};

	function icon( name ) {
		if ( ! paths[ name ] ) {
			return null;
		}
		return el( 'svg', { className: 'beto-button-icon', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: false },
			paths[ name ].map( function ( props, index ) { return el( 'path', Object.assign( { key: index }, props ) ); } )
		);
	}

	function iconElement( values ) {
		if ( values.icon !== 'custom' ) {
			return icon( values.icon );
		}
		return values.iconUrl ? el( 'img', { className: 'beto-button-icon', src: values.iconUrl, alt: '', 'aria-hidden': true } ) : null;
	}

	// Selector para subir un icono propio o elegirlo de la biblioteca.
	function uploader( values, onChange ) {
		return el( 'div', { key: 'upload', className: 'components-base-control' },
			el( wp.blockEditor.MediaUploadCheck, null,
				el( wp.blockEditor.MediaUpload, {
					allowedTypes: [ 'image' ],
					value: values.iconId || 0,
					onSelect: function ( media ) { onChange( { iconId: media.id, iconUrl: media.url } ); },
					render: function ( mediaUpload ) {
						return el( wp.components.Button, { variant: 'secondary', onClick: mediaUpload.open }, values.iconUrl ? __( 'Cambiar icono', 'travesuras-de-beto' ) : __( 'Subir icono', 'travesuras-de-beto' ) );
					},
				} )
			),
			values.iconUrl ? el( wp.components.Button, { variant: 'link', isDestructive: true, onClick: function () { onChange( { iconId: 0, iconUrl: '' } ); } }, __( 'Quitar icono', 'travesuras-de-beto' ) ) : null,
			el( 'p', { className: 'components-base-control__help' }, __( 'El icono subido conserva sus colores. Usa uno blanco sobre botones oscuros.', 'travesuras-de-beto' ) )
		);
	}

	window.betoButton = {
		// Campos de texto, enlace e icono. onChange recibe un objeto con las claves que cambian
		// ( text, url, icon, iconId, iconUrl ), para guardarlas en una sola actualización.
		controls: function ( values, onChange ) {
			return [
				el( wp.components.TextControl, { key: 'text', label: __( 'Texto del botón', 'travesuras-de-beto' ), help: __( 'Déjalo vacío para ocultar el botón.', 'travesuras-de-beto' ), value: values.text || '', onChange: function ( value ) { onChange( { text: value } ); } } ),
				el( wp.components.TextControl, { key: 'url', label: __( 'Enlace del botón', 'travesuras-de-beto' ), help: __( 'Sin enlace, este botón no se muestra en el sitio.', 'travesuras-de-beto' ), type: 'url', value: values.url || '', onChange: function ( value ) { onChange( { url: value } ); } } ),
				el( wp.components.SelectControl, {
					key: 'icon',
					label: __( 'Icono', 'travesuras-de-beto' ),
					value: values.icon || 'none',
					options: [
						{ label: __( 'Sin icono', 'travesuras-de-beto' ), value: 'none' },
						{ label: 'WhatsApp', value: 'whatsapp' },
						{ label: 'YouTube', value: 'youtube' },
						{ label: __( 'Flecha', 'travesuras-de-beto' ), value: 'arrow' },
						{ label: __( 'Subir el mío', 'travesuras-de-beto' ), value: 'custom' },
					],
					onChange: function ( value ) { onChange( { icon: value } ); },
				} ),
				values.icon === 'custom' ? uploader( values, onChange ) : null,
			];
		},
		// El botón tal como se verá, con un aviso si le falta el enlace.
		preview: function ( values, className, style ) {
			if ( ! values.text ) {
				return null;
			}
			return el( wp.element.Fragment, null,
				el( 'span', { className: className, style: style }, el( 'span', null, values.text ), iconElement( values ) ),
				values.url ? null : el( 'p', { className: 'beto-editor-hint' }, __( 'Sin enlace, este botón no se muestra en el sitio.', 'travesuras-de-beto' ) )
			);
		},
	};
} )( window.wp );

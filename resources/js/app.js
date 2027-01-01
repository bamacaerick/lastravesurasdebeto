// Open the YouTube player only after the visitor activates the video card.
document.addEventListener( 'click', function ( event ) {
	var trigger = event.target.closest( '[data-video-embed-url]' );
	if ( trigger ) {
		var dialogId = trigger.getAttribute( 'aria-controls' );
		var dialog = dialogId ? document.getElementById( dialogId ) : null;
		var frame = dialog ? dialog.querySelector( '[data-video-frame]' ) : null;

		if ( dialog && frame && typeof dialog.showModal === 'function' ) {
			frame.src = trigger.getAttribute( 'data-video-embed-url' );
			dialog.showModal();
		}
		return;
	}

	var closeButton = event.target.closest( '[data-video-close]' );
	if ( closeButton ) {
		var parentDialog = closeButton.closest( 'dialog' );
		if ( parentDialog && parentDialog.open ) {
			parentDialog.close();
		}
	}
} );

function setupVideoDialogs() {
	document.querySelectorAll( '.beto-video-card__dialog' ).forEach( function ( dialog ) {
		dialog.addEventListener( 'click', function ( event ) {
			if ( event.target === dialog ) {
				dialog.close();
			}
		} );

		dialog.addEventListener( 'close', function () {
			var frame = dialog.querySelector( '[data-video-frame]' );
			if ( frame ) {
				frame.src = 'about:blank';
			}
		} );
	} );
}

// En desarrollo el script se carga en el <head>, antes de que existan los diálogos.
if ( document.readyState === 'loading' ) {
	document.addEventListener( 'DOMContentLoaded', setupVideoDialogs );
} else {
	setupVideoDialogs();
}

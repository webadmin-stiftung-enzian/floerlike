/**
 * Sanft zu Ankern scrollen.
 *
 * Gilt für Links auf ein Ziel auf derselben Seite (href="#abschnitt" oder
 * "/seite/#abschnitt", wenn man schon auf /seite/ ist). Bewusst kein
 * html { scroll-behavior: smooth } -- das würde auch die Scrollpositionen
 * animieren, die ScrollTrigger (Navbar) selbst setzt.
 *
 * Die Navbar verschwindet beim Runterscrollen und kommt beim Hochscrollen
 * zurück (navbar-animation.js). Geht es nach oben, bleibt deshalb ihre Höhe
 * frei, sonst läge sie über dem Anfang des Ziels.
 *
 * Danach steht der Anker in der Adresse (wie beim normalen Sprung), und der
 * Fokus liegt auf dem Ziel -- Tastatur und Screenreader machen dort weiter.
 * Bei "Bewegung reduzieren" springt die Seite ohne Animation.
 */
( function () {
	const reduceMotion = window.matchMedia( '(prefers-reduced-motion: reduce)' );

	document.addEventListener( 'click', ( event ) => {
		const link = event.target.closest( 'a[href*="#"]' );
		if ( ! link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ) {
			return;
		}

		const url = new URL( link.href, window.location.href );
		if ( url.origin !== window.location.origin || url.pathname !== window.location.pathname || url.search !== window.location.search || ! url.hash ) {
			return;
		}

		const target = document.getElementById( decodeURIComponent( url.hash.slice( 1 ) ) );
		if ( ! target ) {
			return;
		}

		event.preventDefault();

		const targetTop = target.getBoundingClientRect().top;
		const navbar = document.querySelector( 'header>div>div:has(nav)' );
		const offset = targetTop < 0 && navbar ? navbar.getBoundingClientRect().height : 0;

		window.scrollTo( {
			top: window.scrollY + targetTop - offset,
			behavior: reduceMotion.matches ? 'auto' : 'smooth',
		} );

		window.history.pushState( null, '', url.hash );

		if ( ! target.matches( 'a, button, input, select, textarea, [tabindex]' ) ) {
			target.setAttribute( 'tabindex', '-1' );
		}
		target.focus( { preventScroll: true } );
	} );
} )();

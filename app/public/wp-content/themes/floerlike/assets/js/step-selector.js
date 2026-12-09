/**
 * Schritt-Auswahl (section.contact.event .steps).
 *
 * Im Editor: eine Gruppe mit der CSS-Klasse "steps", darin je Schritt eine
 * Gruppe mit Überschrift und Absatz. Jede dieser Gruppen wird eine Karte;
 * für jede entsteht ein runder Knopf mit ihrer Nummer, die Knöpfe sind durch
 * einen Strich verbunden. Die Karten liegen als Stapel übereinander (alle in
 * derselben Grid-Zelle, main.css):
 *
 *   <div class="step-selector">
 *     <div class="step-selector__nav"> (1)──(2)──(3)… </div>   ← Zeile 1
 *     <div class="steps"> Kartenstapel </div>                 ← Zeile 2
 *   </div>
 *
 * Die Karten liegen deckungsgleich, die aktive oben. Vorwärts gleitet die
 * oberste Karte nach links weg und gibt die darunter frei; rückwärts kommt
 * sie von links zurück auf den Stapel.
 *
 * Verdeckte Karten sind inert (nicht anklickbar, nicht vorgelesen). Ohne
 * Skript oder GSAP (und im Editor) stehen die Schritte untereinander; bei
 * "Bewegung reduzieren" wechseln die Karten ohne Animation.
 */

( function () {
	if ( ! window.gsap ) {
		return;
	}

	const reduceMotion = window.matchMedia( '(prefers-reduced-motion: reduce)' );

	// Lage einer Karte, je nach Abstand zur aktiven (0 = oben, positiv =
	// darunter im Stapel, negativ = schon abgelegt, links ausserhalb).
	function placement( distance, count ) {
		if ( distance < 0 ) {
			return { x: '-60%', autoAlpha: 0, zIndex: count + 1 };
		}
		return { x: 0, autoAlpha: 1, zIndex: count - distance };
	}

	function setup( steps ) {
		const items = Array.from( steps.children );
		if ( items.length < 2 ) {
			return;
		}

		const wrapper = document.createElement( 'div' );
		wrapper.className = 'step-selector';
		const nav = document.createElement( 'div' );
		nav.className = 'step-selector__nav';
		steps.before( wrapper );
		wrapper.append( nav, steps );

		const buttons = items.map( ( item, index ) => {
			if ( index > 0 ) {
				const line = document.createElement( 'span' );
				line.className = 'step-selector__line';
				line.setAttribute( 'aria-hidden', 'true' );
				nav.append( line );
			}
			const button = document.createElement( 'button' );
			button.type = 'button';
			button.className = 'step-selector__button button outline';
			button.textContent = index + 1;
			// Vorgelesen wird die Überschrift des Schritts, nicht nur die Zahl.
			const title = item.querySelector( 'h1, h2, h3, h4, h5, h6' );
			button.setAttribute( 'aria-label', `${ index + 1 }. ${ ( title || item ).textContent.trim() }` );
			button.addEventListener( 'click', () => select( index ) );
			nav.append( button );
			return button;
		} );

		let current = -1;
		function select( index, instant = false ) {
			if ( index === current ) {
				return;
			}
			current = index;

			items.forEach( ( item, i ) => {
				const active = i === index;
				buttons[ i ].classList.toggle( 'is-selected', active );
				buttons[ i ].setAttribute( 'aria-pressed', active );
				item.inert = ! active;

				const target = placement( i - index, items.length );
				// Die Stapelreihenfolge sofort -- die wegfliegende Karte bleibt
				// so oben, die zurückkommende landet gleich oben.
				gsap.set( item, { zIndex: target.zIndex } );
				delete target.zIndex;

				if ( instant || reduceMotion.matches ) {
					gsap.set( item, target );
				} else {
					gsap.to( item, { ...target, duration: 0.55, ease: 'power3.inOut', overwrite: true } );
				}
			} );
		}

		select( 0, true );
	}

	document.querySelectorAll( 'section.contact.event .steps' ).forEach( setup );
} )();

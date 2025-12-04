document.addEventListener('DOMContentLoaded', () => {
	const marker = document.getElementById('marker');
	// Updated selector to match new HTML class
	const navLinks = document.querySelectorAll('.nav-item');
	const sections = document.querySelectorAll('section'); // Select all sections
	const sidebar = document.querySelector('.sidebar-container');

	if (!marker || !sidebar || navLinks.length === 0) return;

	let isClickScrolling = false;
	let clickScrollTimeout;

	const updateMarker = targetLink => {
		if (!targetLink) return;

		const top = targetLink.offsetTop;
		const height = targetLink.offsetHeight;
		const width = targetLink.offsetWidth;

		marker.style.height = `${height}px`;
		marker.style.width = `${width}px`;
		marker.style.transform = `translateY(${top}px)`;
		marker.style.opacity = '1';

		navLinks.forEach(l => l.classList.remove('active'));
		targetLink.classList.add('active');
	};

	const observerOptions = {
		root: null,
		rootMargin: '-45% 0px -45% 0px',
		threshold: 0,
	};

	const observer = new IntersectionObserver(entries => {
		if (isClickScrolling) return;

		entries.forEach(entry => {
			if (entry.isIntersecting) {
				const id = entry.target.getAttribute('id');
				// Updated selector
				const matchingLink = document.querySelector(`.nav-item[href="#${id}"]`);
				if (matchingLink) {
					updateMarker(matchingLink);
				}
			}
		});
	}, observerOptions);

	sections.forEach(section => observer.observe(section));

	navLinks.forEach(link => {
		link.addEventListener('click', e => {
			e.preventDefault();

			const targetId = link.getAttribute('href').substring(1);
			const targetSection = document.getElementById(targetId);
			if (!targetSection) return;

			isClickScrolling = true;
			clearTimeout(clickScrollTimeout);

			updateMarker(link);

			window.scrollTo({
				top: targetSection.offsetTop,
				behavior: 'smooth',
			});

			clickScrollTimeout = setTimeout(() => {
				isClickScrolling = false;
			}, 800);
		});
	});

	const init = () => {
		const center = window.scrollY + window.innerHeight / 2;
		let activeFound = false;

		sections.forEach(section => {
			if (activeFound) return;
			const top = section.offsetTop;
			const bottom = top + section.offsetHeight;

			if (center >= top && center < bottom) {
				const id = section.getAttribute('id');
				const link = document.querySelector(`.nav-item[href="#${id}"]`);
				if (link) {
					updateMarker(link);
					activeFound = true;
				}
			}
		});

		if (!activeFound && navLinks.length > 0) {
			updateMarker(navLinks[0]);
		}
	};

	setTimeout(init, 100);

	window.addEventListener('resize', () => {
		const active = document.querySelector('.nav-item.active');
		if (active) updateMarker(active);
	});
});

document.addEventListener('DOMContentLoaded', () => {
	// Configuration
	const staggerDelay = 150; // milliseconds between each card animation
	const animationOptions = {
		threshold: 0.1, // Trigger when 10% of element is visible
		rootMargin: '0px 0px -50px 0px', // Trigger slightly before element is fully in view
	};

	// Track which cards have been animated to prevent re-triggering
	const animatedCards = new WeakSet();

	// Create observer for cards
	const cardObserver = new IntersectionObserver(entries => {
		entries.forEach(entry => {
			if (entry.isIntersecting && !animatedCards.has(entry.target)) {
				const card = entry.target;
				const cardsContainer = card.closest('.slide-section') || card.parentElement;

				if (cardsContainer) {
					// Get all cards in the same container/section
					const allCards = Array.from(cardsContainer.querySelectorAll('.info-card'));
					const cardIndex = allCards.indexOf(card);

					if (cardIndex !== -1) {
						// Apply staggered delay based on position in container
						setTimeout(() => {
							if (!animatedCards.has(card)) {
								card.style.animation = 'var(--animate-fade-in-up)';
								card.style.opacity = '1';
								card.style.transform = 'translateY(0)';
								animatedCards.add(card);
							}
						}, cardIndex * staggerDelay);
					}
				}

				// Unobserve this specific card after handling
				cardObserver.unobserve(card);
			}
		});
	}, animationOptions);

// 	// Observe all info cards on the page
// 	document.querySelectorAll('.info-card').forEach(card => {
// 		// Set initial state
// 		card.style.opacity = '0';
// 		card.style.transform = 'translateY(20px)';
// 		card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

// 		// Start observing
// 		cardObserver.observe(card);
// 	});
});

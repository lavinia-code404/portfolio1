const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const revealElements = document.querySelectorAll("[data-reveal]");

if (prefersReducedMotion) {
	revealElements.forEach((element) => {
		element.classList.remove("opacity-0", "translate-y-8");
	});
} else {
	const revealObserver = new IntersectionObserver(
		(entries, observer) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) {
					return;
				}

				entry.target.classList.remove("opacity-0", "translate-y-8");
				entry.target.classList.add("opacity-100", "translate-y-0");
				observer.unobserve(entry.target);
			});
		},
		{
			threshold: 0.18,
			rootMargin: "0px 0px -60px 0px"
		}
	);

	revealElements.forEach((element, index) => {
		element.style.transitionDelay = `${index * 90}ms`;
		revealObserver.observe(element);
	});
}

const spotlight = document.getElementById("spotlight");

if (spotlight && !prefersReducedMotion) {
	window.addEventListener("pointermove", (event) => {
		spotlight.style.transform = `translate(${event.clientX - 160}px, ${event.clientY - 160}px)`;
	});
}

const profileCard = document.getElementById("profileCard");

if (profileCard && !prefersReducedMotion) {
	const rotateCard = (event) => {
		const rect = profileCard.getBoundingClientRect();
		const offsetX = event.clientX - rect.left;
		const offsetY = event.clientY - rect.top;
		const rotateY = ((offsetX / rect.width) - 0.5) * 10;
		const rotateX = (0.5 - (offsetY / rect.height)) * 10;

		profileCard.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
	};

	const resetCard = () => {
		profileCard.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0)";
	};

	profileCard.addEventListener("pointermove", rotateCard);
	profileCard.addEventListener("pointerleave", resetCard);
}

const magneticButtons = document.querySelectorAll(".magnetic");

if (!prefersReducedMotion) {
	magneticButtons.forEach((button) => {
		button.addEventListener("pointermove", (event) => {
			const rect = button.getBoundingClientRect();
			const moveX = ((event.clientX - rect.left) / rect.width - 0.5) * 14;
			const moveY = ((event.clientY - rect.top) / rect.height - 0.5) * 14;

			button.style.transform = `translate(${moveX}px, ${moveY}px)`;
		});

		button.addEventListener("pointerleave", () => {
			button.style.transform = "translate(0, 0)";
		});
	});
}

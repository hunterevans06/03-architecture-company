// update the year in the footer so I don't have to change it every January
const footer = document.querySelector("footer p");
if (footer) {
	const currentYear = new Date().getFullYear();
	footer.innerHTML = footer.innerHTML.replace("2026", currentYear);
}

// grab all of the nav links so we can swap the active class when one is clicked
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function (link) {
	link.addEventListener("click", function () {
		// remove active from all links first, then add it to the one that was clicked
		navLinks.forEach(function (l) {
			l.classList.remove("active");
		});
		link.classList.add("active");
	});
});

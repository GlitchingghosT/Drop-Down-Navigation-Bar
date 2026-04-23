let features = document.querySelector("#features");
let featuresDropdown = document.querySelector("#featuresDropdown");
let company = document.querySelector("#company");
let companyDropdown = document.querySelector("#companyDropdown");
let companyArrow = document.querySelector("#arrow");
let featuresArrow = document.querySelector("#arow");
let featuresMobile = document.querySelector("#featuresMobile");
let featuresDropdownMobile = document.querySelector("#featuresDropdownMobile");
let companyMobile = document.querySelector("#companyMobile");
let companyDropdownMobile = document.querySelector("#companyDropdownMobile");
let companyArrowMobile = document.querySelector("#arrowMobile");
let featuresArrowMobile = document.querySelector("#arowMobile");
let hamburger = document.querySelector("#hamburger");
let mobileMenu = document.querySelector("#mobileMenu");
let bars = document.querySelectorAll("#bar");

features.addEventListener("click", () => {
  featuresDropdown.classList.toggle("opacity-0");
  featuresDropdown.classList.toggle("opacity-100");

  featuresDropdown.classList.toggle("scale-y-0");
  featuresDropdown.classList.toggle("scale-y-100");

  featuresArrow.classList.toggle("rotate-180");
});
company.addEventListener("click", () => {
  companyDropdown.classList.toggle("opacity-0");
  companyDropdown.classList.toggle("opacity-100");

  companyDropdown.classList.toggle("scale-y-0");
  companyDropdown.classList.toggle("scale-y-100");

  companyArrow.classList.toggle("rotate-180");
});

featuresMobile.addEventListener("click", () => {
  featuresDropdownMobile.classList.toggle("hidden");
  featuresArrowMobile.classList.toggle("rotate-180");
});

companyMobile.addEventListener("click", () => {
  companyDropdownMobile.classList.toggle("hidden");
  companyArrowMobile.classList.toggle("rotate-180");
});

hamburger.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");

  bars[1].classList.toggle("opacity-0");

  bars[0].classList.toggle("rotate-45");
  bars[0].classList.toggle("translate-y-2");

  bars[2].classList.toggle("-rotate-45");
  bars[2].classList.toggle("-translate-y-2");
});


  
  
  const toggler = document.querySelector(".custom-toggler");
  const offcanvasEl = document.getElementById("navbarSupportedContent");

  const offcanvas = new bootstrap.Offcanvas(offcanvasEl);

  toggler.addEventListener("click", function () {
    this.classList.toggle("animate");
  });

  offcanvasEl.addEventListener("hidden.bs.offcanvas", function () {
    toggler.classList.remove("animate");
  });





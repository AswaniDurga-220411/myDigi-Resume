$(document).ready(function () {

  // =========================
  // TOOLTIP INITIALIZATION
  // =========================
  $('[data-bs-toggle="tooltip"]').each(function () {
    new bootstrap.Tooltip(this);
  });

  // =========================
  // POPOVER INITIALIZATION
  // =========================
  $('[data-bs-toggle="popover"]').each(function () {
    new bootstrap.Popover(this, {
      trigger: 'hover focus'
    });
  });

  // =========================
  // NAVBAR ACTIVE LINK ON SCROLL
  // =========================
  $(window).on('scroll', function () {
    let scrollPos = $(document).scrollTop();

    $('section').each(function () {
      let sectionTop = $(this).offset().top - 100;
      let sectionBottom = sectionTop + $(this).outerHeight();
      let id = $(this).attr('id');

      if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
        $('.nav-link').removeClass('active');
        $('.nav-link[href="#' + id + '"]').addClass('active');
      }
    });
  });

  // =========================
  // SHOW / HIDE EXTRA PROJECTS
  // =========================
  $('#showAllProjects').click(function () {
    $('.extra-project').toggleClass('show');

    // Change button text
    if ($(this).text() === "Show/hide extras") {
      $(this).text("Hide Extras");
    } else {
      $(this).text("Show Extras");
    }
  });

  // =========================
  // PROJECT DATA (MODAL)
  // =========================
  const projectData = {
    1: {
      title: "Portfolio Website",
      description: "A responsive portfolio built using Bootstrap and jQuery.",
      features: ["Responsive Design", "Bootstrap Grid", "Interactive UI"]
    },
    2: {
      title: "E-Commerce UI",
      description: "Frontend e-commerce interface with product filtering.",
      features: ["Product Cards", "Filters", "Cart UI"]
    },
    3: {
      title: "Admin Dashboard",
      description: "Dashboard with analytics and tables.",
      features: ["Charts", "Tables", "Responsive Layout"]
    }
  };

  // =========================
  // PROJECT MODAL HANDLER
  // =========================
  $('.project-details-btn').click(function () {

    let id = $(this).data('project');
    let project = projectData[id];

    if (!project) return;

    $('#projectModalLabel').text(project.title);
    $('#projectTitle').text(project.title);
    $('#projectDescription').text(project.description);

    let featureList = $('#projectFeatures');
    featureList.empty();

    project.features.forEach(function (feature) {
      featureList.append(`<li class="list-group-item">${feature}</li>`);
    });

    let modal = new bootstrap.Modal(document.getElementById('projectModal'));
    modal.show();
  });

  // =========================
  // CONTACT FORM VALIDATION
  // =========================
  $('#contactForm').submit(function (e) {
    e.preventDefault();

    let form = this;
    let isValid = true;

    $(form).find('input, select, textarea').each(function () {

      if (!this.checkValidity()) {
        $(this).addClass('is-invalid').removeClass('is-valid');
        isValid = false;
      } else {
        $(this).addClass('is-valid').removeClass('is-invalid');
      }
    });

    if (isValid) {
      $('#contactAlert')
        .removeClass('d-none alert-info')
        .addClass('alert-success')
        .text('Form submitted successfully!');

      form.reset();

      $(form).find('.is-valid, .is-invalid')
        .removeClass('is-valid is-invalid');

    } else {
      $('#contactAlert')
        .removeClass('d-none alert-success')
        .addClass('alert-info')
        .text('Please fill all fields correctly.');
    }
  });

  // =========================
  // CARD HOVER EFFECT
  // =========================
  $('.card').hover(
    function () {
      $(this).addClass('shadow-lg');
    },
    function () {
      $(this).removeClass('shadow-lg');
    }
  );

  // =========================
  // SMOOTH SCROLL (NAV LINKS)
  // =========================
  $('.nav-link').click(function (e) {

    if (this.hash !== "") {
      e.preventDefault();

      let hash = this.hash;

      $('html, body').animate({
        scrollTop: $(hash).offset().top - 70
      }, 600);
    }
  });

});

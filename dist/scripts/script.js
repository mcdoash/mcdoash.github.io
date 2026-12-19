/* Reduced motion */
const reducedCheck = window.matchMedia('(prefers-reduced-motion: reduce)');
let hasReducedMotion = reducedCheck.matches;

reducedCheck.addEventListener('change', (e) =>
  hasReducedMotion = e.matches
);

/* Anchor scrolling */
$('a').on('click', function (e) {
  if (this.hash !== '') {
    if (hasReducedMotion) return;
    e.preventDefault();
    scrollTo(this.hash, 1500);
  }
});

function scrollTo(hash, length) {
  $('html, body').animate({
    scrollTop: $(hash).offset().top - $('#top-nav').outerHeight()
  }, length);
}

/* Side nav */
$('#openbtn, #side-nav a').on('click', () => {
  $('#container').toggleClass('open-nav');
  $('#side-nav').toggleClass('open');
  $('#openbtn').toggleClass('change');
});

/* Settings */
$('#custom-cursors').change(function() {
  if (this.checked) {
    $('html').addClass('custom-cursor');
  }
  else {
    $('html').removeClass('custom-cursor');
  }
});

/* Element fade when in view, top nav section text */
$(window).on('resize scroll load', function() {
  $('.fade-in-view').each(function() {
    if (hasReducedMotion) return;

    if ($(this).isInViewport()) {
      $(this).addClass('show');
    }
    else {
      $(this).removeClass('show');
    }
  });
  $('section').each(function() {
    if ($(this).isInViewport()) {
      $('#current h1').text($(this).attr('data-link-title'));
    }
  });
});
$.fn.isInViewport = function () {
  const elementTop = $(this).offset().top - $('#top-nav').outerHeight();
  const elementBottom = elementTop + $(this).outerHeight();

  const viewportTop = $(window).scrollTop();
  const viewportBottom = viewportTop + $(window).height();

  if ($(this).hasClass('fade-in-view')) {
    return elementBottom > viewportTop && elementTop < viewportBottom;
  }
  else {
    return elementTop < (viewportTop + $(window).height()/4) && elementTop < viewportBottom;
  }
};

/* Featured site */
$('.site').click(function () {
  $('.featured #site-content').html($(this).html());
  $('.site.selected').removeClass('selected');
  $(this).addClass('selected');

  // Scroll up to site info if on a small screen
  if(window.matchMedia("(max-width: 600px)").matches) {
    scrollTo('#websites', 0);
  }
});
$('.featured #site-content').html($('.site.selected').html());

/* Art modal */
$('.art').on('click', function () {
  $('#modal-img').attr('src', $(this).children('img').attr('src'));
  $('#modal-img').attr('alt', $(this).children('img').attr('alt'));
  $('#caption').text($(this).children('.title').text());
  $('#modal').fadeIn(1000);
});
$('#modal').on('click', (e) => {
  if (e.target === $('#modal')[0] ||
    (e.target === $('#modal #close')[0])) {
    $('#modal').fadeOut(1000);
  }
});

/* Footer date */
const year = new Date().getFullYear();
$('#date').html(year);

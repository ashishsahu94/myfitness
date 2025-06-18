/** 
* Template Name: assignment - Ultra Modern Responsive Bootstrap Educational Html5 Template
* Version: 1.0  
* Template Scripts
**/


jQuery(document).ready(function () {

  /*===============================
  =  1. Testimonial Slide         =
  =================================*/

  $('.client-slider').slick({
    slidesToShow: 1,  // Shows 3 full slides and part of the 4th
    slidesToScroll: 1,
    dots: false,
    arrows: true,
    centerPadding: '50px',  // Space on the sides to show part of the next slide
    prevArrow: "<button type='button' class='slick-prev pull-left'><i class='fa-sharp fa-light fa-arrow-left-long'></i></button>",
    nextArrow: "<button type='button' class='slick-next pull-right'><i class='fa-sharp fa-light fa-arrow-right-long'></i></button>"
  });


  /*===============================
  =     2. PARTNERSHIP           =
  =================================*/

  $('.partnership-logo').slick({
    slidesToShow: 5, // Default number of slides visible
    slidesToScroll: 1,
    dots: false,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover: false,
    pauseOnFocus: false,
    infinite: true,
    responsive: [
      {
        breakpoint: 1200, // For devices less than 1200px wide
        settings: {
          slidesToShow: 4, // Show 4 slides
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 992, // For devices less than 992px wide
        settings: {
          slidesToShow: 3, // Show 3 slides
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 768, // For devices less than 768px wide
        settings: {
          slidesToShow: 2, // Show 2 slides
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 576, // For devices less than 576px wide
        settings: {
          slidesToShow: 1, // Show 1 slide
          slidesToScroll: 1,
        }
      }
    ]
  });


  /*===============================
  =     3. MENU                   =
  =================================*/

  $(".menu-btn").click(function () {
    $(this).toggleClass("on");
    $(".main-navbar").toggleClass('open');

    // Toggle image source
    const img = $(this).find("img");
    const newSrc = img.attr("src") === "assets/images/menu.svg" 
        ? "assets/images/close-menu.svg" 
        : "assets/images/menu.svg";
    img.attr("src", newSrc);
  });

  $('.search-btn').click(function () {
    $('#search').addClass('show');
  });

  $('.close-btn').click(function () {
    $('#search').removeClass('show');
  });

});
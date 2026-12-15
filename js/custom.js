/* --------------------------------------------------------
[ Custom Settings ]

01. ScrollIt
02. Preloader
03. Navbar scrolling background
04. Close navbar-collapse when a clicked
05. Close mobile menu "on click"
06. Sections background image from data background
07. Slider & Slider-Fade owlCarousel
08. Image Gallery owlCarousel
09. Clients owlCarousel
10. Blog owlCarousel
11. MagnificPopup (Image, Youtube, Vimeo & Custom PopUp)
12. Accordion
13. Animations
14. YouTubePopUp
15. Scroll back to top
16. Video Text
17. Pricing


-------------------------------------------------------- */
$(function () {
    "use strict";
    var wind = $(window);
    
    // ScrollIt
    if ($.scrollIt) $.scrollIt({
        upKey: 38, // key code to navigate to the next section
        downKey: 40, // key code to navigate to the previous section
        easing: 'swing', // the easing function for animation
        scrollTime: 600, // how long (in ms) the animation takes
        activeClass: 'active', // class given to the active nav element
        onPageChange: null, // function(pageIndex) that is called when page is changed
        topOffset: -70 // offste (in px) for fixed top navigation
    });
    
    // Splash lifecycle is handled once in the page bootstrap.
    
    // Navbar scrolling background
    wind.on("scroll", function () {
        var bodyScroll = wind.scrollTop()
            , navbar = $(".navbar")
            , logo = $(".navbar .logo> img");
        if (bodyScroll > 100) {
            navbar.addClass("nav-scroll");
            /* Keep the same decoded logo; CSS handles the dark variant. */
        }
        else {
            navbar.removeClass("nav-scroll");
            /* No image replacement on scroll. */
        }
    });
    
    // Close navbar-collapse when a clicked
    $(".navbar-nav .dropdown-item a").on('click', function () {
        $(".navbar-collapse").removeClass("show");
    });
    
    // Sections background image from data background
    var pageSection = $(".bg-img, section");
    pageSection.each(function (indx) {
        if ($(this).attr("data-background")) {
            $(this).css("background-image", "url(" + $(this).data("background") + ")");
        }
    });
    
    // Slider & Slider-Fade owlCarousel
    $(document).ready(function () {
        var owl = $('.header .owl-carousel');
        // Slider owlCarousel - (Inner Page Slider)
        $('.slider .owl-carousel').owlCarousel({
            items: 1
            , loop: true
            , dots: true
            , margin: 0
            , autoplay: false
            , autoplayTimeout: 5000
            , nav: true
            , navText: ['<i class="fa-light fa-angle-left" aria-hidden="true"></i>', '<i class="fa-light fa-angle-right" aria-hidden="true"></i>']
            , responsiveClass: true
            , responsive: {
                0: {
                    dots: false
                , }
                , 600: {
                    dots: false
                , }
                , 1000: {
                    dots: false
                , }
            }
        });
        $('.slider-fade .owl-carousel').owlCarousel({
            items: 1
            , loop: true
            , dots: true
            , margin: 0
            , autoplay: false
            , autoplayTimeout: 5000
            , animateOut: 'fadeOut'
            , nav: true
            , navText: ['<i class="fa-light fa-angle-left" aria-hidden="true"></i>', '<i class="fa-light fa-angle-right" aria-hidden="true"></i>']
        });
        owl.on('changed.owl.carousel', function (event) {
            var item = event.item.index - 2; // Position of the current item
            $('h6').removeClass('animated fadeInUp');
            $('h1').removeClass('animated fadeInUp');
            $('h2').removeClass('animated fadeInUp');
            $('h5').removeClass('animated fadeInUp');
            $('p').removeClass('animated fadeInUp');
            $('.date').removeClass('animated fadeInUp');
            $('.car-features').removeClass('animated fadeInRight');
            $('.button-1').removeClass('animated fadeInUp');
            $('.button-2').removeClass('animated fadeInUp');
            $('.owl-item').not('.cloned').eq(item).find('h6').addClass('animated fadeInUp');
            $('.owl-item').not('.cloned').eq(item).find('h1').addClass('animated fadeInUp');
            $('.owl-item').not('.cloned').eq(item).find('h2').addClass('animated fadeInUp');
            $('.owl-item').not('.cloned').eq(item).find('h5').addClass('animated fadeInUp');
            $('.owl-item').not('.cloned').eq(item).find('p').addClass('animated fadeInUp');
            $('.owl-item').not('.cloned').eq(item).find('.date').addClass('animated fadeInUp');
            $('.owl-item').not('.cloned').eq(item).find('.button-1').addClass('animated fadeInUp');
            $('.owl-item').not('.cloned').eq(item).find('.button-2').addClass('animated fadeInUp');
        });
    });
    
    // Image Gallery owlCarousel
    $('.galleryscroll .owl-carousel').owlCarousel({
        stagePadding: 0
        , autoWidth: true
        , loop: true
        , margin: 30
        , mouseDrag: true
        , autoplay: true
        , autoplayTimeout: 3000
        , smartSpeed: 1000
        , dots: false
        , nav: false
        , navText: ["<span class='lnr ti-angle-left'></span>", "<span class='lnr ti-angle-right'></span>"]
        , autoplayHoverPause: true
        , responsiveClass: true
        , responsive: {
            0: {
                items: 1
            , }
            , 600: {
                items: 2
            , }
            , 1000: {
                items: 3
            , }
        }
    });
    
    // Clients owlCarousel
    $('.clients .owl-carousel').owlCarousel({
        loop: true
        , margin: 20
        , mouseDrag: true
        , autoplay: true
        , dots: false
        , autoplayHoverPause: true
        , nav: false
        , navText: ["<span class='lnr fa-light fa-angle-left'></span>", "<span class='lnr fa-light fa-angle-right'></span>"]
        , responsiveClass: true
        , responsive: {
            0: {
                items: 2
            , }
            , 600: {
                items: 3
            , }
            , 1000: {
                items: 6
            , }
        }
    });
    
    // Testimonials owlCarousel
    $('.testimonials .owl-carousel').owlCarousel({
        loop: true
        , margin: 20
        , mouseDrag: true
        , autoplay: true
        , dots: false
        , autoplayHoverPause: true
        , nav: false
        , navText: ["<span class='lnr fa-light fa-angle-left'></span>", "<span class='lnr fa-light fa-angle-right'></span>"]
        , responsiveClass: true
        , responsive: {
            0: {
                items: 1
            , }
            , 600: {
                items: 1
            , }
            , 1000: {
                items: 1
            , }
        }
    });
    
    // Services owlCarousel
    $('.services1 .owl-carousel').owlCarousel({
        loop: true
        , margin: 20
        , mouseDrag: true
        , autoplay: false
        , dots: false
        , autoplayHoverPause: true
        , nav: true
        , navText: ["<span class='lnr fa-light fa-angle-left'></span>", "<span class='lnr fa-light fa-angle-right'></span>"]
        , responsiveClass: true
        , responsive: {
            0: {
                items: 1,
                nav: false,
                dots: true
            , }
            , 600: {
                items: 1,
                nav: false,
                dots: true
            , }
            , 1000: {
                items: 2
            , }
        }
    });
    
    // Portfolio owlCarousel
    $('.portfolio .owl-carousel').owlCarousel({
        loop: true
        , margin: 20
        , mouseDrag: true
        , autoplay: false
        , dots: true
        , autoplayHoverPause: true
        , nav: false
        , navText: ["<span class='lnr fa-light fa-angle-left'></span>", "<span class='lnr fa-light fa-angle-right'></span>"]
        , responsiveClass: true
        , responsive: {
            0: {
                items: 1,
                nav: false
            , }
            , 600: {
                items: 1,
                nav: false
            , }
            , 1000: {
                items: 2
            , }
        }
    });
    
    // Blog owlCarousel
    $('.blog1 .owl-carousel').owlCarousel({
        loop: true
        , margin: 20
        , mouseDrag: true
        , autoplay: false
        , dots: false
        , autoplayHoverPause: true
        , nav: true
        , navText: ["<span class='lnr fa-light fa-angle-left'></span>", "<span class='lnr fa-light fa-angle-right'></span>"]
        , responsiveClass: true
        , responsive: {
            0: {
                items: 1,
                nav: false,
                dots: true
            , }
            , 600: {
                items: 2,
                nav: false,
                dots: true
            , }
            , 1000: {
                items: 3
            , }
        }
    });
    
    // MagnificPopup
    $(".img-zoom").magnificPopup({
        type: "image"
        , closeOnContentClick: !0
        , mainClass: "mfp-fade"
        , gallery: {
            enabled: !0
            , navigateByImgClick: !0
            , preload: [0, 1]
        }
    })
    $('.magnific-youtube, .magnific-vimeo, .magnific-custom').magnificPopup({
        disableOn: 700
        , type: 'iframe'
        , mainClass: 'mfp-fade'
        , removalDelay: 300
        , preloader: false
        , fixedContentPos: false
    });
    
    // Accordion
    if ($(".accordion-box").length) {
        $(".accordion-box").on("click", ".acc-btn", function () {
            var outerBox = $(this).parents(".accordion-box");
            var target = $(this).parents(".accordion");
            if ($(this).next(".acc-content").is(":visible")) {
                //return false;
                $(this).removeClass("active");
                $(this).next(".acc-content").slideUp(200);
                $(outerBox).children(".accordion").removeClass("active-block");
            }
            else {
                $(outerBox).find(".accordion .acc-btn").removeClass("active");
                $(this).addClass("active");
                $(outerBox).children(".accordion").removeClass("active-block");
                $(outerBox).find(".accordion").children(".acc-content").slideUp(200);
                target.addClass("active-block");
                $(this).next(".acc-content").slideDown(200);
            }
        });
    }
    
    // Preserve Ewed effects, without hiding initial content or scheduling duplicate reveals.
    var contentWayPoint = function () {
        var nodes = Array.from(document.querySelectorAll('.animate-box'));
        if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        var obs = new IntersectionObserver(function(entries){
            entries.forEach(function(entry){
                if(!entry.isIntersecting)return;
                var el=entry.target, effect=el.getAttribute('data-animate-effect');
                if(!/^(fadeIn|fadeInLeft|fadeInRight|fadeInUp)$/.test(effect||''))effect='fadeInUp';
                el.classList.remove('pa-wait');el.classList.add(effect,'animated');obs.unobserve(el);
            });
        },{threshold:0.05,rootMargin:'0px 0px 0px 0px'});
        nodes.forEach(function(el){
            if(el.getBoundingClientRect().top<=window.innerHeight)return;
            el.classList.add('pa-wait');obs.observe(el);
        });
        window.addEventListener('pageshow',function(e){if(e.persisted)nodes.forEach(function(el){if(el.getBoundingClientRect().top<=window.innerHeight){el.classList.remove('pa-wait');obs.unobserve(el)}})});
    };
    contentWayPoint();
    
    // YouTubePopUp
    if ($.fn.YouTubePopUp) $("a.vid").YouTubePopUp();
    
    // Scroll back to top
    var progressPath = document.querySelector('.progress-wrap path');
    var pathLength = progressPath.getTotalLength();
    progressPath.style.transition = progressPath.style.WebkitTransition = 'none';
    progressPath.style.strokeDasharray = pathLength + ' ' + pathLength;
    progressPath.style.strokeDashoffset = pathLength;
    progressPath.getBoundingClientRect();
    progressPath.style.transition = progressPath.style.WebkitTransition = 'stroke-dashoffset 10ms linear';
    var updateProgress = function () {
        var scroll = $(window).scrollTop();
        var height = $(document).height() - $(window).height();
        var progress = height > 0 ? pathLength - (scroll * pathLength / height) : pathLength;
        progressPath.style.strokeDashoffset = progress;
    }
    updateProgress();
    $(window).scroll(updateProgress);
    var offset = 150;
    var duration = 550;
    jQuery(window).on('scroll', function () {
        if (jQuery(this).scrollTop() > offset) {
            jQuery('.progress-wrap').addClass('active-progress');
        }
        else {
            jQuery('.progress-wrap').removeClass('active-progress');
        }
    });
    jQuery('.progress-wrap').on('click', function (event) {
            event.preventDefault();
            jQuery('html, body').animate({
                scrollTop: 0
            }, duration);
            return false;
        })
    
    // Video Text
    letterCarousel('.video-wrapper', '.video-text');
    function letterCarousel(parent_cls, child_cls) {
        var e = jQuery(parent_cls + ' ' + child_cls)
            , t = jQuery(window).height();
        jQuery(window).on("scroll", function () {
            if (jQuery(parent_cls).length) {
                var t = jQuery(document).scrollTop() + jQuery(window).height()
                    , n = jQuery(parent_cls).offset().top;
                if (n <= t) {
                    var i = jQuery(document).scrollTop() - n + jQuery(window).height();
                    var scroll = i - 150;
                    var scroll_slow = scroll + ((scroll / 70) / 100);
                    var img_scroll = scroll_slow * 30 / 100;
                    e.css({
                        transform: "translateX(" + img_scroll + "px)"
                    })
                }
            }
        });
    }
    
    // Pricing 
    $('.price').each(function (index, value) {
        var valueObj = $(value)
            , totalWidth = valueObj.outerWidth()
            , slidingLength = valueObj.find('.item').length
            , devideRightPadding = parseInt(valueObj.css('padding-right')) / slidingLength
            , devideLeftPadding = parseInt(valueObj.css('padding-left')) / slidingLength
            , usageWidth = (slidingLength * 30) + 30 + devideRightPadding + devideLeftPadding
            , useWidth = totalWidth - usageWidth
            , devideLength = slidingLength + 1
            , devideWidth = (useWidth / devideLength)
            , activeWidth = devideWidth * 2;
        valueObj.find('.item, .img, .item .cont').css('width', devideWidth);
        valueObj.find('.item .cont').css('left', devideWidth);
        valueObj.find('.item.active').css('width', activeWidth);
        $(document).on('mouseenter', '.price .item', function () {
            $(this).siblings().removeClass('active');
            $(this).addClass('active');
            valueObj.find('.item, .img, .item .cont').css('width', devideWidth);
            valueObj.find('.item .cont').css('left', devideWidth);
            valueObj.find('.item.active').css('width', activeWidth);
        });
    });
}());

$(document).ready(function () {
    $(window).scroll(function () {
        if (this.scrollY > 20) {
            $('.navbar').addClass("sticky");
        } else {
            $('.navbar').removeClass("sticky");
        }
        if (this.scrollY > 500) {
            $('.scroll').addClass("show");
        } else {
            $('.scroll').removeClass("show");
        }
    });
    
     // Slider-up script
    $('.scroll').click(function(){
        $('html').animate({scrollTop: 0})
    });
    
    
    // type script
    var typed = new Typed(".typing",{
        strings: ["Designer","Coder","Developer","Freelancer"],
        typeSpeed: 100,
        backSpeed: 60,
        loop: true,
    });

    var typed = new Typed(".typing-2",{
        strings: ["Designer","Coder","Developer","Freelancer"],
        typeSpeed: 100,
        backSpeed: 60,
        loop: true,
    });
    
    
    // toggle menu/navbar script
    $('.btn').click(function () {
        $('.navbar .menu').toggleClass("active");
        $('.btn i').toggleClass("active");
    });

    // carousel menu/navbar script

    $('.owl-carousel').owlCarousel({
        loop: true,
        margin: 20,
        autoplayTimeOut:2000,
        autoplayHoverpause:true,
        responsive: {
            0: {
                items: 1
            },
            600: {
                items: 2
            },
            1000: {
                items: 3
            }
        }
    })

});

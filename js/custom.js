new WOW().init();

$(window).scroll(function(){
     if ($(this).scrollTop() > 100)
     {
      $('.header ').addClass("sticky");
     }
     else
     {
      $('.header').removeClass("sticky");
     
     }

});

       
$(document).ready(function() {
       $('.testimonial-slider').owlCarousel({
            loop: true,
            margin: 30,
            nav: true,
            items: 2,
            autoplay: true,
            // duration:3000,
            dots:false,
            responsive: {
                0: {
                    items: 1.2
                },

                768: {
                    items: 1.5
                },

                1000: {
                    items: 1.5
                },
                1200: {
                    items: 1.5
                }
             }
        });
    
        
});


// counters

new PureCounter({
    selector: ".project",
  
    start: 0, 
    end: 100,
    duration:10, 
    delay: 10,
    once: true, 
    pulse: false, 
    decimals: 0, 
    legacy: true, 
    filesizing: false, 
    currency: false, 
    formater: "us-US", 
    separator: false 
  });


  new PureCounter({
    selector: ".team",
  
    start: 0, 
    end: 25,
    duration: 10, 
    delay: 10,
    once: true, 
    pulse: false, 
    decimals: 0, 
    legacy: true, 
    filesizing: false, 
    currency: false, 
    formater: "us-US", 
    separator: false 
  });

  new PureCounter({
    selector: ".business",
  
    start: 0, 
    end: 5,
    duration:5, 
    delay: 10,
    once: true, 
    pulse: false, 
    decimals: 0, 
    legacy: true, 
    filesizing: false, 
    currency: false, 
    formater: "us-US", 
    separator: false 
  });


  new PureCounter({
    selector: ".policy",
  
    start: 0, 
    end: 100,
    duration:10, 
    delay: 10,
    once: true, 
    pulse: false, 
    decimals: 0, 
    legacy: true, 
    filesizing: false, 
    currency: false, 
    formater: "us-US", 
    separator: false 
  });

  new PureCounter({
    selector: ".country",
  
    start: 0, 
    end: 40,
    duration:10, 
    delay: 10,
    once: true, 
    pulse: false, 
    decimals: 0, 
    legacy: true, 
    filesizing: false, 
    currency: false, 
    formater: "us-US", 
    separator: false 
  });

  new PureCounter({
    selector: ".exp",
  
    start: 0, 
    end: 13,
    duration:5, 
    delay: 10,
    once: true, 
    pulse: false, 
    decimals: 0, 
    legacy: true, 
    filesizing: false, 
    currency: false, 
    formater: "us-US", 
    separator: false 
  });

  new PureCounter({
    selector: ".marketing",
  
    start: 0, 
    end: 25,
    duration:5, 
    delay: 10,
    once: true, 
    pulse: false, 
    decimals: 0, 
    legacy: true, 
    filesizing: false, 
    currency: false, 
    formater: "us-US", 
    separator: false 
  });
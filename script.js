
let navItems = document.querySelectorAll('.navtab');
console.log(navItems);
let tabContents = document.querySelectorAll('.subtab');

navItems.forEach(nav => {
    nav.addEventListener('click', () => {
        
        navItems.forEach(item => item.classList.remove('active'));
        
        tabContents.forEach(content => content.classList.remove('active'));

        nav.classList.add('active');

        let targetId = nav.getAttribute('data-nav');
        document.getElementById(targetId).classList.add('active');
    });
});

// let snap = new Swiper(".galleryswipe" , {
//             slidesPerView : 5,
//             loop : true,
//             spaceBetween: 30,
            
//             centeredSlides: true,
//             speed : 1000,
//             pagination:{
//                 el: "swiper-pagination",
//                 clickable:true,
//             },
//             navigation:{
//                 nextEl: ".swiper-button-next",
//                 prevEl: ".swiper-button-prev",
//             },
            
//             breakpoints:{
//                 480:{
//                     slidesPerView :1,
//                 },
//                 768:{
//                     slidesPerView:3,
//                 },
//                 1400:{
//                     slidesPerView:3,
//                 }
//             }
//         });
        let gallery = new Swiper(".lpswipe" , {
            slidesPerView: 'auto',
            loop : true,
            spaceBetween: 10,
            centeredSlides: true,
            speed : 1000,
            pagination:{
                el: "swiper-pagination",
                clickable:true,
            },
            navigation:{
                
                prevEl: ".swiper-button-prev",
                nextEl: ".swiper-button-next",
            },
            
            breakpoints:{
                0:{
                    slidesPerView:1,
                },
                480:{
                    slidesPerView :1,
                },
                768:{
                    slidesPerView:2,    
                },
                1024:{
                    slidesPerView:3,
                },
                1400:{
                    slidesPerView:3.8,
                },
            }
        });

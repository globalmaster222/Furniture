"use strict"
// const header = document.querySelector('.header');
const headerBody = document.querySelector('.header__body');
// let scrollTimer = null;
window.addEventListener("scroll", (event) =>  {
   const scrolled = window.scrollY;
   if (scrolled >= 30) {
      // headerBody.style.padding = "30px 0";
      headerBody.classList.add('scrolled')
   } else {
      // headerBody.style.padding = '40px 0';
      headerBody.classList.remove('scrolled')
   }

   // header.style.top = '-100%';

   // clearTimeout(scrollTimer);

   // scrollTimer = setTimeout(() => {
   //    header.style.top = '0';
   // }, 100);

   
});

let headerBurger = document.querySelector('.actions-header__burger');
let headerMenu = document.querySelector('.menu');
headerBurger.addEventListener("click", (event) =>  {
   headerBurger.classList.toggle('active');
   headerMenu.classList.toggle('active');
   document.body.classList.toggle('lock-scroll');
});
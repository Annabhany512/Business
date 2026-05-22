///////////////////////////////////////////////////
// Navbar Scroll
///////////////////////////////////////////////////

const nav = document.querySelector("nav");

window.addEventListener("scroll",()=>{

  if(window.scrollY > 50){

    nav.style.background = "rgba(255,255,255,.85)";
    nav.style.boxShadow = "0 10px 30px rgba(0,0,0,.05)";

  }else{

    nav.style.background = "rgba(255,255,255,.5)";
    nav.style.boxShadow = "none";

  }

});

///////////////////////////////////////////////////
// Fade Animation
///////////////////////////////////////////////////

const observer = new IntersectionObserver((entries)=>{

  entries.forEach((entry)=>{

    if(entry.isIntersecting){

      entry.target.classList.add("show");

    }

  });

});

const hiddenElements = document.querySelectorAll(
  ".benefit-card, .testimonial-card, .product-container"
);

hiddenElements.forEach((el)=>{

  el.classList.add("hidden-animation");

  observer.observe(el);

});

///////////////////////////////////////////////////
// Floating Background
///////////////////////////////////////////////////

document.addEventListener("mousemove",(e)=>{

  const blur1 = document.querySelector(".blur1");
  const blur2 = document.querySelector(".blur2");

  blur1.style.transform = `
    translate(
      ${e.clientX * 0.015}px,
      ${e.clientY * 0.015}px
    )
  `;

  blur2.style.transform = `
    translate(
      ${-e.clientX * 0.015}px,
      ${-e.clientY * 0.015}px
    )
  `;

});

///////////////////////////////////////////////////
// Smooth Button Hover
///////////////////////////////////////////////////

const buttons = document.querySelectorAll(".main-btn");

buttons.forEach((button)=>{

  button.addEventListener("mouseenter",()=>{

    button.style.transform = "translateY(-5px) scale(1.03)";

  });

  button.addEventListener("mouseleave",()=>{

    button.style.transform = "translateY(0px) scale(1)";

  });

});
gsap.registerPlugin(ScrollTrigger) 
let state = 0;
const home = document.getElementById("close-btn");
const navigation = document.getElementById("navigation");

const anita = document.getElementById("anita");
const anitaContainer = document.querySelector(".anita-container");
const anitaContent = document.querySelector(".anita-content");

const arne = document.getElementById("arne");
const arneContainer = document.querySelector(".arne-container");
const arneContent = document.querySelector(".arne-content");

const menu = document.querySelector(".menu");
navigation.style.display = "block";


handleClickArne = () => {
    state = 1;
    console.log("Arne clicked");
    init();
}
handleClickAnita = () => {
    state = 2;
    console.log("Anita clicked");
    init();
}
handleClickHome = () => {
    state = 3;
    console.log("Home button clicked");
    init();
}

arne.addEventListener("click", handleClickArne);
anita.addEventListener("click", handleClickAnita);
home.addEventListener("click", handleClickHome);

const addHoverAnimation = (el) => {
  el.addEventListener("mouseenter", () => {
    if (state === 0 || state === 3) { 
// selects the first child element of el, if it's a div
        const firstChildDiv = el.firstElementChild?.tagName === "DIV" 
          ? el.firstElementChild 
          : null;
            
            gsap.to(el, { 
            width: "80vw", 
            duration: 0.5, 
            ease: "power2.out" 
          });

        if (firstChildDiv) {
          gsap.to(firstChildDiv, { 
            width: "80vw", 
            duration: 0.5, 
            ease: "power2.out" 
          });
        }
        }
  });
  el.addEventListener("mouseleave", () => {
    if (state === 0 || state === 3) {
// selects the first child element of el, if it's a div
        const firstChildDiv = el.firstElementChild?.tagName === "DIV" 
          ? el.firstElementChild 
          : null;

          gsap.to(el, { 
            width: "60vw", 
            duration: 0.5, 
            ease: "power2.out" 
          });

          if (firstChildDiv) {
            gsap.to(firstChildDiv, { 
              width: "60vw", 
              duration: 0.5, 
              ease: "power2.out" 
          });
        }
            }
  });
};

addHoverAnimation(arneContainer);
addHoverAnimation(anitaContainer);

const init = () => {
    console.log(state);
    
    if (state === 0 || state === 3) {
        arne.addEventListener("click", handleClickArne);
        anita.addEventListener("click", handleClickAnita);
        console.log("State is zero");
        gsap.fromTo('#navigation', 
            { scale: 2, opacity: 1 },  // from
            { scale: 0, opacity: 0, duration: 1.5, ease: "power2.out", onComplete: () => {
            }}
        );

    } else if(state === 1 || state === 2){
        // Enable scroll again
        document.body.style.overflow = 'auto';
        // Using fromTo
        gsap.fromTo('#navigation', 
            { scale: 0, opacity: 0 },  // from
            { scale: 2, opacity: 1, duration: 1.5, ease: "power2.out" }  // to
        );
    } 
    if (state === 1) {
        arne.removeEventListener("click", handleClickArne);
        gsap.to('.arne-container', { 
            duration: 0.5, 
            width: '100vw',
            height: '100vh',
        });
         gsap.to('.arne', { 
            duration: 0.5, 
            width: '100vw',
            height: '100vh',
        });
         gsap.to('.arne>img', { 
            duration: 0.5, 
            width: '100vw',
            height: '100vh',
        });
        gsap.to('.anita-container', { 
            duration: 0.5, 
            height: '0vh',
        });
         gsap.to('.menu', { 
            gap:0,
            duration: 0.5,
        });
        gsap.to('.anita', { 
            duration: 0.5, 
            y:-500,
            height: 0,
        });
            gsap.fromTo('.arne > img',
          { filter: 'brightness(100%)', autoAlpha: 1 },
          { 
            filter: 'brightness(0%)',
            autoAlpha: 0,          // fades out smoothly
            duration: 2,
            ease: "power2.out",
            onComplete: () => {
              menu.style.display = "none";
              arneContent.style.display = "flex"; // make visible
                
            }
          }
          
        );
        gsap.fromTo(arneContent, { 
            filter: 'brightness(0%)',
            duration: 0.5,
        }, { 
            filter: 'brightness(100%)',
            duration: 0.5,
            delay: 2, // wait for the image fade out to complete
        });


    } else if (state === 2) {
        anita.removeEventListener("click", handleClickAnita);
         gsap.to('.anita-container', { 
            duration: 0.5, 
            width: '100vw',
            height: '100vh',
        });
         gsap.to('.anita', { 
            duration: 0.5, 
            width: '100vw',
            height: '100vh',
        });
        gsap.to('.anita>img', { 
            duration: 0.5, 
            width: '100vw',
            height: '100vh',
        });
        gsap.to('.arne-container', { 
            duration: 0.5, 
            height: '0vh',
        });

        gsap.to('.arne', { 
            duration: 0.5, 
            y:500,
            height: 0,
        });
        gsap.to('.menu', { 
            gap:0,
            duration: 0.5,
        });
       
    } else if (state === 3) {
        gsap.to(arneContent, { 
            duration: 0.5, 
            opacity: 0,
            onComplete: () => {
                arneContent.style.display = "none";
                arneContent.style.opacity = 1; // reset opacity for next time
            }
        });
        gsap.to(anitaContent, { 
            duration: 0.5, 
            opacity: 0,
            onComplete: () => {
                anitaContent.style.display = "none";
                anitaContent.style.opacity = 1; // reset opacity for next time
            }
        });


        gsap.to('.arne-container', { 
            duration: 1.5, 
            width: '60vw',
            height: '35vh',
        });
         gsap.to('.arne', { 
            duration: 1.5, 
            width:'60vw',
            height: '35vh',
            y:0,
           
        });
         gsap.to('.arne>img', { 
            duration: 0.5, 
            width: '100%',
            height: '35vh',
        });

        gsap.to('.anita-container', { 
            duration: 1.5, 
            width: '60vw',
            height: '35vh',
        });

        gsap.to('.anita', { 
            duration: 1.5, 
            y:0,
            height: '35vh',
            width:'60vw',
           
        });

         gsap.to('.anita>img', { 
            duration: 0.5, 
            width: '100%',
            height: '35vh',
        });
        gsap.to('.menu', { 
            gap:'2.5vh',
            duration: 1.5,
        });
      state = 0;
      menu.style.display = "flex";
    const arneImg = document.querySelector('.arne>img');
    arneImg.style.filter = 'brightness(100%)';
    arneImg.style.opacity = '1';
    arneImg.style.visibility = 'visible';
      init();
    }
}




// GENERAL JS //
gsap.from('.arne', { duration: 1.5, y: 500,  scale: 0.1,
 });
gsap.from('#arne img', {
  duration: 1.5,
  opacity: 0,
  y: 100,   
});


gsap.from('.anita', { duration: 1.5, y: -500,  scale: 0.1,
 });
gsap.from('#anita img', {
  duration: 1.5,
  opacity: 0,
  y: -100,
});


// CLOCK LOGIC //
const clock = document.getElementById("clock");

function getCurrentTime() {
  const now = new Date();
  return now.toLocaleTimeString("en-GB", { hour12: false });
}

clock.textContent = getCurrentTime();

let clockInterval = setInterval(() => {
  clock.textContent = getCurrentTime();
}, 1000);

function rollTo(targetTime) {
  const targetChars = targetTime.split("");
  const currentChars = clock.textContent.split("");

  clock.innerHTML = ""; 

  targetChars.forEach((char, i) => {
    if (char === ":") {
      clock.innerHTML += `<span class="colon">:</span>`;
    } else {
      clock.innerHTML += `<span class="digit" data-target="${char}">${currentChars[i] || 0}</span>`;
    }
  });

  const digits = clock.querySelectorAll(".digit");

  digits.forEach(digit => {
    const target = parseInt(digit.dataset.target, 10);
    const current = parseInt(digit.textContent, 10);

    const tl = gsap.timeline();

    let steps = (target - current + 10) % 10;
    for (let s = 1; s <= steps; s++) {
      const next = (current + s) % 10;
      tl.to(digit, {
        textContent: next,
        duration: 0.05,
        snap: { textContent: 1 }
      });
    }
  });
}

clock.addEventListener("mouseenter", () => {
  clearInterval(clockInterval);
  rollTo("21:44:00");
});

clock.addEventListener("mouseleave", () => {
  const liveTime = getCurrentTime();
  rollTo(liveTime);

  clearInterval(clockInterval);
  clockInterval = setInterval(() => {
    clock.textContent = getCurrentTime();
  }, 1000);
});

// NAME LOGIC //
function animateText(el, newText) {
  // Kill any previous animation on this element
  gsap.killTweensOf(el.querySelectorAll("span"));

  // Clear old content
  el.innerHTML = "";

  // Split new text into spans
  newText.split("").forEach(char => {
    const span = document.createElement("span");
    span.textContent = char;
    span.style.opacity = 0;
    el.appendChild(span);
  });

  // Animate each letter in sequence
  gsap.to(el.querySelectorAll("span"), {
    opacity: 1,
    duration: 0.1,
    stagger: 0.05,
    ease: "power2.out"
  });
}

// Hover logic
document.querySelectorAll(".name").forEach(el => {
  const shortText = el.dataset.short;
  const fullText = el.dataset.full;

  // Start with initials
  el.textContent = shortText;

  el.addEventListener("mouseenter", () => {
    animateText(el, fullText);
  });

  el.addEventListener("mouseleave", () => {
    animateText(el, shortText);
  });
});
// HOVER BENCH //

const bankImage = document.querySelector('.bank');
  const totalImages = 11;
  let intervalId;
  let current = 1;

  const startHover = () => {
    clearInterval(intervalId); // avoid multiple intervals
    intervalId = setInterval(() => {
      current++;
      if (current > totalImages) {
        current = 1; // loop back to 1
      }
      bankImage.src = `./assets/bank_${current}.png`;
    }, 50); // adjust speed (ms) here
  };

  const stopHover = () => {
    clearInterval(intervalId); // stop the loop
    // Image stays on the last frame shown
  };

  bankImage.addEventListener('mouseenter', startHover);
  bankImage.addEventListener('mouseleave', stopHover);

// GRID JS //
const numbers = [
    "51.0539206612897",
    ",3.7208593932501532"
  ];

  const container = document.getElementById("grid");

  numbers.forEach(num => {
    num.split('').forEach(char => {
      const div = document.createElement('div');
      div.className = 'grid-item';
      const text = document.createElement('p');
      text.className = 'grid-text';
      text.textContent = char;
      div.appendChild(text);
      container.appendChild(div);

      // Initialize blur
      text.dataset.blur = 0;

      let intervalId = null;

      div.addEventListener('mouseenter', () => {
        // Increase blur every 50ms
        intervalId = setInterval(() => {
          let currentBlur = parseFloat(text.dataset.blur);
          currentBlur += 0.2; // Adjust speed of blur increase here
          text.dataset.blur = currentBlur;
          text.style.filter = `blur(${currentBlur}px)`;
        }, 25);
      });

      div.addEventListener('mouseleave', () => {
        clearInterval(intervalId); // Stop increasing when mouse leaves
      });
    });
  });
  
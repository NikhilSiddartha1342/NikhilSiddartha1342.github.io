/* ---- particles.js config for modern dark developer theme (Performance Optimized) ---- */

if (typeof particlesJS !== "undefined" && document.getElementById("particles-js")) {
  const isMobile = window.innerWidth < 768;
  particlesJS("particles-js", {
    particles: {
      number: {
        value: isMobile ? 22 : 40,
        density: {
          enable: true,
          value_area: 900,
        },
      },
      color: {
        value: ["#38bdf8", "#818cf8", "#60a5fa"],
      },
      shape: {
        type: "circle",
        stroke: {
          width: 0,
          color: "#fff",
        },
      },
      opacity: {
        value: 0.5,
        random: false,
        anim: {
          enable: false,
        },
      },
      size: {
        value: 3,
        random: true,
        anim: {
          enable: false,
        },
      },
      line_linked: {
        enable: true,
        distance: 130,
        color: "#38bdf8",
        opacity: 0.2,
        width: 1,
      },
      move: {
        enable: true,
        speed: 1.4,
        direction: "none",
        random: false,
        straight: false,
        out_mode: "out",
        bounce: false,
        attract: {
          enable: false,
        },
      },
    },
    interactivity: {
      detect_on: "canvas",
      events: {
        onhover: {
          enable: !isMobile,
          mode: "grab",
        },
        onclick: {
          enable: false,
        },
        resize: true,
      },
      modes: {
        grab: {
          distance: 120,
          line_linked: {
            opacity: 0.4,
          },
        },
      },
    },
    retina_detect: false,
  });
}

// Animated Text Effect for Rotating Professional Interests
const allElements = document.querySelectorAll(".animated-text");

if (allElements.length > 0) {
  allElements.forEach((element) => {
    const txtElement = element;
    const wordsList = txtElement.getAttribute("data-words");
    if (!wordsList) return;
    const words = wordsList.split(", ");

    let wordsCount = 0;
    entry();

    function entry() {
      if (wordsCount < words.length) {
        let word = words[wordsCount];
        let txtArr = word.split("");
        let count = 0;

        txtElement.textContent = "";

        txtArr.forEach((letter) => {
          let _letter = letter === " " ? "&nbsp;" : letter;
          txtElement.innerHTML += `<span>${_letter}</span>`;
        });

        let spans = txtElement.childNodes;
        const letterInterval = setInterval(activeLetter, 65);

        function activeLetter() {
          if (count < spans.length) {
            spans[count].classList.add("active");
            count++;
          }

          if (count === spans.length) {
            clearInterval(letterInterval);
            setTimeout(() => {
              eraseText();
            }, 1800);
          }
        }

        function eraseText() {
          count--;
          let removeInterval = setInterval(removeLetter, 35);

          function removeLetter() {
            if (count >= 0 && spans[count]) {
              spans[count].classList.remove("active");
              count--;
            }

            if (count === -1) {
              clearInterval(removeInterval);
              wordsCount++;
              entry();
            }
          }
        }
      } else {
        wordsCount = 0;
        entry();
      }
    }
  });
}

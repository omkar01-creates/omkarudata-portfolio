
                                                            // typing animation js starts here

const text = "Omkar Udata"; // Text to type
    const typingContainer = document.getElementById("typing-text");

    let charIndex = 0;

    function typeLetter() {
      if (charIndex < text.length) {
        typingContainer.textContent += text[charIndex]; // Add the next character
        charIndex++;
        setTimeout(typeLetter, 200); // Adjust typing speed (200ms per letter)
      } else {
        typingContainer.style.borderRight = "none"; // Remove blinking cursor after typing is done
      }
    }

    // Start the typing animation
    typeLetter();


                                                            // curssor 2d effect js starts here 



const light = document.getElementById('light');

    // Configuration for faint glow
    const config = {
      innerRadius: 50, // Inner faint white circle radius
      outerRadius: 400, // Outer faint blue circle radius
      colors: [
        'rgba(22, 32, 69, 0.5)', // Faint white
        // 'rgba(130, 26, 47, 0.0)', // Faint white
        'rgba(25, 32, 66, 0.3)', // Faint blue
        'rgba(0, 0, 0, 0)', // Transparent at the edge  
        // 'rgba(17, 32, 66, 0.6)', // Faint blue
        'rgba(0, 0, 0, 0)', // Transparent at the edge
        
      ],
    };
    function updateGlow(e) {
      const { clientX: x, clientY: y } = e;

      // Set position for the light
      light.style.width = `${config.outerRadius * 2}px`;
      light.style.height = `${config.outerRadius * 2}px`;
      light.style.left = `${x - config.outerRadius}px`;
      light.style.top = `${y - config.outerRadius}px`;

      // Set gradient dynamically
      const gradientStops = config.colors.map((color, index) => {
        const position = index === 0
          ? `${(config.innerRadius / config.outerRadius) * 100}%`
          : `${(index / (config.colors.length - 1)) * 100}%`;
        return `${color} ${position}`;
      }).join(', ');

      light.style.background = `radial-gradient(circle, ${gradientStops})`;
    }

    document.addEventListener('mousemove', updateGlow);




                                                                // easy scroll effect js starts here 



document.onwheel = function(event) {
      // Prevent default scroll behavior on the page
      event.preventDefault();

      // Get the right section
      const rightSection = document.querySelector('.right-section');
      
      // Scroll the right section based on the mouse wheel delta
      rightSection.scrollTop += event.deltaY;
    };



    document.querySelector('.right-section').addEventListener('scroll', (event) => {
      event.target.scrollTo({
          behavior: 'smooth'
      });
  });



  
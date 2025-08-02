// Function to return sum of arguments
    function sum(a, b, c) {
      return a + b + c;
    }

    // Function to convert degrees to radians
    function degreesToRadians(deg) {
      return deg * (Math.PI / 180);
    }

    function calculate() {
      // Get values from input fields
      const x = parseFloat(document.getElementById("num1").value);
      const y = parseFloat(document.getElementById("num2").value);
      const z = parseFloat(document.getElementById("num3").value);
      const angleDeg = parseFloat(document.getElementById("angle").value);
      const angleRad = degreesToRadians(angleDeg);

      // Sum of numbers
      const total = sum(x, y, z);

      // Trigonometric values
      const sine = Math.sin(angleRad).toFixed(4);
      const cosine = Math.cos(angleRad).toFixed(4);
      const tangent = Math.tan(angleRad).toFixed(4);

      // Display output
      document.getElementById("output").innerHTML = `
        🔢 Sum of Numbers: ${total} <br>
        📐 Angle: ${angleDeg}° <br>
        ➖ sin(${angleDeg}) = ${sine} <br>
        ➖ cos(${angleDeg}) = ${cosine} <br>
        ➖ tan(${angleDeg}) = ${tangent}
      `;
    }
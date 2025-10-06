function convertKmToMiles() {
      const km = parseFloat(document.getElementById('km').value);
      const miles = (km * 0.621371).toFixed(4);
      document.getElementById('milesResult').textContent = km ? `${miles} millas` : '';
    }

    function convertFToC() {
      const f = parseFloat(document.getElementById('f').value);
      const c = ((f - 32) * 5/9).toFixed(2);
      document.getElementById('celsiusResult').textContent = f ? `${c} °C` : '';
    }

    function convertKgToLb() {
      const kg = parseFloat(document.getElementById('kg').value);
      const lb = (kg * 2.20462).toFixed(2);
      document.getElementById('lbResult').textContent = kg ? `${lb} lb` : '';
    }

    function convertDlToCm3() {
      const dl = parseFloat(document.getElementById('dl').value);
      const cm3 = (dl * 100).toFixed(2); // 1 dL = 100 cm³
      document.getElementById('cm3Result').textContent = dl ? `${cm3} cm³` : '';
    }
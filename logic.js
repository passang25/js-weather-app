let cityInput = document.getElementById("cityInput");
let checkBtn = document.getElementById("checkBtn");
let cityName = document.getElementById("cityName");
let temp = document.getElementById("temp");
let icon = document.getElementById("icon");
let condition = document.getElementById("condition");
let forecastBox = document.getElementById("forecast"); // new div for forecast


// ✅ Add this helper function before getWeather()
function getDayLabel(dateStr, index) {
    const date = new Date(dateStr);
    const options = { weekday: "short" }; // gives "Monday", "Tuesday", etc.

    if (index === 0) return "Today";
    if (index === 1) return "Tomorrow";
    return date.toLocaleDateString("en-US", options);
}

async function getWeather() {
    try {
        let city = cityInput.value.trim();
        if (!city) {
            alert("Please enter a city name");
            return;
        }

        // Fetch weather data
        let response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=9492efa510264e3291a131051251109&q=${city}&days=5`);
        let data = await response.json();
        console.log(data);

        // Clear input after search
        cityInput.value = "";

        //show weatherBox only when data is valid
        weatherBox.style.display = "flex";

        // Show weather details
        cityName.textContent = data.location.name;
        temp.textContent = `Temperature: ${data.current.temp_c}\u00B0C`;
        condition.textContent = data.current.condition.text;
        icon.src = "https:" + data.current.condition.icon;
        icon.alt = data.current.condition.text;

        /* Show forecast
    forecastBox.innerHTML = ""; // Clear previous
data.forecast.forecastday.forEach(day => {
let div = document.createElement("div");
 div.classList.add("forecast-day");
  div.innerHTML = `
   <p><strong>${day.date}</strong></p>
    <img src="https:${day.day.condition.icon}" alt="${day.day.condition.text}">
       <p>${day.day.avgtemp_c}°C</p>
      <p>${day.day.condition.text}</p>
        `;
            forecastBox.appendChild(div);
        });
        */

        // Show forecast
        let title = document.getElementById("title");
   forecast.innerHTML = ""; 
data.forecast.forecastday.forEach((day, index) => {
    let div = document.createElement("div");
    div.classList.add("forecast-day");
    div.innerHTML = `
        <p><strong>${getDayLabel(day.date, index)}</strong></p>
        <img src="https:${day.day.condition.icon}" alt="${day.day.condition.text}" />
        <p>${day.day.avgtemp_c}°C</p>
        <p>${day.day.condition.text}</p>
    `;
    title.textContent = "5-Days forecast";
    forecast.appendChild(div);
});


        // Change background based on condition
 // Change weatherBox background color based on condition
let conditionText = data.current.condition.text;

if (conditionText.includes("Cloud")) {
    document.getElementById("weatherBox").style.background = "#d3d3d3"; // light gray
} else if (conditionText.includes("Rain")) {
    document.getElementById("weatherBox").style.background = "#5f9ea0"; // cadet blue
} else if (conditionText.includes("Sunny") || conditionText.includes("Clear")) {
    document.getElementById("weatherBox").style.background = "#87ceeb"; // sky blue
} else if (conditionText.includes("Mist") || conditionText.includes("Fog") || conditionText.includes("Haze")) {
    document.getElementById("weatherBox").style.background = "#c0c0c0"; // silver/gray
} else if (conditionText.includes("Snow")) {
    document.getElementById("weatherBox").style.background = "#ffffff"; // white
} else {
    // Default background
    document.getElementById("weatherBox").style.background = "#f0f0f0"; // light default
}
    } catch (error) {
        console.log("Error found:", error);
        alert("City not found! Try again.");
        weatherBox.style.display = "none";
    }
}


const weatherBox = document.getElementById("weatherBox");
// Add 3D tilt effect
weatherBox.addEventListener("mousemove", (e) => {
  const box = weatherBox.getBoundingClientRect();
  const x = e.clientX - box.left;  // mouse X inside box
  const y = e.clientY - box.top;   // mouse Y inside box

  const centerX = box.width / 2;
  const centerY = box.height / 2;

  // Calculate rotation (smaller = less tilt, larger = more tilt)
  const rotateX = ((y - centerY) / centerY) * 20; 
  const rotateY = ((x - centerX) / centerX) * 20;

  weatherBox.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg)`;
});

// Reset when mouse leaves
weatherBox.addEventListener("mouseleave", () => {
  weatherBox.style.transform = "rotateX(0) rotateY(0)";
});




const forecast = document.getElementById("forecast");
// Add tilt effect to each forecast card individually
forecast.addEventListener("mousemove", (e) => {
  const card = e.target.closest(".day"); // check if hovering on a .day card
  if (!card) return; // if not on a card, do nothing

  const box = card.getBoundingClientRect();
  const x = e.clientX - box.left;  
  const y = e.clientY - box.top;   

  const centerX = box.width / 2;
  const centerY = box.height / 2;

  const rotateX = ((y - centerY) / centerY) * 15; 
  const rotateY = ((x - centerX) / centerX) * 15;

  card.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg)`;
  //card.style.transition = "transform 0.1s"; // smooth movement
});

// Reset tilt when mouse leaves a card
forecast.addEventListener("mouseleave", (e) => {
  const card = e.target.closest(".day");
  if (card) {
    card.style.transform = "rotateX(0) rotateY(0)";
    card.style.transition = "transform 0.5s ease"; // smooth reset
  }
});




checkBtn.addEventListener("click",getWeather);
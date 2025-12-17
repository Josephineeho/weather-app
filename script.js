 const API_KEY = "f80ca8bc7dff0cd1f7f9d789f02cdfbe";
const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("searchBtn");
const cityNameEl = document.getElementById("cityName");
const tempEl = document.getElementById("temp")
const descEl = document.getElementById("desc");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const iconEl = document.getElementById("icon");

const weatherCard = document.getElementById("weatherCard");
const messageEl = document.getElementById("message");

async function getWeather(city) {
  messageEl.innerText = "Loading...";
  weatherCard.classList.add("hidden");
  try {
    const url =  `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    const res = await fetch(url);
    // if (!res.ok) {
    //     messageEl.innerText = "City not found! Try again.";
    //     return;
    // }
    if (!res.ok) {
  const errorData = await res.json();
  console.log("STATUS:", res.status);
  console.log("ERROR MESSAGE:", errorData.message);

  messageEl.innerText = errorData.message;
  return;
}

    const data = await res.json();

    cityNameEl.innerText = `${data.name}, ${data.sys.country}`;
    tempEl.innerText = `${Math.round(data.main.temp)}ºC`;
    descEl.innerText = data.weather[0].description;
    humidityEl.innerText = data.main.humidity;
    windEl.innerText = data.wind.speed;

    const iconCode = data.weather[0].icon;
  iconEl.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;


    messageEl.innerText = "";
    weatherCard.classList.remove("hidden");

  }
   catch(error) {
    console.log(error);
    messageEl.innerText = "Network error. Try again.";
  }

  }
//   catch (error) {
//   console.error("FETCH ERROR:", error);
//   messageEl.innerText = error.message;
// }
  //}

  searchBtn.addEventListener("click", ()=> {
    const city = cityInput.value.trim();
    if(!city) return;
    getWeather(city);
  });

  cityInput.addEventListener("keyup", (e)=> {
    if(e.key==="Enter")
      searchBtn.click();
  });
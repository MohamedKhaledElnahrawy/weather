var searchInput = document.querySelector("#search-input");
var row = document.querySelector(".row");

const API_KEY = "7adf7e8bc241477ea17194128253010";

//functions
// get Data
async function getWeather(city) {
  var response = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=3`
  );
  var data = await response.json();
  displayData(data);
  console.log(data.forecast.forecastday);
}

// Display Data
function displayData(data) {
  var forecast = data.forecast.forecastday;
  var cityName = data.location.name;

  var cartona = "";

  for (var i = 0; i < forecast.length; i++) {
    var day = forecast[i];
    var date = new Date(day.date);
    var weekday = date.toLocaleDateString("en-US", { weekday: "long" });
    var dayTemp = day.day.avgtemp_c;
    var minTemp = day.day.mintemp_c;
    var condition = day.day.condition.text;
    var icon = day.day.condition.icon;
    var humidity = day.day.avghumidity;
    var wind = day.day.maxwind_kph;

    // First Day
    if (i === 0) {
      cartona += `
        <div class="col-md-4">
          <div class="cont mb-5">
            <div class="date d-flex justify-content-between align-items-center px-3 py-2">
              <p class="my-0 grey-color">${weekday}</p>
              <p class="my-0 grey-color">${date.getDate()} ${date.toLocaleString(
        "en-US",
        { month: "long" }
      )}</p>
            </div>
            <div class="inform p-4 pt-5">
              <h5 class="grey-color">${cityName}</h5>
              <h2 class="main-head pb-4 text-white pt-3 fw-bold">${dayTemp}°C</h2>
              <div class="image mb-4 ms-4">
                <img src="https:${icon}" class="w-100" alt="">
              </div>
              <p class="text-primary">${condition}</p>
              <div class="icons d-flex align-items-center">
                <div class="icon d-flex justify-content-center align-items-center mx-3">
                  <div class="image">
                    <img src="./images/icon-umberella.png" class="w-100" alt="">
                  </div>
                  <p class="mb-0 grey-color ms-1">${humidity}%</p>
                </div>
                <div class="icon d-flex justify-content-center align-items-center mx-3">
                  <div class="image">
                    <img src="./images/icon-wind.png" class="w-100" alt="">
                  </div>
                  <p class="mb-0 grey-color ms-1">${wind}km/h</p>
                </div>
                <div class="icon d-flex justify-content-center align-items-center mx-3">
                  <div class="image">
                    <img src="./images/icon-compass.png" class="w-100" alt="">
                  </div>
                  <p class="mb-0 grey-color ms-1">East</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (i === 1) {
      // second & third
      cartona += `
        <div class="col-md-4">
          <div class="content mb-5">
            <div class="date1 main-color d-flex justify-content-center py-2 align-items-center grey-color">
              <p class="mb-0">${weekday}</p>
            </div>
            <div class="information d-flex flex-column pt-5 align-items-center px-4 pb-4">
              <div class="image">
                <img src="https:${icon}" class="w-100" alt="">
              </div>
              <p class="text-white fw-bold fs-3 mb-0 pt-4">${dayTemp}°C</p>
              <small class="grey-color mb-4">${minTemp}°C</small>
              <p class="text-primary">${condition}</p>
            </div>
          </div>
        </div>
      `;
    } else if (i === 2) {
      cartona += `
        <div class="col-md-4">
          <div class="content mb-5">
            <div class="date1 main2-color d-flex justify-content-center py-2 align-items-center grey-color">
              <p class="mb-0">${weekday}</p>
            </div>
            <div class="information main3-color d-flex flex-column pt-5 align-items-center px-4 pb-4">
              <div class="image">
                <img src="https:${icon}" class="w-100" alt="">
              </div>
              <p class="text-white fw-bold fs-3 mb-0 pt-4">${dayTemp}°C</p>
              <small class="grey-color mb-4">${minTemp}°C</small>
              <p class="text-primary">${condition}</p>
            </div>
          </div>
        </div>
      `;
    }
  }

  row.innerHTML = cartona;
}

// events

searchInput.addEventListener("input", function () {
  var city = searchInput.value.trim();
  getWeather(city);
});

window.addEventListener("load", function () {
  getWeather("Cairo");
});

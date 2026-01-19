document.addEventListener('DOMContentLoaded', function() {

    const cityInput = document.getElementById('city-input');
    const getWeatheeBtn = document.getElementById('get-weather-btn');
    const weatherInfo = document.getElementById('weather-info');
    const cityNmaeDisplay = document.getElementById('city-name');
    const temperatureDisplay = document.getElementById('temperature');
    const descriptionDisplay = document.getElementById('description');
    const errorMessage = document.getElementById('error-message');
    
    const API_KEY = "b35eb77b6427f5b4dc2b63c27e49ae12";
    getWeatheeBtn.addEventListener('click', async () => {
        const city = cityInput.value.trim();
        if (city === '') return ;
       // it may throw error
       // server or database is on another continent

       try {
     const weatherData = await  fetchWeatherData(city);
     displayWeatherData(weatherData);
       } catch (error) {
        
       }
    });

    async function fetchWeatherData(city) {
        // gets data city
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
       const response = await fetch(url)
       console.log(typeof response);
       console.log("response:",response);
       console.log("response.ok:",response.ok);
       if(!response.ok){
        throw new Error('city not found');
       }

      const data= await response.json();
      return data;
    };

    function displayWeatherData(data) {
        // displays data
        console.log("weatherData:",data);
     const {name , main, weather} = data;
     cityNmaeDisplay.textContent = name;

     // unlock diplay
     weatherInfo.classList.remove('hidden');
     errorMessage.classList.add('hidden');
     temperatureDisplay.textContent = ` Temperature : ${main.temp} °C   `;
     descriptionDisplay.textContent = ` Description : ${weather[0].description}   `;
    };
   
    function displayError(message) {
     weatherInfo.classList.add('hidden');
     errorMessage.classList.remove('hidden');
    };

});
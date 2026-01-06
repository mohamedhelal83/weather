// searchInput 
let searchInput = document.querySelector("#searchInput");
// today 
let todayDate = document.querySelector("#today-date")
let dayName = document.querySelector("#day-name");
let dateNumber = document.querySelector("#date-Number");
let dateMonth = document.querySelector("#date-month");
let todayInfo = document.querySelector("#today-info");
let todayLocation = document.querySelector("#today-location");
let todayTemp = document.querySelector("#today-temp");
let todayCondationImage = document.querySelector("#today-condation-img");
let todayCondationText = document.querySelector("#today-condation-text");
let humidity = document.querySelector("#humidity");
let wind = document.querySelector("#wind");
let windDirection = document.querySelector("#wind-direction");
// tomorrow 
let tomorrowDate =document.querySelector("#tomorrow-date");
let tomorrowDayElems = document.querySelectorAll(".tomorrow-day");
let tomorrow =document.querySelector("#tomorrow");
let nextCondationImg = document.querySelectorAll(".next-condation-img");
let nextMaxTemp = document.querySelectorAll(".next-max-temp");
let nextMinTemp = document.querySelectorAll(".next-min-temp");
let nextCondationText = document.querySelectorAll(".next-condation-text");

let date = new Date();


 async function getWeather(cityName){

    let response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=71dbd040c45b418aa92175158231802&q=${cityName}&days=3`);
    let weatherData = await response.json();
    // console.log(data);
    return weatherData ;
}
// getWeather();

   function display(data){
   let todayDate = new Date(data.location.localtime);
dayName.innerHTML = todayDate.toLocaleDateString(
  "en-US",
  { weekday: "long" }
);
   dateNumber.innerHTML=todayDate.getDate();
   dateMonth.innerHTML= todayDate.toLocaleDateString(
    "en-US",
    {month:"long"}
   );
     todayLocation.innerHTML=data.location.name;
     todayTemp.innerHTML=data.current.temp_c;
     todayCondationImage.src = `https:${data.current.condition.icon}`;
     todayCondationText.innerHTML=data.current.condition.text;
     humidity.innerHTML=data.current.humidity+"%";
     wind.innerHTML=data.current.wind_kph+"km/h";
     windDirection.innerHTML=data.current.wind_dir;


   }
   function displayNextDay(data){
    let forecastData = data.forecast.forecastday;

    for(let i = 0 ; i<2 ; i++){
        let nextDate = new Date(forecastData[i+1].date); 
        tomorrowDayElems[i].innerHTML= nextDate.toLocaleDateString("en-US",
            {weekday:"long"}
        );
        nextMaxTemp[i].innerHTML=forecastData[i+1].day.maxtemp_c;
        nextMinTemp[i].innerHTML=forecastData[i+1].day.mintemp_c;
       nextCondationImg[i].src =
  `https:${forecastData[i+1].day.condition.icon}`;
        nextCondationText[i].innerHTML=forecastData[i+1].day.condition.text;

    }
    
   }


 async function startApp(city="cairo"){
    let weatherData = await getWeather(city);
    if(!weatherData.error){

        display(weatherData);
        displayNextDay(weatherData);
    }
    
}
startApp();

searchInput.addEventListener("input",function(e){
    startApp(searchInput.value); 
 
})

// let showDay = document.querySelector('#showDay');
// let showDate = document.querySelector('#showDate');
// let tomorrowDay = document.querySelector('#tomorrow');
// let afterNextDay = document.querySelector('#afterNextDay')

//  let currentDate = new Date();
// showDate.innerHTML = currentDate.toLocaleDateString('en', {
//     day: 'numeric',
//     month: 'long'
 
// });
// showDay.innerHTML= currentDate.toLocaleDateString('en', {
//   weekday: 'long'
// });

// let tomorrow = new Date(currentDate);
// tomorrow.setDate(tomorrow.getDate() + 1);
// tomorrowDay.innerHTML = tomorrow.toLocaleDateString('en', {
//     weekday: 'long'
// });
// let nextDay = new Date(currentDate);
// nextDay.setDate(nextDay.getDate() + 2);
// afterNextDay.innerHTML = nextDay.toLocaleDateString('en', {
//     weekday: 'long'
// });
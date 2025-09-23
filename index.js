const key = "ac49dec52f834ec75573097c77c97897"

function showInfo(dados) {
    console.log(dados)
    document.querySelector(".city-name").innerHTML = dados.name
    document.querySelector(".temp").innerHTML = Math.floor(dados.main.temp) + "ºC"
    document.querySelector(".prev").innerHTML = dados.weather[0].description
    document.querySelector(".humidity").innerHTML = dados.main.humidity + "%"
    document.querySelector(".img-icon").src = `https://openweathermap.org/img/wn/${dados.weather[0].icon}.png`
    document.querySelector(".wind").innerHTML = Math.floor(dados.wind.speed) + "km/h"
}

async function searchCity(city) {
    const dados = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}&lang=pt_br&units=metric`).then(response => response.json());
    
    showInfo(dados)
}


function findCity() {
    const city = document.querySelector(".city").value
    
    if(city === "") {
        alert('Informe uma cidade!')
        return
    }

   searchCity(city)
}

function handleEnter(event) {
    if (event.key === 'Enter') {
        findCity();
    }
}


















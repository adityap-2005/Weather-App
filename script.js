let defaultLocation = "Bengaluru";
let targetLocation = defaultLocation;

const tempField = document.querySelector(".temp p");
const locationField = document.querySelector(".time-location p");
const dateField = document.querySelector(".time-location span");
const condField = document.querySelector(".condition p");
const iconField = document.querySelector(".condition img");
const searchField = document.querySelector(".search-bar input");
const searchBtn = document.querySelector(".search-bar button");
const form = document.querySelector("form");

form.addEventListener("submit", searchForLocation);

let fetchData = async (targetLocation)=>{
    try {
        let url = `https://api.weatherapi.com/v1/current.json?key=148f98a04a764463bf4131010251405&q=${targetLocation}&aqi=no`
        let res = await fetch(url);
        const data = await res.json();
        console.log(data);

        let locationName = data.location.name;
    let temp = data.current.temp_c;
    let dateLocation = data.location.localtime;
    let cond = data.current.condition.text;
    let icon = data.current.condition.icon;
    let iconUrl = "https:" + icon;
    
    updateData(locationName,temp,dateLocation,cond,iconUrl);
    
    }
    
    catch (error) {
        console.log(error);
        alert("Location not found");
        locationField.innerText = " Error !! Location not found";
        tempField.innerText = "";
        dateField.innerText = "";
        condField.innerText = "";
        iconField.src = "";
    }
}

fetchData(targetLocation);

function searchForLocation(e){
    e.preventDefault();
    targetLocation = searchField.value;
    fetchData(targetLocation);
    searchField.value = "";
}

function updateData(locationName,temp,dateLocation,cond,iconUrl){
    locationField.innerText = locationName;
    tempField.innerText = temp + "°C";
    dateField.innerText = dateLocation;
    condField.innerText = cond;
    iconField.src = iconUrl;
}
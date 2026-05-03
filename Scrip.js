
async function getWeather(){

const input =document.querySelector("#cityInput");
  const city = input.value.trim();

const url = `https://weatherapi-com.p.rapidapi.com/current.json?q=${city}`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '93a21f885bmsh86de7e9092e4c15p1ce03cjsn847c4ee99aa8',
		'x-rapidapi-host': 'weatherapi-com.p.rapidapi.com',
		'Content-Type': 'application/json'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.json();
	console.log(result);

    temp.innerHTML = result.current.temp_c +"°C";
     wind.innerHTML = result.current.wind_kph;
     humidity.innerHTML = result.current.humidity + "%"

    console.log("Temp:", temp);
    console.log("Wind:", wind);
    console.log("Humidity:", humidity);
    

    


} catch (error) {
	console.error(error);
}

}
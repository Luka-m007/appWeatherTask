const select = document.getElementById('select')
const weatherInfoDiv = document.querySelector('.weather-info')
const weatherComunicatDiv = document.querySelector('.weather-comunicat')

const weatherData = [
	{
		city: 'Warszawa',
		temperature: 27,
		humidity: 58,
		wind: 14,
		cloudiness: 20,
		sunny: true,
	},
	{
		city: 'Kraków',
		temperature: 21,
		humidity: 70,
		wind: 9,
		cloudiness: 65,
		sunny: false,
	},
	{
		city: 'Gdańsk',
		temperature: 18,
		humidity: 82,
		wind: 24,
		cloudiness: 75,
		sunny: false,
	},
	{
		city: 'Wrocław',
		temperature: 29,
		humidity: 50,
		wind: 12,
		cloudiness: 15,
		sunny: true,
	},
	{
		city: 'Poznań',
		temperature: 23,
		humidity: 61,
		wind: 18,
		cloudiness: 40,
		sunny: true,
	},
]

// 2.
weatherData.forEach(element => {
	const option = document.createElement('option')
	option.value = element.city
	option.textContent = element.city
	select.append(option)
})

// 3.
function displayWeather(cityData) {
	weatherInfoDiv.innerHTML = ''

	const arryCity = [
		{ label: `Temperatura`, value: `${cityData.temperature}` },
		{ label: `Wilgotność`, value: `${cityData.humidity}` },
		{ label: `Wiatr`, value: `${cityData.wind}` },
		{ label: `Zachmurzenie`, value: `${cityData.cloudiness}` },
		{ label: `Słonecznie`, value: `${cityData.sunny ? 'Tak' : 'Nie'}` },
	]

	arryCity.forEach(city => {
		const span = document.createElement('span')
		span.textContent = `${city.label}: ${city.value}`
		weatherInfoDiv.append(span)
	})
}

// 4-6.
function weatherAlert(cityData) {
	weatherComunicatDiv.innerHTML = ''
	const alertArry = []

	if (cityData.temperature > 25) {
		alertArry.push('Dziś jest bardzo ciepło')
	}
	if (cityData.wind > 20) {
		alertArry.push('Uwaga na silny wiatr')
	}
	if (cityData.cloudiness > 70) {
		alertArry.push('Dziś jest bardzo pochmurno')
	}
	if (cityData.sunny) {
		alertArry.push('Dziś zapowiada się słoneczny dzień')
	}
	if (alertArry.length === 0) {
		alertArry.push('Brak specjalnych alertów pogodowych')
	}

	alertArry.forEach(el => {
		const spanAlert = document.createElement('span')
		spanAlert.textContent = el
		weatherComunicatDiv.append(spanAlert)
	})
}

// Event listener
function citySelect() {
	const city = weatherData.find(el => el.city === select.value)
	displayWeather(city)
	weatherAlert(city)
}
select.addEventListener('change', citySelect)

// 7.
displayWeather(weatherData[0])
weatherAlert(weatherData[0])

let getWeather = async () => { 
  var city = document.getElementById("inputValue").value;
  var name = document.getElementById("name");
  var temp = document.getElementById("temp");
  var desc = document.getElementById("desc");
  const body = document.body;

  try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=3c62238b37acce6e84abe384ac6fc355`);
    const data = await response.json();

    if (data.cod === "404") {
      alert("City not found. Please check the spelling.");
      return;
    }

    name.innerText = data.name;
    temp.innerText = data.main.temp + "℃";
    desc.innerText = data.weather[0].main;

    let temperature = data.main.temp;

    if (temperature >= 30) {
      console.log("It's hot today!");
    }

    Background(data.weather[0].main);
  } catch {
    alert("City not found. Please check the spelling.");
  }
};

document.getElementById("button").addEventListener("click", getWeather);

function Background(Condition) {
  let backgroundImage;
  const cond = Condition.toLowerCase();

  if (cond === 'clear') {
    backgroundImage = 'url("https://cdn.pixabay.com/photo/2017/07/26/15/41/cloud-2542057_1280.jpg")';
  } else if (cond === 'clouds') {
    backgroundImage = 'url("https://cdn.pixabay.com/photo/2014/07/05/08/58/clouds-384672_1280.jpg")';
  } else if (cond === 'rain') {
    backgroundImage = 'url("https://cdn.pixabay.com/photo/2017/08/18/13/04/glass-2654887_1280.jpg")';
  } else if (cond === 'snow') {
    backgroundImage = 'url("https://cdn.pixabay.com/photo/2019/12/29/13/59/trees-4727156_1280.jpg")';
  } else {
    backgroundImage = 'url("https://cdn.pixabay.com/photo/2016/01/02/01/51/clouds-1117584_1280.jpg")';
  }

  document.body.style.backgroundImage = backgroundImage;
  document.body.style.backgroundSize = 'cover';
  document.body.style.backgroundRepeat = 'no-repeat';
  document.body.style.backgroundAttachment = 'fixed';
}

const modeToggle = document.getElementById("modeToggle");

modeToggle.addEventListener("click", ()=>{
  document.body.classList.toggle("dark");
});

const generateUserBtn = document.getElementById("generateUserBtn");
const clearUsersBtn = document.getElementById("clearUsersBtn");
const userContainer = document.getElementById("userContainer");
const userLoader = document.getElementById("userLoader");

generateUserBtn.addEventListener("click", async ()=>{

  userLoader.style.display = "block";

  try{

    const res = await fetch("https://randomuser.me/api/");
    const data = await res.json();

    const user = data.results[0];

    const card = document.createElement("div");
    card.classList.add("userCard");

    card.innerHTML = `
      <img src="${user.picture.medium}">
      <h3>${user.name.first} ${user.name.last}</h3>
      <p>${user.email}</p>
      <p>${user.location.country}</p>
    `;

    userContainer.appendChild(card);

  }
  catch(err){
    alert("Error fetching user");
  }
  finally{
    userLoader.style.display = "none";
  }

});

clearUsersBtn.addEventListener("click", ()=>{
  userContainer.innerHTML="";
});


const searchWeatherBtn = document.getElementById("searchWeatherBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");

searchWeatherBtn.addEventListener("click", async ()=>{

  const city = cityInput.value.trim();

  if(!city) return alert("Enter city name");

  try{

    weatherResult.innerHTML = "Loading...";

    const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
    const geoData = await geoRes.json();

    if(!geoData.results) throw new Error("City not found");

    const {latitude, longitude} = geoData.results[0];

    const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
    const weatherData = await weatherRes.json();

    const code = weatherData.current_weather.weathercode;

    let condition="";

    if(code===0) condition="Clear Sky ☀️";
    else if(code<=3) condition="Cloudy ☁️";
    else if(code<=67) condition="Rainy 🌧️";
    else if(code<=77) condition="Snow ❄️";
    else condition="Unknown";

    weatherResult.innerHTML = `
      <p>Temperature: ${weatherData.current_weather.temperature} °C</p>
      <p>Wind Speed: ${weatherData.current_weather.windspeed} km/h</p>
      <p>Condition: ${condition}</p>
    `;

  }
  catch(err){
    weatherResult.innerHTML="Error fetching weather";
  }

});


const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const saveTasksBtn = document.getElementById("saveTasksBtn");
const clearTasksBtn = document.getElementById("clearTasksBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveToLocalStorage(){
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(){

  taskList.innerHTML="";

  tasks.forEach((task,index)=>{

    const li = document.createElement("li");

    const taskText = document.createElement("span");
    taskText.textContent = task.text;

    if(task.completed){
      taskText.classList.add("completed");
    }

    taskText.addEventListener("click",()=>{

      tasks[index].completed = !tasks[index].completed;

      saveToLocalStorage();

      renderTasks();
    });

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";

    delBtn.addEventListener("click",()=>{

      tasks.splice(index,1);

      saveToLocalStorage();

      renderTasks();
    });

    li.appendChild(taskText);
    li.appendChild(delBtn);

    taskList.appendChild(li);

  });

}

addTaskBtn.addEventListener("click",()=>{

  const text = taskInput.value.trim();

  if(text==="") return;

  tasks.push({
    text:text,
    completed:false
  });

  taskInput.value="";

  saveToLocalStorage();

  renderTasks();

});

saveTasksBtn.addEventListener("click",()=>{

  saveToLocalStorage();

  alert("Tasks saved successfully!");

});

clearTasksBtn.addEventListener("click",()=>{

  tasks=[];

  localStorage.removeItem("tasks");

  renderTasks();

});

taskInput.addEventListener("keypress",(e)=>{
  if(e.key==="Enter"){
    addTaskBtn.click();
  }
});

renderTasks();


const searchInput = document.getElementById("searchInput");
const productList = document.querySelectorAll("#productList li");

searchInput.addEventListener("keyup",()=>{

  const text = searchInput.value.toLowerCase();

  productList.forEach(li=>{

    li.style.display =
    li.textContent.toLowerCase().includes(text)
    ? "flex"
    : "none";

  });

});
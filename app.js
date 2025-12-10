const Submitbtn = document.getElementById("submit-btn");
Submitbtn.addEventListener("click",function(){
    const inputbtn = document.getElementById("input-btn").value
    
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${inputbtn}&units=metric&appid=fdcbeb82f64c3ac017235efd59caec23`)
    .then(response => response.json())
    .then(data => {
        
        const cityName =data.name;
        const tem = data.main.temp;
        const temp= tem - 273.15;
        const description=data.weather[0].description;

        document.getElementById('city').innerText=cityName;
        document.getElementById('temp').innerText=tem.toFixed(2);
        document.getElementById('des').innerText= description;
        
        

    })
    .catch(res=> alert("Please type right city name"));
})
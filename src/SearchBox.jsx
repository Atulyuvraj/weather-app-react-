
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';

export default function Search(){
    
    
    const API_KEY="695bdd1ff014155ff158215c46451d15"

    async function getInfo(){
        let res=await fetch(`http://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=5&appid=${API_KEY}`)
        let info= await res.json()
        let lat=info[0].lat
        let lon=info[0].lon
        console.log(lat,lon)
        const API=`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&unit=metric`
        let res2=await fetch(API)
        let info2=await res2.json()

        console.log(info2)
        setTemp({...temp,weather: info2.weather[0].main,temp:info2.main.temp})
        
    }
    let [city,setCity]=useState(" ")
    let [temp,setTemp]=useState({weather:"",temp:""})
    
    function handleChange(event){
        setCity(event.target.value)

    }
    function handleSubmit(event){
        event.preventDefault()
        console.log(city)
        setCity(" ")

    }

    return(
        <div>
             <h2>Search weather option</h2>
        <form onSubmit={handleSubmit} >
            <TextField value={city} onChange={handleChange} id="city" label="City Name" variant="outlined" />
             <Button onClick={getInfo} variant="contained" type='submit' >
        Send
      </Button>
        </form>
        <span>{temp.weather ?<p><b>weather=</b>{temp.weather}</p> : null}</span> , <span>{temp.temp ?<p><b>temperature=</b>{temp.temp}</p>: null }</span>  
        </div>
       
    )
}
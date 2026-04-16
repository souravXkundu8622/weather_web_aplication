// //api.weatherapi.com/v1/current.json?key=0c80b2b56f1943ada19100744230103&q=$bangladesh&aqi=no


// function weather(){
//     const weatherapi = await fetch  ("api.weatherapi.com/v1/current.json?key=0c80b2b56f1943ada19100744230103&q=$delhi&aqi=no")
// }

const input = document.querySelector('input')
const btn = document.querySelector('#boton')
const city = document.querySelector('.city')
const output = document.querySelector('.output')
const country = document.querySelector('.country')
const icon = document.querySelector('.img')




let place = " "

function check(temp) {
  
  icon.classList.remove('hot','mid','cold')

   if (temp>=25) {
   icon.classList.add('hot')

        
   }  

   else if(temp>10 && 25>temp) {
    icon.classList.add('mid')
   
  }

   else if(temp<=10){
    icon.classList.add('class', 'cold')

   }

  else  { return false } 

   
}


async function weather(){

      place = input.value;

          
   
 const weatherapi = await fetch(`http://api.weatherapi.com/v1/current.json?key=0c80b2b56f1943ada19100744230103&q=${place}&aqi=no`)
 const result = await weatherapi.json()

 console.log(result)
 console.log('location=' + result.current)

   if (result.error) {

    icon.classList.remove('hot','mid','cold')
        
        output.innerHTML = " location not found buddy"
        output.style.color = 'red';
        input.value = " "
        country.innerHTML = " "
        city.innerHTML =  " "
        return; 
    }

   city.innerHTML =  result.location.name
    output.innerHTML =  result.current.temp_c + 'C'
    country.innerHTML =  result.location.country
    input.value = " ";

  check(result.current.temp_c)

 }

 btn.addEventListener('click',weather);





// weather();

// const place = "howrah"
// async function weather() {
//     try {
//         const weatherApi = await fetch(`https://api.weatherapi.com/v1/current.json?key=0c80b2b56f1943ada19100744230103&q=${place}&aqi=no`)
//         const result = await weatherApi.json()
//         //  console.log(jokesApi)
//         console.log(result)
//         console.log(result.current.temp_c)
//         console.log(result.location.country)

//     } catch (error) {
//         console.log("No matching location found.")

//     }

// }

// weather();




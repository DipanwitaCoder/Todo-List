const zodiac= document.getElementById("zodiac");
const body= document.body;

const changeBackground=()=>{
    console.log(zodiac.value);
    switch(zodiac.value) {
        case "Aries":
            body.style.backgroundColor="red";            
            break;
        case "Tarus":
            body.style.backgroundColor="yellow";            
            break;
        case "Gemini":
            body.style.backgroundColor="green";            
            break;
        case "Cancer":
            body.style.backgroundColor="pink";            
            break;
        case "Leo":
            body.style.backgroundColor="orange";            
            break;
        case "Virgo":
            body.style.backgroundColor="purple";            
            break;
        case "Libra":
            body.style.backgroundColor="silver";            
            break;
        case "Scorpio":
            body.style.backgroundColor="blue";            
            break;
        case "Sagittarius":
            body.style.backgroundColor="olive";            
            break;
        case "Aquarius":
            body.style.backgroundColor="brown";            
            break;
        case "Capricorn":
            body.style.backgroundColor="magenta";            
            break;
        case "Pisces":
            body.style.backgroundColor="gray";            
            break;                                            

        default:
            body.style.backgroundColor="white";
            break;
    }

}
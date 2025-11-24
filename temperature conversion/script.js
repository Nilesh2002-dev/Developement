const textBox = document.getElementById("textbox");
const toFahrenheit = document.getElementById("toFahrenheit");
const tocelsius = document.getElementById("tocelsius");
const result = document.getElementById("result");

let temp;

function convert(){

    if(toFahrenheit.checked){
        result.textcontent = "you selected to Fahrenheit";
    }
    else if(tocelsius.checked){
        result.textcontent = "you selected to Fahrenheit";
    }
    else{
        result.textcontent = "select a unit";
    }
    
}

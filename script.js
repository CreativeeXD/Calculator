let number1=0

let operator = ""
function enter (x){
    let a=document.querySelector('.res');
    let b=+a.innerHTML || 0;
    let c= (10*b + x)
    document.querySelector('.res')
        .innerHTML= c    
}
function empty(){
    document.querySelector('.res').innerHTML="0"
}
function operate(o){
    number1=document.querySelector('.res').innerHTML
    document.querySelector('.res').innerHTML="0"
    operator = o
}
//function equal(){
//    let number2=document.querySelector('.res').innerHTML
//    document.querySelector('.res').innerHTML=`${number1} ${operator} ${number2}`
//}
function equal() {
    let number2 = +document.querySelector('.res').innerHTML;
    let result;

    switch(operator) {
        case "+":
            result = +number1 + number2;
            break;
        case "-":
            result = +number1 - number2;
            break;
        case "*":
            result = +number1 * number2;
            break;
        case "/":
            result = number2 !== 0 ? (+number1 / number2) : "Error";
            break;
        default:
            result = number2; // fallback
    }

    document.querySelector('.res').innerHTML = result;
    number1 = 0;
    operator = "";
}
/*function subtract(){
    number1=document.querySelector('.res').innerHTML
    document.querySelector('.res').innerHTML="0"
    operator ="-"
}    
function multiply(){
    number1=document.querySelector('.res').innerHTML
    document.querySelector('.res').innerHTML="0"
    operator ="*"
}
function divide(){
    number1=document.querySelector('.res').innerHTML
    document.querySelector('.res').innerHTML="0"
    operator ="/"
}  */  
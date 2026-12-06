import { addToScreen , showCorrectAnswer } from "./screen.js";
let keyHtml="";
let functionValue="";
let result;
let currentValue="";
let suggemntValue=[];
const token=[];
let previousQuestion=[];
let justCalculated=false;
let operationClicked=true;

let valueOfOperation=["+","-","/","X"];
document.querySelectorAll('.btn-calc').forEach((button)=>{
button.addEventListener("click",()=>{
    
    let buttonValue=button.textContent.trim();
    handleCalculatorInput(buttonValue);

  });

});

document.addEventListener("keydown", (event) => {

    const key = event.key;

    if (/^[0-9.]$/.test(key)) {
        handleCalculatorInput(key);
    }

    else if (["+", "-", "/", "*"].includes(key)) {
        const operator = key === "*" ? "X" : key;
        handleCalculatorInput(operator);
    }

    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        handleCalculatorInput("=");
    }

    else if (key === "Backspace" ||key === "Delete") {
        handleCalculatorInput("DEL");
    }

    else if (key === "Escape") {
        handleCalculatorInput("RESET");
    }
    else{
    showCorrectAnswer("Please click required key number");
    }

});


function handleCalculatorInput(buttonValue){
     if(buttonValue==="RESET"){

        token.splice(0,token.length);
        keyHtml ="";
        currentValue="";
        justCalculated=false;
        addToScreen(keyHtml);
        showCorrectAnswer("")
    }
    else if(buttonValue==="="){
        if(keyHtml===""||currentValue===""){
            return;
        }
        
        justCalculated=true;
        token.push(currentValue);
        previousQuestion=token;
        result=correctAnswer([...token])[0];

        result=Number.isFinite(result)?parseFloat(result.toPrecision(12)):"Error";
    
        showCorrectAnswer(result);
        if(result==="Error"){
                token.pop();             
                justCalculated = false;
                return; 
        }
        token.length=0;
        currentValue = String(result);
        keyHtml = String(result);
        addToScreen(keyHtml);

    }
    else if(buttonValue==="DEL"){
        showCorrectAnswer(" ");
    if(keyHtml===""){
        
        return;
    }
    if(currentValue===""){
        token.pop();
        currentValue = token.pop();
    }
    else{
        currentValue = currentValue.slice(0,-1);
    }
    keyHtml = keyHtml.slice(0,-1);
    addToScreen(keyHtml);
    }
    else{
        if(valueOfOperation.includes(buttonValue)){
            if(currentValue===""){
                showCorrectAnswer("You need number first");
                return;
            }
                token.push(currentValue);
                token.push(buttonValue);
                currentValue="";
                justCalculated=false;
            
            
        }
        else{
            if(justCalculated){
                currentValue = "";
                keyHtml = "";
                token.length = 0;
            }
            if(buttonValue==="." && currentValue.includes(".")){
                showCorrectAnswer("Only one decimal point");
                return;
            }
            
            currentValue += buttonValue;
            justCalculated=false;
            

        }
        if(buttonValue==='/'){
           keyHtml+="÷";
           addToScreen(keyHtml);
 
        }
        else{
            showCorrectAnswer(" ");
            keyHtml+=buttonValue;
            addToScreen(keyHtml);
        }
        


    }
}































function correctAnswer(tokenArray){

    suggemntValue=tokenArray;

    function calc(a,b, op){
        let num1=Number(a);
        let num2=Number(b);
        if(op==='/'){
            return num1/num2;
        }
        else if(op==='X'){
            return num1*num2;
        }
        else if(op==='+'){
            return num1+num2;
        }
        else if(op==='-'){
            return num1-num2;
        }
    }

    while(suggemntValue.includes("/")){
        let i=suggemntValue.indexOf("/");
        let res=calc((suggemntValue[i-1]),(suggemntValue[i+1]),"/");
        suggemntValue.splice(i-1,3,res);
    }

    while(suggemntValue.includes("X")){
        let i=suggemntValue.indexOf("X");
        let res=calc((suggemntValue[i-1]),(suggemntValue[i+1]),"X");
        suggemntValue.splice(i-1,3,res);
    }
    while(suggemntValue.includes("-")){
        let i=suggemntValue.indexOf("-");
        let res=calc((suggemntValue[i-1]),(suggemntValue[i+1]),"-");
        suggemntValue.splice(i-1,3,res);
    }
    

   while(suggemntValue.includes("+")){
        let i=suggemntValue.indexOf("+");
        let res=calc((suggemntValue[i-1]),(suggemntValue[i+1]),"+");
        suggemntValue.splice(i-1,3,res);
    }
    
return suggemntValue;
}


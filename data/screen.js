import { addToScreen } from "../script/screen.js";
let keyHtml="";
let functionValue="";
let secondValue="";
let currentValue="";
const token=[];

let valueOfOperation=["+","-","/","X"];
document.querySelectorAll('.btn-calc').forEach((button)=>{
button.addEventListener("click",()=>{
    
    const buttonValue=button.textContent.trim();
    if(buttonValue==="RESET"){

        token.splice(0,token.length);
        keyHtml ="";
        currentValue="";
        addToScreen(keyHtml);
    }
    else if(buttonValue==="="){
        let priviousValue;
        let priviousOfprevious;
        let nextValue;
        token.push(currentValue);

        correctAnswer(token);
    }
    else if(buttonValue==="DEL"){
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
            token.push(currentValue);
            token.push(buttonValue);
            currentValue="";
        }
        else{
            currentValue += buttonValue;

        }
        if(buttonValue==='/'){
           keyHtml+="÷";
           addToScreen(keyHtml);
 
        }
        else{
            keyHtml+=buttonValue;
            addToScreen(keyHtml);
        }
        


    }

    
  });

});


function correctAnswer(tokenArray){

    let suggemntValue=tokenArray;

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
    
    document.querySelector(".screen-calculator").innerHTML+=`<div class="answerValue"></div><span>${suggemntValue}</span><div>`
}
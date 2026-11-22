import

let keyHtml="";
document.querySelectorAll('.btn-calc').forEach((button)=>{
button.addEventListener("click",()=>{
    
    const buttonValue=button.textContent.trim();
    const keyValue=['.','/','X','-','+','DEL','RESET','='];
    if(keyValue.includes(buttonValue)){

        if(buttonValue==="."){

        }
        console.log("Hello not number");

    }else{
        keyHtml+=buttonValue;
        document.querySelector('.outputValue').textContent=keyHtml;
    }
    
  });

});

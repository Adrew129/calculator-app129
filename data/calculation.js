const numbers=['0','1','2','3','4','5','6','7','8','9','.','/','X','-','+','DEL','RESET','='];

let valueHTML='';
numbers.forEach((calculationValue)=>{
    valueHTML+=`
    <div class="value-div">
        <button class="btn-calc">${calculationValue}</button>
    </div>
    `
});
document.querySelector('.number-calculator').innerHTML += valueHTML;

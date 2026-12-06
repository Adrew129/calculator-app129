export function addToScreen(value){
     document.querySelector('.outputValue').textContent=value;
    
}
export function showCorrectAnswer(value){
    const displayedAnswer = document.querySelector(".answer");
    displayedAnswer.textContent = value;

    if (isNaN(Number(value))) {
        displayedAnswer.classList.add("answer-js");    
    } else {
        displayedAnswer.classList.remove("answer-js");   
    }
}
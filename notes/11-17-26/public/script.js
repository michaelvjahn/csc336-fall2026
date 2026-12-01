let formElement = document.querySelector("#formElement")

formElement.addEventListener("submit",(event)=>{
    event.preventDefault();
    console.log("Submitted!");
})
let nm=document.querySelector("#name");
let form=document.querySelector("form");
form.addEventListener("submit", function(dets){
    dets.preventDefault();
    if(nm.value.length>2){
        alert("Form submitted successfully!");
    } else {
        alert("Please enter a valid name.");
    }
});
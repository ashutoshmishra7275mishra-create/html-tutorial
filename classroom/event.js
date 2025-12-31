// function changeText(){
//     let fpara=document.getElementById('fpara');
// fpara.textContent="Ashutosh"
// }
// let fpara=document.getElementById('fpara');
// fpara.addEventListener('click',changeText());
// fpara.removeEventListener('click',changeText());










//event object
function changeText(event){
    console.log(event);
    let fpara=document.getElementById('fpara');
    fpara.textContent="Ashutosh"
}
let fpara=document.getElementById('fpara');
fpara.addEventListener('click',changeText);
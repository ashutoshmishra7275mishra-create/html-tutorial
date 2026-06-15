// ==========================
// LIVE CLOCK
// ==========================

function updateClock() {

    let now = new Date();

    let time = now.toLocaleTimeString();

    document.getElementById("clock").innerHTML = time;
}

setInterval(updateClock, 1000);

updateClock();


// ==========================
// PASSWORD ANALYZER
// ==========================

function checkPassword() {

    let password =
        document.getElementById("password").value;

    let score = 0;

    if(password.length >= 8)
        score++;

    if(/[A-Z]/.test(password))
        score++;

    if(/[a-z]/.test(password))
        score++;

    if(/[0-9]/.test(password))
        score++;

    if(/[^A-Za-z0-9]/.test(password))
        score++;

    let result =
        document.getElementById("result");

    let strength =
        document.getElementById("strength");


    if(score <= 2){

        strength.style.width = "25%";
        strength.style.background = "red";

        result.innerHTML =
            "Weak Password";

    }

    else if(score == 3){

        strength.style.width = "50%";
        strength.style.background = "orange";

        result.innerHTML =
            "Medium Password";

    }

    else if(score == 4){

        strength.style.width = "75%";
        strength.style.background = "yellow";

        result.innerHTML =
            "Strong Password";

    }

    else{

        strength.style.width = "100%";
        strength.style.background = "#00ff00";

        result.innerHTML =
            "Very Strong Password";

    }
}



// ==========================
// VIRUS SCAN SIMULATION
// ==========================

function startScan(){

    let result =
        document.getElementById("scanResult");

    let percent = 0;

    result.innerHTML =
        "Scanning... 0%";

    let scan = setInterval(() => {

        percent += 5;

        result.innerHTML =
            "Scanning... " +
            percent +
            "%";

        if(percent >= 100){

            clearInterval(scan);

            result.innerHTML =
                "System Secure ✔ No Threat Found";

        }

    },200);
}



// ==========================
// SYSTEM INFORMATION
// ==========================

document.getElementById("platform").innerHTML =
    "Platform : " + navigator.platform;

document.getElementById("language").innerHTML =
    "Language : " + navigator.language;

document.getElementById("screenSize").innerHTML =
    "Screen : " +
    screen.width +
    " x " +
    screen.height;



// ==========================
// SECURITY ALERTS
// ==========================

const alerts = [

"Firewall Active",

"VPN Recommended",

"No Malware Detected",

"System Protected",

"Password Audit Completed",

"Security Scan Ready",

"Browser Security Enabled",

"Network Monitoring Active"

];

function generateAlert(){

    let random =
        alerts[Math.floor(
            Math.random() *
            alerts.length
        )];

    let li =
        document.createElement("li");

    li.innerText =
        new Date().toLocaleTimeString()
        + " : " +
        random;

    document
        .getElementById("alerts")
        .prepend(li);

    if(
        document
        .getElementById("alerts")
        .children.length > 10
    ){

        document
        .getElementById("alerts")
        .lastChild
        .remove();

    }

}

generateAlert();

setInterval(generateAlert,5000);



// ==========================
// KEYBOARD SHORTCUTS
// ==========================

document.addEventListener(
    "keydown",
    function(e){

        if(e.key === "F1"){

            e.preventDefault();

            alert(
            "Cyber Security Dashboard Active"
            );
        }

        if(e.key === "F2"){

            e.preventDefault();

            startScan();

        }

    }
);



// ==========================
// WELCOME MESSAGE
// ==========================

window.onload = function(){

    setTimeout(() => {

        alert(
        "Welcome To Cyber Security Command Center"
        );

    },1000);

};
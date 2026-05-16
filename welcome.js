var today = new Date();

var hourNow = today.getHours();

var greeting;

if (hourNow < 12) {

    greeting = "صباح الخير 🌞";

}

else if (hourNow < 18) {

    greeting = "مساء الخير 🌅";

}

else {

    greeting = "مساء الخير 🌙";

}

document.getElementById("welcomeText").innerHTML =
    greeting + " في عالم الفضاء 🚀✨";

/* القائمة */

function myFunction() {

    var x = document.getElementById("myMenu");

    if (x.className === "menu") {

        x.className += " responsive";

    }

    else {

        x.className = "menu";

    }

}

// window.onload = function () {
//     var mtr = document.getElementById("mtr");
//     var tip = document.getElementById("tip");

//     var mtr1 = document.getElementById("mtr1");
//     var tip1 = document.getElementById("tip1");

//     var mtr2 = document.getElementById("mtr2");
//     var tip2 = document.getElementById("tip2");

//     var mtr3 = document.getElementById("mtr3");
//     var tip3 = document.getElementById("tip3");



//     if (mtr && tip) {
//         var res = 100 - parseInt(mtr.value);
//         tip.innerText = mtr.value + "% Completed and remaining is " + res + "%";
//     }


//     if (mtr1 && tip1) {
//         var res1 = 100 - parseInt(mtr1.value);
//         tip1.innerText = mtr1.value + "% Completed and remaining is " + res1 + "%";
//     }
//     if (mtr2 && tip2) {
//         var res2 = 100 - parseInt(mtr2.value);
//         tip2.innerText = mtr2.value + "% Completed and remaining is " + res2 + "%";
//     }

//     if (mtr3 && tip3) {
//         var res3 = 100 - parseInt(mtr3.value);
//         tip3.innerText = mtr3.value + "% Completed and remaining is " + res3 + "%";
//     }


// };


window.onload = function () {

    for (var i = 0; i < 4; i++) {

        var mtr = document.getElementById(i == 0 ? "mtr" : "mtr" + i);
        var tip = document.getElementById(i == 0 ? "tip" : "tip" + i);

        if (mtr && tip) {
            var res = 100 - parseInt(mtr.value);
            tip.innerText = mtr.value + "% Completed and remaining is " + res + "%";
        }
    }

    // toggle button code....

    var toggle = document.getElementsByClassName("toggleDrives");
    var drives = document.getElementsByClassName("driveContent");

    for (let i = 0; i < toggle.length; i++) {

        toggle[i].onclick = function () {

            if (drives[i].style.display == "none") {
                drives[i].style.display = "flex";
                toggle[i].classList.replace("fa-chevron-down", "fa-chevron-up");
            }
            else {
                drives[i].style.display = "none";
                toggle[i].classList.replace("fa-chevron-up", "fa-chevron-down");
            }

        };
    }

};









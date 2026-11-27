// let box = document.getElementById("box");
// console.log(box)
// box.innerHTML = "<h1>lingesh</h1>";
// box.style.backgroundColor = "skyblue";
// box.style.width = "100%";
// // event listner
// function change()
// {
//     box.style.backgroundColor = "green";
// }
// function previous()
// {
//     box.style.backgroundColor = "skyblue";
// }
let body = document.getElementsByTagName("body")[0];
console.log(body)

function Toggle(){
    body.classList.toggle("dark");
}
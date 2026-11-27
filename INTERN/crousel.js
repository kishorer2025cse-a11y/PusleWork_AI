let ml = 0;
let parent = document.getElementById("parent");
//parent.style.marginLeft = "-100%";
setInterval(() => {
    parent.style.marginLeft = -ml + "%";
    parent.style.transition = "2s";
    ml = ml+100;
    setTimeout(() => {
        if(ml>400){
            parent.style.marginLeft = 0;
            ml =100;
            parent.style.transition = "0s";
        }
    }, 1500)
    
}, 2000)
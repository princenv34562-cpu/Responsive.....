var btn = document.getElementById("menu-btn")
var links = document.getElementById("nav-main")
btn.addEventListener("click" , function(){
    if(links.style.display =="flex"){
        links.style.display ="none"
    }

    else{
        links.style.display ="flex"
    }
})
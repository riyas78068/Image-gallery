var image=document.querySelectorAll("#img");
var div=document.getElementById("div");

image.forEach(images=>{
    images.addEventListener("click",function(){
         var overlay=document.createElement("div");
         
     overlay.setAttribute("class","b");
     div.append(overlay);
    var show =document.createElement("img");   
        div.appendChild(show)
         show.src=images.src;
         show.id="show"
         var btn=document.createElement("button");
         btn.setAttribute("class","button");
         btn.innerHTML="Back";
         div.appendChild(btn);
     btn.addEventListener( "click",function(){
    show.style.display="none"
    btn.style.display="none"
     overlay.style.display="none"});
    })
})







/* select menu button*/
var sidenavbar=document.querySelector(".side-navbar")
var menunavbar=document.querySelector(".menu-bar")

menunavbar.addEventListener("click", function(){
    sidenavbar.style.left= "0"
})
/* select close button*/

var sideclose=document.querySelector(".sideclose")
 sideclose.addEventListener("click", function(){
     sidenavbar.style.left="-40%"
 })

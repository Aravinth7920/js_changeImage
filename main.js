let img = document.getElementsByTagName("img")[0];
 let arr =["./photo/img1.jpg", "./photo/img2.jpg", "./photo/img3.jpg", "./photo/img4.jpg", "./photo/img5.jpg"];

 let btn = document.getElementById("btn");

 btn.addEventListener("click",function(){
    let random = Math.floor(Math.random()*arr.length)
    img.src = arr[random]; 
 })
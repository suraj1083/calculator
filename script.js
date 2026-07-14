let btn=document.querySelectorAll("button")
let display=document.querySelector(".display")
btn.forEach(btn1 => {
   btn1.addEventListener("click",myfunction)
   function myfunction() {
    if (display.innerHTML=="0") {
        display.innerHTML=btn1.innerText
        
    }
    else if (btn1.innerText=="=") {
        display.innerHTML=eval(display.innerHTML)
        
    }
    else if (btn1.innerText=="AC") {
        display.innerHTML="0"    
    }
    else if (btn1.innerText=="+/-") {
        display.innerHTML=Number(display.innerHTML)*-1
        
    }
     else {
        display.innerHTML+=btn1.innerHTML
    }
    
   } 
});
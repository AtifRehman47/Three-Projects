let tasbehone = document.querySelector('.Subhanallah');
let tasbehtwo = document.querySelector('.Alhamdulillah');
let tasbehthree = document.querySelector('.Allah-hu-Akhbar');
let countwird = document.querySelector('.count');

let counter = 0


let btn1 = document.getElementById('btnone');
btn1.addEventListener('click',()=>{
                  counter++            
             tasbehone.style.color = 'green' 
             countwird.innerHTML = counter 
             if (counter === 33) {
                  tasbehone.style.color = 'black' 
                  counter = 0
                  countwird.innerHTML = counter        
             }           
})
let btn2 = document.getElementById('btntwo');
btn2.addEventListener('click',()=>{
                  counter++            
             tasbehtwo.style.color = 'green' 
             countwird.innerHTML = counter 
             if (counter === 33) {
                  tasbehtwo.style.color = 'black' 
                  counter = 0
                  countwird.innerHTML = counter        
             }           
})
let btn3 = document.getElementById('btnthree');
btn3.addEventListener('click',()=>{
                  counter++            
             tasbehthree.style.color = 'green' 
             countwird.innerHTML = counter 
             if (counter === 34) {
                  tasbehthree.style.color = 'black' 
                  counter = 0
                  countwird.innerHTML = counter        
             }           
})
let number = document.querySelector('.number');
let btn = document.querySelector('.show');
let ul = document.querySelector('.ul');
btn.addEventListener('click',()=>{
           
       let li = document.createElement('li');
       let num = Number(number.value)                       
          if (num % 2 === 0) {
                li.innerText = 'EvenNumber'  
                         
          } else {
                li.innerText = 'OddNumber'           
          }       
          
          ul.append(li)
          
          
})
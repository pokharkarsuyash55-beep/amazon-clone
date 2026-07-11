let button=document.querySelector('#my-button');

button.addEventListener('click',()=>{
    console.log('i am clicked');
});
button.addEventListener('click',()=>{
    console.log(new Date);
});

button.removeEventListener('click',()=>{
    console.log('i am clicked');
});
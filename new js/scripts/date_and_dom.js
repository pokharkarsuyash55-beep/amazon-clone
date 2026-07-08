let myDate=new Date;
console.log(myDate.getTime());
console.log(myDate.getFullYear());
console.log(myDate.getDay());
console.log(myDate.getMinutes());
console.log(myDate.getHours());

 let button=document.createElement('Button');
 button.innerText='Click Me';
 document.querySelector('.my-div').appendChild(button);
 document.querySelector('.my-div').removeChild(button);
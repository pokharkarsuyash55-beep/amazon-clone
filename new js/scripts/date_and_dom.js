// let myDate=new Date;
// console.log(myDate.getTime());
// console.log(myDate.getFullYear());
// console.log(myDate.getDay());
// console.log(myDate.getMinutes());
// console.log(myDate.getHours());

//  let button=document.createElement('Button');
//  button.innerText='Click Me';
//  document.querySelector('.my-div').appendChild(button);
//  document.querySelector('.my-div').removeChild (button); 


function greeting(personName){
    let date=new Date;
    let hour=date.getHours();
    console.log(hour);
    let heading=document.querySelector('#greeting');
    if(hour>=5 && hour<12){
        heading.innerText=`good morning ${personName}`;
    }else if(hour>=12 && hour<18){
        heading.innerText=`good afternoon ${personName}`
    }else{
        heading.innerText=`good night ${personName}`
    }
}

greeting('suyash');
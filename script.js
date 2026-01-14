let day=document.querySelector("#day");
let month=document.querySelector("#month");

let year=document.querySelector("#year");

let date=document.querySelector("#date");

const weekDay= ['Sunday',"Monday","Tuesday",'Wednesday','Thursday',"Friday",'Saturday'];

const monthName=["January","February","March","April","May","June","July","August","September","October","November","December"];

const today= new Date();

console.log(today);
day.innerHTML=weekDay[today.getDay()];
date.innerHTML=today.getDate().toLocaleString().padStart(2,"0");
month.innerHTML=monthName[today.getMonth()];
year.innerHTML=today.getFullYear();



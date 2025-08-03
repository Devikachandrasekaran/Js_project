
let seconds=0;
let tens=0;
let min=0;
// let hr;
let start=document.getElementById('start');
let pause=document.getElementById('pause');
let reset=document.getElementById('reset');
// let hour=document.getElementById('hr').innerHTML;
let mint=document.getElementById('min');
let second=document.getElementById('sec');
let milli=document.getElementById('ms');
let Interval;

start.onclick=function(){
  clearInterval(Interval);
  Interval=setInterval(startTimer,10);
}

pause.onclick=function(){
  clearInterval(Interval);
}

reset.onclick=function(){
  clearInterval(Interval);
  tens='00';
  seconds='00';
  min='00';
  // hr='00';
  mint.innerHTML=min;
  second.innerHTML=seconds;
  milli.innerHTML=tens;

}


function startTimer(){
  tens++;
  if(tens<=9){
    milli.innerHTML="0"+tens;
  }
  
  if(tens>9){
    milli.innerHTML=tens;
  }
  
  if(tens>99){
    seconds++;
    second.innerHTML="0"+seconds;
    tens=0;
    milli.innerHTML="0"+0;
  }
  if(seconds>9){
    second.innerHTML=seconds;
  }

  if(seconds>59){
    min++;
    mint.innerHTML="0"+min;
    seconds=0;
    second.innerHTML="0"+0;
  }

}






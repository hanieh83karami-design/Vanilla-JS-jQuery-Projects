const timerId=$("#timerId");
const btnStart=$("#btnStart");
const btnStop=$("#btnStop");
const btnLap=$("#btnLap");
const btnReset=$("#btnReset");
const timerList=$("#timerList");
const btnClearList=$("#btnClearList");
var counter=0;
var h=0;
var m=0
var s=0;
var ms=0;
var temp;

let addZero=(x)=>{
    if(x<10){
        return "0"+x;
    }else{
        return x;
    }
}
let updateTimerFunc=()=>{
    ms++;
    if(ms==60){
        s++;
        ms=0;
    }
    if(s==60){
        m++;
        s=0;
    }
    if(m==60){
        h++;
        m=0;
    }
    timerId.html(`${addZero(h)}:${addZero(m)}:${addZero(s)}:${addZero(ms)}`);
}
$(function(){
    btnStart.click(function(){
        temp=setInterval(updateTimerFunc,50);
        btnStart.prop("disabled",true);
    })
    btnStop.click(function(){
        clearInterval(temp);
        btnStart.prop("disabled",false)
    })
    btnReset.click(function(){
        clearInterval(temp);
        btnStart.prop("disabled",false);
        h=0;
        m=0;
        s=0;
        ms=0;
        timerId.html(`${addZero(h)}:${addZero(m)}:${addZero(s)}:${addZero(ms)}`);
    })
    btnLap.click(function(){
        counter++;
        timerList.append(`<li class="list-group-item list-group-item-primary">${counter}- ${timerId.html()}</li>`)
    })
    btnClearList.click(function(){
        counter=0;
        timerList.empty();
    })
})


let number = 0
let cron
let startingNumber = document.querySelector('#starting-number')


function formatNumber(seconds){

 return new Date(seconds * 1000).toISOString().substring(11,19);

}
function start(){

    clearInterval(cron)
    cron = setInterval(() => {
        number++
        startingNumber.innerHTML = formatNumber(number)
    }, 1000);
   
}

function pause(){
    clearInterval(cron)
 }
 
function reset(){
    
    clearInterval(cron)
    number = 0
    startingNumber.innerHTML = "00:00:00"
   
}
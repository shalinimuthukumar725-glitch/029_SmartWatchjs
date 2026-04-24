
document.body.style.backgroundColor="violet"
document.body.style.textAlign="center"
document.body.style.padding="200px"
document.body.style.color="white"
document.body.style.fontSize="100px"

    setInterval(()=>{
    let now=new Date();
    let hour=now.getHours();
    let minute=now.getMinutes();
    let seconds=now.getSeconds()
    let am=""
     if (hour>12) {
           am="Pm"
    }else{
           am="Am"
    }

    let  time = (`${hour}:${minute}:${seconds}`+am);
        document.body.innerText=time;
    },1000)

let now=new Date()
// new Date("2026-03-04")
console.log(now.getDay());
console.log(`${now.getDate()}/${now.getMonth()}/${now.getFullYear()}`);



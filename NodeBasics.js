const fs=require("fs");
fs.readFile("Input.txt","utf-8",(err,data)=>{
    if(err){
        console.log(err);
    }else{
        console.log(data);
    }
});

for(let i=0; i<10; i++){
    console.log(i);
}
console.log("end of Program");
const fs=require("fs");

fs.readFile('file.txt','utf8',(err,data)=>{
    console.log("this is inside readFile function")
    console.log(err,data);
})

const a=fs.readFileSync('file.txt');
console.log(a.toString());
console.log("Finished reading file");

fs.writeFile('file2.txt', "This is data",()=>{
    console.log("written to the file");
});

fs.writeFileSync('file2.txt', "This is new data");



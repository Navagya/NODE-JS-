// const {console}=require('console');

const http=require('http');
const port=process.env.PORT || 3000;
const server=http.createServer((req,res)=>{
    console.log(req.url);
    res.statusCode=200;
    res.setHeader('Content-Type','text/html');
    res.end('<h1> This is codeWithNavi</h1> <p>Hey I am setting end</p>');
})

server.listen(port,()=>{
    console.log(`Server is listening on port ${port}`);
});
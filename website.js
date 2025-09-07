
const fs=require('fs');
const http=require('http');
const port=process.env.PORT || 5000;
const server=http.createServer((req,res)=>{
    console.log(req.url);

    
    res.setHeader('Content-Type','text/html');

    if(req.url=='/'){
        res.statusCode=200;
        res.end('<h1>This is codeWithNavi</h1> <p>Hey I am setting end</p>');
    }
    else if(req.url=='/about'){
        res.statusCode=200;
        res.end('<h1> About Code:-> This is codeWithNavi</h1> <p>Hey I am setting end</p>');
    }
    else if(req.url=='/hello'){
        res.statusCode=200;
        const data=fs.readFileSync('index.html');
        res.end(data.toString());
    }
    else{
        // res.navi();
        res.statusCode=404;
         res.end('<h1>Page Not found</h1> <p>Hey I am setting end</p>');
    }
});

server.listen(port,()=>{
    console.log(`Server is listening on port ${port}`);
});
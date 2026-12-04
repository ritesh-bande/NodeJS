const http=require('http');
const fs=require('fs');
const myserver=http.createServer((req,res)=>{
    const log=`${new Date().toISOString()} - ${req.method} ${req.url}\n`;
    fs.appendFile('log.txt', log, (err) => {
        if (err) throw err;
    });
    console.log("Request has been made from browser");
    console.log(req);
    res.end("Hello World");
});
myserver.listen(8000,"localhost",()=>{
    console.log("Server is running on port 8000");
});
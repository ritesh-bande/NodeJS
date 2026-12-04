const fs=require('fs');
// /sync path
fs.writeFileSync("./test.txt","Hello World");
fs.writeFile("./test.txt","Hello World",function(err){
    if(err) throw err;
    console.log("File Created");
});
const result=fs.readFileSync("./contacts.txt","utf-8");
console.log(result);
fs.appendFileSync("./test.txt",new Date().toString());
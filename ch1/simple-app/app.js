const http=require('http');
const server = http.createServer((req, res)=>{
    res.writeHead(200, {'content-type': 'text/plain'});
    res.end('Hello world!');
});

const PORT = process.env.PORT || 8080;
server.listen(PORT, ()=>{
    console.log(`Listing on port ${PORT}`)
});
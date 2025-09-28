const http = require('http')


const server = http.createServer((req, res) => {
    console.log('Server is created')

    if (req.url == '/home') {
        res.end("Welcome home")
    }
    else if (req.url == '/about') {
        res.end("Welcome to About Us")
    }
    else if (req.url == "/node") {
        res.end('Welcome to my Node Js project')
    }
    else {

        res.end("Page not found")
    }
})

let port = 3000
server.listen(port, () => {
    console.log('server is running')
})
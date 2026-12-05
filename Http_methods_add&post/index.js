const http = require('http');
const fs = require('fs');
const { URL } = require('url');

const myserver = http.createServer((req, res) => {
  // Ignore automatic browser requests for favicon
  if (req.url === '/favicon.ico') return res.end();

  // Parse the URL to separate the pathname from query parameters
  const myUrl = new URL(req.url, `http://${req.headers.host}`);
  const log = `${new Date().toISOString()} - ${req.method} ${myUrl.pathname}\n`;

  fs.appendFile('log.txt', log, (err) => {
    if (err) {
      console.error('Error writing to log:', err);
      res.statusCode = 500;
      return res.end('Internal Server Error');
    }

    // Route handling based on the URL pathname
    switch (myUrl.pathname) {
      case '/':
        res.end('Home Page');
        break;

      case '/about':
        const username = myUrl.searchParams.get('name') || 'Guest';
        res.end(`About Page - Hello, ${username}!`);
        break;

      case '/contact':
        res.end('Contact Us Page');
        break;

      case '/signup':
        // Method handling inside the /signup route
        switch (req.method) {
          case 'GET':
            res.end('Signup Page - Please fill out the registration form.');
            break;

          case 'POST':
            // In a real app, you would read incoming data chunks from 'req' here
            res.statusCode = 201; // 201 Created
            res.end('Signup Successful - Account created!');
            break;

          default:
            res.statusCode = 405; // 405 Method Not Allowed
            res.end(`${req.method} method is not allowed on /signup`);
        }
        break;

      default:
        res.statusCode = 404;
        res.end('404 Page Not Found');
    }
  });
});

myserver.listen(8000, 'localhost', () => {
  console.log('Server is running on http://localhost:8000');
});

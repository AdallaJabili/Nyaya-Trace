const http = require('http');

http.get('http://localhost:3000/', (res) => {
  let html = '';
  res.on('data', (c) => (html += c));
  res.on('end', () => {
    const matches = html.match(/href="\/report[^"]*"/g);
    console.log('Matches found:', matches);
  });
}).on('error', (e) => console.error(e));

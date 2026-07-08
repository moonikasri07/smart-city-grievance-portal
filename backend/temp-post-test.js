const url = 'http://localhost:5002/api/complaints';
const body = { name: 'Test User', type: 'Water', description: 'Pipe leak test' };

fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
})
  .then(async (res) => {
    console.log('status', res.status);
    const text = await res.text();
    console.log(text);
  })
  .catch((err) => {
    console.error(err);
  });

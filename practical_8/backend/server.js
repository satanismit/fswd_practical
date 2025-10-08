const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Routes
app.get('/', (req, res) => {
  res.render('index', { 
    result: null,
    num1: '',
    num2: '',
    operation: 'add'
  });
});

app.post('/calculate', (req, res) => {
  const { num1, num2, operation } = req.body;
  let result;
  
  const n1 = parseFloat(num1);
  const n2 = parseFloat(num2);
  
  switch(operation) {
    case 'add':
      result = n1 + n2;
      break;
    case 'subtract':
      result = n1 - n2;
      break;
    case 'multiply':
      result = n1 * n2;
      break;
    case 'divide':
      result = n2 !== 0 ? n1 / n2 : 'Cannot divide by zero';
      break;
    default:
      result = 'Invalid operation';
  }
  
  res.render('index', { 
    result: result,
    num1: num1,
    num2: num2,
    operation: operation
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

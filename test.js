import jwt from 'jsonwebtoken'
var token = jwt.sign({ foo: 'bar' }, 'shhhhh');
console.log(token)

jwt.verify("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmb28iOiJiYXIzMyIsImlhdCI6MTc2MDMzNzc3Nn0.Zdh7gu2iAf-1KAFgpmvi_NWu7L54cCl8TUiPYYcTJ5Q", 'shhhhh', function(err, decoded) {
    console.log(decoded) // bar
  });
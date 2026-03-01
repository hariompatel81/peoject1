const connectDB = require('./src/config/db');
const app = require('./app');

connectDB();

app.listen(process.env.PORT,()=>{
  console.log('server started at',process.env.PORT);
})



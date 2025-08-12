const express = require ('express')
const app = express()

const cors = require('cors');
app.use(cors());

const PORT = 3000;

const countryVisitsData = [
  { country: "USA", visits: 2025 },
  { country: "China", visits: 1882 },
  { country: "Japan", visits: 1809 },
  { country: "Germany", visits: 1322 },
  { country: "UK", visits: 1122 },
  { country: "France", visits: 1114 }
];

app.get('/',(req,res)=>{
  res.send("Hello World");
})

app.get('/api/visits', (req, res) => {
  res.json({
    data: countryVisitsData
  });
});


app.listen(PORT,()=>{
    console.log('sever is running')
})
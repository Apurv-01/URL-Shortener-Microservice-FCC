require('dotenv').config();
const express = require('express');
const cors = require('cors');
const dns = require('dns');
const app = express();
const bp = require('body-parser');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
// Basic Configuration
const port = process.env.PORT || 3000;

app.use(cors());

app.use('/public', express.static(`${process.cwd()}/public`));

app.get('/', function(req, res) {
  res.sendFile(process.cwd() + '/views/index.html');
});

// Your first API endpoint
app.get('/api/hello', function(req, res) {
  res.json({ greeting: 'hello API' });
});
let urls = [];
app.post('/api/shorturl',(req,res)=>{
  let url = req.body.url;
  
  if(!url){
    return res.json({error:'invalid url'});
  }
  if(!url.startsWith('https://')&&!url.startsWith('http://')){
    url = 'https://'+url;
  }
  let url_object ;
  try{
    url_object = new URL(url);}
    catch(err){
      return res.json({error:'invalid url'});
      
    } 
  dns.lookup(url_object.hostname ,(err,add)=>{
    if(err){   
       return res.json({error:'invalid url'});
    }
    urls.push(url);
    
    res.json({original_url:url,short_url:urls.length});

  })
})
app.get('/api/shorturl/:short_url',(req,res)=>{
  res.redirect(urls[Number(req.params.short_url)-1]);
})

app.listen(port, function() {
  console.log(`Listening on port ${port}`);
});

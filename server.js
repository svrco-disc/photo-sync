const express=require('express');
const multer=require('multer');
const path=require('path');
const fs=require('fs');
const app=express();
const uploadDir=path.join(__dirname,'uploads');
fs.mkdirSync(uploadDir,{recursive:true});
const storage=multer.diskStorage({
  destination:(req,file,cb)=>cb(null,uploadDir),
  filename:(req,file,cb)=>cb(null,Date.now()+'-'+Math.random().toString(36).slice(2)+path.extname(file.originalname))
});
const upload=multer({storage,limits:{fileSize:20*1024*1024}});
app.use(express.static(__dirname));
app.post('/upload',upload.array('photos',500),(req,res)=>{
  res.json({ok:true,count:req.files.length});
});
app.get('/admin',(req,res)=>{
  const files=fs.readdirSync(uploadDir);
  res.send('<h1>Primljene slike ('+files.length+')</h1>'+files.map(f=>'<img src="/uploads/'+f+'" style="width:120px;margin:4px">').join(''));
});
app.use('/uploads',express.static(uploadDir));
const PORT=process.env.PORT||3000;
app.listen(PORT,()=>console.log('Listening on '+PORT));

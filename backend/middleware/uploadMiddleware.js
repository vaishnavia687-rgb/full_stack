const multer=require('multer')

const storage=multer.memoryStorage({})
// const storage=multer.diskStorage({
//     destination:function(req,file,cb){
//         cb(null,'uploads/')     },
//     filename:function(req,file,cb){
//         cb(null,Date.now()+'-'+file.originalname)
//     }
// })
///initialise multer with storage
const upload=multer({
    storage:storage,
    limits:{
        fileSize:1024*1024*2}

})
module.exports=upload
import multer from "multer"

const storage = multer.diskStorage({
    destination:(req,file,cb) =>{
        cb(null,"./public")
    },
    filename:(req,res,cb) =>{
        cb(null,file.orignalname)
    }
})

const upload = multer(storage)
export default upload
import express from 'express';
import middleware from '../middleware/middleware.js';
import Note from '../models/Note.js';


const router = express.Router()


router.post('/add',middleware, async (req,res)=>{
    try{
        const {title, description}=req.body

        const newNote =new Note({
            title,description,userId:req.user.id
        })
        
        await newNote.save()
        return res.status(201).json({success:true,messeage: 'Note Created'});
    }catch(err){
        console.log(err)
        return res.status(500).json({success:false,messeage: 'Adding Note Error'});
    }
});

router.get('/', middleware, async(req,res)=>{
    try{
        const notes = await Note.find({userId:req.user.id})
        return res.status(200).json({success:true,notes})
    }catch(err){
        res.status(500).json({success:false,messeage:'can not retrive notes'})
    }
})

router.put('/:id', async(req,res)=>{
    try{
        const {id}=req.params
        const updateNote =await Note.findByIdAndUpdate(id,req.body)
        return res.status(200).json({success:true,updateNote})
    }catch(err){
        res.status(500).json({success:false,messeage:'can not update the note'})
    }
})

router.delete('/:id', async(req,res)=>{
    try{
        const {id}=req.params
        const deleteNote =await Note.findByIdAndDelete(id)
        return res.status(200).json({success:true,deleteNote})
    }catch(err){
        res.status(500).json({success:false,messeage:'can not delete the note'})
    }
})


export default router;
const asyncHandler = require('express-async-handler');
const Contact =  require('../models/contactModel');

//@des Get All Contacts
//@route GET /api/contacts
//@access private

const getContacts = asyncHandler(async (req,res) =>{
    const contact = await Contact.find({ user_id: req.user.id})
    res.status(200).json({
        msg : "Get all my contacts",
        contacts: contact
    });
});

//@des Create New Contact
//@route Post /api/contacts
//@access private

const createContacts = asyncHandler(async (req,res) =>{
    console.log("the request body is",req.body)

    const {name, email, phone} = req.body

    if(!name || !email || !phone){
        res.status(400)
        throw new Error("All Fields are mandatory");
        
    }

    const contact = await Contact.create({
        name, 
        email, 
        phone, 
        user_id: req.user.id,
    })
    res.status(201).json({
        msg : "Create contact",
        contact
    })
})

//@des Get Contact
//@route Get /api/contacts/:id
//@access private

const getContact = asyncHandler(async (req,res) =>{
    const contact = await Contact.findById(req.params.id)

    if(!contact){
        res.status(404);
        throw new Error("Contact Not Found");
    };

    res.status(200).json({
        contact:contact,
        msg : `Get contact for ${req.params.id}`
    })
})

//@des Update Contact
//@route PUT /api/contacts/:id
//@access private

const updateContact = asyncHandler(async (req,res) =>{
     const contact = await Contact.findById(req.params.id)

    if(!contact){
        res.status(404);
        throw new Error("Contact Not Found");
    };

    if(contact.user_id.toString() !== req.user.id){
        res.status(403);
        throw new Error("User don't have permission to update other user contacts")
    }

    const updatedContact = await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new : true}
    )

    res.status(200).json({
        msg : `Update contact for ${req.params.id}`,
        updatedContact:updatedContact
    })
})
//@des Delete Contact
//@route DELETE /api/contacts/:id
//@access private

const deleteContact = asyncHandler(async (req, res) => {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
        res.status(404);
        throw new Error("Contact Not Found");
    }

     if(contact.user_id.toString() !== req.user.id){
        res.status(403);
        throw new Error("User don't have permission to update other user contacts")
    }

    await contact.deleteOne({_id: req.params.id});

    res.status(200).json({
        msg: `Deleted contact ${req.params.id}`,
        deleted: contact
    });
});


module.exports = { getContacts, createContacts, getContact, updateContact, deleteContact }
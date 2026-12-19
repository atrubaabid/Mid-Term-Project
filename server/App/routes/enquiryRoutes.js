let express = require('express');
const { enquiryInsert, enquiryList, enquiryDelete , enquirySingleData , enquiryUpdate } = require('../controllers/enquiryControllers.js')
let enquiryRouter = express.Router();


enquiryRouter.post('/insert', enquiryInsert)
enquiryRouter.get('/view', enquiryList)
enquiryRouter.delete('/delete/:id', enquiryDelete)
enquiryRouter.get('/single/:id', enquirySingleData)
enquiryRouter.put('/update/:id', enquiryUpdate)

module.exports = enquiryRouter;


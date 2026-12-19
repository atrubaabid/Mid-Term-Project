const enquiryModel = require("../model/enquiry.modal");

let enquiryInsert = (req, res) => {
    let { name, email, phone, message } = req.body;
    let user = new enquiryModel({
        name,
        email,
        phone,
        message
    })

    user.save().then(() => {
        res.send({ status: 1, msg: "Enquiry saved successfully" })
    }).catch((err) => {
        res.send({ status: 0, msg: "Error while saving enquiry", error: err })
    })

}


let enquiryList = async (req, res) => {
    let enquiryData = await enquiryModel.find();
    res.send({ status: 1, msg: "Enquiry List", allUsers: enquiryData })
}



let enquiryDelete = async (req, res) => {
    let { id } = req.params;
    let deleteData = await enquiryModel.deleteOne({ _id: id })
    res.send({ status: 1, msg: "deleted", res: deleteData })
}


let enquirySingleData = async (req, res) => {
    let { id } = req.params;
    let enquiry = await enquiryModel.findOne({ _id: id });
    res.send({ status: 1, enquiry })
}


let enquiryUpdate = async (req, res) => {
    let { id } = req.params;
    let { name, email, phone, message } = req.body;
    let user = {
        name,
        email,
        phone,
        message
    }

    let updateData = await enquiryModel.updateOne({ _id: id }, user)

    res.send({ status: 1, msg: "Updated", res: updateData })


}



module.exports = { enquiryInsert, enquiryList, enquiryDelete, enquirySingleData, enquiryUpdate }
const {Datas} = require('../models/crmSchemas')

exports.getData = async (req,res)=>{
    try {
       const customersData = await Datas.find(req.query)
         res.status(200).json(customersData) 
    } catch (error) {
        console.error("Not finded any costumer");
        
    }
}
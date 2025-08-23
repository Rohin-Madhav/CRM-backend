const router =require('express').Router()
const crmRoutes = require('../controllers/crmControllers')
const authMiddleware = require('../middileware/authMiddileware')

router.get("/customers",authMiddleware,crmRoutes.getData)
router.post("/cases",crmRoutes.addData)
router.patch("/cases/:id",authMiddleware,crmRoutes.updateData)
router.delete("/delcases/:id",authMiddleware,crmRoutes.deleteData)
router.post("/register", crmRoutes.registerCustomer);
router.post("/login", crmRoutes.loginCustomer);

module.exports = router
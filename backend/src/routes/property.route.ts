import { Router } from 'express';
import { propertyController } from '../controllers/property.controller.js';
import { verifyUser } from '../middlewares/auth.middleware.js'

const router = Router();


router.post('/', verifyUser, propertyController.createProperty);
router.get('/', verifyUser, propertyController.getPropertiesByLandLord)

export default router;
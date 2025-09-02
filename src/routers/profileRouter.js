import express from 'express'
import { createProfileController } from '../controllers/profile/createProfileController.js'
import { listProfiles } from '../controllers/profile/listProfileController.js'
import { getProfileById } from '../controllers/profile/getbyidProfileController.js'
import { editProfile } from '../controllers/profile/editProfileController.js'
import { deleteProfile } from '../controllers/profile/deleteProfileController.js'

const router = express.Router()

router.post('/', createProfileController)
router.get('/', listProfiles)
router.get('/:id', getProfileById)
router.put('/:id', editProfile)
router.delete('/:id', deleteProfile)

export default router

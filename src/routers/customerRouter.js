import express from 'express'
import { createCustomer } from '../controllers/customer/createCustomerController.js'
import { listCustomers } from '../controllers/customer/listCustomerController.js'
import { getCustomerById } from '../controllers/customer/getbyidCustomerController.js'
import { editCustomer } from '../controllers/customer/editCustomerController.js'
import { deleteCustomer } from '../controllers/customer/deleteCustomerController.js'

const router = express.Router()

router.post('/', createCustomer)
router.get('/', listCustomers)
router.get('/:id', getCustomerById)
router.put('/:id', editCustomer)
router.delete('/:id', deleteCustomer)

export default router

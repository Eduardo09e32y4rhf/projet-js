import express from 'express'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()
const app = express()

app.use(express.json())

app.post('/usuarios', async (req, res) => {
    try {
        const user = await prisma.user.create({
            data: {
                email: req.body.email,
                name: req.body.name,
                age: req.body.age
            }
        })
        res.status(201).json(user)
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Error creating user' })
    }
})

app.get('/usuarios', async (req, res) => {
    try {
        const users = await prisma.user.findMany()
        res.status(200).json(users)
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Error fetching users' })
    }
})

app.listen(3000, () => {
    console.log('Server is running on port 3000')
})

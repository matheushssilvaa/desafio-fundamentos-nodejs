import { randomUUID } from 'node:crypto'
import Database from './database.js'
import { buildRoutPath } from './utils/build-route-path.js'

const database = new Database()

export const routes = [
    {
        method: "GET",
        path: buildRoutPath('/tasks'),
        handler: (req, res) => {
            const tasks = database.select('tasks');

            return res.end(JSON.stringify(tasks))
        }
    },
    {
        method: "POST",
        path: buildRoutPath('/tasks'),
        handler: (req, res) => {

            const { title, description} = req.body
            
            const task = {
                id: randomUUID(),
                title,
                description,
                completed_at: null,
                created_at: new Date(),
                updated_at: new Date()
            }

            database.insert('tasks', task);

            res.writeHead(201).end(JSON.stringify({ message: "task criada", task }))
        }
    },
    {
        method: "PUT",
        path: buildRoutPath('/tasks/:id'),
        handler: (req, res) => {

            const  id  = req.params.id
            const { title, description, updated_at } = req.body
            
            database.update('tasks', id, {
                title,
                description,
                completed_at: null,
                created_at: new Date(),
                updated_at
            })

            res.writeHead(200).end(JSON.stringify( { message: "task atualizada", id } ))
        }
    },
    {
        method: "DELETE",
        path: buildRoutPath('/tasks/:id'),
        handler: (req, res) => {

            const  id  = req.params.id

            database.delete('tasks', id)

            res.writeHead(201).end(JSON.stringify({ message: "task deletada", id }))
        }
    },
    {
        method: "PATCH",
        path: buildRoutPath('/tasks/:id/complete'),
        handler: (req, res) => {
            
            const  id  = req.params.id

            const updated_date = new Date();

            const task = database.select('tasks', id)

            if(!task) {
                res.writeHead(404).end(JSON.stringify({ message: "task não encontrada" }))
                return
            }

            database.update('tasks', id, {
                completed_at: updated_date,
                updated_at: updated_date
            })

            res.writeHead(201).end(JSON.stringify({ message: "task atualizada", id }))
        }
    }

]
import fs from 'fs'
import path from 'path'
import { Application } from '../services/applicationsService'

const PATH = path.join(__dirname, "applications.json")

export const saveAll = (applications: Application[]) => {
    // write in file
    const data = JSON.stringify(applications)
    fs.writeFileSync(PATH, data)

}

export const getAll = () => {
    // read from file
    const data = fs.readFileSync(PATH)
    return JSON.parse(data.toString('utf-8'))
}
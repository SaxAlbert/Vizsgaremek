import type { Request, Response } from "express"
import argon2 from "argon2"
import jwt from "jsonwebtoken"
import config from "../../app/config.ts"
import type { IUser } from "./user.ts"
import { pool } from "./../../data/data.ts"
import type { ResultSetHeader, RowDataPacket } from "mysql2"


const createUser=async (user:Omit<IUser,'id'>):Promise<number>=>{
    const [result]=await pool.execute<ResultSetHeader>("INSERT INTO chess_user (name,elo,highestElo,email,passwordHash,playedGames) VALUES (?,?,?,?,?,?)",[user.name,user.elo,user.highestElo, user.email, user.passwordHash, user.playedGames])

    return result.insertId
}

export const register = async (req: Request, res: Response) => {
    const { name, email, password, elo } = req.body

    if (!name || !email || !password || password.length < 8) {
        return res.status(400).json({ message: "Hiányos adatok" })
    }

    try {
        const passwordHash = await argon2.hash(password)

        const newUser: Omit<IUser, "id"> = {
            name,
            email,
            passwordHash,
            elo: elo || 1000,
            highestElo: elo ||1000,
            playedGames: 0,
        }

        const id = await createUser(newUser)

        return res.status(201).json({ id, name, email })
    } 
    catch (error: any) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({ message: "Ez az email már foglalt" })
        }
        console.error(error)
        return res.status(500).json({ message: "Szerverhiba" })
    }
}
export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body

    // 1) Validate the input
    if (!email || !password || typeof password !== "string") {
        return res.status(400).json({ message: "Hiányos adatok" })
    }

    try {
        // 2) Find the user by email
        const [rows] = await pool.execute<RowDataPacket[]>(
            "SELECT userId, name, email, elo, passwordHash FROM chess_user WHERE email = ?",
            [email]
        )
        const user = rows[0]

        // 3) No such email
        if (!user) {
            return res.status(401).json({ message: "Hibás email vagy jelszó" })
        }

        // 4) Check the password (hash first, plain password second)
        const passwordOk = await argon2.verify(user.passwordHash, password)
        if (!passwordOk) {
            return res.status(401).json({ message: "Hibás email vagy jelszó" })
        }

        // 5) Create the token
        const token = jwt.sign({ id: user.userId }, config.secret, { expiresIn: "1h" })

        // 6) Respond (no passwordHash!)
        return res.status(200).json({
            token,
            user: { id: user.userId, name: user.name, email: user.email, elo: user.elo },
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Szerverhiba" })
    }
}

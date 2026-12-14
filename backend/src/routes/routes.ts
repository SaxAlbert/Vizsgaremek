import { Router } from "express"
import { login, register } from "../controllers/user/auth.ts"

const router: Router = Router()

router.post("/register", register)
router.post("/login", login)

export default router
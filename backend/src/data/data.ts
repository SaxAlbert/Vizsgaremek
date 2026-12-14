import mysql from "mysql2/promise";
import  config  from "../app/config.ts";

export const pool = mysql.createPool(config.db);
"use server"
import fs from "fs/promises"
export const submitAction = async (e)=>{
    "use server"
    console.log(e.get("name"),e.get("email"))
    let a = await fs.writeFile("shekhar.txt", "Hey i am good coder")
    console.log(a)
  }
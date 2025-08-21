// import Image from "next/image";
import fs from "fs/promises"  //in client side we cannot use promises
import { submitAction } from "@/action/form";
export default function Home() {

  const submitAction =async (e)=>{
    "use server"
    // console.log(e)
    fs.writeFile("Shekhar.txt","my name is Himanshu Shekhar , i have to earn 1 lakh rupees till month september");
    console.log(e);

  
  }
  return (
    <div>
      <form action={submitAction}>
        <br />
        <div>
          <label htmlFor="name">Name: </label>
          <input type="text" name="name" id="name" />
        </div>
        <br />
        <div>
          <label htmlFor="email">Email: </label>
          <input type="email" name="email" id="email" />
        </div>
        <br />
        <button className="bg-slate-200 text-black border-2 rounded-md px-2 flex content-center hover:bg-slate-300" type="submit">Submit</button>
      </form>
    </div>
  );
}

//let's suppose we have a form and we want to send data in my server
//ut sometimes before we have to do this using api eg, client side compnent banaao ek function bnao and put responsiblities
//to that server and our work is done

//first php has all files in one file post request and html ,
//javascript and php are in one file so here is modern js
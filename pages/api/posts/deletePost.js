import prisma from "../../../prisma/client"
import { unstable_getServerSession } from "next-auth/next"
import { authOptions } from "../auth/[...nextauth]"

//* -------------------------------------------------------------------------- */
//*                                   handler                                  */
//* -------------------------------------------------------------------------- */
export default async function handler(req, res) {

  /* -------------------------------------------------------------------------- */
  /*                                   Session                                  */
  /* -------------------------------------------------------------------------- */
  const session = await unstable_getServerSession(req, res, authOptions)
  
  if (!session) {
    return res.status(401).json({ message: "Please signin to create a post." })
  }
  

  if (req.method === "DELETE") {
    
    const postId = req.body

    try {

      /* -------------------------------------------------------------------------- */
      /*                                   Delete                                   */
      /* -------------------------------------------------------------------------- */
      const result = await prisma.post.delete({
        where: {
          id: postId,
        },
      })

      /* -------------------------------------------------------------------------- */
      /*                                  Response                                  */
      /* -------------------------------------------------------------------------- */
      res.status(200).json(result)

    } catch (err) {
      res.status(403).json({ err: "Error has occured while deleting a post" })
    }
  }
}

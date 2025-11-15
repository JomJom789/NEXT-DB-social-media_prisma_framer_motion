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
    return res.status(401).json({ message: "Please signin to post a comment." })
  }
  
  /* -------------------------------------------------------------------------- */
  /*                                  Get User                                  */
  /* -------------------------------------------------------------------------- */
  const prismaUser = await prisma.user.findUnique({
    where: { email: session.user.email },
  })

  if (req.method === "POST") {

    const { title, postId } = req.body.data
    console.log(title, postId)
    
    if (!title.length) {
      return res.status(401).json({ message: "Please enter some text" })
    }

    try {

      /* -------------------------------------------------------------------------- */
      /*                               Insert Comment                               */
      /* -------------------------------------------------------------------------- */
      const result = await prisma.comment.create({
        data: {
          title,
          userId: prismaUser.id,
          postId,
        },
      })

      /* -------------------------------------------------------------------------- */
      /*                                  Response                                  */
      /* -------------------------------------------------------------------------- */
      res.status(200).json(result)

    } catch (err) {
      res.status(403).json({ err: "Error has occured while making a post" })
    }
  }
}

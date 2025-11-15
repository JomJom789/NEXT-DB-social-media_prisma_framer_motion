import prisma from "../../../prisma/client"

//* -------------------------------------------------------------------------- */
//*                                   handler                                  */
//* -------------------------------------------------------------------------- */
export default async function handler(req, res) {
  if (req.method === "GET") {
    try {

      /* -------------------------------------------------------------------------- */
      /*                                    Find                                    */
      /* -------------------------------------------------------------------------- */
      const data = await prisma.post.findMany({
        include: {
          user: true,
          comments: true,
          hearts: true,
        },
        orderBy: {
          createdAt: "desc",
        },
      })

      /* -------------------------------------------------------------------------- */
      /*                                  Response                                  */
      /* -------------------------------------------------------------------------- */
      return res.status(200).json(data)

    } catch (err) {
      res.status(403).json({ err: "Error has occured while making a post" })
    }
  }
}

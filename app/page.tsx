
"use client"

import Post from "./Post"
import AddPost from "./AddPost"
import { useQuery } from "react-query"
import axios from "axios"
import { PostsType } from "./types/Posts"

//* -------------------------------------------------------------------------- */
//*                               Fetch All posts                              */
//* -------------------------------------------------------------------------- */
const allPosts = async () => {
  const response = await axios.get("/api/posts/getPosts")
  return response.data
}

//* -------------------------------------------------------------------------- */
//*                                    Home                                    */
//* -------------------------------------------------------------------------- */
export default function Home() {

  const { data, error, isLoading } = useQuery<PostsType[]>({
    queryFn: allPosts,
    queryKey: ["posts"],
  })

  if (error) return error
  if (isLoading) return "Loading....."

  /* -------------------------------------------------------------------------- */
  /*                                    View                                    */
  /* -------------------------------------------------------------------------- */
  return (
    <main 
      className={`
        flex 
        min-h-screen 
        flex-col 
        items-center 
        justify-between 
        p-24
      `}
    >
      
      {/* -------------------------------------------------------------------------- */}
      {/*                                  Add Post                                  */}
      {/* -------------------------------------------------------------------------- */}
      <AddPost />

      {/* -------------------------------------------------------------------------- */}
      {/*                                  Post List                                 */}
      {/* -------------------------------------------------------------------------- */}
      {data?.map((post) => (
        <Post
          key={post.id}
          id={post.id}
          name={post.user.name}
          avatar={post.user.image}
          postTitle={post.title}
          comments={post.comments}
        />
      ))}

    </main>
  );
}

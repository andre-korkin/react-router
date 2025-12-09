import Post from "./post";
import PostsList from "./postsList";


const Posts = ({match}) => {
    const posts = [
        {id: 1, label:'Post 1'},
        {id: 2, label:'Post 2'},
        {id: 3, label:'Post 3'}
    ]

    const postId = match.params.postId
    
    return <>
        {postId ? <Post posts={posts} id={postId} /> : <PostsList posts={posts} />}
    </>;
}
 
export default Posts;
import PostItem from './PostItem';

export default function PostList({posts, title}) {

    console.log('PostList component rendered at:   ', new Date().toISOString());

    return (
    <div>
        <h1 style={{textAlign: 'center'}}>
            {title}
        </h1>
        {posts.map(postItem => 
          <PostItem post={postItem} key={postItem.id}/>
        )}
    </div>
  );
}
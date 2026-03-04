import PostItem from './PostItem';

export default function PostList({posts, title, removePost}) {

    // console.log('PostList component rendered at:   ', new Date().toISOString());

    if (!posts.length) {
      return (
        <h1 style={{textAlign: 'center'}}>
          Посты не найдены
        </h1>
      )
    }  

    return (
    <div>
        <h1 style={{textAlign: 'center'}}>
            {title}
        </h1>
        {posts.map((post, index) => 
          <PostItem 
            removePost={removePost} 
            number={index+1} 
            post={post} 
            key={post.id}
          />
        )}
    </div>
  );
}
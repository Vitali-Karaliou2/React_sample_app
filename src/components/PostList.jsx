import PostItem from './PostItem';

export default function PostList({posts}) {

    console.log('PostList component rendered at:   ', new Date().toISOString());

    return (
    <div>
        <h1 style={{textAlign: 'center'}}>
            Список постов
        </h1>
        {posts.map(postItem => 
          <PostItem post={postItem} key={postItem.id}/>
        )}
    </div>
  );
}
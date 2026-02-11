import '../../styles/App.css';

export default function PostItem({post}) {    

    console.log('PostItem component rendered at:   ', new Date().toISOString());

    return (
        <div className="post">
          <div className="post__content">
            <strong>{post.id}. {post.title}</strong>
            <div>
              {post.body}
            </div>
          </div>
          <div className="post__btns">
            <button>Удалить</button>
          </div>
        </div>
    );
}
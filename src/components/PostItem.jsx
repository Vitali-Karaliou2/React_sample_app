import '../../styles/App.css';
import MyButton from './ui/button/MyButton';

export default function PostItem(props) {    

    // console.log('PostItem component rendered at:   ', new Date().toISOString());

    return (
        <div className="post">
          <div className="post__content">
            <strong>{props.number}. {props.post.title}</strong>
            <div>
              {props.post.body}
            </div>
          </div>
          <div className="post__btns">
            <MyButton onClick={()=>props.removePost(props.post)}>
              Удалить
            </MyButton>
          </div>
        </div>
    );
}
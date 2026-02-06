import '../../styles/App.css';

export default function PostItem(props) {    

    console.log(props); 
    console.log('PostItem component rendered at:   ', new Date().toISOString());

    return (
        <div className="post">
          <div className="post__content">
            <strong> 1. JavaScript</strong>
            <div>
              JavaScript - язык программирования 
            </div>
          </div>
          <div className="post__btns">
            <button>Удалить</button>
          </div>
        </div>
    );
}
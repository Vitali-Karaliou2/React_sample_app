import '../../styles/App.css';
import MyButton from './ui/button/MyButton';
import { useEffect, useState } from 'react';

export default function PostItem(props) {    

    // console.log('PostItem component rendered at:   ', new Date().toISOString());

    const ANIM_MS = 300;
    const [phase, setPhase] = useState('enter');

    useEffect(() => {
        const t = setTimeout(
            () => setPhase(prev => (prev === 'enter' ? 'stay' : prev)),
            ANIM_MS
        );
        return () => clearTimeout(t);
    }, []);

    const onDelete = () => {
        if (phase === 'exit') return;

        setPhase('exit');
        setTimeout(() => props.removePost(props.post), ANIM_MS);
    };

    return (
        <div className={`post ${phase === 'enter' ? 'post--enter' : ''} ${phase === 'exit' ? 'post--exit' : ''}`}>
          <div className="post__content">
            <strong>{props.number}. {props.post.title}</strong>
            <div>
              {props.post.body}
            </div>
          </div>
          <div className="post__btns">
            <MyButton onClick={onDelete}>
              Удалить
            </MyButton>
          </div>
        </div>
    );
}
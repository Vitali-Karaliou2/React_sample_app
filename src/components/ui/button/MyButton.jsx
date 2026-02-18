import classes from './MyButton.module.css'

export default function MyButton(props) {

    // Чтобы убедиться, что у props есть свойство children
    console.log(props); 
    
    return (
        <button className = {classes.myBtn}>
            {props.children}
        </button>
    );
}
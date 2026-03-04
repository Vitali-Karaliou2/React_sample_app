import MyInput from "./ui/input/MyInput";
import MySelect from "./UI/select/MySelect";

export default function PostFilter({filter, setFilter}) {    

    // console.log('PostFilter component rendered at:   ', new Date().toISOString());

    return (
          <div>
            <MyInput
                value={filter.query}           
                onChange={event => 
                    setFilter({...filter, query: event.target.value})}
                placeholder = "Поиск..." >
            </MyInput>
            <hr style={{margin: '15px 0'}}/>
            <MySelect
                value={filter.sort}
                onChange={selectedSort => 
                    setFilter({...filter, sort: selectedSort})}
                defaultValue = "Сортировка"
                options = {[
                  {value: 'title', name: 'По названию'},
                  {value: 'body', name: 'По описанию'},
                ]}
            />
          </div>
    );
}
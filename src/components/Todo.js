import { useState } from 'react';
import styled from 'styled-components';

const Todo = () => {
    const [todos, setTodos] = useState([]);
    const [task, setTask] = useState('');

    const addTodo = () => {
        if(task) {
            setTodos([...todos, { id: Date.now(), text: task }]);
            setTask('');
         }
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    };

    return (
        <Container>
            <h2>To-do List</h2>
            <Input
                type="text"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                placeholder = "Add a new task"
            />
            <Button onClick={addTodo}>Add Task</Button>
            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>
                        {todo.text} 
                        <DeleteButton onClick={() => deleteTodo(todo.id)}>Delete</DeleteButton>
                    </li>
                ))}
            </ul>
        </Container>
    );
};

const Container = styled.div`
padding: 2rem;
`;

const Input = styled.input`
padding: 0.5rem;
margin-right: 0.5rem;
border-radius: 8px;
`;

const Button = styled.button`
padding: 0.5rem 1rem;
background: #333;
color: #fff;
border: none;
cursor: pointer;
border-radius: 10px;
`;

const DeleteButton = styled.button`
padding: 0.2rem 0.5rem;
background: red;
color: #fff;
border: none;
cursor: pointer;
margin-left: 1rem;
border-radius: 13px;
`;

export default Todo;
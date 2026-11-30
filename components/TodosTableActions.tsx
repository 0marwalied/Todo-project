import CompleteTodoButton from "./CompleteTodoButton";
import EditTodoForm from "./EditTodoForm";
import DeleteTodoDialog from "./DeleteTodoDialog";
import { ITodo } from "@/types";

const TodosTableActions = ({ todo }: { todo: ITodo }) => {
  return (
    <>
      {!todo.completed && <CompleteTodoButton todo={todo} />}
      <EditTodoForm todo={todo} />
      <DeleteTodoDialog todo={todo} />
    </>
  );
};

export default TodosTableActions;

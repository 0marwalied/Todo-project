import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ITodo } from "@/types";
import TodoRow from "./TodoRow";

// Below `sm` the table is restyled with CSS into a stack of cards (see TodoRow).
const TodosTable = ({ todos }: { todos: ITodo[] }) => {
  return (
    <Table className="max-sm:block">
      <TableCaption>A list of your todos.</TableCaption>
      <TableHeader className="max-sm:hidden">
        <TableRow>
          <TableHead>Title</TableHead>
          <TableHead>Body</TableHead>
          <TableHead>Due</TableHead>
          <TableHead>Completed</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody className="max-sm:flex max-sm:flex-col max-sm:gap-3">
        {todos.map((todo) => (
          <TodoRow key={todo.id} todo={todo} />
        ))}
      </TableBody>
      <TableFooter className="max-sm:mt-3 max-sm:block max-sm:rounded-lg">
        <TableRow className="max-sm:flex max-sm:justify-between">
          <TableCell colSpan={4}>Total</TableCell>
          <TableCell className="text-right">{todos.length}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
};

export default TodosTable;

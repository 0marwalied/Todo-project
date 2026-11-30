interface ITodo {
  id: string;
  userId: string;
  title: string;
  body?: string | null;
  completed?: boolean;
  dueDate?: Date | null;
  createdAt: Date;
}

export type { ITodo };

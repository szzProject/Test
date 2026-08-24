export interface Task {
  id: string;
  title: string;
  done: boolean;
  createdAt: string;
}

export interface CreateTaskInput {
  title: string;
}

/**
 * In-memory task store. Kept intentionally simple so the app runs with no
 * external database while still exercising a real create/read/update/delete flow.
 */
export class TaskStore {
  private tasks: Map<string, Task> = new Map();
  private counter = 0;

  list(): Task[] {
    return [...this.tasks.values()].sort((a, b) =>
      a.createdAt < b.createdAt ? 1 : -1,
    );
  }

  create(input: CreateTaskInput): Task {
    const title = input.title?.trim();
    if (!title) {
      throw new ValidationError("title is required");
    }
    this.counter += 1;
    const task: Task = {
      id: `t_${this.counter}`,
      title,
      done: false,
      createdAt: new Date().toISOString(),
    };
    this.tasks.set(task.id, task);
    return task;
  }

  toggle(id: string): Task | undefined {
    const task = this.tasks.get(id);
    if (!task) return undefined;
    task.done = !task.done;
    return task;
  }

  remove(id: string): boolean {
    return this.tasks.delete(id);
  }

  seed(titles: string[]): void {
    for (const title of titles) {
      this.create({ title });
    }
  }
}

export class ValidationError extends Error {}

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { api } from "@/convex/_generated/api";
import { Doc } from "@/convex/_generated/dataModel";
import { motion } from "framer-motion";
import { Calendar, Clock, MoreVertical, Trash2 } from "lucide-react";
import { useMutation } from "convex/react";
import { toast } from "sonner";

interface TodoItemProps {
  todo: Doc<"todos">;
}

export function TodoItem({ todo }: TodoItemProps) {
  const toggleTodo = useMutation(api.todos.toggleTodo);
  const deleteTodo = useMutation(api.todos.deleteTodo);

  const handleToggle = async () => {
    try {
      await toggleTodo({ id: todo._id });
      toast.success(todo.completed ? "Todo marked as pending" : "Todo completed!");
    } catch (error) {
      toast.error("Failed to update todo");
    }
  };

  const handleDelete = async () => {
    try {
      await deleteTodo({ id: todo._id });
      toast.success("Todo deleted");
    } catch (error) {
      toast.error("Failed to delete todo");
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "text-destructive";
      case "medium": return "text-yellow-500";
      case "low": return "text-green-500";
      default: return "text-muted-foreground";
    }
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString();
  };

  const isOverdue = todo.dueDate && todo.dueDate < Date.now() && !todo.completed;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={`group p-4 border rounded-lg transition-all relative overflow-hidden
        ${todo.completed ? "bg-card/30 border-border/50" : "bg-card/80 border-border"}
        hover:border-primary/80`}
    >
      <div className={`absolute top-0 left-0 h-full bg-primary/40 transition-all duration-500 ${todo.completed ? 'w-full' : 'w-0'}`}></div>

      <div className="flex items-start gap-4 relative">
        <Checkbox
          checked={todo.completed}
          onCheckedChange={handleToggle}
          className="mt-1 border-border/50 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
        />
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className={`font-medium transition-colors ${todo.completed ? "line-through text-muted-foreground" : "text-foreground"}`}>
              {todo.title}
            </h3>
            
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity absolute top-0 right-0">
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${getPriorityColor(todo.priority)} bg-current/10`}>
                {todo.priority}
              </span>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-primary/20">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-popover border-border">
                  <DropdownMenuItem onClick={handleDelete} className="text-destructive focus:bg-destructive/20 focus:text-destructive">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
          
          {todo.description && (
            <p className={`text-sm mt-1 transition-colors ${todo.completed ? "line-through text-muted-foreground" : "text-muted-foreground"}`}>
              {todo.description}
            </p>
          )}
          
          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{formatDate(todo._creationTime)}</span>
            </div>
            
            {todo.dueDate && (
              <div className={`flex items-center gap-1 ${isOverdue ? "text-destructive" : ""}`}>
                <Calendar className="h-3 w-3" />
                <span>{formatDate(todo.dueDate)}</span>
                {isOverdue && <span className="text-destructive font-medium">(Overdue)</span>}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { StatusBadge } from "./StatusBadge";
import { EditTaskDialog } from "./EditTaskDialog";
import { DeleteTaskAlert } from "./DeleteTaskAlert";
import type { Task } from "@shared/schema";
import { format } from "date-fns";
import { Calendar } from "lucide-react";

export function TaskCard({ task }: { task: Task }) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 border-border/50 bg-white">
      <CardHeader className="flex flex-row items-start justify-between pb-3 space-y-0">
        <div className="space-y-1.5">
          <StatusBadge status={task.status} />
          <h3 className="font-bold text-lg leading-tight text-foreground group-hover:text-primary transition-colors">
            {task.title}
          </h3>
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <EditTaskDialog task={task} />
          <DeleteTaskAlert id={task.id} />
        </div>
      </CardHeader>
      
      <CardContent className="pb-3">
        <p className="text-muted-foreground text-sm line-clamp-3 min-h-[3rem]">
          {task.description || "No description provided."}
        </p>
      </CardContent>
      
      <CardFooter className="pt-3 border-t border-border/30 flex justify-between items-center text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5" />
          <span>Created {format(new Date(task.createdAt || new Date()), "MMM d, yyyy")}</span>
        </div>
        {/* You could add assignee avatar here if extended */}
      </CardFooter>
    </Card>
  );
}

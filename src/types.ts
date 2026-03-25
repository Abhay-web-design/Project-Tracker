export type Status = "todo" | "in-progress" | "in-review" | "done" ;
export type Priority = "low" | "medium" | "high" | "critical";
 
export type Task ={
    id: string;
    title: string;
    status: Status;
    priority: Priority;
    assigned: string;
    dueDate: string;
};
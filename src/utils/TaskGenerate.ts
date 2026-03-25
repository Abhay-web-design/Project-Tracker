
import type { Task, Status, Priority } from "../types";

const statuses = ["todo","in-progress","in-review","done"] as const;
const priorities = ["low","medium","high","critical"] as const;

const user = ["Nikhil","Abhay","Anshul","Shubham","Sujal","Ayush","Diwansh","Shekar","Rahul","Aditya","Abhishek"];

export function generateTasks(count = 500): Task[] {
    return Array.from({length: count},(_,i)=>{
        return{
            id:`task-${i}`,
            title:`Task-${i+1}`,
            status: statuses[Math.floor(Math.random()*statuses.length)] as Status,
            priority: priorities[Math.floor(Math.random()*priorities.length)] as Priority,
            assigned: user[Math.floor(Math.random()*user.length)],
            dueDate: new Date( Date.now() + Math.random()* 7* 24* 60* 60* 1000).toString(),
        };
    });
    
}


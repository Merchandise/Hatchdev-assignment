interface Task{
    id: number;
    title: string;
    priority: number;
}
enum priority{
    "Low",
    "Medium",
    "High"
}
class TaskManager{
    private tasks: Task[] = []

    public addtask(id: number, title: string, priority: number): void{
        const newTask: Task = {id, title, priority}
        this.tasks.push(newTask)
        // console.log(`Added "${title}" to my Tasks`)
    }
    public searchTasksById(TaskID: number): Task|null{
        this.tasks.sort((a,b)=>a.id - b.id)
        let left = 0
        let right = this.tasks.length - 1
        while (left<=right) {
            let mid = Math.floor((left + right)/2)
            let CurrentTask = this.tasks[mid]
            if(CurrentTask.id===TaskID){
                return CurrentTask
            }else if(CurrentTask.id<TaskID){
                left = mid + 1
            }else{
                right = mid - 1
            }
        }
        return null
    }
    public sortByPriority(){
        this.tasks.sort((a,b)=> a.priority - b.priority)
    }
    public printTasks(): void{
        console.log("Found the task!!!")
        this.tasks.forEach(task=>console.log(`ID: ${task.id}, Title: ${task.title}, Priority: ${task.priority}`))
    }
    
}

const manager = new TaskManager()

manager.addtask(1, "Watch world cup", priority.High)
manager.addtask(10, "Watch Netflix", priority.Low)
manager.addtask(467, "Read", priority.Medium)
manager.addtask(144, "Go for Hatchdev", priority.High)
manager.addtask(102, "Play Chess", priority.High)
manager.addtask(128, "Wash the dishes", priority.Medium)
manager.addtask(419, "Buy Coffee", priority.Low)
manager.addtask(69, "Attend Meeting", priority.High)
manager.addtask(67, "Watch Anime", priority.High)
manager.addtask(200, "Call friends", priority.Low)
manager.addtask(80, "Charge", priority.High)

manager.sortByPriority()
manager.printTasks()
console.log("Searching for ID 419")
const foundTask = manager.searchTasksById(419)
console.log("Found ID 419...", foundTask)



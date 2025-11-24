import { Component ,OnInit} from '@angular/core';
import { TaskServicesService } from '../task-services.service';

@Component({
  selector: 'app-tasklist',
  templateUrl: './tasklist.component.html',
  styleUrls: ['./tasklist.component.css'],
  providers:[TaskServicesService]
})
export class TasklistComponent {
   constructor(private  taskservice :TaskServicesService){}
    //  tasks : string[] = []
    //  completed:boolean[]=[]
    

    //  getTasksButton(): void{
    //      this.tasks=this.taskservice.getTasks();
    //      this.completed=this.taskservice.gettaskstatus();
         
         
    // }
  

}

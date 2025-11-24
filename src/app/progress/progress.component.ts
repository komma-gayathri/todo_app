import { Component } from '@angular/core';
import { TaskServicesService } from '../task-services.service';

@Component({
  selector: 'app-progress',
  templateUrl: './progress.component.html',
  styleUrls: ['./progress.component.css']
})
export class ProgressComponent {
  constructor(private taskservice: TaskServicesService){}
  tasks : string[] =[]
  
  c=this.taskservice.getTasks().length;

}

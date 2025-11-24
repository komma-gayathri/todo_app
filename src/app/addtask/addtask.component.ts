import { Component,OnInit ,NgModule} from '@angular/core';
import { Pipe } from '@angular/core';
import {TaskServicesService} from "../task-services.service"
import { FilterPipe} from '../filter.pipe';


@Component({
  selector: 'app-addtask',
  templateUrl: './addtask.component.html',
  styleUrls: ['./addtask.component.css'],


})
export class AddtaskComponent implements OnInit{
  constructor(private  taskservice:TaskServicesService){}
  tasks : string[] =[];
  task:string=""
  taskname:string=""
  completed:boolean[]=[]
  deleted:boolean[]=[];
  c:number=0;
  completed_count:number =0
  countclicked:boolean=false;
  countcompleteclick:boolean=false;
  mytime: Date = new Date()
  i:any=""

  ngOnInit(){
    alert("Welcome to my app!!!")
  }

  Onclick(task:string): void{
  
    if (task!=""){
    this.taskservice.addTask(task);
    this.completed=this.taskservice.gettaskstatus();
    this.tasks=this.taskservice.getTasks();
    this.deleted=this.taskservice.getdeletestatus();
    this.task=""
    this.c+=1
 

    alert("Task added successfully"
    )
  }
  else{
    alert("task name cannot be empty")

  }

    
    
  }
  count():number{
    this.countclicked=!this.countclicked
     return this.c

  }
  ondelete(taskname:string):void{
    this.taskservice.deleteTask(taskname)
    this.c-=1
    prompt("Are you sure to delete")
    
  }
  completedcount(): number{
    let count=0
    this.countcompleteclick=!this.countcompleteclick
    for(let i=0 ;i<this.completed.length;i++){
      if (this.completed[i]==true && this.deleted[i]==false ){
        count+=1
      }
    }
    return count;
    

  }
  


}

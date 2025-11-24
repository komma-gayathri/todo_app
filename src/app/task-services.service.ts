import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TaskServicesService {
  tasks:string[] =[]
  completed:boolean[]=[]
  deleted:boolean[]=[]


  constructor() { }
  addTask(task: string){
    this.tasks.push(task);
    this.completed.push(false);
    this.deleted.push(false);

    console.log("added")
  }
  getTasks(): string[]{
    console.log("displaying all tasks");
    return this.tasks;
  }
  gettaskstatus():boolean[]{
    console.log("sttaus is here")
    return this.completed;
  }
  getdeletestatus():boolean[]{
    return this.deleted;
  }

  deleteTask(taskname:string){
    const ind=this.tasks.indexOf(taskname);
    if(ind>-1){
      this.deleted[ind]=true;
      this.completed[ind]=true;
    
  
    }


  
    console.log("Task deleted");
  }
}

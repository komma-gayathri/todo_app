import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { Pipe ,PipeTransform} from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { TasklistComponent } from './tasklist/tasklist.component';
import { AddtaskComponent } from './addtask/addtask.component';
import {TaskServicesService} from "./task-services.service"
import { FormsModule } from '@angular/forms';
import { FilterPipe } from './filter.pipe';
import { ProgressComponent } from './progress/progress.component';
import { AlertModule } from 'ngx-bootstrap/alert';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ProgressbarModule } from 'ngx-bootstrap/progressbar';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    TasklistComponent,
    AddtaskComponent,
    ProgressComponent,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    FilterPipe,
    AlertModule,
    BrowserAnimationsModule,
    ProgressbarModule
  ],
  providers: [TaskServicesService],
  bootstrap: [AppComponent]
})
export class AppModule { }

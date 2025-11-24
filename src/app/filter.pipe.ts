import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filter',
  standalone:true
})
export class FilterPipe implements PipeTransform {
  ans:string=""

  transform(num:number): string {
    this.ans="Count is "+num
    
    return this.ans.toUpperCase();
  }

}

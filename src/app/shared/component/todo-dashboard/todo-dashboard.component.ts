import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../models/todo';
import { todos } from '../../const/todo';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {
todosArr:Array<Itodo>=[];

EditObj!:Itodo
  constructor(private _snackbar:SnackbarService) { }

  ngOnInit(): void {
    this.todosArr=todos;
  }


  onAdd(todo:Itodo){
    this.todosArr.push(todo);
    this._snackbar.openSnackbar('Todo Added Successfully');
  }

  Onremove(id:string){
    let getindex=this.todosArr.findIndex(todo=>todo.id===id);
    this.todosArr.splice(getindex,1);
    this._snackbar.openSnackbar('Todo Removed Successfully');
  }

  OnEdit(todo:Itodo){
    this.EditObj=todo;
  }

  onUpdate(todo:Itodo){
    let getindex=this.todosArr.findIndex(t=>t.id===todo.id);
    this.todosArr[getindex]=todo;
    this._snackbar.openSnackbar('Todo Updated Successfully');
  }

}

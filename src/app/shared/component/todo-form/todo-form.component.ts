import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from '../../models/todo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit,OnChanges {

  isInEditMode:boolean=false;
  @Input() EditObj!:Itodo;
@ViewChild('todoForm') todoForm!:NgForm


@Output() addTodo:EventEmitter<Itodo>=new EventEmitter();

@Output() UpdateTodo:EventEmitter<Itodo>=new EventEmitter();
  constructor() { }
 
  ngOnInit(): void {

  }

  

  OnAdd(){
    if(this.todoForm.valid){
      let newObj:Itodo={
          ...this.todoForm.value,
          id:Date.now().toString(),
      }
      this.addTodo.emit(newObj);
  }
  }
  
   ngOnChanges(changes: SimpleChanges): void {
    if( changes['EditObj'].currentValue){
      this.isInEditMode=true;
      this.todoForm.form.patchValue(changes['EditObj'].currentValue);
    }
  }

  onUpdate(){
    let Updated_obj:Itodo={
      ...this.todoForm.value,
      id:this.EditObj.id
    }
    this.UpdateTodo.emit(Updated_obj);
    this.isInEditMode=false;
    this.todoForm.reset();
  }

}

import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istudent } from '../../models/student';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit,OnChanges {
IsInEditMode:boolean=false;
  @ViewChild('studentForm')studentForm!:NgForm;

  @Output() EmitAdd:EventEmitter<Istudent>=new EventEmitter<Istudent>();

  @Output() EmitUpdate:EventEmitter<Istudent>=new EventEmitter<Istudent>();

  @Input() EditObj!:Istudent
  constructor() { }
  

  ngOnInit(): void {

  }

  addTodo(){
    let newObj:Istudent={
      ...this.studentForm.value,
      stdid:Date.now().toString()
    }
    this.EmitAdd.emit(newObj);
    this.studentForm.reset();

  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['EditObj'].currentValue){
      this.studentForm.form.patchValue(changes['EditObj'].currentValue);
      this.IsInEditMode=true;
    }
  }

  Onupdate(){
    let UpdatedObj:Istudent={
      ...this.studentForm.value,
      stdid:this.EditObj.stdid
    }
    this.IsInEditMode=false;
    this.studentForm.reset();
    this.EmitUpdate.emit(UpdatedObj);
  }
}

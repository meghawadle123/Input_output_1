import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iproduct } from '../../models/product';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit,OnChanges {
IsInEditMode:boolean=false;

@ViewChild('prodForm')prodForm!:NgForm;
@Output() emitAdd:EventEmitter<Iproduct>=new EventEmitter();
@Output() emitUpdate:EventEmitter<Iproduct>=new EventEmitter();

@Input() editObj!:Iproduct;
  constructor() { }
  

  ngOnInit(): void {

  }

  onAdd(){
    if(this.prodForm.valid){
     let NewObj:Iproduct={
       ...this.prodForm.value,
       productid:Date.now().toString()
    }
    console.log(this.prodForm.valid)
    this.emitAdd.emit(NewObj);
    this.prodForm.reset();
  }
  }


  ngOnChanges(changes: SimpleChanges): void {
    if(changes['editObj'].currentValue){
      this.prodForm.form.patchValue(this.editObj);
      this.IsInEditMode=true;
    }
  }


  Onupdate(){
    if(this.prodForm.valid){
    let updated_obj:Iproduct={
      ...this.prodForm.value,
      productid:this.editObj.productid
    }
    
  this.emitUpdate.emit(updated_obj);
  this.prodForm.reset();
  }
}
}


import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Iproduct } from '../../models/product';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {
@Input() getproductArr!:Array<Iproduct>;

@Output() EmitRemoveId:EventEmitter<string>=new EventEmitter();

@Output() EmitedieId:EventEmitter<Iproduct>=new EventEmitter()
  constructor(private _matdialog:MatDialog) { }

  ngOnInit(): void {

  }


  trackbyFun(index:number,product:Iproduct){
    return product.productid;
  }
  onRemove(id:string){
    let config=new MatDialogConfig();
    config.width='450px';
    config.disableClose=true;
    config.data='Are you want to remove it!!!'
    let confirm=this._matdialog.open(GetConfirmationComponent,config);
    confirm.afterClosed().subscribe({
      next:data=>{
        if(data){
         this.EmitRemoveId.emit(id)
        }
      }
    })

  }

  onEdit(product:Iproduct){
   this.EmitedieId.emit(product);
  }

}

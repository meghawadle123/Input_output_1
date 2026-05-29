import { Component, OnInit } from '@angular/core';
import { Iproduct } from '../../models/product';
import { productsData } from '../../const/product';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent implements OnInit {
productArr:Array<Iproduct>=[];

editObj!:Iproduct
  constructor(private _matsncakbar:SnackbarService) { }

  ngOnInit(): void {
    this.productArr=productsData
  }

  onAdd(product:Iproduct){
   this.productArr.push(product);
   this._matsncakbar.openSnackbar('The product is Added succesfully')
  }

  Onremove(id:string){
    let getindex=this.productArr.findIndex(t=>t.productid===id);
    this.productArr.splice(getindex,1);
    this._matsncakbar.openSnackbar(`The product is remoeved succesfully`);
  }

  onEdit(product:Iproduct){
    this.editObj=product
  }

  onUpdate(product:Iproduct){
    let getindex=this.productArr.findIndex(t=>t.productid===product.productid);
    this.productArr[getindex]=product;
    this._matsncakbar.openSnackbar('the product is updated succesfully');
  }
}

import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-confirmation',
  templateUrl: './get-confirmation.component.html',
  styleUrls: ['./get-confirmation.component.scss']
})
export class GetConfirmationComponent implements OnInit {

  getmsg!: string;

  constructor(
    private _matDialogRef: MatDialogRef<GetConfirmationComponent>,
    @Inject(MAT_DIALOG_DATA) public msg: string
  ) {

    this.getmsg = msg;
  }

  ngOnInit(): void {

  }

  onConfirm(value: boolean) {
    this._matDialogRef.close(value);
  }
}
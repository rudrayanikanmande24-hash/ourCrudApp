import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Istd } from './model/std';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-std',
  templateUrl: './std.component.html',
  styleUrls: ['./std.component.scss']
})
export class StdComponent implements OnInit {
 

  isEdit:boolean=false

  @ViewChild('fname') fnameRef ! :ElementRef
  @ViewChild('lname') lnameRef ! :ElementRef
  @ViewChild('email') emailRef ! :ElementRef
  @ViewChild('contact') contactRef ! :ElementRef
  constructor(
    private _snackbar : MatSnackBar
  ) { }

  ngOnInit(): void {
  }

  studentArr:Array<Istd>=[
    {
    fname:'Rudrayani',
    lname:'Kanmande',
    email:'Rudra@gmail.com',
    contact:8010017008,
    stdId:'123'
  }
]

  onAdd():void{
   let stdoj:Istd={
     fname:this.fnameRef.nativeElement.value,
     lname:this.lnameRef.nativeElement.value,
     email:this.emailRef.nativeElement.value,
     contact:this.contactRef.nativeElement.value,
     stdId:this.uuid()
   }
   console.log(stdoj);
   this.studentArr.unshift(stdoj)
   this.fnameRef.nativeElement.value=''
   this.lnameRef.nativeElement.value=''
   this.emailRef.nativeElement.value=''
   this.contactRef.nativeElement.value=''
   
    this._snackbar.open('Student Data Added Successfully', 'Close', {
  duration: 3000,
  horizontalPosition: 'center',
  verticalPosition: 'top'
});
  }

  onEdit(std:Istd):void{
    let EDIT_ID=std.stdId
    console.log(EDIT_ID);
    localStorage.setItem('EDIT_ID',EDIT_ID)
    this.fnameRef.nativeElement.value=std.fname,
    this.lnameRef.nativeElement.value=std.lname,
    this.emailRef.nativeElement.value=std.email,
    this.contactRef.nativeElement.value=std.contact
   
    this.isEdit = true; 
  }

  onUpdate():void{
    let UPDATE_ID=localStorage.getItem('EDIT_ID')
    console.log(UPDATE_ID);

    if(UPDATE_ID){
      let UPDATED_OBJ={
        fname:this.fnameRef.nativeElement.value,
        lname:this.lnameRef.nativeElement.value,
        email:this.emailRef.nativeElement.value,
        contact:this.contactRef.nativeElement.value,
        stdId:UPDATE_ID
      }
      console.log(UPDATED_OBJ);

      let i = this.studentArr.findIndex(r=>r.stdId === UPDATE_ID)
      this.studentArr[i]=UPDATED_OBJ

      this.fnameRef.nativeElement.value=''
      this.lnameRef.nativeElement.value=''
      this.emailRef.nativeElement.value=''
      this.contactRef.nativeElement.value=''

      this.isEdit=false

    }
    
  this._snackbar.open('Stdudent Data Updated Successfully', 'Close', {
  duration: 3000,
  horizontalPosition: 'center',
  verticalPosition: 'top'
});
  }

  onRemove(stdId:string):void{
    let getConfirm=confirm(`Are you sure ,You Want to remove Stduent data `)
    if(getConfirm){
      let REMOVE_ID=stdId
      console.log(REMOVE_ID);
      this.studentArr = this.studentArr.filter(std=>std.stdId !== REMOVE_ID)
      
    }

     this._snackbar.open('Student Data Remove Successfully', 'Close', {
  duration: 3000,
  horizontalPosition: 'center',
  verticalPosition: 'top'
});
  }

  onCancel():void{
    this.fnameRef.nativeElement.value=''
      this.lnameRef.nativeElement.value=''
      this.emailRef.nativeElement.value=''
      this.contactRef.nativeElement.value=''

      this.isEdit=false
  }

   uuid = () => {
    return (
        String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx')
    ).replace(/[xy]/g, (character) => {
        const random = (Math.random() * 16) | 0;
        const value = character === "x" ? random : (random & 0x3) | 0x8;
        return value.toString(16);
    
    });
  }
}

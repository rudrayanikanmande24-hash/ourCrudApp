import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Istd } from './model/std';

@Component({
  selector: 'app-std',
  templateUrl: './std.component.html',
  styleUrls: ['./std.component.scss']
})
export class StdComponent implements OnInit {
  @ViewChild('fname') fnameRef ! :ElementRef
  @ViewChild('lname') lnameRef ! :ElementRef
  @ViewChild('email') emailRef ! :ElementRef
  @ViewChild('contact') contactRef ! :ElementRef

  isEdit:boolean=false
  constructor() { }

  ngOnInit(): void {
  }

  studentArr:Array<Istd>=[{
    fname:'Rudrayani',
    lname:'Kanmande',
    email:'Rudra@gamil.com',
    contact:8084839484,
    stdId:'123'
  },{
    fname:'Jhon',
    lname:'Doe',
    email:'jhon@gamil.com',
    contact:8084839484,
    stdId:'124'
  }]

  
  onAdd(){
    if(this.studentArr.length > 0){
      let newStdObj={
        fname:this.fnameRef.nativeElement.value,
        lname:this.lnameRef.nativeElement.value,
        email:this.emailRef.nativeElement.value,
        contact:this.contactRef.nativeElement.value,
        stdId:this.uuid()
      }
      console.log(newStdObj);
      this.studentArr.unshift(newStdObj)
      this.fnameRef.nativeElement.value=''
      this.lnameRef.nativeElement.value=''
      this.emailRef.nativeElement.value=''
      this.contactRef.nativeElement.value=''
      
    }
  }

  onEdit(std:Istd){
    this.isEdit=true
    let EDIT_ID=std.stdId
    console.log(EDIT_ID);
    localStorage.setItem('EDIT_ID',EDIT_ID)

    this.fnameRef.nativeElement.value=std.fname,
    this.lnameRef.nativeElement.value=std.lname,
    this.emailRef.nativeElement.value=std.email,
    this.contactRef.nativeElement.value=std.contact
    
  }

  onUdate(){
    let Updated_id=localStorage.getItem('EDIT_ID')
    console.log(Updated_id);

    if(Updated_id){
      let UPDATED_OBJ={
        fname:this.fnameRef.nativeElement.value,
         lname:this.lnameRef.nativeElement.value,
        email:this.emailRef.nativeElement.value,
        contact:this.contactRef.nativeElement.value,
        stdId:Updated_id
      }
      console.log(UPDATED_OBJ);

      let i = this.studentArr.findIndex(r=>r.stdId === Updated_id)
      this.studentArr[i]=UPDATED_OBJ 
      
      this.fnameRef.nativeElement.value=''
      this.lnameRef.nativeElement.value=''
      this.emailRef.nativeElement.value=''
      this.contactRef.nativeElement.value=''

      this.isEdit=false
      
    }
    
  }

  onRemove(stdId:string){
    let getConfirm = confirm('Are You sure Remove std Info')
    if(getConfirm){
      let REMOVE_ID=stdId
    console.log(REMOVE_ID);

    this.studentArr=this.studentArr.filter(r=>r.stdId !== REMOVE_ID)
    }
    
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

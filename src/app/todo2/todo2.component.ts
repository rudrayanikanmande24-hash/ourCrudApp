import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Itodo2 } from './model/todo';

@Component({
  selector: 'app-todo2',
  templateUrl: './todo2.component.html',
  styleUrls: ['./todo2.component.scss']
})
export class Todo2Component implements OnInit {
  @ViewChild('todoItem') todoItemRef ! : ElementRef

  isEdit : boolean = false
  constructor() { }

  ngOnInit(): void {
  }

 todoArr:Array<Itodo2>=[{
 todoItem:'HTML',
 todoId:'123'
 },{
  todoItem:'CSS',
  todoId:'124'
 }
]

  onAdd(){
   if(this.todoArr.length > 0){
  let newTodoObj={
      todoItem:this.todoItemRef.nativeElement.value,
      todoId:this.uuid()
    }
    console.log(newTodoObj);
    this.todoItemRef.nativeElement.value=''
    this.todoArr.unshift(newTodoObj)
   }
   
   
    
  }

  onEdit(todo:Itodo2){
    this.isEdit=true
    let EDIT_ID=todo.todoId;
    localStorage.setItem('EDIT_ID',EDIT_ID)

    this.todoItemRef.nativeElement.value=todo.todoItem
  }

  onUpdate(){
    let Updated_id=localStorage.getItem('EDIT_ID')
    console.log(Updated_id);
    if(Updated_id){
      let UPATED_OBJ={
        todoItem:this.todoItemRef.nativeElement.value,
        todoId:Updated_id
      }
      console.log(UPATED_OBJ);

      let i = this.todoArr.findIndex(r=>r.todoId === Updated_id)
      this.todoArr[i]=UPATED_OBJ
      this.todoItemRef.nativeElement.value=''
      this.isEdit=false
    }
    
  }

  onRemove(todoId:string){
   let getConfirm=confirm('Are You Sure Remove the Todo')
   if(getConfirm){
    let REOVE_ID=todoId
   console.log(REOVE_ID);

   this.todoArr=this.todoArr.filter(r=>r.todoId !== REOVE_ID)
   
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

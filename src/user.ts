import { NoteBook } from "./noteBook";

export class User {

constructor(public name:string,private email:string, private password:string,public phone:string, public age:number,
  protected id:number, private noteBooks:NoteBook[])
{}
  
  
 public addNoteBook(notebook:NoteBook){
  this.noteBooks.push(notebook);
 }
  public displayInfo():void
  {
    console.log(this.name, this.age, this.email, this.phone)
  }
}
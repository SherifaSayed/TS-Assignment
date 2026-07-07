import {Note} from './note'
import { User } from './user';


export class NoteBook{

private notes:Note[]=[];
private nextId = 1;

 constructor(){};
public addNote(title:string , content:string , user:User) {
    this.notes.push(new Note(this.nextId++, title, content, user));
}

 public removeNote(id : number):void
 {
   const index = this.notes.findIndex(note=>note.getid()===id)
   if(index!==-1)
     this.notes.splice(index,1);
 }


 }
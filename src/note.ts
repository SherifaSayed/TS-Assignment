import { User } from "./user";
export class Note {
  constructor(private id :number, public title:string, public content:string ,private author: User
){ }
  
 public preview():string
   {

  return this.content.substring(0, 20);

   }
  getid():number{

    return this.id;
  }

}


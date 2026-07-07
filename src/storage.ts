class Storage <T>{

private item:T[]=[];
 
  addItem(i:T):void
  {
     this.item.push(i);
  }
 removeItem(inex:number):void
  {
    this.item.splice(inex,1);

  }
  getAll():T[]{
    return this.item
  }
  
}
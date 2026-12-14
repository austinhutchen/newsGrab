import {keys} from '../keys.ts';

export class query{


  limit:number = 100;
offset:number = 3;
language: String = 'fr';
k:keys = new keys();

  async getNewsData():JSON{
let x:number = 0;
const url:String = 'https://api.apilayer.net/mediastack/v1/news?access_key='+this.k.reqKey+'&limit='+this.limit.toString()+'&offset='+this.offset.toString()+'&languages='+this.language;

   const response:String = await fetch(url);
   const res:JSON = await response.json();
  while(x<this.limit){
  console.log(x);
  console.log(res.data[x]);
  x+=1;
  }
   return res;
  }




}


const q:query = new query();
const z:JSON = q.getNewsData();








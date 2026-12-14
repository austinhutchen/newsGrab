import {keys} from '../keys.ts';

export class query{
limit:number;
offset:number;
language:String;
k:keys;
news:JSON;
limit = 100;
offset=0;
language = 'fr';
k = new keys();

  async getNewsData(){
let x:number = 0;
const url:String = 'https://api.apilayer.net/mediastack/v1/news?access_key='+this.k.reqKey+'&limit='+this.limit.toString()+'&offset='+this.offset.toString()+'&languages='+this.language;
   this.news = await ((await fetch(url)).json());
  while(x<this.limit){
  console.log(x);
  console.log(this.news.data[x]);
  x+=1;
  }

  }




}


const q:query = new query();
q.getNewsData();








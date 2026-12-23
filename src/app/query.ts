import {keys} from '../keys.ts';
import Cache from "cache";

export class query{
limit:number;
offset:number;
language:String;
k:keys;
c:Cache;
i:Cache;
news:JSON;
limit = 100;
offset=0;
language = 'fr';
k = new keys();
c= new Cache(10 * 1000, "news.JSON");
i = new Cache(10 * 1000, "images.JSON");
  async getNewsData(){
let x:number = 0;
const url:String = 'https://api.apilayer.net/mediastack/v1/news?access_key='+this.k.reqKey+'&limit='+this.limit.toString()+'&offset='+this.offset.toString()+'&languages='+this.language;
   this.news = await ((await fetch(url)).json());
   while(x<this.limit){
  this.c.put(x.toString(), this.news.data[x]);
  this.i.put(x.toString(), (this.news.data[x].image));
     console.log(x);
     console.log(this.c.get(x.toString()));
  x+=1;
  }
  this.news.data = delete this.news.data;
  this.news=null;
  }

  async getImageData():Blob[]{
let x:Number =0;
let s: JSON;
const images:Blob[100] = [];
while(x<this.limit){
s = this.i.get(x.toString());
console.log('downloading:', s);
if(s == undefined){
console.log('cannot fetch undefined');
}
else{
  const res: Blob = await fetch(s);
images.push(res);
}

x+=1;
}
return images;
  }

constructor(){
console.log('init class');
}
}

const q:query = new query();
await q.getNewsData();
const images:Blob[q.limit] = await q.getImageData();
let counter:number = 0;
while(counter< 100){
console.log(images[counter]);
counter+=1;
}





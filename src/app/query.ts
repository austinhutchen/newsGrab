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
images:Blob[limit];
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
  this.i.put(x.toString(), this.news.data[x].image);
     console.log(x);
     console.log(this.c.get(x.toString()));
  x+=1;
  }
  this.news.data = delete this.news.data;
  this.news=null;
  }

 async fetchImages(size_t:Number){
let x:Number =0;
let s: JSON;
while(x<size_t){
s = this.i.get(x.toString());
console.log('downloading:', (s?.val));
if(s?.val == undefined){
console.log('cannot fetch undefined');
}
else{
this.images[x] = await fetch(s?.val);
console.log(this.images[x]);
}

x+=1;
}
}

}

const q:query = new query();
q.getNewsData();
q.fetchImages(100);






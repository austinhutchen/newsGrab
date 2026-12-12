





/*export class query{

display <List:String>

function fetchNewsJSON():JSON=>{


}


 component.append(this.render ( data[i].title,data[i].image,data[i].description,data[i].country,data[i].language))
function render( String title, String image, String description, String country, String lang)=>{



}

}


*/
let x:number =0;
const response:String = await fetch('https://api.apilayer.net/mediastack/v1/news?access_key=82ef9b8ab5516e1c8145b9a74ef67f3f&limit=50&offset=0&languages=fr');
const res:JSON = await response.json();
while(x<50){
console.log(x);
  console.log(res.data[x]);
  x+=1;
}




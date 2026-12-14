import { keys } from '../keys';
export class query {
    limit = 100;
    offset = 3;
    language = 'fr';
    async getNewsData() {
        let x = 0;
        const k = new keys();
        const url = 'https://api.apilayer.net/mediastack/v1/news?access_key=' + k.reqKey + '&limit=' + this.limit.toString() + '&offset=' + this.offset.toString() + '&languages=' + this.language;
        const response = await fetch(url);
        const res = await response.json();
        while (x < this.limit) {
            console.log(x);
            console.log(res.data[x]);
            x += 1;
        }
        return res;
    }
}
const q = new query();
const z = q.getNewsData();

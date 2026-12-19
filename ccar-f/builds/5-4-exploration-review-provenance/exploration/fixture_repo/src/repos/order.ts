// made-up teaching data
export interface Repository<T>{findById(id:string):T | undefined}
export class OrderRepository implements Repository<string>{cache=new Map<string,string>(); findById(id:string){return this.cache.get(id)}}

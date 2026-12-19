// made-up teaching data
import {OrderRepository} from '../repos/order'; export class OrderService {getOrderWithItems(id:string){return new OrderRepository().findById(id)}}

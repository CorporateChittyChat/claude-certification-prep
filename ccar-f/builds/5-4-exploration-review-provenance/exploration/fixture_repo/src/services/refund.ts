// made-up teaching data
import {OrderService} from './order'; import {PaymentGateway} from '../gateways/payment'; export class RefundProcessor {run(id:string){return new PaymentGateway().refund(new OrderService().getOrderWithItems(id))}}

// made-up teaching data
import {RefundProcessor} from '../services/refund'; export class RefundController {post(id:string){return new RefundProcessor().run(id)}}

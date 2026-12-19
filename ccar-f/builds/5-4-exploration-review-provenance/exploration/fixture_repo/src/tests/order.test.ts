// made-up teaching data
import {OrderRepository} from '../repos/order';console.assert(new OrderRepository().findById('missing')===undefined)

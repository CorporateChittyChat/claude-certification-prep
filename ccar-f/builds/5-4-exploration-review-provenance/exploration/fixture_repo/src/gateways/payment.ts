// made-up teaching data
export class PaymentGateway {refund(order?:string){if(!order) throw Error('Missing order');return {target:'Stripe API',order}}}

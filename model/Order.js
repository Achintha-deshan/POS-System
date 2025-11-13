export default class Order {
  constructor(orderId, orderDate, customerId, orderDetails = []) {
    this._orderId = orderId
    this._orderDate = orderDate
    this._customerId = customerId
    this._orderDetails = orderDetails
  }

  get orderId() { return this._orderId }
  set orderId(id) { this._orderId = id }

  get orderDate() { return this._orderDate }
  set orderDate(date) { this._orderDate = date }

  get customerId() { return this._customerId }
  set customerId(cid) { this._customerId = cid }

  get orderDetails() { return this._orderDetails }
  set orderDetails(details) { this._orderDetails = details }
}

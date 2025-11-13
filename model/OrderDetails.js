export default class OrderDetails {
  constructor(itemCode, itemName, qty, price, total) {
    this._itemCode = itemCode
    this._itemName = itemName
    this._qty = qty
    this._price = price
    this._total = total
  }

  get itemCode() { return this._itemCode }
  set itemCode(code) { this._itemCode = code }

  get itemName() { return this._itemName }
  set itemName(name) { this._itemName = name }

  get qty() { return this._qty }
  set qty(qty) { this._qty = qty }

  get price() { return this._price }
  set price(price) { this._price = price }

  get total() { return this._total }
  set total(total) { this._total = total }
}

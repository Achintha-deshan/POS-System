import { customers, items, orders } from "../db/DB.js";
import Order from "../model/Order.js";
import OrderDetails from "../model/OrderDetails.js";
import { loadItemTable } from "./ItemController.js";
import { loadOrdersTable } from "./orderDetailsController.js"; 

let cart = [];

// Load dropdowns
export function loadDropdowns() {
    $("#order-customer").empty().append(`<option value="">Select Customer</option>`);
    customers.forEach(c => {
        $("#order-customer").append(`<option value="${c.id}">${c.name}</option>`);
    });

    $("#order-item").empty().append(`<option value="">Select Item</option>`);
    items.forEach(i => {
        $("#order-item").append(`<option value="${i.code}">${i.name}</option>`);
    });
}

// Auto-fill item details
$("#order-item").on("change", function () {
    const code = $(this).val();
    const item = items.find(i => i.code === code);
    if (item) {
        $("#order-item-price").val(item.price);
        $("#order-item-qtyOnHand").val(item.qty);
    } else {
        $("#order-item-price").val("");
        $("#order-item-qtyOnHand").val("");
    }
});

// Add to cart
$("#btn-add-item").on("click", function () {
    const itemCode = $("#order-item").val();
    const itemName = $("#order-item option:selected").text();
    const price = parseFloat($("#order-item-price").val());
    const orderQty = parseInt($("#order-item-qty").val());
    const qtyOnHand = parseInt($("#order-item-qtyOnHand").val());

    if (!itemCode || isNaN(orderQty) || orderQty <= 0 || orderQty > qtyOnHand) {
        alert("Invalid item or quantity!");
        return;
    }

    const existing = cart.find(i => i._itemCode === itemCode);
    if (existing) {
        if (existing._qty + orderQty > qtyOnHand) {
            alert("Cannot add more than available stock!");
            return;
        }
        existing._qty += orderQty;
        existing._total = existing._qty * price;
    } else {
        cart.push(new OrderDetails(itemCode, itemName, orderQty, price, orderQty * price));
    }

    renderCart();
    updateTotal();
    clearItemInputs();
});

// Render cart
function renderCart() {
    const tbody = $("#cart-table-body");
    tbody.empty();
    cart.forEach((c, index) => {
        tbody.append(`
            <tr>
                <td>${c._itemCode}</td>
                <td>${c._itemName}</td>
                <td>${c._qty}</td>
                <td>${c._price.toFixed(2)}</td>
                <td>${c._total.toFixed(2)}</td>
                <td><button class="btn btn-danger btn-sm btn-remove" data-index="${index}">Remove</button></td>
            </tr>
        `);
    });
}

// Remove from cart
$(document).on("click", ".btn-remove", function () {
    const index = $(this).data("index");
    cart.splice(index, 1);
    renderCart();
    updateTotal();
});

// Update total
function updateTotal() {
    const total = cart.reduce((sum, item) => sum + item._total, 0);
    $("#order-total").text(total.toFixed(2));
}

// Clear inputs
function clearItemInputs() {
    $("#order-item").val("");
    $("#order-item-price").val("");
    $("#order-item-qty").val("");
    $("#order-item-qtyOnHand").val("");
}

// Generate next Order ID
function generateOrderId() {
    let nextId = "O001";
    if (orders.length > 0) {
        const lastId = orders[orders.length - 1]._orderId;
        const num = parseInt(lastId.substring(1)) + 1;
        nextId = "O" + num.toString().padStart(3, "0");
    }
    $("#order-id").val(nextId);
}

// Place Order
$("#btn-place-order").on("click", function () {
    if (cart.length === 0) {
        alert("Add items to cart first!");
        return;
    }

    const orderId = $("#order-id").val();
    const orderDate = $("#order-date").val();
    const customerId = $("#order-customer").val();

    if (!orderDate || !customerId) {
        alert("Select date and customer!");
        return;
    }

    // Stock check
    for (let orderItem of cart) {
        const item = items.find(i => i.code === orderItem._itemCode);
        if (!item) {
            alert(`Item ${orderItem._itemName} not found!`);
            return;
        }
        if (orderItem._qty > item.qty) {
            alert(`Not enough stock for ${item.name}! Available: ${item.qty}`);
            return;
        }
    }

    // Reduce stock
    cart.forEach(orderItem => {
        const item = items.find(i => i.code === orderItem._itemCode);
        item.qty -= orderItem._qty;
    });
    loadItemTable(); 

    // Save order
    const newOrder = new Order(orderId, orderDate, customerId, [...cart]);
    orders.push(newOrder);

    alert("✅ Order placed successfully!");
    loadOrdersTable(); 

    // Reset form
    resetOrderForm();
});

// Reset order form
function resetOrderForm() {
    $("#order-date").val("");
    $("#order-customer").val("");
    $("#order-total").text("0.00");
    cart = [];
    renderCart();
    clearItemInputs();
    loadDropdowns();
    generateOrderId();
}

// Initialize
$(document).ready(() => {
    loadDropdowns();
    generateOrderId();
});

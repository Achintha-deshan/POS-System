import { orders } from "../db/DB.js";

// --- Load orders to Order Details page ---
export function loadOrdersTable() {
    const tbody = $("#order-details-table-body");
    tbody.empty();

    if (orders.length === 0) {
        tbody.append(`<tr><td colspan="5" class="text-center text-danger">No orders found</td></tr>`);
        return;
    }

    orders.forEach(order => {
        let total = 0;
        let itemList = "";

        order._orderDetails.forEach(d => {
            total += d._total;
            itemList += `${d._itemName} (x${d._qty})<br>`;
        });

        tbody.append(`
            <tr>
                <td>${order._orderId}</td>
                <td>${order._orderDate}</td>
                <td>${order._customerId}</td>
                <td>${itemList}</td>
                <td>${total.toFixed(2)}</td>
            </tr>
        `);
    });
}

// --- Initial load ---
$(document).ready(() => {
    loadOrdersTable();
});

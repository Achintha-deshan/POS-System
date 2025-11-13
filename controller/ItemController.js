import { items } from "../db/DB.js";
import Item from "../model/Item.js";
import { loadDropdowns } from "./OrderController.js"; 

// --- Generate next Item Code ---
const generateItemCode = () => {
    let nextCode = "I001";
    if (items.length > 0) {
        const lastCode = items[items.length - 1].code;
        const num = parseInt(lastCode.substring(1)) + 1;
        nextCode = "I" + num.toString().padStart(3, "0");
    }
    return nextCode;
};

// --- Clear item form ---
const cleanItemForm = () => {
    $("#item-code").val(generateItemCode());
    $("#item-name").val("");
    $("#item-price").val("");
    $("#item-qty").val("");
    $("#edit-item-index").val("");
    $("#btn-item-save").text("Save");
};

// --- Load item table ---
export const loadItemTable = () => {
    const tbody = $("#item-table-body");
    tbody.empty();

    if (items.length === 0) {
        tbody.append(`<tr><td colspan="5" class="text-center text-danger"></td></tr>`);
        loadDropdowns(); 
        return;
    }

    items.forEach((item, index) => {
        tbody.append(`
            <tr>
                <td>${item.code}</td>
                <td>${item.name}</td>
                <td>${item.price.toFixed(2)}</td>
                <td>${item.qty}</td>
                <td>
                    <button class="btn btn-warning btn-item-edit" data-index="${index}">Edit</button>
                    <button class="btn btn-danger btn-item-delete" data-index="${index}">Delete</button>
                </td>
            </tr>
        `);
    });

    loadDropdowns(); 
};

// --- Delete item ---
$(document).on("click", ".btn-item-delete", function () {
    const index = $(this).data("index");
    if (confirm("Are you sure you want to delete this item?")) {
        items.splice(index, 1);
        loadItemTable();
    }
});

// --- Edit item ---
$(document).on("click", ".btn-item-edit", function () {
    const index = $(this).data("index");
    const item = items[index];

    $("#item-modal-title").text("Edit Item");
    $("#item-code").val(item.code);
    $("#item-name").val(item.name);
    $("#item-price").val(item.price);
    $("#item-qty").val(item.qty);
    $("#edit-item-index").val(index);
    $("#btn-item-save").text("Update");

    const modalEl = document.getElementById("item-form-modal");
    bootstrap.Modal.getOrCreateInstance(modalEl).show();
});

// --- Open modal to add new item ---
$("#btn-item-modal-open").click(() => {
    $("#item-modal-title").text("Add Item");
    cleanItemForm();

    const modalEl = document.getElementById("item-form-modal");
    bootstrap.Modal.getOrCreateInstance(modalEl).show();
});

// --- Save item (Add or Update) ---
$("#btn-item-save").click((e) => {
    e.preventDefault();

    const code = $("#item-code").val().trim();
    const name = $("#item-name").val().trim();
    const price = parseFloat($("#item-price").val());
    const qty = parseInt($("#item-qty").val());
    const editIndex = $("#edit-item-index").val();

    if (!code || !name || isNaN(price) || isNaN(qty)) {
        alert("All fields are required and must be valid!");
        return;
    }

    const item = new Item(code, name, price, qty);

    if (editIndex === "") {
        items.push(item);
    } else {
        items[editIndex] = item;
    }

    loadItemTable(); 

    const modalEl = document.getElementById("item-form-modal");
    bootstrap.Modal.getInstance(modalEl).hide();
    cleanItemForm();
});

// --- Initial load ---
cleanItemForm();
loadItemTable();

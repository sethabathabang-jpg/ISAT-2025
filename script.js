function validateInput() {
    var name = document.getElementById("name").value
    var email = document.getElementById("email").value
    var quantity = document.getElementById("quantity").value
    if (name === "" || email === "" || quantity === "") {
        alert("Please fill in all required fields")
        return false
    }
    if (quantity <= 0) {
        alert("Quantity must be more than zero")
        return false
    }
    return true
}

function getPrice(product) {
    var price = 0
    if (product === "WeldingMechine") {
        price = 1500
    } else if (product === "StickMachine") {
        price = 3500
    } else if (product === "GasMachine") {
        price = 920
    }
    return price
}

function calculateTotal(product, quantity) {
    var price = getPrice(product)
    var total = price * quantity
    return total
}

function createSlip(name, product, quantity, total) {
    var productName = ""
    if (product === "WeldingMechine") {
        productName = "WeldingMechine"
    } else if (product === "StickMachine") {
        productName = "StickMachine"
    } else if (product === "GasMachine") {
        productName = "GasMachine"
    }

    var slip = "<h3>Order Slip</h3>"
    slip += "<p><strong>Name:</strong> " + name + "</p>"
    slip += "<p><strong>Product:</strong> " + productName + "</p>"
    slip += "<p><strong>Quantity:</strong> " + quantity + "</p>"
    slip += "<p><strong>Total Price:</strong> R" + total.toFixed(2) + "</p>"

    document.getElementById("slip").innerHTML = slip
}

var form = document.getElementById("orderForm")
form.addEventListener("submit", function(e) {
    e.preventDefault()
    if (validateInput()) {
        var name = document.getElementById("name").value
        var product = document.getElementById("product").value
        var quantity = parseInt(document.getElementById("quantity").value)
        var total = calculateTotal(product, quantity)
        createSlip(name, product, quantity, total)
        alert("Order submitted successfully")
        form.reset()
    }
})

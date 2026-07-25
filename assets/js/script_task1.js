const price = Number(prompt("Item price:"));
const quantity = Number(prompt("Item quantity:"));
let deliveryType;
while (true) {
  deliveryType = Number(
    prompt(
      "Select the delivery type: \n1 - Pick Up (0 UAH) \n2 - Nova Poshta (100 UAH) \n3 - Courier (150 UAH)",
    ),
  );
  if (
    Number.isInteger(deliveryType) &&
    deliveryType >= 1 &&
    deliveryType <= 3
  ) {
    break;
  } else {
    alert("Validation error, please input valid delivery type");
    continue;
  }
}

let total = price * quantity;
const totalWithoutDiscount = total;
if (total >= 500 && total < 800) {
  total = total * (1 - 0.03);
  alert("3% discount was used");
} else if (total >= 800) {
  total = total * (1 - 0.05);
  alert("5% discount was used");
} else {
  alert("No discount was used");
}
const totalWithoutDelivery = total;
if (total < 1000) {
  if (deliveryType === 1) {
    total += 0;
  } else if (deliveryType === 2) {
    total += 100;
  } else if (deliveryType === 3) {
    total += 150
  }
}

alert(`Order info: \nprice without discount - ${totalWithoutDiscount.toFixed(2)} UAH \nprice with discount - ${totalWithoutDelivery.toFixed(2)} UAH 
\nprice with delivery - ${total.toFixed(2)} UAH`);
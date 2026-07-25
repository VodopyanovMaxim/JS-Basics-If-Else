let loop = true;
let drinkTitle = "";
let total = 0;
let selectedSize = "M";
let quantity = 0;

while (loop) {
  loop = false;
  const selectedDrink = Number(
    prompt("Виберіть напій з меню: \n1 - Чай \n2 - Кава \n3 - Сік \n4 - Вода"),
  );
  switch (selectedDrink) {
    case 1:
      total += 50;
      drinkTitle = "Чай";
      break;
    case 2:
      total += 70;
      drinkTitle = "Кава";
      break;
    case 3:
      total += 60;
      drinkTitle = "Сік";
      break;
    case 4:
      total += 30;
      drinkTitle = "Вода";
      break;
    default:
      alert(
        "Введено некоректне значення. Будь ласка, введіть правильний номер напою з меню.",
      );
      loop = true;
      break;
  }
}

loop = true;
while (loop) {
  loop = false;
  selectedSize = prompt("Виберіть розмір напою: S/M/L");
  switch (selectedSize) {
    case "S":
      total += 0;
      break;
    case "M":
      total += 15;
      break;
    case "L":
      total += 30;
      break;
    default:
      alert(
        "Введено некоректне значення. Будь ласка, введіть правильний розмір без пропусків.",
      );
      loop = true;
      break;
  }
}
const drinkPrice = total;

while (true) {
  quantity = Number(prompt("Введість кількість замовлених напоїв:"));
  if (quantity <= 0) {
    alert(
      "Введене значення не може бути менше або дорівнювати 0. Будь ласка введість коректне значення",
    );
    continue;
  } else {
    total = total * quantity;
    break;
  }
}

alert(`
    ===== Замовлення =====\n
    Напій: ${drinkTitle}\n
    Розмір: ${selectedSize}\n
    Кількість: ${quantity}\n
    Ціна за одиницю: ${drinkPrice}\n
    До сплати: ${total}
    `);

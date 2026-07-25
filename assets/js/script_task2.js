const hasPaid = true;
const isStudent = true;
const isMentor = false;

const completionPercent = 73;

const firstName = prompt("Введіть ім'я");
const lastName = prompt("Введіть прізвище");
const faculty = prompt("Введіть спеціальність");
const academicYear = Number(prompt("Введіть курс"));
const GPA = Number(prompt("Введіть середній бал"));

alert(`===== Профіль студента =====\n
ПІБ: ${firstName} ${lastName}\n
Спеціальність: ${faculty}\n
Курс: ${academicYear}\n
Середній бал ${GPA}
`);

console.log(`===== Типи введених значень =====\n
${firstName} - ${typeof firstName}\n
${lastName} - ${typeof lastName}\n
${faculty} - ${typeof faculty}\n
${academicYear} - ${typeof academicYear}\n
${GPA} - ${typeof GPA}
`);

if ((isStudent && hasPaid) || isMentor) {
  alert("Вітаємо, доступ до курсу надано");
  if (isMentor !== true) {
    if (completionPercent === 100) {
      alert(
        `${firstName}, ви можете отримати сертифікат за проходження курсу!`,
      );
    } else if (completionPercent > 0 && completionPercent < 100) {
      alert(
        `${firstName}, до отримання сертифікату залишилося лише ${100 - completionPercent}%. Так тримати!`,
      );
    } else {
      alert(
        `${firstName}, розпочніть навчання на платформі для того, щоб отримати сертифікат`,
      );
    }
  }
} else {
  alert("Вітаємо, у доступі до курсу відмовлено");
}

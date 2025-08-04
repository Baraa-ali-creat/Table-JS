let names = [
  { name: `Ahmed Samy`, email: `ahmed@gmail.com`, city: `Cairo`, salary: 5000 },
  {
    name: `Ibrahim Ismail`,
    email: `ibrahim@gmail.com`,
    city: `Giza`,
    salary: 6000,
  },
  {
    name: `Yasser Mahmoud`,
    email: `yasser@gmail.com`,
    city: `Minia`,
    salary: 7000,
  },
  {
    name: `Mohammed Elsayed`,
    email: `mohammed@gmail.com`,
    city: `Zagazig`,
    salary: 3000,
  },
  {
    name: `Kareem Hassan`,
    email: `Kareem@gmail.com`,
    city: `Sharqia`,
    salary: 3000,
  },
];

let nameInput = document.querySelector(`#nameInput`);
let salaryInput = document.querySelector(`#salaryInput`);
let tableBody = document.querySelector(`#tableBody`);
let showAddDivBtn = document.querySelector(`#addBtn`);
let addDiv = document.querySelector(`#add`);
// Add From Inputs
let addName = document.querySelector(`#addName`);
let addEmail = document.querySelector(`#addEmail`);
let addCity = document.querySelector(`#addCity`);
let addSalary = document.querySelector(`#addSalary`);
let addBtnDiv = document.querySelector(`#addBtnDiv`);

showAddDivBtn.addEventListener(`click`, function () {
  addDiv.style.display = `block`;
});

function showData(data) {
  tableBody.innerHTML = data
    .map(function (person) {
      return `
    <tr>
      <th>${person.name}</th>
      <th>${person.email}</th>
      <th>${person.city}</th>
      <th>${person.salary}</th>
    </tr>
    `;
    })
    .join(``);
}

function updateTable() {
  let nameValue = nameInput.value.toLowerCase().trim();
  let salaryValue = Number(salaryInput.value);
  let filtered = [...names];

  if (nameValue !== ``) {
    filtered = filtered.filter(function (person) {
      return person.name.toLowerCase().includes(nameValue);
    });
  }

  if (!isNaN(salaryValue)) {
    filtered = filtered.filter(function (person) {
      return person.salary >= salaryValue;
    });
  }
  showData(filtered);
}

nameInput.addEventListener(`input`, updateTable);
salaryInput.addEventListener(`input`, updateTable);

addBtnDiv.addEventListener(`click`, function () {
  let nameValueInp = addName.value.trim();
  let emailValueInp = addEmail.value.trim();
  let cityValueInp = addCity.value.trim();
  let salaryValueInp = Number(addSalary.value);

  if (
    nameValueInp !== "" &&
    emailValueInp !== "" &&
    cityValueInp !== "" &&
    !isNaN(salaryValueInp) &&
    salaryValueInp !== 0
  ) {
    names.push({
      name: nameValueInp,
      email: emailValueInp,
      city: cityValueInp,
      salary: salaryValueInp,
    });
    showData(names);

    addName.value = ``;
    addEmail.value = ``;
    addCity.value = ``;
    addSalary.value = ``;

    addDiv.style.display = `none`;
  } else {
    alert(`Write A Correct Informations`);
  }
});

showData(names);

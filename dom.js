const formContainer = document.getElementById('employee')
const form = document.createElement('form')

form.style.display = "flex"
form.style.flexDirection = 'column'
form.style.padding = "10px"
form.style.gap = "10px"

const box = document.createElement('fieldset');
box.style.padding = "20px";
box.style.border = "2px solid #000";

box.style.display = "flex";
box.style.flexDirection = "column";
box.style.gap = "10px";

const legend = document.createElement('legend');
legend.innerText = "Employee Details";
legend.style.fontWeight = "bold";
box.appendChild(legend);


const firstNameGroup = document.createElement('div');
firstNameGroup.style.display = "flex";
firstNameGroup.style.alignItems = "center";
firstNameGroup.style.gap = "10px";


const firstName = document.createElement("label")
firstName.innerText = "First Name:"
firstName.htmlFor = "firstName";
const firstNameInput = document.createElement('input')
firstNameInput.type = "text"
firstNameInput.name = "First Name"
firstNameInput.placeholder = "Abebe"
firstNameInput.id = "firstName";

firstNameGroup.appendChild(firstName);
firstNameGroup.appendChild(firstNameInput);
box.appendChild(firstNameGroup);

const lastNameGroup = document.createElement('div');
lastNameGroup.style.display = "flex";
lastNameGroup.style.alignItems = "center";
lastNameGroup.style.gap = "10px";

const lastName = document.createElement('label')
lastName.innerText = "Last Name:"
lastName.htmlFor = "lastName";

const lastNameInput = document.createElement('input')
lastNameInput.type = "text"
lastNameInput.name = "Last Name"
lastNameInput.placeholder = "Kebede"
lastNameInput.id = "lastName";

lastNameGroup.appendChild(lastName);
lastNameGroup.appendChild(lastNameInput);
box.appendChild(lastNameGroup);


const genderGroup = document.createElement('div');
genderGroup.style.display = "flex";
genderGroup.style.alignItems = "center";
genderGroup.style.gap = "10px";

const male = document.createElement("input")
male.type = "radio"
male.name = "gender"
male.value = "Male";
male.id = "male";
const maleLabel = document.createElement('label');
maleLabel.innerText = "Male";
maleLabel.htmlFor = "male";
const female = document.createElement("input")
female.type = "radio"
female.name = "gender"
female.value = "Female";
female.id = "female";
const femaleLabel = document.createElement('label');
femaleLabel.innerText = "Female";
femaleLabel.htmlFor = "female";

genderGroup.appendChild(male);
genderGroup.appendChild(maleLabel);
genderGroup.appendChild(female);
genderGroup.appendChild(femaleLabel);

box.appendChild(genderGroup);


const employeeIdGroup = document.createElement('div');
employeeIdGroup.style.display = "flex";
employeeIdGroup.style.alignItems = "center";
employeeIdGroup.style.gap = "10px";


const employeeId = document.createElement("label")
employeeId.innerText = "Employee Id: "
employeeId.htmlFor = "employeeId";

const employeeIdInput = document.createElement('input')
employeeIdInput.type = "text"
employeeIdInput.name = "employeeIdInput"
employeeIdInput.id = "employeeId";


employeeIdGroup.appendChild(employeeId);
employeeIdGroup.appendChild(employeeIdInput);
box.appendChild(employeeIdGroup);

const designatonGroup = document.createElement('div');
designatonGroup.style.display = "flex"
designatonGroup.style.alignItems = "center"
designatonGroup.style.gap = "10px";

const designation = document.createElement('label')
designation.innerText = "Designation :"
designation.htmlFor = "designation"

const designationInput = document.createElement("input")
designationInput.type = "text"
designationInput.name = "designation"
designationInput.id = "designation"

designatonGroup.appendChild(designation);
designatonGroup.appendChild(designationInput);
box.appendChild(designatonGroup);


const phoneGroup = document.createElement('div');
phoneGroup.style.display = "flex";
phoneGroup.style.alignItems = "center";
phoneGroup.style.gap = "10px";

const phoneNumber = document.createElement('label')
phoneNumber.innerText = "Phone Number:"
phoneNumber.htmlFor = "phoneNumber"

const phoneNumberInput = document.createElement("input")
phoneNumberInput.type = "tel"
phoneNumberInput.name = "phoneNumber"
phoneNumberInput.placeholder = "+251987654321"
phoneNumberInput.id = "phoneNumber"

phoneGroup.appendChild(phoneNumber);
phoneGroup.appendChild(phoneNumberInput);

box.appendChild(phoneGroup);
const submit = document.createElement('button');
submit.type = "submit";
submit.innerText = "Submit";
submit.style.borderRadius = "5px";
submit.style.width = "60px";
submit.style.cursor = "pointer";
box.append(submit)
form.addEventListener('submit', (e) => {
  e.preventDefault(); // prevent page reload
  console.log({
    firstName: firstNameInput.value,
    lastName: lastNameInput.value,
    gender: male.checked ? 'Male' : 'Female',
    employeeId: employeeIdInput.value,
    designation: designationInput.value,
    phoneNumber: phoneNumberInput.value
  });
});


form.appendChild(box);
formContainer.appendChild(form);




(async function () {

   async function loadEmployees(){
    // If data is present in local storage, fetch from there
    const storeData = localStorage.getItem("employees_data")
    if (storeData){
        return JSON.parse(storeData)
    }

    // Else fetch from json file and store in local storage
    const data = await fetch('./src/data.json')
    const res = await data.json()
    
    localStorage.setItem("employees_data", JSON.stringify(res))
    return res

   } 

   let employees = await loadEmployees()
   console.log(employees)

// Application states

   let selectedEmployeeID = employees.length ? employees[0].id : null 
   let selectedEmployee = employees[0] || null



// DOM Elements
   const employeeList = document.querySelector('.employees_names--list')
   const employeeDetails = document.querySelector('.employees_details--info')
//    const addEmployeeForm = document.querySelector('.add_employee--form')
   

// Save to localstorage

    function saveToLocalStorage(){
        localStorage.setItem("employees_data", JSON.stringify(employees))
    }
    saveToLocalStorage()
// Render Employee List 

function renderEmployeeList(){
    document.querySelector('.add_employee--form--container').style.display = 'none';
    employeeList.innerHTML = "";   // clear first
    employees.forEach(emp => {
        const empItem = document.createElement('div')
        empItem.classList.add('employee_name--item')

        if (emp.id === selectedEmployeeID){
            empItem.classList.add('selected')
        } 
        empItem.innerHTML = `<span> ${emp.firstName} ${emp.lastName}</span> 
                                      <span class="delete-btn"> ❌</span>`

       console.log(empItem)
       employeeList.appendChild(empItem)



        empItem.addEventListener('click',()=>{
            selectedEmployeeID = emp.id;
            selectedEmployee = emp;
            renderEmployeeList()
            renderEmployeeDetails()
        })

        empItem.addEventListener("click",(e)=>{
            e.stopPropagation();
            if (e.target.classList.contains("delete-btn")){
                employees = employees.filter((e)=>e.id !==emp.id)
               
                if (selectedEmployeeID === emp.id){
                    selectedEmployeeID = employees.length ? employees[0].id:null;
                    selectedEmployee = employees.length ? employees[0]:null
                }
                saveToLocalStorage()
                 renderEmployeeList()
                renderEmployeeDetails()
                // if (selectedEmployeeID === emp.id){
                //     selectedEmployeeID = employees.length ? employees[0].id : null
                //     selectedEmployee = employees.length ? employees[0] : null
                // }
            }
        })


    })
}

renderEmployeeList()
function renderEmployeeDetails(){
    if (!selectedEmployee){
        employeeDetails.innerHTML = "<p>No Employee Selected</p>"
    } else {
        employeeDetails.innerHTML = `
        <img src ="${selectedEmployee.imgurl || 'https://via.placeholder.com/150'}" alt="Profile Picture" class="profile-picture"/>
        <h2>${selectedEmployee.firstName} ${selectedEmployee.lastName}</h2>
        <p><strong>Position:</strong> ${selectedEmployee.contactNumber}</p>
        <p><strong>Email:</strong> ${selectedEmployee.email}</p>
        <p><strong>Phone:</strong> ${selectedEmployee.contactNumber}</p>
        <p><strong>Address:</strong> ${selectedEmployee.address}</p>
        <p><strong>Age:</strong> ${selectedEmployee.age}</p>
        <p><strong>Hobbies:</strong> ${selectedEmployee.hobbies}</p>
        `

    }} 
  
  document.querySelector('#createEmployee').addEventListener('click',function(){
    document.querySelector('.add_employee--form--container').style.display = 'flex';
    document.querySelector('#app').style.display='none'
  })  

  let uploadedImageBase64 = null;

document.querySelector("#image").addEventListener("change", async function () {
  const file = this.files[0];
  if (!file) return;

  uploadedImageBase64 = await readImageAsBase64(file);

  // preview
  const preview = document.querySelector("#previewImage");
  preview.src = uploadedImageBase64;
  preview.style.display = "flex";
});

let hobbies = [];

const hobbyInput = document.querySelector("#hobbyInput");
const addHobbyBtn = document.querySelector("#addHobbyBtn");
const hobbiesList = document.querySelector("#hobbiesList");

addHobbyBtn.addEventListener("click", () => {
  const hobby = hobbyInput.value.trim();
  if (!hobby) return;

  hobbies.push(hobby);
  hobbyInput.value = "";
  renderHobbies();
});

function renderHobbies() {
  hobbiesList.innerHTML = "";
  hobbies.forEach((hobby, index) => {
    const chip = document.createElement("div");
    chip.className = "hobby-chip";
    chip.innerHTML = `${hobby} <span>&times;</span>`;

    chip.querySelector("span").addEventListener("click", () => {
      hobbies.splice(index, 1);
      renderHobbies();
    });

    hobbiesList.appendChild(chip);
  });
}


  document.querySelector('.add_employee--form').addEventListener('submit',function(e){  
    e.preventDefault();
    document.querySelector('.add_employee--form--container').style.display = 'none'
    document.querySelector('#app').style.display = 'flex'
    

    const firstName = this.firstName.value.trim();
    const lastName = this.lastName.value.trim();
    const position = this.position.value.trim();
    const email= this.email.value.trim();
    const phone = this.phone.value.trim();
    const address = this.address.value.trim()
    const age= this.age.value.trim()

    if (firstName && lastName && position && email && phone){
        const newEmployee = {
            id:Date.now().toString(),
            firstName:firstName,
            lastName:lastName,
            position:position,
            email:email,
            contactNumber:phone,
            address:address,
            age:age,
            imgurl: uploadedImageBase64 || "src/images/male.png",
            hobbies: hobbies.join(", ")
        }

        employees.push(newEmployee)
        saveToLocalStorage()
        renderEmployeeList()

        this.reset();


    }

})

function readImageAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;

    reader.readAsDataURL(file);
  });
}

})()
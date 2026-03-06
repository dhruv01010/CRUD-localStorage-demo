let editIndex=-1;
document.addEventListener("DOMContentLoaded",loadData);

document.getElementById("form").addEventListener("submit",function(e){
    e.preventDefault();
    const fname=document.getElementById("fname").value;
    const lname=document.getElementById("lname").value;
    const gender=document.querySelector('input[name="gen"]:checked').value;

    let hobbies=[];
    document.querySelectorAll('input[name="hobby[]"]:checked').forEach(cb=>{
        hobbies.push(cb.value);
    });
    
    let user={fname,lname,gender,hobbies};
    let users=JSON.parse(localStorage.getItem("users")) || [];

    if(editIndex===-1)
        users.push(user);
    else{
        users[editIndex]=user;
        editIndex=-1;
    }

    localStorage.setItem("users",JSON.stringify(users));
    document.querySelector("#dataTable tbody").innerHTML="";
    loadData();
    document.getElementById("form").reset(); 
});

function addRow(user,index){
    let table=document.querySelector("#dataTable tbody");
    let newRow=table.insertRow();

    newRow.insertCell(0).innerHTML=user.fname;
    newRow.insertCell(1).innerHTML=user.lname;
    newRow.insertCell(2).innerHTML=user.gender;
    newRow.insertCell(3).innerHTML=user.hobbies.join(", ");

    let actionCell=newRow.insertCell(4);

    let deleteBtn=document.createElement("button");
    deleteBtn.innerText="Delete";
    deleteBtn.addEventListener("click",()=>{
        deleteData(index);
    });
    actionCell.appendChild(deleteBtn);

    let editBtn=document.createElement("button");
    editBtn.innerText="Edit";
    editBtn.addEventListener("click",()=>{
        editData(user,index);
    });
    actionCell.appendChild(editBtn);
}

function loadData(){
    let users=JSON.parse(localStorage.getItem("users")) || [];
    users.forEach((user,index) => addRow(user,index));
}

function deleteData(index){
    let users=JSON.parse(localStorage.getItem("users")) || [];
    users.splice(index,1);
    localStorage.setItem("users",JSON.stringify(users));
    document.querySelector("#dataTable tbody").innerHTML="";
    loadData();
}

function editData(user,index){
    let users=JSON.parse(localStorage.getItem("users")) || [];
    document.getElementById("fname").value=user.fname;
    document.getElementById("lname").value=user.lname;
    document.querySelector(`input[name="gen"][value="${user.gender}"]`).checked=true;
    document.querySelectorAll('input[type="checkbox"]').forEach(cb=>cb.checked=false);
    user.hobbies.forEach(hobby=>{
        document.getElementById(hobby.toLowerCase()).checked=true;
    });
    editIndex=index;
}
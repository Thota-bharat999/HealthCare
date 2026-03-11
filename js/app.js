const API = "https://fedskillstest.coalitiontechnologies.workers.dev";

const username = "coalition";
const password = "skills-test";

const encoded = btoa(`${username}:${password}`);

async function getPatients(){

    const res = await fetch(API,{
        headers:{
            "Authorization": `Basic ${encoded}`
        }
    });

    const data = await res.json();

    const patient = data.find(p => p.name === "Jessica Taylor");

    renderProfile(patient);
    renderVitals(patient);
    renderDiagnostics(patient);
    renderLabs(patient);
    renderChart(patient);
}

function renderProfile(p){

    document.getElementById("profilePic").src = p.profile_picture;
    document.getElementById("name").innerText = p.name;
    document.getElementById("dob").innerText = "DOB: " + p.date_of_birth;
    document.getElementById("gender").innerText = "Gender: " + p.gender;
    document.getElementById("phone").innerText = "Phone: " + p.phone_number;
    document.getElementById("insurance").innerText = "Insurance: " + p.insurance_type;
}

function renderVitals(p){

    const latest = p.diagnosis_history.slice(-1)[0];

    document.getElementById("respRate").innerText = latest.respiratory_rate.value + " bpm";
    document.getElementById("temperature").innerText = latest.temperature.value + " °F";
    document.getElementById("heartRate").innerText = latest.heart_rate.value + " bpm";
}

function renderDiagnostics(p){

    const table = document.getElementById("diagnosticTable");

    p.diagnostic_list.forEach(d=>{
        table.innerHTML += `
        <tr>
            <td>${d.name}</td>
            <td>${d.description}</td>
            <td>${d.status}</td>
        </tr>
        `;
    });
}

function renderLabs(p){

    const ul = document.getElementById("labResults");

    p.lab_results.forEach(l=>{
        ul.innerHTML += `<li>${l}</li>`;
    });
}

function renderChart(p){

    const labels = p.diagnosis_history.map(d => d.month);

    const systolic = p.diagnosis_history.map(d => d.blood_pressure.systolic.value);
    const diastolic = p.diagnosis_history.map(d => d.blood_pressure.diastolic.value);

    new Chart(document.getElementById("bpChart"),{
        type:'line',
        data:{
            labels:labels,
            datasets:[
                {
                    label:"Systolic",
                    data:systolic,
                    borderColor:"red",
                    fill:false
                },
                {
                    label:"Diastolic",
                    data:diastolic,
                    borderColor:"blue",
                    fill:false
                }
            ]
        }
    });
}

getPatients();
function addData() {
  let activity = document.getElementById("activity").value;
  let time = document.getElementById("time").value;
  let calories = document.getElementById("calories").value;

  let data = JSON.parse(localStorage.getItem("fitness")) || [];

  data.push({ activity, time, calories });

  localStorage.setItem("fitness", JSON.stringify(data));

  showData();
}

function showData() {
  let data = JSON.parse(localStorage.getItem("fitness")) || [];

  let output = "";

  data.forEach((item, index) => {
    output += `
      <p>
        ${item.activity} - ${item.time} mins - ${item.calories} kcal
      </p>
    `;
  });

  document.getElementById("output").innerHTML = output;
}

showData();
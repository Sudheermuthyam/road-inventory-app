function saveRoadId() {
  let r = roadIdInput.value;
  if (!r) return alert("Enter Road ID");

  localStorage.setItem("currentRoad", r);

  let roads = JSON.parse(localStorage.getItem("roads")) || [];
  if (!roads.includes(r)) roads.push(r);
  localStorage.setItem("roads", JSON.stringify(roads));

  location.href = "select.html";
}

function loadRoadList() {
  let list = document.getElementById("roadList");
  if (!list) return;
  let roads = JSON.parse(localStorage.getItem("roads")) || [];
  roads.forEach(r => {
    let li = document.createElement("li");
    li.innerText = r;
    li.onclick = () => {
      localStorage.setItem("currentRoad", r);
      location.href = "select.html";
    };
    list.appendChild(li);
  });
}

function goRoad() {
  location.href = "road.html";
}

function loadRoadData() {
  let r = localStorage.getItem("currentRoad");
  document.getElementById("roadName").innerText = "Road ID: " + r;
  showTable();
}

function saveChainage(e) {
  e.preventDefault();
  let r = localStorage.getItem("currentRoad");

  let data = JSON.parse(localStorage.getItem(r)) || [];
  let obj = {};
  document.querySelectorAll("input,select").forEach(i => obj[i.id] = i.value);
  data.push(obj);

  localStorage.setItem(r, JSON.stringify(data));
  showTable();
  alert("Saved");
}

function showTable() {
  let r = localStorage.getItem("currentRoad");
  let data = JSON.parse(localStorage.getItem(r)) || [];
  let t = document.getElementById("dataTable");
  t.innerHTML = "";

  if (data.length === 0) return;

  let h = "<tr>";
  Object.keys(data[0]).forEach(k => h += "<th>"+k+"</th>");
  h += "</tr>";
  t.innerHTML += h;

  data.forEach(d => {
    let r = "<tr>";
    Object.values(d).forEach(v => r += "<td>"+v+"</td>");
    r += "</tr>";
    t.innerHTML += r;
  });
}

function exportExcel() {
  let r = localStorage.getItem("currentRoad");
  let data = JSON.parse(localStorage.getItem(r)) || [];
  if (data.length === 0) return alert("No data");

  let csv = Object.keys(data[0]).join(",") + "\n";
  data.forEach(d => csv += Object.values(d).join(",") + "\n");

  let a = document.createElement("a");
  a.href = "data:text/csv;charset=utf-8," + encodeURIComponent(csv);
  a.download = r + ".csv";
  a.click();
}

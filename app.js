function saveRoadData() {
  const roadId = document.getElementById("roadId").value;
  if (!roadId) {
    alert("Enter Road ID");
    return;
  }

  if (!data[roadId]) data[roadId] = { road: {}, culvert: {} };

  const from = document.getElementById("chFrom").value;
  const to = document.getElementById("chTo").value;
  const key = from + "-" + to;

  data[roadId].road[key] = {
    chainage: { from, to },
    terrain: terrain.value,
    row: row.value,
    landuse: {
      left: landLeft.value,
      right: landRight.value
    },
    earthwork: {
      left: { type: earthLeft.value, height: earthLeftH.value },
      right: { type: earthRight.value, height: earthRightH.value }
    },
    divided: divided.value,
    pavedWidth: pavedWidth.value,
    surface: surface.value,
    condition: condition.value,
    soil: soil.value,
    upgradation: upgrade.value
  };

  localStorage.setItem("roadData", JSON.stringify(data));
  alert("Road data saved successfully");
}
function loadRoadData() {
  const roadId = document.getElementById("roadId").value;
  const list = document.getElementById("roadList");
  list.innerHTML = "";

  if (!data[roadId] || !data[roadId].road) return;

  for (let key in data[roadId].road) {
    const r = data[roadId].road[key];

    const div = document.createElement("div");
    div.className = "chainage-card";

    div.innerHTML = `
      <h4>Chainage ${r.chainage.from} - ${r.chainage.to}</h4>
      <div class="chainage-grid">
        <div><b>Terrain:</b> ${r.terrain}</div>
        <div><b>ROW:</b> ${r.row} m</div>
        <div><b>Paved Width:</b> ${r.pavedWidth} m</div>
        <div><b>Surface:</b> ${r.surface}</div>
        <div><b>Condition:</b> ${r.condition}</div>
        <div><b>Soil:</b> ${r.soil}</div>
        <div><b>Upgrade:</b> ${r.upgradation}</div>
      </div>
    `;

    list.appendChild(div);
  }
}
loadRoadData();

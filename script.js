const data = [
  { name: "Laptop", category: "Electronics", type: "Device" },
  { name: "Shirt", category: "Clothes", type: "Wear" },
  { name: "Mobile", category: "Electronics", type: "Device" },
  { name: "Apple", category: "Fruits", type: "Food" },
];

const tbody = document.getElementById("tableBody");

function showTable(rows) {
  tbody.innerHTML = rows
    .map(item => {
      return `
        <tr>
          <td>${item.name}</td>
          <td>${item.category}</td>
          <td>${item.type}</td>
        </tr>
      `;
    })
    .join("");
}

showTable(data);

document.getElementById("searchBox").addEventListener("input", function () {
  const text = this.value.toLowerCase();

  const filtered = data.filter(item =>
    item.name.toLowerCase().includes(text)
  );

  showTable(filtered);
});

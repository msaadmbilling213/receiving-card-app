
let dataList = [];
const form = document.getElementById('rc-form');
const tbody = document.querySelector('#rc-table tbody');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = Object.fromEntries(new FormData(form).entries());
  dataList.push(formData);
  renderTable();
  form.reset();
});

function renderTable() {
  tbody.innerHTML = '';
  dataList.forEach((d, i) => {
    tbody.innerHTML += `<tr><td>${i+1}</td><td>${d.container}</td><td>${d.vessel}</td><td>${d.voyage}</td><td>${d.tujuan}</td><td><button onclick="printCard(${i})">Print</button></td></tr>`;
  });
}

function printCard(index) {
  const d = dataList[index];
  const containerID = d.container.toUpperCase();
  const html = \`
    <div style='font-size:12px;width:80mm;'>
      <strong>MSA - MITRA SENTOSA ABADI</strong><br>
      RECEIVING CARD<br>
      Tanggal: \${new Date().toLocaleString()}<br>
      <h3>\${containerID}</h3>
      Size: \${d.sizeType} \${d.reeferDry}<br>
      Vessel: \${d.vessel}<br>
      Voyage: \${d.voyage}<br>
      POD: \${d.tujuan}<br>
      Closing: \${d.closing}<br>
      Shipper: \${d.shipper}<br>
      <svg id='barcode'></svg>
      <div>\${containerID}</div>
    </div>
  \`;
  const printSection = document.getElementById('printSection');
  printSection.innerHTML = html;
  JsBarcode("#barcode", containerID, { format: "CODE128", width: 2, height: 40 });
  printJS({ printable: 'printSection', type: 'html' });
}

function exportExcel() {
  const ws = XLSX.utils.json_to_sheet(dataList);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "ReceivingCards");
  XLSX.writeFile(wb, "receiving_cards.xlsx");
}

// Barcode Scanner (QuaggaJS)
function startScan() {
  const scannerDiv = document.getElementById('scanner');
  scannerDiv.style.display = 'block';
  Quagga.init({
    inputStream: { name: "Live", type: "LiveStream", target: document.querySelector('#scanner-video') },
    decoder: { readers: ["code_128_reader"] }
  }, function(err) {
    if (err) return console.error(err);
    Quagga.start();
  });
  Quagga.onDetected(data => {
    document.getElementById('container').value = data.codeResult.code;
    Quagga.stop();
    scannerDiv.style.display = 'none';
  });
}

function lempar(pesan) {
  throw new Error(pesan);
}

const printer = {
  cetak(data) {
    console.log(`${this.nama} mencetak ${data}.`);
  },
};

const scanner = {
  pindai(data) {
    console.log(`${this.nama} memindai ${data}.`);
  },
};

const fax = {
  kirimFax(data) {
    console.log(`${this.nama} mengirim fax ${data}.`);
  },
};

function applyCapabilities(Kelas, ...kemampuan) {
  Object.assign(Kelas.prototype, ...kemampuan);
}

class MesinMultifungsi {
  constructor(nama) {
    this.nama = nama;
  }
}

class PrinterSederhana {
  constructor(nama) {
    this.nama = nama;
  }
}

applyCapabilities(MesinMultifungsi, printer, scanner, fax);
applyCapabilities(PrinterSederhana, printer);

function jalankanTugas(perangkat, tugas, data) {
  typeof perangkat[tugas] === "function" ||
    lempar(`${perangkat.nama} tidak mendukung ${tugas}()`);
  perangkat[tugas](data);
}

// Skenario pengujian
const mesin = new MesinMultifungsi("Mesin_3259");
const printerKecil = new PrinterSederhana("Printer_3259");

try {
  jalankanTugas(mesin, "cetak", "Laporan.pdf");
} catch (error) {
  console.log("[GAGAL] " + error.message);
}

try {
  jalankanTugas(mesin, "pindai", "KTP.jpg");
} catch (error) {
  console.log("[GAGAL] " + error.message);
}

try {
  jalankanTugas(printerKecil, "cetak", "Laporan.pdf");
} catch (error) {
  console.log("[GAGAL] " + error.message);
}

try {
  jalankanTugas(printerKecil, "pindai", "KTP.jpg");
} catch (error) {
  console.log("[GAGAL] " + error.message);
}

try {
  jalankanTugas(printerKecil, "kirimFax", "Surat.docx");
} catch (error) {
  console.log("[GAGAL] " + error.message);
}
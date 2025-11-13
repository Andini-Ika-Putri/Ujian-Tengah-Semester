
class Cuti {
  constructor(namaCuti, kuota) {
    this.namaCuti = namaCuti;
    this.kuota = kuota;
  }

  ajukanCuti(jumlahHari) {
    if (jumlahHari <= this.kuota) {
      this.kuota -= jumlahHari;
      return `Cuti ${this.namaCuti} disetujui selama ${jumlahHari} hari. Sisa kuota: ${this.kuota} hari.`;
    } else {
      return "Kuota anda tidak cukup untuk mengajukan cuti ini.";
    }
  }
}

class CutiTahunan extends Cuti {
  constructor() {
    super("Cuti Tahunan", 12);
  }
}

class CutiSakit extends Cuti {
  constructor() {
    super("Cuti Sakit", 2);
  }
}

class CutiMelahirkan extends Cuti {
  constructor() {
    super("Cuti Melahirkan", 90);
  }
}

class Karyawan {
  constructor(nama) {
    this.nama = nama;
    this.cutiTahunan = new CutiTahunan();
    this.cutiSakit = new CutiSakit();
    this.cutiMelahirkan = new CutiMelahirkan();
  }

  ajukanCuti(jenisCuti, jumlahHari) {
    console.log(`\nPengajuan cuti oleh: ${this.nama}`);

    switch (jenisCuti.toLowerCase()) {
      case "tahunan":
        console.log(this.cutiTahunan.ajukanCuti(jumlahHari));
        break;
      case "sakit":
        console.log(this.cutiSakit.ajukanCuti(jumlahHari));
        break;
      case "melahirkan":
        console.log(this.cutiMelahirkan.ajukanCuti(jumlahHari));
        break;
      default:
        console.log("Jenis cuti tidak dikenali.");
        break;
    }
  }
}

const karyawan1 = new Karyawan("Andini Ika Putri");
karyawan1.ajukanCuti("tahunan", 5);
karyawan1.ajukanCuti("sakit", 1);
karyawan1.ajukanCuti("tahunan", 10);
karyawan1.ajukanCuti("melahirkan", 90);

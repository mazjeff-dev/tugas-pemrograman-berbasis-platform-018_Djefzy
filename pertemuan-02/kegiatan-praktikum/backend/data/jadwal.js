const jadwal = [
  {
    id: 1,
    nama: "Pemrograman Berbasis Platform",
    dosen: "Dosen A",
    hari: "Senin",
    jam: "08:00-10:00",
    ruangan: "Lab Komputer 1",
    status: "aktif",
    peserta: [
      { id: 1, nama: "Mahasiswa A", nim: "2024520001" },
      { id: 2, nama: "Mahasiswa B", nim: "2024520002" }
    ]
  },
  {
    id: 2,
    nama: "Basis Data",
    dosen: "Dosen B",
    hari: "Selasa",
    jam: "10:00-12:00",
    ruangan: "Lab Komputer 2",
    status: "aktif",
    peserta: [
      { id: 3, nama: "Mahasiswa C", nim: "2024520003" }
    ]
  },
  {
    id: 3,
    nama: "Pemrograman Web",
    dosen: "Dosen C",
    hari: "Rabu",
    jam: "13:00-15:00",
    ruangan: "Lab Komputer 1",
    status: "nonaktif",
    peserta: []
  }
];

module.exports = jadwal;

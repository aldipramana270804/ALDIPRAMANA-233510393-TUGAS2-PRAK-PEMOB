// Data statis jadwal kuliah mingguan, dikelompokkan berdasarkan hari
// Sumber: jadwal perkuliahan semester berjalan

const jadwal = [
  {
    hari: 'Senin',
    data: [
      {
        id: 'sen-1',
        matkul: 'Machine Learning',
        ruangan: 'AI Lab, Teknik D',
        jam: '08.45 - 10.45',
        jenis: 'Praktikum',
      },
    ],
  },
  {
    hari: 'Selasa',
    data: [
      {
        id: 'sel-1',
        matkul: 'Pemrograman Mobile',
        ruangan: '3C.2.07, Teknik C',
        jam: '08.45 - 10.45',
        jenis: 'Teori',
      },
      {
        id: 'sel-2',
        matkul: 'Routing & Switching',
        ruangan: 'Network Lab, Teknik C',
        jam: '10.30 - 12.10',
        jenis: 'Praktikum',
      },
      {
        id: 'sel-3',
        matkul: 'Routing & Switching',
        ruangan: '3C.2.08, Teknik C',
        jam: '13.00 - 15.30',
        jenis: 'Teori',
      },
    ],
  },
  {
    hari: 'Rabu',
    data: [
      {
        id: 'rab-1',
        matkul: 'Machine Learning',
        ruangan: '3A.1.09, Teknik A',
        jam: '10.30 - 12.10',
        jenis: 'Teori',
      },
      {
        id: 'rab-2',
        matkul: 'Implementasi & Pengujian Perangkat Lunak',
        ruangan: '3C.2.07, Teknik C',
        jam: '13.30 - 15.30',
        jenis: 'Teori',
      },
    ],
  },
  {
    hari: 'Kamis',
    data: [
      {
        id: 'kam-1',
        matkul: 'Pemrograman Mobile',
        ruangan: 'Mobile Lab, Teknik D',
        jam: '08.45 - 10.25',
        jenis: 'Praktikum',
      },
    ],
  },
  {
    hari: "Jum'at",
    data: [
      {
        id: 'jum-1',
        matkul: 'Big Data',
        ruangan: 'AI Lab, Teknik D',
        jam: '07.00 - 08.40',
        jenis: 'Praktikum',
      },
      {
        id: 'jum-2',
        matkul: 'Big Data',
        ruangan: '3A.1.08, Teknik A',
        jam: '08.45 - 10.25',
        jenis: 'Teori',
      },
      {
        id: 'jum-3',
        matkul: 'Natural Language Processing',
        ruangan: '3C.1.04',
        jam: '10.30 - 12.10',
        jenis: 'Teori',
      },
    ],
  },
];

export default jadwal;


const datatableTheme = {
  rows: {
    style: {
      minHeight: '48px',
      marginBottom: '10px', // เพิ่มช่องว่างระหว่างแถว
      backgroundColor: '#ffffff', // สีพื้นหลังของแถว
      borderRadius: '8px', // ทำให้แถวมีขอบมน
    },
  },
  tableWrapper: {
    style: {
      backgroundColor: '#4b5563', // สีพื้นหลังของตารางทั้งหมด
    },
  },
  table: {
    style: {
      backgroundColor: '#f9fafb', // สีพื้นหลังของ body ของตาราง
    },
  },
  headCells: {
    style: {
      //   backgroundColor: '#f3f4f6', // สีพื้นหลังของหัวตาราง
      color: '#115591', // สีข้อความของหัวตาราง
      fontWeight: 'bold',
      fontSize: '14px',
      padding: '12px',
      justifyContent: 'center',
    },
  },
  cells: {
    style: {
      padding: '12px', // ระยะห่างภายในเซลล์
      color: '#4b5563', // สีข้อความของเซลล์
      fontSize: '12px',
      //   backgroundColor: '#4b5563', // สีพื้นหลังของเซลล์
      justifyContent: 'center',
    },
  },
  pagination: {
    style: {
      // backgroundColor: 'red',
      color: '#374151',
      display: 'flex',
      justifyContent: 'flex-end',
      width: '100%',      // หรือ minWidth ก็ได้
    },
  },
};

export default datatableTheme

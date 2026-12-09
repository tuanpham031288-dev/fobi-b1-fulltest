// Sửa mật khẩu riêng cho từng tài khoản tại đây nếu cần
const CUSTOM_PASSWORDS = {
  // 'Nhã Ka': '1234',
};

export const INITIAL_ACCOUNTS = [
  // --- TÀI KHOẢN THÍ SINH ---
  { username: 'Trần Thị Hồng', password: '1234', sbd: 'B1-001', fullName: 'Học viên 01', group: 'Chính thức' },
  { username: 'Thuận Hòa', password: '1234', sbd: 'B1-002', fullName: 'Học viên 02', group: 'Chính thức' },
  { username: 'Lê Hân', password: '1234', sbd: 'B1-003', fullName: 'Học viên 03', group: 'Chính thức' },
  { username: 'Lê Thanh Hà', password: '1234', sbd: 'B1-004', fullName: 'Học viên 04', group: 'Chính thức' },
  { username: 'Lê Ngọc Phương Anh', password: '1234', sbd: 'B1-005', fullName: 'Học viên 05', group: 'Chính thức' },
  { username: 'Nhã Ka', password: '1234', sbd: '1234', fullName: 'Học viên 06', group: 'Chính thức' },
  { username: 'Điệp', password: '1234', sbd: 'B1-007', fullName: 'Học viên 07', group: 'Chính thức' },
  { username: 'Nguyễn Hà Giang', password: '1234', sbd: 'B1-008', fullName: 'Học viên 08', group: 'Chính thức' },
  { username: 'Phạm Minh Tuấn', password: '1234', sbd: 'B1-009', fullName: 'Học viên 09', group: 'Chính thức' },
  { username: 'Trần Quốc Bảo', password: '1234', sbd: 'B1-010', fullName: 'Học viên 10', group: 'Chính thức' },
  { username: 'Nguyễn Thị Lan', password: '1234', sbd: 'B1-011', fullName: 'Học viên 11', group: 'Chính thức' },
  { username: 'Hoàng Gia Huy', password: '1234', sbd: 'B1-012', fullName: 'Học viên 12', group: 'Chính thức' },
  { username: 'Vũ Ngọc Vy', password: '1234', sbd: 'B1-013', fullName: 'Học viên 13', group: 'Chính thức' },
  { username: 'Đặng Hồng Nam', password: '1234', sbd: 'B1-014', fullName: 'Học viên 14', group: 'Chính thức' },
  { username: 'Bùi Thanh Thảo', password: '1234', sbd: 'B1-015', fullName: 'Học viên 15', group: 'Chính thức' },
  { username: 'Phan Quốc Phúc', password: '1234', sbd: 'B1-016', fullName: 'Học viên 16', group: 'Chính thức' },
  { username: 'Huỳnh Thị Kiều', password: '1234', sbd: 'B1-017', fullName: 'Học viên 17', group: 'Chính thức' },
  { username: 'Nguyễn Văn Tiến', password: '1234', sbd: 'B1-018', fullName: 'Học viên 18', group: 'Chính thức' },
  { username: 'Trần Minh Anh', password: '1234', sbd: 'B1-019', fullName: 'Học viên 19', group: 'Chính thức' },
  { username: 'Lê Bảo Hồng', password: '1234', sbd: 'B1-020', fullName: 'Học viên 20', group: 'Chính thức' },

  // --- 30 TÀI KHOẢN DỰ PHÒNG ---
  ...Array.from({ length: 30 }, (_, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    const sbdNum = String(idx + 21).padStart(3, '0');
    const username = `B1NNKC${num}`;
    return {
      username,
      password: CUSTOM_PASSWORDS[username] ?? `2027${num}`,
      fullName: `Dự phòng ${num}`,
      sbd: `B1-${sbdNum}`,
      group: 'Dự phòng',
    };
  }),
].map((acc) => ({
  ...acc,
  password: CUSTOM_PASSWORDS[acc.username] ?? acc.password,
}));

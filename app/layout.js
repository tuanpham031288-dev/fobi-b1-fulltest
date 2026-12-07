export const metadata = {
  title: 'FOBI B1 NNKC — Full Simulation',
  description: 'Hệ thống thi giả lập 4 kỹ năng B1 NNKC',
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}

import "bootstrap/dist/css/bootstrap.min.css";

export const metadata = {
  title: "Product Management System",
  description: "Complete Product Management System built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

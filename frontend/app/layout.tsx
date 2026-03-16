import TanstackProvider from "@/src/Providers/TanstackProvider";
import "./style.scss";
import MUIProvider from "@/src/Providers/MUIProvider";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <MUIProvider>
          <TanstackProvider>{children}</TanstackProvider>
        </MUIProvider>
      </body>
    </html>
  );
}

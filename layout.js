import "./globals.css";
import localFont from "next/font/local";
import { ClerkProvider } from "@clerk/nextjs";
import { registerLicense } from "@syncfusion/ej2-base";
registerLicense("Ngo9BigBOggjHTQxAR8/V1JEaF1cWmhIfEx1RHxQdld5ZFRHallYTnNWUj0eQnxTdEBjUH9fcHBQRGBaUkRzX0leYw==")

const gilroy = localFont({
  src: [
    {
      path: "../public/fonts/gilroy/Gilroy-Bold.ttf",
    },
  ],
  variable: "--font-gilroy",
});
const gilroyReg = localFont({
  src: [
    {
      path: "../public/fonts/gilroy/Gilroy-Regular.ttf",
    },
  ],
  variable: "--font-gilroy-reg",
});

export const metadata = {
  title: "Travel Agency",
  description: "Book and Create your Favorite Trips",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={gilroy.className}>
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}

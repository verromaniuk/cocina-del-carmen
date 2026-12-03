import "./globals.css"

import Navbar from "../components/navbar.jsx"

export const metadata = {
  title: "Cocina del Carmen",
  description: "Cocina del Carmen",
}

export default function RootLayout({ children }) {


  return (
    <html lang="en">
        <body>
            <Navbar />
            {children}
        </body>
    </html>
  )
}
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"
import { Header } from "@/components/header"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Mean Inc",
  description: "A blogging platform with call scheduling",
  generator: 'm.nandan.fyi'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="overflow-x-hidden">
      <body className={inter.className + " relative"}>
        {/* Decorative blurs */}
        <div className="fixed top-[-150px] left-[-150px] w-[300px] h-[300px] rounded-full bg-purple-500/30 blur-[100px] -z-10"></div>
        <div className="fixed top-[30%] right-[-100px] w-[250px] h-[250px] rounded-full bg-blue-500/20 blur-[80px] -z-10"></div>
        <div className="fixed bottom-[-100px] left-[20%] w-[350px] h-[350px] rounded-full bg-pink-500/20 blur-[120px] -z-10"></div>
        <div className="fixed top-[60%] right-[25%] w-[200px] h-[200px] rounded-full bg-yellow-500/20 blur-[70px] -z-10"></div>
        <Header />
        <Toaster />
        <main className="w-full max-w-screen-xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  )
}


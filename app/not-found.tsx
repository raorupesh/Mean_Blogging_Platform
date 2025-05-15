import Link from "next/link";

export default async function ErrorPage(){
    return (
        <div className="max-w-md mx-auto py-12 text-center">
            <h1 className="text-2xl font-bold">404 - Page Not Found</h1>
            <p className="mt-4">Sorry, the page you are looking for does not exist.</p>
            <Link href="/" className="text-blue-500 hover:underline">Go back to home</Link>
        </div>
    )
}

import { Link } from 'react-router-dom'

export default function ThankYou() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
        <div className="mb-4 text-6xl">✓</div>
        <h1 className="mb-2 text-3xl font-bold text-gray-900">Thank You!</h1>
        <p className="mb-8 text-gray-600">
          Your message has been sent successfully. We'll be in touch soon.
        </p>
        <Link
          to="/"
          className="inline-block rounded-md bg-blue-600 px-6 py-2 text-white hover:bg-blue-700"
        >
          Back to Home
        </Link>
      </div>
    </div>
  )
}

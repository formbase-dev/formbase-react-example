import ContactForm from '../components/ContactForm'

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">
        <h1 className="mb-2 text-center text-3xl font-bold text-gray-900">
          Contact Us
        </h1>
        <p className="mb-8 text-center text-gray-600">
          Send us a message and we'll get back to you soon.
        </p>
        <ContactForm />
      </div>
    </div>
  )
}

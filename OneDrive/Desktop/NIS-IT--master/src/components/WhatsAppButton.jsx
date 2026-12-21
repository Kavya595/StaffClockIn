import { company } from '../data/content'

export default function WhatsAppButton() {
  const number = company.whatsappNumber?.replace(/\D/g, '')
  const message = encodeURIComponent(company.whatsappMessage || 'Hi, I have a question.')
  const href = `https://wa.me/${number}?text=${message}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-6 left-5 md:left-8 z-40 flex items-center gap-0 md:hover:gap-2.5 rounded-full bg-[#25D366] pl-3 pr-3 py-3 text-white shadow-premium transition-all duration-300 hover:shadow-xl hover:scale-105"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-70 animate-ping [animation-duration:2.2s]" aria-hidden="true" />
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        className="relative h-6 w-6 shrink-0 fill-current"
      >
        <path d="M16.001 3C9.373 3 4 8.373 4 15c0 2.386.687 4.611 1.874 6.487L4 29l7.702-1.848A11.94 11.94 0 0016.001 27C22.628 27 28 21.627 28 15S22.628 3 16.001 3zm0 21.75a9.72 9.72 0 01-4.953-1.353l-.355-.21-4.57 1.096 1.12-4.455-.232-.366A9.71 9.71 0 016.25 15c0-5.376 4.375-9.75 9.751-9.75S25.75 9.624 25.75 15 21.377 24.75 16.001 24.75zm5.34-7.31c-.293-.147-1.735-.856-2.004-.954-.269-.098-.465-.147-.66.147-.196.293-.758.954-.929 1.15-.171.196-.342.22-.635.073-.293-.147-1.238-.456-2.358-1.454-.872-.778-1.461-1.739-1.632-2.032-.171-.293-.018-.451.129-.598.132-.132.293-.342.44-.513.147-.171.196-.293.294-.489.098-.196.049-.367-.024-.514-.073-.147-.66-1.59-.905-2.178-.238-.573-.481-.495-.66-.504l-.562-.01c-.196 0-.514.073-.783.367-.269.293-1.026 1.002-1.026 2.444s1.051 2.835 1.197 3.031c.147.196 2.069 3.159 5.015 4.43.701.303 1.248.484 1.674.62.703.224 1.343.192 1.849.117.564-.084 1.735-.709 1.98-1.394.244-.685.244-1.271.171-1.394-.073-.122-.269-.196-.562-.343z" />
      </svg>
      <span className="relative max-w-0 md:group-hover:max-w-xs overflow-hidden whitespace-nowrap text-sm font-medium transition-all duration-300">
        Chat on WhatsApp
      </span>
    </a>
  )
}

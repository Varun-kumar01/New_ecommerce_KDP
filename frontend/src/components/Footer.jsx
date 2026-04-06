function Footer() {
  return (
    <footer className="mt-8 border-t border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-1 px-4 py-6 text-sm text-slate-500 sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} Kiddy Palace. All rights reserved.</p>
        <p>Starter template for scalable ecommerce development.</p>
      </div>
    </footer>
  )
}

export default Footer

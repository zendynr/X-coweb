export default function Footer() {
  return (
    <footer className="border-t border-divider py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="text-2xl font-heading font-bold text-primary-text">
            X&Co
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-6 text-muted-text text-sm">
            <a
              href="mailto:hello@xco.studio"
              className="hover:text-primary-accent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-accent focus:ring-offset-2 focus:ring-offset-background rounded-sm px-2 py-1"
            >
              hello@xco.studio
            </a>
            
            <div className="flex gap-6">
              <a
                href="#"
                className="hover:text-primary-accent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-accent focus:ring-offset-2 focus:ring-offset-background rounded-sm px-2 py-1"
                aria-label="Twitter"
              >
                Twitter
              </a>
              <a
                href="#"
                className="hover:text-primary-accent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-accent focus:ring-offset-2 focus:ring-offset-background rounded-sm px-2 py-1"
                aria-label="LinkedIn"
              >
                LinkedIn
              </a>
              <a
                href="#"
                className="hover:text-primary-accent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-accent focus:ring-offset-2 focus:ring-offset-background rounded-sm px-2 py-1"
                aria-label="Instagram"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

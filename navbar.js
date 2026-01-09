class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        .nav-link {
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -2px;
          left: 0;
          background-color: #8a2be2;
          transition: width 0.3s ease;
        }
        .nav-link:hover::after {
          width: 100%;
        }
        .mobile-menu {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s ease-out;
        }
        .mobile-menu.open {
          max-height: 500px;
        }
      </style>
      <nav class="bg-white shadow-md sticky top-0 z-50">
        <div class="container mx-auto px-4 py-4">
          <div class="flex justify-between items-center">
            <!-- Logo -->
            <a href="/" class="flex items-center">
              <span class="text-2xl font-bold text-primary">Viobi</span>
            </a>
            
            <!-- Desktop Menu -->
            <div class="hidden md:flex items-center space-x-8">
              <a href="/" class="nav-link text-gray-700 hover:text-primary">Beranda</a>
              <a href="#products" class="nav-link text-gray-700 hover:text-primary">Produk</a>
              <a href="#about" class="nav-link text-gray-700 hover:text-primary">Tentang</a>
              <a href="#" class="bg-primary text-white px-4 py-2 rounded-full hover:bg-purple-700 transition">Pesan Sekarang</a>
            </div>
            
            <!-- Mobile Menu Button -->
            <button class="md:hidden focus:outline-none" id="mobile-menu-button">
              <i data-feather="menu" class="w-6 h-6 text-gray-700"></i>
            </button>
          </div>
          
          <!-- Mobile Menu -->
          <div class="mobile-menu md:hidden" id="mobile-menu">
            <div class="pt-4 pb-2 space-y-2">
              <a href="/" class="block px-3 py-2 rounded-md text-gray-700 hover:bg-secondary">Beranda</a>
              <a href="#products" class="block px-3 py-2 rounded-md text-gray-700 hover:bg-secondary">Produk</a>
              <a href="#about" class="block px-3 py-2 rounded-md text-gray-700 hover:bg-secondary">Tentang</a>
              <a href="#" class="block px-3 py-2 rounded-md bg-primary text-white text-center hover:bg-purple-700">Pesan Sekarang</a>
            </div>
          </div>
        </div>
      </nav>
    `;
    
    // Add mobile menu toggle functionality
    const mobileMenuButton = this.shadowRoot.getElementById('mobile-menu-button');
    const mobileMenu = this.shadowRoot.getElementById('mobile-menu');
    
    mobileMenuButton.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      feather.replace();
    });
  }
}

customElements.define('custom-navbar', CustomNavbar);
class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        .social-icon {
          transition: transform 0.3s ease, color 0.3s ease;
        }
        .social-icon:hover {
          transform: translateY(-3px);
          color: #8a2be2;
        }
      </style>
      <footer class="bg-primary text-white py-12">
        <div class="container mx-auto px-4">
          <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
            <!-- About Column -->
            <div class="md:col-span-2">
              <h3 class="text-2xl font-bold mb-4">Viobi</h3>
              <p class="mb-4">Kami menghadirkan bola ubi coklat dengan kualitas terbaik dan rasa yang nikmat untuk menemani hari-hari Anda.</p>
              <div class="flex space-x-4">
                <a href="#" class="social-icon">
                  <i data-feather="instagram" class="w-5 h-5"></i>
                </a>
                <a href="#" class="social-icon">
                  <i data-feather="facebook" class="w-5 h-5"></i>
                </a>
                <a href="#" class="social-icon">
                  <i data-feather="twitter" class="w-5 h-5"></i>
                </a>
                <a href="#" class="social-icon">
                  <i data-feather="whatsapp" class="w-5 h-5"></i>
                </a>
              </div>
            </div>
            
            <!-- Links Column -->
            <div>
              <h4 class="text-lg font-semibold mb-4">Tautan</h4>
              <ul class="space-y-2">
                <li><a href="/" class="hover:underline">Beranda</a></li>
                <li><a href="#products" class="hover:underline">Produk</a></li>
                <li><a href="#about" class="hover:underline">Tentang Kami</a></li>
                <li><a href="#" class="hover:underline">Kebijakan Privasi</a></li>
              </ul>
            </div>
            
            <!-- Contact Column -->
            <div>
              <h4 class="text-lg font-semibold mb-4">Kontak</h4>
              <ul class="space-y-2">
                <li class="flex items-center">
                  <i data-feather="map-pin" class="w-4 h-4 mr-2"></i>
                  <span>Jl. Ubi Manis No. 123, Jakarta</span>
                </li>
                <li class="flex items-center">
                  <i data-feather="phone" class="w-4 h-4 mr-2"></i>
                  <span>+62 812 3456 7890</span>
                </li>
                <li class="flex items-center">
                  <i data-feather="mail" class="w-4 h-4 mr-2"></i>
                  <span>hello@viobi.com</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div class="border-t border-purple-300 mt-8 pt-8 text-center">
            <p>&copy; ${new Date().getFullYear()} Viobi. All rights reserved.</p>
          </div>
        </div>
      </footer>
    `;
  }
}

customElements.define('custom-footer', CustomFooter);
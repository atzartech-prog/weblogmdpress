/* ==========================================================================
   MD-PRESS CORE ENGINE (js/app.js)
   ========================================================================== */

// Global State
let siteConfig = null;
let blogPosts = [];
let activeSearchQuery = '';

// Initialize Application
document.addEventListener('DOMContentLoaded', async () => {
  try {
    // 1. Fetch site settings & theme configurations
    const configResponse = await fetch('config.json');
    siteConfig = await configResponse.json();
    
    // 2. Fetch post catalog
    const postsResponse = await fetch('posts.json');
    blogPosts = await postsResponse.json();

    // 3. Apply configurations
    applySiteSettings(siteConfig);
    initThemeToggle(siteConfig);
    renderSidebarWidgets(siteConfig, blogPosts);

    // 4. Start Router
    window.addEventListener('hashchange', router);
    // Initial route call
    router();
    
    // 5. Global Search Box Handler
    const searchForm = document.getElementById('search-form');
    const searchInput = document.getElementById('search-input');
    if (searchForm && searchInput) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = searchInput.value.trim();
        if (query) {
          window.location.hash = `#/search/${encodeURIComponent(query)}`;
        }
      });
      
      // Real-time search update (optional but nice)
      searchInput.addEventListener('input', debounce((e) => {
        const query = e.target.value.trim();
        if (query) {
          window.location.hash = `#/search/${encodeURIComponent(query)}`;
        } else if (window.location.hash.startsWith('#/search/')) {
          window.location.hash = '#/';
        }
      }, 500));
    }

    // 6. Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const navSection = document.getElementById('nav-section');
    if (mobileToggle && navSection) {
      mobileToggle.addEventListener('click', () => {
        navSection.classList.toggle('active');
      });
    }

    // 7. Scroll Progress Bar
    window.addEventListener('scroll', updateReadingProgressBar);

  } catch (error) {
    console.error('Initialization failed:', error);
    document.getElementById('content').innerHTML = `
      <div class="no-posts-msg">
        <i class="fas fa-exclamation-triangle"></i>
        <h3>Gagal Memuat Konfigurasi</h3>
        <p>Pastikan file <code>config.json</code> dan <code>posts.json</code> terformat dengan benar.</p>
      </div>
    `;
  }
});

// --- Theme Management & Configuration ---

function applySiteSettings(config) {
  // Update document title template
  document.title = `${config.siteName} - ${config.siteTagline}`;
  
  // Set Site Logo or Name
  const logoWrapper = document.getElementById('logo-wrapper');
  if (logoWrapper) {
    if (config.siteLogo) {
      logoWrapper.innerHTML = `<img src="${config.siteLogo}" alt="${config.siteName}" style="max-height: 40px;">`;
    } else {
      logoWrapper.innerHTML = `<span>&lt;</span>${config.siteName}<span>/&gt;</span>`;
    }
  }

  // Inject Theme Styling Variables into Document Root
  const root = document.documentElement;
  
  // Parse primary accent HSL
  if (config.theme && config.theme.accentColor) {
    const hslMatch = config.theme.accentColor.match(/(\d+),\s*(\d+)%,\s*(\d+)%/);
    if (hslMatch) {
      root.style.setProperty('--accent-h', hslMatch[1]);
      root.style.setProperty('--accent-s', hslMatch[2] + '%');
      root.style.setProperty('--accent-l', hslMatch[3] + '%');
    }
  }

  if (config.theme && config.theme.fontHeading) {
    root.style.setProperty('--font-heading', config.theme.fontHeading);
  }
  if (config.theme && config.theme.fontBody) {
    root.style.setProperty('--font-body', config.theme.fontBody);
  }

  // Render Navigation Links
  const menuContainer = document.getElementById('nav-menu');
  if (menuContainer && config.navigation) {
    menuContainer.innerHTML = config.navigation.map(item => `
      <li><a href="${item.url}" class="nav-link">${item.label}</a></li>
    `).join('');
  }

  // Update Footer Branding
  const footerBrand = document.getElementById('footer-brand');
  const footerCopy = document.getElementById('footer-copy');
  if (footerBrand) footerBrand.innerHTML = `<span>&lt;</span>${config.siteName}<span>/&gt;</span>`;
  if (footerCopy) footerCopy.innerHTML = `&copy; ${new Date().getFullYear()} ${config.siteName}. Powered by Markdown.`;
}

function initThemeToggle(config) {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;

  // Determine starting theme
  const savedTheme = localStorage.getItem('theme-mode');
  const defaultTheme = (config.theme && config.theme.defaultMode) || 'dark';
  const activeTheme = savedTheme || defaultTheme;

  applyThemeMode(activeTheme);

  toggleBtn.addEventListener('click', () => {
    const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyThemeMode(nextTheme);
  });
}

function applyThemeMode(mode) {
  if (mode === 'light') {
    document.body.classList.remove('dark-theme');
    document.body.classList.add('light-theme');
  } else {
    document.body.classList.remove('light-theme');
    document.body.classList.add('dark-theme');
  }
  localStorage.setItem('theme-mode', mode);
}

// --- Dynamic Route Handler ---

async function router() {
  const hash = window.location.hash || '#/';
  const contentDiv = document.getElementById('content');
  const searchInput = document.getElementById('search-input');
  
  // Reset navigation highlights
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === hash) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Close mobile navigation on route change
  const navSection = document.getElementById('nav-section');
  if (navSection) navSection.classList.remove('active');

  // Reset Progress Bar
  document.getElementById('progress-bar').style.width = '0%';

  // Router matching
  if (hash === '#/') {
    // HOME ROUTE: All posts
    if (searchInput) searchInput.value = '';
    renderPostList(blogPosts);
  } 
  else if (hash.startsWith('#/category/')) {
    // CATEGORY ROUTE
    const category = decodeURIComponent(hash.substring(11));
    const filtered = blogPosts.filter(p => p.category.toLowerCase() === category.toLowerCase());
    renderPostList(filtered, `Kategori: <strong>${category}</strong>`);
  } 
  else if (hash.startsWith('#/tag/')) {
    // TAG ROUTE
    const tag = decodeURIComponent(hash.substring(6));
    const filtered = blogPosts.filter(p => p.tags.map(t => t.toLowerCase()).includes(tag.toLowerCase()));
    renderPostList(filtered, `Tag: <strong>#${tag}</strong>`);
  } 
  else if (hash.startsWith('#/search/')) {
    // SEARCH ROUTE
    const query = decodeURIComponent(hash.substring(9));
    if (searchInput) searchInput.value = query;
    const filtered = blogPosts.filter(p => 
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase()) ||
      p.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
    );
    renderPostList(filtered, `Hasil Pencarian: <strong>"${query}"</strong>`);
  } 
  else if (hash.startsWith('#/post/')) {
    // SINGLE POST ROUTE
    const slug = hash.substring(7);
    const post = blogPosts.find(p => p.slug === slug);
    if (post) {
      renderPostDetail(post);
    } else {
      renderNotFound();
    }
  } 
  else if (hash.startsWith('#/page/')) {
    // STATIC PAGE ROUTE (e.g. About)
    const pageSlug = hash.substring(7);
    renderStaticPage(pageSlug);
  } 
  else {
    renderNotFound();
  }
}

// --- Views Rendering ---

// 1. Post Listing View (Home / Category / Tag / Search)
function renderPostList(posts, filterTitle = '') {
  const contentDiv = document.getElementById('content');
  
  let headerHtml = '';
  if (filterTitle) {
    headerHtml = `
      <div class="page-title-section">
        <h2>${filterTitle}</h2>
        <p>Menampilkan ${posts.length} postingan</p>
      </div>
    `;
  } else {
    headerHtml = `
      <div class="page-title-section">
        <h2>Artikel Terbaru</h2>
        <p>${siteConfig.siteTagline}</p>
      </div>
    `;
  }

  if (posts.length === 0) {
    contentDiv.innerHTML = `
      ${headerHtml}
      <div class="no-posts-msg">
        <i class="far fa-folder-open"></i>
        <h3>Tidak Ada Postingan</h3>
        <p>Tidak ditemukan artikel yang sesuai dengan kriteria penyaringan Anda.</p>
        <a href="#/" class="read-more-btn" style="justify-content: center; margin-top: 15px;">
          <i class="fas fa-arrow-left"></i> Kembali ke Beranda
        </a>
      </div>
    `;
    return;
  }

  const postsHtml = posts.map(post => {
    // cover image rendering or fallback gradient
    const imageHtml = post.coverImage 
      ? `<img src="${post.coverImage}" class="card-img" alt="${post.title}" loading="lazy">`
      : `<div class="fallback-gradient" style="background: ${getSlugGradient(post.slug)}"><i class="far fa-edit"></i></div>`;

    const tagListHtml = post.tags.map(tag => `
      <a href="#/tag/${encodeURIComponent(tag)}" class="post-tag">#${tag}</a>
    `).join('');

    return `
      <article class="post-card">
        <div class="card-img-wrapper">
          ${imageHtml}
          <span class="card-badge">${post.category}</span>
        </div>
        <div class="card-content">
          <div class="card-meta">
            <span><i class="far fa-calendar"></i> ${formatDate(post.date)}</span>
          </div>
          <h3 class="card-title"><a href="#/post/${post.slug}">${post.title}</a></h3>
          <p class="card-excerpt">${post.excerpt}</p>
          <div class="card-footer">
            <div class="author-info">
              <img src="${siteConfig.author.avatar}" alt="${siteConfig.author.name}" class="author-avatar">
              <span>${siteConfig.author.name}</span>
            </div>
            <a href="#/post/${post.slug}" class="read-more-btn">
              Baca Selengkapnya <i class="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </article>
    `;
  }).join('');

  contentDiv.innerHTML = `
    ${headerHtml}
    <div class="post-grid">
      ${postsHtml}
    </div>
  `;

  // Set page tab title
  document.title = filterTitle 
    ? `${stripHtml(filterTitle)} - ${siteConfig.siteName}` 
    : `${siteConfig.siteName} - ${siteConfig.siteTagline}`;
}

// 2. Single Post Detail View
async function renderPostDetail(post) {
  const contentDiv = document.getElementById('content');
  
  // Show loading skeleton
  contentDiv.innerHTML = `
    <div class="post-detail-card loading-skeleton">
      <div class="skeleton-image skeleton-item"></div>
      <div class="skeleton-title skeleton-item"></div>
      <div class="skeleton-line skeleton-item"></div>
      <div class="skeleton-line skeleton-item"></div>
      <div class="skeleton-line-short skeleton-item"></div>
    </div>
  `;

  try {
    const mdResponse = await fetch(post.filePath);
    if (!mdResponse.ok) throw new Error('Markdown file not found');
    const mdContent = await mdResponse.text();

    // Parse Markdown using marked.js
    const htmlContent = marked.parse(mdContent);
    const readingTime = calculateReadingTime(mdContent);
    
    const tagListHtml = post.tags.map(tag => `
      <a href="#/tag/${encodeURIComponent(tag)}" class="post-tag">#${tag}</a>
    `).join('');

    // Generate dynamic cover
    const coverHtml = post.coverImage
      ? `<img src="${post.coverImage}" alt="${post.title}">`
      : `<div class="fallback-gradient" style="background: ${getSlugGradient(post.slug)}; height: 100%;"><i class="far fa-edit"></i></div>`;

    contentDiv.innerHTML = `
      <article class="post-detail-card">
        <div class="post-header">
          <div class="post-breadcrumbs">
            <a href="#/">Beranda</a> &raquo; <a href="#/category/${post.category}">${post.category}</a>
          </div>
          <h1 class="post-title">${post.title}</h1>
          <div class="post-meta-strip">
            <div class="meta-item">
              <img src="${siteConfig.author.avatar}" alt="${siteConfig.author.name}" class="author-img">
              <span>Ditulis oleh <strong>${siteConfig.author.name}</strong></span>
            </div>
            <div class="meta-item">
              <i class="far fa-calendar-alt"></i>
              <span>${formatDate(post.date)}</span>
            </div>
            <div class="meta-item">
              <i class="far fa-clock"></i>
              <span>Estimasi ${readingTime} Menit Baca</span>
            </div>
          </div>
        </div>

        <div class="post-cover-wrapper">
          ${coverHtml}
        </div>

        <div class="post-layout-grid">
          <!-- Dynamic Table of Contents (Container) -->
          <div id="article-toc-box"></div>

          <!-- Parsed Body -->
          <div class="post-body" id="post-body">
            ${htmlContent}
          </div>
        </div>

        <div class="post-tags-container">
          ${tagListHtml}
        </div>
      </article>
    `;

    // Generate dynamic Table of Contents
    generateTableOfContents();

    // Apply Prism code highlighting
    if (window.Prism) {
      Prism.highlightAll();
    }

    // Set page tab title
    document.title = `${post.title} - ${siteConfig.siteName}`;
    
    // Scroll window to top
    window.scrollTo(0, 0);

  } catch (error) {
    console.error('Error rendering post:', error);
    contentDiv.innerHTML = `
      <div class="no-posts-msg">
        <i class="fas fa-unlink"></i>
        <h3>Artikel Gagal Dimuat</h3>
        <p>Terjadi kesalahan saat memuat isi postingan atau file <code>${post.filePath}</code> tidak ditemukan.</p>
        <a href="#/" class="read-more-btn" style="justify-content: center; margin-top: 15px;">
          <i class="fas fa-arrow-left"></i> Kembali ke Beranda
        </a>
      </div>
    `;
  }
}

// 3. Static Page View (e.g. About)
async function renderStaticPage(slug) {
  const contentDiv = document.getElementById('content');

  contentDiv.innerHTML = `
    <div class="post-detail-card loading-skeleton">
      <div class="skeleton-title skeleton-item" style="width: 40%"></div>
      <div class="skeleton-line skeleton-item"></div>
      <div class="skeleton-line skeleton-item"></div>
      <div class="skeleton-line-short skeleton-item"></div>
    </div>
  `;

  try {
    const filePath = `posts/${slug}.md`;
    const response = await fetch(filePath);
    if (!response.ok) throw new Error('Page file not found');
    const mdContent = await response.text();
    const htmlContent = marked.parse(mdContent);

    contentDiv.innerHTML = `
      <article class="post-detail-card">
        <div class="post-body">
          ${htmlContent}
        </div>
      </article>
    `;

    // Apply Prism code highlighting if page has code
    if (window.Prism) Prism.highlightAll();

    // Set page tab title
    const docTitle = slug.charAt(0).toUpperCase() + slug.slice(1);
    document.title = `${docTitle} - ${siteConfig.siteName}`;
    window.scrollTo(0, 0);

  } catch (error) {
    console.error('Error rendering static page:', error);
    renderNotFound();
  }
}

// 4. Not Found (404) View
function renderNotFound() {
  const contentDiv = document.getElementById('content');
  contentDiv.innerHTML = `
    <div class="no-posts-msg">
      <i class="fas fa-compass"></i>
      <h3>Halaman Tidak Ditemukan (404)</h3>
      <p>Alamat link atau artikel yang Anda cari tidak tersedia atau telah dihapus.</p>
      <a href="#/" class="read-more-btn" style="justify-content: center; margin-top: 15px;">
        <i class="fas fa-arrow-left"></i> Kembali ke Beranda
      </a>
    </div>
  `;
  document.title = `404 - ${siteConfig.siteName}`;
}

// --- Sidebar Widgets Builder ---

function renderSidebarWidgets(config, posts) {
  const sidebar = document.getElementById('sidebar-container');
  if (!sidebar) return;

  let sidebarHtml = '';

  // Widget 1: About Author
  if (config.widgets.aboutAuthor && config.author) {
    const socialsHtml = Object.entries(config.socials).map(([platform, url]) => {
      let iconClass = `fab fa-${platform}`;
      if (platform === 'twitter') iconClass = 'fab fa-twitter'; // fallback
      return `<a href="${url}" target="_blank" class="social-circle"><i class="${iconClass}"></i></a>`;
    }).join('');

    sidebarHtml += `
      <div class="widget widget-author">
        <img src="${config.author.avatar}" alt="${config.author.name}" class="widget-author-avatar">
        <h3 class="widget-author-name">${config.author.name}</h3>
        <p class="widget-author-bio">${config.author.bio}</p>
        <div class="widget-author-socials">
          ${socialsHtml}
        </div>
      </div>
    `;
  }

  // Widget 2: Recent Posts
  if (config.widgets.recentPosts && posts.length > 0) {
    const recentLimit = posts.slice(0, 4);
    const recentItemsHtml = recentLimit.map(post => {
      const thumbHtml = post.coverImage 
        ? `<img src="${post.coverImage}" class="widget-recent-thumb" alt="${post.title}">`
        : `<div class="widget-recent-thumb fallback-gradient" style="background: ${getSlugGradient(post.slug)}; font-size: 1rem;"><i class="far fa-edit"></i></div>`;

      return `
        <li class="widget-recent-item">
          ${thumbHtml}
          <div class="widget-recent-meta">
            <h4 class="widget-recent-title"><a href="#/post/${post.slug}">${post.title}</a></h4>
            <span class="widget-recent-date">${formatDate(post.date)}</span>
          </div>
        </li>
      `;
    }).join('');

    sidebarHtml += `
      <div class="widget">
        <h3 class="widget-title">Artikel Terbaru</h3>
        <ul class="widget-recent-list">
          ${recentItemsHtml}
        </ul>
      </div>
    `;
  }

  // Widget 3: Categories cloud
  if (config.widgets.categories) {
    const categoryCounts = {};
    posts.forEach(p => {
      categoryCounts[p.category] = (categoryCounts[p.category] || 0) + 1;
    });

    const categoryHtml = Object.entries(categoryCounts).map(([catName, count]) => `
      <li class="widget-categories-item">
        <a href="#/category/${encodeURIComponent(catName)}">
          <span>${catName}</span>
          <span class="category-count">${count}</span>
        </a>
      </li>
    `).join('');

    sidebarHtml += `
      <div class="widget">
        <h3 class="widget-title">Kategori</h3>
        <ul class="widget-categories-list">
          ${categoryHtml}
        </ul>
      </div>
    `;
  }

  // Widget 4: Tags cloud
  if (config.widgets.tags) {
    const tagsSet = new Set();
    posts.forEach(p => {
      p.tags.forEach(t => tagsSet.add(t));
    });

    const tagsCloudHtml = Array.from(tagsSet).map(tag => `
      <a href="#/tag/${encodeURIComponent(tag)}" class="widget-tag-item">#${tag}</a>
    `).join('');

    sidebarHtml += `
      <div class="widget">
        <h3 class="widget-title">Tag Populer</h3>
        <div class="widget-tags-cloud">
          ${tagsCloudHtml}
        </div>
      </div>
    `;
  }

  sidebar.innerHTML = sidebarHtml;
}

// --- Helper Functions ---

// 1. Generate Table of Contents dynamically for the post
function generateTableOfContents() {
  const postBody = document.getElementById('post-body');
  const tocBox = document.getElementById('article-toc-box');
  if (!postBody || !tocBox) return;

  const headings = postBody.querySelectorAll('h2, h3');
  if (headings.length === 0) {
    tocBox.innerHTML = '';
    return;
  }

  let tocHtml = `
    <nav class="article-toc">
      <div class="article-toc-title">
        <i class="fas fa-list-ul"></i>
        <span>Daftar Isi</span>
      </div>
      <ul>
  `;

  headings.forEach((heading, index) => {
    // Create unique ID for anchoring if not exists
    const headingText = heading.textContent;
    const cleanId = 'heading-' + index + '-' + headingText.toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-');
      
    heading.id = cleanId;

    const headingClass = heading.tagName.toLowerCase() === 'h3' ? 'toc-h3' : 'toc-h2';

    tocHtml += `
      <li class="${headingClass}">
        <a href="#${cleanId}"><i class="fas fa-chevron-right" style="font-size: 0.7em; margin-right: 5px; opacity: 0.6;"></i> ${headingText}</a>
      </li>
    `;
  });

  tocHtml += `
      </ul>
    </nav>
  `;

  tocBox.innerHTML = tocHtml;

  // Setup click intercept for smooth scroll within post
  tocBox.querySelectorAll('a').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = anchor.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        const offset = 90; // Header height offset + extra spacing
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// 2. Reading time calculator
function calculateReadingTime(text) {
  const wordsPerMinute = 200;
  const noOfWords = text.split(/\s+/).length;
  const minutes = noOfWords / wordsPerMinute;
  return Math.ceil(minutes);
}

// 3. Format Date to Indonesian Local Date
function formatDate(dateString) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  const date = new Date(dateString);
  return date.toLocaleDateString('id-ID', options);
}

// 4. Generate deterministic beautiful CSS gradients based on slug string
function getSlugGradient(slug) {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = slug.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue1 = Math.abs(hash % 360);
  const hue2 = (hue1 + 60) % 360;
  return `linear-gradient(135deg, hsl(${hue1}, 80%, 45%) 0%, hsl(${hue2}, 70%, 35%) 100%)`;
}

// 5. Debounce utility for real-time search input
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// 6. Update Reading Progress Bar
function updateReadingProgressBar() {
  const progressBar = document.getElementById('progress-bar');
  const postBody = document.getElementById('post-body');
  
  if (!progressBar) return;
  
  // Only update on post details pages where post-body exists
  if (!postBody) {
    progressBar.style.width = '0%';
    return;
  }
  
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  
  progressBar.style.width = scrolled + '%';
}

// 7. Utility to strip HTML tags
function stripHtml(html) {
  const tmp = document.createElement('DIV');
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || '';
}

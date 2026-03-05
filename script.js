// Sample Data
const posts = [
    { id: 1, title: "Mastering React Hooks in 2024", excerpt: "Learn how to effectively use React Hooks to build modern, efficient applications with best practices.", category: "Technology", author: "Sarah Chen", role: "Tech Lead", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah", image: "", date: "Dec 15, 2024", views: "12.4K", trending: true },
    { id: 2, title: "The Art of Minimalist Design", excerpt: "Discover principles of minimalist UI/UX design and how to apply them in modern applications.", category: "Design", author: "Mike Johnson", role: "Designer", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=mike", image: "", date: "Dec 14, 2024", views: "8.2K", trending: false },
    { id: 3, title: "Building Scalable APIs", excerpt: "Best practices for designing RESTful APIs that can handle millions of requests efficiently.", category: "Technology", author: "Alex Kim", role: "Backend Engineer", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=alex", image: "", date: "Dec 13, 2024", views: "15.1K", trending: true },
    { id: 4, title: "Startup Funding Guide 2024", excerpt: "Complete guide to securing venture capital funding for your startup in today's market.", category: "Business", author: "Emily Davis", role: "VC Partner", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emily", image: "", date: "Dec 12, 2024", views: "9.8K", trending: false },
    { id: 5, title: "Tokyo Remote Work Guide", excerpt: "Everything you need to know about working remotely from Tokyo, Japan.", category: "Business", author: "David Lee", role: "Digital Nomad", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=david", image: "", date: "Dec 11, 2024", views: "11.3K", trending: true },
    { id: 6, title: "Modern CSS Techniques", excerpt: "Advanced CSS features every frontend developer should master in 2024.", category: "Technology", author: "Lisa Park", role: "Frontend Lead", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=lisa", image: "", date: "Dec 10, 2024", views: "7.6K", trending: false }
];

const authors = [
    { id: 1, name: "Sarah Chen", role: "Tech Lead", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah", posts: 42, followers: "12.5K" },
    { id: 2, name: "Mike Johnson", role: "Designer", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=mike", posts: 38, followers: "10.2K" },
    { id: 3, name: "Alex Kim", role: "Backend Engineer", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=alex", posts: 29, followers: "8.7K" },
    { id: 4, name: "Emily Davis", role: "VC Partner", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emily", posts: 35, followers: "15.1K" }
];

// Placeholder image generator (fallback when imageGen is not available)
function getPlaceholderImage(index) {
    const colors = [
        ['6366f1', 'ec4899'],
        ['8b5cf6', 'ec4899'],
        ['10b981', '14b8a6'],
        ['f59e0b', 'ef4444'],
        ['06b6d4', '3b82f6'],
        ['f97316', 'eab308']
    ];
    const [color1, color2] = colors[index % colors.length];
    return `data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 400'><defs><linearGradient id='g${index}' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' stop-color='%23${color1}'/><stop offset='100%' stop-color='%23${color2}'/></linearGradient></defs><rect fill='url(%23g${index})' width='600' height='400'/></svg>`;
}

// Initialize Images
async function generateImages() {
    // Use placeholder images by default (imageGen may not be available)
    document.getElementById('heroMainImage').src = getPlaceholderImage(0);

    for (let i = 0; i < posts.length; i++) {
        posts[i].image = getPlaceholderImage(i + 1);
    }

    // Try to use imageGen if available
    if (typeof imageGen === 'function') {
        try {
            const heroImg = await imageGen({prompt: "Futuristic abstract digital art with glowing geometric shapes, purple pink blue gradient, professional editorial style, glass reflection"});
            document.getElementById('heroMainImage').src = heroImg;

            const prompts = [
                "React development code editor screen with syntax highlighting dark theme modern UI",
                "Minimalist geometric design shapes clean lines pastel colors flat layout composition",
                "Server infrastructure network connections blue lighting tech data center",
                "Business startup meeting boardroom city view financial planning strategy",
                "Tokyo skyline night neon lights cherry blossoms traditional meets modern japan",
                "CSS coding creative colorful brackets programming IDE interface modern"
            ];

            for (let i = 0; i < posts.length; i++) {
                const img = await imageGen({prompt: prompts[i % prompts.length]});
                posts[i].image = img;
            }
        } catch (error) {
            console.log('Using placeholder images:', error.message);
        }
    }

    // Trigger reveal animations
    setTimeout(() => {
        document.querySelectorAll('.reveal-img').forEach(el => el.classList.add('visible'));
    }, 500);

    renderArticles();
    renderAuthors();
}

// Render Articles
function renderArticles(filterCategory = '') {
    const grid = document.getElementById('articlesGrid');
    grid.innerHTML = '';

    let filteredPosts = posts;
    if (filterCategory) {
        filteredPosts = posts.filter(p => p.category.toLowerCase() === filterCategory.toLowerCase());
    }

    filteredPosts.forEach(post => {
        const card = document.createElement('article');
        card.className = 'glass-strong rounded-3xl overflow-hidden card-hover cursor-pointer';
        card.setAttribute('data-category', post.category.toLowerCase());
        card.innerHTML = `
            <div class="aspect-video overflow-hidden relative">
                <img src="${post.image}" alt="${post.title}" class="w-full h-full object-cover zoom-img">
                ${post.trending ? '<span class="absolute top-4 right-4 px-3 py-1 bg-red-500 text-white rounded-full text-xs font-bold flex items-center">🔥 Trending</span>' : ''}
            </div>
            <div class="p-6">
                <div class="flex items-center space-x-3 mb-4">
                    <span class="category-badge">${post.category}</span>
                    <span class="text-white-low text-xs">${post.date}</span>
                </div>
                <h3 class="font-playfair text-xl font-bold text-white-high mb-3 group-hover:text-purple-300 transition-colors">${post.title}</h3>
                <p class="text-white-medium text-sm mb-4 line-clamp-2">${post.excerpt}</p>
                <div class="flex items-center justify-between pt-4 border-t border-white/20">
                    <div class="flex items-center space-x-3">
                        <img src="${post.avatar}" alt="${post.author}" class="w-8 h-8 rounded-full avatar-glow">
                        <span class="text-white-medium text-sm">${post.author}</span>
                    </div>
                    <span class="text-white-low text-xs">👁 ${post.views}</span>
                </div>
            </div>
        `;
        card.addEventListener('click', () => openArticle(post.id));
        grid.appendChild(card);
    });
}

// Render Authors
function renderAuthors() {
    const grid = document.getElementById('authorsGrid');
    grid.innerHTML = '';

    authors.forEach(author => {
        const card = document.createElement('div');
        card.className = 'glass-strong rounded-3xl p-6 text-center card-hover';
        card.innerHTML = `
            <div class="relative w-24 h-24 mx-auto mb-4">
                <img src="${author.avatar}" alt="${author.name}" class="w-full h-full rounded-full object-cover avatar-glow">
            </div>
            <h4 class="font-bold text-white-high text-lg">${author.name}</h4>
            <p class="text-white-low text-sm uppercase tracking-wider mb-4">${author.role}</p>
            <div class="flex justify-center gap-6 text-sm">
                <div>
                    <p class="font-bold gradient-text">${author.posts}</p>
                    <p class="text-white-low">Articles</p>
                </div>
                <div>
                    <p class="font-bold gradient-text">${author.followers}</p>
                    <p class="text-white-low">Followers</p>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Open Article Modal
function openArticle(id) {
    const post = posts.find(p => p.id === id);
    if (!post) return;

    document.getElementById('modalImage').src = post.image;
    document.getElementById('modalCategory').textContent = post.category;
    document.getElementById('modalDate').textContent = post.date;
    document.getElementById('modalTitle').textContent = post.title;
    document.getElementById('modalAuthorAvatar').src = post.avatar;
    document.getElementById('modalAuthorName').textContent = post.author;
    document.getElementById('modalRole').textContent = post.role;

    document.getElementById('modalContent').innerHTML = `
        <p class="text-xl text-white-medium mb-8 leading-relaxed">${post.excerpt}</p>
        <blockquote class="border-l-4 border-purple-500 pl-6 italic text-white-medium my-8 text-lg">"${post.title.split(':')[0]}"</blockquote>
        <p class="mb-6 leading-relaxed">This comprehensive guide explores the key aspects of ${post.category.toLowerCase()} and provides actionable insights for practitioners.</p>
        <p class="mb-6 leading-relaxed">Throughout this article, you'll discover proven techniques used by industry leaders who have mastered these skills.</p>
    `;

    document.getElementById('articleModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Article Modal
function closeArticle() {
    document.getElementById('articleModal').classList.remove('active');
    document.body.style.overflow = '';
}

// Post Comment
function postComment() {
    const input = document.getElementById('commentInput');
    const text = input.value.trim();
    if (text) {
        showToast('✓', 'Comment posted successfully!');
        input.value = '';
    }
}

// Show Toast
function showToast(icon, message) {
    const toast = document.createElement('div');
    toast.className = 'fixed top-24 right-6 glass-strong rounded-xl p-4 flex items-center space-x-3 z-[100] animate-bounce';
    toast.innerHTML = `<span class="text-2xl">${icon}</span><p class="text-white-medium font-semibold">${message}</p>`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    generateImages();

    // Search Toggle
    document.getElementById('searchBtn').addEventListener('click', () => {
        document.getElementById('searchBar').classList.toggle('hidden');
    });

    // Search Functionality
    document.getElementById('searchInput').addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const cards = document.querySelectorAll('[data-category]');
        cards.forEach(card => {
            const title = card.querySelector('h3')?.textContent.toLowerCase();
            const excerpt = card.querySelector('p')?.textContent.toLowerCase();
            const display = (title.includes(query) || excerpt.includes(query)) ? '' : 'none';
            card.style.display = display;
        });
    });

    // Category Filter
    document.getElementById('categoryFilter').addEventListener('change', (e) => {
        renderArticles(e.target.value);
    });

    // Scroll Progress
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        document.getElementById('readProgress').style.width = `${scrollPercent}%`;
    });

    // Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            document.getElementById('searchBar').classList.remove('hidden');
            document.getElementById('searchInput').focus();
        }
        if (e.key === 'Escape') {
            closeArticle();
            document.getElementById('searchBar').classList.add('hidden');
        }
    });
});

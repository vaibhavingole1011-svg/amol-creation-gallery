const artworks = [
  { slug: 'gateway-at-golden-hour', title: 'Gateway at Golden Hour', category: 'mumbai', label: 'Mumbai', image: 'assets/gateway.jpg', alt: 'Gateway at Golden Hour, a painterly view of the Gateway of India and boats at sunset', description: 'A view of Mumbai’s waterfront, held in late light. This preview is a reference for the gallery layout; the authentic painting, its details and availability are confirmed directly with the artist.' },
  { slug: 'still-water-morning', title: 'Still Water, Morning', category: 'nature', label: 'Nature', image: 'assets/himalayan-valley.jpg', alt: 'Still Water, Morning, a quiet mountain valley painting preview', description: 'A quiet study of water, distance and morning light. This image is an illustrative gallery preview; confirm the original work, dimensions, medium and catalogue code with the artist.' },
  { slug: 'stone-and-lamp-light', title: 'Stone & Lamp Light', category: 'architecture', label: 'Architecture', image: 'assets/temple-courtyard.jpg', alt: 'Stone and Lamp Light, an Indian temple courtyard painting preview', description: 'An architectural study shaped by warm stone and measured shadow. This is a preview reference only; the authentic painting and its details are available directly from the artist.' },
  { slug: 'harbour-after-rain', title: 'Harbour After Rain', category: 'mumbai', label: 'Mumbai', image: 'assets/harbour-rain.jpg', alt: 'Harbour After Rain, an expressive Mumbai waterfront painting preview', description: 'An expressive waterfront scene after rain. The image supports the gallery layout; request confirmed artwork information and availability before making an order.' },
  { slug: 'quiet-presence', title: 'Quiet Presence', category: 'portraits', label: 'Portraits', image: 'assets/quiet-presence.jpg', alt: 'Quiet Presence, an elegant portrait painting preview', description: 'A portrait study of stillness and presence. This is an illustrative preview—final images, title, details and price are confirmed personally with the artist.' },
  { slug: 'path-to-the-sea', title: 'Path to the Sea', category: 'nature', label: 'Nature', image: 'assets/path-sea.jpg', alt: 'Path to the Sea, a quiet coastal path painting preview', description: 'A coastal path opening toward the water. The visual is a layout preview; contact the artist for authentic artwork details and availability.' }
];

const galleryGrid = document.querySelector('#gallery-grid');
const artworkDetail = document.querySelector('#artwork-detail');
const routes = document.querySelectorAll('.route');
const nav = document.querySelector('#main-nav');
const menuToggle = document.querySelector('.menu-toggle');

function artCard(artwork) {
  return `<a class="art-card" href="#art-${artwork.slug}" data-category="${artwork.category}">
    <img src="${artwork.image}" alt="${artwork.alt}">
    <span class="art-card-meta"><small>${artwork.label} · Original preview</small><strong>${artwork.title}</strong></span>
  </a>`;
}

function renderGallery() { galleryGrid.innerHTML = artworks.map(artCard).join(''); }

function renderArtwork(slug) {
  const art = artworks.find(item => item.slug === slug) || artworks[0];
  artworkDetail.innerHTML = `<figure><img src="${art.image}" alt="${art.alt}"><figcaption>Illustrative gallery preview</figcaption></figure>
    <div><p class="artwork-category">${art.label} · Original preview</p><h1>${art.title}</h1><p class="lede artwork-copy">${art.description}</p><p class="artwork-notice">No live price or availability is shown. This reference is not an offer to sell; confirm the original artwork directly with the artist.</p><a class="button button-dark" href="#contact">Enquire about this work <b>↗</b></a></div>`;
}

function setRoute() {
  const fragment = window.location.hash.replace('#', '') || 'home';
  const isArtwork = fragment.startsWith('art-');
  const routeName = isArtwork ? 'artwork' : fragment;
  routes.forEach(route => route.classList.toggle('is-active', route.dataset.route === routeName));
  if (isArtwork) renderArtwork(fragment.replace(/^art-/, ''));
  document.title = routeName === 'home' ? 'Amol Creation | Original Art Gallery' : `${routeName === 'artwork' ? 'Artwork' : routeName[0].toUpperCase() + routeName.slice(1)} | Amol Creation`;
  nav.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  window.scrollTo({ top: 0, behavior: 'instant' });
}

document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    document.querySelectorAll('.filter').forEach(item => item.classList.toggle('is-active', item === button));
    document.querySelectorAll('#gallery-grid .art-card').forEach(card => card.classList.toggle('is-hidden', filter !== 'all' && card.dataset.category !== filter));
  });
});

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelector('#enquiry-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const message = `Hello Amol Creation, I would like to enquire about an original painting.\n\nName: ${form.get('name')}\nPhone: ${form.get('phone')}\nDelivery address: ${form.get('address')}`;
  window.open(`https://wa.me/919322323277?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
});

renderGallery();
document.querySelector('#year').textContent = new Date().getFullYear();
window.addEventListener('hashchange', setRoute);
setRoute();

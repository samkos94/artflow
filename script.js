/* ============================================================
   0. INTERNATIONALISATION
============================================================ */

const TRANSLATIONS = {
  fr: {
    /* Nav */
    nav_gallery:'Galerie', nav_artists:'Artistes', nav_viz:'Visualiser',
    nav_about:"À propos", nav_contact:'Contact', nav_login:'Connexion',
    nav_signup:"S'inscrire", nav_logout:'Déconnexion',
    /* Hero */
    hero_tag:"Marketplace d'art abstrait · Print on Demand International",
    hero_title:"L'art <em>abstrait</em> chez vous, partout.",
    hero_sub:"Découvrez des œuvres d'artistes du monde entier, personnalisez votre commande et recevez-la en impression Fine Art directement chez vous.",
    hero_cta1:'Explorer la galerie', hero_cta2:'Visualiser chez moi',
    hero_delivery:'Livraison dans 42+ pays',
    hero_hover_collection:'Collection principale', hero_hover_discover:'Découvrir →',
    /* Comment ça marche */
    how_title:'De la sélection à votre mur',
    how_s1_title:'Explorez & Filtrez', how_s1_text:'Naviguez dans notre galerie de 15+ œuvres, filtrez par style, artiste ou palette de couleurs.',
    how_s2_title:'Personnalisez',      how_s2_text:'Choisissez votre format (4 tailles), votre type de cadre et visualisez le rendu en situation réelle.',
    how_s3_title:'Payez en sécurité', how_s3_text:'Paiement sécurisé SSL · Stripe · Visa / Mastercard / PayPal · Facture automatique.',
    how_s4_title:'Recevez chez vous', how_s4_text:'Impression Fine Art 320g, livraison sous emballage sécurisé en 5–12 jours partout dans le monde.',
    /* Galerie */
    featured_tag:'Sélection éditoriale', featured_title:"Œuvres à la une", featured_btn:'Voir tout →',
    testi_title:'Ils nous font confiance',
    gallery_tag:'Galerie complète', gallery_title:'Toutes les œuvres',
    gallery_sub:'15 œuvres originales de Malek Fassatoui, disponibles en impression Fine Art.',
    filter_all:'Tout', filter_geo:'Géométrique', filter_fluid:'Fluide', filter_mini:'Minimaliste', filter_expr:'Expressionniste',
    /* Carte œuvre */
    by_artist:'par', from_price:'À partir de', formats:'formats',
    see_artwork:'Voir', add_cart:'+ Panier',
    /* Modal produit */
    modal_abstract:'Art abstrait', modal_by:'par',
    modal_format_lbl:"Format d'impression", modal_frame_lbl:'Finition cadre',
    modal_vat:'TVA incluse',
    frame_none:'Sans cadre', frame_black:'Noir', frame_white:'Blanc',
    frame_oak:'Chêne', frame_silver:'Argent', frame_gold:'Or',
    meta_paper:'Papier Fine Art 320g', meta_inks:'Encres pigmentaires',
    meta_delivery:'Livraison 5–12 jours', meta_returns:'Retours 30 jours',
    modal_add:'Ajouter au panier', modal_order:'Commander directement',
    /* Panier */
    cart_empty:'Votre panier est vide.', cart_title:'Mon panier',
    cart_frame:'Cadre', cart_shipping:'Calculée à la commande',
    cart_subtotal_lbl:'Sous-total', cart_delivery_lbl:'Livraison',
    cart_total_lbl:'Total estimé', cart_pay:'Procéder au paiement →',
    cart_continue:'Continuer mes achats',
    /* Visualiseur */
    viz_title:"Visualisez l'œuvre chez vous",
    viz_sub:"Choisissez une œuvre, un format et un cadre. Voyez le résultat dans votre intérieur avant de commander.",
    viz_artwork:'Œuvre', viz_format:'Format', viz_frame:'Cadre', viz_total:'Total',
    viz_add:'Ajouter au panier', viz_order:'Commander maintenant',
    viz_note:'Simulation d\'environnement intérieur · Non contractuel',
    fine_art_note:'Papier Fine Art 320g · Encres pigmentaires archivales · Livraison mondiale sous 5–12 jours',
    /* À propos */
    about_tag:'Notre histoire', about_title:"Rendre l'art accessible au monde entier",
    /* Contact */
    contact_tag:'Nous contacter', contact_title:'Parlons-nous',
    contact_sub:'Une question, un projet, une envie de rejoindre la plateforme ? Notre équipe vous répond sous 24h.',
    btn_send:'Envoyer le message',
    contact_lbl_fname:'Prénom', contact_lbl_lname:'Nom', contact_lbl_email:'Email',
    contact_lbl_subject:'Sujet', contact_lbl_msg:'Message',
    contact_ph_fname:'Alexandre', contact_ph_lname:'Martin',
    contact_ph_email:'votre@email.com', contact_ph_msg:'Votre message…',
    contact_subj1:'Question commande', contact_subj2:'Rejoindre en tant qu\'artiste',
    contact_subj3:'Partenariat', contact_subj4:'Retour / SAV', contact_subj5:'Presse',
    /* Artistes */
    artists_tag:'Communauté mondiale', artists_title:'Nos artistes',
    artists_hero_sub:'Des créateurs soigneusement sélectionnés. 15 œuvres, un artiste d\'exception.',
    artist_spotlight_tag:'Artiste à la une',
    artist_works:'œuvres', artist_sales:'ventes', artist_rating:'note',
    artist_btn:'Voir ses œuvres →',
    all_artists_tag:'Tous les artistes', all_artists_title:'Notre communauté',
    /* Checkout */
    ck_step1:'1 · Livraison', ck_step2:'2 · Paiement', ck_step3:'3 · Confirmation',
    ck_delivery_title:'Informations de livraison',
    ck_payment_title:'Paiement sécurisé', ck_confirmed_title:'Commande confirmée !',
    ck_summary:'Récapitulatif', ck_shipping:'Livraison', ck_shipping_free:'Gratuite*',
    ck_total:'Total', ck_note:'*Livraison gratuite en Europe pour toute commande >75€',
    ck_btn_continue:'Continuer vers le paiement →', ck_btn_back:'← Retour',
    ck_lbl_fname:'Prénom', ck_lbl_lname:'Nom', ck_lbl_email:'Email',
    ck_lbl_addr:'Adresse', ck_lbl_city:'Ville', ck_lbl_zip:'Code postal', ck_lbl_country:'Pays',
    ck_pay_btn:'Payer', ck_pay_secure:'en sécurité',
    ck_confirm_email:'Un email de confirmation a été envoyé à',
    ck_confirm_ship:'Votre commande sera imprimée et expédiée sous 2–3 jours ouvrés.',
    ck_est_delivery:'Livraison estimée',
    /* Toast */
    toast_added:'✓ Ajouté au panier', toast_removed:'Retiré des favoris',
    toast_wished:'Ajouté aux favoris ♥', toast_empty:'Votre panier est vide',
    toast_disconnected:'Déconnecté.',
  },
  en: {
    nav_gallery:'Gallery', nav_artists:'Artists', nav_viz:'Visualize',
    nav_about:'About', nav_contact:'Contact', nav_login:'Login',
    nav_signup:'Sign Up', nav_logout:'Logout',
    hero_tag:'Abstract Art Marketplace · Print on Demand International',
    hero_title:'Abstract <em>art</em> delivered to you, everywhere.',
    hero_sub:'Discover artworks from artists around the world, customize your order and receive it as a Fine Art print delivered to your door.',
    hero_cta1:'Explore the gallery', hero_cta2:'Visualize at home',
    hero_delivery:'Delivery to 42+ countries',
    hero_hover_collection:'Main collection', hero_hover_discover:'Discover →',
    how_title:'From selection to your wall',
    how_s1_title:'Explore & Filter', how_s1_text:'Browse our gallery of 15+ artworks, filter by style, artist or color palette.',
    how_s2_title:'Customize',        how_s2_text:'Choose your format (4 sizes), frame type and preview the result in a real environment.',
    how_s3_title:'Secure Payment',   how_s3_text:'SSL secured payment · Stripe · Visa / Mastercard / PayPal · Automatic invoice.',
    how_s4_title:'Delivered to you', how_s4_text:'Fine Art 320g print, delivered in secure packaging within 5–12 days worldwide.',
    featured_tag:'Editorial selection', featured_title:'Featured artworks', featured_btn:'View all →',
    testi_title:'They trust us',
    gallery_tag:'Full gallery', gallery_title:'All artworks',
    gallery_sub:'15 original artworks by Malek Fassatoui, available as Fine Art prints.',
    filter_all:'All', filter_geo:'Geometric', filter_fluid:'Fluid', filter_mini:'Minimalist', filter_expr:'Expressionist',
    by_artist:'by', from_price:'From', formats:'formats',
    see_artwork:'View', add_cart:'+ Cart',
    modal_abstract:'Abstract Art', modal_by:'by',
    modal_format_lbl:'Print format', modal_frame_lbl:'Frame finish',
    modal_vat:'VAT included',
    frame_none:'No frame', frame_black:'Black', frame_white:'White',
    frame_oak:'Oak', frame_silver:'Silver', frame_gold:'Gold',
    meta_paper:'Fine Art 320g paper', meta_inks:'Pigment inks',
    meta_delivery:'Delivery 5–12 days', meta_returns:'30-day returns',
    modal_add:'Add to cart', modal_order:'Order directly',
    cart_empty:'Your cart is empty.', cart_title:'My cart',
    cart_frame:'Frame', cart_shipping:'Calculated at checkout',
    cart_subtotal_lbl:'Subtotal', cart_delivery_lbl:'Delivery',
    cart_total_lbl:'Estimated total', cart_pay:'Proceed to checkout →',
    cart_continue:'Continue shopping',
    viz_title:'Visualize the artwork at home',
    viz_sub:'Choose an artwork, a format and a frame. See the result in your interior before ordering.',
    viz_artwork:'Artwork', viz_format:'Format', viz_frame:'Frame', viz_total:'Total',
    viz_add:'Add to cart', viz_order:'Order now',
    viz_note:'Interior environment simulation · Not contractual',
    fine_art_note:'Fine Art 320g paper · Archival pigment inks · Worldwide delivery in 5–12 days',
    about_tag:'Our story', about_title:'Making art accessible to the world',
    contact_tag:'Contact us', contact_title:"Let's talk",
    contact_sub:'A question, a project, or want to join the platform? Our team will reply within 24h.',
    btn_send:'Send message',
    contact_lbl_fname:'First name', contact_lbl_lname:'Last name', contact_lbl_email:'Email',
    contact_lbl_subject:'Subject', contact_lbl_msg:'Message',
    contact_ph_fname:'Alexandre', contact_ph_lname:'Martin',
    contact_ph_email:'your@email.com', contact_ph_msg:'Your message…',
    contact_subj1:'Order question', contact_subj2:'Join as an artist',
    contact_subj3:'Partnership', contact_subj4:'Return / Support', contact_subj5:'Press',
    artists_tag:'Global community', artists_title:'Our artists',
    artists_hero_sub:'Carefully selected creators. 15 artworks, one exceptional artist.',
    artist_spotlight_tag:'Featured artist',
    artist_works:'artworks', artist_sales:'sales', artist_rating:'rating',
    artist_btn:'View artworks →',
    all_artists_tag:'All artists', all_artists_title:'Our community',
    ck_step1:'1 · Delivery', ck_step2:'2 · Payment', ck_step3:'3 · Confirmation',
    ck_delivery_title:'Delivery information',
    ck_payment_title:'Secure payment', ck_confirmed_title:'Order confirmed!',
    ck_summary:'Summary', ck_shipping:'Delivery', ck_shipping_free:'Free*',
    ck_total:'Total', ck_note:'*Free delivery in Europe for orders over €75',
    ck_btn_continue:'Continue to payment →', ck_btn_back:'← Back',
    ck_lbl_fname:'First name', ck_lbl_lname:'Last name', ck_lbl_email:'Email',
    ck_lbl_addr:'Address', ck_lbl_city:'City', ck_lbl_zip:'Postal code', ck_lbl_country:'Country',
    ck_pay_btn:'Pay', ck_pay_secure:'securely',
    ck_confirm_email:'A confirmation email has been sent to',
    ck_confirm_ship:'Your order will be printed and shipped within 2–3 business days.',
    ck_est_delivery:'Estimated delivery',
    toast_added:'✓ Added to cart', toast_removed:'Removed from favorites',
    toast_wished:'Added to favorites ♥', toast_empty:'Your cart is empty',
    toast_disconnected:'Logged out.',
  },
  es: {
    nav_gallery:'Galería', nav_artists:'Artistas', nav_viz:'Visualizar',
    nav_about:'Acerca de', nav_contact:'Contacto', nav_login:'Iniciar sesión',
    nav_signup:'Registrarse', nav_logout:'Cerrar sesión',
    hero_tag:'Marketplace de arte abstracto · Print on Demand Internacional',
    hero_title:'El arte <em>abstracto</em> en tu hogar, en todo el mundo.',
    hero_sub:'Descubre obras de artistas de todo el mundo, personaliza tu pedido y recíbelo como impresión Fine Art directamente en tu puerta.',
    hero_cta1:'Explorar la galería', hero_cta2:'Visualizar en casa',
    hero_delivery:'Entrega en 42+ países',
    hero_hover_collection:'Colección principal', hero_hover_discover:'Descubrir →',
    how_title:'De la selección a tu pared',
    how_s1_title:'Explora y Filtra', how_s1_text:'Navega por nuestra galería de 15+ obras, filtra por estilo, artista o paleta de colores.',
    how_s2_title:'Personaliza',      how_s2_text:'Elige tu formato (4 tamaños), tipo de marco y previsualiza el resultado en un entorno real.',
    how_s3_title:'Pago seguro',      how_s3_text:'Pago con SSL · Stripe · Visa / Mastercard / PayPal · Factura automática.',
    how_s4_title:'Recíbelo en casa', how_s4_text:'Impresión Fine Art 320g, entregada en embalaje seguro en 5–12 días en todo el mundo.',
    featured_tag:'Selección editorial', featured_title:'Obras destacadas', featured_btn:'Ver todo →',
    testi_title:'Confían en nosotros',
    gallery_tag:'Galería completa', gallery_title:'Todas las obras',
    gallery_sub:'15 obras originales de Malek Fassatoui, disponibles como impresiones Fine Art.',
    filter_all:'Todo', filter_geo:'Geométrico', filter_fluid:'Fluido', filter_mini:'Minimalista', filter_expr:'Expresionista',
    by_artist:'por', from_price:'Desde', formats:'formatos',
    see_artwork:'Ver', add_cart:'+ Carrito',
    modal_abstract:'Arte abstracto', modal_by:'por',
    modal_format_lbl:'Formato de impresión', modal_frame_lbl:'Acabado del marco',
    modal_vat:'IVA incluido',
    frame_none:'Sin marco', frame_black:'Negro', frame_white:'Blanco',
    frame_oak:'Roble', frame_silver:'Plata', frame_gold:'Oro',
    meta_paper:'Papel Fine Art 320g', meta_inks:'Tintas de pigmento',
    meta_delivery:'Entrega 5–12 días', meta_returns:'Devoluciones 30 días',
    modal_add:'Añadir al carrito', modal_order:'Pedir directamente',
    cart_empty:'Tu carrito está vacío.', cart_title:'Mi carrito',
    cart_frame:'Marco', cart_shipping:'Calculado al pagar',
    cart_subtotal_lbl:'Subtotal', cart_delivery_lbl:'Envío',
    cart_total_lbl:'Total estimado', cart_pay:'Proceder al pago →',
    cart_continue:'Seguir comprando',
    viz_title:'Visualiza la obra en tu hogar',
    viz_sub:'Elige una obra, un formato y un marco. Mira el resultado en tu interior antes de pedir.',
    viz_artwork:'Obra', viz_format:'Formato', viz_frame:'Marco', viz_total:'Total',
    viz_add:'Añadir al carrito', viz_order:'Pedir ahora',
    viz_note:'Simulación de entorno interior · No contractual',
    fine_art_note:'Papel Fine Art 320g · Tintas de pigmento archival · Entrega mundial en 5–12 días',
    about_tag:'Nuestra historia', about_title:'Hacer el arte accesible a todo el mundo',
    contact_tag:'Contáctanos', contact_title:'Hablemos',
    contact_sub:'¿Una pregunta, un proyecto o quieres unirte a la plataforma? Nuestro equipo te responderá en 24h.',
    btn_send:'Enviar mensaje',
    contact_lbl_fname:'Nombre', contact_lbl_lname:'Apellido', contact_lbl_email:'Email',
    contact_lbl_subject:'Asunto', contact_lbl_msg:'Mensaje',
    contact_ph_fname:'Alexandre', contact_ph_lname:'Martin',
    contact_ph_email:'tu@email.com', contact_ph_msg:'Tu mensaje…',
    contact_subj1:'Pregunta sobre pedido', contact_subj2:'Unirse como artista',
    contact_subj3:'Colaboración', contact_subj4:'Devolución / Soporte', contact_subj5:'Prensa',
    artists_tag:'Comunidad global', artists_title:'Nuestros artistas',
    artists_hero_sub:'Creadores cuidadosamente seleccionados. 15 obras, un artista excepcional.',
    artist_spotlight_tag:'Artista destacado',
    artist_works:'obras', artist_sales:'ventas', artist_rating:'valoración',
    artist_btn:'Ver obras →',
    all_artists_tag:'Todos los artistas', all_artists_title:'Nuestra comunidad',
    ck_step1:'1 · Envío', ck_step2:'2 · Pago', ck_step3:'3 · Confirmación',
    ck_delivery_title:'Información de envío',
    ck_payment_title:'Pago seguro', ck_confirmed_title:'¡Pedido confirmado!',
    ck_summary:'Resumen', ck_shipping:'Envío', ck_shipping_free:'Gratis*',
    ck_total:'Total', ck_note:'*Envío gratis en Europa para pedidos >75€',
    ck_btn_continue:'Continuar al pago →', ck_btn_back:'← Volver',
    ck_lbl_fname:'Nombre', ck_lbl_lname:'Apellido', ck_lbl_email:'Email',
    ck_lbl_addr:'Dirección', ck_lbl_city:'Ciudad', ck_lbl_zip:'Código postal', ck_lbl_country:'País',
    ck_pay_btn:'Pagar', ck_pay_secure:'con seguridad',
    ck_confirm_email:'Se ha enviado un email de confirmación a',
    ck_confirm_ship:'Tu pedido será impreso y enviado en 2–3 días laborables.',
    ck_est_delivery:'Entrega estimada',
    toast_added:'✓ Añadido al carrito', toast_removed:'Eliminado de favoritos',
    toast_wished:'Añadido a favoritos ♥', toast_empty:'Tu carrito está vacío',
    toast_disconnected:'Sesión cerrada.',
  }
};

let currentLang = 'fr';

function t(key) {
  return (TRANSLATIONS[currentLang] || TRANSLATIONS.fr)[key] || key;
}

function setLang(lang) {
  currentLang = lang;
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const val = t(key);
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = val;
    else el.innerHTML = val;
  });
  // Re-render all dynamic sections
  renderGallery(document.getElementById('homeGallery'), ARTWORKS.slice(0, 6));
  renderGallery(document.getElementById('fullGallery'), ARTWORKS);
  renderArtists();
  updateCart();
  // Re-render checkout if open
  if (document.getElementById('checkoutModal').classList.contains('open')) renderCkStep();
  // Re-render modal if open
  if (currentArt && document.getElementById('productModal').classList.contains('open')) {
    document.getElementById('modalBody').innerHTML = buildModalBody(currentArt);
    updateModalPrice();
  }
}


/* ============================================================
   ARTFLOW — Logique JavaScript principale
   Structure :
   0.  Internationalisation (FR / EN / ES)
   1.  Données (œuvres & artistes)
   2.  Affichage des images
   3.  État global de l'application
   4.  Persistance (sessionStorage)
   5.  Navigation entre pages
   6.  Galerie (rendu & filtres)
   7.  Modal produit (fiche œuvre)
   8.  Panier
   9.  Authentification (connexion / inscription)
   10. Paiement (checkout 3 étapes)
   11. Visualiseur
   12. Page Artistes
   13. Dashboard
   14. Page Contact
   15. Toast (notifications)
   16. Initialisation
============================================================ */


/* ============================================================
   1. DONNÉES
   - ARTWORKS : catalogue des 8 œuvres disponibles
   - ARTISTS  : liste des 8 artistes de la plateforme
============================================================ */

const ARTWORKS = [
  {
    id: 1,
    title: 'Vibration of Emotions #1',
    artist: 'Malek Fassatoui',
    origin: 'Tunisie',
    style: 'expressionist',
    basePrice: 89,
    img: 'images/vib-em-1.jpeg',
    desc: "Première œuvre de la série emblématique — une explosion chromatique qui traduit l'intensité des émotions à travers la matière et la couleur.",
    formats: ['30×40', '40×50', '50×70', '60×80']
  },
  {
    id: 2,
    title: 'Vibration of Emotions #2',
    artist: 'Malek Fassatoui',
    origin: 'Tunisie',
    style: 'expressionist',
    basePrice: 89,
    img: 'images/vib-em-2.jpeg',
    desc: "La couleur comme langage universel. Malek explore la tension entre chaos et harmonie dans cette composition envoûtante.",
    formats: ['30×40', '40×50', '50×70', '60×80']
  },
  {
    id: 3,
    title: 'Vibration of Emotions #3',
    artist: 'Malek Fassatoui',
    origin: 'Tunisie',
    style: 'expressionist',
    basePrice: 99,
    img: 'images/vib-em-3.jpeg',
    desc: "Strates de pigments superposés révélant la profondeur de l'inconscient. Une œuvre qui vibre et pulse sous le regard.",
    formats: ['40×50', '50×70', '60×80']
  },
  {
    id: 4,
    title: 'Vibration of Emotions #4',
    artist: 'Malek Fassatoui',
    origin: 'Tunisie',
    style: 'expressionist',
    basePrice: 89,
    img: 'images/vib-em-4.jpeg',
    desc: "Un dialogue entre lumière et ombre, entre silence et fracas. La quatrième vibration d'une série qui explore l'âme humaine.",
    formats: ['30×40', '40×50', '50×70', '60×80']
  },
  {
    id: 5,
    title: 'Vibration of Emotions #5',
    artist: 'Malek Fassatoui',
    origin: 'Tunisie',
    style: 'expressionist',
    basePrice: 109,
    img: 'images/vib-em-5.jpeg',
    desc: "L'énergie brute de la toile révèle une sensibilité exacerbée. Pigments digitaux travaillés en couches pour un rendu museum-grade.",
    formats: ['40×50', '50×70', '60×80', '80×100']
  },
  {
    id: 6,
    title: 'Vibration of Emotions #6',
    artist: 'Malek Fassatoui',
    origin: 'Tunisie',
    style: 'expressionist',
    basePrice: 99,
    img: 'images/vib-em-6.jpeg',
    desc: "Harmonie des contrastes — le froid et le chaud, l'agitation et le repos coexistent dans un équilibre magistral.",
    formats: ['40×50', '50×70', '60×80']
  },
  {
    id: 7,
    title: 'Vibration of Emotions #7',
    artist: 'Malek Fassatoui',
    origin: 'Tunisie',
    style: 'expressionist',
    basePrice: 99,
    img: 'images/vib-em-7.jpeg',
    desc: "Une composition où les formes se dissolvent dans la couleur, invitant le spectateur à une contemplation profonde et personnelle.",
    formats: ['40×50', '50×70', '60×80']
  },
  {
    id: 8,
    title: 'Vibration of Emotions #8',
    artist: 'Malek Fassatoui',
    origin: 'Tunisie',
    style: 'expressionist',
    basePrice: 119,
    img: 'images/vib-em-8.png',
    desc: "La huitième vibration marque un tournant dans la série — une œuvre monumentale aux textures riches et aux tonalités profondes.",
    formats: ['50×70', '60×80', '80×100']
  },
  {
    id: 9,
    title: 'Vibration of Emotions #9',
    artist: 'Malek Fassatoui',
    origin: 'Tunisie',
    style: 'expressionist',
    basePrice: 109,
    img: 'images/vib-em-9.jpeg',
    desc: "L'avant-dernière œuvre de la série principale — une méditation visuelle sur le passage du temps et la transformation intérieure.",
    formats: ['40×50', '50×70', '60×80']
  },
  {
    id: 10,
    title: 'Vibration of Emotions #10',
    artist: 'Malek Fassatoui',
    origin: 'Tunisie',
    style: 'expressionist',
    basePrice: 129,
    img: 'images/vib-em-10.jpeg',
    desc: "L'apothéose de la série. Dix vibrations, dix états de l'âme — cette œuvre finale rassemble l'énergie de toute la collection.",
    formats: ['50×70', '60×80', '80×100']
  },
  {
    id: 11,
    title: 'A Moment of Serenity',
    artist: 'Malek Fassatoui',
    origin: 'Tunisie',
    style: 'minimalist',
    basePrice: 79,
    img: 'images/a-moment-of-serenity.jpeg',
    desc: "Un souffle de calme absolu. Cette œuvre invite au recueillement et à la plénitude, avec une palette douce et une composition apaisante.",
    formats: ['30×40', '40×50', '50×70']
  },
  {
    id: 12,
    title: 'Echoes of Thought',
    artist: 'Malek Fassatoui',
    origin: 'Tunisie',
    style: 'fluid',
    basePrice: 99,
    img: 'images/echoes-of-thought-1.jpeg',
    desc: "Les pensées laissent des traces. Malek capture l'écho des idées fugaces dans une composition fluide et méditative aux teintes profondes.",
    formats: ['40×50', '50×70', '60×80']
  },
  {
    id: 13,
    title: 'Fragmented Dreams #1',
    artist: 'Malek Fassatoui',
    origin: 'Tunisie',
    style: 'geometric',
    basePrice: 89,
    img: 'images/fragmented-dreams-1.jpeg',
    desc: "Les rêves se fragmentent à l'aube. Une exploration géométrique de l'inconscient nocturne, entre brisures et reconstructions.",
    formats: ['30×40', '40×50', '50×70', '60×80']
  },
  {
    id: 14,
    title: 'Fragmented Dreams #2',
    artist: 'Malek Fassatoui',
    origin: 'Tunisie',
    style: 'geometric',
    basePrice: 89,
    img: 'images/fragmented-dreams-2.jpeg',
    desc: "La suite des rêves fragmentés — plus sombre, plus structurée, comme si la raison tentait d'ordonner le chaos du sommeil.",
    formats: ['30×40', '40×50', '50×70', '60×80']
  },
  {
    id: 15,
    title: 'Glimmer of Hope',
    artist: 'Malek Fassatoui',
    origin: 'Tunisie',
    style: 'fluid',
    basePrice: 99,
    img: 'images/glimmer-of-hope-1.jpeg',
    desc: "Une lueur dans l'obscurité. Cette œuvre lumineuse symbolise la résilience et l'espoir qui persiste même dans les moments les plus sombres.",
    formats: ['40×50', '50×70', '60×80']
  },
  {
    id: 16,
    title: 'Nebula',
    artist: 'Lena Moreau',
    origin: 'Paris, France',
    style: 'fluid',
    basePrice: 119,
    img: 'images/nebula.svg',
    desc: "Une explosion cosmique figée sur toile. Lena capture l'infinité de l'univers dans une composition fluide aux tonalités violettes, magenta et dorées — comme si la nuit elle-même prenait vie.",
    formats: ['40×50', '50×70', '60×80', '80×100']
  },
  {
    id: 17,
    title: 'Grid Study #4',
    artist: 'Jonas Weiss',
    origin: 'Berlin, Allemagne',
    style: 'geometric',
    basePrice: 89,
    img: 'images/grid-study-4.svg',
    desc: "Une étude rigoureuse des structures géométriques dans l'obscurité. Jonas explore comment les lignes d'or et les volumes bleu nuit créent une tension visuelle entre ordre et mystère.",
    formats: ['30×40', '40×50', '50×70', '60×80']
  },
  {
    id: 18,
    title: 'Strata I',
    artist: 'Mei Chen',
    origin: 'Shanghai, Chine',
    style: 'expressionist',
    basePrice: 109,
    img: 'images/strata-i.svg',
    desc: "Les couches géologiques du temps. Mei Chen superpose les teintes ocre, terracotta et or brûlé dans une œuvre qui évoque à la fois la terre primaire et la peinture ancienne.",
    formats: ['40×50', '50×70', '60×80']
  },
  {
    id: 19,
    title: 'Ocean Memory',
    artist: 'Amara Diallo',
    origin: 'Dakar, Sénégal',
    style: 'fluid',
    basePrice: 99,
    img: 'images/ocean-memory.svg',
    desc: "La mer comme mémoire collective. Amara Diallo plonge le regard dans des profondeurs marines abstraites aux bleus intenses et aux teintes turquoise lumineuses, entre calme et mouvement.",
    formats: ['40×50', '50×70', '60×80']
  },
  {
    id: 20,
    title: 'Void',
    artist: 'Ivan Petrov',
    origin: 'Moscou, Russie',
    style: 'minimalist',
    basePrice: 89,
    img: 'images/void.svg',
    desc: "Le vide comme sujet. Ivan Petrov réduit la peinture à son essence la plus pure — un cercle sombre dans l'obscurité, chargé d'une présence silencieuse et hypnotique.",
    formats: ['30×40', '40×50', '50×70', '60×80']
  },
  {
    id: 21,
    title: 'Kinesis II',
    artist: 'Park Ji-ho',
    origin: 'Séoul, Corée du Sud',
    style: 'expressionist',
    basePrice: 129,
    img: 'images/kinesis-ii.svg',
    desc: "L'énergie en mouvement, figée dans l'instant. Ji-ho capture la force cinétique du feu et de la passion dans une œuvre corail, orange et magenta d'une intensité saisissante.",
    formats: ['50×70', '60×80', '80×100']
  },
];

const ARTISTS = [
  { name: 'Malek Fassatoui', origin: 'Tunis, Tunisie',          works: 15, sales: 487, color: '#3c2a1a', style: 'expressionist' },
  { name: 'Lena Moreau',     origin: 'Paris, France',            works: 8,  sales: 213, color: '#3a1a4a', style: 'fluid' },
  { name: 'Jonas Weiss',     origin: 'Berlin, Allemagne',        works: 11, sales: 178, color: '#0d1a2e', style: 'geometric' },
  { name: 'Mei Chen',        origin: 'Shanghai, Chine',          works: 9,  sales: 304, color: '#4a2810', style: 'expressionist' },
  { name: 'Amara Diallo',    origin: 'Dakar, Sénégal',           works: 7,  sales: 156, color: '#02264a', style: 'fluid' },
  { name: 'Ivan Petrov',     origin: 'Moscou, Russie',           works: 6,  sales: 89,  color: '#111111', style: 'minimalist' },
  { name: 'Park Ji-ho',      origin: 'Séoul, Corée du Sud',      works: 10, sales: 241, color: '#2a0c00', style: 'expressionist' },
];

// Commandes de démonstration (affichées dans le dashboard)
const DEMO_ORDERS = [
  { id: 'AF-284710', title: 'Vibration of Emotions #5', format: '50×70 cm', frame: 'Noir',  price: 139, date: '12/05/2025', status: 'delivered'  },
  { id: 'AF-271844', title: 'Glimmer of Hope',          format: '40×50 cm', frame: 'Chêne', price: 121, date: '28/04/2025', status: 'shipped'     },
  { id: 'AF-263901', title: 'Echoes of Thought',        format: '60×80 cm', frame: 'Or',    price: 179, date: '10/04/2025', status: 'processing'  },
];

// Comptes de démonstration pré-chargés
const DEMO_ACCOUNTS = [
  { email: 'client@demo.com',  password: 'demo1234', firstName: 'Sophie', lastName: 'Martin', type: 'client' },
  { email: 'artiste@demo.com', password: 'demo1234', firstName: 'Lena',   lastName: 'Moreau', type: 'artist' },
];


/* ============================================================
   2. AFFICHAGE DES ŒUVRES
   Retourne un élément <img> pointant vers le fichier images/
============================================================ */

function artImg(id, cls = '') {
  const art = ARTWORKS.find(a => a.id === id);
  if (!art) return '';
  return `<img src="${art.img}" alt="${art.title}" class="art-real-img${cls ? ' ' + cls : ''}" loading="lazy">`;
}


/* ============================================================
   3. ÉTAT GLOBAL DE L'APPLICATION
============================================================ */

let currentUser   = null;   // Utilisateur connecté (ou null)
let cart          = [];     // Articles dans le panier
let wishlist      = [];     // IDs des œuvres favorites
let currentFilter = 'all';  // Filtre actif de la galerie

// Visualiseur
let vizArtIdx = 0;
let vizSize   = { w: 200, h: 250, label: '40×50 cm', price: 89 };
let vizFrame  = { color: '#2a2a2a', label: 'Noir' };

// Modal produit
let selectedFormat = null;
let selectedFrame  = 'Noir';
let currentArt     = null;

// Checkout
let ckStep = 1;
let ckData = {};

// Variables pour les onglets auth
let authTabMode = 'login';
let signupType  = 'client';


/* ============================================================
   4. PERSISTANCE (sessionStorage)
   Les données sont sauvegardées pendant la session du navigateur.
============================================================ */

function loadState() {
  try {
    const u = sessionStorage.getItem('af_user');
    if (u) { currentUser = JSON.parse(u); updateNavUser(); }

    const c = sessionStorage.getItem('af_cart');
    if (c) { cart = JSON.parse(c); updateCart(); }

    const w = sessionStorage.getItem('af_wish');
    if (w) wishlist = JSON.parse(w);
  } catch (e) { /* Ignore les erreurs de parsing */ }
}

function saveState() {
  try {
    if (currentUser) sessionStorage.setItem('af_user', JSON.stringify(currentUser));
    sessionStorage.setItem('af_cart', JSON.stringify(cart));
    sessionStorage.setItem('af_wish', JSON.stringify(wishlist));
  } catch (e) {}
}


/* ============================================================
   5. NAVIGATION ENTRE PAGES
   Le site est une SPA (Single Page Application) :
   une seule page HTML, plusieurs "vues" via CSS .active
============================================================ */

function goPage(id) {
  // Fermer le menu mobile si ouvert
  closeMobileMenu();

  // Masquer toutes les pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Afficher la page demandée
  document.getElementById('page-' + id).classList.add('active');

  // Mettre à jour le lien actif dans la nav
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  const navLink = document.getElementById('nl-' + id);
  if (navLink) navLink.classList.add('active');

  // Remonter en haut de page
  window.scrollTo(0, 0);

  // Actions spécifiques selon la page
  if (id === 'dashboard') {
    if (!currentUser) { openAuth('login'); return; }
    renderDashboard();
  }
  if (id === 'gallery') renderGallery(document.getElementById('fullGallery'), ARTWORKS);
  if (id === 'artists') renderArtists();
}


/* ============================================================
   6. GALERIE
============================================================ */

/**
 * Génère le HTML d'une carte d'œuvre.
 * @param {Object} art  - L'objet œuvre
 * @param {string} grid - Identifiant de la grille (pour les IDs uniques)
 */
function artCardHTML(art, grid) {
  const isWished = wishlist.includes(art.id);
  return `
    <div class="art-card" data-id="${art.id}">
      <div class="art-img">
        ${artImg(art.id)}
        <div class="art-overlay">
          <button class="ov-btn" onclick="event.stopPropagation(); openProductModal(${art.id})">${t('see_artwork')}</button>
          <button class="ov-btn" onclick="event.stopPropagation(); quickAdd(${art.id})">${t('add_cart')}</button>
        </div>
      </div>
      <div class="art-info">
        <div class="art-title">${art.title}</div>
        <div class="art-artist">${t('by_artist')} ${art.artist} · ${art.origin}</div>
        <div class="art-footer">
          <div>
            <div class="art-price">${t('from_price')} ${art.basePrice}€</div>
            <div class="art-formats">${art.formats.length} ${t('formats')}</div>
          </div>
          <button
            class="wish-btn ${isWished ? 'on' : ''}"
            id="wb-${art.id}-${grid}"
            onclick="event.stopPropagation(); toggleWish(${art.id}, '${grid}')">
            ${isWished ? '♥' : '♡'}
          </button>
        </div>
      </div>
    </div>`;
}

/**
 * Affiche les œuvres dans un conteneur, en appliquant le filtre courant.
 * @param {HTMLElement} el   - Conteneur de la grille
 * @param {Array}       arts - Liste des œuvres à afficher
 */
function renderGallery(el, arts) {
  if (!el) return;
  const filtered = currentFilter === 'all' ? arts : arts.filter(a => a.style === currentFilter);
  el.innerHTML = filtered.map(a => artCardHTML(a, 'full')).join('');
}

/**
 * Change le filtre actif et re-rend la galerie.
 * @param {HTMLElement|null} btn - Bouton cliqué (peut être null si appelé programmatiquement)
 * @param {string}           f   - Valeur du filtre ('all', 'geometric', 'fluid'…)
 */
function setFilter(btn, f) {
  if (btn) {
    document.querySelectorAll('#galleryFilters .filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  currentFilter = f;
  renderGallery(document.getElementById('fullGallery'), ARTWORKS);
}

/**
 * Ajoute ou retire une œuvre des favoris.
 */
function toggleWish(id, grid = '') {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(x => x !== id);
    showToast(t('toast_removed'));
  } else {
    wishlist.push(id);
    showToast(t('toast_wished'));
  }
  // Mettre à jour tous les boutons favoris liés à cette œuvre
  document.querySelectorAll(`[id^="wb-${id}"]`).forEach(b => {
    b.textContent = wishlist.includes(id) ? '♥' : '♡';
    b.classList.toggle('on', wishlist.includes(id));
  });
  saveState();
}


/* ============================================================
   7. MODAL PRODUIT
   Fiche complète d'une œuvre avec sélection du format et du cadre.
============================================================ */

function openProductModal(id) {
  const art = ARTWORKS.find(a => a.id === id);
  if (!art) return;

  currentArt     = art;
  selectedFormat = art.formats[1] || art.formats[0]; // Format par défaut : le 2e
  selectedFrame  = 'Noir';

  document.getElementById('modalSvgWrap').innerHTML = artImg(id, 'modal-artwork-img');
  document.getElementById('modalBody').innerHTML    = buildModalBody(art);
  document.getElementById('productModal').classList.add('open');
  updateModalPrice();
}

/**
 * Génère le HTML du contenu de la modal produit.
 */
function buildModalBody(art) {
  const frameKeys = ['frame_none','frame_black','frame_white','frame_oak','frame_silver','frame_gold'];
  const frameInternal = ['Sans cadre','Noir','Blanc','Chêne','Argent','Or'];
  return `
    <div class="modal-tag">${t('modal_abstract')} · ${art.style}</div>
    <div class="modal-title">${art.title}</div>
    <div class="modal-artist-line">${t('modal_by')} <strong>${art.artist}</strong> · ${art.origin}</div>
    <div class="modal-desc">${art.desc}</div>

    <div class="opt-label">${t('modal_format_lbl')}</div>
    <div class="opts" id="fmtOpts">
      ${art.formats.map((f, i) => `<button class="opt-chip${i === 1 ? ' sel' : ''}" onclick="selectFmt(this, '${f}')">${f} cm</button>`).join('')}
    </div>

    <div class="opt-label">${t('modal_frame_lbl')}</div>
    <div class="opts" id="frameOpts">
      ${frameKeys.map((k, i) => `<button class="opt-chip${i === 1 ? ' sel' : ''}" onclick="selectFrameOpt(this, '${frameInternal[i]}')">${t(k)}</button>`).join('')}
    </div>

    <div class="price-big" id="modalPriceDisplay">— <small>${t('modal_vat')}</small></div>

    <div class="modal-meta">
      <div class="meta-item">${t('meta_paper')}</div>
      <div class="meta-item">${t('meta_inks')}</div>
      <div class="meta-item">${t('meta_delivery')}</div>
      <div class="meta-item">${t('meta_returns')}</div>
    </div>

    <button class="btn btn-black btn-full" onclick="addToCartFromModal()">${t('modal_add')}</button>
    <button class="btn btn-outline btn-full" style="margin-top:.5rem" onclick="addToCartFromModal(true)">${t('modal_order')}</button>`;
}

/** Sélectionne un format dans la modal. */
function selectFmt(btn, f) {
  document.querySelectorAll('#fmtOpts .opt-chip').forEach(b => b.classList.remove('sel'));
  btn.classList.add('sel');
  selectedFormat = f;
  updateModalPrice();
}

/** Sélectionne une finition de cadre dans la modal. */
function selectFrameOpt(btn, fr) {
  document.querySelectorAll('#frameOpts .opt-chip').forEach(b => b.classList.remove('sel'));
  btn.classList.add('sel');
  selectedFrame = fr;

  // Met à jour l'aperçu du cadre sur l'image
  const colors = { 'Noir': '#2a2a2a', 'Blanc': '#f8f5f0', 'Chêne': '#8b6914', 'Argent': '#c0c0c0', 'Or': '#c9a84c' };
  const preview = document.querySelector('.modal-frame-preview');
  if (preview) {
    preview.style.border = colors[fr] ? `10px solid ${colors[fr]}` : 'none';
  }
  updateModalPrice();
}

/**
 * Calcule le prix d'une œuvre selon le format et le cadre sélectionnés.
 * Logique : prix de base + supplément format (par palier) + supplément cadre
 */
function calcPrice(art, fmt, frame) {
  const idx      = art.formats.indexOf(fmt);
  const fmtAdd   = Math.max(0, idx) * 25; // +25€ par palier de format
  const frameAdd = { 'Sans cadre': 0, 'Noir': 20, 'Blanc': 18, 'Chêne': 22, 'Argent': 25, 'Or': 30 }[frame] ?? 20;
  return art.basePrice + fmtAdd + frameAdd;
}

/** Met à jour l'affichage du prix dans la modal. */
function updateModalPrice() {
  if (!currentArt) return;
  const p = calcPrice(currentArt, selectedFormat, selectedFrame);
  document.getElementById('modalPriceDisplay').innerHTML = `${p}€ <small>${t('modal_vat')}</small>`;
}

/**
 * Ajoute l'œuvre configurée au panier depuis la modal.
 * @param {boolean} direct - Si true, ouvre le checkout directement
 */
function addToCartFromModal(direct = false) {
  const p = calcPrice(currentArt, selectedFormat, selectedFrame);
  cart.push({
    id:     currentArt.id,
    title:  currentArt.title,
    artist: currentArt.artist,
    format: selectedFormat,
    frame:  selectedFrame,
    price:  p,
    img:    currentArt.img
  });
  updateCart();
  saveState();
  document.getElementById('productModal').classList.remove('open');
  showToast(t('toast_added'));
  if (direct) setTimeout(openCheckout, 200);
  else openCartPanel();
}

/** Ajout rapide au panier (format par défaut, cadre noir). */
function quickAdd(id) {
  const art = ARTWORKS.find(a => a.id === id);
  const p   = calcPrice(art, art.formats[0], 'Noir');
  cart.push({ id, title: art.title, artist: art.artist, format: art.formats[0], frame: 'Noir', price: p, img: art.img });
  updateCart();
  saveState();
  showToast(t('toast_added'));
}

/** Ferme la modal si l'utilisateur clique en dehors. */
function closeProductModal(e) {
  if (e.target === document.getElementById('productModal')) closeProductModalDirect();
}
function closeProductModalDirect() {
  document.getElementById('productModal').classList.remove('open');
}


/* ============================================================
   8. PANIER
============================================================ */

/** Met à jour l'affichage du panier (badge nav + liste + totaux). */
function updateCart() {
  const total = cart.reduce((s, i) => s + i.price, 0);

  document.getElementById('cartBadge').textContent    = cart.length;
  document.getElementById('cartSubtotal').textContent = total + '€';
  document.getElementById('cartTotalAmt').textContent = total + '€';

  const list = document.getElementById('cartItemsList');
  if (cart.length === 0) {
    list.innerHTML = `<p style="text-align:center;color:var(--mid);font-size:.85rem;margin-top:3rem">${t('cart_empty')}</p>`;
    return;
  }

  list.innerHTML = cart.map((item, i) => `
    <div class="cart-item">
      <div class="cart-thumb"><img src="${item.img}" alt="${item.title}" style="width:100%;height:100%;object-fit:cover"></div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.title}</div>
        <div class="cart-item-meta">${item.format} cm · ${t('cart_frame')} ${item.frame}</div>
        <div class="cart-item-price">${item.price}€</div>
      </div>
      <button class="cart-rm" onclick="removeCartItem(${i})">✕</button>
    </div>`).join('');
}

/** Supprime un article du panier par son index. */
function removeCartItem(i) {
  cart.splice(i, 1);
  updateCart();
  saveState();
}

/** Ouvre/ferme le panneau panier. */
function toggleCart() {
  document.getElementById('cartPanel').classList.toggle('open');
  document.getElementById('overlayBg').classList.toggle('open');
}

/** Ouvre le panneau panier. */
function openCartPanel() {
  document.getElementById('cartPanel').classList.add('open');
  document.getElementById('overlayBg').classList.add('open');
}


/* ============================================================
   9. AUTHENTIFICATION
============================================================ */

/** Ouvre la modal d'auth sur l'onglet spécifié. */
function openAuth(tab = 'login') {
  closeMobileMenu();
  switchAuthTab(tab);
  document.getElementById('authModal').classList.add('open');
}

function closeAuthModal(e) {
  if (e.target === document.getElementById('authModal')) {
    document.getElementById('authModal').classList.remove('open');
  }
}

/** Bascule entre les onglets Connexion et Inscription. */
function switchAuthTab(tab) {
  authTabMode = tab;
  document.getElementById('loginForm').style.display  = tab === 'login'  ? 'block' : 'none';
  document.getElementById('signupForm').style.display = tab === 'signup' ? 'block' : 'none';
  document.getElementById('tabLogin').classList.toggle('active',  tab === 'login');
  document.getElementById('tabSignup').classList.toggle('active', tab === 'signup');
}

/** Bascule entre les types de compte : Client ou Artiste. */
function switchType(t) {
  signupType = t;
  document.getElementById('typeClient').classList.toggle('active', t === 'client');
  document.getElementById('typeArtist').classList.toggle('active', t === 'artist');
  document.getElementById('artistExtra').style.display = t === 'artist' ? 'block' : 'none';
}

/** Traite la connexion d'un utilisateur existant. */
async function doLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass  = document.getElementById('loginPassword').value;
  const errEl = document.getElementById('loginError');
  const btn   = document.querySelector('#loginForm .btn-black');
  errEl.textContent = '';

  if (!email || !pass) { errEl.textContent = 'Veuillez remplir tous les champs.'; return; }

  // Comptes de démo : bypass serveur
  const demo = DEMO_ACCOUNTS.find(a => a.email === email && a.password === pass);
  if (demo) {
    currentUser = { ...demo };
    delete currentUser.password;
    sessionStorage.setItem('af_user', JSON.stringify(currentUser));
    document.getElementById('authModal').classList.remove('open');
    updateNavUser();
    showToast(`Bienvenue, ${currentUser.firstName} !`);
    return;
  }

  btn.textContent = 'Connexion…';
  btn.disabled    = true;

  try {
    const res  = await fetch('/api/login', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ email, password: pass })
    });
    const data = await res.json();

    if (!res.ok) { errEl.textContent = data.error || 'Erreur serveur.'; return; }

    currentUser = data.user;
    sessionStorage.setItem('af_user',  JSON.stringify(currentUser));
    sessionStorage.setItem('af_token', data.token);
    document.getElementById('authModal').classList.remove('open');
    updateNavUser();
    showToast(`Bienvenue, ${currentUser.firstName} !`);

  } catch {
    errEl.textContent = 'Impossible de contacter le serveur.';
  } finally {
    btn.textContent = 'Se connecter';
    btn.disabled    = false;
  }
}

/** Connexion via un fournisseur social (Google, Apple). */
function doSocialLogin(provider) {
  currentUser = { firstName: 'Sophie', lastName: 'Demo', email: 'social@demo.com', type: 'client', provider };
  sessionStorage.setItem('af_user', JSON.stringify(currentUser));
  document.getElementById('authModal').classList.remove('open');
  updateNavUser();
  showToast(`Connexion ${provider} réussie !`);
}

/** Crée un nouveau compte et connecte l'utilisateur. */
async function doSignup() {
  const first = document.getElementById('signupFirst').value.trim();
  const last  = document.getElementById('signupLast').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const pass  = document.getElementById('signupPassword').value;
  const errEl = document.getElementById('signupError');
  const btn   = document.querySelector('#signupForm .btn-black');
  errEl.textContent = '';

  if (!first || !last || !email || !pass) { errEl.textContent = 'Veuillez remplir tous les champs.'; return; }
  if (pass.length < 8)               { errEl.textContent = 'Mot de passe : 8 caractères minimum.'; return; }
  if (!/\S+@\S+\.\S+/.test(email))   { errEl.textContent = 'Email invalide.'; return; }

  const payload = { firstName: first, lastName: last, email, password: pass, type: signupType };
  if (signupType === 'artist') {
    payload.artistName = document.getElementById('signupArtistName').value.trim() || `${first} ${last}`;
    payload.origin     = document.getElementById('signupOrigin').value.trim()     || 'France';
    payload.artStyle   = document.getElementById('signupStyle').value;
  }

  btn.textContent = 'Création…';
  btn.disabled    = true;

  try {
    const res  = await fetch('/api/register', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(payload)
    });
    const data = await res.json();

    if (!res.ok) { errEl.textContent = data.error || 'Erreur serveur.'; return; }

    currentUser = data.user;
    sessionStorage.setItem('af_user',  JSON.stringify(currentUser));
    sessionStorage.setItem('af_token', data.token);
    document.getElementById('authModal').classList.remove('open');
    updateNavUser();

    // Onboarding uniquement pour les nouveaux clients
    if (currentUser.type !== 'artist') {
      showOnboarding(first);
    } else {
      showToast(`Compte créé ! Bienvenue, ${first} 🎨`);
      goPage('dashboard');
    }

  } catch {
    errEl.textContent = 'Impossible de contacter le serveur.';
  } finally {
    btn.textContent = 'Créer mon compte';
    btn.disabled    = false;
  }
}

/** Déconnecte l'utilisateur courant. */
function logout() {
  currentUser = null;
  sessionStorage.removeItem('af_user');
  updateNavUser();
  showToast(t('toast_disconnected'));
  goPage('home');
}

/** Met à jour l'affichage de la nav selon l'état de connexion. */
function updateNavUser() {
  const hasUser = !!currentUser;
  document.getElementById('navLoginBtn').style.display  = hasUser ? 'none' : '';
  document.getElementById('navSignupBtn').style.display = hasUser ? 'none' : '';
  document.getElementById('navLogoutBtn').style.display = hasUser ? ''     : 'none';
  document.getElementById('navUser').style.display      = hasUser ? 'flex' : 'none';

  if (hasUser) {
    document.getElementById('navAvatar').textContent   = (currentUser.firstName[0] || '?') + (currentUser.lastName ? currentUser.lastName[0] : '');
    document.getElementById('navUserName').textContent = currentUser.firstName;
  }

  // Synchronise le menu mobile
  const mAuth = document.getElementById('mobileAuthBtns');
  const mUser = document.getElementById('mobileUserArea');
  if (mAuth) mAuth.style.display = hasUser ? 'none' : 'flex';
  if (mUser) mUser.style.display = hasUser ? 'block' : 'none';
  if (hasUser) {
    const initials = (currentUser.firstName[0] || '?') + (currentUser.lastName ? currentUser.lastName[0] : '');
    const mav = document.getElementById('mobileAvatar');
    const mun = document.getElementById('mobileUserName');
    if (mav) mav.textContent = initials;
    if (mun) mun.textContent = currentUser.firstName + ' ' + currentUser.lastName;
  }
}

/** Ouvre/ferme le menu mobile (hamburger). */
function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const btn  = document.getElementById('navHamburger');
  const open = menu.classList.toggle('open');
  btn.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

function closeMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const btn  = document.getElementById('navHamburger');
  if (!menu) return;
  menu.classList.remove('open');
  btn.classList.remove('open');
  document.body.style.overflow = '';
}


/* ============================================================
   10. PAIEMENT — CHECKOUT EN 3 ÉTAPES
   Étape 1 : Informations de livraison
   Étape 2 : Paiement par carte
   Étape 3 : Confirmation de commande
============================================================ */

/** Ouvre la modal de paiement et initialise les données. */
function openCheckout() {
  if (cart.length === 0) { showToast(t('toast_empty')); return; }
  ckStep = 1;
  ckData = {};

  // Pré-remplit avec les infos de l'utilisateur connecté
  if (currentUser) {
    ckData.firstName = currentUser.firstName;
    ckData.lastName  = currentUser.lastName;
    ckData.email     = currentUser.email;
  }

  renderCkStep();

  // Ferme le panier s'il est ouvert
  document.getElementById('cartPanel').classList.remove('open');
  document.getElementById('overlayBg').classList.remove('open');
  document.getElementById('checkoutModal').classList.add('open');
}

function closeCheckoutModal(e) {
  if (e.target === document.getElementById('checkoutModal')) closeCheckoutDirect();
}
function closeCheckoutDirect() {
  document.getElementById('checkoutModal').classList.remove('open');
}

/** Met à jour les classes des indicateurs d'étapes. */
function setCkStep(n) {
  ckStep = n;
  [1, 2, 3].forEach(i => {
    const el = document.getElementById('ckStep' + i);
    el.className = 'ck-step' + (i === n ? ' active' : i < n ? ' done' : '');
  });
}

/** Génère le HTML du récapitulatif de commande. */
function orderSummaryHTML() {
  const total = cart.reduce((s, i) => s + i.price, 0);
  return `
    <div class="order-summary">
      <div style="font-size:.72rem;letter-spacing:.15em;text-transform:uppercase;color:var(--mid);margin-bottom:.8rem">${t('ck_summary')}</div>
      ${cart.map(i => `<div class="order-line"><span>${i.title} (${i.format} · ${i.frame})</span><span>${i.price}€</span></div>`).join('')}
      <div class="order-line"><span>${t('ck_shipping')}</span><span>${t('ck_shipping_free')}</span></div>
      <div class="order-total"><span>${t('ck_total')}</span><span>${total}€</span></div>
      <div style="font-size:.7rem;color:var(--mid);margin-top:.4rem">${t('ck_note')}</div>
    </div>`;
}

/** Affiche le contenu de l'étape courante du checkout. */
function renderCkStep() {
  setCkStep(ckStep);
  const total = cart.reduce((s, i) => s + i.price, 0);
  const el    = document.getElementById('ckContent');

  if (ckStep === 1) {
    // — Étape 1 : Livraison —
    const countries = ['France','Belgique','Suisse','Luxembourg','Allemagne','Espagne','Italie','Pays-Bas','Royaume-Uni','États-Unis','Canada','Autre'];
    el.innerHTML = `
      <div class="ck-title">${t('ck_delivery_title')}</div>
      ${orderSummaryHTML()}
      <div class="form-row">
        <div class="form-group"><label>${t('ck_lbl_fname')}</label><input type="text" id="ckFirst" value="${ckData.firstName || ''}" placeholder="${t('ck_lbl_fname')}"></div>
        <div class="form-group"><label>${t('ck_lbl_lname')}</label><input type="text" id="ckLast" value="${ckData.lastName || ''}" placeholder="${t('ck_lbl_lname')}"></div>
      </div>
      <div class="form-group"><label>${t('ck_lbl_email')}</label><input type="email" id="ckEmail" value="${ckData.email || ''}" placeholder="${t('contact_ph_email')}"></div>
      <div class="form-group"><label>${t('ck_lbl_addr')}</label><input type="text" id="ckAddr" value="${ckData.addr || ''}" placeholder="123 rue de la Paix"></div>
      <div class="form-row">
        <div class="form-group"><label>${t('ck_lbl_city')}</label><input type="text" id="ckCity" value="${ckData.city || ''}" placeholder="Paris"></div>
        <div class="form-group"><label>${t('ck_lbl_zip')}</label><input type="text" id="ckZip" value="${ckData.zip || ''}" placeholder="75001"></div>
      </div>
      <div class="form-group">
        <label>${t('ck_lbl_country')}</label>
        <select id="ckCountry" style="width:100%;padding:.75rem .9rem;border:1px solid rgba(0,0,0,.15);background:transparent;font-family:var(--sans);font-size:.88rem;outline:none">
          ${countries.map(c => `<option${ckData.country === c ? ' selected' : ''}>${c}</option>`).join('')}
        </select>
      </div>
      <div id="ckErr1" style="font-size:.78rem;color:var(--error);margin-bottom:.8rem"></div>
      <button class="btn btn-black btn-full" onclick="ckNext1()">${t('ck_btn_continue')}</button>`;

  } else if (ckStep === 2) {
    // — Étape 2 : Paiement —
    el.innerHTML = `
      <div class="ck-title">${t('ck_payment_title')}</div>
      ${orderSummaryHTML()}

      <div class="payment-trust-bar">
        <div class="trust-item">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          SSL 256-bit
        </div>
        <div class="trust-item">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          PCI DSS
        </div>
        <div class="trust-item">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
          3D Secure
        </div>
        <div class="trust-item">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          Données non stockées
        </div>
      </div>

      <div class="card-type-row">
        <span id="ci-visa" class="card-icon-img">VISA</span>
        <span id="ci-mc"   class="card-icon-img">MC</span>
        <span id="ci-amex" class="card-icon-img">AMEX</span>
        <span id="ci-pp"   class="card-icon-img" style="opacity:.38">PayPal</span>
      </div>

      <div class="form-group">
        <label>Titulaire de la carte</label>
        <input type="text" id="ckCardName" placeholder="Sophie Martin" value="${(ckData.firstName || '') + ' ' + (ckData.lastName || '')}" autocomplete="cc-name">
      </div>
      <div class="form-group">
        <label>Numéro de carte</label>
        <input type="text" id="ckCardNum" placeholder="1234 5678 9012 3456" maxlength="19" oninput="formatCardNum(this)" autocomplete="cc-number" inputmode="numeric">
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Expiration (MM/AA)</label>
          <input type="text" id="ckExpiry" placeholder="12/27" maxlength="5" oninput="formatExpiry(this)" autocomplete="cc-exp" inputmode="numeric">
        </div>
        <div class="form-group">
          <label>CVV <span class="cvv-hint" data-tip="3 chiffres au dos (4 pour AMEX)">?</span></label>
          <input type="password" id="ckCvv" placeholder="•••" maxlength="4" oninput="this.value=this.value.replace(/\D/g,'')" autocomplete="cc-csc" inputmode="numeric">
        </div>
      </div>
      <div id="ckErr2" style="font-size:.78rem;color:var(--error);margin-bottom:.8rem"></div>
      <div style="display:flex;gap:.5rem;margin-bottom:.5rem">
        <button class="btn btn-outline" onclick="ckStep=1; renderCkStep()">${t('ck_btn_back')}</button>
        <button class="btn btn-gold" style="flex:1" onclick="ckNext2()">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="vertical-align:middle;margin-right:.3rem"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          ${t('ck_pay_btn')} ${total}€ ${t('ck_pay_secure')}
        </button>
      </div>
      <p style="font-size:.71rem;color:var(--mid);text-align:center;line-height:1.65;margin-top:.4rem">
        En validant, vous acceptez nos <u>CGV</u>. Aucune donnée de carte stockée sur nos serveurs.<br>
        Traitement via <strong>Stripe</strong> · Authentification <strong>3D Secure</strong> requise.
      </p>`;

  } else if (ckStep === 3) {
    // — Étape 3 : Confirmation —
    const orderId = 'AF-' + Date.now().toString().slice(-6);
    el.innerHTML = `
      <div style="text-align:center;padding:1rem 0">
        <div class="success-icon">✓</div>
        <div class="ck-title" style="margin-bottom:.5rem">${t('ck_confirmed_title')}</div>
        <p style="font-size:.88rem;color:var(--mid);margin-bottom:.3rem">N° : <strong>${orderId}</strong></p>
        <p style="font-size:.85rem;color:var(--mid);line-height:1.75;margin-bottom:1.5rem">
          ${t('ck_confirm_email')} <strong>${ckData.email}</strong>.<br>
          ${t('ck_confirm_ship')}
        </p>
        ${orderSummaryHTML()}
        <div style="background:var(--cream);padding:1rem;margin-bottom:1.5rem;text-align:left">
          <div style="font-size:.72rem;letter-spacing:.15em;text-transform:uppercase;color:var(--mid);margin-bottom:.8rem">${t('ck_est_delivery')}</div>
          <div style="font-size:.85rem;color:var(--charcoal);line-height:1.7">
            📦 Impression : 2–3 jours ouvrés<br>
            🚚 Livraison ${ckData.country === 'France' ? 'France: 2–3 jours' : 'internationale: 5–10 jours'}<br>
            📍 Adresse : ${ckData.addr}, ${ckData.zip} ${ckData.city}
          </div>
        </div>
        <button class="btn btn-black btn-full" onclick="closeCheckoutDirect(); cart=[]; updateCart(); saveState(); goPage('dashboard')">Voir mes commandes</button>
        <button class="btn btn-outline btn-full" style="margin-top:.5rem" onclick="closeCheckoutDirect(); cart=[]; updateCart(); saveState()">Continuer mes achats</button>
      </div>`;
  }
}

/** Algorithme de Luhn — vérifie la validité d'un numéro de carte. */
function luhnCheck(num) {
  let sum = 0, alt = false;
  for (let i = num.length - 1; i >= 0; i--) {
    let n = parseInt(num[i], 10);
    if (alt) { n *= 2; if (n > 9) n -= 9; }
    sum += n;
    alt = !alt;
  }
  return sum % 10 === 0;
}

/** Détecte le type de carte à partir du préfixe. */
function detectCardType(num) {
  if (/^4/.test(num)) return 'visa';
  if (/^(5[1-5]|2[2-7])/.test(num)) return 'mc';
  if (/^3[47]/.test(num)) return 'amex';
  return null;
}

/** Formate le numéro de carte et met à jour les icônes de détection. */
function formatCardNum(el) {
  let v = el.value.replace(/\D/g, '');
  const type = detectCardType(v);
  if (type === 'amex') {
    v = v.substring(0, 15);
    el.value = v.replace(/^(\d{4})(\d{0,6})(\d{0,5})$/, (_, a, b, c) => [a, b, c].filter(Boolean).join(' '));
    el.maxLength = 17;
  } else {
    v = v.substring(0, 16);
    el.value = v.replace(/(.{4})/g, '$1 ').trim();
    el.maxLength = 19;
  }
  ['visa', 'mc', 'amex'].forEach(id => {
    const icon = document.getElementById('ci-' + id);
    if (icon) icon.classList.toggle('active', type === id);
  });
}

/** Formate la date d'expiration (MM/AA). */
function formatExpiry(el) {
  let v = el.value.replace(/\D/g, '');
  if (v.length >= 2) v = v.substring(0, 2) + '/' + v.substring(2, 4);
  el.value = v;
}

/** Valide et passe à l'étape 2 (paiement). */
function ckNext1() {
  const first = document.getElementById('ckFirst').value.trim();
  const last  = document.getElementById('ckLast').value.trim();
  const email = document.getElementById('ckEmail').value.trim();
  const addr  = document.getElementById('ckAddr').value.trim();
  const city  = document.getElementById('ckCity').value.trim();
  const zip   = document.getElementById('ckZip').value.trim();
  const errEl = document.getElementById('ckErr1');

  if (!first || !last || !email || !addr || !city || !zip) { errEl.textContent = 'Veuillez remplir tous les champs.'; return; }
  if (!/\S+@\S+\.\S+/.test(email))                        { errEl.textContent = 'Email invalide.'; return; }

  ckData = { ...ckData, firstName: first, lastName: last, email, addr, city, zip, country: document.getElementById('ckCountry').value };
  ckStep = 2;
  renderCkStep();
}

/** Valide la carte (Luhn + expiration) et déclenche l'authentification 3D Secure. */
function ckNext2() {
  const name  = document.getElementById('ckCardName').value.trim();
  const num   = document.getElementById('ckCardNum').value.replace(/\s/g, '');
  const exp   = document.getElementById('ckExpiry').value.trim();
  const cvv   = document.getElementById('ckCvv').value.trim();
  const errEl = document.getElementById('ckErr2');

  if (!name) { errEl.textContent = 'Nom du titulaire requis.'; return; }
  if (!num)  { errEl.textContent = 'Numéro de carte requis.'; return; }

  const cardType  = detectCardType(num);
  const isAmex    = cardType === 'amex';
  const expectLen = isAmex ? 15 : 16;

  if (num.length < expectLen || !/^\d+$/.test(num)) {
    errEl.textContent = `Numéro invalide — ${expectLen} chiffres requis.`; return;
  }
  if (!luhnCheck(num)) {
    errEl.textContent = 'Numéro de carte incorrect. Veuillez vérifier.'; return;
  }
  if (!/^\d{2}\/\d{2}$/.test(exp)) {
    errEl.textContent = 'Format de date invalide (MM/AA).'; return;
  }
  if (cvv.length < (isAmex ? 4 : 3)) {
    errEl.textContent = `CVV invalide (${isAmex ? 4 : 3} chiffres requis).`; return;
  }

  const [m, y] = exp.split('/').map(Number);
  const now = new Date(), cy = now.getFullYear() % 100, cm = now.getMonth() + 1;
  if (y < cy || (y === cy && m < cm)) { errEl.textContent = 'Carte expirée.'; return; }

  errEl.textContent = '';
  show3DS();
}

/** Affiche la fenêtre d'authentification 3D Secure. */
function show3DS() {
  const total = cart.reduce((s, i) => s + i.price, 0);
  const overlay = document.createElement('div');
  overlay.className = 'tds-overlay';
  overlay.id = 'tdsOverlay';
  overlay.innerHTML = `
    <div class="tds-box">
      <div class="tds-logo">3D Secure</div>
      <div class="tds-subtitle">Verified by Visa · Mastercard SecureCode · AMEX SafeKey</div>
      <p style="font-size:.82rem;color:var(--charcoal);line-height:1.6;margin-bottom:1.2rem">
        Votre banque a envoyé un code de vérification par SMS au numéro enregistré.<br>
        <strong style="color:var(--mid)">(Démo : entrez <code>1234</code>)</strong>
      </p>
      <input type="text" class="tds-code-input" id="tdsCode" maxlength="6" placeholder="____"
             oninput="this.value=this.value.replace(/\D/g,'')" onkeydown="if(event.key==='Enter')confirm3DS()">
      <div class="tds-hint">Ce code est valable 5 minutes · Ne le communiquez jamais à personne</div>
      <button class="btn btn-black btn-full" onclick="confirm3DS()">Confirmer ${total}€</button>
      <button class="btn btn-outline btn-full" style="margin-top:.6rem;font-size:.78rem" onclick="cancel3DS()">Annuler</button>
    </div>`;
  document.body.appendChild(overlay);
  setTimeout(() => document.getElementById('tdsCode')?.focus(), 80);
}

function confirm3DS() {
  const inp = document.getElementById('tdsCode');
  if (!inp) return;
  if (inp.value !== '1234') {
    inp.classList.add('err');
    inp.value = '';
    inp.placeholder = 'Code incorrect !';
    setTimeout(() => { inp.classList.remove('err'); inp.placeholder = '____'; }, 1800);
    return;
  }
  document.getElementById('tdsOverlay')?.remove();
  const btn = document.querySelector('#ckContent .btn-gold');
  if (btn) { btn.innerHTML = 'Traitement en cours…'; btn.disabled = true; }
  setTimeout(() => { ckStep = 3; renderCkStep(); }, 1800);
}

function cancel3DS() {
  document.getElementById('tdsOverlay')?.remove();
}


/* ============================================================
   11. VISUALISEUR
   Permet de prévisualiser l'œuvre dans un intérieur simulé.
============================================================ */

/** Construit la liste de sélection des œuvres dans le visualiseur. */
function buildVizPicker() {
  const el = document.getElementById('vizArtPicker');
  if (!el) return;
  el.innerHTML = ARTWORKS.slice(0, 5).map((a, i) =>
    `<button class="ctrl-btn${i === 0 ? ' sel' : ''}" onclick="selectVizArt(this, ${i})">${a.title}</button>`
  ).join('');
}

/** Change l'œuvre affichée dans le visualiseur. */
function selectVizArt(btn, i) {
  document.querySelectorAll('#vizArtPicker .ctrl-btn').forEach(b => b.classList.remove('sel'));
  btn.classList.add('sel');
  vizArtIdx = i;

  const roomArt = document.getElementById('roomArt');
  const art = ARTWORKS[i];
  roomArt.innerHTML = `<img src="${art.img}" alt="${art.title}" id="vizImg" style="width:${vizSize.w}px;height:${vizSize.h}px;object-fit:cover;display:block">`;
  roomArt.style.border = `10px solid ${vizFrame.color}`;
}

/** Change la taille d'affichage dans le visualiseur. */
function setVizSize(btn, w, h, label, price) {
  document.querySelectorAll('.viz-ctrl .ctrl-btns .ctrl-btn').forEach(b => b.classList.remove('sel'));
  btn.classList.add('sel');
  vizSize = { w, h, label, price };

  const img = document.getElementById('vizImg');
  if (img) { img.style.width = w + 'px'; img.style.height = h + 'px'; }

  document.getElementById('vizSizeLabel').textContent  = label + ' cm';
  document.getElementById('vizTotalPrice').textContent = price + '€';
}

/** Change la couleur du cadre dans le visualiseur. */
function setVizFrame(swatch, color, label) {
  document.querySelectorAll('.fswatch').forEach(s => s.classList.remove('sel'));
  swatch.classList.add('sel');
  vizFrame = { color, label };
  document.getElementById('roomArt').style.border       = `10px solid ${color}`;
  document.getElementById('vizFrameLabel').textContent  = label;
}

/** Ajoute l'œuvre configurée dans le visualiseur au panier. */
function addVizToCart() {
  const art = ARTWORKS[vizArtIdx];
  cart.push({
    id:     art.id,
    title:  art.title,
    artist: art.artist,
    format: vizSize.label,
    frame:  vizFrame.label,
    price:  vizSize.price,
    img:    art.img
  });
  updateCart();
  saveState();
  showToast(t('toast_added'));
}


/* ============================================================
   12. PAGE ARTISTES
============================================================ */

function renderArtists() {
  const el = document.getElementById('artistsGrid');
  if (!el) return;
  el.innerHTML = ARTISTS.map(a => `
    <div class="artist-card">
      <div class="artist-av" style="background:${a.color}">${a.name.split(' ').map(n => n[0]).join('')}</div>
      <div class="artist-name">${a.name}</div>
      <div class="artist-from">${a.origin}</div>
      <div class="artist-stats">
        <div class="ast"><strong>${a.works}</strong>${t('artist_works')}</div>
        <div class="ast"><strong>${a.sales}</strong>${t('artist_sales')}</div>
      </div>
    </div>`).join('');
}


/* ============================================================
   13. DASHBOARD
   Affiche des sections différentes selon le rôle (client / artiste).
============================================================ */

function renderDashboard() {
  if (!currentUser) return;
  // Affiche les sections artiste uniquement si le compte est de type 'artist'
  document.getElementById('artistDashNav').style.display = currentUser.type === 'artist' ? 'block' : 'none';
  showDashSection('overview', document.querySelector('.dash-nav-item'));
}

/**
 * Affiche une section dans le dashboard.
 * @param {string}      section - Identifiant de la section
 * @param {HTMLElement} el      - Élément nav cliqué (pour le surlignage)
 */
function showDashSection(section, el) {
  // Met à jour le lien actif dans la sidebar
  document.querySelectorAll('.dash-nav-item').forEach(i => i.classList.remove('active'));
  if (el) el.classList.add('active');

  const main     = document.getElementById('dashMain');
  const u        = currentUser;
  const isArtist = u && u.type === 'artist';
  // Les données de démo ne s'affichent que pour les comptes de démonstration
  const isDemo   = DEMO_ACCOUNTS.some(a => a.email === u.email);
  const orders   = isDemo ? DEMO_ORDERS : [];
  const statusLabel = { delivered: 'Livré', shipped: 'Expédié', processing: 'En cours' };

  if (section === 'overview') {
    main.innerHTML = `
      <div class="dash-title">Bonjour, ${u.firstName} 👋</div>
      <div class="dash-sub">${isArtist ? 'Espace artiste ARTFLOW' : 'Compte client ARTFLOW'} · ${u.email}</div>
      <div class="stat-cards">
        ${isArtist ? `
          <div class="stat-card"><div class="sc-val">${u.works || '0'}</div><div class="sc-lbl">Œuvres publiées</div></div>
          <div class="stat-card"><div class="sc-val">${u.sales || '0'}</div><div class="sc-lbl">Ventes totales</div><div class="sc-change">↑ +12% ce mois</div></div>
          <div class="stat-card"><div class="sc-val">${u.revenue || '0€'}</div><div class="sc-lbl">Revenus générés</div></div>
          <div class="stat-card"><div class="sc-val">4.8/5</div><div class="sc-lbl">Note moyenne</div></div>
        ` : `
          <div class="stat-card"><div class="sc-val">${orders.length}</div><div class="sc-lbl">Commandes passées</div></div>
          <div class="stat-card"><div class="sc-val">${wishlist.length}</div><div class="sc-lbl">Œuvres en favoris</div></div>
          <div class="stat-card"><div class="sc-val">${orders.reduce((s, o) => s + o.price, 0)}€</div><div class="sc-lbl">Total dépensé</div></div>
          <div class="stat-card"><div class="sc-val">${wishlist.length > 0 ? wishlist.length : '—'}</div><div class="sc-lbl">Favoris</div></div>
        `}
      </div>
      <div class="dash-section">
        <div class="dash-section-title">Dernières commandes</div>
        ${orders.length === 0 ? `
          <div style="text-align:center;padding:2.5rem 1rem;color:var(--mid)">
            <div style="font-size:2rem;margin-bottom:.8rem">🛒</div>
            <p style="font-size:.88rem;margin-bottom:1rem">Vous n'avez pas encore passé de commande.</p>
            <button class="btn btn-black btn-sm" onclick="goPage('gallery')">Explorer la galerie →</button>
          </div>` : `
          <table class="order-table">
            <thead><tr><th>N° Commande</th><th>Œuvre</th><th>Détails</th><th>Date</th><th>Montant</th><th>Statut</th></tr></thead>
            <tbody>
              ${orders.map(o => `
                <tr>
                  <td style="font-family:monospace;font-size:.78rem">${o.id}</td>
                  <td>${o.title}</td>
                  <td style="color:var(--mid);font-size:.78rem">${o.format} · ${o.frame}</td>
                  <td style="color:var(--mid);font-size:.78rem">${o.date}</td>
                  <td style="font-weight:500">${o.price}€</td>
                  <td><span class="status-badge status-${o.status}">${statusLabel[o.status]}</span></td>
                </tr>`).join('')}
            </tbody>
          </table>`}
      </div>
      ${!isArtist ? `<div class="dash-section"><div class="dash-section-title">Recommandations pour vous</div><div class="gallery-grid" id="dashReco"></div></div>` : ''}`;

    if (!isArtist) setTimeout(() => {
      const reco = document.getElementById('dashReco');
      if (reco) renderGallery(reco, ARTWORKS.slice(0, 3));
    }, 50);

  } else if (section === 'orders') {
    main.innerHTML = `
      <div class="dash-title">Mes commandes</div>
      <div class="dash-sub">Suivi de toutes vos commandes</div>
      <div class="dash-section">
        ${orders.length === 0 ? `
          <div style="text-align:center;padding:3rem 1rem;color:var(--mid)">
            <div style="font-size:2.5rem;margin-bottom:1rem">📦</div>
            <p style="font-size:.9rem;margin-bottom:1.2rem;line-height:1.7">
              Vous n'avez pas encore passé de commande.<br>
              Découvrez nos œuvres et passez votre première commande !
            </p>
            <button class="btn btn-black" onclick="goPage('gallery')">Explorer la galerie →</button>
          </div>` : `
          <table class="order-table">
            <thead><tr><th>N° Commande</th><th>Œuvre</th><th>Format · Cadre</th><th>Date</th><th>Montant</th><th>Statut</th><th>Action</th></tr></thead>
            <tbody>
              ${orders.map(o => `
                <tr>
                  <td style="font-family:monospace;font-size:.78rem">${o.id}</td>
                  <td>${o.title}</td>
                  <td style="color:var(--mid);font-size:.78rem">${o.format} · ${o.frame}</td>
                  <td style="color:var(--mid);font-size:.78rem">${o.date}</td>
                  <td style="font-weight:500">${o.price}€</td>
                  <td><span class="status-badge status-${o.status}">${statusLabel[o.status]}</span></td>
                  <td><button class="btn btn-outline btn-sm" onclick="showToast('Facture PDF envoyée par email')">Facture</button></td>
                </tr>`).join('')}
            </tbody>
          </table>`}
      </div>`;

  } else if (section === 'wishlist') {
    const warts = ARTWORKS.filter(a => wishlist.includes(a.id));
    main.innerHTML = `
      <div class="dash-title">Mes favoris</div>
      <div class="dash-sub">${warts.length} œuvre(s) sauvegardée(s)</div>
      <div class="gallery-grid" id="wishGrid"></div>`;
    setTimeout(() => {
      const wg = document.getElementById('wishGrid');
      if (wg) {
        if (warts.length === 0) {
          wg.innerHTML = `<p style="color:var(--mid);font-size:.85rem">Aucun favori pour le moment. <span style="color:var(--gold);cursor:pointer" onclick="goPage('gallery')">Explorer la galerie →</span></p>`;
        } else {
          renderGallery(wg, warts);
        }
      }
    }, 50);

  } else if (section === 'artworks' && isArtist) {
    main.innerHTML = `
      <div class="dash-title">Mes œuvres</div>
      <div class="dash-sub">Gérez votre catalogue</div>
      <div class="gallery-grid" id="artistGallery"></div>`;
    setTimeout(() => {
      const ag = document.getElementById('artistGallery');
      if (!ag) return;
      if (isDemo) {
        renderGallery(ag, ARTWORKS.slice(0, 4));
      } else {
        ag.innerHTML = `<p style="color:var(--mid);font-size:.88rem;padding:2rem 0">Vous n'avez pas encore publié d'œuvre. <span style="color:var(--gold);cursor:pointer" onclick="showDashSection('upload')">Uploader une création →</span></p>`;
      }
    }, 50);

  } else if (section === 'earnings' && isArtist) {
    main.innerHTML = isDemo ? `
      <div class="dash-title">Mes revenus</div>
      <div class="dash-sub">Tableau de bord financier</div>
      <div class="stat-cards">
        <div class="stat-card"><div class="sc-val">2 340€</div><div class="sc-lbl">Ce mois</div><div class="sc-change">↑ +18%</div></div>
        <div class="stat-card"><div class="sc-val">18 750€</div><div class="sc-lbl">Cette année</div></div>
        <div class="stat-card"><div class="sc-val">340</div><div class="sc-lbl">Ventes totales</div></div>
        <div class="stat-card"><div class="sc-val">25%</div><div class="sc-lbl">Commission moyenne</div></div>
      </div>
      <div class="dash-section">
        <div class="dash-section-title">Historique des paiements</div>
        <table class="order-table">
          <thead><tr><th>Période</th><th>Ventes</th><th>Commission</th><th>Statut</th></tr></thead>
          <tbody>
            <tr><td>Mai 2025</td><td>28</td><td>2 340€</td><td><span class="status-badge status-shipped">Versé</span></td></tr>
            <tr><td>Avril 2025</td><td>31</td><td>2 670€</td><td><span class="status-badge status-delivered">Versé</span></td></tr>
            <tr><td>Mars 2025</td><td>24</td><td>1 980€</td><td><span class="status-badge status-delivered">Versé</span></td></tr>
          </tbody>
        </table>
      </div>` : `
      <div class="dash-title">Mes revenus</div>
      <div class="dash-sub">Tableau de bord financier</div>
      <div class="stat-cards">
        <div class="stat-card"><div class="sc-val">0€</div><div class="sc-lbl">Ce mois</div></div>
        <div class="stat-card"><div class="sc-val">0€</div><div class="sc-lbl">Cette année</div></div>
        <div class="stat-card"><div class="sc-val">0</div><div class="sc-lbl">Ventes totales</div></div>
        <div class="stat-card"><div class="sc-val">25%</div><div class="sc-lbl">Commission moyenne</div></div>
      </div>
      <div class="dash-section">
        <div style="text-align:center;padding:3rem 1rem;color:var(--mid)">
          <div style="font-size:2.5rem;margin-bottom:1rem">💰</div>
          <p style="font-size:.9rem;margin-bottom:1.2rem;line-height:1.7">
            Aucune vente pour le moment.<br>
            Publiez vos premières œuvres pour commencer à générer des revenus.
          </p>
          <button class="btn btn-black" onclick="showDashSection('upload')">Uploader une œuvre →</button>
        </div>
      </div>`;

  } else if (section === 'upload' && isArtist) {
    main.innerHTML = `
      <div class="dash-title">Uploader une œuvre</div>
      <div class="dash-sub">Ajoutez une nouvelle création à votre catalogue</div>
      <div class="dash-section">
        <div class="upload-zone" onclick="showToast('Sélection de fichier — fonctionnalité complète en production')">
          <div class="upload-icon">🖼️</div>
          <div class="upload-text">
            <strong>Glissez votre fichier ici</strong><br>
            ou cliquez pour parcourir<br>
            <span style="font-size:.75rem">PNG, JPG, TIFF · 300 DPI minimum · 50MB max</span>
          </div>
        </div>
        <div style="margin-top:1.5rem;display:grid;gap:1rem">
          <div class="form-group"><label>Titre de l'œuvre</label><input type="text" placeholder="Ex : Aurora #4"></div>
          <div class="form-group"><label>Description</label><textarea style="height:80px" placeholder="Décrivez votre œuvre, votre inspiration…"></textarea></div>
          <div class="form-row">
            <div class="form-group">
              <label>Style</label>
              <select style="width:100%;padding:.75rem .9rem;border:1px solid rgba(0,0,0,.15);background:transparent;font-family:var(--sans);font-size:.88rem;outline:none">
                <option>Fluide</option><option>Géométrique</option><option>Minimaliste</option><option>Expressionniste</option>
              </select>
            </div>
            <div class="form-group"><label>Prix de base (€)</label><input type="number" placeholder="89" min="29"></div>
          </div>
          <button class="btn btn-black" onclick="showToast('Œuvre soumise pour validation — réponse sous 5 jours')">Soumettre pour validation</button>
        </div>
      </div>`;

  } else if (section === 'profile') {
    main.innerHTML = `
      <div class="dash-title">Mon profil</div>
      <div class="dash-sub">Gérez vos informations personnelles</div>
      <div class="dash-section">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem">
          <div class="form-group"><label>Prénom</label><input type="text" value="${u.firstName}"></div>
          <div class="form-group"><label>Nom</label><input type="text" value="${u.lastName}"></div>
          <div class="form-group"><label>Email</label><input type="email" value="${u.email}"></div>
          <div class="form-group"><label>Téléphone</label><input type="text" placeholder="+33 6 00 00 00 00"></div>
          ${isArtist ? `
            <div class="form-group"><label>Nom d'artiste</label><input type="text" value="${u.artistName || u.firstName + ' ' + u.lastName}"></div>
            <div class="form-group"><label>Localisation</label><input type="text" value="${u.origin || ''}"></div>` : ''}
          <div class="form-group"><label>Nouveau mot de passe</label><input type="password" placeholder="Laisser vide pour ne pas modifier"></div>
          <div class="form-group"><label>Confirmer mot de passe</label><input type="password" placeholder="Confirmer"></div>
        </div>
        <button class="btn btn-black" onclick="showToast('Profil mis à jour ✓')">Enregistrer les modifications</button>
        <button class="btn btn-outline" style="margin-left:.5rem;margin-top:.5rem" onclick="if(confirm('Supprimer votre compte ?')) logout()">Supprimer le compte</button>
      </div>`;
  }
}


/* ============================================================
   14. PAGE CONTACT
============================================================ */

async function submitContact(e) {
  e.preventDefault();
  const btn = document.getElementById('ctcSubmitBtn');
  btn.disabled = true;
  btn.textContent = 'Envoi en cours…';

  const payload = {
    firstName: document.getElementById('ctcFirstName').value,
    lastName:  document.getElementById('ctcLastName').value,
    email:     document.getElementById('ctcEmail').value,
    phone:     document.getElementById('ctcPhone').value,
    subject:   document.getElementById('ctcSubject').value,
    message:   document.getElementById('ctcMessage').value,
  };

  try {
    const res = await fetch('/api/contact', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Erreur serveur');
    showToast('✓ Message envoyé ! Nous vous répondons sous 24h.');
    e.target.reset();
  } catch {
    showToast('Erreur lors de l\'envoi. Veuillez réessayer.');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Envoyer le message';
  }
}


/* ============================================================
   15. TOAST — Notifications temporaires
============================================================ */

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}


/* ============================================================
   16. INITIALISATION
   Appelée une seule fois au chargement de la page.
============================================================ */

function init() {
  // Restaurer la session si elle existe
  loadState();

  // Rendre la galerie d'accueil (4 premières œuvres)
  const homeGallery = document.getElementById('homeGallery');
  if (homeGallery) renderGallery(homeGallery, ARTWORKS.slice(0, 4));

  // Rendre la galerie complète
  renderGallery(document.getElementById('fullGallery'), ARTWORKS);

  // Rendre la grille des artistes
  renderArtists();

  // Construire le sélecteur d'œuvres dans le visualiseur
  buildVizPicker();

  // Initialiser le visualiseur avec la première œuvre
  const roomArt = document.getElementById('roomArt');
  if (roomArt && ARTWORKS[0]) {
    roomArt.innerHTML = `<img src="${ARTWORKS[0].img}" alt="${ARTWORKS[0].title}" id="vizImg" style="width:${vizSize.w}px;height:${vizSize.h}px;object-fit:cover;display:block">`;
    roomArt.style.border = `10px solid ${vizFrame.color}`;
  }
}

// Charge les pages depuis pages/ puis lance l'application
async function loadPagePartials() {
  const pages = ['home', 'gallery', 'artists', 'viz', 'about', 'contact', 'dashboard'];
  const container = document.getElementById('pages-container');
  if (!container) return;
  const htmls = await Promise.all(
    pages.map(p => fetch(`pages/${p}.html`).then(r => r.text()))
  );
  container.innerHTML = htmls.join('\n');
}

loadPagePartials().then(() => init());

let heroCurrentId = 1;

function openHeroModal() {
  openProductModal(heroCurrentId);
}

/** Change l'image du hero en cliquant sur une vignette */
function switchHeroArt(thumb, src, artId) {
  document.querySelectorAll('.hero-thumb').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
  heroCurrentId = artId;

  const img = document.getElementById('heroMainImg');
  if (!img) return;
  img.style.opacity = '0';
  img.style.transform = 'scale(1.04)';
  setTimeout(() => {
    img.src = src;
    img.style.opacity = '1';
    img.style.transform = 'scale(1)';
  }, 220);

  const art = ARTWORKS.find(a => a.id === artId);
  if (art) {
    const el = n => document.getElementById(n);
    if (el('heroOverlayTitle'))  el('heroOverlayTitle').textContent  = art.title;
    if (el('heroOverlayArtist')) el('heroOverlayArtist').textContent = `${art.artist} · ${art.origin}`;
    if (el('heroOverlayPrice'))  el('heroOverlayPrice').textContent  = `À partir de ${art.basePrice}€`;
  }
}


/* ============================================================
   WIDGET CHAT IA — Aria, assistante ArtFlow
============================================================ */

let chatConversation = [];
let chatOpen         = false;
let chatGreeted      = false;

function toggleChat() {
  chatOpen = !chatOpen;
  document.getElementById('chatPanel').classList.toggle('open', chatOpen);
  const notif = document.getElementById('chatNotif');
  if (chatOpen) {
    notif.classList.add('hidden');
    if (!chatGreeted) { chatGreeted = true; initChat(); }
    setTimeout(() => document.getElementById('chatInput')?.focus(), 150);
  }
}

function initChat() {
  appendAriaMsg('Bonjour ! 👋 Je suis <strong>Aria</strong>, votre assistante ArtFlow.<br><br>Je peux vous aider à trouver l\'œuvre idéale, répondre à vos questions sur les formats, la livraison ou la sécurité des paiements.<br><br>Comment puis-je vous aider ?');

  const chips = ['🎨 Voir les œuvres', '📦 Délais de livraison', '🔒 Paiement sécurisé', '💶 Budget < 100€'];
  const row = document.createElement('div');
  row.className = 'chat-chips';
  chips.forEach(c => {
    const btn = document.createElement('button');
    btn.className = 'chat-chip';
    btn.textContent = c;
    btn.onclick = () => sendChatMessage(c.replace(/^\S+\s/, ''));
    row.appendChild(btn);
  });
  document.getElementById('chatMessages').appendChild(row);
  document.getElementById('chatMessages').scrollTop = 9999;
}

function appendAriaMsg(html) {
  const msgsEl = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'chat-msg aria';
  div.innerHTML = `<div class="chat-msg-bubble">${html}</div><div class="chat-msg-time">${chatTime()}</div>`;
  msgsEl.appendChild(div);
  msgsEl.scrollTop = msgsEl.scrollHeight;
}

function appendUserMsg(text) {
  const msgsEl = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'chat-msg user';
  div.innerHTML = `<div class="chat-msg-bubble">${escapeHtml(text)}</div><div class="chat-msg-time">${chatTime()}</div>`;
  msgsEl.appendChild(div);
  msgsEl.scrollTop = msgsEl.scrollHeight;
}

function showChatTyping() {
  const msgsEl = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.id = 'chatTyping';
  div.className = 'chat-typing';
  div.innerHTML = '<span></span><span></span><span></span>';
  msgsEl.appendChild(div);
  msgsEl.scrollTop = msgsEl.scrollHeight;
}

async function sendChatMessage(override) {
  const input = document.getElementById('chatInput');
  const text  = (override !== undefined ? override : input.value).trim();
  if (!text) return;
  if (input) input.value = '';

  appendUserMsg(text);
  chatConversation.push({ role: 'user', content: text });

  showChatTyping();

  try {
    const res  = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: chatConversation })
    });
    const data = await res.json();
    document.getElementById('chatTyping')?.remove();

    const reply = data.content || 'Désolée, une erreur est survenue. Veuillez réessayer.';
    appendAriaMsg(reply.replace(/\n/g, '<br>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>'));
    chatConversation.push({ role: 'assistant', content: reply });
  } catch {
    document.getElementById('chatTyping')?.remove();
    appendAriaMsg('Je ne suis pas disponible pour l\'instant. Consultez notre <u onclick="goPage(\'contact\')" style="cursor:pointer">page contact</u> pour nous joindre directement.');
  }
}

function chatTime() {
  return new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Badge de notification proactif après 9 secondes
setTimeout(() => {
  if (!chatOpen) document.getElementById('chatNotif')?.classList.remove('hidden');
}, 9000);


/* ============================================================
   VISUALISATION IA — Analyse de pièce et recommandation tableau
============================================================ */

let aiState = {
  roomImageSrc: null,   // Data URL de la photo originale
  roomB64: null,        // Base64 compressée pour l'API
  mediaType: 'image/jpeg',
  artworkId: null,      // ID du tableau recommandé par l'IA
  frameColor: '#2a2a2a',
  artX: null,           // Position X du tableau sur le canvas (pixels)
  artY: null,           // Position Y du tableau sur le canvas (pixels)
  dragging: false,
  dragOffX: 0,
  dragOffY: 0,
  roomImgEl: null,      // HTMLImageElement de la pièce
  artImgEl: null,       // HTMLImageElement du tableau
};

/** Bascule entre onglet "Classique" et onglet "IA Ma pièce". */
function switchVizTab(tab) {
  const isAI = tab === 'ai';
  document.getElementById('vizTabClassic').classList.toggle('active', !isAI);
  document.getElementById('vizTabAI').classList.toggle('active', isAI);
  document.getElementById('classicVizSection').style.display = isAI ? 'none' : 'block';
  document.getElementById('aiVizSection').style.display      = isAI ? 'block' : 'none';
}

/** Compresse une image via Canvas pour réduire la taille avant envoi à l'API. */
function compressImage(file, maxSide = 1200) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const ratio  = Math.min(1, maxSide / Math.max(img.width, img.height));
        const w      = Math.round(img.width  * ratio);
        const h      = Math.round(img.height * ratio);
        const canvas = document.createElement('canvas');
        canvas.width  = w;
        canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        const compressed = canvas.toDataURL('image/jpeg', 0.82);
        resolve({
          full: e.target.result,   // Image originale pour l'affichage
          b64:  compressed.split(',')[1],
        });
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

/** Appelée quand l'utilisateur choisit une image. */
async function handleRoomUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  // Masquer l'ancienne analyse et afficher le loading
  document.getElementById('aiUploadZone').style.display    = 'none';
  document.getElementById('aiResultSection').style.display = 'none';
  document.getElementById('aiLoadingState').style.display  = 'flex';

  try {
    const { full, b64 } = await compressImage(file);
    aiState.roomImageSrc = full;
    aiState.roomB64      = b64;
    aiState.mediaType    = file.type === 'image/png' ? 'image/png' : 'image/jpeg';

    // Appel API pour analyser la pièce
    const res = await fetch('/api/analyze-room', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ imageData: b64, mediaType: aiState.mediaType })
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Erreur serveur');
    }

    const data = await res.json();
    aiState.artworkId = data.artworkId;

    // Afficher la recommandation
    renderAIRecommendation(data);

  } catch (err) {
    document.getElementById('aiLoadingState').style.display  = 'none';
    document.getElementById('aiUploadZone').style.display    = 'flex';
    showToast('Erreur : ' + (err.message || 'Analyse impossible. Vérifiez votre connexion.'));
    console.error('AI Viz error:', err);
  }

  // Reset l'input file pour pouvoir re-uploader la même image
  event.target.value = '';
}

/** Affiche les résultats de l'analyse et lance le canvas. */
function renderAIRecommendation(data) {
  document.getElementById('aiLoadingState').style.display  = 'none';
  document.getElementById('aiResultSection').style.display = 'block';

  const art = ARTWORKS.find(a => a.id === data.artworkId) || ARTWORKS[0];

  // Remplir le panneau
  document.getElementById('aiRecoTitle').textContent = art.title;
  document.getElementById('aiRecoText').textContent  = data.recommendation || '';
  document.getElementById('aiRecoPrice').textContent = `À partir de ${art.basePrice}€`;

  if (data.roomStyle || data.dominantColors) {
    const infoEl = document.getElementById('aiRecoRoomInfo');
    infoEl.style.display = 'block';
    document.getElementById('aiRoomStyle').textContent  = data.roomStyle  || '';
    document.getElementById('aiRoomColors').textContent = data.dominantColors ? `Couleurs : ${data.dominantColors}` : '';
  }

  if (data.placement) {
    document.getElementById('aiPlacementBox').style.display = 'flex';
    document.getElementById('aiPlacementText').textContent  = data.placement;
  }

  // Suggestions alternatives (2 autres tableaux proches en style)
  const others = ARTWORKS.filter(a => a.id !== art.id && a.style === art.style).slice(0, 2);
  if (others.length) {
    const listEl = document.getElementById('aiOtherRecoList');
    listEl.innerHTML = others.map(o => `
      <div class="ai-other-item" onclick="switchAIArtwork(${o.id})">
        <img src="${o.img}" alt="${o.title}">
        <div>
          <div class="ai-other-title">${o.title}</div>
          <div class="ai-other-price">À partir de ${o.basePrice}€</div>
        </div>
      </div>`).join('');
    document.getElementById('aiOtherReco').style.display = 'block';
  }

  // Construire le canvas
  buildAICanvas();
}

/** Construit le canvas de composition pièce + tableau. */
function buildAICanvas() {
  const canvas  = document.getElementById('aiCanvas');
  const art     = ARTWORKS.find(a => a.id === aiState.artworkId) || ARTWORKS[0];

  // Charger l'image de la pièce
  const roomImg = new Image();
  roomImg.onload = () => {
    aiState.roomImgEl = roomImg;

    // Dimensionner le canvas (max 820px largeur)
    const maxW   = Math.min(820, window.innerWidth - 40);
    const scale  = Math.min(1, maxW / roomImg.width);
    canvas.width  = Math.round(roomImg.width  * scale);
    canvas.height = Math.round(roomImg.height * scale);

    // Position initiale du tableau : centré, ~20% depuis le haut
    const slider = document.getElementById('aiSizeSlider');
    const artW   = canvas.width * (parseInt(slider.value, 10) / 100);
    const artH   = artW * 0.75;
    aiState.artX = Math.round((canvas.width - artW) / 2);
    aiState.artY = Math.round(canvas.height * 0.12);

    // Charger l'image du tableau
    const artImg = new Image();
    artImg.onload = () => {
      aiState.artImgEl = artImg;
      drawAICanvas();
      setupAICanvasDrag(canvas);
    };
    artImg.src = art.img;
  };
  roomImg.src = aiState.roomImageSrc;
}

/** Dessine la composition sur le canvas. */
function drawAICanvas() {
  const canvas = document.getElementById('aiCanvas');
  const ctx    = canvas.getContext('2d');
  if (!aiState.roomImgEl || !aiState.artImgEl) return;

  const slider = document.getElementById('aiSizeSlider');
  const artW   = canvas.width * (parseInt(slider.value, 10) / 100);
  const artH   = artW * (aiState.artImgEl.height / aiState.artImgEl.width);
  const x      = aiState.artX;
  const y      = aiState.artY;
  const frame  = Math.max(6, Math.round(artW * 0.04));

  // Dessiner la pièce
  ctx.drawImage(aiState.roomImgEl, 0, 0, canvas.width, canvas.height);

  // Ombre portée
  ctx.save();
  ctx.shadowColor    = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur     = Math.round(artW * 0.08);
  ctx.shadowOffsetX  = Math.round(artW * 0.02);
  ctx.shadowOffsetY  = Math.round(artW * 0.04);
  ctx.fillStyle = aiState.frameColor;
  ctx.fillRect(x - frame, y - frame, artW + frame * 2, artH + frame * 2);
  ctx.restore();

  // Cadre
  ctx.fillStyle = aiState.frameColor;
  ctx.fillRect(x - frame, y - frame, artW + frame * 2, artH + frame * 2);

  // Tableau
  ctx.drawImage(aiState.artImgEl, x, y, artW, artH);

  // Reflet subtil sur le cadre (effet laqué)
  ctx.save();
  ctx.globalAlpha = 0.08;
  const grad = ctx.createLinearGradient(x - frame, y - frame, x - frame, y + artH + frame);
  grad.addColorStop(0, '#fff');
  grad.addColorStop(1, 'transparent');
  ctx.fillStyle = grad;
  ctx.fillRect(x - frame, y - frame, artW + frame * 2, (artH + frame * 2) * 0.5);
  ctx.restore();
}

/** Re-dessine le canvas quand l'utilisateur bouge le slider de taille. */
function updateAIComposition() {
  if (!aiState.artImgEl) return;
  const canvas = document.getElementById('aiCanvas');
  const slider = document.getElementById('aiSizeSlider');
  const artW   = canvas.width * (parseInt(slider.value, 10) / 100);
  const artH   = artW * (aiState.artImgEl.height / aiState.artImgEl.width);
  // Recenter horizontalement en gardant Y
  aiState.artX = Math.max(0, Math.round((canvas.width - artW) / 2));
  aiState.artY = Math.max(0, Math.min(aiState.artY, canvas.height - artH - 10));
  drawAICanvas();
}

/** Change la couleur du cadre dans le canvas IA. */
function setAIFrame(swatch, color) {
  document.querySelectorAll('.ai-controls .fswatch').forEach(s => s.classList.remove('sel'));
  swatch.classList.add('sel');
  aiState.frameColor = color;
  drawAICanvas();
}

/** Permet de glisser le tableau sur le canvas. */
function setupAICanvasDrag(canvas) {
  // Supprimer les anciens listeners
  canvas.onmousedown = canvas.ontouchstart = null;

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width  / rect.width;
    const scaleY = canvas.height / rect.height;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top)  * scaleY,
    };
  }

  function isOnArtwork(px, py) {
    const slider = document.getElementById('aiSizeSlider');
    const artW = canvas.width * (parseInt(slider.value, 10) / 100);
    const artH = artW * (aiState.artImgEl?.height / aiState.artImgEl?.width || 0.75);
    return px >= aiState.artX - 20 && px <= aiState.artX + artW + 20 &&
           py >= aiState.artY - 20 && py <= aiState.artY + artH + 20;
  }

  function startDrag(e) {
    const pos = getPos(e);
    if (!isOnArtwork(pos.x, pos.y)) return;
    aiState.dragging  = true;
    aiState.dragOffX  = pos.x - aiState.artX;
    aiState.dragOffY  = pos.y - aiState.artY;
    canvas.style.cursor = 'grabbing';
    e.preventDefault();
  }

  function moveDrag(e) {
    if (!aiState.dragging) return;
    const pos    = getPos(e);
    const slider = document.getElementById('aiSizeSlider');
    const artW   = canvas.width * (parseInt(slider.value, 10) / 100);
    const artH   = artW * (aiState.artImgEl?.height / aiState.artImgEl?.width || 0.75);
    aiState.artX = Math.max(0, Math.min(pos.x - aiState.dragOffX, canvas.width  - artW));
    aiState.artY = Math.max(0, Math.min(pos.y - aiState.dragOffY, canvas.height - artH));
    drawAICanvas();
    e.preventDefault();
  }

  function endDrag() {
    aiState.dragging = false;
    canvas.style.cursor = 'grab';
  }

  canvas.addEventListener('mousedown',  startDrag);
  canvas.addEventListener('mousemove',  moveDrag);
  canvas.addEventListener('mouseup',    endDrag);
  canvas.addEventListener('mouseleave', endDrag);
  canvas.addEventListener('touchstart', startDrag, { passive: false });
  canvas.addEventListener('touchmove',  moveDrag,  { passive: false });
  canvas.addEventListener('touchend',   endDrag);
  canvas.style.cursor = 'grab';
}

/** Permet de tester un autre tableau dans la composition. */
function switchAIArtwork(id) {
  aiState.artworkId = id;
  const art = ARTWORKS.find(a => a.id === id);
  if (!art) return;

  document.getElementById('aiRecoTitle').textContent = art.title;
  document.getElementById('aiRecoPrice').textContent = `À partir de ${art.basePrice}€`;

  const artImg = new Image();
  artImg.onload = () => {
    aiState.artImgEl = artImg;
    drawAICanvas();
  };
  artImg.src = art.img;
}

/* ============================================================
   ONBOARDING — Quiz de préférences (première connexion)
============================================================ */

const OB_STEPS = [
  {
    key:      'styles',
    title:    "Quel univers artistique vous inspire ?",
    subtitle: "Vous pouvez choisir plusieurs styles",
    multiple: true,
    options: [
      { value: 'expressionist', icon: '🌀', label: 'Expressionniste', desc: 'Émotion brute, couleurs intenses' },
      { value: 'geometric',     icon: '📐', label: 'Géométrique',     desc: 'Formes, lignes, structure' },
      { value: 'fluid',         icon: '💧', label: 'Fluide',          desc: 'Douceur, mouvements organiques' },
      { value: 'minimalist',    icon: '⬜', label: 'Minimaliste',     desc: 'Épure, silence, espace' },
    ]
  },
  {
    key:      'ambiance',
    title:    "Quelle ambiance souhaitez-vous créer ?",
    subtitle: "L'atmosphère que vous voulez installer chez vous",
    multiple: false,
    options: [
      { value: 'warm',    icon: '🔥', label: 'Chaleureux',  desc: 'Ocres, oranges, terres' },
      { value: 'calm',    icon: '🌊', label: 'Apaisant',    desc: 'Bleus, gris, pastels doux' },
      { value: 'dynamic', icon: '⚡', label: 'Dynamique',   desc: 'Contrastes, noirs, couleurs vives' },
      { value: 'natural', icon: '🌿', label: 'Nature',      desc: 'Verts, dorés, beiges naturels' },
    ]
  },
  {
    key:      'room',
    title:    "Où vivra votre tableau ?",
    subtitle: "Pour adapter nos recommandations à votre espace",
    multiple: false,
    options: [
      { value: 'salon',        icon: '🛋️', label: 'Salon',           desc: 'Pièce à vivre principale' },
      { value: 'chambre',      icon: '🛏️', label: 'Chambre',          desc: 'Espace intime et reposant' },
      { value: 'bureau',       icon: '💼', label: 'Bureau',           desc: 'Espace de travail créatif' },
      { value: 'salle-manger', icon: '🍽️', label: 'Salle à manger',  desc: 'Ou autre espace de vie' },
    ]
  },
  {
    key:      'budget',
    title:    "Votre budget pour une œuvre ?",
    subtitle: "Toutes nos impressions Fine Art 320g à partir de 79€",
    multiple: false,
    options: [
      { value: 'under100', icon: '💚', label: 'Moins de 100€', desc: 'Format 40×50 cm' },
      { value: '100-150',  icon: '💛', label: '100€ – 150€',   desc: 'Format 50×70 cm' },
      { value: '150-200',  icon: '🧡', label: '150€ – 200€',   desc: 'Format 60×80 cm' },
      { value: 'over200',  icon: '❤️', label: '200€ et plus',  desc: 'Grand format 80×100 cm' },
    ]
  },
];

let obStep      = 0;
let obAnswers   = { styles: [], ambiance: null, room: null, budget: null };
let obFirstName = '';

function showOnboarding(firstName) {
  obStep      = 0;
  obAnswers   = { styles: [], ambiance: null, room: null, budget: null };
  obFirstName = firstName || (currentUser?.firstName || '');

  document.getElementById('obWelcomeLine').textContent =
    `Bienvenue, ${obFirstName} ! Personnalisons votre expérience.`;

  renderObStep();
  document.getElementById('onboardingModal').classList.add('open');
}

function renderObStep() {
  const step  = OB_STEPS[obStep];
  const total = OB_STEPS.length;

  // Progression
  document.getElementById('obProgressFill').style.width  = `${((obStep + 1) / total) * 100}%`;
  document.getElementById('obStepCounter').textContent   = `${obStep + 1} / ${total}`;

  // Bouton suivant / terminer
  const nextBtn = document.getElementById('obNextBtn');
  const skipBtn = document.getElementById('obSkipBtn');
  nextBtn.innerHTML = obStep < total - 1
    ? 'Suivant <span class="ob-arrow">→</span>'
    : 'Terminer ✓';
  skipBtn.textContent = obStep < total - 1 ? 'Passer cette étape' : 'Passer';

  // Valeurs déjà sélectionnées pour cet step
  const current = obAnswers[step.key];

  document.getElementById('obBody').innerHTML = `
    <div class="ob-step-content">
      <h2 class="ob-title">${step.title}</h2>
      <p  class="ob-subtitle">${step.subtitle}</p>
      <div class="ob-options ob-options-${step.multiple ? 'multi' : 'single'}">
        ${step.options.map(opt => {
          const selected = step.multiple
            ? (current || []).includes(opt.value)
            : current === opt.value;
          return `
            <div class="ob-option${selected ? ' ob-selected' : ''}"
                 data-value="${opt.value}"
                 onclick="toggleObOption(this, '${step.key}', '${opt.value}', ${step.multiple})">
              <div class="ob-opt-icon">${opt.icon}</div>
              <div class="ob-opt-label">${opt.label}</div>
              <div class="ob-opt-desc">${opt.desc}</div>
              <div class="ob-check">✓</div>
            </div>`;
        }).join('')}
      </div>
    </div>`;
}

function toggleObOption(el, key, value, multiple) {
  if (multiple) {
    // Multi-sélection
    if (obAnswers[key].includes(value)) {
      obAnswers[key] = obAnswers[key].filter(v => v !== value);
      el.classList.remove('ob-selected');
    } else {
      obAnswers[key].push(value);
      el.classList.add('ob-selected');
    }
  } else {
    // Sélection unique
    document.querySelectorAll('.ob-option').forEach(o => o.classList.remove('ob-selected'));
    obAnswers[key] = value;
    el.classList.add('ob-selected');
  }
}

async function nextOnboardingStep() {
  if (obStep < OB_STEPS.length - 1) {
    obStep++;
    renderObStep();
  } else {
    await finishOnboarding();
  }
}

function skipOnboarding() {
  if (obStep < OB_STEPS.length - 1) {
    obStep++;
    renderObStep();
  } else {
    closeOnboarding(false);
  }
}

async function finishOnboarding() {
  const token = sessionStorage.getItem('af_token');
  if (token) {
    try {
      await fetch('/api/preferences', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ token, ...obAnswers })
      });
    } catch { /* silent — préférences non critiques */ }
  }

  // Stocker localement pour personnaliser l'UI
  sessionStorage.setItem('af_prefs', JSON.stringify(obAnswers));

  closeOnboarding(true);
}

function closeOnboarding(withPersonalization) {
  document.getElementById('onboardingModal').classList.remove('open');

  if (withPersonalization && obAnswers.styles.length > 0) {
    // Appliquer le premier style comme filtre galerie
    const styleMap = { expressionist: 'expressionist', geometric: 'geometric', fluid: 'fluid', minimalist: 'minimalist' };
    const preferredStyle = styleMap[obAnswers.styles[0]];
    if (preferredStyle) {
      currentFilter = preferredStyle;
      renderGallery(document.getElementById('fullGallery'), ARTWORKS);
    }
    showToast(`Galerie personnalisée selon vos goûts ✓`);
    goPage('gallery');
  } else {
    showToast(`Bienvenue sur ArtFlow, ${obFirstName} !`);
    goPage('home');
  }
}

/** Ajoute le tableau recommandé au panier. */
function addAIToCart() {
  const art = ARTWORKS.find(a => a.id === aiState.artworkId);
  if (!art) return;
  const fmt   = art.formats[1] || art.formats[0];
  const price = calcPrice(art, fmt, 'Noir');
  cart.push({ id: art.id, title: art.title, artist: art.artist, format: fmt, frame: 'Noir', price, img: art.img });
  updateCart();
  saveState();
  showToast(t('toast_added'));
  openCartPanel();
}


/* ============================================================
   MODE SOMBRE
============================================================ */

function toggleDark() {
  document.body.classList.toggle('dark');
  localStorage.setItem('af_dark', document.body.classList.contains('dark') ? '1' : '0');
}

function loadDarkMode() {
  if (localStorage.getItem('af_dark') === '1') document.body.classList.add('dark');
}


/* ============================================================
   ANIMATIONS — Hero reveal + scroll-reveal
============================================================ */

/** Déclenche l'animation en cascade des éléments du hero. */
function triggerHeroAnimations() {
  document.body.classList.remove('intro-active');

  const heroLeft = document.querySelector('#page-home .hero-left');
  if (heroLeft) {
    [...heroLeft.children].forEach((el, i) => {
      el.style.transitionDelay = `${80 + i * 160}ms`;
      setTimeout(() => el.classList.add('hero-in'), 20);
    });
  }
  const heroRight = document.querySelector('#page-home .hero-right');
  if (heroRight) {
    heroRight.style.transitionDelay = '300ms';
    setTimeout(() => heroRight.classList.add('hero-in'), 20);
  }

  // Compteur animé sur les stats héros
  setTimeout(() => {
    document.querySelectorAll('.stat-num').forEach(el => {
      const m = el.textContent.match(/^(\d+)(.*)$/);
      if (!m) return;
      const target = parseInt(m[1]), suffix = m[2];
      let n = 0;
      const tid = setInterval(() => {
        n = Math.min(n + Math.ceil(target / 45), target);
        el.textContent = n + suffix;
        if (n >= target) clearInterval(tid);
      }, 20);
    });
  }, 420);
}

/** Active les animations d'apparition au scroll sur les sections statiques. */
function initScrollReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.09, rootMargin: '0px 0px -20px 0px' });

  document.querySelectorAll('.how-step, .testi, .value-card, .team-card').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 4) * 90}ms`;
    obs.observe(el);
  });
}


/* ============================================================
   INTRO — Animation d'ouverture (canvas + séquence CSS)
============================================================ */

(function initIntro() {
  loadDarkMode();

  const intro = document.getElementById('introScreen');
  if (!intro) { triggerHeroAnimations(); initScrollReveal(); return; }

  document.body.classList.add('intro-active');

  // Canvas : particules flottantes dorées & nacrées
  const canvas = document.getElementById('introCanvas');
  const ctx    = canvas.getContext('2d');
  let W, H, rafId;

  function resizeCanvas() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const pts = Array.from({ length: 110 }, () => ({
    x:  Math.random() * window.innerWidth,
    y:  Math.random() * window.innerHeight,
    r:  Math.random() * 2.4 + .35,
    vx: (Math.random() - .5) * .55,
    vy: (Math.random() - .5) * .55,
    a:  Math.random() * .55 + .08,
    gold: Math.random() > .48
  }));

  function drawFrame() {
    ctx.clearRect(0, 0, W, H);
    pts.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.gold
        ? `rgba(201,168,76,${p.a})`
        : `rgba(240,235,227,${p.a * .5})`;
      ctx.fill();
    });
    rafId = requestAnimationFrame(drawFrame);
  }
  drawFrame();

  const exitTimer = setTimeout(doExit, 3300);

  function doExit() {
    clearTimeout(exitTimer);
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resizeCanvas);
    intro.classList.add('intro-exit');
    setTimeout(() => {
      intro.remove();
      triggerHeroAnimations();
      initScrollReveal();
    }, 760);
  }

  window.skipIntro = doExit;
})();

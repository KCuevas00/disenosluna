/**
 * ═════════════════════════════════════════════════════════════════════
 * DISEÑOS LUNA — BILINGUAL TRANSLATION ENGINE (EN / ES)
 * Provides seamless English <-> Spanish toggling across Landing & Order pages.
 * Persists selection in localStorage and updates all [data-i18n] nodes.
 * ═════════════════════════════════════════════════════════════════════
 */

(function () {
  const STORAGE_KEY = 'disenos_luna_lang';
  const STORAGE_CHOSEN_KEY = 'disenos_luna_lang_chosen';

  const translations = {
    en: {
      // Top Bar & Nav
      top_tagline: 'Digital invitations for your special day',
      nav_packages: 'Packages',
      nav_examples: 'Examples',
      nav_reviews: 'Reviews',
      nav_how_it_works: 'How It Works',
      nav_order_contact: 'Order / Contact',
      nav_faq: 'FAQ',
      nav_order_now: 'Order Now',
      nav_order_form: 'Order Form',

      // Hero Section
      hero_title: 'Digital invitations for your special day.',
      hero_subhead: 'Weddings, quinceañeras, birthdays & more.',
      hero_starting_at: 'Starting at',
      hero_btn_examples: 'View Live Examples',
      hero_btn_pricing: 'See Packages & Pricing',
      hero_bullet_1: 'No apps needed — opens in any phone browser',
      hero_bullet_2: 'Easy to share via text, WhatsApp & social media',
      hero_bullet_3: 'Preview ready in 2–3 days • Active for 12 months',
      hero_reel_1: 'Gold • Premium',
      hero_reel_2: 'Blush • Premium',
      hero_reel_3: 'Mint • Basic',
      hero_float_badge: 'Live Demo ↗',
      hero_reels_hint: 'Tap preview to open & test the live invitation ↗',

      // Pricing Section
      pricing_eyebrow: 'SIMPLE TRANSPARENT PRICING',
      pricing_title: 'Choose your invitation package.',
      pricing_desc: 'One flat fee. No subscriptions. Your website stays online for a full 12 months.',
      pkg_basic_title: 'Basic',
      pkg_basic_desc: 'A complete digital invitation with everything your guests need.',
      pkg_basic_f1: 'Custom invitation website',
      pkg_basic_f2: 'Interactive 3D opening envelope',
      pkg_basic_f3: 'Custom wax seal / monogram',
      pkg_basic_f4: 'Photo centerpiece (celebrant or couple)',
      pkg_basic_f5: 'Event schedule & timeline',
      pkg_basic_f6: 'One-tap Google & Apple Maps',
      pkg_basic_f7: 'Online RSVP with live Google Sheets tracker',
      pkg_basic_f8: 'Custom event colors',
      pkg_basic_f9: 'Text / WhatsApp link preview card',
      pkg_basic_btn: 'Order Basic ($55)',

      pkg_popular_tag: 'RECOMMENDED',
      pkg_premium_title: 'Premium',
      pkg_premium_desc: 'The full interactive experience.',
      pkg_premium_f0: 'Everything in Basic, plus:',
      pkg_premium_f1: 'Background music — song of choice',
      pkg_premium_f2: 'Live event countdown',
      pkg_premium_f3: 'Falling celebration petals / particles',
      pkg_premium_f4: 'Court of honor / party members section',
      pkg_premium_f5: 'Additional photo sections',
      pkg_premium_f6: 'Custom landing page & envelope backgrounds',
      pkg_premium_f7: 'More design customization & bilingual (EN/ES)',
      pkg_premium_btn: 'Order Premium ($70)',
      hl_1_title: '2–3 Day Preview',
      hl_1_sub: 'Fast turnaround with revisions before you share',
      hl_2_title: 'Unlimited Shares',
      hl_2_sub: 'Send via text, WhatsApp & Instagram DMs',
      hl_3_title: 'Google Sheets RSVP',
      hl_3_sub: 'Every guest response tracked automatically',
      hl_4_title: 'Active 12 Months',
      hl_4_sub: 'Online a full year as a digital keepsake',
      pricing_addons_heading: 'ADD ONS:',
      pricing_addon_qr_name: 'Table Card QR Code + Shared photo album',

      // Examples Section
      examples_eyebrow: 'PORTFOLIO SAMPLES',
      examples_title: 'See real live examples.',
      examples_desc: 'Tap any example below to open and test the actual invitation website. Tap the wax seal to open the envelope and experience the music and animations.',
      ex1_tag: 'Mint Green & Silver',
      ex1_tier: 'Basic — $55',
      ex1_name: 'Mint & Silver Signature',
      ex1_meta: 'Quinceañera • Single Language',
      ex1_btn: 'Open Live Demo ↗',
      ex2_tag: 'Champagne Gold',
      ex2_tier: 'Premium — $70',
      ex2_name: 'Gold Signature — Premium Preview',
      ex2_meta: 'Quinceañera • Bilingual (EN/ES) & Music',
      ex2_btn: 'Open Live Demo ↗',

      // Reviews Section
      reviews_eyebrow: 'CLIENT REVIEWS',
      reviews_title: 'Loved by families & celebrants.',
      reviews_desc: 'Real recommendations from families who celebrated with Diseños Luna on Facebook.',
      reviews_summary_pill: '★ 5.0 / 5 • Recommended on Facebook',
      review_badge_fb: 'Recommends on Facebook',
      reviews_cta_btn: 'Read All Reviews on Facebook ↗',

      // How It Works
      steps_eyebrow: 'SIMPLE PROCESS',
      steps_title: 'How it works.',
      steps_desc: 'From your message to your guests opening their invitation in 3 simple steps.',
      step1_h: 'Send your details',
      step1_p: 'Message us or submit our quick 2-step form with your event type, date, venues, colors, photo, and song choice.',
      step2_h: 'We build your invitation',
      step2_p: 'We build your custom website in 2–3 days and send you a private preview link to test the envelope, music, and RSVP.',
      step3_h: 'Share your link',
      step3_p: 'Once approved, share freely with unlimited guests via text, WhatsApp, or DMs — active for 12 months with live RSVP tracking.',

      // Order / Contact Section
      contact_eyebrow: 'GET STARTED',
      contact_title: 'Ready to create your invitation?',
      contact_desc: 'Choose the easiest option for you — submit via our intake form or message us directly.',
      opt1_badge: 'Option 1',
      opt1_title: 'Complete Online Order & Intake Form',
      opt1_sub: 'Fill out your celebration details, timeline, venues, and upload your cover photo directly.',
      opt1_btn: 'Open Online Order Form ↗',
      opt2_badge: 'Option 2',
      opt2_title: 'Or Just DM Me!',
      opt2_sub: 'Prefer to message directly? Send me a DM with all of the following:',
      opt2_summary: 'View list of what is required',
      req_item_1_html: '<strong>Event Type &amp; Date</strong> (Quinceañera, Wedding, Birthday, etc.)',
      req_item_2_html: '<strong>Celebrant or Couple Name(s)</strong>',
      req_item_3_html: '<strong>Venue Address(es) &amp; Timeline</strong> (Ceremony &amp; reception times)',
      req_item_4_html: '<strong>Theme Colors &amp; Package</strong> (Basic $55 or Premium $70)',
      req_item_5_html: '<strong>Song Choice &amp; Photo(s)</strong> (Cover photo &amp; background music link)',

      // FAQ Section
      faq_eyebrow: 'COMMON QUESTIONS',
      faq_title: 'Frequently Asked Questions',
      faq_q1: 'How do my guests open the invitation?',
      faq_a1: 'You send your guests a direct web link (via text message, WhatsApp, or social media). They tap the link and it opens instantly in Safari, Chrome, or any mobile browser. They do not need to download an app or create an account.',
      faq_q2: 'How does the background music work?',
      faq_a2: 'You tell us what song you want (artist and title) or send us the audio file. We set it up so that when your guests tap to open the virtual envelope, the song begins playing seamlessly. Guests can pause or adjust the volume at any time with the on-screen button.',
      faq_q3: 'Can the invitation be in both English and Spanish?',
      faq_a3: 'Yes! Full bilingual toggle (English and Spanish) is included with the Premium package ($70). Your guests can switch between languages with a single tap on the screen.',
      faq_q4: 'How long does my invitation website stay active?',
      faq_a4: 'Your invitation website stays online and accessible throughout your event and for a full year (12 months) after your celebration as an interactive digital keepsake.',
      faq_q5: 'How do I pay?',
      faq_a5: 'We accept Zelle, Venmo, and card payments. Once we review your order details, a deposit is required before we begin designing your custom website.',

      // Footer
      footer_tagline: 'Custom digital event invitations for weddings, quinceañeras, birthdays & celebrations.',
      footer_rights: '© 2026 Diseños Luna. All rights reserved.',
      footer_privacy: 'Privacy Policy',
      footer_terms: 'Terms & Deposit Policy',
      footer_credit_html: 'Website made by <a href="https://kevincuevas.com" target="_blank" rel="noopener noreferrer">Kevin Cuevas</a>',

      // Chat Bubble Menu (Landing Page)
      chat_header: 'Get in Touch',
      chat_ig: 'DM on Instagram',
      chat_fb: 'DM on Facebook',
      chat_wa: 'WhatsApp',
      chat_wa_sub: '(815) 242-7556',
      chat_close: 'Close Menu',
      chat_dismiss: 'Dismiss',

      dm_wa_label: 'WhatsApp (815) 242-7556',
      dm_ig_label: 'Instagram (@disenosluna815)',
      dm_tt_label: 'TikTok (@disenosluna)',
      dm_fb_label: 'Facebook (Diseños Luna)',

      // ── ORDER FORM STRINGS ──
      order_back_home: 'Back to Homepage',
      order_hero_eyebrow: 'CUSTOM DIGITAL STATIONERY • WEDDINGS • QUINCEAÑERAS',
      order_hero_title: 'Order your custom invitation.',
      order_hero_sub: 'Choose your package, enter your celebration details, and submit your order. No payment is required today — we’ll review your details and reach out to confirm before design begins.',
      step_ind_1: 'Package & Basics',
      step_ind_2: 'Invitation Details',
      step_ind_3: 'Submit Order',

      draft_saved_notice: 'Progress saved automatically on this device.',
      draft_resume_step2_btn: 'Resume Step 2 →',
      draft_clear_btn: 'Start Fresh / Clear Form',

      step1_card1_title: 'Select Your Package',
      step1_card1_sub: 'One flat fee. No subscriptions or hidden costs.',
      addon_title: 'Optional Add-On: QR Table Cards + Shared Photo Album',
      addon_badge: '+$20',
      addon_desc: 'Print-ready 4×6 & 5×7 table signage with a custom QR code so guests can scan at your reception to upload and share photos to your private event photo album.',

      step1_card2_title: 'Your Contact Information',
      step1_card2_sub: 'Where we will contact you to confirm details, arrange your deposit, and send your private invitation preview link.',
      lbl_client_name: 'Your Full Name',
      ph_client_name: 'e.g. Maria Gonzalez',
      err_client_name: 'Please enter your full name.',
      lbl_client_phone: 'Phone / WhatsApp Number',
      ph_client_phone: '(555) 000-0000',
      err_client_phone: 'Please enter a valid phone number.',
      lbl_client_email: 'Email Address',
      ph_client_email: 'maria@example.com',
      err_client_email: 'Please enter a valid email address.',
      lbl_social_handle: 'Instagram or TikTok (Optional)',
      ph_social_handle: '@username',
      lbl_pref_contact: 'Preferred Contact Method',

      step1_card3_title: 'Basic Event Details',
      step1_card3_sub: 'Let us know who we are celebrating and the date of your celebration.',
      lbl_event_type: 'Celebration Type',
      opt_evt_select: 'Select celebration...',
      opt_evt_quince: 'Quinceañera (15th Birthday)',
      opt_evt_wedding: 'Wedding',
      opt_evt_graduation: 'Graduation',
      opt_evt_birthday: 'Milestone Birthday',
      opt_evt_babyshower: 'Baby Shower / Gender Reveal',
      opt_evt_baptism: 'Baptism / First Communion',
      opt_evt_anniversary: 'Anniversary',
      opt_evt_other: 'Other Celebration',
      err_event_type: 'Please select an event type.',
      lbl_celebrant_name: 'Celebrant or Couple Name(s)',
      ph_celebrant_name: 'e.g. Camila Navarro or Maria & Carlos',
      err_celebrant_name: 'Please enter the celebrant or couple name(s).',
      lbl_event_date: 'Event Date',
      err_event_date: 'Please select your event date.',

      summary_selected_pkg: 'Selected Package:',
      summary_addon_label: 'QR Table Cards & Photo Album:',
      summary_total_label: 'Estimated Total:',
      payment_notice_html: '<strong>No payment required now:</strong> You’ll add your venues, colors, and music on the next step. We’ll contact you directly to confirm before any deposit or design work begins.',
      btn_continue_step2: 'Continue to Step 2: Event Details →',
      step1_submit_note: 'You will complete your invitation timeline, song choice, venues, and photos on the next step.',

      step2_badge: 'Step 2 of 2',
      step2_title: 'Invitation Specifications',
      step2_desc: 'Fill out your celebration details below. Anything marked optional can be skipped or sent later.',
      step2_badge_prefix: 'Selected Package:',
      step2_back_btn: '← Edit Package / Basics',
      step2_help_text: 'Missing an address or song choice right now?',
      step2_btn_save_progress: 'Save Progress',
      step2_btn_saved_ok: 'Saved on this device ✓',
      step2_btn_whatsapp: 'Message Us on WhatsApp →',

      recap_title: 'Client & Celebration Summary',
      recap_sub: 'Captured from Step 1. Click edit if you need to adjust any contact or date details.',
      recap_edit_btn: 'Edit Details',
      recap_lbl_name: 'Client Name',
      recap_lbl_phone: 'Phone / WhatsApp',
      recap_lbl_email: 'Email Address',
      recap_lbl_contact: 'Preferred Contact',
      recap_lbl_celebrant: 'Celebrant / Couple',
      recap_lbl_event: 'Event Type & Date',

      step2_card1_title: 'Theme, Colors & Language',
      step2_card1_sub: 'Any colors you want — we’ll custom-match the entire invitation to your dress, flowers, or theme.',
      lbl_theme_colors: 'Theme & Colors',
      ph_theme_colors: 'Any colors! e.g. Sage Green & Gold, Burgundy & Champagne, Blush Pink...',
      err_theme_colors: 'Please enter your celebration theme and colors.',
      lbl_theme_hint: 'Share any main color(s), accent metal (gold, silver, rose gold), and floral or theme vibe.',
      lbl_invitation_language: 'Invitation Language',
      hint_lang_basic: 'Basic ($55) includes single language (English or Spanish). Bilingual is included in Premium ($70).',
      hint_lang_premium: 'Includes full bilingual English & Spanish translation in your invitation.',

      step2_card2_title: 'Venues, Addresses & Schedule',
      step2_card2_sub: 'We configure 1-tap Google & Apple Maps directions for your guests.',
      lbl_church: 'Ceremony / Church Information (Optional)',
      ph_church: 'Church / Ceremony Venue Name, Full Address, and Start Time\ne.g. Saint Patrick Catholic Church, Chicago, IL — 2:00 PM',
      hint_church: 'Leave blank if ceremony and reception are at the same location.',
      lbl_reception: 'Reception / Banquet Hall Information',
      btn_same_venue: 'Same as Ceremony',
      ph_reception: 'Hall / Venue Name, Full Address, and Start Time\ne.g. The Grand Palace Ballroom, Chicago, IL — 5:00 PM',
      err_reception: 'Please enter your reception hall or banquet venue information.',
      lbl_milestones: 'Schedule Timeline Milestones (Optional)',
      btn_fill_quince_timeline: '✨ Fill Sample Quinceañera Timeline',
      btn_fill_wedding_timeline: '✨ Fill Sample Wedding Timeline',
      ph_milestones: 'e.g.\n5:00 PM — Cocktail & Welcome\n6:00 PM — Grand Entrance\n6:30 PM — Dinner\n8:00 PM — Waltz & Toast / Vals y Brindis\n9:00 PM — Dance & Party',

      step2_card4_title: 'Personalization, Music & Court',
      step2_card4_sub: 'Tailor the interactive features of your digital invitation.',
      lbl_music: 'Background Song Request',
      lbl_countdown: 'Live Event Countdown',
      lbl_dedication: 'Quote, Bible Verse, or Dedication Message (Optional)',
      ph_dedication: 'e.g. "A special day to celebrate family, love, and new beginnings..." or your favorite verse',
      lbl_court: 'Court of Honor / Padrinos / Party Members (Optional)',
      lbl_dress_code: 'Dress Code Guidelines (Optional)',
      ph_dress_code: 'Any dress code — e.g. Formal, Semi-formal, Vaquero, or colors to avoid',
      lbl_registry: 'Gift Registry / Wishing Well (Optional)',
      ph_registry: 'Any preference — e.g. Cash / envelopes, Zelle, Venmo, or registry link',
      btn_upgrade_premium: 'Switch to Premium (+$15)',

      step2_card5_title: 'Photos & Images',
      step2_card5_sub: 'No need to upload now — send easily right after submitting.',
      lbl_photos_after_submit_title: 'Photos: Send After Submitting Your Order',
      lbl_photos_after_submit_desc: 'To avoid file upload limits or losing your typed details, submit your event information first. Right on the next screen, you’ll get a 1-tap button to send your photos on WhatsApp, Facebook, or Instagram!',
      lbl_cloud_link: 'Or Share a Cloud Album Link (Optional — Google Photos, iCloud, Drive, Dropbox)',
      ph_cloud_link: 'drive.google.com/... or photos.app.goo.gl/... or icloud.com/...',
      hint_cloud_link: 'Have your photos in Google Drive, Google Photos, or iCloud? Paste the link here and we’ll recognize it automatically.',

      step2_card6_title: 'Special Notes & Final Review',
      step2_card6_sub: 'Any extra requests, optional add-ons, and a copy of your order for your records.',
      lbl_notes: 'Additional Notes or Requests (Optional)',
      ph_notes: 'Tell us about any specific animations, fonts, colors to avoid, or questions...',
      step2_addons_heading: 'Optional Add-Ons (Before You Submit)',
      copy_notice_title: 'Want a copy for your own records?',
      copy_notice_desc_html: 'Right after submitting, you’ll be able to <strong>email a copy to yourself</strong>, <strong>download a receipt file</strong>, or <strong>copy your full order summary</strong> in one tap.',

      btn_submit_order: 'Submit Invitation Order',
      step2_submit_note: 'Once submitted, we’ll review your specifications and contact you directly to confirm your order and arrange your deposit before design work begins.',

      step3_title: 'Order received!',
      step3_sub: 'We’ve received your invitation details. We’ll review everything and contact you directly to confirm your order and arrange your deposit before design work begins.',
      step3_badge_next: 'Next Step',
      step3_photos_action_title: 'Send Your Celebration Photos',
      step3_photos_action_desc: 'Now send your favorite photos (cover photo, court of honor, and gallery) directly to us via WhatsApp, Facebook, or Instagram so our design team can begin your preview:',
      btn_send_photos_wa_order: 'Send Photos on WhatsApp (815) 242-7556',
      btn_send_photos_fb: 'Or Send on Facebook',
      btn_send_photos_ig: 'Or Send on Instagram',

      rec_lbl_client: 'Client Name:',
      rec_lbl_celebrant: 'Celebrant / Couple:',
      rec_lbl_package: 'Selected Package:',
      rec_lbl_event_date: 'Event Date:',
      rec_lbl_order_ref: 'Order Reference:',
      rec_lbl_cloud: 'Photos Link:',
      rec_lbl_status: 'Status:',
      rec_val_status: 'Details Submitted • Deposit Pending',

      step3_save_title: 'Save a Copy for Your Records',
      step3_save_sub: 'Keep a copy of everything you just submitted for easy reference:',
      btn_email_copy: 'Email Copy to Myself',
      btn_download_receipt: 'Download Receipt (.txt)',
      btn_copy_summary: 'Copy Order Details',
      btn_copy_summary_done: 'Order Details Copied! ✓',
      summary_preview_toggle: 'View full submitted details',

      conf_channels_title: 'Have Questions or Want to Chat?',
      conf_channels_sub: 'Need to send extra photos or have a quick question? Message us anytime directly on social media:',
      btn_new_order: 'Start Another Order',
      btn_back_home: 'Back to Home',
      order_footer_text: 'Diseños Luna • Handcrafted Digital Wedding & Event Invitations'
    },

    es: {
      // Top Bar & Nav
      top_tagline: 'Invitaciones digitales para tu día especial',
      nav_packages: 'Paquetes',
      nav_examples: 'Ejemplos',
      nav_reviews: 'Reseñas',
      nav_how_it_works: 'Cómo Funciona',
      nav_order_contact: 'Pedir / Contacto',
      nav_faq: 'Preguntas',
      nav_order_now: 'Ordenar Ahora',
      nav_order_form: 'Formulario',

      // Hero Section
      hero_title: 'Invitaciones digitales para tu día especial.',
      hero_subhead: 'Bodas, quinceañeras, cumpleaños y más.',
      hero_starting_at: 'Desde',
      hero_btn_examples: 'Ver Ejemplos en Vivo',
      hero_btn_pricing: 'Ver Paquetes y Precios',
      hero_bullet_1: 'Sin descargar aplicaciones — abre en cualquier celular',
      hero_bullet_2: 'Fácil de compartir por WhatsApp, mensajes y redes',
      hero_bullet_3: 'Vista previa lista en 2–3 días • Activa por 12 meses',
      hero_reel_1: 'Dorado • Premium',
      hero_reel_2: 'Rosa • Premium',
      hero_reel_3: 'Menta • Básico',
      hero_float_badge: 'Demo en Vivo ↗',
      hero_reels_hint: 'Toca la vista previa para abrir la invitación en vivo ↗',

      // Pricing Section
      pricing_eyebrow: 'PRECIOS CLAROS Y TRANSPARENTES',
      pricing_title: 'Elige tu paquete de invitación.',
      pricing_desc: 'Un solo pago. Sin suscripciones. Tu página web permanece activa durante 12 meses completos.',
      pkg_basic_title: 'Básico',
      pkg_basic_desc: 'Una invitación digital completa con todo lo necesario para tus invitados.',
      pkg_basic_f1: 'Página web de invitación personalizada',
      pkg_basic_f2: 'Sobre 3D interactivo con apertura real',
      pkg_basic_f3: 'Sello de cera personalizado / monograma',
      pkg_basic_f4: 'Foto principal (quinceañera o festejados)',
      pkg_basic_f5: 'Itinerario y programa del evento',
      pkg_basic_f6: 'Dirección con 1 toque en Google y Apple Maps',
      pkg_basic_f7: 'RSVP en línea con control automático en Google Sheets',
      pkg_basic_f8: 'Colores personalizados de tu fiesta',
      pkg_basic_f9: 'Tarjeta de vista previa para WhatsApp y mensajes',
      pkg_basic_btn: 'Pedir Básico ($55)',

      pkg_popular_tag: 'RECOMENDADO',
      pkg_premium_title: 'Premium',
      pkg_premium_desc: 'La experiencia interactiva completa.',
      pkg_premium_f0: 'Todo lo del paquete Básico, más:',
      pkg_premium_f1: 'Música de fondo — la canción que tú elijas',
      pkg_premium_f2: 'Reloj de cuenta regresiva en vivo',
      pkg_premium_f3: 'Efecto de pétalos o partículas flotantes',
      pkg_premium_f4: 'Sección para corte de honor o damas y chambelanes',
      pkg_premium_f5: 'Galería de fotos adicionales',
      pkg_premium_f6: 'Fondos personalizados en portada y sobre',
      pkg_premium_f7: 'Mayor personalización de diseño y versión bilingüe (EN/ES)',
      pkg_premium_btn: 'Pedir Premium ($70)',
      hl_1_title: 'Lista en 2–3 Días',
      hl_1_sub: 'Entrega rápida con cambios antes de compartir',
      hl_2_title: 'Envíos Ilimitados',
      hl_2_sub: 'Comparte por WhatsApp, mensajes y redes',
      hl_3_title: 'Control en Google Sheets',
      hl_3_sub: 'Cada confirmación se guarda automáticamente',
      hl_4_title: 'Activa 12 Meses',
      hl_4_sub: 'En línea un año completo como recuerdo digital',
      pricing_addons_heading: 'ADICIONALES:',
      pricing_addon_qr_name: 'Tarjetas QR para Mesas + Álbum de fotos compartido',

      // Examples Section
      examples_eyebrow: 'MUESTRAS DE TRABAJO',
      examples_title: 'Mira ejemplos reales en vivo.',
      examples_desc: 'Toca cualquier ejemplo abajo para abrir y probar la invitación real. Presiona el sello de cera para abrir el sobre y disfrutar de la música y animaciones.',
      ex1_tag: 'Verde Menta y Plata',
      ex1_tier: 'Básico — $55',
      ex1_name: 'Verde Menta y Plata Signature',
      ex1_meta: 'Quinceañera • Un Solo Idioma',
      ex1_btn: 'Ver Demo en Vivo ↗',
      ex2_tag: 'Dorado Champán',
      ex2_tier: 'Premium — $70',
      ex2_name: 'Dorado Signature — Vista Premium',
      ex2_meta: 'Quinceañera • Bilingüe (EN/ES) y Música',
      ex2_btn: 'Ver Demo en Vivo ↗',

      // Reviews Section
      reviews_eyebrow: 'OPINIONES DE CLIENTES',
      reviews_title: 'Lo que dicen nuestras familias.',
      reviews_desc: 'Recomendaciones reales de familias que celebraron con Diseños Luna en Facebook.',
      reviews_summary_pill: '★ 5.0 / 5 • Recomendado en Facebook',
      review_badge_fb: 'Recomienda en Facebook',
      reviews_cta_btn: 'Ver Todas las Reseñas en Facebook ↗',

      // How It Works
      steps_eyebrow: 'PROCESO SENCILLO',
      steps_title: 'Cómo funciona.',
      steps_desc: 'Desde tu pedido hasta que tus invitados reciban su invitación en 3 sencillos pasos.',
      step1_h: 'Envía tus datos',
      step1_p: 'Llena nuestro rápido formulario de 2 pasos o mándanos mensaje con tu evento, fecha, salones, colores, foto y música.',
      step2_h: 'Diseñamos tu invitación',
      step2_p: 'Creamos tu página web personalizada en 2–3 días y te mandamos un enlace privado para que revises el sobre, música y RSVP.',
      step3_h: 'Comparte tu enlace',
      step3_p: 'Una vez aprobada, comparte libremente con invitados ilimitados por WhatsApp o mensajes — activa por 12 meses con control de RSVP.',

      // Order / Contact Section
      contact_eyebrow: 'COMENZAR',
      contact_title: '¿Lista para crear tu invitación?',
      contact_desc: 'Elige la opción más fácil para ti — completa el formulario en línea o mándanos mensaje directo.',
      opt1_badge: 'Opción 1',
      opt1_title: 'Llenar Formulario de Pedido en Línea',
      opt1_sub: 'Ingresa los datos de tu fiesta, horarios, salones y sube tu foto directamente.',
      opt1_btn: 'Abrir Formulario de Pedido ↗',
      opt2_badge: 'Opción 2',
      opt2_title: '¡O Mándame un Mensaje Directo!',
      opt2_sub: '¿Prefieres mensaje directo? Escríbeme con lo siguiente:',
      opt2_summary: 'Ver lista de datos requeridos',
      req_item_1_html: '<strong>Tipo de Evento y Fecha</strong> (Quinceañera, Boda, Cumpleaños, etc.)',
      req_item_2_html: '<strong>Nombre(s) de la Quinceañera o Festejados</strong>',
      req_item_3_html: '<strong>Dirección(es) de Iglesia y Salón</strong> (Horarios de misa y fiesta)',
      req_item_4_html: '<strong>Colores del Tema y Paquete</strong> (Básico $55 o Premium $70)',
      req_item_5_html: '<strong>Canción y Foto(s)</strong> (Foto de portada y enlace de música)',
 
       // FAQ Section
       faq_eyebrow: 'PREGUNTAS FRECUENTES',
       faq_title: 'Preguntas Frecuentes',
       faq_q1: '¿Cómo abren la invitación mis invitados?',
       faq_a1: 'Les envías un enlace directo (por WhatsApp, mensaje de texto o redes sociales). Al tocar el enlace se abre al instante en Safari, Chrome o cualquier navegador. No necesitan descargar aplicaciones ni crear cuentas.',
       faq_q2: '¿Cómo funciona la música de fondo?',
       faq_a2: 'Nos indicas la canción que deseas (artista y título) o nos mandas el archivo. La configuramos para que al tocar el sobre virtual, la música comience a sonar automáticamente. Tus invitados pueden pausar o controlar el volumen cuando quieran.',
       faq_q3: '¿La invitación puede ser en Inglés y Español?',
       faq_a3: '¡Sí! La opción bilingüe completa (Inglés y Español) está incluida con el paquete Premium ($70). Tus invitados pueden alternar entre ambos idiomas con un solo toque en la pantalla.',
       faq_q4: '¿Cuánto tiempo permanece activa mi página de invitación?',
       faq_a4: 'Tu página de invitación se mantiene activa en línea durante todo tu evento y durante 1 año completo (12 meses) después de tu fiesta como un recuerdo digital interactivo.',
       faq_q5: '¿Cuáles son las formas de pago?',
       faq_a5: 'Aceptamos Zelle, Venmo y tarjetas. Una vez revisados los datos de tu evento, se requiere un depósito antes de comenzar el diseño de tu página web personalizada.',
 
       // Footer
       footer_tagline: 'Invitaciones digitales personalizadas para bodas, quinceañeras, cumpleaños y celebraciones especiales.',
       footer_rights: '© 2026 Diseños Luna. Todos los derechos reservados.',
       footer_privacy: 'Política de Privacidad',
       footer_terms: 'Términos y Política de Depósito',
       footer_credit_html: 'Sitio web hecho por <a href="https://kevincuevas.com" target="_blank" rel="noopener noreferrer">Kevin Cuevas</a>',
 
       // Chat Bubble Menu (Landing Page)
       chat_header: 'Platica con Nosotros',
       chat_ig: 'DM por Instagram',
       chat_fb: 'DM por Facebook',
       chat_wa: 'WhatsApp',
       chat_wa_sub: '(815) 242-7556',
       chat_close: 'Cerrar Menú',
       chat_dismiss: 'Ocultar',
 
       dm_wa_label: 'WhatsApp (815) 242-7556',
       dm_ig_label: 'Instagram (@disenosluna815)',
       dm_tt_label: 'TikTok (@disenosluna)',
       dm_fb_label: 'Facebook (Diseños Luna)',

      // ── ORDER FORM STRINGS ──
      order_back_home: 'Volver al Inicio',
      order_hero_eyebrow: 'INVITACIONES DIGITALES • BODAS • QUINCEAÑERAS',
      order_hero_title: 'Ordena tu invitación personalizada.',
      order_hero_sub: 'Elige tu paquete, ingresa los datos de tu fiesta y envía tu pedido. No pagas hoy — revisaremos tus detalles y te contactaremos para confirmar antes de comenzar el diseño.',
      step_ind_1: 'Paquete y Datos',
      step_ind_2: 'Detalles del Evento',
      step_ind_3: 'Enviar Pedido',

      draft_saved_notice: 'Tu progreso se guarda automáticamente en este dispositivo.',
      draft_resume_step2_btn: 'Continuar en Paso 2 →',
      draft_clear_btn: 'Empezar de Nuevo / Limpiar',

      step1_card1_title: 'Selecciona tu Paquete',
      step1_card1_sub: 'Un solo pago fijo. Sin suscripciones ni costos ocultos.',
      addon_title: 'Adicional Opcional: Tarjetas QR para Mesas + Álbum de Fotos',
      addon_badge: '+$20',
      addon_desc: 'Diseños listos para imprimir (4×6 y 5×7) con código QR personalizado para que tus invitados escaneen desde su mesa y suban sus fotos a tu álbum privado del evento.',

      step1_card2_title: 'Tus Datos de Contacto',
      step1_card2_sub: 'Donde nos comunicaremos contigo para confirmar detalles, coordinar tu depósito y enviarte tu enlace de vista previa.',
      lbl_client_name: 'Tu Nombre Completo',
      ph_client_name: 'ej. María González',
      err_client_name: 'Por favor ingresa tu nombre completo.',
      lbl_client_phone: 'Teléfono / WhatsApp',
      ph_client_phone: '(555) 000-0000',
      err_client_phone: 'Por favor ingresa un número de teléfono válido.',
      lbl_client_email: 'Correo Electrónico',
      ph_client_email: 'maria@ejemplo.com',
      err_client_email: 'Por favor ingresa un correo electrónico válido.',
      lbl_social_handle: 'Instagram o TikTok (Opcional)',
      ph_social_handle: '@usuario',
      lbl_pref_contact: 'Método de Contacto Preferido',

      step1_card3_title: 'Datos Básicos del Evento',
      step1_card3_sub: 'Cuéntanos a quién celebramos y la fecha de tu gran día.',
      lbl_event_type: 'Tipo de Celebración',
      opt_evt_select: 'Selecciona una celebración...',
      opt_evt_quince: 'Quinceañera',
      opt_evt_wedding: 'Boda',
      opt_evt_graduation: 'Graduación',
      opt_evt_birthday: 'Cumpleaños Especial',
      opt_evt_babyshower: 'Baby Shower / Revelación de Género',
      opt_evt_baptism: 'Bautizo / Primera Comunión',
      opt_evt_anniversary: 'Aniversario',
      opt_evt_other: 'Otra Celebración',
      err_event_type: 'Por favor selecciona el tipo de evento.',
      lbl_celebrant_name: 'Nombre(s) del Festejado(a) o Pareja',
      ph_celebrant_name: 'ej. Camila Navarro o María y Carlos',
      err_celebrant_name: 'Por favor ingresa el nombre del festejado(a) o pareja.',
      lbl_event_date: 'Fecha del Evento',
      err_event_date: 'Por favor selecciona la fecha de tu evento.',

      summary_selected_pkg: 'Paquete Seleccionado:',
      summary_addon_label: 'Tarjetas QR y Álbum de Fotos:',
      summary_total_label: 'Total Estimado:',
      payment_notice_html: '<strong>Sin pago hoy:</strong> En el siguiente paso agregarás salones, colores y música. Te contactaremos directamente para confirmar antes de pedir depósito o iniciar el diseño.',
      btn_continue_step2: 'Continuar al Paso 2: Detalles del Evento →',
      step1_submit_note: 'Completarás el itinerario, canción, salones y fotos en el siguiente paso.',

      step2_badge: 'Paso 2 de 2',
      step2_title: 'Especificaciones de tu Invitación',
      step2_desc: 'Completa los datos de tu celebración abajo. Todo lo marcado como opcional puede omitirse o enviarse después.',
      step2_badge_prefix: 'Paquete Seleccionado:',
      step2_back_btn: '← Modificar Paquete / Datos',
      step2_help_text: '¿Te falta una dirección o canción en este momento?',
      step2_btn_save_progress: 'Guardar Progreso',
      step2_btn_saved_ok: 'Guardado en este dispositivo ✓',
      step2_btn_whatsapp: 'Escríbenos por WhatsApp →',

      recap_title: 'Resumen del Cliente y Celebración',
      recap_sub: 'Datos del Paso 1. Haz clic en editar si necesitas ajustar algún dato o fecha.',
      recap_edit_btn: 'Editar Datos',
      recap_lbl_name: 'Cliente',
      recap_lbl_phone: 'Teléfono / WhatsApp',
      recap_lbl_email: 'Correo Electrónico',
      recap_lbl_contact: 'Contacto Preferido',
      recap_lbl_celebrant: 'Festejado(a) / Pareja',
      recap_lbl_event: 'Evento y Fecha',

      step2_card1_title: 'Tema, Colores e Idioma',
      step2_card1_sub: 'Los colores que tú quieras — adaptamos toda la invitación a tu vestido, flores o tema.',
      lbl_theme_colors: 'Tema y Colores',
      ph_theme_colors: '¡Cualquier color! ej. Verde Salvia y Dorado, Vino y Champán, Rosa Palo...',
      err_theme_colors: 'Por favor ingresa el tema y colores de tu celebración.',
      lbl_theme_hint: 'Indica cualquier color principal, acento metálico (dorado, plata, oro rosa) y estilo floral o tema.',
      lbl_invitation_language: 'Idioma de la Invitación',
      hint_lang_basic: 'El paquete Básico ($55) incluye un idioma (Inglés o Español). Bilingüe incluido en Premium ($70).',
      hint_lang_premium: 'Incluye traducción bilingüe completa (Inglés y Español) en tu invitación.',

      step2_card2_title: 'Salones, Direcciones y Horarios',
      step2_card2_sub: 'Configuramos navegación con 1 toque en Google y Apple Maps para tus invitados.',
      lbl_church: 'Datos de la Ceremonia / Iglesia (Opcional)',
      ph_church: 'Nombre de la Iglesia / Ceremonia, Dirección Completa y Hora\nej. Parroquia San Patricio, Chicago, IL — 2:00 PM',
      hint_church: 'Déjalo en blanco si la ceremonia y recepción son en el mismo lugar.',
      lbl_reception: 'Datos del Salón de Recepción / Banquete',
      btn_same_venue: 'Igual que la Ceremonia',
      ph_reception: 'Nombre del Salón, Dirección Completa y Hora\nej. Salón Gran Palacio, Chicago, IL — 5:00 PM',
      err_reception: 'Por favor ingresa la información del salón o recepción.',
      lbl_milestones: 'Itinerario y Horarios del Evento (Opcional)',
      btn_fill_quince_timeline: '✨ Llenar Itinerario de Quinceañera',
      btn_fill_wedding_timeline: '✨ Llenar Itinerario de Boda',
      ph_milestones: 'ej.\n5:00 PM — Recepción y Bienvenida\n6:00 PM — Gran Entrada\n6:30 PM — Cena\n8:00 PM — Vals y Brindis\n9:00 PM — Baile y Fiesta',

      step2_card4_title: 'Personalización, Música y Corte',
      step2_card4_sub: 'Personaliza las funciones interactivas de tu invitación digital.',
      lbl_music: 'Canción de Fondo',
      lbl_countdown: 'Reloj de Cuenta Regresiva en Vivo',
      lbl_dedication: 'Frase, Versículo o Dedicatoria (Opcional)',
      ph_dedication: 'ej. "Un día especial para celebrar en familia, amor y nuevos comienzos..." o tu versículo favorito',
      lbl_court: 'Corte de Honor / Padrinos / Damas y Chambelanes (Opcional)',
      lbl_dress_code: 'Código de Vestimenta (Opcional)',
      ph_dress_code: 'Cualquier estilo — ej. Formal, Semiformal, Vaquero, o colores a evitar',
      lbl_registry: 'Mesa de Regalos / Lluvia de Sobres (Opcional)',
      ph_registry: 'Cualquier preferencia — ej. Lluvia de sobres, Zelle, Venmo o enlace de mesa',
      btn_upgrade_premium: 'Cambiar a Premium (+$15)',

      step2_card5_title: 'Fotos e Imágenes',
      step2_card5_sub: 'No necesitas subirlas ahora — envíalas fácil al terminar.',
      lbl_photos_after_submit_title: 'Fotos: Envíalas al Terminar tu Pedido',
      lbl_photos_after_submit_desc: 'Para evitar límites de subida o perder lo que has escrito, envía primero los datos de tu evento. ¡En la siguiente pantalla tendrás un botón directo para enviar tus fotos por WhatsApp, Facebook o Instagram!',
      lbl_cloud_link: 'O Comparte un Enlace de Álbum en la Nube (Opcional — Google Photos, iCloud, Drive)',
      ph_cloud_link: 'drive.google.com/... o photos.app.goo.gl/... o icloud.com/...',
      hint_cloud_link: '¿Tienes tus fotos en Google Drive, Google Photos o iCloud? Pega el enlace aquí y lo reconoceremos automáticamente.',

      step2_card6_title: 'Notas Especiales y Revisión Final',
      step2_card6_sub: 'Cualquier petición extra, adicionales opcionales y una copia de tu pedido para tu registro.',
      lbl_notes: 'Peticiones Especiales o Notas Adicionales (Opcional)',
      ph_notes: 'Cuéntanos sobre animaciones específicas, tipografías, colores a evitar o preguntas...',
      step2_addons_heading: 'Adicionales Opcionales (Antes de Enviar)',
      copy_notice_title: '¿Quieres guardar una copia de tu pedido?',
      copy_notice_desc_html: 'Justo después de enviar, podrás <strong>enviarte una copia a tu correo</strong>, <strong>descargar tu comprobante</strong> o <strong>copiar el resumen completo</strong> con un toque.',

      btn_submit_order: 'Enviar Pedido de Invitación',
      step2_submit_note: 'Al enviar, revisaremos tus especificaciones y te contactaremos directamente para confirmar tu pedido y coordinar tu depósito antes de iniciar el diseño.',

      step3_title: '¡Pedido Recibido!',
      step3_sub: 'Hemos recibido los datos de tu fiesta. Nos comunicaremos contigo directamente para confirmar tu pedido y coordinar tu depósito antes de comenzar el diseño.',
      step3_badge_next: 'Siguiente Paso',
      step3_photos_action_title: 'Envíanos tus Fotos del Evento',
      step3_photos_action_desc: 'Ahora envíanos tus fotos favoritas (portada, corte de honor y galería) directamente por WhatsApp, Facebook o Instagram para que nuestro equipo comience con tu vista previa:',
      btn_send_photos_wa_order: 'Enviar Fotos por WhatsApp (815) 242-7556',
      btn_send_photos_fb: 'O Enviar por Facebook',
      btn_send_photos_ig: 'O Enviar por Instagram',

      rec_lbl_client: 'Cliente:',
      rec_lbl_celebrant: 'Festejado(a) / Pareja:',
      rec_lbl_package: 'Paquete Seleccionado:',
      rec_lbl_event_date: 'Fecha del Evento:',
      rec_lbl_order_ref: 'Referencia:',
      rec_lbl_cloud: 'Enlace de Fotos:',
      rec_lbl_status: 'Estado:',
      rec_val_status: 'Datos Enviados • Depósito Pendiente',

      step3_save_title: 'Guarda una Copia para tu Registro',
      step3_save_sub: 'Conserva una copia de todo lo que enviaste para tenerlo siempre a la mano:',
      btn_email_copy: 'Enviar Copia a Mi Correo',
      btn_download_receipt: 'Descargar Comprobante (.txt)',
      btn_copy_summary: 'Copiar Detalles del Pedido',
      btn_copy_summary_done: '¡Detalles Copiados! ✓',
      summary_preview_toggle: 'Ver todos los detalles enviados',

      conf_channels_title: '¿Tienes Preguntas o Quieres Chatear?',
      conf_channels_sub: '¿Necesitas enviar más fotos o tienes alguna duda? Escríbenos en cualquier momento directamente en redes sociales:',
      btn_new_order: 'Hacer Otro Pedido',
      btn_back_home: 'Volver al Inicio',
      order_footer_text: 'Diseños Luna • Invitaciones Digitales Personalizadas para Bodas y Eventos'
    }
  };

  let currentLang = 'en';

  /**
   * Applies translations to all [data-i18n] nodes in the document
   */
  function applyTranslations(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = translations[lang] || translations.en;

    // Translate standard text nodes
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    // Translate HTML content nodes (nodes with markup like bold or links)
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    // Translate placeholder attributes
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    // Update Language Pill button states
    const btnEn = document.getElementById('lang-btn-en');
    const btnEs = document.getElementById('lang-btn-es');
    if (btnEn && btnEs) {
      if (lang === 'es') {
        btnEn.classList.remove('active');
        btnEs.classList.add('active');
      } else {
        btnEn.classList.add('active');
        btnEs.classList.remove('active');
      }
    }

    // Dispatch global event for other scripts to hook into
    window.dispatchEvent(new CustomEvent('dl_language_changed', { detail: { lang } }));
  }

  /**
   * Set and save active language
   */
  function setLanguage(lang) {
    if (lang !== 'en' && lang !== 'es') lang = 'en';
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
    applyTranslations(lang);
  }

  /**
   * Initialize floating pill event handlers and initial language
   */
  function initLanguageSwitcher() {
    let savedLang = 'en';
    try {
      savedLang = localStorage.getItem(STORAGE_KEY) || 'en';
    } catch (e) {}

    const btnEn = document.getElementById('lang-btn-en');
    const btnEs = document.getElementById('lang-btn-es');
    const pill = document.getElementById('floating-lang-pill');

    if (btnEn) {
      btnEn.addEventListener('click', (e) => {
        e.stopPropagation();
        setLanguage('en');
      });
    }

    if (btnEs) {
      btnEs.addEventListener('click', (e) => {
        e.stopPropagation();
        setLanguage('es');
      });
    }

    if (pill) {
      pill.addEventListener('click', () => {
        // Toggle if user clicks between or on the pill container
        const nextLang = currentLang === 'en' ? 'es' : 'en';
        setLanguage(nextLang);
      });
    }

    // Apply saved or default language
    applyTranslations(savedLang);

    // Initialize first-visit language welcome prompt
    initLanguageWelcomePrompt();
  }

  /**
   * Initializes and displays the First-Visit Language Selection Banner / Modal
   */
  function initLanguageWelcomePrompt() {
    let hasChosen = false;
    try {
      if (window.location.search.includes('reset') || window.location.hash.includes('reset')) {
        localStorage.removeItem(STORAGE_CHOSEN_KEY);
      }
      hasChosen = localStorage.getItem(STORAGE_CHOSEN_KEY) === 'true';
    } catch (e) {}

    // If user already made an explicit choice previously, do not show
    if (hasChosen) return;

    // Inject modal card if not already in the DOM (no backdrop, page stays completely visible)
    let card = document.getElementById('lang-welcome-card');

    if (!card) {
      card = document.createElement('div');
      card.className = 'lang-welcome-card';
      card.id = 'lang-welcome-card';
      card.setAttribute('role', 'dialog');
      card.setAttribute('aria-modal', 'false');
      card.setAttribute('aria-labelledby', 'lang-welcome-title');
      card.innerHTML = `
        <button type="button" class="lang-welcome-collapse-btn" id="btn-welcome-collapse" aria-label="Collapse" title="Collapse">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <h2 class="lang-welcome-title" id="lang-welcome-title">
          <span>How would you like to view our page?</span>
          <span>¿Cómo prefieres ver nuestra página?</span>
        </h2>
        <div class="lang-welcome-actions">
          <button type="button" class="btn-lang-choice" id="btn-welcome-en" data-lang="en">
            <span class="choice-flag">🇺🇸</span>
            <div class="choice-text">
              <strong>English</strong>
            </div>
          </button>
          <button type="button" class="btn-lang-choice" id="btn-welcome-es" data-lang="es">
            <span class="choice-flag">🇲🇽</span>
            <div class="choice-text">
              <strong>Español</strong>
            </div>
          </button>
        </div>
        <p class="lang-welcome-hint">
          Change anytime on the bottom-left &bull; Cambia de idioma abajo a la izquierda
        </p>
      `;

      document.body.appendChild(card);
    }

    const dismissPrompt = (selectedLang) => {
      // Default to English if skipping
      const finalLang = selectedLang || 'en';
      setLanguage(finalLang);

      try {
        localStorage.setItem(STORAGE_CHOSEN_KEY, 'true');
      } catch (e) {}

      if (card) {
        card.classList.add('is-collapsing');
      }

      setTimeout(() => {
        if (card) {
          card.classList.remove('is-visible', 'is-collapsing');
          card.style.display = 'none';
        }

        // Trigger docking pulse on floating bottom-left pill
        const pill = document.getElementById('floating-lang-pill');
        if (pill) {
          pill.classList.add('pill-dock-pulse');
          setTimeout(() => pill.classList.remove('pill-dock-pulse'), 1200);
        }
      }, 360);
    };

    const btnEn = document.getElementById('btn-welcome-en');
    const btnEs = document.getElementById('btn-welcome-es');
    const btnCollapse = document.getElementById('btn-welcome-collapse');

    if (btnEn) {
      btnEn.addEventListener('click', (e) => {
        e.stopPropagation();
        dismissPrompt('en');
      });
    }
    if (btnEs) {
      btnEs.addEventListener('click', (e) => {
        e.stopPropagation();
        dismissPrompt('es');
      });
    }
    if (btnCollapse) {
      btnCollapse.addEventListener('click', (e) => {
        e.stopPropagation();
        dismissPrompt('en');
      });
    }

    // Display with a gentle 300ms entrance delay
    setTimeout(() => {
      if (card) card.classList.add('is-visible');
    }, 300);
  }

  // Export API to global window
  window.DlTranslations = {
    setLanguage,
    getLanguage: () => currentLang,
    getTranslation: (key) => (translations[currentLang] && translations[currentLang][key]) || (translations.en && translations.en[key]) || '',
    showWelcomePrompt: () => {
      try { localStorage.removeItem(STORAGE_CHOSEN_KEY); } catch (e) {}
      const oldCard = document.getElementById('lang-welcome-card');
      if (oldCard) oldCard.remove();
      const oldBackdrop = document.getElementById('lang-welcome-backdrop');
      if (oldBackdrop) oldBackdrop.remove();
      initLanguageWelcomePrompt();
    }
  };

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLanguageSwitcher);
  } else {
    initLanguageSwitcher();
  }
})();

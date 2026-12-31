/* Stratford Buzz — Français mode (added 2026-12-30).
   Language choice persists in localStorage "buzz-lang" ("fr" | "en");
   ?lang=fr / ?lang=en in the URL also sets it (hreflang targets).
   The head init snippet (site_chrome.py THEME_INIT) sets window.BUZZ_LANG
   and <html lang> before paint. In French mode this script:
   - swaps any element carrying data-fr="..." to that text,
   - swaps a blog post body from <template id="buzz-fr-body">,
   - translates chrome/static text nodes + attributes via the dictionary
     and pattern rules below (MutationObserver covers JS-rendered lists),
   - sets document.title from <meta name="buzz-fr-title"> when present.
   Event content itself comes pre-translated: index/featured fetch
   events-fr.json, detail/blog pages carry data-fr from the builders.
   Translations live in data/fr_cache.json; data/translate_fr.py keeps
   events-fr.json + the builders in sync on every rebuild. */
(function () {
  var LANG = window.BUZZ_LANG === 'fr' ? 'fr' : 'en';

  function wireToggle() {
    var btn = document.getElementById('lang-toggle');
    if (!btn) return;
    btn.textContent = LANG === 'fr' ? 'English' : 'Français';
    btn.setAttribute('aria-label',
      LANG === 'fr' ? 'Switch to English' : 'Passer au français');
    btn.addEventListener('click', function () {
      try { localStorage.setItem('buzz-lang', LANG === 'fr' ? 'en' : 'fr'); } catch (e) {}
      var url = new URL(window.location.href);
      url.searchParams.delete('lang');
      window.location.href = url.toString();
    });
  }

  if (LANG !== 'fr') {
    if (document.readyState === 'loading')
      document.addEventListener('DOMContentLoaded', wireToggle);
    else wireToggle();
    return;
  }

  var DICT = {
    /* chrome / hero / tabs */
    "What's on in Stratford, Ontario — today, and everything coming next.":
      "Quoi faire à Stratford, en Ontario — aujourd'hui et dans les jours à venir.",
    "upcoming events": "événements à venir",
    "happening today": "aujourd'hui",
    "Updated": "Mis à jour le",
    "Menu": "Menu",
    "All events": "Tous les événements",
    "Past Events": "Événements passés",
    "★ Featured Events": "★ Événements en vedette",
    "Featured Events": "Événements en vedette",
    "Blog": "Blogue",
    "This Week's Blog Post": "Billet de la semaine",
    "Today's Blog Post": "Billet du jour",
    "Contact": "Contact",
    "Resources": "Ressources",
    "Local Resources": "Ressources locales",
    "🌙 Dark mode": "🌙 Mode sombre",
    "☀️ Light mode": "☀️ Mode clair",
    "Switch to dark mode": "Passer au mode sombre",
    "Switch to light mode": "Passer au mode clair",
    "Open menu": "Ouvrir le menu",
    "Close menu": "Fermer le menu",
    "Sponsors": "Commanditaires",
    "← All events": "← Tous les événements",
    /* filters / calendar */
    "Search events, venues, places…": "Rechercher événements, lieux…",
    "Search events": "Rechercher des événements",
    "Filters": "Filtres",
    "Show filters": "Afficher les filtres",
    "Hide filters": "Masquer les filtres",
    "Today": "Aujourd'hui",
    "This weekend": "Cette fin de semaine",
    "Weekend": "Fin de semaine",
    "📅 Month At a Glance": "📅 Le mois en un coup d'œil",
    "Month At a Glance": "Le mois en un coup d'œil",
    "Month At a Glance calendar": "Calendrier du mois en un coup d'œil",
    "Filter by date range": "Filtrer par dates",
    "From": "Du",
    "To": "Au",
    "✕ Clear dates": "✕ Effacer les dates",
    "Previous month": "Mois précédent",
    "Next month": "Mois suivant",
    "✕ Close": "✕ Fermer",
    "Showing the whole month — pick a day to narrow it down.":
      "Affichage du mois entier — choisissez un jour pour préciser.",
    "Show Whole Month": "Afficher le mois entier",
    "✕ Clear day": "✕ Effacer le jour",
    "Days of the month": "Jours du mois",
    "Sun": "dim.", "Mon": "lun.", "Tue": "mar.", "Wed": "mer.",
    "Thu": "jeu.", "Fri": "ven.", "Sat": "sam.",
    "event": "événement", "events": "événements",
    "All": "Tout",
    "Free": "Gratuit",
    "Featured": "En vedette",
    "Ongoing now": "En cours",
    "Ended": "Terminé",
    "Runs all day": "Toute la journée",
    "See details": "Voir les détails",
    "Event details →": "Détails de l'événement →",
    "Loading Stratford's calendar…": "Chargement du calendrier de Stratford…",
    "Loading featured events…": "Chargement des événements en vedette…",
    "Nothing matches that.": "Aucun résultat.",
    "Try clearing a filter — or check back tomorrow, new listings land daily.":
      "Essayez d'effacer un filtre — ou revenez demain, de nouvelles annonces arrivent chaque jour.",
    "Couldn't load the calendar.": "Impossible de charger le calendrier.",
    "Please refresh the page — the listings update daily.":
      "Veuillez actualiser la page — les annonces sont mises à jour chaque jour.",
    "Couldn't load the featured events.": "Impossible de charger les événements en vedette.",
    "Please refresh the page.": "Veuillez actualiser la page.",
    "No featured events right now.": "Aucun événement en vedette pour le moment.",
    "New ones from the Stratford Arts and Culture Collective and the Provocation Ideas Festival land here as they are announced.":
      "Les nouveaux événements du Stratford Arts and Culture Collective et du Provocation Ideas Festival apparaîtront ici dès leur annonce.",
    "From the Stratford Arts and Culture Collective and the Provocation Ideas Festival — checked daily.":
      "Du Stratford Arts and Culture Collective et du Provocation Ideas Festival — vérifié chaque jour.",
    /* categories */
    "Music": "Musique", "Theatre": "Théâtre", "Festival": "Festival",
    "Market": "Marché", "Workshop": "Atelier", "Community": "Communauté",
    "Sports": "Sports", "Family": "Famille", "Food": "Cuisine",
    "Comedy": "Humour", "Other": "Autre",
    /* detail page */
    "When": "Quand", "Where": "Où", "Price": "Prix",
    "View the original event page →": "Voir la page originale de l'événement →",
    "Details from": "Détails de",
    /* footer */
    "The swan city, out and about.": "La ville des cygnes, en sortie.",
    "Where the listings come from": "D'où viennent les annonces",
    "Events are gathered daily from Stratford's own sources and checked against the organizer's page before they appear here. Every listing has its own detail page here on Stratford Buzz, and each one links out to the organizer's real event page — tickets, times and details live with the organizer, so please confirm there before you head out.":
      "Les événements sont recueillis chaque jour auprès des sources de Stratford et vérifiés sur la page de l'organisateur avant de paraître ici. Chaque annonce a sa propre page de détails sur Stratford Buzz et mène à la vraie page de l'événement — billets, horaires et détails sont chez l'organisateur, alors confirmez-y avant de partir.",
    "City of Stratford": "Ville de Stratford",
    "Stratford Buzz is Stratford owned and operated. Contact:":
      "Stratford Buzz est détenu et exploité à Stratford. Contact :",
    "Contact page": "Page de contact",
    "Shop Stratford": "Shop Stratford",
    "Submit an Event": "Soumettre un événement",
    "Terms of Use": "Conditions d'utilisation",
    "Limitation of Liability": "Limitation de responsabilité",
    "Remove/Report an Event": "Retirer/signaler un événement",
    "Stratford Buzz is an independent community listings page. It is not affiliated with the City of Stratford, Destination Stratford, or the Stratford Festival. Event details can change — the linked organizer page is the final word. Last updated":
      "Stratford Buzz est une page d'annonces communautaire indépendante. Elle n'est affiliée ni à la Ville de Stratford, ni à Destination Stratford, ni au Stratford Festival. Les détails peuvent changer — la page de l'organisateur fait foi. Dernière mise à jour le",
    "Stratford Buzz is an independent community listings page. It is not affiliated with the City of Stratford, Destination Stratford, or the Stratford Festival. Event details can change — the linked organizer page is the final word.":
      "Stratford Buzz est une page d'annonces communautaire indépendante. Elle n'est affiliée ni à la Ville de Stratford, ni à Destination Stratford, ni au Stratford Festival. Les détails peuvent changer — la page de l'organisateur fait foi.",
    /* blog */
    "The Buzz Blog": "Le blogue du Buzz",
    "Once a week, the good stuff: what's actually worth leaving the house for in Stratford, picked by a local who reads the listings so you don't have to.":
      "Chaque semaine, le meilleur : ce qui vaut vraiment le déplacement à Stratford, choisi par un résident qui lit les annonces pour que vous n'ayez pas à le faire.",
    "Read the post →": "Lire l'article →",
    "← More from the Buzz Blog": "← Plus d'articles du blogue du Buzz",
    /* contact */
    "Contact Stratford Buzz": "Contacter Stratford Buzz",
    "Stratford Buzz is Stratford owned and operated.":
      "Stratford Buzz est détenu et exploité à Stratford.",
    "We're a local, independent community listings page, run right here in Stratford, Ontario — not affiliated with the City of Stratford, Destination Stratford, or the Stratford Festival.":
      "Nous sommes une page d'annonces communautaire locale et indépendante, exploitée ici même à Stratford, en Ontario — sans affiliation avec la Ville de Stratford, Destination Stratford ou le Stratford Festival.",
    "Got an event we should list, a correction to a listing, or a question about the site? Send us a message below, or email us directly — we'll get back to you.":
      "Un événement à annoncer, une correction à apporter ou une question sur le site? Envoyez-nous un message ci-dessous ou écrivez-nous directement — nous vous répondrons.",
    "We welcome sponsorship opportunities.": "Les possibilités de commandite sont les bienvenues.",
    "If your Stratford business or organization would like to support Stratford Buzz and reach local event-goers, choose \"Sponsorship\" in the form below or email us — we'd love to hear from you.":
      "Si votre entreprise ou organisme de Stratford souhaite appuyer Stratford Buzz et rejoindre le public local, choisissez « Commandite » dans le formulaire ci-dessous ou écrivez-nous — au plaisir de vous lire.",
    "Send us a message": "Envoyez-nous un message",
    "Your name": "Votre nom",
    "Your email": "Votre courriel",
    "Topic": "Sujet",
    "Event listing": "Annonce d'événement",
    "Correction to a listing": "Correction d'une annonce",
    "Sponsorship": "Commandite",
    "Question about the site": "Question sur le site",
    "Message": "Message",
    "Send message": "Envoyer le message",
    "Email us": "Écrivez-nous",
    "Sending…": "Envoi en cours…",
    /* remove/report */
    "Something wrong with a listing on Stratford Buzz? This form works two ways.":
      "Un problème avec une annonce sur Stratford Buzz? Ce formulaire fonctionne de deux façons.",
    "Remove this event": "Retirer cet événement",
    "— if you're the organizer, venue, or performer and want your event taken down (or corrected), choose that below and tell us why.":
      "— si vous êtes l'organisateur, le lieu ou l'artiste et souhaitez retirer (ou corriger) votre événement, choisissez cette option ci-dessous et dites-nous pourquoi.",
    "Report a problem": "Signaler un problème",
    "— anyone can flag a listing that's wrong: incorrect date, time, or venue, a cancelled event, a duplicate, or anything else that looks off. You don't need to be connected to the event.":
      "— n'importe qui peut signaler une annonce erronée : mauvaise date, heure ou lieu, événement annulé, doublon ou autre anomalie. Pas besoin d'être lié à l'événement.",
    "Either way, please include the link to the event's page here on Stratford Buzz so we can find it quickly, and use an email address we can reply to if we need to check anything with you. We'll review it and update or remove the listing where appropriate.":
      "Dans les deux cas, incluez le lien vers la page de l'événement ici sur Stratford Buzz pour que nous la trouvions vite, et utilisez une adresse courriel où nous pourrons vous répondre au besoin. Nous examinerons la demande et mettrons à jour ou retirerons l'annonce s'il y a lieu.",
    "Remove or report an event": "Retirer ou signaler un événement",
    "What would you like to do?": "Que souhaitez-vous faire?",
    "Remove this event — I'm the organizer / venue / performer":
      "Retirer cet événement — je suis l'organisateur / le lieu / l'artiste",
    "Report a problem with this listing": "Signaler un problème avec cette annonce",
    "Your relationship to the event (optional)": "Votre lien avec l'événement (facultatif)",
    "Prefer not to say": "Je préfère ne pas le dire",
    "Organizer": "Organisateur",
    "Venue": "Lieu",
    "Performer / artist": "Artiste / interprète",
    "Attendee / member of the public": "Participant / membre du public",
    "Event title": "Titre de l'événement",
    "Event date": "Date de l'événement",
    "Event page URL on Stratford Buzz": "URL de la page de l'événement sur Stratford Buzz",
    "Reason": "Raison",
    "Send request": "Envoyer la demande",
    "Prefer email?": "Vous préférez le courriel?",
    "Anything else we should know?": "Autre chose que nous devrions savoir?",
    "I'm the organizer — please remove it": "Je suis l'organisateur — veuillez le retirer",
    "The event is cancelled": "L'événement est annulé",
    "The listing is incorrect — please correct it": "L'annonce est erronée — veuillez la corriger",
    "Duplicate listing": "Annonce en double",
    "Wrong date or time": "Mauvaise date ou heure",
    "Wrong venue": "Mauvais lieu",
    "Inappropriate or misleading listing": "Annonce inappropriée ou trompeuse",
    /* submit */
    "Running something in Stratford? Tell us about it and we'll add it to Stratford Buzz.":
      "Vous organisez quelque chose à Stratford? Dites-le-nous et nous l'ajouterons à Stratford Buzz.",
    "We list events in": "Nous annonçons des événements à",
    "Stratford, Ontario": "Stratford, en Ontario",
    "— concerts, theatre, markets, festivals, family activities, workshops, community gatherings, and more. Submissions are":
      "— concerts, théâtre, marchés, festivals, activités familiales, ateliers, rassemblements communautaires et plus. Les soumissions sont",
    "reviewed before listing": "examinées avant publication",
    ", so please give us the details below as accurately as you can, and include a link to the organizer's own event page (tickets, registration, or announcement) if there is one — that's the page we'll link visitors to.":
      ", alors donnez-nous les détails ci-dessous le plus exactement possible et incluez un lien vers la page de l'événement de l'organisateur (billets, inscription ou annonce) s'il y en a une — c'est vers cette page que nous dirigerons les visiteurs.",
    "Recurring event? Use the recurring field to list the other dates or the pattern (for example, \"every Saturday\" or \"Jan 10, Feb 14, Mar 14\") and we'll list each date. Use an email address we can reply to in case we need to check anything with you.":
      "Événement récurrent? Utilisez le champ de récurrence pour indiquer les autres dates ou le rythme (par exemple « chaque samedi » ou « 10 janv., 14 févr., 14 mars ») et nous annoncerons chaque date. Utilisez une adresse courriel où nous pourrons vous répondre au besoin.",
    "Event details": "Détails de l'événement",
    "Start time": "Heure de début",
    "End time (optional)": "Heure de fin (facultatif)",
    "Venue name": "Nom du lieu",
    "Venue address": "Adresse du lieu",
    "Paid — amount below": "Payant — montant ci-dessous",
    "By donation": "Contribution volontaire",
    "See organizer page": "Voir la page de l'organisateur",
    "Ticket price (if paid)": "Prix du billet (si payant)",
    "Category": "Catégorie",
    "Event link (organizer page)": "Lien de l'événement (page de l'organisateur)",
    "Description": "Description",
    "Recurring? Other dates or pattern (optional)":
      "Récurrent? Autres dates ou rythme (facultatif)",
    "Submit event": "Soumettre l'événement",
    "e.g. Winter Farmers' Market": "p. ex. Marché fermier d'hiver",
    "e.g. Stratford City Hall": "p. ex. Hôtel de ville de Stratford",
    "Street address in Stratford, ON": "Adresse à Stratford, ON",
    "e.g. $20, or $15–$25": "p. ex. 20 $, ou 15 $–25 $",
    "What is it, who is it for, and anything visitors should know?":
      "De quoi s'agit-il, pour qui, et que devraient savoir les visiteurs?",
    "e.g. Every Saturday, or Jan 10 / Feb 14 / Mar 14":
      "p. ex. Chaque samedi, ou 10 janv. / 14 févr. / 14 mars",
    /* terms */
    "Last updated December 29, 2026": "Dernière mise à jour le 29 décembre 2026",
    "It is a local, independent community listings page for events in Stratford, Ontario. By using this site, you agree to these terms.":
      "C'est une page d'annonces communautaire locale et indépendante pour les événements à Stratford, en Ontario. En utilisant ce site, vous acceptez ces conditions.",
    "What Stratford Buzz is": "Ce qu'est Stratford Buzz",
    "Stratford Buzz gathers event information from public sources — organizers, venues, community groups, and other public listings — and presents it in one place to help people find things to do in Stratford. We are not affiliated with the City of Stratford, Destination Stratford, or the Stratford Festival, and a listing here does not mean an event is endorsed by us or by them.":
      "Stratford Buzz recueille des informations sur les événements auprès de sources publiques — organisateurs, lieux, groupes communautaires et autres annonces publiques — et les présente au même endroit pour aider les gens à trouver des activités à Stratford. Nous ne sommes affiliés ni à la Ville de Stratford, ni à Destination Stratford, ni au Stratford Festival, et une annonce ici ne signifie pas que l'événement est approuvé par nous ou par eux.",
    "Event information can change": "Les informations peuvent changer",
    "We work to keep listings accurate and up to date, but event details change: times move, venues change, tickets sell out, and events are cancelled, sometimes at short notice. We do not guarantee that any listing is complete, current, or correct, or that an event will take place as described.":
      "Nous nous efforçons de garder les annonces exactes et à jour, mais les détails changent : les horaires bougent, les lieux changent, les billets s'épuisent et des événements sont annulés, parfois à court préavis. Nous ne garantissons pas qu'une annonce soit complète, à jour ou exacte, ni qu'un événement aura lieu comme décrit.",
    "Always confirm the details with the organizer before you go":
      "Confirmez toujours les détails auprès de l'organisateur avant de partir",
    "— the linked organizer page is the final word.":
      "— la page de l'organisateur fait foi.",
    "Links to other sites": "Liens vers d'autres sites",
    "Listings link out to organizer, venue, and ticket pages run by other people. Those sites are not under our control, and a link is not an endorsement of the site, the event, or anything sold there. Tickets, purchases, and bookings are between you and the organizer or seller.":
      "Les annonces mènent à des pages d'organisateurs, de lieux et de billetteries exploitées par d'autres. Ces sites ne sont pas sous notre contrôle et un lien ne constitue pas une approbation du site, de l'événement ou de ce qui y est vendu. Billets, achats et réservations se font entre vous et l'organisateur ou le vendeur.",
    "Businesses shown in the Sponsors area are advertisers who support the site. Their appearance is advertising, not an endorsement of their products or services, and any dealings you have with them are between you and them.":
      "Les entreprises présentées dans la section des commanditaires sont des annonceurs qui appuient le site. Leur présence est de la publicité, non une approbation de leurs produits ou services, et vos transactions avec elles se font entre vous et elles.",
    "Using the site": "Utilisation du site",
    "You may browse the site and share links to its pages. Please don't misuse the site — for example, by submitting false event information, impersonating an organizer, or trying to disrupt the site or other visitors' use of it. Event descriptions and images remain the property of their respective owners; listings are shown here to help people find the original event.":
      "Vous pouvez parcourir le site et partager des liens vers ses pages. Veuillez ne pas en faire mauvais usage — par exemple en soumettant de fausses informations, en vous faisant passer pour un organisateur ou en tentant de perturber le site ou son utilisation par d'autres visiteurs. Les descriptions et images d'événements demeurent la propriété de leurs détenteurs respectifs; les annonces sont présentées ici pour aider les gens à trouver l'événement original.",
    "Corrections and removals": "Corrections et retraits",
    "If a listing is wrong, out of date, or shouldn't be here, tell us. Organizers can ask for an event to be corrected or removed using the":
      "Si une annonce est erronée, périmée ou ne devrait pas être ici, dites-le-nous. Les organisateurs peuvent demander la correction ou le retrait d'un événement au moyen du formulaire",
    "form — organizers can ask for a removal, and anyone can report a problem with a listing. We review requests and update or remove listings where appropriate.":
      "— les organisateurs peuvent demander un retrait et n'importe qui peut signaler un problème avec une annonce. Nous examinons les demandes et mettons à jour ou retirons les annonces s'il y a lieu.",
    "No warranty; use at your own risk": "Aucune garantie; utilisation à vos risques",
    "The site is provided \"as is,\" without warranties of any kind. Your use of the site, and any decision to attend an event or buy a ticket, is at your own risk. See also our":
      "Le site est fourni « tel quel », sans garantie d'aucune sorte. Votre utilisation du site et toute décision d'assister à un événement ou d'acheter un billet sont à vos risques. Voyez aussi notre",
    "Changes to these terms": "Modifications de ces conditions",
    "We may update these terms from time to time. The version posted on this page is the current one, and continuing to use the site after a change means you accept the updated terms.":
      "Nous pouvons mettre à jour ces conditions de temps à autre. La version publiée sur cette page est la version actuelle, et continuer à utiliser le site après un changement signifie que vous acceptez les conditions mises à jour.",
    "Questions about these terms? Email": "Des questions sur ces conditions? Écrivez à",
    "or use the": "ou utilisez la",
    /* liability */
    "Stratford Buzz is a free community listings page. This page explains the limits of our responsibility for the information on it. It should be read together with our":
      "Stratford Buzz est une page d'annonces communautaire gratuite. Cette page explique les limites de notre responsabilité quant aux informations qu'elle contient. Elle doit être lue avec nos",
    "Information provided \"as is\"": "Informations fournies « telles quelles »",
    "Event listings are gathered from public sources and provided in good faith, \"as is\" and \"as available,\" without warranties of any kind — express or implied — about their accuracy, completeness, or fitness for any purpose. Dates, times, venues, prices, and availability can change without notice, and events can be postponed or cancelled.":
      "Les annonces d'événements sont recueillies auprès de sources publiques et fournies de bonne foi, « telles quelles » et « selon disponibilité », sans garantie d'aucune sorte — expresse ou implicite — quant à leur exactitude, leur exhaustivité ou leur convenance à un usage quelconque. Dates, heures, lieux, prix et disponibilités peuvent changer sans préavis, et des événements peuvent être reportés ou annulés.",
    "No liability for listings": "Aucune responsabilité quant aux annonces",
    "To the fullest extent permitted by law, Stratford Buzz and the people who run it are not liable for any loss or damage arising from:":
      "Dans toute la mesure permise par la loi, Stratford Buzz et les personnes qui l'exploitent ne sont pas responsables des pertes ou dommages découlant :",
    "errors, omissions, or out-of-date information in a listing;":
      "d'erreurs, d'omissions ou d'informations périmées dans une annonce;",
    "an event being changed, postponed, sold out, or cancelled;":
      "d'un événement modifié, reporté, complet ou annulé;",
    "your reliance on listing information, including travel, ticket, or other costs you incur;":
      "de votre confiance dans les informations d'une annonce, y compris les frais de déplacement, de billets ou autres;",
    "anything that happens at, or on the way to or from, an event listed here.":
      "de tout ce qui se produit lors d'un événement annoncé ici, ou en chemin pour s'y rendre ou en revenir.",
    "Please confirm details with the organizer before making plans or spending money — the linked organizer page is the final word.":
      "Veuillez confirmer les détails auprès de l'organisateur avant de faire des plans ou de dépenser — la page de l'organisateur fait foi.",
    "Third-party sites, tickets, and sponsors": "Sites tiers, billets et commanditaires",
    "We are not responsible for third-party websites linked from this site, for tickets or purchases made through them, or for the products and services of sponsors and advertisers shown here. Those dealings are between you and the organizer, seller, or business concerned.":
      "Nous ne sommes pas responsables des sites Web tiers liés depuis ce site, des billets ou achats effectués par leur entremise, ni des produits et services des commanditaires et annonceurs présentés ici. Ces transactions se font entre vous et l'organisateur, le vendeur ou l'entreprise concernés.",
    "Site availability": "Disponibilité du site",
    "We don't guarantee the site will always be available, uninterrupted, or error-free, and we may change, suspend, or discontinue any part of it at any time.":
      "Nous ne garantissons pas que le site sera toujours disponible, sans interruption ou sans erreur, et nous pouvons modifier, suspendre ou interrompre toute partie du site en tout temps.",
    "Where the law sets limits": "Limites prévues par la loi",
    "Nothing on this page limits liability that cannot be limited under applicable law. If any part of this page is found unenforceable, the rest remains in effect.":
      "Rien sur cette page ne limite une responsabilité qui ne peut être limitée en vertu des lois applicables. Si une partie de cette page est jugée inapplicable, le reste demeure en vigueur.",
    "Corrections": "Corrections",
    "Spot something wrong? Organizers can request a removal and anyone can report a problem through the":
      "Vous avez repéré une erreur? Les organisateurs peuvent demander un retrait et n'importe qui peut signaler un problème au moyen du formulaire",
    "form, or reach us at": ", ou écrivez-nous à"
  };

  /* Dynamic strings built by page JS (counts, calendar status, empty states). */
  var PATTERNS = [
    [/^(\d+) events?$/, function (m) { return m[1] + (m[1] === '1' ? ' événement' : ' événements'); }],
    [/^(.*), (\d+) events?$/, function (m) { return m[1] + ', ' + m[2] + (m[2] === '1' ? ' événement' : ' événements'); }],
    [/^Showing all of (.+) — pick a day to narrow it down; the calendar stays open\.$/,
      function (m) { return 'Affichage de tout ' + m[1] + ' — choisissez un jour pour préciser; le calendrier reste ouvert.'; }],
    [/^Showing (.+) — pick another day, or Show Whole Month to see all of (.+)\.$/,
      function (m) { return 'Affichage du ' + m[1] + ' — choisissez un autre jour, ou « Afficher le mois entier » pour voir tout ' + m[2] + '.'; }],
    [/^Pick a day to see its events, or Show Whole Month — the calendar stays open either way\.$/,
      function () { return 'Choisissez un jour pour voir ses événements, ou « Afficher le mois entier » — le calendrier reste ouvert dans les deux cas.'; }],
    [/^No events on (.+) with the other filters on\. Pick another day in the calendar above, or clear a filter\.$/,
      function (m) { return 'Aucun événement le ' + m[1] + ' avec les autres filtres actifs. Choisissez un autre jour dans le calendrier ci-dessus ou effacez un filtre.'; }],
    [/^No events in (.+) with the other filters on\. Try another month in the calendar above, or clear a filter\.$/,
      function (m) { return 'Aucun événement en ' + m[1] + ' avec les autres filtres actifs. Essayez un autre mois dans le calendrier ci-dessus ou effacez un filtre.'; }],
    [/^No events fall in that date range with the other filters on\. Try widening the dates or clearing a filter\.$/,
      function () { return 'Aucun événement dans cette plage de dates avec les autres filtres actifs. Élargissez les dates ou effacez un filtre.'; }],
    [/^(Show|Hide) filters \((\d+) active\)$/,
      function (m) { return (m[1] === 'Show' ? 'Afficher les filtres' : 'Masquer les filtres') + ' (' + m[2] + ' actif' + (m[2] === '1' ? '' : 's') + ')'; }],
    [/^Details can change — the organizer's page is the final word\. Listing gathered by Stratford Buzz from (.+)\.$/,
      function (m) { return "Les détails peuvent changer — la page de l'organisateur fait foi. Annonce recueillie par Stratford Buzz auprès de " + m[1] + '.'; }],
    [/^Details from (.+)\.$/, function (m) { return 'Détails de ' + m[1] + '.'; }],
    [/^Thanks — your message is on its way\. We'll get back to you soon\.$/,
      function () { return 'Merci — votre message est en route. Nous vous répondrons bientôt.'; }],
    [/^Thanks — your (request|report) is on its way\. We'll review the listing and get back to you if we need anything else\.$/,
      function (m) { return 'Merci — votre ' + (m[1] === 'report' ? 'signalement' : 'demande') + " est en route. Nous examinerons l'annonce et vous recontacterons au besoin."; }],
    [/^Thanks — your event is on its way\. We'll review it and add it to Stratford Buzz if it fits; we'll email you if we need anything else\.$/,
      function () { return "Merci — votre événement est en route. Nous l'examinerons et l'ajouterons à Stratford Buzz s'il convient; nous vous écrirons au besoin."; }],
    [/^Hmm, that didn't go through\. Please email us directly at stratfordbuzz@northmail\.ca\.$/,
      function () { return "Hmm, ça n'a pas fonctionné. Écrivez-nous directement à stratfordbuzz@northmail.ca."; }]
  ];

  function translateString(s) {
    if (Object.prototype.hasOwnProperty.call(DICT, s)) return DICT[s];
    for (var i = 0; i < PATTERNS.length; i++) {
      var m = s.match(PATTERNS[i][0]);
      if (m) return PATTERNS[i][1](m);
    }
    return null;
  }

  function translateTextNode(node) {
    var raw = node.nodeValue;
    var trimmed = raw.trim();
    if (!trimmed) return;
    var fr = translateString(trimmed);
    if (fr !== null && fr !== trimmed)
      node.nodeValue = raw.replace(trimmed, fr);
  }

  function translateAttrs(el) {
    ['placeholder', 'aria-label', 'title'].forEach(function (attr) {
      var v = el.getAttribute && el.getAttribute(attr);
      if (v) {
        var fr = translateString(v.trim());
        if (fr !== null && fr !== v) el.setAttribute(attr, fr);
      }
    });
  }

  function translateTree(root) {
    if (root.nodeType === 3) { translateTextNode(root); return; }
    if (root.nodeType !== 1) return;
    if (root.tagName === 'SCRIPT' || root.tagName === 'STYLE' ||
        root.tagName === 'TEMPLATE') return;
    translateAttrs(root);
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p || p.tagName === 'SCRIPT' || p.tagName === 'STYLE' ||
            p.tagName === 'TEMPLATE') return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(translateTextNode);
    root.querySelectorAll('[placeholder],[aria-label],[title]')
      .forEach(translateAttrs);
  }

  function apply() {
    document.documentElement.lang = 'fr-CA';
    var meta = document.querySelector('meta[name="buzz-fr-title"]');
    if (meta && meta.content) document.title = meta.content;
    document.querySelectorAll('[data-fr]').forEach(function (el) {
      el.textContent = el.getAttribute('data-fr');
    });
    document.querySelectorAll('[data-fr-html]').forEach(function (el) {
      el.innerHTML = el.getAttribute('data-fr-html');
    });
    var tpl = document.getElementById('buzz-fr-body');
    var body = document.querySelector('.post-body');
    if (tpl && body) body.innerHTML = tpl.innerHTML;
    translateTree(document.body);
    wireToggle();
    var observer = new MutationObserver(function (mutations) {
      observer.disconnect();
      mutations.forEach(function (mu) {
        if (mu.type === 'characterData') translateTextNode(mu.target);
        mu.addedNodes.forEach(function (n) { translateTree(n); });
        if (mu.type === 'attributes') translateAttrs(mu.target);
      });
      observe();
    });
    function observe() {
      observer.observe(document.body, {
        childList: true, subtree: true, characterData: true,
        attributes: true, attributeFilter: ['aria-label', 'placeholder', 'title']
      });
    }
    observe();
  }

  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', apply);
  else apply();
})();

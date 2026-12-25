/**
 * Garde le jeu dans le navigateur (#62) : la visite suivante ne redemande que ce qui a changé. Écrit dans
 * la démo sous le nom `garde.js`, avec la liste de ses fichiers.
 *
 * Tous portent leur contenu dans leur nom. Un fichier gardé est donc toujours le bon, et on ne le redemande
 * jamais. Seule la page se redemande à chaque visite, sinon personne ne verrait une nouvelle version. La
 * musique n'est pas gardée : elle se lit par morceaux, que le navigateur garde déjà.
 *
 * Rien d'autre que les fichiers du jeu n'entre ici : ni la partie, ni le pseudonyme.
 */
const FILES = new Set(["assets/CreationScreen-CvSisXU1.css","assets/CreationScreen-iUTEY_Le.js","assets/aiguille-ouverte-LpWzTTF_.avif","assets/aiguille-z8e1PKHt.avif","assets/anneau-vent-uLXXbnMO.webp","assets/aside.worker-Dm376Ntv.js","assets/cadre-sTAVcwr3.webp","assets/camp-CtujpZa5.avif","assets/camp-parti-C9iof3JQ.avif","assets/carte-campement-CdRIjf7X.webp","assets/carte-lac-BsLRQoT1.webp","assets/carte-village-DhaY2XTJ.webp","assets/cinzel-latin-600-normal-CH_LB4su.woff","assets/cinzel-latin-600-normal-Dd5YO2UX.woff2","assets/cinzel-latin-700-normal-C-gK7hA8.woff","assets/cinzel-latin-700-normal-Dkw14w9r.woff2","assets/cook.worker-B1rAsc9Z.js","assets/cuir-DLFQQfEH.webp","assets/emplacement-survol-Hpf5S8Dh.webp","assets/emplacement-vide-Cm9GhBh4.webp","assets/etincelle-silex-BBsMj2vD.avif","assets/etincelle-z27u80Ad.avif","assets/foudre-Bqmi9FJX.avif","assets/foudre-avant-DvPs-jO0.avif","assets/gemme-DB8fL5j9.webp","assets/illustration-pre-001-BJx1yNlE.webp","assets/index-CdzmGs25.css","assets/index-Cm_QfBQr.js","assets/indice-a-prendre-JTIEP9jX.webp","assets/interrupteur-non-CrrTEuKa.webp","assets/interrupteur-oui-DWWn03q8.webp","assets/jauge-piste-Cb1IpB_4.webp","assets/jauge-remplissage-QZp9qCaC.webp","assets/jost-latin-400-normal-C7S-3Ky6.woff","assets/jost-latin-400-normal-q-RKOgPK.woff2","assets/jost-latin-600-normal-Bv_M0d15.woff","assets/jost-latin-600-normal-C497H-z9.woff2","assets/lac-avant-DGXAUEEa.avif","assets/lac-foret-B9X4JsWl.avif","assets/lac-rE5WaoUW.avif","assets/livre-4U10R6yk.webp","assets/logo-CUYGlRtm.webp","assets/measure-C4-7IniW.css","assets/measure-C4EgYqtH.js","assets/medaillon-CQLmdvmt.webp","assets/mouille-BZoOWgBk.avif","assets/mouille-sec-BFZFE0Ve.avif","assets/objectif-a-faire-_ffDpnMd.webp","assets/objectif-fait-ByA3w_u7.webp","assets/ocre-iecu5dc5.avif","assets/ocre-jaune-BB20WLUh.avif","assets/plaine-BsCRVt9J.avif","assets/plaine-mer-B1yqUFpX.avif","assets/plaque-enfonce-BQb-igKH.webp","assets/plaque-repos-BR1fbgMO.webp","assets/plaque-survol-ClKUdD25.webp","assets/rail-f_lQUOqt.webp","assets/rond-enfonce-CQb5EMfc.webp","assets/rond-repos-B_S-pd5-.webp","assets/rond-survol-DfrNyjgk.webp","assets/saphir-enfonce-CubbSDtF.webp","assets/saphir-repos-CqvTMAGH.webp","assets/saphir-survol-g-k2pNzA.webp","assets/signe-carte-D0RGZR4R.webp","assets/signe-croix-DTRliGxJ.webp","assets/signe-de-CeSRIkQO.webp","assets/signe-menu-C9RW3ZGm.webp","assets/signe-missions-BmdVZhym.webp","assets/start-CQ04aRef.js","assets/start-DjRwzZ3i.css","assets/traces-DiOCL2w3.avif","assets/traces-course-CFjfiWBn.avif","assets/trois-D7Vm7nYK.avif","assets/trois-cendres-CXU71LZN.avif","assets/trois-eteint-Byhk4aK8.avif","assets/visage-elu-PpPGt-2b.webp","assets/visage-eren-CwV3xQ4U.webp","assets/visage-fille-Bt49DLgy.webp","assets/visage-garcon-B7dzMpBE.webp","assets/visage-kelen-CNi7xMk3.webp","assets/visage-nael-ChCodXMJ.webp","assets/visage-nima-DaIZsmw3.webp","assets/visage-nyma-5nZyyrpu.webp","assets/visage-orin-BcSNS_cQ.webp","assets/visage-sian-DZrtrPK9.webp","assets/visage-tao-dzYOs4hf.webp","assets/visage-tila-C2TXSIkR.webp","assets/visage-wen-nneeQ9yj.webp","assets/visage-yalo-BPnpyiFY.webp","assets/world-C5N2XdX-.css","assets/world-DKrJy9Ak.js","campement/portraits/fille_c.bb2fbb0743.webp","campement/portraits/fille_n.347b7550d6.webp","campement/portraits/fille_p.19493a8bf2.webp","campement/portraits/garcon_c.6a6ab77e0e.webp","campement/portraits/garcon_n.ed597450d7.webp","campement/portraits/garcon_p.8c8941c260.webp","registry/assets/rendu3d/animaux/cerf.fb347cfbbb.glb","registry/assets/rendu3d/animaux/cheval.7cdfe8fcb3.glb","registry/assets/rendu3d/animaux/chevre-broute.fdc1b381d7.glb","registry/assets/rendu3d/animaux/chevre-broute.petit-01b9e7b25e.glb","registry/assets/rendu3d/animaux/chevre-debout.55d5738962.glb","registry/assets/rendu3d/animaux/chevre-debout.petit-feac1756f5.glb","registry/assets/rendu3d/animaux/cochon-debout.7a907d8c87.glb","registry/assets/rendu3d/animaux/cochon-debout.petit-d0320073c8.glb","registry/assets/rendu3d/animaux/cochon-fouille.4f7c81ad28.glb","registry/assets/rendu3d/animaux/cochon-fouille.petit-c5a97db6d3.glb","registry/assets/rendu3d/animaux/loup.c729224a88.glb","registry/assets/rendu3d/animaux/mouton-broute.37ec230464.glb","registry/assets/rendu3d/animaux/mouton-broute.petit-7aea63b532.glb","registry/assets/rendu3d/animaux/renard.578267768e.glb","registry/assets/rendu3d/animaux/vache-broute.b248b6c638.glb","registry/assets/rendu3d/animaux/vache-broute.petit-29f56e20a1.glb","registry/assets/rendu3d/animaux/vache-couchee.89ef12cee5.glb","registry/assets/rendu3d/animaux/vache-couchee.petit-d103c456e0.glb","registry/assets/rendu3d/animaux/vache-debout.2017aa7001.glb","registry/assets/rendu3d/animaux/vache-debout.petit-2a06347048.glb","registry/assets/rendu3d/hdri/crepuscule.f460abf86a.ciel","registry/assets/rendu3d/hdri/fin-de-journee.8f3ea81039.ciel","registry/assets/rendu3d/matieres/bois-perche-nr.add785408b.webp","registry/assets/rendu3d/matieres/bois-perche-nr.petit-5bf69c84ce.webp","registry/assets/rendu3d/matieres/bois-perche.294b396ccc.webp","registry/assets/rendu3d/matieres/bois-perche.petit-23b0f33306.webp","registry/assets/rendu3d/matieres/chaume-nr.a899f8100b.webp","registry/assets/rendu3d/matieres/chaume-nr.petit-2f4abbb2f2.webp","registry/assets/rendu3d/matieres/chaume.3b19ee57d7.webp","registry/assets/rendu3d/matieres/chaume.petit-9dee4b2f4d.webp","registry/assets/rendu3d/matieres/ecorce-pin-nr.824ad60615.webp","registry/assets/rendu3d/matieres/ecorce-pin-nr.petit-adaffc463e.webp","registry/assets/rendu3d/matieres/ecorce-pin.f14c33cad6.webp","registry/assets/rendu3d/matieres/ecorce-pin.petit-2930b18b8f.webp","registry/assets/rendu3d/matieres/feuillage-a.0bfc77a1bf.webp","registry/assets/rendu3d/matieres/feuillage-a.petit-3a41c44d5a.webp","registry/assets/rendu3d/matieres/feuillage-n.f88b8c554a.webp","registry/assets/rendu3d/matieres/feuillage-n.petit-9e3f531dfa.webp","registry/assets/rendu3d/matieres/feuillage.b4a79e33e6.json","registry/assets/rendu3d/matieres/feuillage.fdb49f213c.webp","registry/assets/rendu3d/matieres/feuillage.petit-47ebddf2b6.webp","registry/assets/rendu3d/matieres/fourrure-nr.b58cedaa03.webp","registry/assets/rendu3d/matieres/fourrure-nr.petit-78b25c26f9.webp","registry/assets/rendu3d/matieres/fourrure.a4935677b5.webp","registry/assets/rendu3d/matieres/fourrure.petit-925504e1d1.webp","registry/assets/rendu3d/matieres/peau-nr.d4660b87ac.webp","registry/assets/rendu3d/matieres/peau-nr.petit-ced04a36bf.webp","registry/assets/rendu3d/matieres/peau.73153ca735.webp","registry/assets/rendu3d/matieres/peau.petit-266c12cf52.webp","registry/assets/rendu3d/matieres/portail-antiquite.5ce10fbb75.webp","registry/assets/rendu3d/matieres/roche-nr.1973f2dc59.webp","registry/assets/rendu3d/matieres/roche-nr.petit-5accfea0e1.webp","registry/assets/rendu3d/matieres/roche.01e41f6f43.webp","registry/assets/rendu3d/matieres/roche.petit-8879fbdfcb.webp","registry/assets/rendu3d/matieres/sol-boue-ho.7bfafe1efe.webp","registry/assets/rendu3d/matieres/sol-boue-ho.petit-f002413696.webp","registry/assets/rendu3d/matieres/sol-boue-nr.aef5de014c.webp","registry/assets/rendu3d/matieres/sol-boue-nr.petit-070e4c1165.webp","registry/assets/rendu3d/matieres/sol-boue.4bb2713eee.webp","registry/assets/rendu3d/matieres/sol-boue.petit-fc6758967e.webp","registry/assets/rendu3d/matieres/sol-cendre-ho.6dd842116b.webp","registry/assets/rendu3d/matieres/sol-cendre-ho.petit-c11a7ce241.webp","registry/assets/rendu3d/matieres/sol-cendre-nr.6cea4f1050.webp","registry/assets/rendu3d/matieres/sol-cendre-nr.petit-ffb796dced.webp","registry/assets/rendu3d/matieres/sol-cendre.032a400883.webp","registry/assets/rendu3d/matieres/sol-cendre.petit-d76195bd2e.webp","registry/assets/rendu3d/matieres/sol-galets-ho.e06aeacf88.webp","registry/assets/rendu3d/matieres/sol-galets-ho.petit-613fab9cf4.webp","registry/assets/rendu3d/matieres/sol-galets-nr.be23471945.webp","registry/assets/rendu3d/matieres/sol-galets-nr.petit-d1ec7df6fc.webp","registry/assets/rendu3d/matieres/sol-galets.73c7087e76.webp","registry/assets/rendu3d/matieres/sol-galets.petit-45e183a3b2.webp","registry/assets/rendu3d/matieres/sol-herbe-ho.f91bfaac65.webp","registry/assets/rendu3d/matieres/sol-herbe-ho.petit-32e26d06b2.webp","registry/assets/rendu3d/matieres/sol-herbe-nr.e9f1d1e9d9.webp","registry/assets/rendu3d/matieres/sol-herbe-nr.petit-7b75eaca4e.webp","registry/assets/rendu3d/matieres/sol-herbe.17e4b8d5cd.webp","registry/assets/rendu3d/matieres/sol-herbe.petit-cdeb38a837.webp","registry/assets/rendu3d/matieres/sol-litiere-ho.d7ba5bc22e.webp","registry/assets/rendu3d/matieres/sol-litiere-ho.petit-7350f2ea6b.webp","registry/assets/rendu3d/matieres/sol-litiere-nr.b22afb8b0d.webp","registry/assets/rendu3d/matieres/sol-litiere-nr.petit-b42cd9af46.webp","registry/assets/rendu3d/matieres/sol-litiere.a0fa420f6f.webp","registry/assets/rendu3d/matieres/sol-litiere.petit-ea06a549b9.webp","registry/assets/rendu3d/matieres/sol-mousse-ho.d2b3ef45bc.webp","registry/assets/rendu3d/matieres/sol-mousse-ho.petit-1fe1720f50.webp","registry/assets/rendu3d/matieres/sol-mousse-nr.405870142e.webp","registry/assets/rendu3d/matieres/sol-mousse-nr.petit-8378a5b36f.webp","registry/assets/rendu3d/matieres/sol-mousse.e1a4bffbdf.webp","registry/assets/rendu3d/matieres/sol-mousse.petit-94a6ab8a9f.webp","registry/assets/rendu3d/matieres/sol-terre-ho.b855a80ffc.webp","registry/assets/rendu3d/matieres/sol-terre-ho.petit-fcd6c86464.webp","registry/assets/rendu3d/matieres/sol-terre-nr.91b63ade10.webp","registry/assets/rendu3d/matieres/sol-terre-nr.petit-eab011a8ed.webp","registry/assets/rendu3d/matieres/sol-terre.423ea1225f.webp","registry/assets/rendu3d/matieres/sol-terre.petit-d7bbde34c4.webp","registry/assets/rendu3d/modeles/bois-mort.715216977e.glb","registry/assets/rendu3d/modeles/branches.b2d502f1a4.glb","registry/assets/rendu3d/modeles/ecorces.e045c4f9d9.glb","registry/assets/rendu3d/modeles/falaise.2757bc9d9e.glb","registry/assets/rendu3d/modeles/falaise.petit-b690718626.glb","registry/assets/rendu3d/modeles/ficaire.ad318fb4cf.glb","registry/assets/rendu3d/modeles/fleur.59c383ff0f.glb","registry/assets/rendu3d/modeles/fougere.b17989a0bf.glb","registry/assets/rendu3d/modeles/galets.990ca276fd.glb","registry/assets/rendu3d/modeles/ortie.5585b18338.glb","registry/assets/rendu3d/modeles/oseille.58f55ff28a.glb","registry/assets/rendu3d/modeles/paroi.45c0f89a92.glb","registry/assets/rendu3d/modeles/paroi.petit-c86e182d5f.glb","registry/assets/rendu3d/modeles/plante.7b751f06e2.glb","registry/assets/rendu3d/modeles/rocher-plat.499ba31d90.glb","registry/assets/rendu3d/modeles/rochers-hauts.04bb11123c.glb","registry/assets/rendu3d/modeles/rochers-hauts.petit-fa00196013.glb","registry/assets/rendu3d/modeles/rochers-moussus.3c10f70a03.glb","registry/assets/rendu3d/modeles/rochers-moussus.petit-7592512399.glb","registry/assets/rendu3d/modeles/souche.e3b57af09f.glb","registry/assets/rendu3d/modeles/tronc-mort.5a83f9caec.glb","registry/assets/rendu3d/personnages/elu.eeb147b2e1.glb","registry/assets/rendu3d/personnages/eren.7db4cc2950.glb","registry/assets/rendu3d/personnages/joueur-femme.1550358c49.glb","registry/assets/rendu3d/personnages/joueur-homme.192a5ca780.glb","registry/assets/rendu3d/personnages/kelen.30a5c88259.glb","registry/assets/rendu3d/personnages/nael.033a3a4b79.glb","registry/assets/rendu3d/personnages/nima.ab011e3a33.glb","registry/assets/rendu3d/personnages/nyma.95e84fc590.glb","registry/assets/rendu3d/personnages/orin.176b325572.glb","registry/assets/rendu3d/personnages/sian.d93c15c193.glb","registry/assets/rendu3d/personnages/tao-gros-plan.4b89f5636b.glb","registry/assets/rendu3d/personnages/tao.bda2626d17.glb","registry/assets/rendu3d/personnages/tila.669195f811.glb","registry/assets/rendu3d/personnages/wen.30d8e2e171.glb","registry/assets/rendu3d/personnages/yalo.a89bd24ee0.glb"]);
const CACHE = "mindodyssey-demo";
/** Un réseau qui ne répond pas ne retient pas longtemps un enfant qui a déjà tout. */
const PATIENCE = 4000;
const home = self.registration.scope;

const mine = (url) => {
  const { origin, pathname } = new URL(url);
  const address = origin + pathname;
  return address.startsWith(home) && FILES.has(address.slice(home.length)) ? address : undefined;
};

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    for (const { url } of await cache.keys()) if (url !== home && !mine(url)) await cache.delete(url);
    await self.clients.claim();
  })());
});

async function page(event) {
  const cache = await caches.open(CACHE);
  const kept = await cache.match(home);
  try {
    // GitHub Pages laisse la page dix minutes dans le navigateur : on lui demande quand même si elle a changé.
    const response = await fetch(event.request, { cache: "no-cache", signal: kept ? AbortSignal.timeout(PATIENCE) : undefined });
    if (response.ok) event.waitUntil(cache.put(home, response.clone()).catch(() => {}));
    return response.ok || !kept ? response : kept;
  } catch (error) {
    if (kept) return kept;
    throw error;
  }
}

async function file(event, address) {
  const cache = await caches.open(CACHE);
  const kept = await cache.match(address);
  if (kept) return kept;
  const response = await fetch(event.request);
  // Plus de place sur l'appareil : le jeu marche quand même, comme sans ce fichier.
  if (response.status === 200) event.waitUntil(cache.put(address, response.clone()).catch(() => {}));
  return response;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const { origin, pathname } = new URL(request.url);
  if (request.mode === "navigate") {
    if ([home, `${home}index.html`].includes(origin + pathname)) event.respondWith(page(event));
    return;
  }
  const address = mine(request.url);
  if (address) event.respondWith(file(event, address));
});

/** La première visite commence sans ce script : la page lui dit ensuite ce qu'elle a déjà téléchargé. */
self.addEventListener("message", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // `force-cache` : le navigateur vient de les recevoir, il ne les redemande pas.
    const keep = async (address) => {
      if (await cache.match(address)) return;
      const response = await fetch(address, { cache: "force-cache" });
      if (response.status === 200) await cache.put(address, response);
    };
    const wanted = new Set(event.data.map(mine).filter(Boolean));
    await Promise.allSettled([keep(home), ...[...wanted].map(keep)]);
  })());
});

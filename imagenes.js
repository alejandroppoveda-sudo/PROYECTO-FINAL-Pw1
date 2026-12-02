/* imagenes.js — pone imágenes automáticamente desde Wikipedia.
   Uso en el HTML:
     <img src="respaldo.jpg" data-wiki="Título del artículo">            -> busca la imagen al cargar
     <img src="foto.jpg" data-wiki-error="Título del artículo">          -> solo si la foto de src falla
   En data-wiki se pueden poner varios títulos separados por "|": prueba uno por uno.
   Si no se encuentra nada, se queda la imagen que ya tenía el src. */
(function () {
    'use strict';
    const API = 'https://en.wikipedia.org/api/rest_v1/page/summary/';
    const cache = {};

    async function buscar(titulo) {
        if (titulo in cache) return cache[titulo];
        try { const g = sessionStorage.getItem('wimg:' + titulo); if (g) return (cache[titulo] = g); } catch (_) {}
        let url = null;
        const ctl = new AbortController();
        const limite = setTimeout(() => ctl.abort(), 7000);
        try {
            const r = await fetch(API + encodeURIComponent(titulo.replace(/ /g, '_')), { signal: ctl.signal });
            if (r.ok) {
                const d = await r.json();
                const mini = d.thumbnail, orig = d.originalimage;
                url = mini ? mini.source : (orig ? orig.source : null);
                if (mini && orig && orig.width >= 500 && /\/\d+px-/.test(url)) url = url.replace(/\/\d+px-/, '/500px-');
            }
        } catch (_) { /* sin conexión o título inexistente: se usa el respaldo */ }
        clearTimeout(limite);
        cache[titulo] = url;
        if (url) { try { sessionStorage.setItem('wimg:' + titulo, url); } catch (_) {} }
        return url;
    }

    async function cargar(img, lista) {
        const titulos = (lista || img.dataset.wiki || '').split('|');
        for (const t of titulos) {
            const u = t.trim() ? await buscar(t.trim()) : null;
            if (u) { img.src = u; return; }
        }
    }

    function iniciar() {
        document.querySelectorAll('img[data-wiki]:not([data-listo])').forEach((img) => {
            img.dataset.listo = '1';
            cargar(img);
        });
        document.querySelectorAll('img[data-wiki-error]:not([data-listo])').forEach((img) => {
            img.dataset.listo = '1';
            img.addEventListener('error', () => cargar(img, img.dataset.wikiError), { once: true });
        });
    }

    (window.F1 = window.F1 || {}).cargarImagenesWiki = iniciar;
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
    else iniciar();
})();

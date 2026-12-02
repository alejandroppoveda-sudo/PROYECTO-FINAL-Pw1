/* pilotos-actuales.js — tarjetas de los 22 pilotos de la parrilla 2026.
   Para actualizar números, edita solo el arreglo PILOTOS.
   Cifras = carrera hasta el final de la temporada 2025 (no incluye resultados de 2026). */
(function () {
    'use strict';
    const EQUIPOS = {
        ferrari:  ['Ferrari',          '#E8002D', 'ferrari'],
        mclaren:  ['McLaren',          '#FF8000', 'mclaren'],
        williams: ['Williams',         '#64C4FF', 'williams'],
        mercedes: ['Mercedes',         '#27F4D2', 'mercedes'],
        redbull:  ['Red Bull Racing',  '#3671C6', 'red-bull'],
        alpine:   ['Alpine',           '#0093CC', 'alpine'],
        aston:    ['Aston Martin',     '#229971', 'aston-martin'],
        audi:     ['Audi',             '#F50537', 'audi'],
        cadillac: ['Cadillac',         '#C9CED4', 'cadillac'],
        haas:     ['Haas',             '#B6BABD', 'haas'],
        rbulls:   ['Racing Bulls',     '#6692FF', 'racing-bulls']
    };
    // [dorsal, nombre, título en Wikipedia, equipo, país, año de nacimiento,
    //  carreras, victorias, podios, poles, insignia (o ''), dato curioso]
    const PILOTOS = [
        [1,  'Lando Norris',      'Lando Norris',             'mclaren',  'Reino Unido',   1999, 152, 11,  44,  17, 'Campeón 2025', 'Ganó el título de 2025 por solo 2 puntos sobre Verstappen.'],
        [3,  'Max Verstappen',    'Max Verstappen',           'redbull',  'Países Bajos',  1997, 233, 71, 127,  48, '4 títulos',    'Campeón de 2021 a 2024. En 2026 ganó el GP de México.'],
        [5,  'Gabriel Bortoleto', 'Gabriel Bortoleto',        'audi',     'Brasil',        2004,  24,  0,   0,   0, '',             'Campeón de Fórmula 2 en 2024; debutó en la F1 en 2025.'],
        [6,  'Isack Hadjar',      'Isack Hadjar',             'redbull',  'Francia',       2004,  23,  0,   1,   0, '',             'Subió a Red Bull en 2026; su primer podio fue en Países Bajos 2025.'],
        [10, 'Pierre Gasly',      'Pierre Gasly',             'alpine',   'Francia',       1996, 177,  1,   5,   0, '',             'Ganó el GP de Italia 2020 con AlphaTauri.'],
        [11, 'Sergio Pérez',      'Sergio Pérez',             'cadillac', 'México',        1990, 281,  6,  39,   3, '',             'Volvió a la F1 en 2026 como piloto de Cadillac.'],
        [12, 'Kimi Antonelli',    'Kimi Antonelli',           'mercedes', 'Italia',        2006,  24,  0,   3,   0, 'Campeón 2026', 'Campeón del mundo más joven de la historia: 20 años y 68 días.'],
        [14, 'Fernando Alonso',   'Fernando Alonso',          'aston',    'España',        1981, 425, 32, 106,  22, '2 títulos',    'Es el piloto con más Grandes Premios disputados de la historia.'],
        [16, 'Charles Leclerc',   'Charles Leclerc',          'ferrari',  'Mónaco',        1997, 172,  8,  50,  27, '',             'Ganó el GP de Mónaco 2024, en su ciudad natal.'],
        [18, 'Lance Stroll',      'Lance Stroll',             'aston',    'Canadá',        1998, 189,  0,   3,   1, '',             'Su primer podio fue un 3.º puesto en Bakú 2017, con Williams.'],
        [23, 'Alex Albon',        'Alex Albon',               'williams', 'Tailandia',     1996, 128,  0,   2,   0, '',             'Nació en Londres, pero compite bajo bandera tailandesa.'],
        [27, 'Nico Hülkenberg',   'Nico Hülkenberg',          'audi',     'Alemania',      1987, 251,  0,   1,   1, '',             'Logró su primer podio en 2025 (Gran Bretaña), tras más de 230 carreras.'],
        [30, 'Liam Lawson',       'Liam Lawson',              'rbulls',   'Nueva Zelanda', 2002,  35,  0,   0,   0, '',             'En 2025 corrió para Red Bull y luego para Racing Bulls.'],
        [31, 'Esteban Ocon',      'Esteban Ocon',             'haas',     'Francia',       1996, 180,  1,   4,   0, '',             'Ganó el GP de Hungría 2021 con Alpine.'],
        [41, 'Arvid Lindblad',    'Arvid Lindblad',           'rbulls',   'Reino Unido',   2007,   0,  0,   0,   0, 'Novato 2026',  'Es el único novato de la parrilla de 2026.'],
        [43, 'Franco Colapinto',  'Franco Colapinto',         'alpine',   'Argentina',     2003,  26,  0,   0,   0, '',             'Debutó en 2024 con Williams y en 2025 pasó a Alpine.'],
        [44, 'Lewis Hamilton',    'Lewis Hamilton',           'ferrari',  'Reino Unido',   1985, 380, 105, 202, 104, '7 títulos',   'Máximo ganador de la historia. En 2026 logró su primera victoria con Ferrari.'],
        [55, 'Carlos Sainz',      'Carlos Sainz Jr.',         'williams', 'España',        1994, 230,  4,  29,   6, '',             'Su primera victoria fue el GP de Gran Bretaña 2022.'],
        [63, 'George Russell',    'George Russell (racing driver)', 'mercedes', 'Reino Unido', 1998, 152, 5, 24, 7, '',            'Ganó el GP de Australia 2026, la carrera inaugural de la temporada.'],
        [77, 'Valtteri Bottas',   'Valtteri Bottas',          'cadillac', 'Finlandia',     1989, 246, 10,  67,  20, '',             'Volvió en 2026 como piloto titular de Cadillac.'],
        [81, 'Oscar Piastri',     'Oscar Piastri',            'mclaren',  'Australia',     2001,  70,  9,  26,   6, '',             'Terminó 3.º en 2025 tras liderar el campeonato buena parte del año.'],
        [87, 'Oliver Bearman',    'Oliver Bearman',           'haas',     'Reino Unido',   2005,  27,  0,   0,   0, '',             'Debutó en 2024 con Ferrari, reemplazando a Sainz en Arabia Saudita.']
    ];

    const ORDENES = {
        numero:   (a, b) => a[0] - b[0],
        victorias:(a, b) => b[7] - a[7] || b[8] - a[8],
        carreras: (a, b) => b[6] - a[6],
        podios:   (a, b) => b[8] - a[8] || b[7] - a[7],
        equipo:   (a, b) => EQUIPOS[a[3]][0].localeCompare(EQUIPOS[b[3]][0], 'es') || a[0] - b[0],
        nombre:   (a, b) => a[1].localeCompare(b[1], 'es')
    };

    const cont = document.getElementById('listaPilotos');
    const sel = document.getElementById('orden');
    const cuenta = document.getElementById('cuentaPilotos');

    function tarjeta(p) {
        const [dorsal, nombre, wiki, eq, pais, nac, gp, vic, pod, pol, insignia, dato] = p;
        const [equipo, color, ancla] = EQUIPOS[eq];
        const sinVictorias = vic === 0 ? ' <span class="text-secondary">(' + (gp === 0 ? 'debuta en 2026' : 'aún sin ganar') + ')</span>' : '';
        const col = document.createElement('div');
        col.className = 'col-12 col-sm-6 col-lg-4 col-xl-3';
        col.innerHTML =
            '<div class="card piloto-actual h-100 overflow-hidden" style="--c:' + color + '">' +
              '<img class="card-img-top" src="https://placehold.co/480x600/1B1B23/FFFFFF?text=' + encodeURIComponent(nombre) + '" data-wiki="' + wiki + '" alt="Foto de ' + nombre + '">' +
              '<div class="card-body">' +
                '<div class="cabecera"><h2 class="card-title">' + nombre + '</h2><span class="dorsal">#' + dorsal + '</span></div>' +
                '<a class="equipo" href="escuderias.html#' + ancla + '">' + equipo + '</a>' +
                (insignia ? '<div><span class="badge bg-success mb-2">' + insignia + '</span></div>' : '') +
                '<p class="card-text mb-1">' + pais + ' · nació en ' + nac + '</p>' +
                '<div class="cifras">' +
                  '<div><strong>' + gp + '</strong><span>carreras</span></div>' +
                  '<div><strong>' + vic + '</strong><span>victorias</span></div>' +
                  '<div><strong>' + pod + '</strong><span>podios</span></div>' +
                  '<div><strong>' + pol + '</strong><span>poles</span></div>' +
                '</div>' +
                (sinVictorias ? '<small class="d-block mb-1">Victorias: 0' + sinVictorias + '</small>' : '') +
                '<small>' + dato + '</small>' +
              '</div>' +
            '</div>';
        return col;
    }

    function pintar() {
        const lista = PILOTOS.slice().sort(ORDENES[sel.value] || ORDENES.numero);
        cont.replaceChildren(...lista.map(tarjeta));
        cuenta.textContent = lista.length + ' pilotos';
        if (window.F1 && window.F1.cargarImagenesWiki) window.F1.cargarImagenesWiki();
    }

    sel.addEventListener('change', pintar);
    pintar();
})();

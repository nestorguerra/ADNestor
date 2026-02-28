# ADNestor

**Tu perfil genetico, explicado para humanos.**

ADNestor es una aplicacion web progresiva (PWA) que analiza tu ADN a partir de archivos RAW de 24Genetics y te presenta los resultados de forma visual, amigable y con recomendaciones practicas.

---

## Modulos

| Modulo | Variantes | Descripcion |
|--------|-----------|-------------|
| Nutricion | 17 | Intolerancias, vitaminas, metabolismo |
| Deporte | 10 | Resistencia, fuerza, recuperacion, lesiones |
| Salud | 12 | Riesgo cardiovascular, diabetes, trombosis |
| Farmacogenetica | 11 | CYP2C19, CYP2D6, warfarina, estatinas |
| Personalidad | 6 | Sueño, estres, empatia, COMT |
| Longevidad | 7 | Telomeros, inflamacion, envejecimiento |

## Funcionalidades

- **Tema claro premium** inspirado en ADNtro
- **Busqueda** en tiempo real por nombre, gen o SNP
- **Semaforo visual** (rojo/ambar/verde) en cada resultado
- **Textos amigables** con humor y recomendaciones accionables
- **Acordeones expandibles** con datos tecnicos y links a PubMed
- **Tabs horizontales** para navegar entre modulos
- **Carruseles** de tarjetas con badges (Optimo/Atencion)
- **PWA instalable** en iPhone y Android
- **Sistema actualizable** para añadir nuevos SNPs
- **GitHub Pages** compatible (100% estatico)

## Demo

Despliega en GitHub Pages:

1. Ve a **Settings > Pages**
2. Source: **Deploy from a branch**
3. Branch: **main** / carpeta **(root)**
4. Guarda y espera 1-2 minutos
5. Tu app estara en `https://tu-usuario.github.io/ADNestor/`

## Estructura del proyecto

```
ADNestor/
├── index.html              # App principal
├── manifest.json           # PWA manifest
├── sw.js                   # Service Worker
├── .nojekyll               # Evita procesado Jekyll en GitHub Pages
├── css/
│   └── style.css           # Estilos (tema claro)
├── js/
│   ├── app.js              # Logica de la app
│   └── data.js             # Datos geneticos (generado)
├── img/
│   ├── icon-192.png        # Icono PWA 192x192
│   └── icon-512.png        # Icono PWA 512x512
├── data/
│   ├── results.json        # Resultados del analisis
│   └── snp_database.json   # Base de datos SNPs exportada
├── analysis/
│   ├── analyze.py          # Motor de analisis genetico
│   └── update_database.py  # Sistema de actualizacion (Fase 3)
├── README.md
├── LICENSE
└── .gitignore
```

## Analisis genetico

### Ejecutar el analisis

```bash
cd analysis
python3 analyze.py
```

Esto lee tu archivo RAW de 24Genetics y genera `js/data.js` y `data/results.json`.

### Añadir nuevos SNPs

```bash
# Ver estadisticas actuales
python3 analysis/update_database.py --stats

# Exportar base de datos a JSON
python3 analysis/update_database.py --export

# Importar nuevos SNPs desde archivo JSON
python3 analysis/update_database.py --import-file nuevos_snps.json

# Re-ejecutar analisis con la BBDD actualizada
python3 analysis/update_database.py --reanalyze
```

### Formato del archivo de importacion

```json
[
  {
    "rsid": "rs12345678",
    "gene": "NOMBRE_GEN",
    "name": "Nombre descriptivo",
    "category": "nutrition",
    "subcategory": "Vitaminas y Minerales",
    "description": "Descripcion del SNP...",
    "source": "ClinVar, GWAS Catalog",
    "pmid": "12345678",
    "clinical_significance": "Alta",
    "genotypes": {
      "AA": { "level": "optimal", "score": 80, "interpretation": "Texto..." },
      "AG": { "level": "moderate", "score": 55, "interpretation": "Texto..." },
      "GG": { "level": "risk", "score": 25, "interpretation": "Texto..." }
    }
  }
]
```

Categorias validas: `nutrition`, `sport`, `health`, `pharma`, `personality`, `longevity`

## Fuentes cientificas

- [ClinVar](https://www.ncbi.nlm.nih.gov/clinvar/) (NCBI)
- [CPIC](https://cpicpgx.org/) (Clinical Pharmacogenetics Implementation Consortium)
- [GWAS Catalog](https://www.ebi.ac.uk/gwas/) (EBI/NHGRI)
- [PharmGKB](https://www.pharmgkb.org/)
- [OMIM](https://www.omim.org/)
- [PGS Catalog](https://www.pgscatalog.org/)

## Tecnologias

- HTML5 / CSS3 / JavaScript vanilla
- PWA (Service Worker + Manifest)
- Python 3 (motor de analisis)
- Sin dependencias externas

## Disclaimer

Los resultados son **informativos y educativos**. No constituyen diagnostico medico. Consulta siempre con un profesional sanitario antes de tomar decisiones basadas en estos datos geneticos.

## Licencia

MIT License - Ver [LICENSE](LICENSE)

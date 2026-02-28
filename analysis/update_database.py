#!/usr/bin/env python3
"""
ADNestor - Sistema de Actualización Modular (Fase 3)
=====================================================
Permite añadir nuevos SNPs al análisis de forma sencilla.

USO:
  python3 update_database.py --add         # Modo interactivo: añadir un SNP
  python3 update_database.py --import snps.json  # Importar SNPs desde JSON
  python3 update_database.py --export      # Exportar BBDD actual a JSON
  python3 update_database.py --reanalyze   # Re-ejecutar análisis con BBDD actualizada
  python3 update_database.py --stats       # Ver estadísticas de la BBDD

FORMATO JSON para importar nuevos SNPs:
[
  {
    "rsid": "rs12345",
    "gene": "GENE_NAME",
    "name": "Nombre descriptivo",
    "category": "nutrition|sport|health|pharma|personality|longevity",
    "subcategory": "Subcategoría",
    "risk_allele": "A",
    "genotype_interpretations": {
      "AA": {"level": "risk", "score": 25, "text": "Interpretación..."},
      "AG": {"level": "moderate", "score": 55, "text": "Interpretación..."},
      "GG": {"level": "optimal", "score": 85, "text": "Interpretación..."}
    },
    "description": "Descripción científica",
    "source": "ClinVar, GWAS Catalog...",
    "pmid": "12345678",
    "clinical_significance": "Alta|Moderada|Baja"
  }
]
"""

import json
import os
import sys
import argparse
from datetime import datetime


SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
DB_EXPORT_PATH = os.path.join(SCRIPT_DIR, '..', 'data', 'snp_database.json')
ANALYZE_SCRIPT = os.path.join(SCRIPT_DIR, 'analyze.py')


def get_current_database():
    """Importa la BBDD actual del script de análisis."""
    sys.path.insert(0, SCRIPT_DIR)
    from analyze import SNP_DATABASE
    return SNP_DATABASE


def export_database():
    """Exporta la BBDD a JSON para edición externa."""
    db = get_current_database()
    os.makedirs(os.path.dirname(DB_EXPORT_PATH), exist_ok=True)
    with open(DB_EXPORT_PATH, 'w', encoding='utf-8') as f:
        json.dump(db, f, ensure_ascii=False, indent=2)
    print(f"✅ Base de datos exportada ({len(db)} SNPs) → {DB_EXPORT_PATH}")
    print(f"   Edita este archivo y luego importa con: --import {DB_EXPORT_PATH}")


def show_stats():
    """Muestra estadísticas de la BBDD actual."""
    db = get_current_database()
    categories = {}
    for snp in db:
        cat = snp.get('category', 'unknown')
        if cat not in categories:
            categories[cat] = []
        categories[cat].append(snp)

    cat_names = {
        'nutrition': '🥗 Nutrición',
        'sport': '🏋️ Deporte',
        'health': '🏥 Salud',
        'pharma': '💊 Farmacogenética',
        'personality': '🧠 Personalidad',
        'longevity': '⏳ Longevidad',
    }

    print("=" * 50)
    print("  ADNestor - Estadísticas de la BBDD de SNPs")
    print("=" * 50)
    print(f"\n  Total de SNPs: {len(db)}\n")

    for cat, name in cat_names.items():
        snps = categories.get(cat, [])
        subcats = {}
        for s in snps:
            sub = s.get('subcategory', 'General')
            subcats[sub] = subcats.get(sub, 0) + 1

        print(f"  {name}: {len(snps)} SNPs")
        for sub, count in subcats.items():
            print(f"    └─ {sub}: {count}")

    print(f"\n  Genes únicos: {len(set(s['gene'] for s in db))}")
    print(f"  Con referencia PubMed: {sum(1 for s in db if s.get('pmid'))}")
    print(f"  Evidencia Alta: {sum(1 for s in db if s.get('clinical_significance') == 'Alta')}")


def import_snps(filepath):
    """Importa SNPs desde un archivo JSON y los añade al script de análisis."""
    if not os.path.exists(filepath):
        print(f"❌ Archivo no encontrado: {filepath}")
        return

    with open(filepath, 'r', encoding='utf-8') as f:
        new_snps = json.load(f)

    if not isinstance(new_snps, list):
        new_snps = [new_snps]

    # Validar estructura
    required_fields = ['rsid', 'gene', 'name', 'category', 'genotype_interpretations']
    valid_categories = ['nutrition', 'sport', 'health', 'pharma', 'personality', 'longevity']

    valid = []
    for snp in new_snps:
        missing = [f for f in required_fields if f not in snp]
        if missing:
            print(f"⚠️  Saltando {snp.get('rsid', '???')}: faltan campos {missing}")
            continue
        if snp['category'] not in valid_categories:
            print(f"⚠️  Saltando {snp['rsid']}: categoría '{snp['category']}' no válida")
            continue
        valid.append(snp)

    if not valid:
        print("❌ No hay SNPs válidos para importar.")
        return

    # Leer el script actual
    with open(ANALYZE_SCRIPT, 'r', encoding='utf-8') as f:
        content = f.read()

    # Encontrar dónde insertar (antes del cierre de SNP_DATABASE)
    marker = "\n]\n\n\n# ======"
    if marker not in content:
        # Fallback: buscar el fin de la lista
        marker = "\n]\n"

    # Generar código Python para los nuevos SNPs
    new_entries = ""
    for snp in valid:
        new_entries += f"""    {{
        "rsid": "{snp['rsid']}",
        "gene": "{snp['gene']}",
        "name": "{snp['name']}",
        "category": "{snp['category']}",
        "subcategory": "{snp.get('subcategory', 'General')}",
        "risk_allele": "{snp.get('risk_allele', '')}",
        "genotype_interpretations": {json.dumps(snp['genotype_interpretations'], ensure_ascii=False, indent=12)},
        "description": "{snp.get('description', '')}",
        "source": "{snp.get('source', '')}",
        "pmid": "{snp.get('pmid', '')}",
        "clinical_significance": "{snp.get('clinical_significance', 'Moderada')}"
    }},\n"""

    # Insertar antes del marcador
    insert_point = content.rfind("\n]\n\n\n# ==")
    if insert_point == -1:
        insert_point = content.rfind("\n]\n")

    if insert_point == -1:
        print("❌ No se pudo encontrar el punto de inserción en analyze.py")
        return

    new_content = content[:insert_point] + "\n" + new_entries + content[insert_point:]

    with open(ANALYZE_SCRIPT, 'w', encoding='utf-8') as f:
        f.write(new_content)

    print(f"✅ {len(valid)} SNPs importados correctamente en analyze.py")
    print(f"   Ejecuta 'python3 analyze.py' para regenerar los resultados.")


def add_interactive():
    """Modo interactivo para añadir un SNP."""
    print("\n🧬 Añadir nuevo SNP a ADNestor")
    print("=" * 40)

    snp = {}
    snp['rsid'] = input("  rsID (ej: rs12345): ").strip()
    snp['gene'] = input("  Gen (ej: BRCA1): ").strip()
    snp['name'] = input("  Nombre descriptivo: ").strip()

    print("\n  Categorías: nutrition, sport, health, pharma, personality, longevity")
    snp['category'] = input("  Categoría: ").strip()
    snp['subcategory'] = input("  Subcategoría: ").strip()
    snp['risk_allele'] = input("  Alelo de riesgo (ej: A): ").strip()

    print("\n  Define interpretaciones por genotipo:")
    snp['genotype_interpretations'] = {}
    for geno in ['AA', 'AG', 'GG']:
        geno_input = input(f"\n  ¿Incluir genotipo {geno}? (s/n): ").strip().lower()
        if geno_input == 's':
            level = input(f"    Nivel ({geno}) [optimal/moderate/risk]: ").strip()
            score = int(input(f"    Score ({geno}) [0-100]: ").strip())
            text = input(f"    Interpretación ({geno}): ").strip()
            snp['genotype_interpretations'][geno] = {
                "level": level, "score": score, "text": text
            }

    snp['description'] = input("\n  Descripción científica: ").strip()
    snp['source'] = input("  Fuente (ej: ClinVar, GWAS Catalog): ").strip()
    snp['pmid'] = input("  PubMed ID (opcional): ").strip()
    snp['clinical_significance'] = input("  Significancia [Alta/Moderada/Baja]: ").strip()

    # Guardar como JSON temporal e importar
    tmp_path = os.path.join(SCRIPT_DIR, '_tmp_new_snp.json')
    with open(tmp_path, 'w', encoding='utf-8') as f:
        json.dump([snp], f, ensure_ascii=False, indent=2)

    import_snps(tmp_path)
    os.remove(tmp_path)


def reanalyze():
    """Re-ejecuta el análisis con la BBDD actualizada."""
    print("🔄 Re-ejecutando análisis genético...")
    os.system(f"python3 {ANALYZE_SCRIPT}")
    print("\n✅ Análisis actualizado. Recarga la app en tu navegador.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description='ADNestor - Gestor de Base de Datos de SNPs')
    parser.add_argument('--add', action='store_true', help='Añadir SNP interactivamente')
    parser.add_argument('--import-file', type=str, help='Importar SNPs desde archivo JSON')
    parser.add_argument('--export', action='store_true', help='Exportar BBDD a JSON')
    parser.add_argument('--reanalyze', action='store_true', help='Re-ejecutar análisis')
    parser.add_argument('--stats', action='store_true', help='Mostrar estadísticas')

    args = parser.parse_args()

    if args.stats:
        show_stats()
    elif args.export:
        export_database()
    elif args.import_file:
        import_snps(args.import_file)
    elif args.add:
        add_interactive()
    elif args.reanalyze:
        reanalyze()
    else:
        # Por defecto mostrar stats
        show_stats()
        print("\n  Usa --help para ver opciones de actualización")

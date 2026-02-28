#!/usr/bin/env python3
"""
ADNestor - Motor de Análisis Genético
=====================================
Analiza archivo RAW de 24Genetics contra una base de datos curada de SNPs
clínicamente validados de fuentes prestigiosas:
- ClinVar (NCBI)
- CPIC (Farmacogenética)
- GWAS Catalog (EBI/NHGRI)
- PGS Catalog (Polygenic Risk Scores)
- OMIM (Online Mendelian Inheritance in Man)
- PharmGKB (Farmacogenómica)

Autor: ADNestor Engine v1.0
Fecha: 2026-02-28
"""

import json
import os
import sys
from datetime import datetime
from collections import defaultdict

# ==============================================================================
# CONFIGURACIÓN
# ==============================================================================
RAW_FILE = os.path.join(os.path.dirname(os.path.dirname(__file__)), "..", "RAW.txt")
OUTPUT_JSON = os.path.join(os.path.dirname(__file__), "..", "data", "results.json")
OUTPUT_JS = os.path.join(os.path.dirname(__file__), "..", "js", "data.js")

# ==============================================================================
# BASE DE DATOS CURADA DE SNPs
# ==============================================================================
# Cada entrada contiene:
#   rsid: Identificador del SNP
#   gene: Gen asociado
#   name: Nombre descriptivo
#   category: Módulo (nutrition, sport, health, pharma, personality, longevity, ancestry)
#   subcategory: Subcategoría dentro del módulo
#   ref_allele: Alelo de referencia
#   risk_allele: Alelo de riesgo/efecto
#   genotype_interpretations: Interpretación por genotipo
#   description: Descripción científica
#   source: Fuente científica
#   clinical_significance: Nivel de evidencia
#   pmid: PubMed ID de referencia

SNP_DATABASE = [
    # =========================================================================
    # MÓDULO: NUTRICIÓN (Nutrigenómica)
    # =========================================================================
    {
        "rsid": "rs4988235",
        "gene": "LCT/MCM6",
        "name": "Tolerancia a la Lactosa",
        "category": "nutrition",
        "subcategory": "Intolerancias",
        "risk_allele": "C",
        "genotype_interpretations": {
            "TT": {"level": "optimal", "score": 100, "text": "Persistencia de lactasa. Digieres la lactosa correctamente."},
            "CT": {"level": "moderate", "score": 60, "text": "Portador heterocigoto. Capacidad parcial de digerir lactosa, puede disminuir con la edad."},
            "CC": {"level": "risk", "score": 20, "text": "Intolerancia a la lactosa genética. Producción reducida de lactasa en edad adulta."}
        },
        "description": "Determina la persistencia de la enzima lactasa en adultos. La variante T permite seguir digiriendo lactosa tras la infancia.",
        "source": "OMIM #223100, ClinVar",
        "pmid": "11788828",
        "clinical_significance": "Alta"
    },
    {
        "rsid": "rs1801133",
        "gene": "MTHFR",
        "name": "MTHFR C677T - Metabolismo del Folato",
        "category": "nutrition",
        "subcategory": "Vitaminas y Minerales",
        "risk_allele": "A",
        "genotype_interpretations": {
            "GG": {"level": "optimal", "score": 100, "text": "Actividad enzimática MTHFR normal. Metabolismo del folato eficiente."},
            "AG": {"level": "moderate", "score": 65, "text": "Actividad MTHFR reducida al ~65%. Considera suplementar con metilfolato (5-MTHF)."},
            "AA": {"level": "risk", "score": 30, "text": "Actividad MTHFR reducida al ~30%. Déficit en conversión de ácido fólico a metilfolato. Suplementa con 5-MTHF."}
        },
        "description": "La enzima MTHFR convierte el ácido fólico en su forma activa (metilfolato). Variantes reducen esta conversión, afectando metilación y homocisteína.",
        "source": "ClinVar, OMIM #607093",
        "pmid": "9545395",
        "clinical_significance": "Alta"
    },
    {
        "rsid": "rs1801131",
        "gene": "MTHFR",
        "name": "MTHFR A1298C - Metabolismo del Folato",
        "category": "nutrition",
        "subcategory": "Vitaminas y Minerales",
        "risk_allele": "G",
        "genotype_interpretations": {
            "TT": {"level": "optimal", "score": 100, "text": "Actividad MTHFR normal en esta posición."},
            "GT": {"level": "moderate", "score": 70, "text": "Reducción leve de actividad MTHFR. Efecto menor que C677T."},
            "GG": {"level": "risk", "score": 45, "text": "Actividad MTHFR moderadamente reducida. Especialmente relevante si también tienes variante en C677T."}
        },
        "description": "Segunda variante importante del gen MTHFR. Combinada con C677T puede tener efectos significativos en el metabolismo del folato.",
        "source": "ClinVar",
        "pmid": "10444342",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs762551",
        "gene": "CYP1A2",
        "name": "Metabolismo de la Cafeína",
        "category": "nutrition",
        "subcategory": "Metabolismo",
        "risk_allele": "C",
        "genotype_interpretations": {
            "AA": {"level": "optimal", "score": 95, "text": "Metabolizador rápido de cafeína. Puedes tolerar café sin efectos adversos significativos."},
            "AC": {"level": "moderate", "score": 55, "text": "Metabolizador intermedio. La cafeína tiene efecto más prolongado."},
            "CC": {"level": "risk", "score": 25, "text": "Metabolizador lento de cafeína. Mayor riesgo cardiovascular con consumo alto de café (>3 tazas/día)."}
        },
        "description": "CYP1A2 es la enzima principal que metaboliza la cafeína. Los metabolizadores lentos retienen cafeína más tiempo.",
        "source": "PharmGKB, CPIC",
        "pmid": "16522833",
        "clinical_significance": "Alta"
    },
    {
        "rsid": "rs1229984",
        "gene": "ADH1B",
        "name": "Metabolismo del Alcohol",
        "category": "nutrition",
        "subcategory": "Metabolismo",
        "risk_allele": "T",
        "genotype_interpretations": {
            "CC": {"level": "neutral", "score": 50, "text": "Metabolismo normal del alcohol. Velocidad estándar de eliminación del etanol."},
            "CT": {"level": "moderate", "score": 70, "text": "Metabolismo acelerado del alcohol. Eliminas etanol más rápido, pero produces más acetaldehído."},
            "TT": {"level": "optimal", "score": 85, "text": "Metabolismo muy rápido del alcohol. Efecto protector contra el alcoholismo."}
        },
        "description": "ADH1B codifica la alcohol deshidrogenasa. La variante rápida protege contra el alcoholismo pero puede causar rubor facial.",
        "source": "GWAS Catalog, PharmGKB",
        "pmid": "19430483",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs9939609",
        "gene": "FTO",
        "name": "Predisposición a la Obesidad (FTO)",
        "category": "nutrition",
        "subcategory": "Peso y Metabolismo",
        "risk_allele": "A",
        "genotype_interpretations": {
            "TT": {"level": "optimal", "score": 90, "text": "Sin predisposición genética aumentada a la obesidad por FTO."},
            "AT": {"level": "moderate", "score": 55, "text": "Riesgo moderado (+1.3 kg en promedio). Mayor tendencia a picar entre horas."},
            "AA": {"level": "risk", "score": 25, "text": "Riesgo elevado de obesidad (+3 kg en promedio). Mayor apetito y preferencia por alimentos calóricos."}
        },
        "description": "FTO es el gen más estudiado en relación con la obesidad. Influye en la regulación del apetito y la saciedad.",
        "source": "GWAS Catalog, OMIM #610966",
        "pmid": "17434869",
        "clinical_significance": "Alta"
    },
    {
        "rsid": "rs7903146",
        "gene": "TCF7L2",
        "name": "Metabolismo de la Glucosa",
        "category": "nutrition",
        "subcategory": "Peso y Metabolismo",
        "risk_allele": "T",
        "genotype_interpretations": {
            "CC": {"level": "optimal", "score": 90, "text": "Regulación normal de glucosa e insulina."},
            "CT": {"level": "moderate", "score": 55, "text": "Riesgo moderadamente elevado de resistencia a insulina. Vigila carbohidratos refinados."},
            "TT": {"level": "risk", "score": 25, "text": "Riesgo significativamente elevado de diabetes tipo 2. Dieta baja en carbohidratos refinados recomendada."}
        },
        "description": "TCF7L2 es el gen con mayor asociación a diabetes tipo 2 en estudios GWAS. Afecta la secreción de insulina.",
        "source": "GWAS Catalog, ClinVar",
        "pmid": "16415884",
        "clinical_significance": "Alta"
    },
    {
        "rsid": "rs2282679",
        "gene": "GC (DBP)",
        "name": "Niveles de Vitamina D",
        "category": "nutrition",
        "subcategory": "Vitaminas y Minerales",
        "risk_allele": "G",
        "genotype_interpretations": {
            "TT": {"level": "optimal", "score": 90, "text": "Niveles normales de proteína transportadora de vitamina D."},
            "GT": {"level": "moderate", "score": 55, "text": "Niveles moderadamente reducidos de vitamina D. Considera suplementación."},
            "GG": {"level": "risk", "score": 25, "text": "Predisposición a niveles bajos de vitamina D. Suplementación recomendada (2000-4000 UI/día)."}
        },
        "description": "GC codifica la proteína transportadora de vitamina D (DBP). Variantes afectan los niveles circulantes de esta vitamina esencial.",
        "source": "GWAS Catalog",
        "pmid": "20541252",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs1800562",
        "gene": "HFE",
        "name": "Hemocromatosis (C282Y)",
        "category": "nutrition",
        "subcategory": "Vitaminas y Minerales",
        "risk_allele": "A",
        "genotype_interpretations": {
            "GG": {"level": "optimal", "score": 95, "text": "Sin riesgo de hemocromatosis por esta variante. Metabolismo del hierro normal."},
            "GA": {"level": "moderate", "score": 60, "text": "Portador de hemocromatosis. No sueles desarrollar la enfermedad pero puedes tener hierro elevado."},
            "AA": {"level": "risk", "score": 10, "text": "Homocigoto para hemocromatosis hereditaria. Alto riesgo de acumulación de hierro. Consulta médico."}
        },
        "description": "La variante C282Y del gen HFE causa hemocromatosis hereditaria, con acumulación excesiva de hierro en el organismo.",
        "source": "ClinVar, OMIM #235200",
        "pmid": "9462312",
        "clinical_significance": "Alta"
    },
    {
        "rsid": "rs1799945",
        "gene": "HFE",
        "name": "Metabolismo del Hierro (H63D)",
        "category": "nutrition",
        "subcategory": "Vitaminas y Minerales",
        "risk_allele": "G",
        "genotype_interpretations": {
            "CC": {"level": "optimal", "score": 90, "text": "Metabolismo del hierro normal en esta posición."},
            "CG": {"level": "moderate", "score": 65, "text": "Portador H63D. Leve tendencia a hierro elevado. Relevante si combinado con C282Y."},
            "GG": {"level": "moderate", "score": 45, "text": "Homocigoto H63D. Puede causar sobrecarga leve de hierro. Monitoriza ferritina."}
        },
        "description": "La variante H63D del gen HFE afecta el metabolismo del hierro de forma más leve que C282Y.",
        "source": "ClinVar",
        "pmid": "9462312",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs174547",
        "gene": "FADS1",
        "name": "Metabolismo Omega-3/Omega-6",
        "category": "nutrition",
        "subcategory": "Metabolismo",
        "risk_allele": "C",
        "genotype_interpretations": {
            "TT": {"level": "optimal", "score": 85, "text": "Conversión eficiente de ácidos grasos omega-3 y omega-6."},
            "TC": {"level": "moderate", "score": 55, "text": "Conversión moderada. Beneficio de suplementar con EPA/DHA directamente."},
            "CC": {"level": "risk", "score": 30, "text": "Conversión reducida de ALA a EPA/DHA. Suplementa con omega-3 de cadena larga (aceite de pescado)."}
        },
        "description": "FADS1 codifica una desaturasa clave en la conversión de ácidos grasos esenciales. Afecta niveles de omega-3 y omega-6.",
        "source": "GWAS Catalog",
        "pmid": "21829377",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs1260326",
        "gene": "GCKR",
        "name": "Triglicéridos y Metabolismo Lipídico",
        "category": "nutrition",
        "subcategory": "Peso y Metabolismo",
        "risk_allele": "T",
        "genotype_interpretations": {
            "CC": {"level": "optimal", "score": 85, "text": "Niveles de triglicéridos en rango normal genéticamente."},
            "CT": {"level": "moderate", "score": 55, "text": "Tendencia moderada a triglicéridos elevados. Reduce azúcares y alcohol."},
            "TT": {"level": "risk", "score": 30, "text": "Predisposición a triglicéridos elevados. Dieta baja en azúcares simples recomendada."}
        },
        "description": "GCKR regula la glucoquinasa hepática, influyendo en el metabolismo de glucosa y lípidos.",
        "source": "GWAS Catalog",
        "pmid": "22286219",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs2187668",
        "gene": "HLA-DQA1",
        "name": "Enfermedad Celíaca (HLA-DQ2.5)",
        "category": "nutrition",
        "subcategory": "Intolerancias",
        "risk_allele": "T",
        "genotype_interpretations": {
            "CC": {"level": "optimal", "score": 95, "text": "No portas el haplotipo HLA-DQ2.5. Bajo riesgo de celiaquía por esta variante."},
            "CT": {"level": "moderate", "score": 45, "text": "Portador de HLA-DQ2.5. Riesgo aumentado de enfermedad celíaca. Atención a síntomas."},
            "TT": {"level": "risk", "score": 15, "text": "Homocigoto HLA-DQ2.5. Riesgo significativo de celiaquía. Si tienes síntomas, consulta gastroenterólogo."}
        },
        "description": "El haplotipo HLA-DQ2.5 está presente en ~95% de los celíacos. Es necesario pero no suficiente para desarrollar celiaquía.",
        "source": "ClinVar, OMIM #212750",
        "pmid": "18311140",
        "clinical_significance": "Alta"
    },
    {
        "rsid": "rs602662",
        "gene": "FUT2",
        "name": "Absorción de Vitamina B12",
        "category": "nutrition",
        "subcategory": "Vitaminas y Minerales",
        "risk_allele": "A",
        "genotype_interpretations": {
            "GG": {"level": "optimal", "score": 90, "text": "Absorción normal de vitamina B12."},
            "AG": {"level": "moderate", "score": 60, "text": "Absorción ligeramente reducida de B12. Monitoriza niveles periódicamente."},
            "AA": {"level": "risk", "score": 30, "text": "Absorción reducida de vitamina B12. Considera suplementación regular."}
        },
        "description": "FUT2 influye en la absorción intestinal de vitamina B12 a través de la secreción del factor intrínseco.",
        "source": "GWAS Catalog",
        "pmid": "19343178",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs10830963",
        "gene": "MTNR1B",
        "name": "Sensibilidad a la Glucosa Nocturna",
        "category": "nutrition",
        "subcategory": "Peso y Metabolismo",
        "risk_allele": "G",
        "genotype_interpretations": {
            "CC": {"level": "optimal", "score": 85, "text": "Regulación normal de glucosa. Cenar tarde no afecta excesivamente tu metabolismo."},
            "CG": {"level": "moderate", "score": 55, "text": "Sensibilidad aumentada a cenas tardías. Tu glucosa sube más por la noche."},
            "GG": {"level": "risk", "score": 25, "text": "Alta sensibilidad a la glucosa nocturna. Evita cenar tarde y carbohidratos por la noche."}
        },
        "description": "MTNR1B codifica el receptor de melatonina 1B, vinculando el ritmo circadiano con el metabolismo de la glucosa.",
        "source": "GWAS Catalog",
        "pmid": "22885922",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs429358",
        "gene": "APOE",
        "name": "APOE - Metabolismo Lipídico (parte 1)",
        "category": "nutrition",
        "subcategory": "Peso y Metabolismo",
        "risk_allele": "C",
        "genotype_interpretations": {
            "TT": {"level": "optimal", "score": 85, "text": "Alelo APOE ε3 o ε2 en esta posición. Metabolismo lipídico estándar."},
            "TC": {"level": "moderate", "score": 50, "text": "Portador de un alelo APOE ε4. Colesterol LDL puede ser más elevado. Dieta baja en grasas saturadas."},
            "CC": {"level": "risk", "score": 20, "text": "Homocigoto APOE ε4/ε4. Mayor riesgo cardiovascular y de Alzheimer. Dieta mediterránea muy recomendada."}
        },
        "description": "APOE es clave en el metabolismo del colesterol. El alelo ε4 aumenta LDL y riesgo cardiovascular.",
        "source": "ClinVar, OMIM #107741",
        "pmid": "8346443",
        "clinical_significance": "Alta"
    },
    {
        "rsid": "rs7412",
        "gene": "APOE",
        "name": "APOE - Metabolismo Lipídico (parte 2)",
        "category": "nutrition",
        "subcategory": "Peso y Metabolismo",
        "risk_allele": "T",
        "genotype_interpretations": {
            "CC": {"level": "neutral", "score": 60, "text": "Alelo APOE ε3 o ε4 en esta posición. Resultado depende de rs429358."},
            "CT": {"level": "optimal", "score": 80, "text": "Portador de APOE ε2. Efecto protector sobre colesterol LDL."},
            "TT": {"level": "optimal", "score": 90, "text": "Homocigoto APOE ε2. Colesterol LDL generalmente bajo. Raro riesgo de hiperlipoproteinemia tipo III."}
        },
        "description": "Segundo SNP que define el haplotipo APOE. Junto con rs429358 determina tu tipo APOE (ε2, ε3 o ε4).",
        "source": "ClinVar, OMIM #107741",
        "pmid": "8346443",
        "clinical_significance": "Alta"
    },
    # =========================================================================
    # MÓDULO: DEPORTE / FITNESS
    # =========================================================================
    {
        "rsid": "rs1815739",
        "gene": "ACTN3",
        "name": "Tipo de Fibra Muscular (ACTN3 R577X)",
        "category": "sport",
        "subcategory": "Rendimiento Muscular",
        "risk_allele": "T",
        "genotype_interpretations": {
            "CC": {"level": "power", "score": 95, "text": "Fibras rápidas tipo II funcionales. Predisposición a deportes de fuerza y velocidad (sprint, salto, pesas)."},
            "CT": {"level": "mixed", "score": 60, "text": "Perfil mixto. Buen equilibrio entre fuerza y resistencia. Versátil para múltiples deportes."},
            "TT": {"level": "endurance", "score": 85, "text": "Deficiencia de α-actinina-3. Predisposición a deportes de resistencia (maratón, ciclismo, natación larga)."}
        },
        "description": "ACTN3 codifica la α-actinina-3, presente solo en fibras musculares rápidas. La variante XX (TT) elimina esta proteína.",
        "source": "OMIM #102574, GWAS Catalog",
        "pmid": "12879365",
        "clinical_significance": "Alta"
    },
    {
        "rsid": "rs8192678",
        "gene": "PPARGC1A",
        "name": "Capacidad Aeróbica (PGC-1α)",
        "category": "sport",
        "subcategory": "Resistencia",
        "risk_allele": "A",
        "genotype_interpretations": {
            "GG": {"level": "optimal", "score": 90, "text": "Alta expresión de PGC-1α. Excelente capacidad de biogénesis mitocondrial y rendimiento aeróbico."},
            "GA": {"level": "moderate", "score": 60, "text": "Capacidad aeróbica moderada. Respuesta normal al entrenamiento de resistencia."},
            "AA": {"level": "low", "score": 35, "text": "Menor eficiencia mitocondrial. Necesitas más entrenamiento aeróbico para alcanzar el mismo nivel."}
        },
        "description": "PGC-1α es el regulador maestro de la biogénesis mitocondrial, esencial para la capacidad aeróbica y el metabolismo energético.",
        "source": "GWAS Catalog",
        "pmid": "14574647",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs4680",
        "gene": "COMT",
        "name": "Rendimiento Bajo Presión (COMT Val158Met)",
        "category": "sport",
        "subcategory": "Mental",
        "risk_allele": "A",
        "genotype_interpretations": {
            "GG": {"level": "warrior", "score": 70, "text": "Genotipo 'Guerrero'. Dopamina se degrada rápido. Rindes mejor bajo estrés y presión. Menos ansioso."},
            "GA": {"level": "balanced", "score": 85, "text": "Perfil equilibrado. Buen balance entre rendimiento bajo presión y capacidad de concentración."},
            "AA": {"level": "strategist", "score": 70, "text": "Genotipo 'Estratega'. Dopamina elevada. Mayor concentración y memoria, pero más sensible al estrés."}
        },
        "description": "COMT degrada dopamina en el córtex prefrontal. Afecta rendimiento cognitivo, tolerancia al estrés y toma de decisiones.",
        "source": "OMIM #116790",
        "pmid": "15457404",
        "clinical_significance": "Alta"
    },
    {
        "rsid": "rs1800795",
        "gene": "IL-6",
        "name": "Recuperación e Inflamación",
        "category": "sport",
        "subcategory": "Recuperación",
        "risk_allele": "G",
        "genotype_interpretations": {
            "CC": {"level": "optimal", "score": 85, "text": "Menor producción de IL-6. Recuperación más rápida. Menor inflamación post-ejercicio."},
            "GC": {"level": "moderate", "score": 55, "text": "Producción intermedia de IL-6. Recuperación estándar."},
            "GG": {"level": "risk", "score": 30, "text": "Mayor producción de IL-6. Recuperación más lenta. Beneficio de protocolos antiinflamatorios (hielo, omega-3)."}
        },
        "description": "IL-6 es una citoquina proinflamatoria clave en la respuesta al ejercicio y la recuperación muscular.",
        "source": "GWAS Catalog",
        "pmid": "9767150",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs4880",
        "gene": "SOD2",
        "name": "Estrés Oxidativo (MnSOD)",
        "category": "sport",
        "subcategory": "Recuperación",
        "risk_allele": "T",
        "genotype_interpretations": {
            "CC": {"level": "optimal", "score": 85, "text": "Actividad SOD2 eficiente. Buena defensa antioxidante contra radicales libres del ejercicio."},
            "CT": {"level": "moderate", "score": 55, "text": "Defensa antioxidante moderada. Suplementación con antioxidantes puede ayudar."},
            "TT": {"level": "risk", "score": 30, "text": "Menor actividad SOD2. Mayor estrés oxidativo post-ejercicio. Suplementa con vitamina C, E y selenio."}
        },
        "description": "SOD2 codifica la superóxido dismutasa mitocondrial, principal defensa contra el estrés oxidativo en las mitocondrias.",
        "source": "ClinVar",
        "pmid": "15583948",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs7460",
        "gene": "COL5A1",
        "name": "Riesgo de Lesión en Tendones y Ligamentos",
        "category": "sport",
        "subcategory": "Riesgo de Lesiones",
        "risk_allele": "T",
        "genotype_interpretations": {
            "CC": {"level": "optimal", "score": 90, "text": "Tendones y ligamentos con estructura de colágeno robusta. Menor riesgo de lesiones."},
            "CT": {"level": "moderate", "score": 55, "text": "Riesgo moderado de lesiones tendinosas. Calienta bien y estira tras el ejercicio."},
            "TT": {"level": "risk", "score": 25, "text": "Mayor riesgo de lesiones de tendón de Aquiles y ligamentos. Prioriza calentamiento y flexibilidad."}
        },
        "description": "COL5A1 codifica el colágeno tipo V, componente estructural clave de tendones, ligamentos y fascias.",
        "source": "GWAS Catalog",
        "pmid": "19455179",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs1800629",
        "gene": "TNF-α",
        "name": "Inflamación Sistémica",
        "category": "sport",
        "subcategory": "Recuperación",
        "risk_allele": "A",
        "genotype_interpretations": {
            "GG": {"level": "optimal", "score": 85, "text": "Producción normal de TNF-α. Respuesta inflamatoria equilibrada."},
            "GA": {"level": "moderate", "score": 50, "text": "Producción aumentada de TNF-α. Mayor respuesta inflamatoria. Beneficio de dieta antiinflamatoria."},
            "AA": {"level": "risk", "score": 25, "text": "Alta producción de TNF-α. Inflamación crónica elevada. Omega-3, cúrcuma y dieta antiinflamatoria recomendados."}
        },
        "description": "TNF-α es una citoquina proinflamatoria central. Niveles elevados se asocian con inflamación crónica y peor recuperación.",
        "source": "GWAS Catalog, ClinVar",
        "pmid": "9520430",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs1042713",
        "gene": "ADRB2",
        "name": "Broncodilatación y Capacidad Pulmonar",
        "category": "sport",
        "subcategory": "Resistencia",
        "risk_allele": "G",
        "genotype_interpretations": {
            "AA": {"level": "optimal", "score": 80, "text": "Receptores beta-2 con respuesta normal. Buena capacidad pulmonar durante ejercicio."},
            "AG": {"level": "moderate", "score": 60, "text": "Capacidad pulmonar intermedia. Buen rendimiento general."},
            "GG": {"level": "risk", "score": 40, "text": "Menor sensibilidad de receptores beta-2. Posible dificultad en ejercicio intenso. Calienta progresivamente."}
        },
        "description": "ADRB2 codifica el receptor beta-2 adrenérgico, importante para la broncodilatación y el rendimiento cardiovascular.",
        "source": "PharmGKB",
        "pmid": "10471617",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs143383",
        "gene": "GDF5",
        "name": "Riesgo de Lesiones Articulares",
        "category": "sport",
        "subcategory": "Riesgo de Lesiones",
        "risk_allele": "T",
        "genotype_interpretations": {
            "CC": {"level": "optimal", "score": 85, "text": "Desarrollo articular robusto. Menor predisposición a lesiones de rodilla."},
            "CT": {"level": "moderate", "score": 55, "text": "Riesgo moderado de problemas articulares. Fortalece cuádriceps e isquiotibiales."},
            "TT": {"level": "risk", "score": 30, "text": "Mayor riesgo de osteoartritis y lesiones articulares. Evita impacto repetitivo, prioriza natación/ciclismo."}
        },
        "description": "GDF5 es un factor de crecimiento esencial para el desarrollo y mantenimiento del cartílago y las articulaciones.",
        "source": "GWAS Catalog",
        "pmid": "17206639",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs1695",
        "gene": "GSTP1",
        "name": "Desintoxicación y Recuperación",
        "category": "sport",
        "subcategory": "Recuperación",
        "risk_allele": "G",
        "genotype_interpretations": {
            "AA": {"level": "optimal", "score": 85, "text": "Enzima GSTP1 completamente funcional. Buena capacidad de desintoxicación."},
            "AG": {"level": "moderate", "score": 55, "text": "Actividad GSTP1 reducida. Menor capacidad de eliminar toxinas. Más vegetales crucíferos."},
            "GG": {"level": "risk", "score": 30, "text": "Actividad GSTP1 muy reducida. Aumenta consumo de brócoli, coliflor y alimentos ricos en glutatión."}
        },
        "description": "GSTP1 codifica una glutatión S-transferasa importante para la desintoxicación de xenobióticos y protección contra estrés oxidativo.",
        "source": "ClinVar",
        "pmid": "1574146",
        "clinical_significance": "Moderada"
    },
    # =========================================================================
    # MÓDULO: SALUD
    # =========================================================================
    {
        "rsid": "rs6025",
        "gene": "F5",
        "name": "Factor V Leiden - Riesgo de Trombosis",
        "category": "health",
        "subcategory": "Sistema Circulatorio",
        "risk_allele": "T",
        "genotype_interpretations": {
            "CC": {"level": "optimal", "score": 95, "text": "Sin mutación Factor V Leiden. Coagulación normal."},
            "CT": {"level": "risk", "score": 35, "text": "Heterocigoto Factor V Leiden. Riesgo 5-10x mayor de trombosis venosa. Evita anticonceptivos orales, inmovilización prolongada."},
            "TT": {"level": "high_risk", "score": 5, "text": "Homocigoto Factor V Leiden. Riesgo 50-100x de trombosis. Consulta hematólogo urgente."}
        },
        "description": "La mutación Factor V Leiden es la causa hereditaria más común de trombofilia. Afecta al ~5% de caucásicos.",
        "source": "ClinVar, OMIM #188055",
        "pmid": "7989264",
        "clinical_significance": "Alta"
    },
    {
        "rsid": "rs1799963",
        "gene": "F2",
        "name": "Protrombina G20210A - Riesgo de Trombosis",
        "category": "health",
        "subcategory": "Sistema Circulatorio",
        "risk_allele": "A",
        "genotype_interpretations": {
            "GG": {"level": "optimal", "score": 95, "text": "Sin mutación de protrombina. Niveles normales de protrombina."},
            "GA": {"level": "risk", "score": 40, "text": "Portador de variante protrombina. Niveles elevados de protrombina, mayor riesgo de trombosis."},
            "AA": {"level": "high_risk", "score": 10, "text": "Homocigoto G20210A. Riesgo muy elevado de eventos trombóticos. Seguimiento hematológico necesario."}
        },
        "description": "La variante G20210A aumenta los niveles de protrombina, incrementando el riesgo de trombosis venosa profunda y embolia pulmonar.",
        "source": "ClinVar, OMIM #176930",
        "pmid": "8533762",
        "clinical_significance": "Alta"
    },
    {
        "rsid": "rs5186",
        "gene": "AGTR1",
        "name": "Hipertensión Arterial",
        "category": "health",
        "subcategory": "Sistema Circulatorio",
        "risk_allele": "C",
        "genotype_interpretations": {
            "AA": {"level": "optimal", "score": 85, "text": "Receptor de angiotensina II normal. Sin predisposición genética adicional a hipertensión."},
            "AC": {"level": "moderate", "score": 55, "text": "Mayor sensibilidad a angiotensina II. Tendencia a presión arterial elevada. Reduce sal."},
            "CC": {"level": "risk", "score": 25, "text": "Hipersensibilidad a angiotensina II. Riesgo elevado de hipertensión. Dieta DASH recomendada."}
        },
        "description": "AGTR1 codifica el receptor tipo 1 de angiotensina II, regulador clave de la presión arterial.",
        "source": "GWAS Catalog",
        "pmid": "8994406",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs1801253",
        "gene": "ADRB1",
        "name": "Frecuencia Cardíaca y Respuesta al Ejercicio",
        "category": "health",
        "subcategory": "Sistema Circulatorio",
        "risk_allele": "G",
        "genotype_interpretations": {
            "CC": {"level": "optimal", "score": 80, "text": "Frecuencia cardíaca en reposo normal. Buena respuesta al ejercicio cardiovascular."},
            "CG": {"level": "moderate", "score": 60, "text": "Respuesta cardíaca ligeramente alterada. Monitor periódico de FC recomendado."},
            "GG": {"level": "risk", "score": 40, "text": "Mayor actividad del receptor beta-1. Puede tener FC basal más alta. Ejercicio cardiovascular regular beneficioso."}
        },
        "description": "ADRB1 codifica el receptor beta-1 adrenérgico, principal regulador de la frecuencia y fuerza de contracción cardíaca.",
        "source": "PharmGKB",
        "pmid": "11085753",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs1111875",
        "gene": "HHEX",
        "name": "Diabetes Tipo 2 (HHEX)",
        "category": "health",
        "subcategory": "Sistema Endocrino",
        "risk_allele": "C",
        "genotype_interpretations": {
            "TT": {"level": "optimal", "score": 85, "text": "Sin riesgo adicional por HHEX para diabetes tipo 2."},
            "CT": {"level": "moderate", "score": 55, "text": "Riesgo moderadamente elevado de diabetes tipo 2."},
            "CC": {"level": "risk", "score": 30, "text": "Riesgo aumentado de diabetes tipo 2. Vigila glucosa en ayunas anualmente."}
        },
        "description": "HHEX influye en el desarrollo de las células beta del páncreas, productoras de insulina.",
        "source": "GWAS Catalog",
        "pmid": "17463248",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs13266634",
        "gene": "SLC30A8",
        "name": "Función de Células Beta Pancreáticas",
        "category": "health",
        "subcategory": "Sistema Endocrino",
        "risk_allele": "C",
        "genotype_interpretations": {
            "TT": {"level": "optimal", "score": 85, "text": "Función normal del transportador de zinc en células beta. Protección contra diabetes tipo 2."},
            "CT": {"level": "moderate", "score": 55, "text": "Secreción de insulina moderadamente afectada."},
            "CC": {"level": "risk", "score": 30, "text": "Menor secreción de insulina. Riesgo aumentado de diabetes tipo 2."}
        },
        "description": "SLC30A8 transporta zinc a las células beta pancreáticas, esencial para la correcta síntesis y secreción de insulina.",
        "source": "GWAS Catalog",
        "pmid": "17463248",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs1042522",
        "gene": "TP53",
        "name": "Supresión Tumoral (p53)",
        "category": "health",
        "subcategory": "Oncología",
        "risk_allele": "C",
        "genotype_interpretations": {
            "GG": {"level": "optimal", "score": 80, "text": "Variante Pro72. Mejor capacidad de reparación del ADN pero menor eficiencia en apoptosis."},
            "GC": {"level": "moderate", "score": 70, "text": "Heterocigoto. Balance entre reparación de ADN y capacidad apoptótica."},
            "CC": {"level": "neutral", "score": 65, "text": "Variante Arg72. Mayor eficiencia en apoptosis (eliminación de células dañadas) pero menor reparación."}
        },
        "description": "TP53 es el 'guardián del genoma'. La variante Pro72Arg afecta el equilibrio entre reparación del ADN y muerte celular programada.",
        "source": "ClinVar, OMIM #191170",
        "pmid": "12533788",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs1799983",
        "gene": "NOS3",
        "name": "Óxido Nítrico y Salud Vascular",
        "category": "health",
        "subcategory": "Sistema Circulatorio",
        "risk_allele": "T",
        "genotype_interpretations": {
            "GG": {"level": "optimal", "score": 85, "text": "Producción normal de óxido nítrico. Buena vasodilatación y salud endotelial."},
            "GT": {"level": "moderate", "score": 55, "text": "Producción reducida de óxido nítrico. Suplementa con L-arginina o remolacha."},
            "TT": {"level": "risk", "score": 30, "text": "Producción baja de óxido nítrico. Riesgo de disfunción endotelial. Ejercicio aeróbico y L-arginina recomendados."}
        },
        "description": "NOS3 produce óxido nítrico, molécula clave para la vasodilatación, flujo sanguíneo y salud cardiovascular.",
        "source": "ClinVar",
        "pmid": "9487252",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs1800497",
        "gene": "ANKK1/DRD2",
        "name": "Sistema Dopaminérgico y Adicciones",
        "category": "health",
        "subcategory": "Sistema Nervioso",
        "risk_allele": "T",
        "genotype_interpretations": {
            "CC": {"level": "optimal", "score": 85, "text": "Densidad normal de receptores D2 de dopamina. Menor vulnerabilidad a adicciones."},
            "CT": {"level": "moderate", "score": 50, "text": "Reducción de ~30% en receptores D2. Mayor búsqueda de recompensa. Atención con sustancias adictivas."},
            "TT": {"level": "risk", "score": 25, "text": "Reducción de ~40% en receptores D2. Vulnerabilidad genética a adicciones y comportamientos compulsivos."}
        },
        "description": "El polimorfismo Taq1A afecta la densidad de receptores D2 de dopamina en el estriado, influyendo en el sistema de recompensa.",
        "source": "OMIM #604512",
        "pmid": "14612571",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs12913832",
        "gene": "HERC2/OCA2",
        "name": "Color de Ojos",
        "category": "health",
        "subcategory": "Rasgos Físicos",
        "risk_allele": "G",
        "genotype_interpretations": {
            "AA": {"level": "blue", "score": 95, "text": "Ojos azules con alta probabilidad (>90%). Menor producción de melanina en el iris."},
            "AG": {"level": "mixed", "score": 50, "text": "Color intermedio. Ojos verdes o avellana probables. Puede variar con la luz."},
            "GG": {"level": "brown", "score": 85, "text": "Ojos marrones con alta probabilidad. Producción normal de melanina en el iris."}
        },
        "description": "Este SNP es el principal determinante genético del color de ojos. Controla la expresión del gen OCA2 de melanina.",
        "source": "GWAS Catalog",
        "pmid": "18172690",
        "clinical_significance": "Baja (rasgo)"
    },
    {
        "rsid": "rs1426654",
        "gene": "SLC24A5",
        "name": "Pigmentación de la Piel",
        "category": "health",
        "subcategory": "Rasgos Físicos",
        "risk_allele": "A",
        "genotype_interpretations": {
            "GG": {"level": "dark", "score": 50, "text": "Pigmentación más oscura. Mayor protección solar natural."},
            "AG": {"level": "mixed", "score": 50, "text": "Pigmentación intermedia."},
            "AA": {"level": "light", "score": 50, "text": "Pigmentación clara. Mayor necesidad de protección solar. Usa SPF 30+ diariamente."}
        },
        "description": "SLC24A5 es el gen con mayor efecto sobre la pigmentación de la piel en poblaciones europeas.",
        "source": "GWAS Catalog",
        "pmid": "16357253",
        "clinical_significance": "Baja (rasgo)"
    },
    {
        "rsid": "rs1805007",
        "gene": "MC1R",
        "name": "Pelo Rojo y Sensibilidad Solar",
        "category": "health",
        "subcategory": "Rasgos Físicos",
        "risk_allele": "T",
        "genotype_interpretations": {
            "CC": {"level": "optimal", "score": 80, "text": "Receptor MC1R funcional. Sin predisposición a pelo rojo o fotosensibilidad extrema."},
            "CT": {"level": "moderate", "score": 55, "text": "Portador. Piel posiblemente más sensible al sol. Puede tener reflejos rojizos."},
            "TT": {"level": "sensitive", "score": 30, "text": "MC1R no funcional. Pelo rojo/pelirrojo probable. Alta sensibilidad solar. SPF 50 obligatorio."}
        },
        "description": "MC1R determina el tipo de melanina producida (eumelanina oscura vs feomelanina roja). Variantes causan pelo rojo y piel sensible.",
        "source": "OMIM #155555",
        "pmid": "8990013",
        "clinical_significance": "Moderada"
    },
    # =========================================================================
    # MÓDULO: FARMACOGENÉTICA
    # =========================================================================
    {
        "rsid": "rs4244285",
        "gene": "CYP2C19",
        "name": "CYP2C19*2 - Clopidogrel/Omeprazol",
        "category": "pharma",
        "subcategory": "Metabolismo de Fármacos",
        "risk_allele": "A",
        "genotype_interpretations": {
            "GG": {"level": "normal", "score": 90, "text": "Metabolizador normal CYP2C19. Clopidogrel (Plavix) efectivo. Omeprazol metabolismo estándar."},
            "GA": {"level": "intermediate", "score": 50, "text": "Metabolizador intermedio. Clopidogrel puede ser menos efectivo. Considera prasugrel/ticagrelor."},
            "AA": {"level": "poor", "score": 15, "text": "Metabolizador pobre CYP2C19. Clopidogrel NO efectivo. Cambiar a prasugrel o ticagrelor. CPIC: recomendación fuerte."}
        },
        "description": "CYP2C19 metaboliza >10% de los fármacos comunes. La variante *2 elimina la actividad enzimática. Crítico para antiagregantes.",
        "source": "CPIC, PharmGKB",
        "pmid": "21716271",
        "clinical_significance": "Alta"
    },
    {
        "rsid": "rs12248560",
        "gene": "CYP2C19",
        "name": "CYP2C19*17 - Metabolizador Ultrarrápido",
        "category": "pharma",
        "subcategory": "Metabolismo de Fármacos",
        "risk_allele": "T",
        "genotype_interpretations": {
            "CC": {"level": "normal", "score": 80, "text": "Actividad CYP2C19 normal. Metabolismo estándar de clopidogrel, omeprazol, antidepresivos."},
            "CT": {"level": "rapid", "score": 60, "text": "Metabolizador rápido. Los fármacos se eliminan más rápido. Pueden necesitar dosis más altas."},
            "TT": {"level": "ultrarapid", "score": 35, "text": "Metabolizador ultrarrápido. Fármacos se eliminan muy rápido. Omeprazol puede no ser efectivo. Ajustar dosis."}
        },
        "description": "La variante CYP2C19*17 aumenta la transcripción del gen, acelerando el metabolismo de múltiples fármacos.",
        "source": "CPIC, PharmGKB",
        "pmid": "16958828",
        "clinical_significance": "Alta"
    },
    {
        "rsid": "rs1799853",
        "gene": "CYP2C9",
        "name": "CYP2C9*2 - Warfarina/AINEs",
        "category": "pharma",
        "subcategory": "Metabolismo de Fármacos",
        "risk_allele": "T",
        "genotype_interpretations": {
            "CC": {"level": "normal", "score": 90, "text": "Metabolizador normal CYP2C9. Dosis estándar de warfarina y AINEs."},
            "CT": {"level": "intermediate", "score": 50, "text": "Metabolizador intermedio. Warfarina: necesitas ~20% menos dosis. Mayor riesgo de sangrado con AINEs."},
            "TT": {"level": "poor", "score": 15, "text": "Metabolizador pobre CYP2C9*2. Warfarina: necesitas ~50% menos dosis. Precaución extrema con AINEs."}
        },
        "description": "CYP2C9 metaboliza warfarina, ibuprofeno, diclofenaco y otros AINEs. La variante *2 reduce la actividad al ~70%.",
        "source": "CPIC, PharmGKB, FDA",
        "pmid": "15590749",
        "clinical_significance": "Alta"
    },
    {
        "rsid": "rs1057910",
        "gene": "CYP2C9",
        "name": "CYP2C9*3 - Warfarina/AINEs (severo)",
        "category": "pharma",
        "subcategory": "Metabolismo de Fármacos",
        "risk_allele": "C",
        "genotype_interpretations": {
            "AA": {"level": "normal", "score": 90, "text": "Sin variante CYP2C9*3. Metabolismo normal de warfarina y AINEs."},
            "AC": {"level": "intermediate", "score": 40, "text": "Portador CYP2C9*3. Actividad reducida al ~30%. Warfarina: reducir dosis significativamente."},
            "CC": {"level": "poor", "score": 10, "text": "Homocigoto CYP2C9*3. Actividad <5%. Warfarina contraindicada en dosis estándar. Alto riesgo de sangrado."}
        },
        "description": "CYP2C9*3 reduce la actividad enzimática más severamente que *2. Crítico para dosificación de warfarina.",
        "source": "CPIC, PharmGKB, FDA",
        "pmid": "15590749",
        "clinical_significance": "Alta"
    },
    {
        "rsid": "rs9923231",
        "gene": "VKORC1",
        "name": "Sensibilidad a Warfarina",
        "category": "pharma",
        "subcategory": "Anticoagulantes",
        "risk_allele": "T",
        "genotype_interpretations": {
            "GG": {"level": "normal", "score": 85, "text": "Sensibilidad normal a warfarina. Dosis estándar (5-7 mg/día)."},
            "GT": {"level": "sensitive", "score": 50, "text": "Sensibilidad aumentada a warfarina. Necesitas ~25% menos dosis."},
            "TT": {"level": "highly_sensitive", "score": 20, "text": "Alta sensibilidad a warfarina. Necesitas ~50% menos dosis. Riesgo de sangrado con dosis estándar."}
        },
        "description": "VKORC1 es la diana molecular de la warfarina. Variantes alteran la expresión del gen, cambiando la sensibilidad al fármaco.",
        "source": "CPIC, PharmGKB, FDA",
        "pmid": "15930419",
        "clinical_significance": "Alta"
    },
    {
        "rsid": "rs3892097",
        "gene": "CYP2D6",
        "name": "CYP2D6*4 - Codeína/Tramadol/Antidepresivos",
        "category": "pharma",
        "subcategory": "Metabolismo de Fármacos",
        "risk_allele": "A",
        "genotype_interpretations": {
            "GG": {"level": "normal", "score": 90, "text": "Metabolizador normal CYP2D6. Codeína, tramadol y ISRS metabolizados normalmente."},
            "GA": {"level": "intermediate", "score": 50, "text": "Metabolizador intermedio. Codeína puede ser menos efectiva. Tramadol: eficacia reducida."},
            "AA": {"level": "poor", "score": 10, "text": "Metabolizador pobre CYP2D6. Codeína NO se convierte en morfina: inefectiva. Usar alternativas. CPIC: evitar codeína."}
        },
        "description": "CYP2D6 metaboliza ~25% de todos los fármacos. La variante *4 es la causa más común de metabolismo pobre en europeos (~7%).",
        "source": "CPIC, PharmGKB",
        "pmid": "23486447",
        "clinical_significance": "Alta"
    },
    {
        "rsid": "rs1065852",
        "gene": "CYP2D6",
        "name": "CYP2D6*10 - Metabolismo General",
        "category": "pharma",
        "subcategory": "Metabolismo de Fármacos",
        "risk_allele": "A",
        "genotype_interpretations": {
            "GG": {"level": "normal", "score": 85, "text": "Actividad CYP2D6 normal en esta posición."},
            "GA": {"level": "intermediate", "score": 55, "text": "Actividad CYP2D6 ligeramente reducida."},
            "AA": {"level": "reduced", "score": 35, "text": "Actividad CYP2D6 reducida. Considerar ajuste de dosis para fármacos metabolizados por CYP2D6."}
        },
        "description": "Variante que reduce la estabilidad de la enzima CYP2D6, afectando el metabolismo de múltiples fármacos.",
        "source": "PharmGKB",
        "pmid": "19644472",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs1800460",
        "gene": "TPMT",
        "name": "TPMT - Tiopurinas (Azatioprina)",
        "category": "pharma",
        "subcategory": "Inmunosupresores",
        "risk_allele": "A",
        "genotype_interpretations": {
            "CC": {"level": "normal", "score": 90, "text": "Actividad TPMT normal. Dosis estándar de azatioprina/mercaptopurina segura."},
            "CA": {"level": "intermediate", "score": 45, "text": "Actividad TPMT intermedia. Reducir dosis de tiopurinas al 50-70%. Riesgo de mielosupresión."},
            "AA": {"level": "poor", "score": 5, "text": "Actividad TPMT ausente. Tiopurinas CONTRAINDICADAS en dosis estándar. Riesgo de mielosupresión grave."}
        },
        "description": "TPMT metaboliza tiopurinas (azatioprina, 6-MP). Actividad baja causa toxicidad severa. Test farmacogenético obligatorio antes de prescribir.",
        "source": "CPIC, FDA (Black Box Warning)",
        "pmid": "21270794",
        "clinical_significance": "Alta"
    },
    {
        "rsid": "rs887829",
        "gene": "UGT1A1",
        "name": "UGT1A1 - Síndrome de Gilbert / Irinotecán",
        "category": "pharma",
        "subcategory": "Metabolismo de Fármacos",
        "risk_allele": "T",
        "genotype_interpretations": {
            "CC": {"level": "normal", "score": 85, "text": "Actividad UGT1A1 normal. Metabolismo estándar de bilirrubina e irinotecán."},
            "CT": {"level": "intermediate", "score": 55, "text": "Actividad UGT1A1 moderadamente reducida. Puede tener bilirrubina levemente elevada."},
            "TT": {"level": "poor", "score": 20, "text": "Síndrome de Gilbert probable. Bilirrubina elevada. Irinotecán: reducir dosis por riesgo de toxicidad severa."}
        },
        "description": "UGT1A1 conjuga bilirrubina y metaboliza irinotecán. La variante *28 causa síndrome de Gilbert y toxicidad a irinotecán.",
        "source": "CPIC, PharmGKB, FDA",
        "pmid": "21412232",
        "clinical_significance": "Alta"
    },
    {
        "rsid": "rs1045642",
        "gene": "ABCB1",
        "name": "Transporte de Fármacos (P-glicoproteína)",
        "category": "pharma",
        "subcategory": "Transporte de Fármacos",
        "risk_allele": "T",
        "genotype_interpretations": {
            "CC": {"level": "normal", "score": 80, "text": "P-glicoproteína con actividad normal. Expulsión estándar de fármacos de las células."},
            "CT": {"level": "moderate", "score": 55, "text": "Actividad moderadamente reducida. Algunos fármacos pueden tener mayor biodisponibilidad."},
            "TT": {"level": "reduced", "score": 35, "text": "P-gp reducida. Mayor absorción de ciertos fármacos (digoxina, ciclosporina). Posible necesidad de ajuste de dosis."}
        },
        "description": "ABCB1 codifica la P-glicoproteína, bomba que expulsa fármacos de las células. Afecta biodisponibilidad de muchos medicamentos.",
        "source": "PharmGKB",
        "pmid": "11668632",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs3745274",
        "gene": "CYP2B6",
        "name": "CYP2B6 - Efavirenz/Bupropión",
        "category": "pharma",
        "subcategory": "Metabolismo de Fármacos",
        "risk_allele": "T",
        "genotype_interpretations": {
            "GG": {"level": "normal", "score": 85, "text": "Metabolismo CYP2B6 normal. Efavirenz y bupropión en dosis estándar."},
            "GT": {"level": "intermediate", "score": 55, "text": "Metabolismo reducido. Efavirenz: posibles efectos neuropsiquiátricos. Bupropión: efecto más prolongado."},
            "TT": {"level": "poor", "score": 25, "text": "Metabolizador pobre CYP2B6. Efavirenz: reducir a 400mg. Bupropión: mayor riesgo de efectos adversos."}
        },
        "description": "CYP2B6 metaboliza efavirenz (VIH), bupropión (antidepresivo/anti-tabaco) y metadona.",
        "source": "CPIC, PharmGKB",
        "pmid": "22569438",
        "clinical_significance": "Alta"
    },
    # =========================================================================
    # MÓDULO: PERSONALIDAD
    # =========================================================================
    {
        "rsid": "rs53576",
        "gene": "OXTR",
        "name": "Empatía y Comportamiento Social",
        "category": "personality",
        "subcategory": "Social",
        "risk_allele": "A",
        "genotype_interpretations": {
            "GG": {"level": "high", "score": 90, "text": "Mayor empatía, sensibilidad emocional y comportamiento prosocial. Mejor lectura de emociones ajenas."},
            "AG": {"level": "moderate", "score": 60, "text": "Empatía y sociabilidad en rango normal."},
            "AA": {"level": "low", "score": 35, "text": "Menor empatía innata y mayor dificultad para leer emociones. Puede mejorar con práctica consciente."}
        },
        "description": "OXTR codifica el receptor de oxitocina, la 'hormona del vínculo'. Influye en empatía, confianza y comportamiento social.",
        "source": "GWAS Catalog",
        "pmid": "19934046",
        "clinical_significance": "Baja (rasgo)"
    },
    {
        "rsid": "rs6265",
        "gene": "BDNF",
        "name": "Neuroplasticidad y Aprendizaje",
        "category": "personality",
        "subcategory": "Cognitivo",
        "risk_allele": "T",
        "genotype_interpretations": {
            "CC": {"level": "optimal", "score": 85, "text": "Secreción normal de BDNF. Buena neuroplasticidad, memoria y aprendizaje motor."},
            "CT": {"level": "moderate", "score": 55, "text": "Secreción moderadamente reducida de BDNF. Ejercicio aeróbico ayuda a compensar."},
            "TT": {"level": "reduced", "score": 30, "text": "Secreción reducida de BDNF. Menor neuroplasticidad. El ejercicio aeróbico es especialmente beneficioso para ti."}
        },
        "description": "BDNF (Factor Neurotrófico Derivado del Cerebro) es clave para la supervivencia neuronal, plasticidad sináptica y memoria.",
        "source": "OMIM #113505",
        "pmid": "15457404",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs4570625",
        "gene": "TPH2",
        "name": "Serotonina y Estabilidad Emocional",
        "category": "personality",
        "subcategory": "Emocional",
        "risk_allele": "T",
        "genotype_interpretations": {
            "GG": {"level": "stable", "score": 85, "text": "Síntesis normal de serotonina cerebral. Mayor estabilidad emocional y resiliencia al estrés."},
            "GT": {"level": "moderate", "score": 55, "text": "Síntesis moderada de serotonina. Sensibilidad emocional en rango normal."},
            "TT": {"level": "sensitive", "score": 30, "text": "Menor síntesis de serotonina. Mayor sensibilidad emocional. Beneficio de ejercicio, meditación y triptófano."}
        },
        "description": "TPH2 es la enzima limitante en la síntesis de serotonina en el cerebro. Variantes afectan el tono emocional basal.",
        "source": "GWAS Catalog",
        "pmid": "15520361",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs1800955",
        "gene": "DRD4",
        "name": "Búsqueda de Novedad",
        "category": "personality",
        "subcategory": "Temperamento",
        "risk_allele": "C",
        "genotype_interpretations": {
            "TT": {"level": "low", "score": 40, "text": "Menor búsqueda de novedad. Preferencia por rutinas y estabilidad. Más cauteloso ante el riesgo."},
            "TC": {"level": "moderate", "score": 65, "text": "Búsqueda de novedad moderada. Equilibrio entre exploración y estabilidad."},
            "CC": {"level": "high", "score": 85, "text": "Alta búsqueda de novedad. Curiosidad intensa, atracción por lo nuevo y desconocido. Espíritu aventurero."}
        },
        "description": "DRD4 codifica el receptor D4 de dopamina. Variantes se asocian con búsqueda de novedad, impulsividad y TDAH.",
        "source": "GWAS Catalog",
        "pmid": "8741048",
        "clinical_significance": "Baja (rasgo)"
    },
    {
        "rsid": "rs6311",
        "gene": "HTR2A",
        "name": "Receptor de Serotonina 2A",
        "category": "personality",
        "subcategory": "Emocional",
        "risk_allele": "T",
        "genotype_interpretations": {
            "CC": {"level": "standard", "score": 70, "text": "Expresión estándar del receptor 5-HT2A. Respuesta normal a ISRS."},
            "CT": {"level": "moderate", "score": 55, "text": "Expresión alterada del receptor. Puede afectar respuesta a antidepresivos."},
            "TT": {"level": "altered", "score": 40, "text": "Mayor expresión de receptores 5-HT2A. Posible mayor sensibilidad emocional. Respuesta alterada a ISRS."}
        },
        "description": "HTR2A codifica el receptor de serotonina 2A, diana de muchos antidepresivos y antipsicóticos.",
        "source": "PharmGKB",
        "pmid": "15044547",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs1006737",
        "gene": "CACNA1C",
        "name": "Regulación del Ánimo",
        "category": "personality",
        "subcategory": "Emocional",
        "risk_allele": "A",
        "genotype_interpretations": {
            "GG": {"level": "stable", "score": 85, "text": "Canal de calcio con función normal. Estabilidad anímica estándar."},
            "AG": {"level": "moderate", "score": 55, "text": "Ligero aumento en la actividad del canal de calcio. Puede haber mayor reactividad emocional."},
            "AA": {"level": "variable", "score": 35, "text": "Mayor actividad del canal de calcio. Asociado con mayor reactividad emocional y creatividad."}
        },
        "description": "CACNA1C codifica un canal de calcio tipo L expresado en neuronas. Variantes se asocian con trastornos del ánimo y creatividad.",
        "source": "GWAS Catalog",
        "pmid": "18711365",
        "clinical_significance": "Moderada"
    },
    # =========================================================================
    # MÓDULO: LONGEVIDAD
    # =========================================================================
    {
        "rsid": "rs2802292",
        "gene": "FOXO3",
        "name": "Gen de la Longevidad (FOXO3)",
        "category": "longevity",
        "subcategory": "Envejecimiento",
        "risk_allele": "T",
        "genotype_interpretations": {
            "TT": {"level": "longevity", "score": 95, "text": "Doble alelo de longevidad FOXO3. Fuerte asociación con vida larga. Presente en centenarios."},
            "GT": {"level": "moderate", "score": 65, "text": "Un alelo de longevidad. Efecto protector moderado sobre el envejecimiento."},
            "GG": {"level": "standard", "score": 40, "text": "Sin alelos de longevidad FOXO3. El estilo de vida saludable es especialmente importante para ti."}
        },
        "description": "FOXO3 es uno de los genes más replicados en estudios de longevidad humana. Regula autofagia, estrés oxidativo y apoptosis.",
        "source": "GWAS Catalog",
        "pmid": "18765803",
        "clinical_significance": "Alta"
    },
    {
        "rsid": "rs10936599",
        "gene": "TERC",
        "name": "Longitud de Telómeros (TERC)",
        "category": "longevity",
        "subcategory": "Telómeros",
        "risk_allele": "C",
        "genotype_interpretations": {
            "TT": {"level": "long", "score": 90, "text": "Predisposición a telómeros más largos. Asociado con envejecimiento más lento."},
            "CT": {"level": "moderate", "score": 55, "text": "Longitud de telómeros en rango medio."},
            "CC": {"level": "short", "score": 30, "text": "Predisposición a telómeros más cortos. Ejercicio, meditación y buena alimentación pueden mitigarlo."}
        },
        "description": "TERC codifica el componente ARN de la telomerasa. La longitud de los telómeros es un biomarcador de envejecimiento biológico.",
        "source": "GWAS Catalog",
        "pmid": "21304559",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs2736100",
        "gene": "TERT",
        "name": "Telomerasa (TERT)",
        "category": "longevity",
        "subcategory": "Telómeros",
        "risk_allele": "C",
        "genotype_interpretations": {
            "AA": {"level": "short", "score": 30, "text": "Menor actividad de telomerasa. Telómeros más cortos. Prioriza ejercicio aeróbico y reduce estrés."},
            "AC": {"level": "moderate", "score": 60, "text": "Actividad de telomerasa intermedia."},
            "CC": {"level": "long", "score": 85, "text": "Mayor actividad de telomerasa. Mejor mantenimiento de telómeros."}
        },
        "description": "TERT codifica la subunidad catalítica de la telomerasa, enzima que mantiene la longitud de los telómeros.",
        "source": "GWAS Catalog",
        "pmid": "21304559",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs1801260",
        "gene": "CLOCK",
        "name": "Ritmo Circadiano - Cronotipo",
        "category": "longevity",
        "subcategory": "Sueño",
        "risk_allele": "C",
        "genotype_interpretations": {
            "TT": {"level": "morning", "score": 75, "text": "Cronotipo matutino ('alondra'). Tu reloj biológico te hace rendir mejor por las mañanas."},
            "TC": {"level": "intermediate", "score": 65, "text": "Cronotipo intermedio. Flexibilidad en horarios."},
            "CC": {"level": "evening", "score": 75, "text": "Cronotipo vespertino ('búho'). Rindes mejor por las tardes/noches. Cuidado con la falta de sueño."}
        },
        "description": "CLOCK es un gen maestro del ritmo circadiano. Determina tu cronotipo natural (matutino vs vespertino).",
        "source": "GWAS Catalog",
        "pmid": "9716130",
        "clinical_significance": "Baja (rasgo)"
    },
    {
        "rsid": "rs12203592",
        "gene": "IRF4",
        "name": "Envejecimiento de la Piel",
        "category": "longevity",
        "subcategory": "Envejecimiento",
        "risk_allele": "T",
        "genotype_interpretations": {
            "CC": {"level": "protected", "score": 80, "text": "Menor sensibilidad solar y daño por UV. Envejecimiento cutáneo más lento."},
            "CT": {"level": "moderate", "score": 55, "text": "Sensibilidad moderada. Protección solar recomendada."},
            "TT": {"level": "sensitive", "score": 30, "text": "Alta sensibilidad solar. Mayor riesgo de fotoenvejecimiento. SPF 50 diario y antioxidantes tópicos."}
        },
        "description": "IRF4 regula la producción de melanina y la respuesta al daño solar. Variantes afectan pecas, sensibilidad solar y envejecimiento.",
        "source": "GWAS Catalog",
        "pmid": "18488028",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs2228570",
        "gene": "VDR",
        "name": "Receptor de Vitamina D (FokI)",
        "category": "longevity",
        "subcategory": "Envejecimiento",
        "risk_allele": "T",
        "genotype_interpretations": {
            "CC": {"level": "optimal", "score": 85, "text": "Receptor de vitamina D completamente funcional. Buena absorción de calcio y función inmune."},
            "CT": {"level": "moderate", "score": 55, "text": "Receptor VDR con eficiencia moderada. Beneficio de vitamina D 2000 UI/día."},
            "TT": {"level": "reduced", "score": 30, "text": "Receptor VDR menos eficiente. Necesitas más vitamina D para el mismo efecto. Suplementa 3000-4000 UI/día."}
        },
        "description": "VDR es el receptor nuclear de vitamina D, involucrado en metabolismo óseo, inmunidad y envejecimiento celular.",
        "source": "GWAS Catalog",
        "pmid": "20888549",
        "clinical_significance": "Moderada"
    },
    {
        "rsid": "rs4977756",
        "gene": "CDKN2A/B",
        "name": "Envejecimiento Celular (p16INK4a)",
        "category": "longevity",
        "subcategory": "Envejecimiento",
        "risk_allele": "G",
        "genotype_interpretations": {
            "AA": {"level": "optimal", "score": 80, "text": "Regulación normal de senescencia celular. Envejecimiento celular estándar."},
            "AG": {"level": "moderate", "score": 55, "text": "Ligero aumento en senescencia celular."},
            "GG": {"level": "accelerated", "score": 35, "text": "Mayor senescencia celular. Riesgo de envejecimiento acelerado. Antioxidantes y restricción calórica pueden ayudar."}
        },
        "description": "CDKN2A/B regula el ciclo celular y la senescencia. Variantes afectan la tasa de envejecimiento celular y riesgo de cáncer.",
        "source": "GWAS Catalog",
        "pmid": "19198609",
        "clinical_significance": "Moderada"
    },
]


# ==============================================================================
# FUNCIONES DE ANÁLISIS
# ==============================================================================

def parse_raw_file(filepath):
    """Parsea archivo RAW de 24Genetics y devuelve diccionario de genotipos."""
    genotypes = {}
    total_lines = 0
    valid_snps = 0

    with open(filepath, 'r') as f:
        for line in f:
            total_lines += 1
            line = line.strip()
            if line.startswith('#') or line.startswith('RsID') or line.startswith('rsid') or not line:
                continue

            parts = line.split('\t')
            if len(parts) >= 4:
                rsid = parts[0].strip()
                chrom = parts[1].strip()
                pos = parts[2].strip()
                genotype = parts[3].strip()

                if rsid.startswith('rs') and genotype != '--' and genotype != '00':
                    genotypes[rsid] = {
                        "genotype": genotype,
                        "chromosome": chrom,
                        "position": pos
                    }
                    valid_snps += 1

    return genotypes, total_lines, valid_snps


def determine_apoe_type(genotypes):
    """Determina el haplotipo APOE basado en rs429358 y rs7412."""
    rs429358 = genotypes.get("rs429358", {}).get("genotype", "")
    rs7412 = genotypes.get("rs7412", {}).get("genotype", "")

    if not rs429358 or not rs7412:
        return "No determinado", "No se encontraron ambos SNPs necesarios"

    # APOE haplotype determination
    # rs429358 T=ε3/ε2, C=ε4
    # rs7412 C=ε3/ε4, T=ε2

    apoe_map = {
        ("TT", "TT"): ("ε2/ε2", "Protector. Colesterol LDL bajo. Raro riesgo de hiperlipoproteinemia tipo III."),
        ("TT", "CT"): ("ε2/ε3", "Ligeramente protector. Colesterol LDL generalmente bajo."),
        ("TT", "CC"): ("ε3/ε3", "Tipo más común (~60% población). Metabolismo lipídico normal."),
        ("TC", "CC"): ("ε3/ε4", "Portador ε4. Colesterol LDL puede ser elevado. Mayor riesgo de Alzheimer. Dieta mediterránea recomendada."),
        ("TC", "CT"): ("ε2/ε4", "Combinación rara. Efectos variables según dominancia."),
        ("CC", "CC"): ("ε4/ε4", "Homocigoto ε4. Riesgo significativamente elevado de Alzheimer y enfermedad cardiovascular. Dieta, ejercicio y control de lípidos críticos."),
    }

    key = (rs429358, rs7412)
    if key in apoe_map:
        return apoe_map[key]
    return "Variante inusual", f"Combinación {rs429358}/{rs7412} - consultar con genetista"


def analyze_snp(snp_info, user_genotype):
    """Analiza un SNP individual contra la BBDD curada."""
    result = {
        "rsid": snp_info["rsid"],
        "gene": snp_info["gene"],
        "name": snp_info["name"],
        "category": snp_info["category"],
        "subcategory": snp_info["subcategory"],
        "your_genotype": user_genotype,
        "description": snp_info["description"],
        "source": snp_info["source"],
        "pmid": snp_info.get("pmid", ""),
        "clinical_significance": snp_info.get("clinical_significance", ""),
    }

    # Buscar interpretación del genotipo
    interpretations = snp_info.get("genotype_interpretations", {})

    # Complemento de bases (diferentes chips usan cadenas diferentes)
    complement = {'A': 'T', 'T': 'A', 'C': 'G', 'G': 'C', '-': '-'}

    def get_complement(geno):
        return ''.join(complement.get(b, b) for b in geno)

    # Generar todas las variantes posibles del genotipo
    candidates = [user_genotype]
    if len(user_genotype) == 2:
        candidates.append(user_genotype[::-1])  # Invertido (AB -> BA)
        comp = get_complement(user_genotype)
        candidates.append(comp)  # Complementario
        candidates.append(comp[::-1])  # Complementario invertido

    matched = False
    for candidate in candidates:
        if candidate in interpretations:
            interp = interpretations[candidate]
            result["level"] = interp["level"]
            result["score"] = interp["score"]
            result["interpretation"] = interp["text"]
            matched = True
            break

    if not matched:
        result["level"] = "unknown"
        result["score"] = 50
        result["interpretation"] = f"Genotipo {user_genotype} no tiene interpretación predefinida en nuestra base de datos."

    return result


def calculate_module_scores(results_by_module):
    """Calcula puntuaciones resumen por módulo y subcategoría."""
    module_summaries = {}

    for module, results in results_by_module.items():
        if not results:
            continue

        scores = [r["score"] for r in results if r.get("score") is not None]
        avg_score = sum(scores) / len(scores) if scores else 50

        # Agrupar por subcategoría
        subcategories = defaultdict(list)
        for r in results:
            subcategories[r["subcategory"]].append(r)

        subcat_summaries = {}
        for subcat, items in subcategories.items():
            sub_scores = [i["score"] for i in items if i.get("score") is not None]
            subcat_summaries[subcat] = {
                "average_score": round(sum(sub_scores) / len(sub_scores), 1) if sub_scores else 50,
                "count": len(items),
                "items": items
            }

        # Contar niveles
        risk_count = sum(1 for r in results if r.get("level") in ["risk", "high_risk", "poor"])
        optimal_count = sum(1 for r in results if r.get("level") in ["optimal", "longevity", "normal", "long", "protected", "power", "high", "stable"])

        module_summaries[module] = {
            "average_score": round(avg_score, 1),
            "total_analyzed": len(results),
            "risk_variants": risk_count,
            "optimal_variants": optimal_count,
            "subcategories": subcat_summaries
        }

    return module_summaries


def generate_highlights(results_by_module):
    """Genera los hallazgos más destacados para el dashboard."""
    highlights = []

    for module, results in results_by_module.items():
        for r in results:
            score = r.get("score")
            if score is None:
                continue
            if score <= 25:
                highlights.append({
                    "type": "warning",
                    "module": module,
                    "gene": r["gene"],
                    "name": r["name"],
                    "text": r.get("interpretation", ""),
                    "score": score
                })
            elif score >= 85:
                highlights.append({
                    "type": "positive",
                    "module": module,
                    "gene": r["gene"],
                    "name": r["name"],
                    "text": r.get("interpretation", ""),
                    "score": score
                })

    # Ordenar: warnings primero, luego positivos
    highlights.sort(key=lambda x: (0 if x["type"] == "warning" else 1, x["score"]))

    return highlights[:20]  # Top 20


def run_analysis():
    """Ejecuta el análisis completo."""
    print("=" * 60)
    print("  ADNestor - Motor de Análisis Genético v1.0")
    print("=" * 60)

    # 1. Parsear archivo RAW
    raw_path = os.path.abspath(RAW_FILE)
    print(f"\n📂 Leyendo archivo RAW: {raw_path}")

    if not os.path.exists(raw_path):
        print(f"❌ Error: Archivo no encontrado: {raw_path}")
        sys.exit(1)

    genotypes, total_lines, valid_snps = parse_raw_file(raw_path)
    print(f"✅ Archivo parseado: {total_lines:,} líneas, {valid_snps:,} SNPs válidos")

    # 2. Analizar cada SNP de la BBDD curada
    print(f"\n🔬 Analizando {len(SNP_DATABASE)} SNPs contra bases de datos curadas...")

    results_by_module = defaultdict(list)
    found_count = 0
    not_found_count = 0

    for snp_info in SNP_DATABASE:
        rsid = snp_info["rsid"]
        if rsid in genotypes:
            user_genotype = genotypes[rsid]["genotype"]
            result = analyze_snp(snp_info, user_genotype)
            result["chromosome"] = genotypes[rsid]["chromosome"]
            result["position"] = genotypes[rsid]["position"]
            results_by_module[snp_info["category"]].append(result)
            found_count += 1
        else:
            not_found_count += 1
            result = analyze_snp(snp_info, "N/A")
            result["level"] = "not_found"
            result["score"] = None
            result["interpretation"] = "Este marcador no está presente en tu archivo RAW."
            results_by_module[snp_info["category"]].append(result)

    print(f"✅ SNPs encontrados en tu ADN: {found_count}/{len(SNP_DATABASE)}")
    print(f"⚠️  SNPs no presentes en tu chip: {not_found_count}")

    # 3. Análisis especial: APOE
    apoe_type, apoe_desc = determine_apoe_type(genotypes)
    print(f"\n🧬 Haplotipo APOE: {apoe_type}")

    # 4. Calcular resúmenes
    module_summaries = calculate_module_scores(results_by_module)
    highlights = generate_highlights(results_by_module)

    # 5. Imprimir resumen
    print("\n" + "=" * 60)
    print("  RESUMEN POR MÓDULO")
    print("=" * 60)

    module_names = {
        "nutrition": "🥗 Nutrición",
        "sport": "🏋️ Deporte",
        "health": "🏥 Salud",
        "pharma": "💊 Farmacogenética",
        "personality": "🧠 Personalidad",
        "longevity": "⏳ Longevidad"
    }

    for mod_key, mod_name in module_names.items():
        if mod_key in module_summaries:
            s = module_summaries[mod_key]
            print(f"\n{mod_name}:")
            print(f"  Puntuación media: {s['average_score']}/100")
            print(f"  Variantes analizadas: {s['total_analyzed']}")
            print(f"  Variantes de riesgo: {s['risk_variants']}")
            print(f"  Variantes óptimas: {s['optimal_variants']}")

    # 6. Generar JSON de resultados
    output = {
        "metadata": {
            "app_name": "ADNestor",
            "version": "1.0",
            "date_analyzed": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            "source": "24Genetics",
            "raw_file": os.path.basename(raw_path),
            "genome_build": "GRCh37 (hg19)",
            "total_lines_in_raw": total_lines,
            "total_valid_snps": valid_snps,
            "snps_in_database": len(SNP_DATABASE),
            "snps_found": found_count,
            "snps_not_found": not_found_count,
            "owner": "Nestor Guerra",
            "test_date": "2019-08-31"
        },
        "apoe": {
            "type": apoe_type,
            "description": apoe_desc,
            "rs429358": genotypes.get("rs429358", {}).get("genotype", "N/A"),
            "rs7412": genotypes.get("rs7412", {}).get("genotype", "N/A")
        },
        "module_summaries": module_summaries,
        "highlights": highlights,
        "results": {k: v for k, v in results_by_module.items()}
    }

    # Guardar JSON
    output_path = os.path.abspath(OUTPUT_JSON)
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(output, f, ensure_ascii=False, indent=2)
    print(f"\n💾 Resultados guardados en: {output_path}")

    # Guardar como JS para la app
    js_path = os.path.abspath(OUTPUT_JS)
    os.makedirs(os.path.dirname(js_path), exist_ok=True)
    with open(js_path, 'w', encoding='utf-8') as f:
        f.write("// ADNestor - Datos genéticos generados automáticamente\n")
        f.write(f"// Fecha: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n")
        f.write(f"// Fuente: 24Genetics RAW\n")
        f.write(f"// SNPs analizados: {found_count}/{len(SNP_DATABASE)}\n\n")
        f.write("const GENETIC_DATA = ")
        json.dump(output, f, ensure_ascii=False, indent=2)
        f.write(";\n")
    print(f"💾 Datos JS guardados en: {js_path}")

    print("\n✅ ¡Análisis completo!")
    return output


if __name__ == "__main__":
    run_analysis()

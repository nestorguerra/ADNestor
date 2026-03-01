// ============================================================
// ADNestor v2 - Light Theme Premium App
// Friendly genetic analysis with humor & recommendations
// ============================================================

const APP = {
  currentPage: 'home',
  currentTab: 'home',

  moduleConfig: {
    nutrition:    { icon: '🥗', emoji: '🍽️', name: 'Nutrición y Alimentación', short: 'Nutrición',    color: '#10b981', bg: '#ecfdf5' },
    sport:        { icon: '🏋️', emoji: '💪', name: 'Deporte y Rendimiento',     short: 'Deporte',     color: '#f59e0b', bg: '#fffbeb' },
    health:       { icon: '❤️', emoji: '🏥', name: 'Salud y Bienestar',         short: 'Salud',       color: '#ef4444', bg: '#fef2f2' },
    pharma:       { icon: '💊', emoji: '💉', name: 'Farmacogenética',           short: 'Fármacos',    color: '#8b5cf6', bg: '#f5f3ff' },
    personality:  { icon: '🧠', emoji: '🎭', name: 'Personalidad y Rasgos',     short: 'Personalidad', color: '#ec4899', bg: '#fdf2f8' },
    longevity:    { icon: '⏳', emoji: '🧓', name: 'Longevidad',                short: 'Longevidad',  color: '#0d9488', bg: '#f0fdfa' },
  },

  // Photographic images per trait — EVERY key has a UNIQUE Unsplash photo
  traitImages: {
    // --- NUTRICIÓN (16 traits) ---
    'Tolerancia a la Lactosa':                  'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=520&h=260&fit=crop&auto=format&q=80',
    'Celíaca':                                  'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=520&h=260&fit=crop&auto=format&q=80',
    'MTHFR C677T':                              'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=520&h=260&fit=crop&auto=format&q=80',
    'MTHFR A1298C':                             'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=520&h=260&fit=crop&auto=format&q=80',
    'Vitamina D':                               'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=520&h=260&fit=crop&auto=format&q=80',
    'Vitamina B12':                             'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=520&h=260&fit=crop&auto=format&q=80',
    'Hemocromatosis':                           'https://images.unsplash.com/photo-1558030006-450675393462?w=520&h=260&fit=crop&auto=format&q=80',
    'Metabolismo del Hierro':                   'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=520&h=260&fit=crop&auto=format&q=80',
    'Cafeína':                                  'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=520&h=260&fit=crop&auto=format&q=80',
    'Alcohol':                                  'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=520&h=260&fit=crop&auto=format&q=80',
    'Omega':                                    'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a5?w=520&h=260&fit=crop&auto=format&q=80',
    'Obesidad':                                 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=520&h=260&fit=crop&auto=format&q=80',
    'Metabolismo de la Glucosa':                'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=520&h=260&fit=crop&auto=format&q=80',
    'Triglicéridos':                            'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=520&h=260&fit=crop&auto=format&q=80',
    'Glucosa Nocturna':                         'https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?w=520&h=260&fit=crop&auto=format&q=80',
    'APOE':                                     'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=520&h=260&fit=crop&auto=format&q=80',
    // --- DEPORTE (11 traits) ---
    'Fibra Muscular':                           'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=520&h=260&fit=crop&auto=format&q=80',
    'Aeróbica':                                 'https://images.unsplash.com/photo-1461896836934-bd45ba0cc4cf?w=520&h=260&fit=crop&auto=format&q=80',
    'Broncodilatación':                         'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=520&h=260&fit=crop&auto=format&q=80',
    'COMT':                                     'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=520&h=260&fit=crop&auto=format&q=80',
    'Recuperación':                             'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=520&h=260&fit=crop&auto=format&q=80',
    'Oxidativo':                                'https://images.unsplash.com/photo-1425934398893-310a009a77f9?w=520&h=260&fit=crop&auto=format&q=80',
    'Inflamación Sistémica':                    'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=520&h=260&fit=crop&auto=format&q=80',
    'Desintoxicación':                          'https://images.unsplash.com/photo-1548438294-1ad5d5f4f063?w=520&h=260&fit=crop&auto=format&q=80',
    'Tendones':                                 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=520&h=260&fit=crop&auto=format&q=80',
    'Lesiones Articulares':                     'https://images.unsplash.com/photo-1571019613531-fbeaeb5b5a18?w=520&h=260&fit=crop&auto=format&q=80',
    // --- SALUD (14 traits) ---
    'Factor V Leiden':                          'https://images.unsplash.com/photo-1615631648086-325025c9e51e?w=520&h=260&fit=crop&auto=format&q=80',
    'Protrombina':                              'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=520&h=260&fit=crop&auto=format&q=80',
    'Hipertensión':                             'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=520&h=260&fit=crop&auto=format&q=80',
    'Frecuencia Cardíaca':                      'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=520&h=260&fit=crop&auto=format&q=80',
    'Óxido Nítrico':                            'https://images.unsplash.com/photo-1505576399279-0a06e4267462?w=520&h=260&fit=crop&auto=format&q=80',
    'Diabetes Tipo 2':                          'https://images.unsplash.com/photo-1593491205049-7f032d28cf5c?w=520&h=260&fit=crop&auto=format&q=80',
    'Beta Pancreáticas':                        'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=520&h=260&fit=crop&auto=format&q=80',
    'Supresión Tumoral':                        'https://images.unsplash.com/photo-1530210124550-912dc1381cb8?w=520&h=260&fit=crop&auto=format&q=80',
    'Dopamin':                                  'https://images.unsplash.com/photo-1507413245164-6160d8298b44?w=520&h=260&fit=crop&auto=format&q=80',
    'Color de Ojos':                            'https://images.unsplash.com/photo-1494869042583-f6c911f04b4c?w=520&h=260&fit=crop&auto=format&q=80',
    'Pigmentación':                             'https://images.unsplash.com/photo-1505944270255-72b8c68c6a70?w=520&h=260&fit=crop&auto=format&q=80',
    'Pelo Rojo':                                'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=520&h=260&fit=crop&auto=format&q=80',
    // --- FARMACOGENÉTICA (10 traits) ---
    'CYP2C19*2':                                'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=520&h=260&fit=crop&auto=format&q=80',
    'CYP2C19*17':                               'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=520&h=260&fit=crop&auto=format&q=80',
    'CYP2C9*2':                                 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=520&h=260&fit=crop&auto=format&q=80',
    'CYP2C9*3':                                 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=520&h=260&fit=crop&auto=format&q=80',
    'CYP2D6*4':                                 'https://images.unsplash.com/photo-1582719471384-894fbb16564e?w=520&h=260&fit=crop&auto=format&q=80',
    'CYP2D6*10':                                'https://images.unsplash.com/photo-1576671081837-49000212a370?w=520&h=260&fit=crop&auto=format&q=80',
    'Sensibilidad a Warfarina':                 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=520&h=260&fit=crop&auto=format&q=80',
    'UGT1A1':                                   'https://images.unsplash.com/photo-1578496479763-c21c718af028?w=520&h=260&fit=crop&auto=format&q=80',
    'CYP2B6':                                   'https://images.unsplash.com/photo-1563213126-a4273aed2016?w=520&h=260&fit=crop&auto=format&q=80',
    'TPMT':                                     'https://images.unsplash.com/photo-1550572017-edd951b55104?w=520&h=260&fit=crop&auto=format&q=80',
    'glicoproteína':                            'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=520&h=260&fit=crop&auto=format&q=80',
    // --- PERSONALIDAD (6 traits) ---
    'Empatía':                                  'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=520&h=260&fit=crop&auto=format&q=80',
    'Neuroplasticidad':                         'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=520&h=260&fit=crop&auto=format&q=80',
    'Serotonina':                               'https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?w=520&h=260&fit=crop&auto=format&q=80',
    'Receptor de Serotonina':                   'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=520&h=260&fit=crop&auto=format&q=80',
    'Ánimo':                                    'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=520&h=260&fit=crop&auto=format&q=80',
    'Novedad':                                  'https://images.unsplash.com/photo-1533000759938-aa0ba70beceb?w=520&h=260&fit=crop&auto=format&q=80',
    // --- LONGEVIDAD (7 traits) ---
    'FOXO3':                                    'https://images.unsplash.com/photo-1447005497901-b3e9ee359928?w=520&h=260&fit=crop&auto=format&q=80',
    'Envejecimiento de la Piel':                'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=520&h=260&fit=crop&auto=format&q=80',
    'FokI':                                     'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=520&h=260&fit=crop&auto=format&q=80',
    'p16INK4a':                                 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=520&h=260&fit=crop&auto=format&q=80',
    'Telómeros':                                'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=520&h=260&fit=crop&auto=format&q=80',
    'Telomerasa':                               'https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?w=520&h=260&fit=crop&auto=format&q=80',
    'Circadiano':                               'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=520&h=260&fit=crop&auto=format&q=80',
  },

  // Module-level fallback images (unique per module)
  moduleImages: {
    nutrition:    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=520&h=260&fit=crop&auto=format&q=80',
    sport:        'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=520&h=260&fit=crop&auto=format&q=80',
    health:       'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=520&h=260&fit=crop&auto=format&q=80',
    pharma:       'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=520&h=260&fit=crop&auto=format&q=80',
    personality:  'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=520&h=260&fit=crop&auto=format&q=80',
    longevity:    'https://images.unsplash.com/photo-1447005497901-b3e9ee359928?w=520&h=260&fit=crop&auto=format&q=80',
  },

  getTraitImage(result) {
    const name = result.name || '';
    const gene = result.gene || '';
    const search = name + ' ' + gene;
    // 1) Try longest key match first (more specific = better)
    const keys = Object.keys(this.traitImages).sort((a, b) => b.length - a.length);
    for (const key of keys) {
      if (search.includes(key)) return this.traitImages[key];
    }
    // 2) Fallback to module image (always returns something)
    return this.moduleImages[result.category] || 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=520&h=260&fit=crop&auto=format&q=80';
  },

  // Friendly texts by SNP name patterns - humor + plain language
  friendlyTexts: {
    'Lactosa': {
      emoji: '🥛',
      resultMap: {
        optimal: { text: 'Tolerante a la lactosa', friendly: 'Puedes tomarte ese café con leche sin dramas. Tu cuerpo sigue produciendo lactasa como cuando eras bebé. ¡Bravo!' },
        moderate: { text: 'Tolerancia parcial', friendly: 'Medio tolerante. Un yogur sí, un litro de leche... mejor no tentar a la suerte.' },
        risk: { text: 'Intolerante a la lactosa', friendly: 'Tu cuerpo dice "gracias, pero no" a la lactosa. Las alternativas vegetales son tus amigas. El queso curado suele ir bien porque tiene menos lactosa.' },
      }
    },
    'Celíaca': {
      emoji: '🌾',
      resultMap: {
        optimal: { text: 'Bajo riesgo celíaco', friendly: 'Tu genética no porta el haplotipo HLA-DQ2.5, que está presente en el 95% de los celíacos. Esto reduce significativamente tu riesgo. Eso sí, "sin gluten" no significa automáticamente más sano — es una moda sin base científica para quienes no son celíacos.' },
        risk: { text: 'Riesgo aumentado de celiaquía', friendly: 'Portas el haplotipo HLA-DQ2.5, presente en la mayoría de celíacos. ¡Ojo! Esto es necesario pero NO suficiente para tener celiaquía — solo el 3% de portadores la desarrollan. Si tienes hinchazón, diarrea o fatiga recurrente, habla con tu médico para un estudio serológico.' },
      }
    },
    'Gluten': {
      emoji: '🌾',
      resultMap: {
        optimal: { text: 'Bajo riesgo celíaco', friendly: 'Tu genética no muestra predisposición a celiaquía. Pero recuerda, sin gluten no es automáticamente más sano.' },
        risk: { text: 'Riesgo aumentado de celiaquía', friendly: 'Tienes variantes genéticas asociadas a celiaquía. No significa que la tengas, pero vale la pena hablarlo con tu médico si tienes síntomas digestivos.' },
      }
    },
    'Cafeína': {
      emoji: '☕',
      resultMap: {
        optimal: { text: 'Metabolismo rápido', friendly: '¡Puedes tomarte ese espresso doble! Tu hígado metaboliza la cafeína rápidamente. No te quita el sueño fácilmente.' },
        moderate: { text: 'Metabolismo normal', friendly: 'Metabolizas la cafeína a ritmo normal. Un par de cafés al día van bien, pero no te pases por la tarde.' },
        risk: { text: 'Metabolismo lento', friendly: 'Eres de los que se toman un café a las 16h y a las 2am siguen contando ovejitas. Mejor limitar a 1-2 tazas por la mañana.' },
      }
    },
    'Alcohol': {
      emoji: '🍷',
      resultMap: {
        optimal: { text: 'Metabolismo eficiente', friendly: 'Tu cuerpo gestiona el alcohol de forma estándar. Esto NO es carta blanca para excederte.' },
        moderate: { text: 'Metabolismo variable', friendly: 'Tu genética muestra un metabolismo mixto del alcohol. Moderación es la clave.' },
        risk: { text: 'Sensibilidad al alcohol', friendly: 'Tu cuerpo tarda más en procesar el alcohol. Puede que notes más los efectos con menos cantidad. Ojo con las cenas de empresa.' },
      }
    },
    'Vitamina D': {
      emoji: '☀️',
      resultMap: {
        optimal: { text: 'Niveles normales', friendly: 'Tu genética favorece buenos niveles de vitamina D. Aun así, un poco de sol no viene mal.' },
        risk: { text: 'Tendencia a deficiencia', friendly: 'Tu genética te predispone a niveles bajos de vitamina D. Sal a pasear al sol 15 min al día y habla con tu médico sobre suplementación.' },
      }
    },
    'Omega': {
      emoji: '🐟',
      resultMap: {
        optimal: { text: 'Buen metabolismo', friendly: 'Tu cuerpo convierte bien los omega-3. Salmón, nueces y aguacate son tus aliados.' },
        risk: { text: 'Conversión reducida', friendly: 'Tu cuerpo no convierte tan bien los omega-3 vegetales. Mejor apostar por fuentes directas como pescado azul o suplementos de EPA/DHA.' },
      }
    },
    'Colesterol': {
      emoji: '🫀',
      resultMap: {
        optimal: { text: 'Regulación normal', friendly: 'Tu genética no aumenta significativamente tu colesterol. La dieta y ejercicio siguen siendo la clave.' },
        risk: { text: 'Tendencia a colesterol alto', friendly: 'Tu genética favorece niveles altos de colesterol. Dieta mediterránea, ejercicio regular y revisiones periódicas. Tu médico es tu amigo aquí.' },
      }
    },
    'APOE': {
      emoji: '🧬',
    },
    'Resistencia': {
      emoji: '🏃',
      resultMap: {
        optimal: { text: 'Alta capacidad aeróbica', friendly: '¡Naciste para correr! Tu genética favorece la resistencia cardiovascular. Maratones, ciclismo o natación son lo tuyo.' },
        moderate: { text: 'Capacidad mixta', friendly: 'Ni velocista puro ni maratoniano nato. Eres versátil, puedes rendir bien en deportes mixtos.' },
        risk: { text: 'Menor capacidad aeróbica', friendly: 'La resistencia pura no es tu fuerte genético, pero el entrenamiento puede mejorar mucho esto. No te rindas.' },
      }
    },
    'Fuerza': {
      emoji: '💪',
      resultMap: {
        optimal: { text: 'Predisposición a fuerza', friendly: 'Tu genética favorece la potencia muscular. Halterofilia, CrossFit o sprints pueden ser tu fuerte.' },
        moderate: { text: 'Potencia mixta', friendly: 'Equilibrio entre fuerza y resistencia. Los deportes de equipo como fútbol o básquet te van bien.' },
      }
    },
    'Lesiones': {
      emoji: '🦴',
      resultMap: {
        optimal: { text: 'Tejidos resistentes', friendly: 'Tus tendones y ligamentos tienen buena base genética. Pero calienta siempre, que la genética no es armadura.' },
        risk: { text: 'Mayor riesgo de lesiones', friendly: 'Tu genética sugiere más cuidado con tendones y articulaciones. Calentamiento largo, estiramientos y trabajo preventivo son fundamentales.' },
      }
    },
    'Recuperación': {
      emoji: '😴',
      resultMap: {
        optimal: { text: 'Recuperación rápida', friendly: 'Te recuperas rápido del ejercicio. Tu cuerpo gestiona bien el daño muscular y la inflamación post-entrenamiento.' },
        risk: { text: 'Recuperación lenta', friendly: 'Tu cuerpo necesita más tiempo entre sesiones intensas. Dale importancia al descanso, el sueño y la nutrición post-entreno.' },
      }
    },
    'Alzheimer': {
      emoji: '🧠',
      resultMap: {
        risk: { text: 'Mayor riesgo asociado a APOE', friendly: 'El alelo APOE-ε4 está asociado a mayor riesgo de Alzheimer. Esto NO es un diagnóstico. Dieta mediterránea, ejercicio y actividad mental son protectores demostrados.' },
      }
    },
    'Diabetes': {
      emoji: '🩸',
      resultMap: {
        optimal: { text: 'Bajo riesgo', friendly: 'Tu genética no muestra un riesgo elevado de diabetes tipo 2. Mantén hábitos saludables y estarás bien.' },
        risk: { text: 'Riesgo aumentado', friendly: 'Algunas variantes sugieren más predisposición a diabetes tipo 2. Ejercicio regular y control de peso son la mejor prevención.' },
      }
    },
    'CYP2C19': {
      emoji: '💊',
      resultMap: {
        optimal: { text: 'Metabolizador normal', friendly: 'Procesas fármacos como clopidogrel, omeprazol y antidepresivos ISRS a ritmo estándar. Dosis habituales suelen funcionar.' },
        moderate: { text: 'Metabolizador intermedio', friendly: 'Metabolizas algunos fármacos más lento de lo normal. Tu médico podría considerar ajustar dosis de ciertos medicamentos.' },
        risk: { text: 'Metabolizador pobre/ultrarrápido', friendly: 'Tu cuerpo procesa ciertos fármacos de forma atípica. Esto es MUY útil para tu médico. Comparte este resultado.' },
      }
    },
    'CYP2D6': {
      emoji: '🧪',
      resultMap: {
        optimal: { text: 'Metabolizador normal', friendly: 'Procesas la codeína, tramadol y muchos antidepresivos a velocidad estándar. Todo OK con las dosis habituales.' },
        moderate: { text: 'Metabolizador intermedio', friendly: 'Algunos analgésicos y antidepresivos pueden necesitar ajuste. Lleva esta info a tu próxima consulta médica.' },
        risk: { text: 'Metabolizador atípico', friendly: '¡Dato importante para tu médico! Tu cuerpo procesa ciertos medicamentos de forma diferente. Puede necesitar dosis ajustadas.' },
      }
    },
    'Warfarina': {
      emoji: '💉',
      resultMap: {
        optimal: { text: 'Sensibilidad normal', friendly: 'Tu genética sugiere respuesta estándar a warfarina. Dosis habituales deberían funcionar.' },
        risk: { text: 'Alta sensibilidad', friendly: 'Podrías necesitar dosis menores de warfarina u otros anticoagulantes. Información valiosa si algún día los necesitas.' },
      }
    },
    'Sueño': {
      emoji: '😴',
      resultMap: {
        optimal: { text: 'Buen ritmo circadiano', friendly: 'Tu genética favorece un sueño reparador. Sigue manteniendo buenos hábitos de sueño.' },
        morning: { text: 'Cronotipo matutino', friendly: '¡Eres de los que madruga! Tu reloj biológico dice que las mañanas son tu momento. Aprovecha esas primeras horas para lo importante.' },
        evening: { text: 'Cronotipo vespertino', friendly: 'Eres búho, no alondra. Tu cerebro rinde mejor por las tardes-noches. No te sientas culpable por no ser "early bird".' },
      }
    },
    'Empatía': {
      emoji: '🤝',
      resultMap: {
        optimal: { text: 'Alta sensibilidad social', friendly: 'Tu genética te predispone a ser más empático. Sientes más lo que sienten los demás. Es un superpoder (que a veces agota).' },
      }
    },
    'Estrés': {
      emoji: '😰',
      resultMap: {
        optimal: { text: 'Buena gestión del estrés', friendly: 'Tu genética ayuda a gestionar el cortisol de forma eficiente. Pero eso no significa que seas inmune al estrés, ¡cuídate!' },
        risk: { text: 'Mayor sensibilidad al estrés', friendly: 'Tu genética te hace más reactivo al estrés. Meditación, ejercicio y técnicas de respiración son especialmente útiles para ti.' },
      }
    },
    'Telómeros': {
      emoji: '🧬',
      resultMap: {
        optimal: { text: 'Buena longitud telomérica', friendly: 'Tus "tapones" cromosómicos están bien. Los telómeros largos se asocian a envejecimiento más lento. ¡Sigue cuidándote!' },
        risk: { text: 'Telómeros más cortos', friendly: 'Tu genética sugiere telómeros algo más cortos. El ejercicio, la dieta y reducir el estrés pueden ayudar a protegerlos.' },
      }
    },
    'Inflamación': {
      emoji: '🔥',
      resultMap: {
        optimal: { text: 'Respuesta inflamatoria normal', friendly: 'Tu sistema inmunitario tiene un buen equilibrio entre activar y desactivar la inflamación. La proteína IL-6 funciona a niveles normales, lo que protege tus articulaciones, vasos sanguíneos y cerebro. Omega-3, cúrcuma y frutas de colores intensos ayudan a mantener este estado.' },
        risk: { text: 'Tendencia proinflamatoria', friendly: 'Tu genética favorece niveles más altos de IL-6, una molécula que activa la inflamación. Esto puede contribuir a dolores articulares, recuperación más lenta y mayor riesgo cardiovascular a largo plazo. La dieta mediterránea, omega-3 (salmón, nueces), y el ejercicio moderado son antiinflamatorios naturales potentísimos.' },
      }
    },
    // -------- NUEVOS TRAITS COMPLETOS --------
    'MTHFR': {
      emoji: '🥬',
      resultMap: {
        optimal: { text: 'Metabolismo del folato eficiente', friendly: 'Tu enzima MTHFR funciona al 100%. Convierte el ácido fólico de los alimentos en su forma activa (metilfolato) sin problemas. Esto es clave para la metilación del ADN, la producción de neurotransmisores y mantener la homocisteína a raya. Tus verduras de hoja verde hacen su trabajo.' },
        moderate: { text: 'Actividad MTHFR reducida ~65%', friendly: 'Tu enzima MTHFR funciona al 65% de su capacidad. No es grave, pero conviene asegurar buena ingesta de folato (espinacas, garbanzos, espárragos). Si planeas un embarazo, habla con tu médico sobre metilfolato en vez de ácido fólico sintético.' },
        risk: { text: 'Actividad MTHFR reducida ~30%', friendly: 'Tu enzima MTHFR funciona solo al 30%. Esto puede elevar la homocisteína (marcador cardiovascular) y dificultar la metilación. Necesitas más folato biodisponible: verduras de hoja verde, legumbres, y posiblemente suplemento de metilfolato (5-MTHF). Es importante para la salud cardiovascular y neurológica.' },
      }
    },
    'Folato': {
      emoji: '🥬',
      resultMap: {
        optimal: { text: 'Metabolismo del folato normal', friendly: 'Tu cuerpo procesa bien el ácido fólico y lo convierte en su forma activa eficientemente.' },
        risk: { text: 'Conversión de folato reducida', friendly: 'Tu cuerpo tiene más dificultad para activar el ácido fólico. Las fuentes naturales (verduras verdes, legumbres) son mejor opción que los suplementos sintéticos.' },
      }
    },
    'Hemocromatosis': {
      emoji: '🩸',
      resultMap: {
        optimal: { text: 'Sin riesgo de hemocromatosis', friendly: 'No portas la mutación C282Y del gen HFE. La hemocromatosis hereditaria (acumulación excesiva de hierro) no es un riesgo para ti. Tu cuerpo regula bien la absorción de hierro intestinal.' },
        moderate: { text: 'Portador de hemocromatosis', friendly: 'Eres portador heterocigoto de C282Y. Esto rara vez causa problemas por sí solo, pero vale la pena medir la ferritina en analíticas periódicas. Si tu pareja también es portadora, vuestros hijos podrían heredar dos copias.' },
        risk: { text: 'Riesgo de hemocromatosis hereditaria', friendly: 'Portas variantes del gen HFE asociadas a sobrecarga de hierro. No significa que la tengas, pero es importante medir ferritina y saturación de transferrina regularmente. Si los niveles son altos, la solución es tan sencilla como donar sangre periódicamente.' },
      }
    },
    'Hierro': {
      emoji: '🥩',
      resultMap: {
        optimal: { text: 'Metabolismo del hierro normal', friendly: 'Tu gen HFE funciona correctamente y regula bien la absorción de hierro. No tienes predisposición genética a acumular hierro en exceso ni a tener deficiencia.' },
        moderate: { text: 'Portador H63D', friendly: 'Portas la variante H63D del gen HFE. Por sí sola raramente causa problemas, pero combinada con C282Y podría afectar al metabolismo del hierro. Un control periódico de ferritina en tus analíticas es buena idea.' },
        risk: { text: 'Metabolismo del hierro alterado', friendly: 'Tu genética sugiere una regulación atípica del hierro. Conviene monitorizar la ferritina y la saturación de transferrina en tus analíticas anuales.' },
      }
    },
    'B12': {
      emoji: '🐟',
      resultMap: {
        optimal: { text: 'Buena absorción de B12', friendly: 'Tu genética favorece una absorción eficiente de vitamina B12. Esta vitamina es esencial para el sistema nervioso, la formación de glóbulos rojos y la energía. Fuentes: carne, pescado, huevos, lácteos.' },
        risk: { text: 'Absorción de B12 reducida', friendly: 'Tu genética sugiere menor eficiencia absorbiendo vitamina B12. Si sigues una dieta vegetariana/vegana, la suplementación es casi obligatoria. Incluso con dieta omnívora, vale la pena medir los niveles en analíticas. La B12 baja causa fatiga, niebla mental y hormigueos.' },
      }
    },
    'Obesidad': {
      emoji: '⚖️',
      resultMap: {
        optimal: { text: 'Bajo riesgo genético de obesidad', friendly: 'Tu variante del gen FTO no aumenta significativamente tu riesgo de obesidad. ¡Pero no te confíes! El gen FTO explica solo el 1% de la variación en el peso. La dieta y el ejercicio siguen siendo los protagonistas.' },
        moderate: { text: 'Riesgo moderado', friendly: 'Portas una copia de la variante de riesgo del gen FTO. Estadísticamente, esto se asocia a 1.5 kg más de media. No es una sentencia — el ejercicio regular contrarresta completamente este efecto según múltiples estudios.' },
        risk: { text: 'Mayor predisposición genética', friendly: 'Tu variante del gen FTO se asocia a mayor apetito y preferencia por alimentos calóricos. Las personas con esta variante pesan de media 3 kg más, pero esto es una MEDIA, no un destino. El ejercicio regular (30 min/día) elimina por completo el efecto de FTO según estudios con 200.000 personas.' },
      }
    },
    'FTO': {
      emoji: '⚖️',
      resultMap: {
        optimal: { text: 'Sin predisposición genética a obesidad', friendly: 'El gen FTO no te da una predisposición extra al sobrepeso.' },
        risk: { text: 'Variante FTO de riesgo', friendly: 'Tu FTO te predispone a un apetito algo mayor, pero 30 minutos de ejercicio diario eliminan completamente este efecto genético.' },
      }
    },
    'Triglicéridos': {
      emoji: '🫒',
      resultMap: {
        optimal: { text: 'Buen metabolismo lipídico', friendly: 'Tu genética favorece niveles saludables de triglicéridos. Los triglicéridos son la forma en que tu cuerpo almacena energía de las grasas. Niveles normales protegen tu corazón y páncreas.' },
        risk: { text: 'Tendencia a triglicéridos altos', friendly: 'Tu genética predispone a niveles más altos de triglicéridos. Esto aumenta el riesgo cardiovascular. Reduce azúcares refinados y alcohol, aumenta omega-3 (pescado azul 2-3 veces/semana), y haz ejercicio aeróbico. Los triglicéridos responden muy bien a cambios de estilo de vida.' },
      }
    },
    'Glucosa Nocturna': {
      emoji: '🌙',
      resultMap: {
        optimal: { text: 'Regulación nocturna normal', friendly: 'Tu gen MTNR1B funciona bien con la melatonina para regular la glucosa durante la noche. Tu páncreas coordina bien la insulina con tu reloj biológico.' },
        risk: { text: 'Sensibilidad a glucosa nocturna', friendly: 'Tu variante de MTNR1B afecta la relación entre melatonina e insulina. Cenar tarde (cerca de la hora de dormir) puede elevar más tu glucosa que a otras personas. Intenta cenar al menos 2-3 horas antes de acostarte y evita carbohidratos simples por la noche.' },
      }
    },
    // --- DEPORTE EXPANDIDO ---
    'Fibra Muscular': {
      emoji: '💪',
      resultMap: {
        optimal: { text: 'Fibras rápidas presentes (RR)', friendly: 'Tu gen ACTN3 produce la proteína α-actinina-3 en tus fibras musculares rápidas. Esto es la "variante del velocista" — casi todos los atletas olímpicos de sprint y potencia la tienen. Tienes ventaja genética para deportes explosivos: sprints, saltos, halterofilia.' },
        moderate: { text: 'Fibras mixtas (RX)', friendly: 'Tienes una copia funcional de ACTN3 — un equilibrio entre fibras rápidas y lentas. Eres genéticamente versátil: puedes rendir bien tanto en deportes de potencia como de resistencia. Fútbol, baloncesto, CrossFit o triatlón son deportes que aprovechan este perfil.' },
        risk: { text: 'Perfil de resistencia (XX)', friendly: 'Tu variante ACTN3 XX no produce α-actinina-3 en fibras rápidas. Lejos de ser malo, esto te da ventaja en deportes de resistencia: maratón, ciclismo de larga distancia, natación de fondo. Tus músculos son más eficientes en esfuerzos prolongados.' },
      }
    },
    'Aeróbica': {
      emoji: '🏃',
      resultMap: {
        optimal: { text: 'Alta capacidad aeróbica', friendly: 'Tu gen PPARGC1A (PGC-1α) favorece la biogénesis mitocondrial — tu cuerpo crea más "centrales energéticas" en los músculos. Esto se traduce en mayor VO2max potencial y mejor rendimiento en deportes de resistencia. ¡Tus mitocondrias son unas campeonas!' },
        moderate: { text: 'Capacidad aeróbica normal', friendly: 'Tu capacidad aeróbica genética es estándar. Con entrenamiento consistente puedes mejorarla significativamente — la genética explica solo el 50% del VO2max, el otro 50% es entrenamiento.' },
        risk: { text: 'Menor predisposición aeróbica', friendly: 'Tu variante de PGC-1α es menos eficiente para la biogénesis mitocondrial. Esto no significa que no puedas ser buen corredor — pero quizás necesites más volumen de entrenamiento para alcanzar el mismo nivel. El entrenamiento de intervalos (HIIT) es especialmente efectivo para tu perfil.' },
      }
    },
    'Broncodilatación': {
      emoji: '🫁',
      resultMap: {
        optimal: { text: 'Buena respuesta broncodilatadora', friendly: 'Tu receptor beta-2 adrenérgico funciona de forma óptima. Tus bronquios se dilatan bien durante el ejercicio, permitiendo mayor flujo de aire. Buena noticia para deportes cardiovasculares intensos.' },
        risk: { text: 'Respuesta broncodilatadora reducida', friendly: 'Tu variante del receptor ADRB2 puede hacer que respondas menos a los broncodilatadores y que tus vías aéreas se adapten peor al ejercicio intenso. Si notas dificultad respiratoria durante el deporte, consulta con tu médico. El calentamiento progresivo es especialmente importante para ti.' },
      }
    },
    'COMT': {
      emoji: '🎯',
      resultMap: {
        optimal: { text: 'Guerrero: rendimiento bajo presión', friendly: 'Tu variante COMT Val158Met (Val/Val) degrada rápidamente la dopamina y noradrenalina. Eres un "guerrero" — rindes mejor bajo presión, en competición y situaciones de estrés agudo. Los momentos clave son TU momento. La contrapartida: en reposo tu rendimiento cognitivo puede ser algo menor.' },
        moderate: { text: 'Perfil mixto guerrero/estratega', friendly: 'Tienes un equilibrio entre "guerrero" y "estratega" en tu COMT. Rindes bien tanto en situaciones de presión como en tareas que requieren concentración sostenida. Es el mejor de los dos mundos.' },
        risk: { text: 'Estratega: máximo rendimiento cognitivo', friendly: 'Tu COMT (Met/Met) degrada la dopamina lentamente. Eres un "estratega" — tu rendimiento cognitivo en reposo es superior (mejor memoria de trabajo, atención), pero el exceso de dopamina bajo estrés puede afectar tu rendimiento en momentos de presión. Técnicas de respiración y mindfulness antes de competir te ayudarán mucho.' },
      }
    },
    'Oxidativo': {
      emoji: '🍇',
      resultMap: {
        optimal: { text: 'Buena defensa antioxidante', friendly: 'Tu enzima MnSOD (superóxido dismutasa mitocondrial) funciona eficientemente neutralizando radicales libres en las mitocondrias. Esto protege tus células del daño oxidativo durante el ejercicio intenso y el envejecimiento.' },
        risk: { text: 'Mayor estrés oxidativo', friendly: 'Tu variante de MnSOD es menos eficiente eliminando radicales libres mitocondriales. Esto significa que el ejercicio muy intenso genera más daño oxidativo en tus células. Los antioxidantes naturales son tus aliados: frutas del bosque, uvas, té verde, cúrcuma, vitamina C y E de alimentos reales (no suplementos mega-dosis).' },
      }
    },
    'Desintoxicación': {
      emoji: '💧',
      resultMap: {
        optimal: { text: 'Detoxificación eficiente', friendly: 'Tu gen GSTP1 (glutatión S-transferasa) funciona bien eliminando toxinas y productos de desecho metabólico. Tu cuerpo se "limpia" eficientemente después del ejercicio intenso y la exposición ambiental.' },
        risk: { text: 'Detoxificación más lenta', friendly: 'Tu variante de GSTP1 es menos eficiente eliminando ciertos tóxicos y metabolitos. Hidratación adecuada, verduras crucíferas (brócoli, coliflor, kale) y evitar exposición innecesaria a tóxicos ambientales son especialmente importantes para tu perfil.' },
      }
    },
    // --- SALUD EXPANDIDO ---
    'Leiden': {
      emoji: '🩸',
      resultMap: {
        optimal: { text: 'Sin Factor V Leiden', friendly: 'No portas la mutación Factor V Leiden. Tu sistema de coagulación funciona con normalidad y no tienes este factor de riesgo genético para trombosis venosa profunda.' },
        risk: { text: 'Portador de Factor V Leiden', friendly: 'Portas la variante Factor V Leiden, que hace tu sangre algo más propensa a coagular. El riesgo de trombosis es 5-10 veces mayor que la media (portador heterocigoto). Evita inmovilidad prolongada (vuelos largos, cama), mantente hidratado y comenta este resultado con tu médico, especialmente antes de cirugías o si tomas anticonceptivos.' },
      }
    },
    'Protrombina': {
      emoji: '🔬',
      resultMap: {
        optimal: { text: 'Sin mutación protrombina', friendly: 'No portas la variante G20210A del gen de la protrombina. Tu producción de protrombina (factor II de coagulación) es normal.' },
        risk: { text: 'Variante protrombina detectada', friendly: 'Portas la variante G20210A que aumenta la producción de protrombina, haciendo tu sangre algo más propensa a formar coágulos. El riesgo de trombosis aumenta 2-5 veces. Mismos consejos que Factor V Leiden: evitar inmovilidad prolongada, buena hidratación, y comunicar este resultado a tu médico.' },
      }
    },
    'Hipertensión': {
      emoji: '💓',
      resultMap: {
        optimal: { text: 'Bajo riesgo genético de hipertensión', friendly: 'Tu variante del gen AGT (angiotensinógeno) no aumenta tu riesgo de hipertensión. El sistema renina-angiotensina-aldosterona funciona normalmente en tu caso.' },
        risk: { text: 'Predisposición a hipertensión', friendly: 'Tu gen AGT predispone a niveles más altos de angiotensinógeno, lo que puede elevar la presión arterial. Reducir sal (<5g/día), ejercicio aeróbico regular, mantener peso saludable y la dieta DASH son tus mejores herramientas. Mide tu tensión periódicamente.' },
      }
    },
    'Cardíaca': {
      emoji: '❤️',
      resultMap: {
        optimal: { text: 'Buena respuesta cardíaca al ejercicio', friendly: 'Tu receptor beta-1 adrenérgico (ADRB1) funciona de forma estándar. Tu corazón responde bien al ejercicio, ajustando la frecuencia cardíaca de forma eficiente.' },
        risk: { text: 'Respuesta cardíaca atípica', friendly: 'Tu variante de ADRB1 puede afectar cómo tu corazón responde al ejercicio y a ciertos medicamentos (betabloqueantes). No es motivo de alarma, pero es un dato útil si algún día necesitas tratamiento cardiovascular.' },
      }
    },
    'Óxido Nítrico': {
      emoji: '🫀',
      resultMap: {
        optimal: { text: 'Buena producción de óxido nítrico', friendly: 'Tu gen NOS3 (óxido nítrico sintasa endotelial) produce óxido nítrico eficientemente. El NO es un vasodilatador natural: relaja tus vasos sanguíneos, reduce la presión arterial y mejora el flujo sanguíneo. Buenos niveles se asocian a mejor rendimiento deportivo y salud vascular.' },
        risk: { text: 'Menor producción de óxido nítrico', friendly: 'Tu variante de NOS3 produce menos óxido nítrico, lo que puede afectar la vasodilatación. Alimentos ricos en nitratos (remolacha, espinacas, rúcula) se convierten en NO en tu cuerpo y pueden compensar. El ejercicio aeróbico también estimula la producción de NO.' },
      }
    },
    'HHEX': {
      emoji: '🩸',
      resultMap: {
        optimal: { text: 'Bajo riesgo genético diabetes T2', friendly: 'Tu variante del gen HHEX no aumenta significativamente tu riesgo de diabetes tipo 2. Este gen participa en el desarrollo del páncreas y la regulación de glucosa.' },
        risk: { text: 'Mayor riesgo de diabetes tipo 2', friendly: 'Tu variante de HHEX está asociada a mayor riesgo de diabetes tipo 2. El gen afecta al desarrollo pancreático y la secreción de insulina. Ejercicio regular (reduce riesgo un 58%), control de peso y dieta baja en azúcares refinados son la mejor prevención.' },
      }
    },
    'Beta Pancreáticas': {
      emoji: '🧪',
      resultMap: {
        optimal: { text: 'Función beta-pancreática normal', friendly: 'Tus células beta del páncreas funcionan bien secretando insulina en respuesta a la glucosa. El gen TCF7L2 no muestra variantes de riesgo en tu caso.' },
        risk: { text: 'Secreción de insulina reducida', friendly: 'Tu variante de TCF7L2 es el factor genético más potente conocido para diabetes tipo 2. Afecta a la secreción de insulina por las células beta. No es un diagnóstico — la prevención con ejercicio y dieta es muy efectiva.' },
      }
    },
    'Tumoral': {
      emoji: '🧬',
      resultMap: {
        optimal: { text: 'p53 normal - Buen supresor tumoral', friendly: 'Tu gen TP53 (el "guardián del genoma") funciona correctamente. p53 detecta daños en el ADN y activa la reparación o la muerte celular programada. Es la defensa más importante contra el cáncer a nivel celular.' },
        risk: { text: 'Variante p53 detectada', friendly: 'Tu variante de TP53 podría afectar ligeramente la eficiencia de la supresión tumoral. Esto NO significa riesgo alto de cáncer — hay muchos más factores. Mantén las revisiones médicas periódicas, no fumes, usa protección solar y mantén una dieta rica en antioxidantes.' },
      }
    },
    'Dopamin': {
      emoji: '🧠',
      resultMap: {
        optimal: { text: 'Sistema dopaminérgico equilibrado', friendly: 'Tu receptor de dopamina DRD2 funciona con normalidad. La dopamina es el neurotransmisor de la motivación, el placer y la recompensa. Un sistema equilibrado te protege frente a conductas compulsivas.' },
        risk: { text: 'Sensibilidad dopaminérgica alterada', friendly: 'Tu variante de DRD2 afecta la densidad de receptores de dopamina. Esto puede influir en la búsqueda de recompensas y la susceptibilidad a conductas adictivas (no solo sustancias — también pantallas, juego, compras). Ser consciente de esto es poder: puedes canalizar esa búsqueda de dopamina hacia deporte, creatividad o aprendizaje.' },
      }
    },
    'Color de Ojos': {
      emoji: '👁️',
      resultMap: {
        optimal: { text: 'Ojos claros probables', friendly: 'Tu variante del gen HERC2/OCA2 reduce la producción de melanina en el iris, favoreciendo ojos azules o verdes. Este gen actúa como un interruptor maestro del color de ojos. Es uno de los rasgos genéticos más estudiados y mejor comprendidos.' },
        moderate: { text: 'Color de ojos intermedio', friendly: 'Tu genética sugiere un color de ojos intermedio — verde, avellana o marrón claro. La interacción de múltiples genes determina el resultado final.' },
        risk: { text: 'Ojos oscuros probables', friendly: 'Tu variante favorece mayor producción de melanina en el iris, resultando en ojos marrones. Los ojos oscuros tienen más protección natural contra la radiación UV.' },
      }
    },
    'Pigmentación': {
      emoji: '🌞',
      resultMap: {
        optimal: { text: 'Piel con buena pigmentación', friendly: 'Tu gen SLC24A5 en su variante europea reduce la melanina en la piel, permitiendo mayor síntesis de vitamina D con menos exposición solar. Es una adaptación evolutiva a latitudes con menos sol.' },
        risk: { text: 'Piel más sensible al sol', friendly: 'Tu variante genética resulta en piel más clara con menor protección natural contra UV. Usa protección solar diaria (SPF 30+) y revisa lunares periódicamente.' },
      }
    },
    'Pelo Rojo': {
      emoji: '🧑‍🦰',
      resultMap: {
        optimal: { text: 'Sin variantes de pelo rojo', friendly: 'No portas las variantes MC1R asociadas a pelo rojo y piel muy clara. Tu gen MC1R produce eumelanina (pigmento oscuro) de forma normal.' },
        risk: { text: 'Portador MC1R - Mayor sensibilidad solar', friendly: 'Portas una variante del gen MC1R que favorece la producción de feomelanina (pigmento rojo/rubio) sobre eumelanina (pigmento oscuro). Tengas o no pelo rojo, tu piel es más sensible al sol y tiene mayor riesgo de quemaduras. Protección solar rigurosa es fundamental.' },
      }
    },
    // --- FARMACOGENÉTICA EXPANDIDO ---
    'CYP2C9': {
      emoji: '💊',
      resultMap: {
        optimal: { text: 'Metabolizador normal CYP2C9', friendly: 'Tu enzima CYP2C9 funciona a velocidad estándar. Metaboliza warfarina, ibuprofeno, naproxeno y otros AINEs con normalidad. Las dosis habituales deberían funcionar bien.' },
        moderate: { text: 'Metabolizador intermedio CYP2C9', friendly: 'Tu CYP2C9 funciona algo más lento. Fármacos como warfarina o AINEs pueden acumularse más de lo normal. Si tomas warfarina, podrías necesitar dosis menores. Comenta esto con tu médico.' },
        risk: { text: 'Metabolizador lento CYP2C9', friendly: 'Tu CYP2C9 metaboliza ciertos fármacos mucho más lento de lo habitual. La warfarina podría necesitar dosis hasta 50% menores. Los AINEs (ibuprofeno, naproxeno) también se acumulan más. Información MUY valiosa para tu médico.' },
      }
    },
    'UGT1A1': {
      emoji: '🧪',
      resultMap: {
        optimal: { text: 'Metabolismo de bilirrubina normal', friendly: 'Tu enzima UGT1A1 conjuga la bilirrubina eficientemente. No tienes predisposición al síndrome de Gilbert ni a toxicidad aumentada por irinotecán.' },
        risk: { text: 'Riesgo de síndrome de Gilbert', friendly: 'Tu variante UGT1A1*28 reduce la conjugación de bilirrubina. Puedes tener bilirrubina elevada (ictericia leve) especialmente con estrés, ayuno o ejercicio intenso. Es benigno pero estéticamente molesto. Si algún día necesitas irinotecán (quimio), tu médico debe saber esto para ajustar dosis.' },
      }
    },
    'CYP2B6': {
      emoji: '💊',
      resultMap: {
        optimal: { text: 'Metabolizador normal CYP2B6', friendly: 'Tu enzima CYP2B6 funciona a velocidad estándar. Metaboliza efavirenz (VIH), bupropión (antidepresivo/dejar de fumar) y ciclofosfamida con normalidad.' },
        risk: { text: 'Metabolizador lento CYP2B6', friendly: 'Tu CYP2B6 es más lento de lo habitual. Si algún día tomas efavirenz (VIH) o bupropión (dejar de fumar, depresión), podrías necesitar dosis ajustadas. Comparte este dato con tu médico.' },
      }
    },
    'TPMT': {
      emoji: '💊',
      resultMap: {
        optimal: { text: 'Actividad TPMT normal', friendly: 'Tu enzima TPMT funciona correctamente. Las tiopurinas (azatioprina, mercaptopurina) usadas en enfermedades autoinmunes y leucemia se metabolizan a velocidad normal en tu caso.' },
        risk: { text: 'Actividad TPMT reducida', friendly: '¡Dato crítico! Tu TPMT es menos activa. Si algún día necesitas azatioprina (artritis, Crohn, trasplantes) o mercaptopurina (leucemia), las dosis estándar podrían ser TÓXICAS. Tu médico DEBE conocer este resultado antes de recetar estos fármacos.' },
      }
    },
    'glicoproteína': {
      emoji: '🚛',
      resultMap: {
        optimal: { text: 'Transporte de fármacos normal', friendly: 'Tu gen ABCB1 produce la P-glicoproteína con función normal. Esta proteína actúa como "portero" en la barrera intestinal y hematoencefálica, regulando cuánto fármaco entra en tu cuerpo y cerebro.' },
        risk: { text: 'Transporte de fármacos alterado', friendly: 'Tu variante de ABCB1 altera la función de la P-glicoproteína. Esto puede hacer que ciertos fármacos se absorban más o menos de lo esperado, afectando su eficacia. Es relevante para medicamentos cardíacos (digoxina), inmunosupresores y algunos antiepilépticos.' },
      }
    },
    // --- PERSONALIDAD EXPANDIDO ---
    'Neuroplasticidad': {
      emoji: '🧠',
      resultMap: {
        optimal: { text: 'Alta neuroplasticidad (Val/Val)', friendly: 'Tu gen BDNF produce abundante factor neurotrófico derivado del cerebro. BDNF es como "fertilizante para neuronas" — favorece la creación de nuevas conexiones sinápticas, el aprendizaje y la memoria. El ejercicio aeróbico aumenta aún más tu BDNF. ¡Tu cerebro es una esponja de aprendizaje!' },
        moderate: { text: 'Neuroplasticidad normal (Val/Met)', friendly: 'Tu BDNF funciona bien pero con una copia menos eficiente. Tu capacidad de aprendizaje y memoria son buenas. El ejercicio aeróbico es especialmente beneficioso para ti porque aumenta la secreción de BDNF.' },
        risk: { text: 'Neuroplasticidad reducida (Met/Met)', friendly: 'Tu variante BDNF Met/Met secreta menos factor neurotrófico. Esto puede hacer que la memoria episódica y el aprendizaje requieran más esfuerzo. La buenísima noticia: el ejercicio aeróbico regular DUPLICA tu BDNF, compensando la variante genética. Correr, nadar o ir en bici son los mejores amigos de tu cerebro.' },
      }
    },
    'Serotonina': {
      emoji: '😊',
      resultMap: {
        optimal: { text: 'Transporte de serotonina eficiente', friendly: 'Tu transportador de serotonina (5-HTTLPR) funciona de forma equilibrada. La serotonina es el neurotransmisor de la calma, la satisfacción y el bienestar. Tu cerebro la recicla a buen ritmo, contribuyendo a estabilidad emocional.' },
        moderate: { text: 'Sensibilidad serotoninérgica moderada', friendly: 'Tu genética te da una sensibilidad intermedia al sistema de serotonina. Ni especialmente vulnerable ni resiliente — estás en el rango medio de la población.' },
        risk: { text: 'Mayor sensibilidad emocional', friendly: 'Tu variante del transportador de serotonina te hace más sensible a estímulos emocionales, tanto positivos como negativos. No es una debilidad — las personas con esta variante también sienten más intensamente la alegría, la belleza y la conexión humana. El ejercicio regular y la meditación mindfulness son especialmente efectivos para equilibrar tu serotonina.' },
      }
    },
    'Receptor de Serotonina': {
      emoji: '🧘',
      resultMap: {
        optimal: { text: 'Receptor 5-HT2A normal', friendly: 'Tu receptor de serotonina 2A funciona de forma estándar. Este receptor media en la percepción, el sueño y el estado de ánimo.' },
        risk: { text: 'Variante receptor 5-HT2A', friendly: 'Tu variante del receptor 5-HT2A puede influir en tu respuesta a antidepresivos ISRS y en ciertos aspectos de la percepción y la creatividad. Si algún día necesitas antidepresivos, este dato puede ayudar a elegir el más adecuado.' },
      }
    },
    'Ánimo': {
      emoji: '🎭',
      resultMap: {
        optimal: { text: 'Buena regulación del ánimo', friendly: 'Tu gen FKBP5 regula bien el eje del estrés (HPA). Esto se traduce en mejor resiliencia frente a eventos adversos y menor riesgo de depresión y trastorno de estrés postraumático.' },
        risk: { text: 'Mayor sensibilidad anímica', friendly: 'Tu variante de FKBP5 puede hacer que tu eje de estrés sea más reactivo. Ante situaciones difíciles, podrías ser más vulnerable a estados de ánimo bajos. Pero la conciencia de esto es poder: terapia preventiva, redes de apoyo social, ejercicio y rutinas de sueño son especialmente protectores para tu perfil.' },
      }
    },
    'Novedad': {
      emoji: '🎢',
      resultMap: {
        optimal: { text: 'Alta búsqueda de novedad', friendly: 'Tu receptor de dopamina DRD4 tiene la variante "larga" asociada a la búsqueda de experiencias nuevas, curiosidad intelectual y espíritu aventurero. Históricamente se llama "el gen del explorador" — se encuentra en mayor frecuencia en poblaciones migratorias. Tu inquietud es un rasgo evolutivamente valioso.' },
        moderate: { text: 'Curiosidad moderada', friendly: 'Tu DRD4 te da un nivel equilibrado de búsqueda de novedad — ni temerario ni excesivamente rutinario.' },
        risk: { text: 'Preferencia por la estabilidad', friendly: 'Tu variante DRD4 favorece la rutina y la estabilidad sobre la novedad. No eres "aburrido" — eres constante, fiable y probablemente muy productivo en entornos estructurados.' },
      }
    },
    // --- LONGEVIDAD EXPANDIDO ---
    'FOXO3': {
      emoji: '🧬',
      resultMap: {
        optimal: { text: 'Variante de longevidad detectada', friendly: '¡Tienes el "gen de los centenarios"! Tu variante de FOXO3 se encuentra con mayor frecuencia en personas que superan los 100 años. FOXO3 activa la reparación del ADN, la defensa antioxidante y la autofagia (reciclaje celular). El ayuno intermitente y el ejercicio activan aún más esta vía.' },
        risk: { text: 'Variante FOXO3 común', friendly: 'No portas la variante protectora de FOXO3. Esto no significa que no puedas vivir muchos años — la genética explica solo el 25% de la longevidad. El 75% restante es estilo de vida: dieta, ejercicio, relaciones sociales, sentido de propósito y gestión del estrés.' },
      }
    },
    'Envejecimiento': {
      emoji: '✨',
      resultMap: {
        optimal: { text: 'Buen envejecimiento cutáneo', friendly: 'Tu gen MMP1 (colagenasa) tiene una actividad equilibrada. Tus fibroblastos degradan el colágeno a ritmo normal, lo que favorece un envejecimiento cutáneo más lento. La protección solar y los retinoides siguen siendo tus mejores aliados.' },
        risk: { text: 'Envejecimiento cutáneo acelerado', friendly: 'Tu variante de MMP1 aumenta la degradación del colágeno. Tu piel podría mostrar signos de envejecimiento antes. Protección solar diaria (incluso en invierno), retinol/retinoides, vitamina C tópica, y buena hidratación pueden compensar significativamente.' },
      }
    },
    'FokI': {
      emoji: '☀️',
      resultMap: {
        optimal: { text: 'Receptor de vitamina D eficiente', friendly: 'Tu variante FokI del receptor de vitamina D (VDR) es la más activa. Tu cuerpo responde bien a la vitamina D, aprovechando sus efectos sobre huesos, inmunidad, ánimo y protección contra ciertos cánceres.' },
        risk: { text: 'Receptor de vitamina D menos activo', friendly: 'Tu VDR FokI es la variante menos activa. Aunque tengas buenos niveles de vitamina D en sangre, tu cuerpo podría no aprovecharla tan bien. Asegura buena exposición solar, suplementación si es necesario, y ejercicio con carga (protege tus huesos).' },
      }
    },
    'p16INK4a': {
      emoji: '⏳',
      resultMap: {
        optimal: { text: 'Buen control del envejecimiento celular', friendly: 'Tu gen CDKN2A (p16) funciona correctamente controlando la senescencia celular. Las células que acumulan daño son detectadas y dejan de dividirse, previniendo la formación de tumores.' },
        risk: { text: 'Variante p16 asociada a envejecimiento', friendly: 'Tu variante de CDKN2A puede afectar al control de la senescencia celular y se asocia a mayor riesgo de enfermedades relacionadas con la edad. Hábitos protectores: ejercicio regular, dieta rica en polifenoles, sueño reparador y control del estrés crónico.' },
      }
    },
    'TERC': {
      emoji: '🧬',
      resultMap: {
        optimal: { text: 'Telómeros bien mantenidos', friendly: 'Tu variante de TERC (componente ARN de la telomerasa) favorece telómeros más largos. Los telómeros son los "tapones" de tus cromosomas — cuanto más largos, más divisiones celulares sanas puede hacer tu cuerpo. Se asocia a envejecimiento biológico más lento.' },
        risk: { text: 'Telómeros más vulnerables', friendly: 'Tu variante de TERC se asocia a telómeros algo más cortos. El acortamiento telomérico se acelera con el estrés crónico, el sedentarismo y la mala alimentación. El ejercicio moderado, la meditación y la dieta mediterránea han demostrado ALARGAR telómeros en estudios clínicos. ¡Tus hábitos pueden cambiar tu biología!' },
      }
    },
    'Telomerasa': {
      emoji: '🔬',
      resultMap: {
        optimal: { text: 'Buena actividad telomerasa', friendly: 'Tu gen TERT (subunidad catalítica de la telomerasa) funciona eficientemente reparando tus telómeros. La telomerasa es la enzima que "reconstruye" los extremos de los cromosomas, contrarrestando el acortamiento natural.' },
        risk: { text: 'Actividad telomerasa reducida', friendly: 'Tu variante de TERT reduce la eficiencia de la telomerasa para reparar telómeros. Pero hay esperanza: los hábitos de vida saludables aumentan la actividad telomerasa. El estudio del Dr. Dean Ornish demostró que dieta, ejercicio, meditación y apoyo social AUMENTARON la telomerasa un 30% en solo 3 meses.' },
      }
    },
    'Circadiano': {
      emoji: '🕐',
      resultMap: {
        optimal: { text: 'Cronotipo matutino', friendly: 'Tu gen CLOCK te predispone a ser "alondra" — rindes mejor por las mañanas. Tu reloj biológico está adelantado respecto a la media. Aprovecha las primeras horas para tareas cognitivas exigentes. Intenta dormir y despertar a horas consistentes.' },
        morning: { text: 'Cronotipo matutino', friendly: '¡Eres de los que madruga! Tu reloj biológico dice que las mañanas son tu momento. Aprovecha esas primeras horas para lo importante.' },
        evening: { text: 'Cronotipo vespertino', friendly: 'Eres búho, no alondra. Tu cerebro rinde mejor por las tardes-noches. No te sientas culpable por no ser "early bird" — es tu genética.' },
        risk: { text: 'Cronotipo vespertino', friendly: 'Tu gen CLOCK te convierte en "búho". Tu pico de rendimiento cognitivo es por la tarde-noche. La sociedad está diseñada para madrugadores, pero tu cerebro tiene su propio horario. Intenta adaptar tus tareas más exigentes a tus horas de máximo rendimiento.' },
      }
    },
  },

  // ============================================================
  // INIT
  // ============================================================
  init() {
    this.renderHome();
    this.renderModulesPage();
    this.populateProfile();
    this.bindNavigation();
    this.bindTabs();
    this.bindSearch();
    window.addEventListener('popstate', () => this.handleBack());
  },

  populateProfile() {
    const meta = GENETIC_DATA.metadata;
    const apoe = GENETIC_DATA.apoe;
    const set = (id, val) => { const el = document.getElementById(id); if (el && val) el.textContent = val; };

    set('profile-snps', meta.total_valid_snps.toLocaleString());
    set('profile-apoe', apoe.type);

    // Helper to find a result by name pattern
    const findResult = (pattern) => {
      for (const results of Object.values(GENETIC_DATA.results)) {
        const r = results.find(x => x.name && x.name.includes(pattern));
        if (r && r.level !== 'not_found') return r;
      }
      return null;
    };

    const short = (r) => {
      if (!r) return null;
      if (r.score >= 70) return 'Normal';
      if (r.score >= 45) return 'Intermedio';
      return 'Atención';
    };

    set('profile-leiden', short(findResult('Leiden')) || 'No portador');
    set('profile-hemocro', short(findResult('Hemocromatosis')) || 'Normal');
    set('profile-mthfr', short(findResult('MTHFR C677T')) || 'Normal');
    set('profile-crono', (() => {
      const r = findResult('Circadiano');
      if (!r) return 'Normal';
      return r.score >= 60 ? 'Matutino' : 'Vespertino';
    })());
    set('profile-sueno', short(findResult('Circadiano')) || 'Normal');
    set('profile-estres', short(findResult('COMT')) || 'Normal');
    set('profile-longevidad', (() => {
      const r = findResult('FOXO3');
      return r && r.score >= 60 ? 'Variante protectora' : 'Común';
    })());
    set('profile-fibra', (() => {
      const r = findResult('Fibra Muscular');
      if (!r) return 'Normal';
      if (r.score >= 70) return 'Velocista (RR)';
      if (r.score >= 45) return 'Mixto (RX)';
      return 'Resistencia (XX)';
    })());
    set('profile-ojos', short(findResult('Color de Ojos')) || 'Normal');
    set('profile-piel', short(findResult('Pigmentación')) || 'Normal');
    set('profile-cafe', (() => {
      const r = findResult('Cafeína');
      if (!r) return 'Normal';
      if (r.score >= 70) return 'Rápido';
      if (r.score >= 45) return 'Normal';
      return 'Lento';
    })());
  },

  // ============================================================
  // NAVIGATION
  // ============================================================
  bindNavigation() {
    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const page = btn.dataset.page;
        this.showPage(page);
        // Reset tabs to home when going to home
        if (page === 'home') this.setActiveTab('home');
      });
    });
  },

  bindTabs() {
    document.querySelectorAll('.tab-pill').forEach(tab => {
      tab.addEventListener('click', () => {
        const tabId = tab.dataset.tab;
        this.setActiveTab(tabId);
        if (tabId === 'home') {
          this.showPage('home');
        } else {
          this.openModuleSection(tabId);
        }
      });
    });
  },

  bindSearch() {
    const input = document.getElementById('search-input');
    let timeout;
    input.addEventListener('input', () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => this.doSearch(input.value.trim()), 200);
    });
  },

  setActiveTab(tabId) {
    document.querySelectorAll('.tab-pill').forEach(t => t.classList.remove('active'));
    const active = document.querySelector(`.tab-pill[data-tab="${tabId}"]`);
    if (active) {
      active.classList.add('active');
      active.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
    this.currentTab = tabId;
  },

  showPage(pageId, pushState = true) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const page = document.getElementById(`page-${pageId}`);
    if (page) page.classList.add('active');

    // Update bottom nav
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const navMap = { home: 'home', modules: 'modules', settings: 'settings', profile: 'home', 'module-section': 'home', 'trait-detail': 'home', search: 'home' };
    const navId = navMap[pageId] || 'home';
    const navItem = document.querySelector(`.nav-item[data-page="${navId}"]`);
    if (navItem) navItem.classList.add('active');

    // Show/hide greeting and search based on page
    const showGreeting = ['home', 'search'].includes(pageId);
    const greeting = document.querySelector('.greeting-section');
    const search = document.querySelector('.search-wrap');
    if (greeting) greeting.style.display = showGreeting ? '' : 'none';
    if (search) search.style.display = showGreeting ? '' : 'none';

    // Show/hide tabs based on page
    const showTabs = ['home', 'module-section', 'search'].includes(pageId) && pageId !== 'profile';
    const tabs = document.querySelector('.tabs-container');
    if (tabs) tabs.style.display = showTabs ? '' : 'none';

    this.currentPage = pageId;
    window.scrollTo(0, 0);

    if (pushState) {
      history.pushState({ page: pageId }, '', `#${pageId}`);
    }
  },

  handleBack() {
    const state = history.state;
    if (state && state.page) {
      this.showPage(state.page, false);
    } else {
      this.showPage('home', false);
    }
  },

  // ============================================================
  // SEARCH
  // ============================================================
  doSearch(query) {
    if (!query || query.length < 2) {
      if (this.currentPage === 'search') this.showPage('home');
      return;
    }

    const q = query.toLowerCase();
    const allResults = [];

    for (const [modKey, results] of Object.entries(GENETIC_DATA.results)) {
      results.forEach(r => {
        const searchStr = `${r.name} ${r.gene} ${r.rsid} ${r.description} ${r.interpretation}`.toLowerCase();
        if (searchStr.includes(q)) {
          allResults.push({ ...r, moduleKey: modKey });
        }
      });
    }

    const page = document.getElementById('page-search');
    if (allResults.length === 0) {
      page.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🔍</div>
          <p>No encontramos "${query}" en tu ADN.<br>Prueba con otro término.</p>
        </div>
      `;
    } else {
      let html = `<div class="section-header mt-0"><h2>${allResults.length} resultado${allResults.length > 1 ? 's' : ''}</h2></div>`;
      html += '<div class="trait-list">';
      allResults.forEach(r => {
        const config = this.moduleConfig[r.moduleKey];
        html += this.renderTraitItem(r, config);
      });
      html += '</div>';
      page.innerHTML = html;
    }

    this.showPage('search');
  },

  // ============================================================
  // RENDER HOME
  // ============================================================
  renderHome() {
    const data = GENETIC_DATA;
    const meta = data.metadata;

    // Stats
    document.getElementById('stat-snps').textContent = (meta.total_valid_snps / 1000).toFixed(0) + 'K';
    document.getElementById('stat-analyzed').textContent = meta.snps_found;

    // APOE featured card
    this.renderAPOE();

    // Highlights
    this.renderHighlights();

    // Home sections (one carousel per module)
    this.renderHomeSections();
  },

  renderAPOE() {
    const apoe = GENETIC_DATA.apoe;
    const container = document.getElementById('featured-apoe');

    let riskText = '';
    if (apoe.type.includes('ε4')) {
      riskText = 'Portador de ε4. Esto es relevante para tu salud cardiovascular y neurológica. Dieta mediterránea, ejercicio y omega-3 son tus mejores aliados.';
    } else if (apoe.type === 'ε3/ε3') {
      riskText = 'El genotipo más común. Sin riesgo elevado asociado. ¡Sigue cuidándote como hasta ahora!';
    } else {
      riskText = apoe.description;
    }

    container.innerHTML = `
      <div class="featured-badge">Hallazgo importante</div>
      <div class="featured-emoji">🧬</div>
      <h3>APOE ${apoe.type}</h3>
      <p>${riskText}</p>
      <div class="featured-meta">rs429358: ${apoe.rs429358} · rs7412: ${apoe.rs7412}</div>
    `;
  },

  renderHighlights() {
    const container = document.getElementById('highlights-home');
    const highlights = GENETIC_DATA.highlights;
    let html = '';

    highlights.slice(0, 6).forEach(h => {
      const isWarning = h.type === 'warning';
      const icon = isWarning ? '⚠️' : '✅';
      const cls = isWarning ? 'warning' : 'positive';

      // Try to get a friendlier text
      const friendly = this.getFriendlyHighlight(h);

      html += `
        <div class="highlight-card ${cls}">
          <div class="hl-icon">${icon}</div>
          <div class="hl-content">
            <div class="hl-gene">${h.name}</div>
            <div class="hl-text">${friendly || h.text}</div>
          </div>
        </div>
      `;
    });

    container.innerHTML = html;
  },

  getFriendlyHighlight(h) {
    // Try to find a matching friendly text
    for (const [key, data] of Object.entries(this.friendlyTexts)) {
      if (h.name && h.name.includes(key) && data.resultMap) {
        const level = h.type === 'warning' ? 'risk' : 'optimal';
        const match = data.resultMap[level];
        if (match) return match.friendly;
      }
    }
    return null;
  },

  renderHomeSections() {
    const container = document.getElementById('home-sections');
    let html = '';

    for (const [key, config] of Object.entries(this.moduleConfig)) {
      const results = GENETIC_DATA.results[key];
      if (!results || results.length === 0) continue;

      // Only show found results
      const found = results.filter(r => r.level !== 'not_found');
      if (found.length === 0) continue;

      html += `
        <div class="section-header">
          <h2>${config.icon} ${config.short}</h2>
          <span class="see-all" onclick="APP.openModuleSection('${key}')">${found.length} resultados ›</span>
        </div>
        <div class="carousel">
      `;

      found.slice(0, 6).forEach(r => {
        const friendly = this.getFriendlyForResult(r);
        const emoji = friendly.emoji || config.icon;
        const bgColor = config.bg;
        const imgUrl = this.getTraitImage(r);

        const fallbackImg = this.moduleImages[r.category] || imgUrl;
        const imageHtml = `<img src="${imgUrl}" alt="${r.name}" loading="lazy" onerror="this.src='${fallbackImg}'">
             <div class="cc-img-overlay"></div>`;

        html += `
          <div class="carousel-card" onclick="APP.openTraitDetail('${key}', '${r.rsid}')">
            <div class="cc-image" style="background:${bgColor}">
              ${imageHtml}
              ${r.score !== null && r.score <= 35 ? '<div class="cc-badge">Atención</div>' : ''}
              ${r.score !== null && r.score >= 75 ? '<div class="cc-badge" style="background:var(--green)">Óptimo</div>' : ''}
            </div>
            <div class="cc-body">
              <div class="cc-title">${r.name}</div>
              <div class="cc-desc">${friendly.shortText || r.interpretation || r.description || ''}</div>
            </div>
          </div>
        `;
      });

      html += '</div>';
    }

    container.innerHTML = html;
  },

  // ============================================================
  // MODULE SECTION PAGE (clicking a tab or "see all")
  // ============================================================
  openModuleSection(moduleKey) {
    const config = this.moduleConfig[moduleKey];
    const summary = GENETIC_DATA.module_summaries[moduleKey];
    const results = GENETIC_DATA.results[moduleKey];

    if (!config || !results) return;

    this.setActiveTab(moduleKey);
    const page = document.getElementById('page-module-section');

    // Group by subcategory
    const grouped = {};
    results.forEach(r => {
      if (r.level === 'not_found') return;
      const sub = r.subcategory || 'General';
      if (!grouped[sub]) grouped[sub] = [];
      grouped[sub].push(r);
    });

    let html = `
      <div class="section-header mt-0">
        <h2>${config.icon} ${config.name}</h2>
      </div>
      <div style="display:flex;gap:8px;margin-bottom:16px">
        <span class="badge badge-optimal">✓ ${summary.optimal_variants} óptimas</span>
        <span class="badge badge-risk">⚠ ${summary.risk_variants} riesgo</span>
        <span class="badge badge-info">${summary.total_analyzed} total</span>
      </div>
    `;

    for (const [subcat, items] of Object.entries(grouped)) {
      html += `
        <div class="section-header" style="padding-top:8px">
          <h2 style="font-size:17px">${subcat}</h2>
        </div>
        <div class="trait-list">
      `;

      items.forEach(r => {
        html += this.renderTraitItem(r, config);
      });

      html += '</div>';
    }

    page.innerHTML = html;
    this.showPage('module-section');
  },

  renderTraitItem(r, config) {
    const friendly = this.getFriendlyForResult(r);
    const emoji = friendly.emoji || config.icon;
    const iconBg = config.bg;
    const levelIcon = this.getLevelCheckmarks(r.level, r.score);

    return `
      <div class="trait-item" onclick="APP.openTraitDetail('${r.category}', '${r.rsid}')">
        <div class="trait-icon" style="background:${iconBg}">${emoji}</div>
        <div class="trait-info">
          <div class="trait-name">
            <span class="check-marks">${levelIcon}</span>
            ${r.name}
          </div>
          <div class="trait-desc">${friendly.shortText || r.interpretation || ''}</div>
        </div>
        <div class="trait-chevron">›</div>
      </div>
    `;
  },

  getLevelCheckmarks(level, score) {
    if (score === null) return '—';
    if (score >= 70) return '✓✓';
    if (score >= 45) return '✓';
    return '!';
  },

  // ============================================================
  // TRAIT DETAIL PAGE (individual SNP)
  // ============================================================
  openTraitDetail(moduleKey, rsid) {
    const config = this.moduleConfig[moduleKey];
    const results = GENETIC_DATA.results[moduleKey];
    const result = results.find(r => r.rsid === rsid);

    if (!result) return;

    const page = document.getElementById('page-trait-detail');
    const friendly = this.getFriendlyForResult(result);
    const emoji = friendly.emoji || config.icon;
    const scoreLevel = this.getScoreLevel(result.score);
    const resultText = friendly.resultText || result.interpretation || 'Resultado disponible';
    const friendlyDesc = friendly.friendly || result.description || '';
    const recommendation = friendly.recommendation || this.getGenericRecommendation(result);

    // Traffic light state
    const isRisk = scoreLevel === 'risk';
    const isModerate = scoreLevel === 'moderate';
    const isOptimal = scoreLevel === 'optimal';

    // Genotype badge color
    const genoColor = isRisk ? 'var(--red)' : isModerate ? 'var(--amber)' : 'var(--green)';
    const genoBg = isRisk ? 'var(--red-bg)' : isModerate ? 'var(--amber-bg)' : 'var(--green-bg)';

    let html = `
      <button class="detail-back" onclick="APP.goBackFromDetail('${moduleKey}')">
        <span class="back-arrow">‹</span> ${config.short}
      </button>

      <div class="detail-hero">
        <div class="color-bar" style="background:${config.color}"></div>
        ${(() => {
          const imgUrl = this.getTraitImage(result);
          const fallback = this.moduleImages[result.category] || imgUrl;
          return `<img class="detail-hero-img" src="${imgUrl}" alt="${result.name}" onerror="this.src='${fallback}'">`;
        })()}

        <div class="traffic-light">
          <div class="traffic-dot risk-dot ${isRisk ? 'active' : ''}"></div>
          <div class="traffic-dot moderate-dot ${isModerate ? 'active' : ''}"></div>
          <div class="traffic-dot optimal-dot ${isOptimal ? 'active' : ''}"></div>
        </div>

        <div class="result-label">Tu genética te predispone a:</div>
        <div class="result-value">${resultText}</div>

        <div class="result-genotype" style="color:${genoColor};background:${genoBg}">
          Genotipo: ${result.your_genotype}
        </div>
      </div>

      <div class="accordion-list">
        <div class="accordion-item open">
          <button class="accordion-header" onclick="APP.toggleAccordion(this)">
            ¿Qué significa mi resultado?
            <span class="acc-icon">▾</span>
          </button>
          <div class="accordion-body">
            <p>${friendlyDesc}</p>
          </div>
        </div>

        <div class="accordion-item">
          <button class="accordion-header" onclick="APP.toggleAccordion(this)">
            Recomendación
            <span class="acc-icon">▾</span>
          </button>
          <div class="accordion-body">
            <p>${recommendation}</p>
          </div>
        </div>

        <div class="accordion-item">
          <button class="accordion-header" onclick="APP.toggleAccordion(this)">
            Datos técnicos
            <span class="acc-icon">▾</span>
          </button>
          <div class="accordion-body">
            <div class="detail-row">
              <span class="label">SNP</span>
              <span class="value">${result.rsid}</span>
            </div>
            <div class="detail-row">
              <span class="label">Gen</span>
              <span class="value">${result.gene}</span>
            </div>
            <div class="detail-row">
              <span class="label">Cromosoma</span>
              <span class="value">${result.chromosome || 'N/A'}:${result.position || 'N/A'}</span>
            </div>
            <div class="detail-row">
              <span class="label">Tu Genotipo</span>
              <span class="value" style="font-family:monospace;font-weight:700">${result.your_genotype}</span>
            </div>
            <div class="detail-row">
              <span class="label">Evidencia</span>
              <span class="value">${result.clinical_significance || 'N/A'}</span>
            </div>
            <div class="detail-row">
              <span class="label">Fuente</span>
              <span class="value">${result.source || 'N/A'}</span>
            </div>
          </div>
        </div>

        ${result.pmid ? `
          <a class="accordion-link" href="https://pubmed.ncbi.nlm.nih.gov/${result.pmid}" target="_blank" rel="noopener">
            Link al estudio
            <span class="link-chevron">›</span>
          </a>
        ` : ''}
      </div>
    `;

    page.innerHTML = html;
    this.showPage('trait-detail');
  },

  goBackFromDetail(moduleKey) {
    if (this.currentTab === 'home') {
      this.showPage('home');
    } else {
      this.openModuleSection(moduleKey);
    }
  },

  toggleAccordion(btn) {
    const item = btn.closest('.accordion-item');
    item.classList.toggle('open');
  },

  // ============================================================
  // MODULES OVERVIEW PAGE (bottom nav "Módulos")
  // ============================================================
  renderModulesPage() {
    const container = document.getElementById('modules-overview');
    const summaries = GENETIC_DATA.module_summaries;
    let html = '';

    for (const [key, config] of Object.entries(this.moduleConfig)) {
      const summary = summaries[key];
      if (!summary) continue;

      const score = Math.round(summary.average_score);
      const scoreColor = this.getScoreColor(score);

      html += `
        <div class="module-overview-card" style="border-left-color:${config.color}" onclick="APP.openModuleSection('${key}')">
          <div class="mo-icon" style="background:${config.bg}">${config.icon}</div>
          <div class="mo-info">
            <div class="mo-name">${config.name}</div>
            <div class="mo-count">${summary.total_analyzed} variantes · ${summary.optimal_variants} óptimas · ${summary.risk_variants} riesgo</div>
            <div class="mo-score-bar">
              <div class="mo-score-fill" style="width:${score}%;background:${config.color}"></div>
            </div>
          </div>
          <div class="mo-score-value" style="color:${scoreColor}">${score}</div>
          <div class="mo-chevron">›</div>
        </div>
      `;
    }

    container.innerHTML = html;
  },

  // ============================================================
  // FRIENDLY TEXT ENGINE
  // ============================================================
  getFriendlyForResult(result) {
    const name = result.name || '';
    const level = result.level;
    const score = result.score;

    // Try to find matching friendly text
    for (const [key, data] of Object.entries(this.friendlyTexts)) {
      if (name.includes(key) || (result.gene && result.gene.includes(key))) {
        const emoji = data.emoji;
        if (data.resultMap) {
          const scoreLevel = this.getScoreLevel(score);
          // Try exact level match first
          let match = data.resultMap[level] || data.resultMap[scoreLevel];
          if (!match) {
            // Try by score
            if (score >= 70) match = data.resultMap.optimal;
            else if (score >= 45) match = data.resultMap.moderate;
            else match = data.resultMap.risk;
          }
          if (match) {
            return {
              emoji,
              resultText: match.text,
              shortText: match.text,
              friendly: match.friendly,
              recommendation: this.getRecommendation(key, scoreLevel),
            };
          }
        }
        return { emoji, resultText: null, shortText: null, friendly: null };
      }
    }

    // Fallback with generic text
    return {
      emoji: null,
      resultText: result.interpretation,
      shortText: result.interpretation,
      friendly: result.description,
      recommendation: this.getGenericRecommendation(result),
    };
  },

  getRecommendation(key, level) {
    const recs = {
      'Lactosa': {
        risk: '🥛 Prueba leches vegetales (avena, almendra). Los quesos curados y el yogur suelen tolerarse mejor. Existen pastillas de lactasa si no quieres renunciar.',
        moderate: '🥛 Puedes consumir lácteos con moderación. Si notas hinchazón, prueba a reducir la cantidad o tomar lactasa.',
        optimal: '🥛 ¡Come tu queso tranquilo! Tu intestino lo agradece.',
      },
      'Celíaca': {
        risk: '🌾 Portar HLA-DQ2.5 no es celiaquía. Si tienes síntomas digestivos, pide a tu médico una serología celíaca (anti-transglutaminasa). No elimines el gluten por tu cuenta antes del diagnóstico.',
        optimal: '🌾 No tienes el haplotipo celíaco principal. Sigue disfrutando del pan artesano sin preocupaciones.',
      },
      'MTHFR': {
        risk: '🥬 Aumenta verduras de hoja verde (espinacas, kale, espárragos), legumbres y huevos. Considera metilfolato (5-MTHF) en vez de ácido fólico sintético. Mide homocisteína en tu próxima analítica.',
        moderate: '🥬 Come abundantes verduras verdes y legumbres. Si planeas un embarazo, habla con tu médico sobre el tipo de suplemento de folato más adecuado.',
        optimal: '🥬 Tu metabolismo del folato funciona bien. Mantén una dieta rica en verduras verdes.',
      },
      'Folato': {
        risk: '🥬 Prioriza fuentes naturales de folato: espinacas, garbanzos, lentejas, espárragos. Pueden ser mejor opción que el ácido fólico sintético para tu perfil.',
        optimal: '🥬 Tu cuerpo activa bien el folato. Sigue con buena ingesta de verduras verdes.',
      },
      'Cafeína': {
        risk: '☕ Limita a 1-2 cafés solo por la mañana. Evita cafeína después de las 14h. El té verde es buena alternativa: menos cafeína + L-teanina que relaja.',
        moderate: '☕ 2-3 cafés al día está bien. Intenta no tomar café después de las 16h para no afectar el sueño.',
        optimal: '☕ Tu cuerpo gestiona bien la cafeína. Aun así, 3-4 tazas es un buen límite diario.',
      },
      'Alcohol': {
        risk: '🍷 Tu cuerpo procesa el alcohol más lento. Mantén consumo bajo: máximo 1 copa, con comida, no diario. Hidrátate entre copas.',
        optimal: '🍷 Metabolizas bien el alcohol, pero esto NO es carta blanca. El consumo moderado sigue siendo la recomendación.',
      },
      'Colesterol': {
        risk: '🫀 Dieta mediterránea, ejercicio aeróbico 150 min/semana, omega-3 (pescado azul 2-3 veces/semana). Controles anuales de lípidos.',
        optimal: '🫀 Sigue con hábitos saludables. Un control anual de colesterol es suficiente.',
      },
      'Vitamina D': {
        risk: '☀️ 15-20 min de sol al día en brazos/piernas. Suplementa con D3 en invierno (pregunta dosis a tu médico). Alimentos: salmón, huevos, setas expuestas al sol.',
        optimal: '☀️ Tu genética favorece buenos niveles. Un paseo diario al aire libre y dieta variada son suficientes.',
      },
      'B12': {
        risk: '🐟 Come hígado, almejas, sardinas, huevos. Si eres vegetariano/vegano, la suplementación es obligatoria. Mide B12 y ácido metilmalónico en tu analítica.',
        optimal: '🐟 Tu absorción de B12 es buena. Mantén fuentes animales en tu dieta o suplementa si eres vegano.',
      },
      'Omega': {
        risk: '🐟 Prioriza EPA/DHA directos: salmón, sardinas, caballa (2-3 veces/semana). Los omega-3 vegetales (nueces, lino) los conviertes peor. Considera suplemento de aceite de pescado.',
        optimal: '🐟 Tu cuerpo convierte bien los omega-3. Salmón, nueces, aguacate y lino son tus aliados.',
      },
      'Hemocromatosis': {
        risk: '🩸 Mide ferritina y saturación de transferrina en analíticas anuales. Si los niveles suben, donar sangre es el tratamiento. Evita suplementos de hierro y vitamina C en exceso.',
        optimal: '🩸 No tienes riesgo genético de sobrecarga de hierro. Dieta normal.',
      },
      'Hierro': {
        risk: '🥩 Controla ferritina en analíticas periódicas. Evita suplementos de hierro innecesarios.',
        optimal: '🥩 Tu metabolismo del hierro es normal. Incluye carne roja, legumbres y vitamina C para buena absorción.',
      },
      'Obesidad': {
        risk: '⚖️ 30 minutos de actividad física diaria eliminan completamente el efecto del gen FTO (demostrado en estudios con 200.000 personas). Controla porciones y elige alimentos saciantes (proteína, fibra).',
        moderate: '⚖️ Ejercicio regular es tu mejor aliado. Tu gen FTO responde muy bien a la actividad física.',
        optimal: '⚖️ Sin predisposición genética extra. Mantén hábitos saludables.',
      },
      'FTO': {
        risk: '⚖️ El ejercicio contrarresta completamente este gen. 30 min/día de actividad moderada es suficiente.',
        optimal: '⚖️ Tu FTO no te predispone a sobrepeso. Sigue activo y come bien.',
      },
      'Glucosa': {
        risk: '🩸 Reduce azúcares refinados, haz ejercicio tras las comidas (un paseo de 15 min reduce picos de glucosa), prioriza fibra y proteína.',
        optimal: '🩸 Tu metabolismo de glucosa es eficiente. Dieta equilibrada y ejercicio regular.',
      },
      'Triglicéridos': {
        risk: '🫒 Reduce azúcares y alcohol (los mayores elevadores de triglicéridos). Omega-3, ejercicio aeróbico y pérdida de peso si aplica. Los triglicéridos responden muy bien a cambios de vida.',
        optimal: '🫒 Buenos niveles genéticos de triglicéridos. Dieta mediterránea para mantenerlo así.',
      },
      'Glucosa Nocturna': {
        risk: '🌙 Cena al menos 2-3 horas antes de dormir. Evita carbohidratos simples por la noche. Tu reloj biológico y la insulina no se coordinan bien con comidas tardías.',
        optimal: '🌙 Tu regulación de glucosa nocturna es buena. Mantén horarios regulares de comidas.',
      },
      'Alzheimer': {
        risk: '🧠 Dieta mediterránea, ejercicio regular (protector demostrado), actividad mental estimulante, buen sueño, controlar factores cardiovasculares. APOE-ε4 es factor de riesgo, NO diagnóstico.',
      },
      'Fibra Muscular': {
        optimal: '💪 Tu perfil es ideal para deportes explosivos: sprints, saltos, halterofilia, artes marciales. Entrena potencia y velocidad.',
        moderate: '💪 Eres versátil genéticamente. Deportes de equipo, CrossFit o triatlón aprovechan tu equilibrio fibras rápidas/lentas.',
        risk: '💪 Tu perfil favorece la resistencia. Maratón, ciclismo, natación de fondo, senderismo son tu terreno. Entrena volumen sobre intensidad.',
      },
      'Aeróbica': {
        optimal: '🏃 ¡Tu genética dice cardio! Running, ciclismo, natación. Entrena consistencia y volumen.',
        risk: '🏃 HIIT (intervalos) es especialmente efectivo para tu perfil. Más sesiones cortas e intensas que largas sesiones suaves.',
      },
      'Broncodilatación': {
        risk: '🫁 Calentamiento progresivo antes del ejercicio intenso es crucial. Si notas dificultad respiratoria, consulta neumología. Evita entrenar con mucho frío/contaminación.',
        optimal: '🫁 Tus vías aéreas responden bien al ejercicio. Aprovecha para actividades cardiovasculares intensas.',
      },
      'COMT': {
        optimal: '🎯 Eres "guerrero" — rindes mejor bajo presión. Busca deportes competitivos. Antes de eventos importantes, la adrenalina es tu aliada.',
        risk: '🎯 Eres "estratega" — tu cerebro rinde mejor en calma. Antes de competir: respiración 4-7-8, visualización y rutinas pre-competición para controlar la sobreactivación.',
      },
      'Recuperación': {
        risk: '🧊 Prioriza descanso entre sesiones intensas (48h mínimo). Duerme 8h, hidrátate bien, omega-3 y proteína post-entreno. Considera crioterapia o baños fríos.',
        optimal: '🧊 Te recuperas rápido. Puedes entrenar con mayor frecuencia, pero no descuides el descanso.',
      },
      'Oxidativo': {
        risk: '🍇 Come frutas del bosque, uvas oscuras, té verde, cúrcuma. Vitaminas C y E de alimentos reales. Evita mega-dosis de suplementos antioxidantes (pueden ser contraproducentes).',
        optimal: '🍇 Tu defensa antioxidante es buena. Mantén dieta rica en frutas y verduras coloridas.',
      },
      'Desintoxicación': {
        risk: '💧 Verduras crucíferas (brócoli, coliflor, kale) activan tus vías de detoxificación. Buena hidratación, evita exposición a tóxicos ambientales cuando sea posible.',
        optimal: '💧 Tu sistema de detoxificación funciona bien. Mantén buena hidratación y dieta rica en crucíferas.',
      },
      'Lesiones': {
        risk: '🦴 Calentamiento largo y progresivo (15+ min). Trabajo de estabilización, propiocepción y fortalecimiento excéntrico. No ignores molestias articulares.',
        optimal: '🦴 Buena base genética, pero calienta siempre. La genética no es armadura.',
      },
      'CYP2C19': {
        risk: '💊 Comparte este resultado con tu médico. Muy relevante para: clopidogrel, omeprazol, antidepresivos ISRS (escitalopram, sertralina).',
        moderate: '💊 Comenta en tu próxima consulta. Algunos fármacos pueden necesitar ajuste de dosis.',
        optimal: '💊 Dosis estándar de medicamentos metabolizados por CYP2C19 deberían funcionar bien.',
      },
      'CYP2D6': {
        risk: '🧪 Información clave para tu historial médico. Afecta: codeína, tramadol, antidepresivos tricíclicos, betabloqueantes. Comparte con tu médico.',
        optimal: '🧪 Tu metabolismo por CYP2D6 es normal. Dosis habituales deberían funcionar.',
      },
      'CYP2C9': {
        risk: '💊 Si tomas warfarina, podrías necesitar dosis significativamente menores. Los AINEs (ibuprofeno) también se acumulan más. Tu médico DEBE conocer este resultado.',
        optimal: '💊 Metabolizas warfarina y AINEs con normalidad. Dosis estándar son adecuadas.',
      },
      'Warfarina': {
        risk: '💉 Si algún día necesitas anticoagulación, podrías requerir dosis menores de warfarina. Hay alternativas (NOACs) que no dependen tanto de la genética.',
        optimal: '💉 Tu genética sugiere respuesta estándar a warfarina.',
      },
      'UGT1A1': {
        risk: '🧪 Si notas piel/ojos amarillentos con estrés o ayuno, es probablemente Gilbert (benigno). Importante si algún día necesitas irinotecán (quimio).',
        optimal: '🧪 Tu metabolismo de bilirrubina es normal.',
      },
      'CYP2B6': {
        risk: '💊 Relevante si algún día tomas efavirenz (VIH) o bupropión (dejar de fumar). Comenta con tu médico.',
        optimal: '💊 Tu CYP2B6 funciona normalmente.',
      },
      'TPMT': {
        risk: '⚠️ CRÍTICO: si algún día te recetan azatioprina o mercaptopurina, las dosis estándar podrían ser tóxicas. Tu médico DEBE saber esto.',
        optimal: '💊 Tu TPMT funciona normalmente. Las tiopurinas se metabolizan a dosis estándar.',
      },
      'glicoproteína': {
        risk: '🚛 Tu P-glicoproteína puede alterar la absorción de digoxina, ciclosporina, y antiepilépticos. Comenta con tu médico si tomas estos fármacos.',
        optimal: '🚛 Tu transporte de fármacos funciona normalmente.',
      },
      'Empatía': {
        optimal: '🤝 Tu alta empatía es un superpoder pero puede agotarte. Establece límites emocionales sanos. Tiempo a solas para "recargar" es legítimo y necesario.',
      },
      'Neuroplasticidad': {
        risk: '🧠 El ejercicio aeróbico duplica tu BDNF. 30 min de cardio 4-5 veces/semana es lo mejor que puedes hacer por tu cerebro. También: sueño reparador, aprender cosas nuevas y socializar.',
        optimal: '🧠 Tu cerebro tiene gran capacidad de aprendizaje. Aprovéchalo: idiomas, instrumentos musicales, habilidades nuevas.',
      },
      'Serotonina': {
        risk: '😊 Ejercicio regular (mínimo 30 min, 4x/semana) es tan efectivo como antidepresivos leves para regular serotonina. Mindfulness, exposición a luz natural por la mañana, y triptófano (pavo, plátano, nueces).',
        optimal: '😊 Tu sistema serotoninérgico es estable. Mantén ejercicio regular y buen sueño.',
      },
      'Estrés': {
        risk: '😰 Meditación (10 min/día), respiración 4-7-8, ejercicio regular, tiempo en naturaleza. Son especialmente beneficiosas para tu perfil genético.',
        optimal: '😰 Tu gestión del estrés es genéticamente buena, pero no eres inmune. Cuida tus hábitos.',
      },
      'Ánimo': {
        risk: '🎭 Red de apoyo social, ejercicio regular, rutinas de sueño consistentes. Si pasas por un momento difícil, buscar ayuda profesional es de valientes, no de débiles.',
        optimal: '🎭 Tu resiliencia emocional es buena. Mantén conexiones sociales y hábitos saludables.',
      },
      'Novedad': {
        optimal: '🎢 Canaliza tu búsqueda de novedad: viajes, aprender skills nuevas, deportes variados. Evita que la dopamina se busque en sustancias o pantallas.',
        risk: '🎢 Tu preferencia por la estabilidad es una fortaleza. Aprovéchala en proyectos a largo plazo y rutinas productivas.',
      },
      'Telómeros': {
        risk: '🧬 Ejercicio moderado, dieta mediterránea, buen sueño y reducir estrés crónico protegen los telómeros. El estudio Ornish demostró que estos hábitos ALARGAN telómeros en 5 años.',
        optimal: '🧬 Tus telómeros están bien genéticamente. Mantén hábitos saludables para conservarlos.',
      },
      'FOXO3': {
        optimal: '🧬 ¡Tienes el gen de los centenarios! El ayuno intermitente y el ejercicio activan aún más FOXO3. Sigue cuidándote.',
        risk: '🧬 No tienes la variante centenaria, pero el 75% de la longevidad es estilo de vida. Dieta, ejercicio, relaciones y propósito vital son más importantes que cualquier gen.',
      },
      'Envejecimiento': {
        risk: '✨ Protección solar diaria (SPF 30+, todo el año), retinol/retinoides tópicos, vitamina C sérica, buena hidratación. Evita tabaco y exceso de azúcar (glicación del colágeno).',
        optimal: '✨ Tu colágeno envejece a ritmo normal. Protección solar y buena hidratación para mantenerlo.',
      },
      'Circadiano': {
        optimal: '🕐 Aprovecha las mañanas para trabajo cognitivo exigente. Mantén horarios regulares de sueño incluso en fines de semana.',
        risk: '🕐 No luches contra tu reloj biológico. Adapta tus tareas más exigentes a tus horas de máximo rendimiento (tarde-noche). Usa luz tenue por la noche y luz intensa por la mañana.',
      },
    };

    // Try exact key match first, then partial match
    let rec = recs[key];
    if (!rec) {
      for (const [rKey, rVal] of Object.entries(recs)) {
        if (key.includes(rKey) || rKey.includes(key)) { rec = rVal; break; }
      }
    }
    if (rec) return rec[level] || rec.risk || rec.optimal || null;
    return null;
  },

  getGenericRecommendation(result) {
    if (result.score === null) return 'No hay suficiente información para una recomendación específica.';
    if (result.score >= 70) return '✅ Tu resultado es favorable. Sigue manteniendo buenos hábitos. Recuerda que la genética es solo una parte de la ecuación — el estilo de vida importa mucho.';
    if (result.score >= 45) return '⚡ Resultado intermedio. No es motivo de preocupación, pero presta atención a este aspecto. Habla con tu médico si tienes dudas.';
    return '⚠️ Este resultado merece atención. No es un diagnóstico, pero vale la pena comentarlo con un profesional sanitario y considerar cambios en hábitos si aplica.';
  },

  // ============================================================
  // HELPERS
  // ============================================================
  getScoreLevel(score) {
    if (score === null) return 'neutral';
    if (score >= 70) return 'optimal';
    if (score >= 45) return 'moderate';
    return 'risk';
  },

  getScoreColor(score) {
    if (score >= 70) return '#10b981';
    if (score >= 45) return '#f59e0b';
    return '#ef4444';
  },
};

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => APP.init());

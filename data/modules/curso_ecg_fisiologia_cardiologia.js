/**
 * curso_ecg_fisiologia_cardiologia.js — Curso Diário Progressivo (20 Aulas)
 * Bloco de Cardiologia (Semanas 1 a 4 · Segunda a Sexta): Fundamentos Fisiológicos
 * e Biofísicos do Eletrocardiograma (da Membrana Celular ao Laudo Sistemático).
 *
 * Fontes: Guyton & Hall 15ª ed. (2025), Braunwald 13ª ed. (2025/2026),
 * ECG Fácil John Hampton 10ª ed. (2025), SOCESP 4ª ed., Diretriz SBC de Laudos ECG
 * (2022/2025), Harrison 22ª ed. (2025) e Riella 7ª ed. (2024).
 *
 * Compatível estritamente com ES2017 (Safari iOS 12+ / macOS WebKit).
 */
(function (global) {
  "use strict";

  var R = global.StudyRoadmap;
  if (!R || typeof R.registerWeek !== "function" || typeof R.registerTopicGuides !== "function") return;

  function addWeekImageUnique(areaId, weekNumber, img) {
    if (typeof R.getWeek !== "function") return;
    var wk = R.getWeek(areaId, weekNumber);
    var existing = wk && Array.isArray(wk.images) ? wk.images : [];
    for (var i = 0; i < existing.length; i++) {
      if (existing[i] && existing[i].src === img.src) return;
    }
    R.registerWeek({ areaId: areaId, weekNumber: weekNumber, images: [img] });
  }

  var MODULE_FIGURES = {
    1: {
      src: "assets/images/textbook_diagrams/ecg_curso_s1_potencial_acao_dipolo.svg",
      title: "Curso ECG Módulo I: Potencial de Ação Cardíaco, Teoria do Dipolo e Derivações",
      caption: "Correlação entre canais iônicos (Fases 0–4), potencial lento do Nó SA, regra do vetor/dipolo e derivações de Einthoven/Wilson.",
      license: "Esquema baseado em Guyton & Hall 15ª ed. (2025), Braunwald 13ª ed. (2025/2026) e ECG Fácil — Hampton 10ª ed. (2025)",
      placement: "after_physiology"
    },
    2: {
      src: "assets/images/textbook_diagrams/ecg_curso_s2_ondas_vetores_hexaxial.svg",
      title: "Curso ECG Módulo II: Gênese das Ondas, Sistema Hexaxial e Sobrecargas",
      caption: "Anatomia fisiológica da onda P, retardo no Nó AV, os 3 vetores do QRS, sistema hexaxial de Bailey e critérios de HVE/strain.",
      license: "Esquema baseado em ECG Fácil — Hampton 10ª ed. (2025), Guyton & Hall 15ª ed. (2025) e Diretriz SBC de Laudos ECG",
      placement: "after_physiology"
    },
    3: {
      src: "assets/images/textbook_diagrams/ecg_curso_s3_isquemia_lesao_bloqueios.svg",
      title: "Curso ECG Módulo III: Isquemia, Corrente de Lesão, Bloqueios de Ramo e BAVs",
      caption: "Mecanismos iônicos dos canais K-ATP e correntes diastólica/sistólica no supra de ST, além da eletrofisiologia de BRD, BRE e BAVs.",
      license: "Esquema baseado em Braunwald 13ª ed. (2025/2026), ECG Fácil 10ª ed. (2025), SOCESP 4ª ed. e Diretrizes SBC",
      placement: "after_physiology"
    },
    4: {
      src: "assets/images/textbook_diagrams/ecg_curso_s4_reentrada_arritmias_eletrolitos.svg",
      title: "Curso ECG Módulo IV: Mecanismos de Arritmia, Eletrólitos e Laudo em 10 Passos",
      caption: "Automaticidade, pós-potenciais (EAD/DAD), circuito de reentrada, assinatura eletrocardiográfica de K⁺/Ca²⁺ e checklist sistemático.",
      license: "Esquema baseado em Braunwald 13ª ed. (2025/2026), Guyton & Hall 15ª ed. (2025), Riella 7ª ed. (2024) e Harrison 22ª ed. (2025)",
      placement: "after_physiology"
    }
  };

  var LESSONS = [
    // ==================== SEMANA 1 · MÓDULO I ====================
    {
      week: 1,
      dayId: "d1",
      lessonNum: "Aula 01/20",
      id: "cardio_ecg_s1_d1",
      title: "Curso ECG · Aula 01/20: Potencial de Repouso, Canais Iônicos e Potencial de Ação Rápido",
      tag: "Curso ECG · Módulo I",
      summary: "Como gradientes de Na⁺, K⁺ e Ca²⁺ e a abertura sequencial de canais voltagem-dependentes geram as Fases 0 a 4 do miócito ventricular e dão origem ao QRS e à onda T.",
      bullets: [
        "Potencial de repouso (Fase 4 ≈ −90 mV): mantido pela alta permeabilidade basal ao K⁺ via canais retificadores de entrada (IK1) e pela bomba Na⁺/K⁺-ATPase (3 Na⁺ fora / 2 K⁺ dentro).",
        "Fase 0 (Despolarização rápida): estímulo atinge o limiar (~−70 mV), abre canais rápidos de Na⁺ (INa) levando o potencial a +20/+30 mV; no ECG de superfície, corresponde ao complexo QRS.",
        "Fase 1 (Repolarização precoce): inativação rápida de INa + efluxo transitório de K⁺ (corrente Ito), mais proeminente no epicárdio (gera o 'entalhe' que explica o ponto J e a síndrome de Brugada).",
        "Fase 2 (Platô): equilíbrio entre influxo lento de cálcio tipo L (ICaL, essencial para acoplamento excitação-contração) e efluxo de K⁺ (IKr/IKs); no ECG corresponde ao segmento ST isoelétrico.",
        "Fase 3 (Repolarização rápida): fechamento de ICaL e abertura plena de IKr/IKs/IK1 restauram −90 mV, originando a onda T no ECG."
      ],
      alert: "Bloquear apenas os canais rápidos de sódio (Classe I ou intoxicação por tricíclicos) reduz a inclinação da Fase 0 e alarga o complexo QRS no ECG, enquanto bloquear IKr (Fase 3) prolonga o intervalo QT.",
      concept: "O eletrocardiograma não mede diretamente a contração mecânica do coração, mas sim a soma espacial dos potenciais elétricos transmembrana de milhões de miócitos ao longo de cada ciclo cardíaco.\n\nToda célula miocárdica em repouso funciona como uma pilha eletricamente polarizada, com o interior cerca de 90 mV mais negativo que o meio extracelular. Quando um estímulo elétrico inverte rapidamente essa polaridade e depois a restaura, surgem as ondas características registradas pelos eletrodos cutâneos.",
      physiology: "Na Fase 4 de repouso, a membrana do cardiomiócito ventricular e do sistema His-Purkinje é permeável quase exclusivamente ao potássio por meio dos canais retificadores internos (IK1), aproximando o potencial do equilíbrio de Nernst do K⁺ (cerca de −90 mV), sustentado continuamente pela Na⁺/K⁺-ATPase.\n\nQuando uma onda de despolarização vinda de miócitos vizinhos através das junções comunicantes (conexinas) eleva o potencial de −90 mV para o limiar de −70 mV, ocorre abertura explosiva das comportas de ativação dos canais rápidos de sódio (INa), gerando a Fase 0 vertical até cerca de +25 mV.\n\nNa Fase 1, os canais INa se inativam e os canais transitórios de potássio (Ito) produzem discreta repolarização inicial. Segue-se a Fase 2 (Platô), mantida por cerca de 200–300 ms graças ao balanço entre entrada de cálcio pelos canais tipo L (ICaL) — que dispara a liberação de cálcio do retículo sarcoplasmático para a contração — e saída de potássio (IKr e IKs). Por fim, ICaL fecha e os canais de potássio concluem a Fase 3 de repolarização, devolvendo o potencial a −90 mV.",
      reasoning: [
        "Passo 1 — Identificar o estado iônico de repouso (Fase 4): Confirmar que a concentração intracelular elevada de K⁺ e o canal IK1 fixam o repouso em −90 mV, definindo quantos canais INa estarão disponíveis para disparar.",
        "Passo 2 — Relacionar Fase 0 à velocidade de condução (QRS): Associar a amplitude e velocidade de subida da Fase 0 (dV/dt máx) à duração do complexo QRS; quanto mais negativo o repouso, mais rápida a Fase 0 e mais estreito o QRS.",
        "Passo 3 — Conectar Platô e Fase 3 a ST e QT/Onda T: Compreender que a duração do platô e da Fase 3 controla a duração do potencial de ação e, portanto, o intervalo QT e a morfologia da onda T."
      ],
      semiology: "Alterações clínicas de eletrólitos e fármacos se traduzem diretamente em desvios previsíveis nessas fases: hipercalemia despolariza parcialmente o repouso (tornando −90 mV menos negativo), inativa fração dos canais INa e alarga o QRS; já fármacos bloqueadores de IKr prolongam a Fase 3 e predispõem a pós-potenciais precoces e Torsades de Pointes.",
      example: "Paciente com depressão grave dá entrada no pronto-socorro após ingestão de grande dose de amitriptilina, apresentando rebaixamento de consciência e ECG com complexo QRS de 148 ms e onda R proeminente em aVR. Raciocínio: Antidepressivos tricíclicos bloqueiam os canais rápidos de sódio (Fase 0 / INa), desacelerando a propagação intraventricular e alargando o QRS; o tratamento imediato visa alcalinizar e ofertar Na⁺ com bicarbonato de sódio EV para superar o bloqueio de INa e estreitar o QRS.",
      glossary: [
        { term: "Canal IK1", def: "Canal retificador interno de K⁺ que ancora o potencial de repouso do miócito em −90 mV." },
        { term: "Corrente INa", def: "Influxo rápido de sódio na Fase 0 responsável pela rápida subida do potencial de ação e pelo QRS estreito." },
        { term: "Corrente ICaL", def: "Influxo lento de cálcio tipo L na Fase 2 que sustenta o platô e acopla excitação à contração." }
      ],
      sources: "Guyton & Hall 15ª ed. (Cap. 9–11) · Braunwald 13ª ed. · ECG Fácil Hampton 10ª ed.",
      flashcard: {
        front: "[Curso ECG 01/20] Qual fase e qual corrente iônica determinam a velocidade de condução ventricular e a duração do complexo QRS?",
        back: "Fase 0 (despolarização rápida), mediada pelo influxo súbito de sódio através dos canais rápidos voltagem-dependentes (INa). O platô (Fase 2, ICaL/IK) corresponde ao segmento ST e a Fase 3 (IKr/IKs) origina a onda T.",
        tag: "Curso ECG · Aula 01"
      }
    },
    {
      week: 1,
      dayId: "d2",
      lessonNum: "Aula 02/20",
      id: "cardio_ecg_s1_d2",
      title: "Curso ECG · Aula 02/20: Potencial de Ação Lento (Nó SA e AV), Automaticidade e Tônus Autonômico",
      tag: "Curso ECG · Módulo I",
      summary: "Por que o Nó Sinoatrial comanda o ritmo cardíaco (corrente Funny If), como o Nó AV segura o impulso e de que forma simpático e vago modulam frequência e intervalo PR.",
      bullets: [
        "Potencial lento (Nó SA e Nó AV): repouso menos negativo (~−60 mV), sem Fase 0 rápida (canais INa estão inativados nesse potencial) e sem platô plano.",
        "Despolarização diastólica espontânea (Fase 4 inclinada): causada principalmente pela corrente marca-passo 'Funny' (If, influxo lento de Na⁺ ativado pela hiperpolarização), complementada por canais de cálcio tipo T (ICaT).",
        "Fase 0 lentejada mediada por ICaL: torna a condução propositalmente lenta no Nó AV (0,02–0,05 m/s), garantindo o tempo necessário para os átrios completarem o enchimento ventricular.",
        "Controle simpático (β1): ↑ AMPc → acelera If e ICaL → inclina Fase 4 (taquicardia sinusal) e acelera passagem pelo Nó AV (encurta PR).",
        "Controle parassimpático (M2 / acetilcolina): ativa canais IKAch (saída de K⁺, hiperpolariza para −70 mV) e reduz AMPc/ICaL → desacelera Fase 4 (bradicardia sinusal) e prolonga o intervalo PR."
      ],
      alert: "A adenosina age exatamente ativando canais de K⁺ acoplados à proteína Gi no Nó AV (hiperpolarização + redução de ICaL), produzindo bloqueio transitório útil para interromper taquicardias por reentrada nodal.",
      concept: "Diferentemente do músculo ventricular, que precisa ser estimulado para contrair, as células marca-passo do Nó Sinoatrial (SA) despolarizam sozinhas de maneira rítmica. Essa propriedade chama-se automaticidade intrínseca.\n\nNo ECG, a hierarquia elétrica do coração garante que o marca-passo mais rápido assuma o comando: o Nó SA (60–100 bpm) suprime por sobre-estimulação (overdrive suppression) os focos mais lentos do Nó AV (40–60 bpm) e de His-Purkinje (20–40 bpm).",
      physiology: "Como o potencial diastólico máximo do Nó SA é cerca de −60 mV, a maioria dos canais rápidos de sódio (INa) permanece inativada. Assim que a repolarização termina, a própria voltagem negativa abre os canais HCN responsáveis pela corrente If (corrente 'Funny'), permitindo entrada gradual de sódio durante a diástole (inclinação ascendente da Fase 4).\n\nAo cruzar o limiar por volta de −40 mV, abrem-se canais de cálcio tipo L (ICaL), produzindo uma Fase 0 lenta e arredondada. O mesmo perfil lento está presente no Nó Atrioventricular (AV): como o diâmetro celular é pequeno, há poucas conexinas e a Fase 0 depende de ICaL, o impulso sofre retardo fisiológico (~100 ms), representado no ECG pelo segmento PR isoelétrico.\n\nO sistema nervoso autônomo modula diretamente a inclinação dessa Fase 4 e a amplitude de ICaL. Catecolaminas via receptor β1 elevam o AMPc intracelular, facilitando If e ICaL (cronotropismo e dromotropismo positivos). O nervo vago, via receptor muscarínico M2, abre canais IKAch (hiperpolariza a célula tornando a Fase 4 mais distante do limiar) e reduz o AMPc, alongando o intervalo PR e reduzindo a frequência cardíaca.",
      reasoning: [
        "Passo 1 — Avaliar qual marca-passo comanda o ritmo: Verificar se existe onda P positiva em DI/DII/aVF antes de cada QRS, confirmando que o Nó SA domina a despolarização.",
        "Passo 2 — Ler o intervalo PR como termômetro do Nó AV: Um PR curto em taquicardia sinusal reflete tônus simpático elevado; um PR > 200 ms indica maior retardo nodal (tônus vagal, bloqueio de canal de cálcio ou doença nodal).",
        "Passo 3 — Prever o efeito de fármacos nodais: Lembre que bloqueadores de canal de cálcio não di-hidropiridínicos (verapamil/diltiazem), betabloqueadores e adenosina agem sobre o potencial lento (Nó SA/AV), quase sem alterar o potencial rápido ventricular (QRS)."
      ],
      semiology: "Atletas condicionados frequentemente apresentam bradicardia sinusal de repouso (45–55 bpm) e até BAV de 1º grau ou Mobitz I noturno por hipertonia vagal fisiológica, completamente reversível ao esforço quando a retirada parassimpática e o simpático assumem.",
      example: "Jovem de 24 anos procura emergência por palpitações taquicárdicas regulares de início súbito (FC 176 bpm, QRS estreito de 84 ms, sem onda P visível). Após manobra vagal sem sucesso, recebe adenosina 6 mg EV em bolus rápido, revertendo ao ritmo sinusal após 3 segundos de pausa. Raciocínio: O Nó AV utiliza potencial lento dependente de cálcio (ICaL); a adenosina hiperpolariza as células nodais ativando saída de K⁺ e inibindo ICaL, bloqueando momentaneamente o circuito reentrante dependente do Nó AV sem afetar o miocárdio ventricular.",
      glossary: [
        { term: "Corrente Funny (If)", def: "Influxo lento de Na⁺ ativado pela hiperpolarização que gera a despolarização diastólica espontânea do Nó SA." },
        { term: "Dromotropismo", def: "Velocidade de condução elétrica pelo tecido cardíaco, especialmente modulada no Nó AV." },
        { term: "Overdrive suppression", def: "Mecanismo pelo qual o marca-passo mais rápido inibe marca-passos subsidiários mais lentos." }
      ],
      sources: "Guyton & Hall 15ª ed. (Cap. 10) · Braunwald 13ª ed. · Diretrizes SBC",
      flashcard: {
        front: "[Curso ECG 02/20] Por que adenosina e verapamil bloqueiam a condução no Nó AV sem alargar o complexo QRS ventricular?",
        back: "Porque o Nó AV possui potencial de ação lento dependente de cálcio (ICaL) e canais regulados por proteína Gi/AMPc, enquanto o miocárdio ventricular tem potencial rápido dependente de sódio (INa).",
        tag: "Curso ECG · Aula 02"
      }
    },
    {
      week: 1,
      dayId: "d3",
      lessonNum: "Aula 03/20",
      id: "cardio_ecg_s1_d3",
      title: "Curso ECG · Aula 03/20: Períodos Refratários, Vulnerabilidade Elétrica e Sistema His-Purkinje",
      tag: "Curso ECG · Módulo I",
      summary: "Por que o coração não entra em tetania, o que ocorre se uma extrassístole cai no 'fenômeno R sobre T' e a organização veloz da rede de His-Purkinje.",
      bullets: [
        "Período Refratário Absoluto (PRA / Efetivo): do início da Fase 0 até metade da Fase 3 (~−50 mV); canais INa estão inativados e nenhum estímulo, por mais forte que seja, gera novo potencial — impede tetania miocárdica.",
        "Período Refratário Relativo (PRR): da metade da Fase 3 até o retorno a −90 mV; parte dos canais INa já se recuperou, podendo responder a um estímulo forte com potencial lento e propenso à reentrada.",
        "Janela de vulnerabilidade (pico/descida da onda T): coincide com dispersão máxima da repolarização; uma extrassístole que incide aqui (fenômeno R sobre T) pode desencadear FV ou Torsades.",
        "Condução em His-Purkinje (~1,5–4,0 m/s): células gigantes com muitas junções comunicantes (conexina 40/43) sincronizam os dois ventrículos quase instantaneamente.",
        "A última porção a se despolarizar em condições normais (fibras de Purkinje / músculo papilar) tem potencial de ação longo, atuando como 'portão de segurança' para frequências muito altas."
      ],
      alert: "A chamada condução com aberrância (QRS largo em taquicardia supraventricular ou extrassístole precoce) ocorre fisiologicamente porque o ramo direito costuma ter período refratário ligeiramente maior que o ramo esquerdo (fenômeno de Ashman).",
      concept: "Para bombear sangue de forma eficaz, o coração precisa relaxar (diástole) entre cada batimento para encher suas câmaras. Esse tempo de relaxamento só é garantido porque a duração do período refratário absoluto cardíaco coincide quase integralmente com a duração da sístole mecânica.\n\nAlém disso, compreender os períodos refratários explica tanto a proteção contra ritmos caóticos quanto o exato instante em que uma batida prematura se torna perigosa no monitor.",
      physiology: "A inativação dos canais rápidos de sódio (porta h fechada após a despolarização da Fase 0) não se reverte enquanto a membrana permanecer positiva; ela exige repolarização abaixo de aproximadamente −50 a −60 mV para reativar. Durante todo esse platô e início da Fase 3 configura-se o Período Refratário Absoluto (PRA), tornando fisicamente impossível a soma tetânica do músculo cardíaco.\n\nNo terço final da Fase 3, os canais INa vão recuperando progressivamente sua disponibilidade em velocidades diferentes nas distintas camadas do miocárdio. Esse intervalo constitui o Período Refratário Relativo (PRR). Como nesse momento existem áreas já excitáveis vizinhas a áreas ainda refratárias, um estímulo prematuro encontra bloqueio em uma direção e condução lenta em outra — condição ideal para fragmentação em Fibrilação Ventricular (fenômeno R sobre T).\n\nSob condições sinusais normais, o impulso sai do Nó AV pelo Feixe de His (única ponte elétrica fisiológica através do anel fibroso isolante) e se propaga em alta velocidade (até 4 m/s) pelos ramos direito, esquerdo (fascículos ântero-superior e póstero-inferior) e rede subendocárdica de Purkinje, ativando simultaneamente ambos os ventrículos do ápice para a base.",
      reasoning: [
        "Passo 1 — Avaliar acoplamento de extrassístoles no ECG: Verificar se o batimento precoce cai bem depois do fim da onda T (seguro) ou próximo ao pico/ramo descendente da onda T (risco de R sobre T).",
        "Passo 2 — Identificar QRS largo funcional vs estrutural: Quando um batimento supraventricular chega muito cedo após intervalo RR longo, pode encontrar o ramo direito ainda refratário e simular extrassístole ventricular (aberrância / Ashman).",
        "Passo 3 — Conferir sincronização elétrica: A condução íntegra do Feixe de His aos ramos garante QRS < 120 ms; alargamento acima disso indica condução célula-a-célula fora da via rápida de Purkinje."
      ],
      semiology: "No paciente monitorizado com IAM recente ou hipocalemia/QT longo, o achado de extrassístoles ventriculares precoces incidindo sobre a onda T exige correção imediata de K⁺/Mg²⁺ e vigilância para prevenção de arritmia ventricular sustentada.",
      example: "Paciente internado com angina instável apresenta extrassístole ventricular isolada cujo complexo QRS cai exatamente sobre o ramo descendente da onda T do batimento sinusal anterior, degenerando em seguida em taquicardia ventricular polimórfica. Raciocínio: A queda sobre o Período Refratário Relativo encontra fibras ventriculares em diferentes estágios de recuperação dos canais INa, favorecendo bloqueio unidirecional e reentrada imediata (fenômeno R sobre T).",
      glossary: [
        { term: "Período Refratário Absoluto", def: "Intervalo em que os canais INa permanecem inativados e nenhum estímulo deflagra novo potencial de ação." },
        { term: "Fenômeno R sobre T", def: "Incidência de despolarização precoce durante a fase vulnerável da repolarização, podendo deflagrar FV." },
        { term: "Fenômeno de Ashman", def: "Condução aberrante com morfologia de BRD após ciclo longo seguido de ciclo curto por refratariedade desigual dos ramos." }
      ],
      sources: "Guyton & Hall 15ª ed. (Cap. 9–11) · Braunwald 13ª ed. · Diretrizes SBC",
      flashcard: {
        front: "[Curso ECG 03/20] Qual mecanismo iônico explica por que o coração não sofre tetania e qual o momento mais vulnerável à fibrilação ventricular no ECG?",
        back: "A tetania é impedida pelo Período Refratário Absoluto longo (inativação dos canais INa até ~−50 mV durante toda a Fase 2). O momento mais vulnerável ocorre próximo ao pico/descida da onda T (Período Refratário Relativo — fenômeno R sobre T).",
        tag: "Curso ECG · Aula 03"
      }
    },
    {
      week: 1,
      dayId: "d4",
      lessonNum: "Aula 04/20",
      id: "cardio_ecg_s1_d4",
      title: "Curso ECG · Aula 04/20: Teoria do Dipolo, Vetores Instantâneos e Gradiente Transmural",
      tag: "Curso ECG · Módulo I",
      summary: "A regra matemática que explica todas as ondas do ECG: como cargas em movimento formam vetores e por que despolarização e repolarização têm a mesma polaridade na onda T.",
      bullets: [
        "Teoria do Dipolo: durante a ativação, a fronteira entre área despolarizada (− fora) e área ainda polarizada (+ fora) forma um dipolo elétrico com vetor apontando da carga negativa para a positiva (sentido da onda de despolarização).",
        "Regra de leitura do eletrodo explorador: vetor apontando PARA o polo positivo gera deflexão POSITIVA; se afastando gera deflexão NEGATIVA; perpendicular gera onda isodifásica (ou linha isoelétrica).",
        "Amplitude proporcional à massa muscular: parede ventricular esquerda (~3× mais espessa que VD e muito maior que átrios) domina o vetor resultante do QRS.",
        "Paradoxo da Onda T positiva: embora a repolarização possua carga reversa (vetor elétrico aponta no sentido OPOSTO à propagação da repolarização), ela começa no EPICÁRDIO e caminha para o ENDOCÁRDIO.",
        "O duplo sinal negativo (propagação epicárdio → endocárdio + carga reversa da repolarização) faz o vetor da onda T apontar para o MESMO lado do QRS, deixando a onda T positiva na maioria das derivações."
      ],
      alert: "Se o miocárdio estivesse em repouso completo (todo polarizado) ou totalmente despolarizado (platô homogêneo), não existiria dipolo nem diferença de potencial — por isso o segmento PR e o segmento ST normais ficam na linha isoelétrica.",
      concept: "O eletrocardiograma obedece a uma regra geométrica única e elegante: os eletrodos na pele não 'enxergam' células paradas, eles apenas enxergam fronteiras em movimento (dipolos) onde metade do músculo está despolarizada e metade ainda está em repouso.\n\nToda onda registrada no papel é a projeção de um vetor tridimensional (com direção, sentido e magnitude) sobre o eixo bidimensional de cada derivação observadora.",
      physiology: "Quando uma frente de despolarização caminha pelo miocárdio, a superfície externa das células recém-despolarizadas torna-se negativa em relação ao exterior das células que ainda estão em repouso (positivo). Define-se o vetor do dipolo com a ponta positiva voltada à frente da onda. Sempre que esse vetor se aproxima do eletrodo positivo de uma derivação, a agulha registra uma deflexão para cima; se passa exatamente perpendicular, registra uma onda bifásica cuja soma líquida é zero (RS equipolente).\n\nDurante a Fase 2 (platô), todo o miocárdio ventricular encontra-se uniformemente despolarizado; sem diferença de potencial entre regiões, o traçado retorna ao zero (segmento ST isoelétrico).\n\nNa repolarização (Fase 3), ocorre o aparente paradoxo da onda T: fisiologicamente, células subepicárdicas possuem maior expressão de canais Ito e IKs e menor duração do potencial de ação do que as células endocárdicas (e células M intermediárias). Logo, o epicárdio começa a se repolarizar PRIMEIRO, embora tenha sido despolarizado por último. Como a frente de repolarização caminha do epicárdio para o endocárdio e seu vetor elétrico aponta para a região já positiva (o próprio epicárdio), o resultado vetorial aponta no mesmo sentido que o QRS — gerando onda T positiva concordante.",
      reasoning: [
        "Passo 1 — Localizar o polo positivo da derivação: Lembrar onde o eletrodo observador está posicionado (ex.: aVR em cima/direita, V5/V6 lateral esquerda, aVF inferior).",
        "Passo 2 — Traçar o vetor fisiológico da câmara analisada: Imaginar o deslocamento elétrico principal (ex.: AD/AE para baixo e esquerda → positivo em DII e negativo em aVR).",
        "Passo 3 — Conferir concordância entre QRS e Onda T: Se o QRS principal for positivo numa derivação, a onda T normal também deve ser positiva; discordância indica alteração primária (isquemia) ou secundária (HVE/BRE)."
      ],
      semiology: "Na isquemia subepicárdica, o potencial de ação epicárdico se prolonga, atrasando sua repolarização até depois do endocárdio; a onda de repolarização inverte seu trajeto (endocárdio → epicárdio) e surge a típica onda T invertida e simétrica no ECG.",
      example: "Um estudante observa que na derivação aVR todas as ondas fisiológicas (P, QRS e T) apontam para baixo, enquanto em DII todas apontam para cima, e questiona se os cabos estão trocados. Raciocínio: Como a ativação atrial, ventricular e a repolarização apontam em média para baixo e esquerda (+60°), exatamente em direção a DII (+60°) e em oposição a aVR (−150°), é fisiologicamente esperado que P, QRS e T sejam negativos em aVR e positivos em DII; cabos trocados fariam P positiva em aVR e negativa em DI.",
      glossary: [
        { term: "Dipolo Elétrico", def: "Par de cargas opostas separadas na fronteira entre miocárdio despolarizado e polarizado durante a propagação." },
        { term: "Derivação Isodifásica", def: "Derivação cujo eixo está perpendicular (90°) ao vetor elétrico resultante, exibindo ondas R e S de amplitudes iguais." },
        { term: "Gradiente Transmural", def: "Diferença fisiológica de duração do potencial de ação entre endocárdio (mais longo) e epicárdio (mais curto) que torna a onda T positiva." }
      ],
      sources: "Guyton & Hall 15ª ed. (Cap. 11) · ECG Fácil Hampton 10ª ed. · Diretriz SBC Laudos ECG",
      flashcard: {
        front: "[Curso ECG 04/20] Por que a onda T (repolarização) costuma ter a mesma polaridade positiva do complexo QRS (despolarização)?",
        back: "Porque a repolarização inicia-se no epicárdio (potencial de ação mais curto por maior Ito/IKs) e progride para o endocárdio; como o vetor da repolarização aponta para a região que já repolarizou primeiro, aponta para fora (mesmo sentido do vetor de despolarização).",
        tag: "Curso ECG · Aula 04"
      }
    },
    {
      week: 1,
      dayId: "d5",
      lessonNum: "Aula 05/20",
      id: "cardio_ecg_s1_d5",
      title: "Curso ECG · Aula 05/20: Papel Milimetrado, Calibração e Biofísica das 12 Derivações",
      tag: "Curso ECG · Módulo I",
      summary: "Dominando a escala tempo × voltagem (25 mm/s e 10 mm/mV), a Lei de Einthoven, as derivações aumentadas de Goldberger e o posicionamento anatômico de V1 a V6.",
      bullets: [
        "Eixo horizontal (Tempo a 25 mm/s): 1 quadradinho (1 mm) = 0,04 s (40 ms); 1 quadradão (5 mm) = 0,20 s (200 ms); 5 quadradões = 1 segundo; 30 quadradões = 6 segundos.",
        "Eixo vertical (Voltagem padrão N = 10 mm/mV): 1 mm = 0,1 mV; 10 mm (2 quadradões) = 1 mV. Sempre checar o retângulo de calibração antes de diagnosticar HVE ou baixa voltagem!",
        "Plano Frontal (6 derivações): Bipolares de Einthoven (DI = BE−BD; DII = PE−BD; DIII = PE−BE; Lei: DII = DI + DIII) + Unipolares aumentadas de Goldberger (aVR −150°, aVL −30°, aVF +90°).",
        "Plano Horizontal / Precordiais de Wilson (6 derivações): usam o terminal central de Wilson como referência negativa; V1 (4º EIC dir.), V2 (4º EIC esq.), V3 (entre V2–V4), V4 (5º EIC LHCE), V5 (LAA esq.), V6 (LAM esq.).",
        "Derivações especiais em dor torácica: V3R/V4R (ventrículo direito, espelho à direita de V3/V4) e V7/V8/V9 (parede posterior no 5º EIC na LPM, linha escapular e paravertebral)."
      ],
      alert: "Velocidade alterada para 50 mm/s dobra a largura das ondas e simula falsa bradicardia ou QRS largo; calibração 2N (20 mm/mV) simula falsas sobrecargas ventriculares — confira sempre '25 mm/s · 10 mm/mV' no rodapé.",
      concept: "O eletrocardiógrafo funciona como uma rede de 12 câmeras fotográficas apontadas de ângulos diferentes para o mesmo evento elétrico tridimensional: 6 câmeras olham o coração de frente (Plano Frontal — membros) e 6 olham de cima/transversalmente ao redor do tórax (Plano Horizontal — precordiais).\n\nAntes de interpretar qualquer traçado, confirmar a padronização espacial (onde estão os eletrodos) e temporal (velocidade/ganho do papel) evita erros graves de diagnóstico.",
      physiology: "Einthoven modelou o tronco como um triângulo equilátero com o coração no centro, definindo as derivações bipolares entre braço direito (BD), braço esquerdo (BE) e perna esquerda (PE, sendo a perna direita apenas fio-terra). Como o potencial total em torno de uma malha fechada respeita a lei de Kirchhoff, DII é exatamente a soma algébrica de DI e DIII em qualquer instante.\n\nPosteriormente, Wilson conectou os três membros por resistores iguais criando um ponto neutro teórico próximo a zero volt (Terminal Central de Wilson), permitindo medir potenciais 'unipolares' reais no tórax (V1 a V6). Goldberger desconectou o resistor do próprio membro explorado, aumentando a amplitude do sinal dos membros em 50% (aVR, aVL, aVF — 'augmented').\n\nNo plano horizontal, V1 e V2 ficam sobre o ventrículo direito e septo; V3 e V4 sobre a parede anterior do VE; V5 e V6 sobre a parede lateral esquerda baixa, permitindo rastrear em profundidade cada segmento coronariano.",
      reasoning: [
        "Passo 1 — Verificar padrão N e velocidade 25 mm/s: Conferir se o pulso de calibração tem 10 mm de altura × 5 mm de largura e se onda P é positiva em DI e negativa em aVR (descartando inversão de eletrodos de braços).",
        "Passo 2 — Calcular frequência cardíaca pela grade milimetrada: Dividir 1500 pelo número de milímetros entre R–R em ritmos regulares, ou multiplicar por 10 o número de complexos QRS contados em 30 quadradões (6 segundos) na FA.",
        "Passo 3 — Relacionar alteração à câmera correta: Associar achados em DI/aVL/V5–V6 ao VE lateral, DII/DIII/aVF à face diafragmática (inferior) e V1–V4 ao septo/parede anterior."
      ],
      semiology: "Colocar V1 e V2 altos demais (2º EIC em vez do 4º EIC) produz falsas ondas r' (simulando BRD ou padrão de Brugada) e ondas P invertidas; posicionar V4–V6 em local errado altera artificialmente critérios de hipertrofia.",
      example: "Paciente traz ECG de rotina com ondas R amplas (38 mm em V5) sugerindo HVE, porém com onda P e QRS de formato normal e pulso de calibração no início da folha medindo 20 mm de altura. Raciocínio: O aparelho estava ajustado em ganho 2N (20 mm/mV — dobro da sensibilidade padrão); a voltagem real de V5 é de 19 mm (38/2), descartando hipertrofia ventricular e demonstrando a obrigatoriedade de checar a calibração antes do laudo.",
      glossary: [
        { term: "Terminal Central de Wilson", def: "Ponto de referência neutro formado pela união resistiva de BD, BE e PE usado nas derivações precordiais V1–V6." },
        { term: "Lei de Einthoven", def: "Relação vetorial que estabelece DII = DI + DIII em todo instante do ciclo cardíaco." },
        { term: "Calibração Padrão (N)", def: "Velocidade de 25 mm/s (1 mm = 40 ms) e amplitude de 10 mm/mV (1 mm = 0,1 mV)." }
      ],
      sources: "ECG Fácil Hampton 10ª ed. · Diretriz SBC Laudos ECG (2022) · Guyton & Hall 15ª ed.",
      flashcard: {
        front: "[Curso ECG 05/20] No papel padrão a 25 mm/s e ganho 10 mm/mV, quanto vale 1 quadradinho (1 mm) em tempo e em voltagem, e o que indica P (+) em aVR com P (−) em DI?",
        back: "1 mm horizontal = 0,04 s (40 ms); 1 mm vertical = 0,1 mV (1 quadradão = 0,20 s e 0,5 mV). Onda P (+) em aVR e (−) em DI aponta quase sempre troca dos eletrodos de braço direito com braço esquerdo (ou dextrocardia).",
        tag: "Curso ECG · Aula 05"
      }
    },

    // ==================== SEMANA 2 · MÓDULO II ====================
    {
      week: 2,
      dayId: "d1",
      lessonNum: "Aula 06/20",
      id: "cardio_ecg_s2_d1",
      title: "Curso ECG · Aula 06/20: Onda P, Segmento PR e Fisiologia do Retardo Atrioventricular",
      tag: "Curso ECG · Módulo II",
      summary: "Como a ativação sequencial dos átrios direito e esquerdo molda a onda P normal e o significado fisiológico do intervalo PR para o enchimento ventricular.",
      bullets: [
        "Onda P fisiológica: primeiro despolariza o Átrio Direito (1º terço da P, próximo ao Nó SA), depois o Átrio Esquerdo via feixe de Bachmann (últimos dois terços); duração normal < 120 ms (< 3 mm) e amplitude < 2,5 mm.",
        "Eixo normal da onda P: aponta para baixo e esquerda (~+60°), por isso é sempre positiva em DI, DII e aVF e negativa em aVR; em V1 costuma ser bifásica (+/−).",
        "Intervalo PR (120 a 200 ms): vai do INÍCIO da onda P ao INÍCIO do QRS, englobando despolarização atrial + atraso fisiológico no Nó AV + condução His-Purkinje.",
        "Segmento PR (final da P ao início do QRS): representa a passagem silenciosa pelo Nó AV e serve como linha de base isoelétrica verdadeira para medir supra ou infra de ST.",
        "Fisiologia da repolarização atrial (onda Ta): tem polaridade oposta à onda P, mas é pequena e costuma cair escondida dentro do complexo QRS (pode causar leve infra de PR na pericardite!)."
      ],
      alert: "Se o intervalo PR for menor que 120 ms com QRS empastado no início (onda delta), há uma via acessória (Síndrome de Wolff-Parkinson-White) burlando o retardo fisiológico do Nó AV!",
      concept: "A onda P inaugura o ciclo elétrico de cada batimento e nos conta duas informações cruciais: de onde partiu o estímulo (ritmo) e se os átrios estão anatomicamente normais.\n\nJá o intervalo PR funciona como um 'semáforo fisiológico' no centro do coração, segurando o impulso elétrico por alguns décimos de segundo para que a sístole atrial empurre o volume final de sangue aos ventrículos antes que eles se contraiam.",
      physiology: "Localizado na junção da veia cava superior com o átrio direito, o Nó SA ativa imediatamente o átrio direito (porção ascendente e inicial da onda P) e propaga-se rapidamente para o átrio esquerdo pelo feixe interatrial anterior de Bachmann (porção descendente e final da onda P).\n\nComo o AD situa-se anteriormente e à direita e o AE posteriormente e à esquerda, a derivação V1 enxerga o vetor do AD vindo em sua direção (pequena fase positiva inicial) e o vetor do AE se afastando para trás (pequena fase negativa final).\n\nEm seguida, todo o impulso precisa atravessar o Nó Atrioventricular (única passagem pelo anel fibroso isolante). Por possuir células pequenas com potencial lento dependente de cálcio, o Nó AV reduz a velocidade de condução em mais de 10 vezes, criando o intervalo PR normal (120–200 ms). Essa pausa otimiza a pré-carga ventricular (mecanismo de Frank-Starling). Na pericardite aguda, a inflamação do subepicárdio atrial gera uma corrente de lesão atrial visível como supradesnivelamento de PR em aVR e infradesnivelamento difuso de PR.",
      reasoning: [
        "Passo 1 — Confirmar ritmo sinusal pela onda P: Checar se toda onda P antecede um QRS com mesma morfologia, positiva em DI/DII/aVF e negativa em aVR.",
        "Passo 2 — Avaliar dimensões da onda P: Duração ≥ 120 ms (ou fase negativa proeminente em V1) sugere sobrecarga/atraso atrial esquerdo; amplitude > 2,5 mm em DII sugere sobrecarga atrial direita.",
        "Passo 3 — Medir o intervalo PR (120–200 ms): Abaixo de 120 ms rastrear pré-excitação (WPW) ou ritmo juncional alto; acima de 200 ms identificar bloqueio AV de 1º grau."
      ],
      semiology: "Em pacientes com taquicardia sinusal muito intensa ou pericardite, a onda Ta (repolarização atrial) pode ficar mais evidente e causar discreto infradesnivelamento descendente do segmento PR e do início do ponto J, sem significar isquemia coronariana.",
      example: "Atleta de 22 anos assintomático realiza ECG pré-participação mostrando ritmo regular, FC 68 bpm, onda P normal antes de cada QRS, porém com intervalo PR de 96 ms e espessamento inicial do QRS em múltiplas derivações. Raciocínio: O PR curto (< 120 ms) com onda delta demonstra condução precoce dos átrios para os ventrículos por uma via acessória (Feixe de Kent), que não possui o retardo fisiológico dependente de cálcio do Nó AV (Síndrome/Padrão de pré-excitação ventricular).",
      glossary: [
        { term: "Feixe de Bachmann", def: "Feixe muscular especializado que conduz rapidamente o impulso do átrio direito para o átrio esquerdo." },
        { term: "Segmento PR", def: "Trecho isoelétrico entre o fim da onda P e o início do QRS correspondente ao atraso nodal AV." },
        { term: "Onda Ta", def: "Onda de repolarização atrial geralmente oculta no QRS, capaz de deprimir o segmento PR na pericardite." }
      ],
      sources: "ECG Fácil Hampton 10ª ed. · Diretriz SBC Laudos ECG (2022) · Guyton & Hall 15ª ed.",
      flashcard: {
        front: "[Curso ECG 06/20] Qual o valor normal do intervalo PR, o que ele representa fisiologicamente e qual derivação melhora a visualização do atraso do átrio esquerdo?",
        back: "Normal: 120 a 200 ms (3 a 5 mm). Representa a soma da despolarização atrial e do retardo fisiológico no Nó AV + His-Purkinje. A derivação V1 (componente negativo terminal — índice de Morris) destaca a ativação tardia do átrio esquerdo.",
        tag: "Curso ECG · Aula 06"
      }
    },
    {
      week: 2,
      dayId: "d2",
      lessonNum: "Aula 07/20",
      id: "cardio_ecg_s2_d2",
      title: "Curso ECG · Aula 07/20: Complexo QRS — Os 3 Vetores Ventriculares e Progressão de R em V1–V6",
      tag: "Curso ECG · Módulo II",
      summary: "Por que V1 tem padrão rS e V6 tem padrão qR: dissecando os 3 vetores de ativação ventricular e a perda de progressão da onda R.",
      bullets: [
        "Nomenclatura padrão do QRS: 1ª deflexão negativa = onda Q; 1ª deflexão positiva = onda R; deflexão negativa após R = onda S; segunda positividade = R'. Maiúsculas indicam ondas grandes, minúsculas ondas pequenas.",
        "Vetor 1 (Septal — primeiros 10–20 ms): o septo interventricular se despolariza da ESQUERDA para a DIREITA (porque o ramo esquerdo emite fascículo septal mais precoce); gera 'r' inicial em V1 e pequena 'q' fisiológica em V5–V6/DI.",
        "Vetor 2 (Paredes Livres): ativação do endocárdio para epicárdio; como o VE tem ~3× mais massa que o VD, o vetor resultante aponta para ESQUERDA e para TRÁS → onda S profunda em V1–V2 e onda R ampla em V5–V6.",
        "Vetor 3 (Basal / Póstero-superior): últimas regiões ativadas perto da base do septo e cones arteriais (pequeno 's' em V5–V6 / DI e pequena r' terminal em aVR).",
        "Progressão normal de R em V1–V6: a onda R cresce progressivamente de V1 até V5, enquanto a onda S diminui; a zona de transição (R = S) ocorre normalmente entre V3 e V4."
      ],
      alert: "Ausência da pequena onda 'q' septal fisiológica em V5–V6/DI é uma pista precoce clássica de Bloqueio de Ramo Esquerdo (BRE) incompleto ou completo, pois o septo passa a ser ativado da direita para a esquerda!",
      concept: "Um erro comum ao iniciar no ECG é decorar formatos isolados de cada derivação sem compreender que as 12 derivações apenas filmam os mesmos três vetores consecutivos da despolarização ventricular.\n\nQuando você domina a sequência Septo (Vetor 1) → Paredes Livres (Vetor 2) → Base (Vetor 3), torna-se natural prever como devem parecer V1, V6 e DI — e reconhecer na hora quando um infarto anterior ou bloqueio de ramo apaga um desses vetores.",
      physiology: "A despolarização ventricular dura normalmente menos de 120 ms (em geral 60–100 ms) graças à rede rápida de Purkinje. Logo após deixar o Feixe de His, os ramos esquerdo e direito descem pelo septo isolados por bainhas fibrosas, emergindo primeiro no terço médio da face ESQUERDA do septo.\n\nIsso origina o Vetor 1 (septal), pequeno vetor dirigido para frente e para a direita: V1 (à direita) vê o vetor se aproximar e registra um pequeno r inicial; V5 e V6 (à esquerda) veem o vetor se afastar e registram uma pequena onda q septal estreita (< 40 ms e < 25% da amplitude do R).\n\nInstantes depois, a onda elétrica invade simultaneamente as paredes livres de ambos os ventrículos. Como a parede livre do ventrículo esquerdo supera amplamente a massa do ventrículo direito, o Vetor 2 domina o traçado apontando para baixo, esquerda e trás: V1–V2 gravam uma grande onda S negativa e V5–V6 gravam uma grande onda R positiva. Por fim, as porções basais mais tardias geram o pequeno Vetor 3 apontando para cima e para trás.",
      reasoning: [
        "Passo 1 — Conferir duração do QRS (< 120 ms): QRS estreito comprova que a ativação usou o sistema His-Purkinje intacto; QRS ≥ 120 ms aponta bloqueio de ramo, pré-excitação ou origem ventricular.",
        "Passo 2 — Checar a transição de R de V1 a V6: Se R não cresce entre V1 e V4 ('má progressão de R'), investigar necrose ântero-septal prévia, BRE, HVE ou colocação incorreta de eletrodos.",
        "Passo 3 — Distinguir q fisiológica de Q patológica: Ondas q septais em V5–V6/DI/aVL têm duração < 40 ms e profundidade < 2 mm; acima disso (ou ≥ 25% do R seguinte) pensar em área eletricamente inativa."
      ],
      semiology: "No paciente com dor torácica prévia ou suspeita de cardiopatia isquêmica crônica, o achado de QS em V1–V3 com perda de R em V4 traduz perda do Vetor 1 septal e de parede anterior (infarto anterior antigo), mesmo que o segmento ST esteja isoelétrico.",
      example: "Paciente hipertenso realiza ECG ambulatorial que exibe complexo rS em V1 e V2, mas com R crescente apenas até 3 mm em V3 e V4, e onda S persistente em V5, sem supra de ST. Raciocínio: A má progressão da onda R de V1 a V4 reflete perda ou deslocamento posterior das forças elétricas anteriores (Vetor 2), exigindo investigar infarto ântero-septal prévio silencioso, HVE com rotação horária ou cardiomiopatia dilatada ao ecocardiograma.",
      glossary: [
        { term: "Vetor 1 (Septal)", def: "Ativação inicial do septo da esquerda para a direita nos primeiros 20 ms, gerando r em V1 e q em V6." },
        { term: "Zona de Transição", def: "Derivação precordial (normalmente V3 ou V4) onde a amplitude de R iguala a profundidade de S." },
        { term: "Onda q Septal Normal", def: "Deflexão inicial estreita (< 40 ms) e rasa em DI/aVL/V5–V6 resultante do afastamento do Vetor 1." }
      ],
      sources: "ECG Fácil Hampton 10ª ed. · Guyton & Hall 15ª ed. · Diretriz SBC Laudos ECG",
      flashcard: {
        front: "[Curso ECG 07/20] Qual vetor fisiológico origina a pequena onda 'r' em V1 e a pequena onda 'q' em V5–V6, e qual sua utilidade clínica?",
        back: "É o Vetor 1 (ativação inicial do septo interventricular da esquerda para a direita pelo ramo esquerdo). Seu desaparecimento em V5–V6 sugere Bloqueio de Ramo Esquerdo (BRE) ou fibrose septal.",
        tag: "Curso ECG · Aula 07"
      }
    },
    {
      week: 2,
      dayId: "d3",
      lessonNum: "Aula 08/20",
      id: "cardio_ecg_s2_d3",
      title: "Curso ECG · Aula 08/20: Segmento ST, Onda T e Intervalo QT/QTc (Fisiologia da Repolarização)",
      tag: "Curso ECG · Módulo II",
      summary: "Como interpretar o Ponto J, a linha de base isoelétrica do segmento ST, a assimetria fisiológica da onda T e o cálculo corrigido do intervalo QT pela fórmula de Bazett.",
      bullets: [
        "Ponto J: junção exata entre o fim do QRS e o início do segmento ST; serve como marcador referência de desnivelamentos (supradesnivelamento ou infradesnivelamento).",
        "Segmento ST normal: isoelétrico (alinhado ao segmento TP/PR), pois todo o miocárdio está na Fase 2 (platô); variações fisiológicas incluem repolarização precoce benigna em jovens (ponto J elevado côncavo em V2–V4).",
        "Onda T normal: assimétrica (subida lenta, descida mais rápida), polaridade concordante com o QRS principal (positiva em DI/DII/V3–V6, negativa em aVR, podendo ser negativa em V1 e isoladamente em DIII).",
        "Intervalo QT: vai do início do QRS ao fim da onda T — representa o tempo total de sístole elétrica ventricular (despolarização + repolarização).",
        "Correção pela FC (Fórmula de Bazett): QTc = QT / √RR (com RR em segundos). Valores de referência usuais: normal até 450 ms (homens) e 470 ms (mulheres); > 500 ms traz alto risco de Torsades de Pointes."
      ],
      alert: "A fórmula de Bazett superestima o QTc em taquicardias e subestima em bradicardias extremas; sempre trace uma reta tangente na descida da onda T para achar o fim real do QT sem incluir a onda U!",
      concept: "Enquanto o QRS mede uma ativação muito rápida, a repolarização ventricular é um processo mais lento, delicado e altamente sensível à oferta de oxigênio, eletrólitos, temperatura e medicamentos.\n\nPor isso, o conjunto formado por Ponto J, Segmento ST, Onda T e Intervalo QT funciona como o sensor mais sensível do ECG tanto para isquemia aguda quanto para risco de morte súbita arrítmica.",
      physiology: "Durante o segmento ST, a maioria dos canais INa já se inativou e as correntes de entrada (ICaL) equilibram as de saída (IKr/IKs), mantendo diferença de potencial praticamente nula entre regiões saudáveis do ventrículo. A onda T surge quando a Fase 3 se instala heterogeneamente: primeiro no epicárdio (descida gradual inicial da onda T), depois no endocárdio e por último nas células M do miocárdio médio (retorno rápido à linha de base), explicando a assimetria característica da onda T fisiológica.\n\nComo o tempo de platô (Fase 2) encurta naturalmente quando a frequência cardíaca sobe (para preservar a diástole), o intervalo QT absoluto precisa ser normalizado pela frequência cardíaca usando o intervalo RR precedente em segundos (QTc = QT / √RR). Para medição fidedigna, escolhe-se a derivação com maior QT visível (frequentemente DII ou V5), estendendo a tangente da porção descendente mais íngreme da onda T até a linha de base.",
      reasoning: [
        "Passo 1 — Avaliar o Ponto J e a concavidade do ST: Medir o desnível comparado ao segmento PR/TP; supra convexo ou retificado sugere lesão aguda, enquanto supra côncavo difuso pode ser repolarização precoce ou pericardite.",
        "Passo 2 — Checar simetria da Onda T: Onda T normal é assimétrica; T apiculada e simétrica sugere hipercalemia ou isquemia hiperaguda, e T invertida simétrica sugere isquemia subepicárdica.",
        "Passo 3 — Calcular QTc em todo paciente sob risco: Usar QTc = QT / √RR especialmente com uso de macrolídeos, quinolonas, ondansetrona, haloperidol, amiodarona, hipocalemia ou hipomagnesemia."
      ],
      semiology: "Pacientes com síncope aos esforços, estresse emocional ou antecedente familiar de morte súbita jovem devem ter o QTc medido manualmente — um QTc > 480–500 ms confirma síndrome do QT longo mesmo na ausência de arritmias no momento da consulta.",
      example: "Idoso internado por pneumonia recebe azitromicina associada a haloperidol por delirium e ondansetrona para náuseas. O monitor exibe FC 60 bpm (RR = 1,0 s) e intervalo QT medido de 13,5 mm (540 ms). Raciocínio: Com RR = 1,0 s, QTc = 0,54 / √1 = 540 ms (risco crítico acima de 500 ms por somação de três bloqueadores da corrente repolarizadora IKr na Fase 3); é obrigatório suspender imediatamente os fármacos prolongadores de QT e manter MgSO₄ disponível pelo risco iminente de Torsades de Pointes.",
      glossary: [
        { term: "Ponto J", def: "Ponto de transição entre o término do complexo QRS e o início do segmento ST." },
        { term: "QTc (Bazett)", def: "Intervalo QT dividido pela raiz quadrada do intervalo RR em segundos para normalizar pela frequência cardíaca." },
        { term: "Onda T Assimétrica", def: "Morfologia fisiológica com ramo ascendente mais lento e descendente mais rápido devido ao gradiente transmural de repolarização." }
      ],
      sources: "ECG Fácil Hampton 10ª ed. · Diretriz SBC Laudos ECG (2022) · Braunwald 13ª ed.",
      flashcard: {
        front: "[Curso ECG 08/20] Como calcular o QTc pela fórmula de Bazett e qual o limiar considerado de alto risco para Torsades de Pointes?",
        back: "QTc = QT / √RR (com QT e RR em segundos). Valores de referência usuais: até 450 ms (homens) e 470 ms (mulheres); QTc ≥ 500 ms confere risco elevado de Torsades de Pointes.",
        tag: "Curso ECG · Aula 08"
      }
    },
    {
      week: 2,
      dayId: "d4",
      lessonNum: "Aula 09/20",
      id: "cardio_ecg_s2_d4",
      title: "Curso ECG · Aula 09/20: Sistema Hexaxial de Bailey e Cálculo Fisiológico do Eixo (SÂQRS)",
      tag: "Curso ECG · Módulo II",
      summary: "Como sobrepor Einthoven e Goldberger no círculo de 360° para localizar exatamente o eixo elétrico ventricular e entender os desvios para esquerda e direita.",
      bullets: [
        "Sistema Hexaxial de Bailey: translada os 6 eixos frontais para o mesmo centro — DI (0°), DII (+60°), aVF (+90°), DIII (+120°), aVR (−150°) e aVL (−30°).",
        "Faixa fisiológica do eixo do QRS (SÂQRS) no adulto: de −30° a +90° (apontando para a esquerda e para baixo em direção à massa dominante do VE).",
        "Método prático dos 2 quadrantes (DI e aVF): DI (+) e aVF (+) coloca o eixo entre 0° e +90° (sempre normal!); DI (−) e aVF (+) = Desvio para Direita (> +90°).",
        "Diferenciação na zona DI (+) e aVF (−): o eixo está entre 0° e −90°; basta olhar DII (+60°, cuja perpendicular é −30°): se DII for positivo → eixo entre 0° e −30° (normal); se DII for negativo → Desvio para Esquerda (< −30°).",
        "Método da perpendicularidade (precisão exata): encontre a derivação mais isodifásica no plano frontal — o eixo estará exatamente a 90° dela, apontando para o polo positivo das derivações concordantes."
      ],
      alert: "Um QRS negativo em aVF com DI positivo NÃO significa automaticamente desvio patológico para a esquerda: se DII ainda for positivo (R > S), o eixo está entre 0° e −30°, dentro da normalidade!",
      concept: "O Sistema Hexaxial de Bailey transforma seis linhas esparsas em um relógio trigonométrico perfeito de 30° em 30° ao redor do coração.\n\nCalcular o eixo em segundos não exige transferidor: basta combinar duas derivações perpendiculares (DI a 0° e aVF a +90°) e, quando necessário, checar DII (+60°) para separar o normal fisiológico de um hemibloqueio esquerdo.",
      physiology: "Ao alinhar DI (0°), DII (+60°), DIII (+120°) e as aumentadas aVR (−150°), aVL (−30°) e aVF (+90°) sobre um centro único, cada derivação possui uma linha perpendicular exata separada por 90°: DI é perpendicular a aVF; DII é perpendicular a aVL; e DIII é perpendicular a aVR.\n\nNo neonato normal, o ventrículo direito espesso puxa o eixo para a direita (> +90°). Conforme a pressão pulmonar cai após o nascimento e o VE hipertrofia fisiologicamente, o eixo migra progressivamente para baixo e esquerda (−30° a +90°).\n\nCondições que aumentam a massa de um ventrículo ou atrasam a ativação de uma parede deslocam o vetor médio na direção daquela região: assim, o Bloqueio Divisional Ântero-Superior (BDAS) atrasa a parede ântero-superior esquerda e puxa fortemente o eixo para além de −45°; já o TEP agudo, HVD ou DPOC/cor pulmonale empurram o vetor para a direita (> +90°).",
      reasoning: [
        "Passo 1 — Checar DI e aVF: Se ambos são predominantemente positivos, o eixo está entre 0° e +90° (eixo normal garantido).",
        "Passo 2 — Desempatar quadrante superior esquerdo (DI + / aVF −): Olhar DII: se DII for predominantemente negativo (padrão rS com S > r), o eixo ultrapassou −30°, caracterizando desvio para a esquerda.",
        "Passo 3 — Refinar pela isodifásica: Localizar a derivação frontal com R ≈ S e apontar 90° em direção à região positiva (ex.: se aVL em −30° é isodifásica e DII é positivo, o eixo exato é +60°)."
      ],
      semiology: "Desvio do eixo para a esquerda além de −45° com padrão rS em DII, DIII e aVF é a marca registrada do BDAS (comum na cardiomiopatia chagásica e isquêmica); desvio para a direita com padrão S1Q3T3 alerta para sobrecarga aguda de VD (TEP).",
      example: "Paciente com história de doença de Chagas realiza ECG mostrando QRS estreito (96 ms) com onda R dominante em DI e aVL (qR) e ondas S profundas em DII, DIII e aVF (rS com S > r). Raciocínio: DI positivo e aVF negativo situam o eixo no quadrante superior esquerdo; como DII também é predominantemente negativo, o vetor médio está além de −30° (de fato além de −45°, padrão de Bloqueio Divisional Ântero-Superior Esquerdo — BDAS).",
      glossary: [
        { term: "Sistema Hexaxial de Bailey", def: "Diagrama circular que reúne as 6 derivações dos membros em intervalos regulares de 30° no plano frontal." },
        { term: "SÂQRS Normal", def: "Vetor médio de despolarização ventricular situado entre −30° e +90° no adulto." },
        { term: "Regra da Perpendicular", def: "Quando o QRS é isodifásico em uma derivação frontal, o eixo elétrico está a 90° dela." }
      ],
      sources: "ECG Fácil Hampton 10ª ed. · Diretriz SBC Laudos ECG (2022) · Braunwald 13ª ed.",
      flashcard: {
        front: "[Curso ECG 09/20] Se DI é positivo e aVF é negativo no ECG, como saber rapidamente se o eixo é normal (−30° a 0°) ou desviado para a esquerda (< −30°)?",
        back: "Olhando a derivação DII (+60°, perpendicular a −30°): se DII for positivo (R > S), o eixo está entre 0° e −30° (normal); se DII for negativo (rS), o eixo está abaixo de −30° (desvio para a esquerda).",
        tag: "Curso ECG · Aula 09"
      }
    },
    {
      week: 2,
      dayId: "d5",
      lessonNum: "Aula 10/20",
      id: "cardio_ecg_s2_d5",
      title: "Curso ECG · Aula 10/20: Fisiologia das Sobrecargas Atriais (SAD/SAE), Hipertrofias e Padrão Strain",
      tag: "Curso ECG · Módulo II",
      summary: "Conectando hipertensão arterial e estenoses valvares às alterações do traçado: por que átrios dilatados alargam/apiculam a P e por que a HVE inverte a repolarização subendocárdica.",
      bullets: [
        "Sobrecarga Atrial Direita (SAD): aumento da massa/pressão do AD amplifica o 1º vetor da P → onda P alta e apiculada (> 2,5 mm em DII/DIII/aVF, 'P pulmonale', sem alargamento) e porção positiva > 1,5 mm em V1.",
        "Sobrecarga Atrial Esquerda (SAE): dilatação ou atraso do AE prolonga o 2º vetor → duração da P ≥ 120 ms, morfologia bífida com distância entre picos ≥ 40 ms em DII ('P mitrale') e Índice de Morris em V1 (fase negativa ≥ 1 mm × 1 mm).",
        "Hipertrofia Ventricular Esquerda (HVE): maior massa muscular amplia vetores para esquerda/trás → Sokolow-Lyon (S V1 + R V5/V6 ≥ 35 mm), Cornell (R aVL + S V3 > 28 mm♂ / > 20 mm♀) e Romhilt-Estes.",
        "Padrão Strain na HVE: sobrecarga sistólica severa causa isquemia relativa subendocárdica e prolongamento transmural do potencial de ação → infradesnivelamento assimétrico de ST (convexo para cima) + T invertida assimétrica em V5–V6/DI/aVL.",
        "Hipertrofia Ventricular Direita (HVD): vetor 2 passa a apontar para direita/frente → desvio de eixo > +90° com R > S em V1 e S persistente em V5–V6 (com ou sem strain em V1–V3)."
      ],
      alert: "Nunca confunda o padrão 'strain' (infra de ST + onda T assimétrica em V5–V6, com descenso lento e retorno rápido à linha de base) com isquemia subepicárdica primária (onda T invertida simétrica): a morfologia assimétrica traduz sobrecarga pressórica de HVE.",
      concept: "Cada câmara cardíaca responde à sobrecarga crônica de pressão ou volume remodelando sua geometria — e esse aumento de massa ou volume altera proporcionalmente a amplitude, duração e direção do dipolo correspondente.\n\nEssa aula fecha o Módulo II unindo diretamente os achados semiológicos da Semana 1 (HAS e rastreamento de LOA) à explicação biofísica do ECG.",
      physiology: "Nos átrios, de parede fina, a sobrecarga do átrio direito soma seu vetor precoce exatamente na fase inicial da onda P, aumentando sua altura vertical em DII ('P pulmonale', clássica do cor pulmonale e DPOC) sem aumentar a duração total. Já a sobrecarga do átrio esquerdo atrasa a ativação da porção final (posterior e esquerda), separando os dois picos atriais ('P mitrale', clássica da estenose mitral e HAS crônica) e aprofundando a deflexão negativa terminal em V1 (Índice de Morris).\n\nNo ventrículo esquerdo, a hipertrofia concêntrica induzida pela hipertensão arterial aumenta a espessura parietal e o volume de fibras ativadas, elevando as forças dirigidas para V5/V6/aVL (R alta) e se afastando de V1/V3 (S profunda). Quando a pressão diastólica final sobe e comprime os vasos subendocárdicos, o subendocárdio sofre retardo relativo de condução e altera a sequência de repolarização, gerando desnivelamento descendente assimétrico do ponto J/ST seguido de T invertida assimétrica ('padrão strain').",
      reasoning: [
        "Passo 1 — Analisar a onda P em DII e V1: P pontiaguda > 2,5 mm em DII indica SAD; P bífida ≥ 120 ms em DII ou índice de Morris negativo ≥ 1 mm² em V1 indica SAE.",
        "Passo 2 — Aplicar dois critérios independentes de HVE: Usar Sokolow-Lyon (S V1 + R V5/V6 ≥ 35 mm em adultos > 35 anos) e Cornell (R aVL + S V3 > 28 H / > 20 M), mais sensível em mulheres e obesos.",
        "Passo 3 — Diferenciar HVE simples de sobrecarga sistólica (Strain): Identificar infra de ST com T invertida assimétrica em derivações esquerdas, sinalizando maior risco cardiovascular."
      ],
      semiology: "Na avaliação inicial do paciente hipertenso (Semana 1), o achado de índice de Morris positivo frequentemente antecede os critérios de voltagem de HVE, denunciando disfunção diastólica precoce e aumento da pressão atrial esquerda.",
      example: "Mulher de 62 anos com HAS de longa data realiza ECG apresentando ritmo sinusal, onda P de 130 ms em DII com porção negativa profunda e larga em V1 (2 mm × 40 ms), além de R em aVL de 14 mm, S em V3 de 12 mm e infradesnivelamento assimétrico de ST com T invertida assimétrica em V5–V6. Raciocínio: Há Sobrecarga Atrial Esquerda (índice de Morris positivo) associada a Hipertrofia Ventricular Esquerda pelo critério de Cornell (14 + 12 = 26 mm, acima do corte feminino de 20 mm) com padrão Strain indicando sobrecarga sistólica crônica.",
      glossary: [
        { term: "Índice de Morris", def: "Critério de SAE definido por componente negativo terminal da onda P em V1 ≥ 1 mm de profundidade × ≥ 1 mm (40 ms) de duração." },
        { term: "Padrão Strain", def: "Alteração secundária da repolarização na HVE/HVD com infra de ST convexo e onda T assimétrica de ramo descendente lento." },
        { term: "Critério de Cornell", def: "Soma de R aVL + S V3 > 28 mm (homens) ou > 20 mm (mulheres) para diagnóstico de HVE." }
      ],
      sources: "Diretriz SBC Laudos ECG (2022) · DBHA SBC 2025 · ECG Fácil Hampton 10ª ed. · Braunwald 13ª ed.",
      flashcard: {
        front: "[Curso ECG 10/20] Qual a diferença morfológica e eletrofisiológica entre o padrão 'strain' da HVE e a isquemia subepicárdica primária na onda T?",
        back: "O padrão strain (sobrecarga sistólica na HVE) produz infra de ST com onda T invertida ASSIMÉTRICA (descida lenta e retorno rápido); já a isquemia subepicárdica primária produz onda T invertida SIMÉTRICA e pontiaguda.",
        tag: "Curso ECG · Aula 10"
      }
    },

    // ==================== SEMANA 3 · MÓDULO III ====================
    {
      week: 3,
      dayId: "d1",
      lessonNum: "Aula 11/20",
      id: "cardio_ecg_s3_d1",
      title: "Curso ECG · Aula 11/20: Eletrofisiologia da Isquemia — Canais K-ATP, T Hiperaguda e T Invertida",
      tag: "Curso ECG · Módulo III",
      summary: "Como a queda de ATP intracelular abre canais de potássio sensíveis a ATP (K-ATP), encurta ou atrasa a repolarização e produz a onda T hiperaguda nos minutos iniciais do IAM.",
      bullets: [
        "Resposta metabólica imediata à falta de O₂: ↓ ATP / ↑ ADP intracelular abre canais de K⁺ sensíveis ao ATP (K-ATP), promovendo saída rápida de K⁺ e acúmulo de K⁺ no espaço extracelular isquêmico.",
        "Isquemia Subendocárdica (fase hiperaguda do infarto / angina): a abertura precoce de K-ATP e alterações de condução geram grande gradiente no início da repolarização → Onda T apiculada, ampla, de base larga e SIMÉTRICA ('T hiperaguda'), frequentemente nos primeiros 5–30 minutos antes mesmo do supra de ST.",
        "Isquemia Subepicárdica / Transmural tardia: atraso ou heterogeneidade prolongada no epicárdio inverte o sentido transmural da repolarização (passa de endocárdio → epicárdio) → Onda T invertida e SIMÉTRICA.",
        "Diferenciação T hiperaguda vs Hipercalemia: a T da isquemia é ampla, de base larga e restrita a uma parede coronariana (com ST tendendo a subir); a da hipercalemia é fina ('em tenda', base estreita) e difusa.",
        "Síndrome de Wellens (suboclusão crítica proximal da DA): ondas T profundamente invertidas simétricas (Tipo B) ou bifásicas +/− (Tipo A) em V2–V3 em paciente já sem dor no momento do ECG."
      ],
      alert: "A onda T hiperaguda simétrica em derivações contíguas após dor torácica recente pode preceder o supradesnivelamento clássico de ST; repetir o ECG seriado a cada 10–15 minutos salva miocárdio.",
      concept: "No vocabulário eletrocardiográfico clássico (Escola Mexicana / SBC), 'isquemia' altera especificamente a onda T (repolarização), 'corrente de lesão' altera o segmento ST e 'necrose' origina a onda Q patológica.\n\nAntes mesmo de ocorrer morte celular, a queda abrupta de oxigênio modifica o metabolismo energético do cardiomiócito e altera o funcionamento de seus canais de potássio — deixando uma assinatura imediata na morfologia da onda T.",
      physiology: "Quando uma artéria coronária se oclui ou sofre estenose crítica sob estresse, o miocárdio muda rapidamente para metabolismo anaeróbico. A queda na razão ATP/ADP destrava os canais K-ATP da membrana celular, aumentando a condutância ao potássio e encurtando inicialmente o platô do potencial de ação nas fibras afetadas, além de acumular K⁺ extracelular localmente por menor perfusão de lavagem.\n\nNas fases hiperagudas da isquemia subendocárdica, a discrepância precoce entre o potencial de ação isquêmico e o tecido vizinho amplifica o vetor de repolarização direcionado à parede afetada, originando a onda T hiperaguda de grande amplitude e base alargada. Já quando a isquemia atinge o subepicárdio ou evolui em estágio subagudo/crônico, o atraso na repolarização epicárdica inverte a direção habitual (endocárdio repolariza antes do epicárdio), dirigindo o vetor da onda T para longe do eletrodo explorador e gerando a onda T invertida e simétrica.",
      reasoning: [
        "Passo 1 — Avaliar simetria e território da Onda T: Onda T alta, simétrica e de base larga em V1–V4 após início da dor deve acender alerta máximo para oclusão coronariana hiperaguda.",
        "Passo 2 — Seriar ECGs em curtos intervalos: Em pacientes sintomáticos com T hiperaguda ou infra discreto, repetir o traçado em 10–15 min para flagrar a transição para supra de ST.",
        "Passo 3 — Reconhecer o padrão de Wellens em dor resolvida: Onda T bifásica (+/−) ou invertida profunda simétrica em V2–V3 sem dor ativa contraindicaria teste ergométrico e exige estratificação invasiva precoce."
      ],
      semiology: "Nunca libere um paciente com história de angina que chega já sem dor ao PS e traz ondas T bifásicas ou invertidas simétricas em V2–V4: o padrão de Wellens indica suboclusão crítica proximal da descendente anterior com altíssimo risco de IAMCSST extenso nos próximos dias.",
      example: "Homem de 58 anos chega com dor opressiva retroesternal iniciada há 20 minutos; o ECG inicial não mostra supra evidente de ST, mas chama atenção ondas T gigantes, amplas e simétricas em V2–V4. Novo ECG repetido 12 minutos depois já mostra supradesnivelamento de ST de 3,5 mm em V1–V4. Raciocínio: As ondas T hiperagudas representam a alteração eletrofisiológica mais precoce da isquemia subendocárdica/transmural pela abertura de canais K-ATP e acúmulo local de K⁺, precedendo a corrente de lesão franca do segmento ST.",
      glossary: [
        { term: "Canais K-ATP", def: "Canais de potássio ativados pela queda de ATP intracelular durante isquemia aguda, modulando a duração do potencial de ação." },
        { term: "Onda T Hiperaguda", def: "Onda T apiculada, ampla e de base larga nos minutos iniciais da oclusão coronariana antes do supra de ST." },
        { term: "Padrão de Wellens", def: "Onda T bifásica (+/−) ou invertida profunda simétrica em V2–V3 fora da crise anginosa indicando lesão crítica de DA proximal." }
      ],
      sources: "Braunwald 13ª ed. · ECG Fácil Hampton 10ª ed. · Diretriz SBC Laudos ECG · SOCESP 4ª ed.",
      flashcard: {
        front: "[Curso ECG 11/20] Qual canal iônico responde à queda de ATP nos minutos iniciais da isquemia miocárdica e qual é a primeira alteração visível no ECG?",
        back: "Abertura dos canais de K⁺ sensíveis ao ATP (K-ATP) com acúmulo local de K⁺ extracelular; a alteração eletrocardiográfica mais precoce costuma ser a Onda T hiperaguda (ampla, simétrica e de base larga), precedendo o supra de ST.",
        tag: "Curso ECG · Aula 11"
      }
    },
    {
      week: 3,
      dayId: "d2",
      lessonNum: "Aula 12/20",
      id: "cardio_ecg_s3_d2",
      title: "Curso ECG · Aula 12/20: Corrente de Lesão Diastólica e Sistólica — Gênese do Supra/Infra de ST",
      tag: "Curso ECG · Módulo III",
      summary: "A explicação biofísica completa de por que a lesão transmural eleva o segmento ST na parede afetada e o deprime nas derivações opostas (imagem em espelho).",
      bullets: [
        "Origem da Corrente de Lesão Diastólica: células lesadas perdem ATP, não sustentam a bomba Na⁺/K⁺ e ficam parcialmente despolarizadas na Fase 4 (~−60 mV em vez de −90 mV).",
        "Efeito no registro diastólico: na Fase 4, a área lesada é negativa externamente frente ao tecido sadio positivo → cria um vetor que aponta PARA LONGE da zona lesada, rebaixando a linha de base (TP) nas derivações sobre a lesão; quando o QRS chega e despolariza tudo igualmente (0 mV), o ST parece 'subir' relativamente (Supra de ST).",
        "Corrente de Lesão Sistólica (Fase 2): na área lesada o potencial de ação fica mais curto e menos positivo (+10 mV vs +25 mV sadio); durante o platô, o exterior da área lesada fica mais positivo, gerando vetor sistólico verdadeiro apontando PARA o eletrodo sobre a lesão.",
        "Soma dos dois mecanismos: tanto na lesão transmural/subepicárdica quanto no eletrodo oposto (imagem em espelho, como infra em aVL no IAM inferior), o eletrodo sobre o infarto vê Supra de ST e o eletrodo oposto vê Infra recíproco.",
        "Lesão Subendocárdica (SCASSST): a corrente aponta do subendocárdio lesado para fora em direção ao endocárdio/cavidade, afastando-se dos eletrodos superficiais → Infradesnivelamento de ST horizontal ou descendente ≥ 0,5 mm."
      ],
      alert: "Infra de ST isolado em V1–V3 com onda R alta pode não ser 'isquemia anterior simples', mas sim a imagem em espelho de um IAMCSST de parede posterior (dorsal) — faça sempre V7, V8 e V9!",
      concept: "Um dos fenômenos mais curiosos da eletrocardiografia é entender que grande parte do supradesnivelamento do segmento ST não acontece 'acima do zero', mas sim porque a linha isoelétrica basal (segmento TP) afundou durante a diástole — e o ECG usa filtros que reposicionam essa linha.\n\nDominar as correntes de lesão diastólica e sistólica explica instantaneamente por que o supra de ST localiza exatamente a parede ocluída e por que nasce a imagem recíproca em espelho.",
      physiology: "No miocárdio gravemente isquêmico (corrente de lesão), a depleção energética impede a manutenção plena do gradiente transmembrana em repouso. Enquanto células saudáveis mantêm −90 mV, a zona lesada permanece em −60 mV (despolarização diastólica parcial). Forma-se um dipolo contínuo durante toda a diástole: o eletrodo posicionado sobre a zona lesada enxerga um polo relativo negativo, empurrando o traçado do segmento TP para baixo. Ao disparar a sístole (Fase 2), tanto o tecido sadio quanto o lesado atingem potencial semelhante próximo a 0/+10 mV, cessando o dipolo diastólico e fazendo o estilete retornar ao zero real — que, comparado ao TP deprimido pelo equipamento AC, aparece como supradesnivelamento do segmento ST.\n\nSimultaneamente, como a célula lesada tem menor influxo de Ca²⁺ e abertura de K-ATP, sua Fase 2 (platô) é menos positiva (+10 mV vs +25 mV), gerando uma corrente de lesão sistólica ativa voltada para o epicárdio lesado. Um eletrodo colocado exatamente do lado oposto do coração (180°) recebe a cauda de ambos os vetores e registra um infradesnivelamento recíproco espelhado.",
      reasoning: [
        "Passo 1 — Confirmar critérios numéricos do Supra de ST no Ponto J: ≥ 1 mm em duas derivações contíguas (ou em V2–V3: ≥ 2,0 mm H ≥ 40a; ≥ 2,5 mm H < 40a; ≥ 1,5 mm M) em relação ao segmento PR.",
        "Passo 2 — Procurar imagem em espelho (alteração recíproca): Encontrar infra de ST em DI/aVL diante de supra em DII/DIII/aVF reforça fortemente IAMCSST inferior e descarta pericardite ou repolarização precoce.",
        "Passo 3 — Investigar territórios 'cegos' (VD e Posterior): Se há supra inferior (DII/DIII/aVF), rodar V3R–V4R; se há infra em V1–V3, rodar V7–V9 em busca de supra ≥ 0,5 mm."
      ],
      semiology: "Na pericardite aguda, a inflamação é superficial (epicárdica) e difusa, não respeita território coronariano e NÃO gera imagem em espelho (exceto em aVR/V1), mantendo concavidade superior de ST e frequentemente causando infra de PR.",
      example: "Paciente com dor torácica sudoreica há 40 minutos apresenta supradesnivelamento de ST de 3 mm em DII, DIII e aVF, infradesnivelamento de ST de 2 mm em DI e aVL, além de infradesnivelamento de ST de 2,5 mm em V1–V3. Raciocínio: Há IAMCSST inferior associado à imagem recíproca em espelho em DI/aVL; além disso, o infra proeminente em V1–V3 exige derivação V7–V9, pois costuma traduzir corrente de lesão transmural posterior vista do lado oposto.",
      glossary: [
        { term: "Corrente de Lesão Diastólica", def: "Fluxo elétrico na Fase 4 decorrente da despolarização parcial de repouso da zona lesada que desloca a linha de base." },
        { term: "Corrente de Lesão Sistólica", def: "Gradiente elétrico na Fase 2 gerado pela repolarização precoce e platô menor da área lesada." },
        { term: "Imagem em Espelho", def: "Infradesnivelamento recíproco registrado por eletrodos opostos ao vetor de supradesnivelamento transmural." }
      ],
      sources: "Guyton & Hall 15ª ed. (Cap. 12) · Braunwald 13ª ed. · ECG Fácil Hampton 10ª ed. · SBC",
      flashcard: {
        front: "[Curso ECG 12/20] Qual a diferença clínica fundamental entre supra de ST por IAMCSST e por Pericardite Aguda no que tange às correntes de lesão?",
        back: "No IAMCSST o supra segue território coronariano específico, tende a ser convexo e produz imagem recíproca em espelho (infra em derivações opostas); na pericardite é difuso, côncavo ('em sela'), com infra de PR e sem imagem em espelho nas derivações esquerdas.",
        tag: "Curso ECG · Aula 12"
      }
    },
    {
      week: 3,
      dayId: "d3",
      lessonNum: "Aula 13/20",
      id: "cardio_ecg_s3_d3",
      title: "Curso ECG · Aula 13/20: Necrose Elétrica (Onda Q Patológica) e Evolução Cronológica do IAM",
      tag: "Curso ECG · Módulo III",
      summary: "Por que o tecido necrótico funciona como uma 'janela elétrica' que deixa vazar o vetor da parede oposta e a linha do tempo do ECG desde os minutos iniciais até a fibrose.",
      bullets: [
        "Teoria da Janela Elétrica (Wilson): tecido infartado necrótico torna-se eletricamente inerte (não gera forças positivas para o eletrodo local), permitindo que o eletrodo 'enxergue através da janela' os vetores da parede ventricular oposta se afastando → Onda Q patológica.",
        "Critérios SBC de Onda Q patológica: duração ≥ 40 ms (1 mm) e/ou amplitude ≥ 25% do complexo R subsequente, presentes em ≥ 2 derivações contíguas.",
        "Evolução cronológica clássica do IAMCSST: (1) Minutos: T hiperaguda → (2) Minutos/Horas: Supra de ST convexo → (3) Horas/Dias: Surgimento de onda Q + queda gradual do ST + inversão simétrica de T → (4) Semanas/Crônico: ST isoelétrico, Q residual persistente (cicatriz elétrica).",
        "Significado da persistência crônica de Supra de ST (> 3–4 semanas após IAM): após reperfusão bem-sucedida o ST normaliza em dias; supra persistente com ondas Q sugere formação de aneurisma ventricular esquerdo (discinesia).",
        "Infarto prévio não Q (subendocárdico / reperfusão muito precoce): quando a necrose não é transmural ou a artéria é aberta a tempo, o músculo epicárdico restante ainda gera R, não formando Q patológica."
      ],
      alert: "Ondas Q isoladas em DIII (que somem ou diminuem em inspiração profunda) ou pequenas ondas q (< 40 ms) em DI/aVL/V5–V6 são fisiológicas (Vetor 1 septal) — nunca rotule como área eletricamente inativa sem confirmar critérios e contiguidade!",
      concept: "Quando um segmento da parede ventricular sofre necrose, ele perde a capacidade de despolarizar e contribuir para a somatória elétrica local. Em vez de criar uma força nova, sua ausência cria uma 'falta de vetor' naquela direção.\n\nAcompanhar a sequência cronológica do IAM ao longo de horas e dias permite estimar em quanto tempo o músculo foi privado de sangue e verificar se a reperfusão coronariana teve sucesso elétrico.",
      physiology: "Em um ventrículo esquerdo íntegro, a despolarização radial do endocárdio para o epicárdio gera um vetor positivo em direção ao eletrodo sobrejacente (produzindo uma onda R), cancelando o vetor concomitante que caminha pela parede oposta.\n\nQuando uma área transmural necrosa e fibrosa, ela não produz mais potencial de ação nem força positiva inicial. O eletrodo posicionado exatamente sobre essa parede passa a registrar sem oposição o vetor da parede saudável oposta se afastando dele (fenômeno de 'janela elétrica'). Esse afastamento inicial grava uma deflexão negativa inicial larga e profunda — a onda Q patológica (ou complexo QS se toda a espessura parietal não gerar positividade).\n\nCom a reperfusão rápida (angioplastia primária ou fibrinólise eficaz), espera-se queda ≥ 50% do supradesnivelamento de ST dentro de 60 a 90 minutos ('critério de reperfusão'), redução do tamanho final da onda Q e inversão precoce e benigna da onda T.",
      reasoning: [
        "Passo 1 — Diferenciar Q patológica de q septal: Verificar largura (≥ 40 ms), profundidade (≥ 25% do R) e presença em ≥ 2 derivações contíguas da mesma parede.",
        "Passo 2 — Estagiar o tempo do evento pela evolução elétrica: Supra de ST sem Q + T alta = fase hiperaguda/aguda precoce (máximo potencial de salvamento miocárdico); Q formada + ST descendo + T invertida = infarto em evolução tardia; Q + ST isoelétrico = fibrose antiga.",
        "Passo 3 — Checar critério de sucesso após trombólise: Avaliar redução de ≥ 50% do supra de ST na derivação de maior amplitude 60–90 minutos pós-fibrinolítico."
      ],
      semiology: "No paciente pós-IAM em seguimento ambulatorial (Semana 4 — IC), a presença de supra de ST persistente associado a complexos QS em V1–V4 semanas após o evento agudo sugere aneurisma de ponta de VE e maior risco de trombo mural e arritmias.",
      example: "Paciente com IAMCSST anterior recebe tenecteplase na UPA com 90 minutos de dor. Antes da medicação havia supra de 5 mm em V2–V4 sem ondas Q; 60 minutos após a lise a dor cessou e o ECG mostrou supra reduzido para 1,5 mm, além de surgimento transitório de ritmo idioventricular acelerado (RIVA). Raciocínio: A queda superior a 50% da elevação de ST somada ao RIVA configura critério eletrofisiológico clássico de reperfusão coronariana eficaz com salvamento miocárdico.",
      glossary: [
        { term: "Janela Elétrica (Wilson)", def: "Mecanismo pelo qual a necrose inativa permite ao eletrodo captar a despolarização da parede oposta como onda Q patológica." },
        { term: "Onda Q Patológica", def: "Deflexão negativa inicial ≥ 40 ms de largura ou ≥ 25% da amplitude de R em duas ou mais derivações contíguas." },
        { term: "Critério de Reperfusão ECG", def: "Queda ≥ 50% na amplitude do supradesnivelamento do ST em 60–90 minutos após terapia fibrinolítica." }
      ],
      sources: "ECG Fácil Hampton 10ª ed. · Braunwald 13ª ed. · Diretriz SBC Laudos ECG (2022)",
      flashcard: {
        front: "[Curso ECG 13/20] Qual a explicação eletrofisiológica da onda Q patológica no IAM e qual achado sugere aneurisma de VE semanas após o infarto?",
        back: "O tecido necrótico eletricamente inerte funciona como 'janela elétrica' permitindo captar o vetor da parede saudável oposta se afastando (Q ≥ 40 ms ou ≥ 25% do R). Supra de ST persistente > 3–4 semanas junto com Q sugere aneurisma ventricular.",
        tag: "Curso ECG · Aula 13"
      }
    },
    {
      week: 3,
      dayId: "d4",
      lessonNum: "Aula 14/20",
      id: "cardio_ecg_s3_d4",
      title: "Curso ECG · Aula 14/20: Fisiologia dos Bloqueios de Ramo (BRD, BRE, Sgarbossa) e Hemibloqueios",
      tag: "Curso ECG · Módulo III",
      summary: "Como a interrupção de um ramo altera a sequência de ativação septal e parietal, explica os entalhes em V1/V6 e mascara o diagnóstico de IAM (critérios de Sgarbossa).",
      bullets: [
        "Princípio comum aos bloqueios completos de ramo: a corrente elétrica desce normalmente pelo ramo sadio e atravessa o miocárdio contralateral lentamente célula-a-célula (sem usar Purkinje do lado bloqueado), prolongando QRS ≥ 120 ms.",
        "Bloqueio de Ramo Direito (BRD): septo ativa normalmente (esq → dir, rS preservado inicial); VE ativa normalmente; por último o impulso cruza para o VD (vetor tardio para direita e frente) → padrão rSR' ('orelha de coelho') em V1–V2 + onda S larga e empastada em DI e V5–V6.",
        "Bloqueio de Ramo Esquerdo (BRE): altera DESDE O INÍCIO do QRS porque o septo passa a ser ativado da direita para a esquerda! Desaparecem ondas 'q' em DI/V5–V6; surge onda R larga monofásica e entalhada em DI/aVL/V5–V6 + rS/QS largo em V1–V2.",
        "Regra da Discordância Apropriada no BRE: como a ativação e repolarização estão invertidas, é fisiológico que ST e T apontem no sentido OPOSTO ao QRS terminal (ex.: discreto supra em V1–V2 com QRS negativo e infra em V5–V6 com R alta).",
        "Critérios de Sgarbossa modificados no BRE/Marcapasso: supra de ST CONCORDANTE ≥ 1 mm com QRS positivo (5 pts), infra concordante ≥ 1 mm em V1–V3 (3 pts) ou supra discordante > 25% da amplitude da onda S anterior."
      ],
      alert: "Todo BRE NOVO (ou presumivelmente novo) em paciente com dor torácica aguda típica é equivalente de urgência coronariana e exige aplicação imediata dos critérios de Sgarbossa modificados para não atrasar a reperfusão!",
      concept: "O complexo QRS normal é estreito (< 120 ms) porque a rede elétrica se divide em dois 'trens-bala' paralelos — o ramo direito e o ramo esquerdo (este subdividido em fascículos ântero-superior e póstero-inferior).\n\nQuando um desses cabos sofre lesão, o lado bloqueado não fica parado: ele é alcançado com atraso pelo impulso vizinho caminhando de miócito em miócito. Entender qual lado atrasou torna impossível confundir BRD com BRE.",
      physiology: "No BRD completo, o ramo esquerdo permanece intacto. Portanto, os primeiros 40 ms do QRS (ativação septal esquerda→direita e ativação do VE) são perfeitamente normais. Somente na segunda metade do QRS percebe-se a ativação tardia do ventrículo direito se dirigindo lentamente para a direita e para a frente — exatamente em direção a V1 (gerando a segunda positividade R', padrão rSR') e se afastando de V6 e DI (gerando onda S alargada > 40 ms).\n\nJá no BRE completo, a ativação inicial do septo é perdida pelo lado esquerdo e ocorre exclusivamente a partir do ramo direito, invertendo o Vetor 1 (agora aponta da direita para a esquerda). Por isso, somem as pequenas ondas q septais em V5–V6 e todo o complexo em derivações esquerdas fica monofásico e alargado (R pura com topo em platô/entalhado), seguido pelo atraso da parede lateral esquerda. Essa profunda lentificação invertida altera secundariamente a repolarização: segmentos ST e ondas T adotam polaridade oposta ao componente final do QRS ('discordância apropriada'). Quando um infarto agudo sobrepõe sua corrente de lesão ao BRE, rompe essa regra e cria supradesnivelamento concordante ou excessivamente discordante (Sgarbossa / Smith).",
      reasoning: [
        "Passo 1 — Confirmar QRS ≥ 120 ms e olhar V1 + V6: Se o vetor terminal (últimos 40 ms) vai para frente/direita (rSR' em V1 e S empastada em V6) = BRD; se vai para esquerda/trás (QS/rS em V1 e R larga monofásica em V6 sem q) = BRE.",
        "Passo 2 — Identificar hemibloqueios se QRS < 120 ms: BDAS desvia eixo além de −45° (qR DI/aVL + rS DII/DIII/aVF); BDPI desvia eixo além de +90° (rS DI/aVL + qR DII/DIII/aVF).",
        "Passo 3 — Aplicar Sgarbossa modificado em dor torácica com BRE: Verificar concordância de ST/QRS (≥ 1 mm) ou razão ST/S ≤ −0,25 (supra discordante > 25% da profundidade de S)."
      ],
      semiology: "No paciente com insuficiência cardíaca (Semana 4), o BRE completo com QRS ≥ 150 ms e FEVE ≤ 35% causa grave dissincronia mecânica entre o septo e a parede lateral do VE, sendo a indicação principal da Terapia de Ressincronização Cardíaca (marcapasso biventricular).",
      example: "Homem de 69 anos chega com dor precordial típica há 1 hora e ECG prévio de arquivo com ritmo sinusal e BRE conhecido (QRS 144 ms, V1 com QS de 20 mm e discreto supra basal de 1,5 mm). O ECG atual na dor mantém o BRE, porém V2 agora exibe supra de ST de 6 mm diante de onda S de 16 mm, além de supra de ST de 2 mm em V5 (mesmo sentido positivo de R). Raciocínio: Há preenchimento dos critérios de Sgarbossa modificados tanto pelo critério concordante em V5 (≥ 1 mm na mesma direção do QRS positivo) quanto pela razão discordante ST/S em V2 (6/16 = 37,5%, superior a 25%), indicando IAMCSST em vigência de BRE e necessidade de reperfusão imediata.",
      glossary: [
        { term: "BRD (Bloqueio Ramo Direito)", def: "QRS ≥ 120 ms com rSR' em V1–V2 e onda S empastada em DI e V5–V6." },
        { term: "BRE (Bloqueio Ramo Esquerdo)", def: "QRS ≥ 120 ms com ausência de q septal e R monofásica entalhada em DI/aVL/V5–V6 mais rS/QS em V1." },
        { term: "Critérios de Sgarbossa", def: "Regras baseadas em concordância ST-QRS ou desproporção > 25% para identificar IAMCSST na presença de BRE." }
      ],
      sources: "ECG Fácil Hampton 10ª ed. · Diretriz SBC Laudos ECG · Braunwald 13ª ed. · SOCESP 4ª ed.",
      flashcard: {
        front: "[Curso ECG 14/20] Como os bloqueios de ramo alteram o traçado inicial de V6 e como identificar IAMCSST na presença de BRE?",
        back: "No BRD o septo ativa normal (mantém q inicial e gera S empastada tardia em V6 + rSR' em V1); no BRE o septo inverte (some q em V6, surgindo R larga entalhada). Identifica-se IAMCSST no BRE pelos critérios de Sgarbossa modificados (supra concordante ≥ 1 mm, infra concordante V1–V3 ≥ 1 mm ou supra discordante > 25% da onda S).",
        tag: "Curso ECG · Aula 14"
      }
    },
    {
      week: 3,
      dayId: "d5",
      lessonNum: "Aula 15/20",
      id: "cardio_ecg_s3_d5",
      title: "Curso ECG · Aula 15/20: Fisiologia dos Bloqueios Atrioventriculares (BAV 1º, 2º Mobitz I/II e 3º Grau)",
      tag: "Curso ECG · Módulo III",
      summary: "Diferenciando bloqueios nodais (benignos/responsivos à atropina) de bloqueios infra-hissianos (degeneração do sistema His-Purkinje com alto risco de assistolia).",
      bullets: [
        "Localização anatômica decide o prognóstico: bloqueio no Nó AV (condução decremental, QRS estreito, responde à atropina) vs bloqueio no Feixe de His / ramos (fenômeno 'tudo ou nada', frequentemente QRS largo, NÃO responde à atropina).",
        "BAV de 1º grau: todas as ondas P conduzem (relação 1:1), mas o intervalo PR é fixo e prolongado (> 200 ms); usualmente nodal e benigno.",
        "BAV de 2º grau Mobitz I (Wenckebach): prolongamento progressivo do intervalo PR (em incrementos menores — o RR até encurta!) até uma onda P ser bloqueada; típico do Nó AV (vagal, betabloqueador, IAM inferior).",
        "BAV de 2º grau Mobitz II: intervalo PR permanece rigorosamente FIXO antes e depois da falha súbita de condução de uma onda P; quase sempre infra-hissiano com indicação formal de marcapasso definitivo.",
        "BAV de 3º grau (BAVT — Total): dissociação AV completa (Nenhuma onda P conduz ao ventrículo; PP constante mais rápido que RR constante do ritmo de escape juncional ou ventricular)."
      ],
      alert: "BAV de 2º grau 2:1 (uma P conduzida, uma P bloqueada alternadamente) impede ver aumento progressivo de PR: olhe o QRS (estreito favorece nodal/Mobitz I; largo favorece infra-hissiano/Mobitz II) e acompanhe trechos mais longos!",
      concept: "O Nó AV possui uma propriedade chamada condução decremental: quanto mais rápido ou estressado o estímulo chega, mais lento ele conduz antes de falhar. Já o Feixe de His funciona no regime 'tudo ou nada': conduz na velocidade total ou falha abruptamente sem aviso.\n\nEssa diferença biofísica simples separa o BAV benigno que observa ou trata a causa reversível daquele que exige implante urgente de marcapasso.",
      physiology: "Na condução decremental do Nó AV (dependente de ICaL), estímulos repetidos vão deixando canais lentos de cálcio progressivamente refratários, aumentando o tempo necessário para alcançar o limiar a cada batimento (alargamento do PR no Mobitz I) até que uma onda P falha inteiramente em atravessar o nó; essa pausa dá tempo suficiente para os canais ICaL se recuperarem, fazendo o próximo PR voltar ao valor mais curto.\n\nNo sistema His-Purkinje (canais rápidos INa), quando há fibrose degenerativa ou isquemia do território anterior (DA), a condução falha abruptamente sem prolongamento prévio do PR (Mobitz II). Caso a condução se rompa por completo em qualquer nível, configura-se o BAV Total (3º grau): átrios batem em ritmo sinusal rápido e os ventrículos são salvos por um foco de escape abaixo do bloqueio — juncional (QRS estreito, 40–60 bpm) se o bloqueio for nodal, ou idioventricular (QRS largo, 20–40 bpm) se o bloqueio for infra-hissiano. Lembre que na isquemia inferior (CD, que irriga o Nó AV em 90%) os BAVs costumam ser transitórios e responsivos à atropina; na isquemia anterior extensa (DA, que irriga o septo/ramos) indicam lesão maciça e mau prognóstico.",
      reasoning: [
        "Passo 1 — Checar relação entre ondas P e QRS: Toda P gera um QRS? Se sim e PR > 200 ms = BAV 1º grau; se algumas P falham = BAV 2º grau; se não há qualquer relação (PP regular ≠ RR regular) = BAV 3º grau.",
        "Passo 2 — Comparar intervalos PR antes e após P bloqueada (no 2º grau): PR crescente e pós-pausa menor = Mobitz I; PR exatamente igual antes e depois da falha = Mobitz II.",
        "Passo 3 — Conferir frequência e largura do QRS do escape (no BAVT): Escape estreito ~45–55 bpm aponta nível nodal/His alto; escape largo < 40 bpm sinaliza instabilidade e urgência para marcapasso transcutâneo/transvenoso."
      ],
      semiology: "Dissociação AV no BAVT gera achado clássico no exame físico cardiovascular: ondas 'a' em canhão irregulares no pulso venoso jugular (contração atrial contra valva tricúspide fechada) e variação aleatória da intensidade da primeira bulha (B1).",
      example: "Paciente de 74 anos com tonturas e pré-síncope traz ECG mostrando ondas P regulares em 84 bpm, acompanhadas de ritmo ventricular regular independente a 36 bpm com complexo QRS largo (152 ms) e ausência de relação fixa entre P e QRS (intervalos PR totalmente variáveis). Raciocínio: Trata-se de Bloqueio Atrioventricular Total (3º grau) com escape ventricular largo de baixa frequência (< 40 bpm), indicando bloqueio infra-hissiano grave com necessidade de monitorização, marcapasso provisório se sintomático e implante de marcapasso definitivo.",
      glossary: [
        { term: "Condução Decremental", def: "Retardo progressivo da propagação elétrica no Nó AV típico do fenômeno de Wenckebach (Mobitz I)." },
        { term: "BAV Mobitz II", def: "Falha intermitente de condução P→QRS com intervalo PR constante, indicativa de lesão infra-hissiana de alto risco." },
        { term: "Dissociação AV (BAVT)", def: "Independência total entre atividade elétrica atrial e escape ventricular abaixo do nível de bloqueio." }
      ],
      sources: "Braunwald 13ª ed. · ECG Fácil Hampton 10ª ed. · Diretrizes SBC / SOCESP 4ª ed.",
      flashcard: {
        front: "[Curso ECG 15/20] Qual a base fisiológica que diferencia BAV 2º grau Mobitz I (Wenckebach) de Mobitz II e muda o tratamento?",
        back: "Mobitz I ocorre no Nó AV por condução decremental (ICaL), alongando progressivamente o PR até falhar — geralmente benigno e responsivo à atropina. Mobitz II ocorre no His-Purkinje (INa 'tudo ou nada'), bloqueando subitamente com PR fixo — alto risco de BAVT/assistolia, exigindo marcapasso definitivo.",
        tag: "Curso ECG · Aula 15"
      }
    },

    // ==================== SEMANA 4 · MÓDULO IV ====================
    {
      week: 4,
      dayId: "d1",
      lessonNum: "Aula 16/20",
      id: "cardio_ecg_s4_d1",
      title: "Curso ECG · Aula 16/20: Mecanismos Celulares das Arritmias — Automaticidade, EAD/DAD e Reentrada",
      tag: "Curso ECG · Módulo IV",
      summary: "As três origens de todas as taquiarritmias humanas e as três condições obrigatórias que sustentam um circuito elétrico de reentrada.",
      bullets: [
        "1. Automaticidade Anormal (Aumento da Fase 4): células contráteis atriais/ventriculares despolarizadas (isquemia, hipocalemia, catecolaminas) adquirem despolarização diastólica espontânea e disparam ritmos ectópicos (ex.: taquicardia atrial multifocal, RIVA pós-reperfusão).",
        "2. Atividade Deflagrada — Pós-potenciais Precoces (EAD): oscilações antes do fim da repolarização (Fases 2 ou 3) desencadeadas por QT longo / bradicardia (reativação de ICaL → Torsades de Pointes).",
        "3. Atividade Deflagrada — Pós-potenciais Tardios (DAD): oscilações na Fase 4 após repolarização completa causadas por sobrecarga intracelular de Ca²⁺ (ex.: intoxicação digitálica, excesso adrenérgico).",
        "4. Reentrada (Mecanismo #1 da clínica — > 85% das taquiarritmias): ocorre em circuito anatômico (via acessória, cicatriz de IAM) ou funcional (FA), exigindo 3 pré-requisitos.",
        "Tríade obrigatória da Reentrada: (a) duas vias paralelas com propriedades elétricas distintas, (b) bloqueio UNIDIRECIONAL em uma das vias (geralmente a de período refratário maior) e (c) condução suficientemente LENTA na via alternativa para dar tempo de o ponto bloqueado recuperar a excitabilidade."
      ],
      alert: "Fármacos antiarrítmicos podem paradoxalmente virar pró-arrítmicos ao bloquear parcialmente a condução ou prolongar o QT (gerando EAD/Torsades ou facilitando reentrada em cicatrizes isquêmicas).",
      concept: "Toda taquiarritmia que aparece no ECG — da taquicardia benigna de um jovem até a fibrilação ventricular em sala de emergência — nasce de apenas um entre três fenômenos celulares: um foco que começa a disparar sozinho (automaticidade), um 'eco' elétrico ligado ao cálcio ou ao platô (atividade deflagrada) ou uma corrente circulando em roda sem fim (reentrada).\n\nIdentificar o mecanismo por trás do traçado explica por que algumas arritmias respondem à adenosina/choque e outras só cedem após corrigir QT, magnésio ou isquemia.",
      physiology: "Na automaticidade aumentada, a entrada contínua de cátions ou elevação do potencial de repouso encurta o tempo até o limiar, gerando uma aceleração gradual ('aquecimento' / warm-up). Na atividade deflagrada por EAD, o atraso prolongado das Fases 2–3 permite que canais de cálcio (ICaL) se recuperem ainda em voltagem positiva e reabram subitamente, gerando novo pico. Já nos DAD, a inibição da bomba Na⁺/K⁺ (por digoxina) ou hiperativação adrenérgica sobrecarrega o retículo sarcoplasmático de Ca²⁺, ativando o trocador Na⁺/Ca²⁺ (entra 3 Na⁺ / sai 1 Ca²⁺) — corrente líquida positiva que alcança o limiar após a Fase 3.\n\nPor sua vez, a reentrada não precisa de um foco disparando repetidamente: um único batimento prematuro encontra uma via rápida em período refratário (bloqueio unidirecional), desvia pela via lenta, retorna retrogradamente pela via rápida já recuperada e perpetua o circuito circular (sendo altamente sensível à cardioversão sincronizada ou interrupção em um elo crítico do circuito).",
      reasoning: [
        "Passo 1 — Observar início e término da taquicardia: Início e fim súbitos com FC fixa apontam para Reentrada (responde bem a manobra vagal/adenosina ou cardioversão); aceleração gradual ('warm-up') sugere Automaticidade.",
        "Passo 2 — Checar intervalo QT e fármacos basais: Arritmia polimórfica após pausa longa + QT prolongado denuncia EAD (Torsades → Sulfato de Magnésio + elevar FC, NÃO dar amiodarona).",
        "Passo 3 — Avaliar sobrecarga de Ca²⁺ / digoxina: Taquicardia atrial com bloqueio AV ou TV bidirecional em usuário de digoxina aponta DAD por intoxicação digitálica."
      ],
      semiology: "A cardioversão elétrica sincronizada funciona 'resetando' simultaneamente todo o miocárdio para o período refratário absoluto, extinguindo circuitos de reentrada instantaneamente; por outro lado, arritmias puramente automáticas (como taquicardia sinusal ou multifocal do DPOC) retornam imediatamente após o choque porque o estímulo metabólico basal continua lá.",
      example: "Paciente com insuficiência cardíaca crônica em uso de digoxina e furosemida chega desidratada e hipocalêmica (K⁺ 2,7 mEq/L), apresentando náuseas, xantopsia e ECG com taquicardia ventricular bidirecional e extrassístoles frequentes. Raciocínio: A digoxina inibe a Na⁺/K⁺-ATPase, agravada pela hipocalemia (K⁺ compete pelo mesmo sítio da bomba), provocando sobrecarga intracelular de cálcio e pós-potenciais tardios (DAD); o manejo exige correção imediata de K⁺/Mg²⁺, suspensão da digoxina e anticorpo anti-Fab se instável (evitar cardioversão eletiva se estável, pois não elimina o mecanismo deflagrado e pode induzir FV).",
      glossary: [
        { term: "Circuito de Reentrada", def: "Loop elétrico autossustentado dependente de duas vias, bloqueio unidirecional e condução lenta." },
        { term: "EAD (Pós-potencial Precoce)", def: "Oscilação despolarizante nas Fases 2–3 associada a prolongamento do QT e Torsades de Pointes." },
        { term: "DAD (Pós-potencial Tardio)", def: "Oscilação na Fase 4 mediada por sobrecarga de cálcio intracelular e trocador Na⁺/Ca²⁺ (clássico da intoxicação digitálica)." }
      ],
      sources: "Braunwald 13ª ed. · Guyton & Hall 15ª ed. · Diretrizes SBC / SOCESP 4ª ed.",
      flashcard: {
        front: "[Curso ECG 16/20] Quais são as 3 condições fisiológicas obrigatórias para se instalar um circuito de reentrada cardíaca?",
        back: "1) Existência de duas vias de condução paralelas com propriedades eletrofisiológicas diferentes (rápida e lenta); 2) Bloqueio UNIDIRECIONAL em uma das vias; 3) Condução suficientemente LENTA na outra via para permitir recuperação da excitabilidade da via bloqueada.",
        tag: "Curso ECG · Aula 16"
      }
    },
    {
      week: 4,
      dayId: "d2",
      lessonNum: "Aula 17/20",
      id: "cardio_ecg_s4_d2",
      title: "Curso ECG · Aula 17/20: Eletrofisiologia das Taquiarritmias Supraventriculares (FA, Flutter, TRN e WPW)",
      tag: "Curso ECG · Módulo IV",
      summary: "Diferenciando circuitos macro e microrreentrantes nos átrios e junção AV e entendendo por que o Nó AV protege (ou não!) os ventrículos.",
      bullets: [
        "Fibrilação Atrial (FA): múltiplas micro-ondas de reentrada caótica originadas sobretudo nos óstios das veias pulmonares (350–600 bpm atriais); o Nó AV atua como filtro aleatório deixando passar apenas parte dos estímulos → ECG sem ondas P, ondas f finas e intervalos RR TOTALMENTE irregulares.",
        "Flutter Atrial típico: circuito único de macrorreentrada no átrio direito contornando o anel tricuspídeo (~300 bpm atriais), criando ondas F contínuas em 'dente de serra' (negativas em DII/DIII/aVF) geralmente com condução 2:1 (FC ~150 bpm!).",
        "Taquicardia por Reentrada Nodal (TRN — mais comum em jovens sem cardiopatia): circuito dentro do próprio Nó AV entre via rápida e via lenta; como átrios e ventrículos despolarizam quase simultaneamente, a P retrógrada fica escondida ou forma pseudo-r' em V1 / pseudo-S em DII.",
        "Taquicardia por Reentrada Atrioventricular (TRAV / WPW): circuito macro envolvendo Nó AV + via acessória (Feixe de Kent). Na forma Ortodrômica (mais comum): desce pelo Nó AV (QRS estreito!) e sobe pela via acessória.",
        "Perigo na FA + WPW (pré-excitada): se o paciente desenvolve FA e o Feixe de Kent conduz rápido sem filtro nodal, todos os impulsos atriais caem no ventrículo → taquicardia irregular com QRS largo polimórfico (PROIBIDO dar adenosina, verapamil, digoxina ou BB, pois bloqueiam o Nó AV e desviam tudo para a via acessória, precipitando FV!)."
      ],
      alert: "Qualquer taquicardia supraventricular regular com frequência cardíaca exatamente próxima a 150 bpm obriga a pensar em Flutter Atrial com bloqueio 2:1 antes de diagnosticar taquicardia sinusal!",
      concept: "Todas as taquicardias supraventriculares nascem acima da bifurcação do Feixe de His e, portanto, usam o sistema His-Purkinje intacto para descer aos ventrículos — gerando complexos QRS estreitos (< 120 ms), salvo quando existe bloqueio de ramo prévio, aberrância ou condução anterógrada por via acessória.\n\nA leitura atenta do ritmo (regular vs irregular), da frequência (150 bpm?) e de onde se esconde a onda P retrógrada diferencia com precisão esses quatro grandes quadros.",
      physiology: "Na Fibrilação Atrial, focos ectópicos nas bainhas miocárdicas das veias pulmonares disparam salvas de alta frequência que se fragmentam no átrio remodelado (especialmente dilatado por HAS crônica ou valva mitral). Como o Nó AV possui período refratário variável dependente do tônus autonômico e condução decremental, só impulsos esparsos atravessam, tornando o intervalo RR imprevisível e eliminando a 'contração atrial' eficaz (estase no apêndice atrial esquerdo → tromboembolismo/AVC).\n\nNo Flutter típico, a frente de onda gira em circuito contínuo anti-horário ao redor da valva tricúspide passando pelo istmo cavotricuspídeo (sem linha isoelétrica entre as ondas F). Na TRN e na TRAV (WPW), o Nó AV integra o circuito de reentrada — motivo pelo qual manobras vagais e adenosina quebram o circuito imediatamente nas formas de QRS estreito. Contudo, na FA pré-excitada (WPW + FA), a via acessória tem potencial rápido (INa) com refratariedade curta e NENHUM atraso decremental: bloquear o Nó AV deixa o caminho livre apenas pelo Feixe de Kent, acelerando a resposta ventricular a > 250–300 bpm até degenerar em Fibrilação Ventricular.",
      reasoning: [
        "Passo 1 — Avaliar regularidade dos intervalos R–R (com QRS estreito): Totalmente irregular sem ondas P = Fibrilação Atrial; regular a ~150 bpm = suspeitar Flutter 2:1 (manobra vagal ou adenosina expõe as ondas F em serra sem interromper o flutter).",
        "Passo 2 — Se QRS estreito regular sem P visível ou com RP < PR (pseudo-r' V1 / pseudo-S inferior): Pensar em TRN ou TRAV ortodrômica — manobra vagal modificada ou adenosina EV se estável.",
        "Passo 3 — Se QRS largo e R–R MUITO irregular: Suspeitar imediatamente de FA com pré-excitação (WPW); tratar com cardioversão elétrica sincronizada (ou procainamida/amiodarona conforme protocolo sem bloqueadores nodais puros)."
      ],
      semiology: "A perda da contração atrial coordenada na FA elimina a fase de enchimento rápido tardio (~20–30% do débito ventricular, abolindo a onda 'a' no pulso jugular e a quarta bulha B4), o que descompensa dramaticamente pacientes com HVE rígida ou estenose mitral.",
      example: "Homem de 31 anos, sabidamente portador de Wolff-Parkinson-White, chega ao PS com palpitações intensas, PA 120/76 mmHg e ECG revelando taquicardia com FC média de 215 bpm, intervalos RR extremamente irregulares e complexos QRS largos de amplitudes e larguras variáveis batimento a batimento. Raciocínio: É Fibrilação Atrial pré-excitada conduzida anterogradamente pelo Feixe de Kent; bloquear o Nó AV com adenosina, verapamil ou metoprolol é formalmente contraindicado pelo risco de acelerar ainda mais a condução pela via acessória e causar FV — optar por cardioversão elétrica sincronizada (ou procainamida EV).",
      glossary: [
        { term: "Ondas f vs Ondas F", def: "Ondas f são oscilações caóticas e irregulares da FA (350–600 bpm); ondas F são serrilhadas e regulares típicas do Flutter (~300 bpm)." },
        { term: "Istmo Cavotricuspídeo", def: "Corredor anatômico estreito entre veia cava inferior e valva tricúspide atravessado pelo circuito do Flutter Atrial típico." },
        { term: "FA Pré-excitada", def: "Fibrilação atrial conduzida por via acessória em alta frequência, contraindicando bloqueadores nodais AV isolados." }
      ],
      sources: "Braunwald 13ª ed. · ECG Fácil Hampton 10ª ed. · Diretrizes SBC de Arritmias / FA",
      flashcard: {
        front: "[Curso ECG 17/20] Por que adenosina, verapamil e digoxina são proibidos na Fibrilação Atrial com Wolff-Parkinson-White (QRS largo e RR irregular)?",
        back: "Porque esses fármacos bloqueiam exclusivamente o Nó AV; na FA pré-excitada, isso desvia 100% dos estímulos atriais rápidos (350–600 bpm) para a via acessória (Feixe de Kent), que não tem condução decremental e pode induzir Fibrilação Ventricular.",
        tag: "Curso ECG · Aula 17"
      }
    },
    {
      week: 4,
      dayId: "d3",
      lessonNum: "Aula 18/20",
      id: "cardio_ecg_s4_d3",
      title: "Curso ECG · Aula 18/20: Eletrofisiologia das Arritmias Ventriculares (ESV, TV Monomórfica, Torsades e FV)",
      tag: "Curso ECG · Módulo IV",
      summary: "Como circuitos de reentrada em cicatrizes isquêmicas geram TV monomórfica e os critérios fisiológicos de Brugada para diferenciá-la de TSV com aberrância.",
      bullets: [
        "Taquicardia com QRS largo (≥ 120 ms): em > 80% dos adultos (e > 95% se houver história de IAM prévio ou IC) trata-se de Taquicardia Ventricular (TV) — trate sempre como TV na dúvida!",
        "Substrato clássico da TV Monomórfica: circuito de reentrada dentro ou na borda de cicatriz fibrosa de infarto antigo (ilhas de miócitos viáveis com condução lenta cercadas por colágeno inativo).",
        "Assinatura fisiológica que comprova TV (Critérios de Brugada / Dissociação AV): Dissociação AV (ondas P independentes batendo mais devagar que o QRS), Batimentos de Captura (um estímulo sinusal desce completo e estreita um único QRS) e Batimentos de Fusão (híbrido entre impulso sinusal e ventricular).",
        "Concordância precordial (Brugada): todos os complexos QRS de V1 a V6 inteiramente positivos ou inteiramente negativos não existem em bloqueios de ramo — confirmam TV.",
        "Torsades de Pointes (TV polimórfica c/ QT longo prévio): eixos do QRS 'torcem' ao redor da linha de base; fisiopatologia por EAD (Fase 2/3) + reentrada transmural → tratamento específico: Sulfato de Magnésio EV + corrigir K⁺/pausas (diferente da TV polimórfica isquêmica com QT normal!)."
      ],
      alert: "Nunca use o estado hemodinâmico estável para excluir Taquicardia Ventricular: pacientes com FEVE preservada ou em uso de antiarrítmicos podem permanecer conversando e normotensos durante TV sustentada por horas!",
      concept: "Quando uma taquicardia nasce dentro do músculo ventricular, a onda elétrica não tem acesso à via expressa de His-Purkinje no início do batimento: ela caminha vagarosamente de célula em célula até eventualmente alcançar alguns fascículos, alargando o QRS (≥ 120 ms) e desligando a atividade ventricular do comando dos átrios.\n\nPor isso, encontrar sinais de que os átrios continuam no seu ritmo próprio (dissociação AV) é a prova definitiva de que a taquicardia tem origem ventricular.",
      physiology: "Na borda de uma cicatriz de infarto (Semana 3), bandas de cardiomiócitos sobreviventes entremeados com fibrose possuem menor acoplamento por conexinas e canais INa parcialmente despolarizados, reduzindo a velocidade de condução para menos de 0,1 m/s — o substrato perfeito para macro-reentrada ventricular estável e repetitiva (QRS idênticos = TV monomórfica).\n\nComo o estímulo se origina nos ventrículos, ele raramente consegue penetrar retrogradamente pelo Nó AV na mesma velocidade da taquicardia; logo, o Nó SA continua gerando ondas P independentes em ritmo mais lento (dissociação AV). Ocasionalmente, uma dessas ondas P encontra os ventrículos fora do período refratário e desce pelo Feixe de His: se ativar todo o ventrículo antes do foco da TV, produz um QRS estreito perfeito (batimento de captura); se dividir o ventrículo com o foco da TV, gera um QRS de morfologia intermediária (batimento de fusão). Já na Torsades de Pointes, o prolongamento heterogêneo da Fase 3 gera pós-potenciais precoces (EAD) frequentemente após uma sequência 'ciclo curto-longo-curto', criando múltiplos vetores giratórios que revertem com Sulfato de Magnésio (estabilizador de ICaL).",
      reasoning: [
        "Passo 1 — Avaliar estabilidade hemodinâmica primeiro: Sinais de choque, dor torácica, rebaixamento ou congestão em taquicardia com pulso exigem cardioversão elétrica sincronizada imediata (ou desfibrilação na FV/TV sem pulso).",
        "Passo 2 — Se estável, buscar sinais diagnósticos de TV (Brugada): Procurar (1) ausência de RS em V1–V6, (2) intervalo RS > 100 ms em qualquer precordial, (3) Dissociação AV / captura / fusão, (4) Critérios morfológicos em V1 e V6.",
        "Passo 3 — Distinguir TV polimórfica c/ QT longo (Torsades) vs QT normal (Isquemia): Em QT longo basal dar MgSO₄ 2 g EV, corrigir K⁺ (> 4,0) e acelerar FC se bradicárdico; em QT normal tratar isquemia aguda."
      ],
      semiology: "A dissociação AV durante a TV produz no exame físico o mesmo achado semiológico do BAVT: ondas 'a' em canhão intermitentes no pescoço e variação da intensidade da primeira bulha cardíaca.",
      example: "Paciente de 66 anos com infarto prévio há 3 anos chega com palpitações rápidas, PA 108/70 mmHg e ECG com taquicardia regular de QRS largo (164 ms), FC 170 bpm, padrões totalmente negativos de V1 a V6 e uma batida estreita isolada ocorrendo ligeiramente mais cedo no DII longo. Raciocínio: A concordância negativa total em V1–V6 somada ao batimento de captura estreito confirma categoricamente Taquicardia Ventricular Monomórfica por reentrada em cicatriz isquêmica; verapamil ou adenosina seriam ineficazes/perigosos, devendo-se optar por amiodarona EV ou cardioversão sincronizada.",
      glossary: [
        { term: "Batimento de Captura", def: "Impulso sinusal que consegue descer pelo sistema His-Purkinje durante uma TV, gerando um QRS estreito normal isolado." },
        { term: "Batimento de Fusão", def: "Complexo QRS híbrido formado pela ativação simultânea do ventrículo pelo estímulo sinusal e pelo foco ventricular." },
        { term: "Torsades de Pointes", def: "TV polimórfica desencadeada por QTc prolongado e EAD com mudança contínua do eixo do QRS em torno da linha de base." }
      ],
      sources: "Braunwald 13ª ed. · Diretriz SBC Laudos ECG · ECG Fácil Hampton 10ª ed.",
      flashcard: {
        front: "[Curso ECG 18/20] Quais achados eletrocardiográficos confirmam Taquicardia Ventricular (TV) na presença de taquicardia regular com QRS largo?",
        back: "Dissociação AV (ondas P independentes), batimentos de captura (QRS estreito ocasional), batimentos de fusão e concordância positiva ou negativa de V1 a V6 (critérios de Brugada), além de RS > 100 ms em precordial.",
        tag: "Curso ECG · Aula 18"
      }
    },
    {
      week: 4,
      dayId: "d4",
      lessonNum: "Aula 19/20",
      id: "cardio_ecg_s4_d4",
      title: "Curso ECG · Aula 19/20: Distúrbios Eletrolíticos (K⁺, Ca²⁺, Mg²⁺) e Fármacos no ECG",
      tag: "Curso ECG · Módulo IV",
      summary: "Conectando a Nefrologia (Semanas 1–3) à Cardiologia: como alterações do K⁺, do Ca²⁺ e dos fármacos modulam os canais iônicos e deixam marcas típicas no ECG.",
      bullets: [
        "Hipercalemia (progressão clássica): embora eleve o K⁺ extracelular (reduz o gradiente), abre mais fortemente os canais IKr na Fase 3! Sequência: (1) T apiculada estreita 'em tenda' → (2) Achatamento/sumiço da P e PR longo (células atriais são as mais sensíveis!) → (3) Alargamento bizarro do QRS (inativação parcial de INa) → (4) Onda sinusoidal → FV/assistolia.",
        "Emergência na Hipercalemia c/ ECG alterado: Gluconato de Cálcio 10% EV é o PRIMEIRO passo — não reduz o potássio, mas desloca o potencial limiar de disparo (para menos negativo), restaurando imediatamente o gradiente para a Fase 0 e estreitando o QRS.",
        "Hipocalemia: retarda repolarização (fecha/lentifica IKr) → achatamento ou inversão de T + infradesnivelamento de ST + surgimento de Onda U proeminente (após T, mesma polaridade) + prolongamento aparente do QU/QT.",
        "Cálcio no ECG (age direto na duração da Fase 2 / Platô): Hipercalcemia ENCURTA o segmento ST e o intervalo QTc (onda T quase encosta no QRS); Hipocalcemia PROLONGA o segmento ST mantendo uma onda T de base estreita e normal (QTc longo!).",
        "Impregnação digitálica vs Intoxicação digitálica: a ação fisiológica normal da digoxina encurta o platô e causa infra de ST em 'colher de pedreiro' (côncavo, especialmente V5–V6); já a intoxicação gera arritmias por DAD + bloqueio nodal (extrassístoles bigeminadas, taquicardia atrial com BAV)."
      ],
      alert: "A onda T alta da hipercalemia NÃO depende apenas do valor numérico do potássio: um paciente com DRC crônica pode tolerar K⁺ = 6,2 mEq/L com ECG quase normal, enquanto uma elevação aguda para 6,2 mEq/L na LRA pode já estar com QRS largo!",
      concept: "O eletrocardiograma é o único exame à beira do leito capaz de medir em tempo real o impacto biológico imediato dos distúrbios eletrolíticos sobre a membrana excitável humana.\n\nIntegrando diretamente o módulo de Nefrologia (Semana 1) ao de Cardiologia, vemos que o cálcio controla a largura do segmento ST (Fase 2), enquanto o potássio rege simultaneamente a excitabilidade de repouso (Fase 4/QRS) e a velocidade de repolarização (Fase 3/Onda T).",
      physiology: "Na hipercalemia, o aumento de [K⁺] extracelular torna o potencial de repouso menos negativo (ex.: de −90 mV para −70 mV). Isso produz dois efeitos aparentemente opostos: acelera a inclinação da Fase 3 aumentando a condutância de IKr (explicando a onda T alta, simétrica e de base estreita 'em tenda'), mas ao mesmo tempo mantém uma fração crescente de canais rápidos de sódio (INa) inativados no repouso. Quando [K⁺] sobe mais (> 7–8 mEq/L), restam poucos canais INa disponíveis: o miocárdio atrial perde sua onda P, o QRS se alarga progressivamente e funde-se com a onda T formando a temida onda sinusoidal.\n\nO Gluconato de Cálcio 10% EV age em 1–3 minutos restaurando a excitabilidade não por alterar [K⁺], mas por diminuir o limiar de voltagem necessário para disparar os canais INa remanescentes. Já na hipocalemia, a redução paradoxal da condutância de IKr prolonga a Fase 3 e evidencia uma deflexão positiva tardia na repolarização das fibras de Purkinje/células M — a onda U proeminente —, criando predisposição para EAD e Torsades (agravada pela hipomagnesemia concomitante).",
      reasoning: [
        "Passo 1 — Rastrear Hipercalemia pela tríade 'T em tenda + P sumindo + QRS alargando': Ao encontrar qualquer alargamento de QRS em paciente renal/LRA, administrar Gluconato de Cálcio 10% 10 mL EV em 2–5 min antes mesmo de confirmar dosagem sérica se risco iminente.",
        "Passo 2 — Não confundir onda T+U na Hipocalemia com QT isolado: Verificar em V2–V4 se existe depressão de ST + T achatada + onda U maior que a onda T ('montanha russa').",
        "Passo 3 — Medir a duração do segmento ST para Ca²⁺ e fármacos: Segmento ST muito curto quase inexistente sugere hipercalcemia; segmento ST reto e muito alongado até T aponta hipocalcemia."
      ],
      semiology: "Durante o acompanhamento prático no serviço de hemodiálise (Nefrologia Semana 4), a monitorização com ECG à beira da máquina diante de fraqueza muscular aguda ou pré-diálise permite reconhecer alterações de K⁺ em segundos.",
      example: "Paciente com LRA pós-renal anúrica há 48 horas dá entrada com fraqueza intensa e ECG exibindo ausência de ondas P identificáveis, complexo QRS alargado para 168 ms fundindo-se a ondas T altas em padrão quase sinusoidal (FC 52 bpm). Raciocínio: Hipercalemia grave com toxicidade cardíaca iminente (inativação progressiva de INa pelo repouso despolarizado); a conduta imediata número 1 é Gluconato de Cálcio 10% EV para estabilizar a membrana em segundos, seguida de glicoinsulinoterapia, β2-agonista e desobstrução/hemodiálise de urgência.",
      glossary: [
        { term: "Padrão em 'Colher de Pedreiro'", def: "Infradesnivelamento côncavo do segmento ST característico de ação digitálica (impregnação, não necessariamente intoxicação)." },
        { term: "Onda Sinusoidal", def: "Fusão terminal de QRS extremamente alargado com onda T na hipercalemia severa antecedendo FV/assistolia." },
        { term: "Onda U Proeminente", def: "Deflexão após a onda T associada à repolarização tardia na hipocalemia e bradicardia severa." }
      ],
      sources: "Guyton & Hall 15ª ed. · Miguel Carlos Riella 7ª ed. (2024) · Harrison 22ª ed. · ECG Fácil 10ª ed.",
      flashcard: {
        front: "[Curso ECG 19/20] Qual a sequência eletrocardiográfica da hipercalemia grave e qual é o mecanismo eletrofisiológico exato do Gluconato de Cálcio EV?",
        back: "Sequência: Onda T apiculada de base estreita → achatamento/ausência de P e PR longo → QRS largo → padrão sinusoidal → FV/assistolia. O Gluconato de Cálcio NÃO baixa o K⁺ sérico: ele eleva o potencial limiar (torna-o menos negativo), restaurando a diferença de voltagem necessária para ativar canais de sódio (Fase 0).",
        tag: "Curso ECG · Aula 19"
      }
    },
    {
      week: 4,
      dayId: "d5",
      lessonNum: "Aula 20/20",
      id: "cardio_ecg_s4_d5",
      title: "Curso ECG · Aula 20/20: Método Sistemático de Laudo em 10 Passos & ECG na Insuficiência Cardíaca",
      tag: "Curso ECG · Módulo IV",
      summary: "Consolidando todo o curso em uma rotina clínica infalível de 10 passos aplicada aos cenários da Insuficiência Cardíaca (BRE, FA, HVE, área inativa e indicação de TRC).",
      bullets: [
        "Passos 1 a 3 (Identificação e Ritmo Base): (1) Nome/calibração (25 mm/s · 10 mm/mV) e checagem de cabos (P neg aVR / pos DI); (2) Ritmo (sinusal vs irregular/ectópico); (3) Frequência cardíaca.",
        "Passos 4 a 6 (Átrios, Junção AV e Eixo): (4) Onda P (< 120 ms, < 2,5 mm — SAD/SAE); (5) Intervalo PR (120–200 ms — BAVs ou WPW); (6) Eixo do QRS (−30° a +90° — Hexaxial de Bailey).",
        "Passos 7 a 10 (Ventrículos, Repolarização e Síntese): (7) Duração/morfologia do QRS (< 120 ms; BRD/BRE/HVE/onda Q patológica); (8) Segmento ST (Ponto J, espelho); (9) Onda T e Onda U; (10) Intervalo QTc e correlação clínica integrada.",
        "Importância na Insuficiência Cardíaca (Semana 4): dificilmente existe ICFEr verdadeira com ECG 100% normal. O ECG orienta etiologia (ondas Q prévias = isquêmica; BDAS+BRD = Chagas; baixa voltagem periférica + pseudo-infarto = amiloidose cardíaca).",
        "Indicações terapêuticas guiadas pelo ECG na IC: BRE com QRS ≥ 150 ms (em ritmo sinusal, FEVE ≤ 35%, NYHA II–IV em TMO) indica Terapia de Ressincronização Cardíaca (TRC); achado de FA exige anticoagulação pelo CHA₂DS₂-VASc e ajuste de betabloqueador/digoxina."
      ],
      alert: "Um ECG absolutamente normal em paciente com dispneia reduz drasticamente a probabilidade de ICFEr (alto valor preditivo negativo > 90%), direcionando a investigação para causas pulmonares ou ICFEp inicial.",
      concept: "Concluir as 20 aulas significa abandonar a leitura intuitiva de 'olhar o papel procurando só supra de ST' para adotar um método estruturado de 10 passos apoiado na fisiologia elétrica de cada onda.\n\nNa prática da Insuficiência Cardíaca (tema central da Semana 4 de Cardiologia), esse roteiro transforma o ECG de um simples exame de triagem em uma ferramenta diagnóstica etiológica e decisora de dispositivos implantáveis.",
      physiology: "Quando você percorre os passos 1 a 10 em ordem fixa, garante que nenhum detalhe fisiológico passe despercebido mesmo sob pressão no pronto-socorro ou ambulatório. Na Insuficiência Cardíaca crônica, o remodelamento miocárdico deixa assinaturas combinadas em múltiplas etapas do checklist: dilatação atrial esquerda prolonga a onda P em DII e aprofunda Morris em V1 (Passo 4); betabloqueadores ou bloqueios fibrosos alongam PR (Passo 5); hipertrofia ou hemibloqueios deslocam o eixo (Passo 6); fibrose septal e ventricular atrasa a condução intraventricular criando BRE largo (Passo 7), dissincronizando a contração septal e lateral; e a amiodarona utilizada para suprimir arritmias prolonga o QTc (Passo 10).\n\nEspecificamente no BRE completo com QRS ≥ 150 ms e FEVE ≤ 35%, a parede lateral do VE contrai dezenas de milissegundos após o septo interventricular, desperdiçando energia sistólica e agravando regurgitação mitral funcional. O implante de marcapasso ressincronizador (eletrodos em VD + seio coronário para parede lateral do VE) restaura a ativação simultânea (estreita o QRS), melhora a fração de ejeção e reduz mortalidade.",
      reasoning: [
        "Passo 1 — Executar os 10 passos na ordem fixa sem pular: Padronização → Ritmo → FC → P → PR → Eixo → QRS → ST → T/U → QTc.",
        "Passo 2 — Buscar pistas etiológicas na IC pelo conjunto do traçado: Ondas Q em parede anterior sugerem cardiopatia isquêmica; BRD + BDAS sugere Chagas; baixa voltagem com pseudo-infarto anterior ou HVE no eco desproporcional ao ECG baixo sugere amiloidose.",
        "Passo 3 — Checar elegibilidade para dispositivos na ICFEr: Medir exatamente a duração do QRS e identificar morfologia de BRE típico em pacientes sintomáticos sob terapia otimizada (4 pilares)."
      ],
      semiology: "No paciente com baixo débito e disfunção ventricular severa à beira do leito, associar a inspeção do ritmo e largura do QRS no ECG ao exame dos perfis hemodinâmicos de Stevenson (A/B/C/L) completa a avaliação cardiovascular integrada.",
      example: "Paciente de 64 anos com ICFEr (FEVE 28%), dispneia aos mínimos esforços (NYHA III) apesar de dose plena dos 4 pilares há 4 meses, apresenta ECG em ritmo sinusal, FC 64 bpm, PR 176 ms, eixo −35° e BRE clássico com QRS de 162 ms (ausência de q em V6, R larga entalhada em DI/aVL/V5–V6). Raciocínio: Aplicando o método sistemático até o Passo 7 identifica-se BRE típico ≥ 150 ms em ritmo sinusal com disfunção grave sintomática sob TMO, preenchendo indicação Classe I para Terapia de Ressincronização Cardíaca (TRC) visando corrigir a dissincronia mecânica ventricular.",
      glossary: [
        { term: "Checklist em 10 Passos", def: "Sequência padronizada de interpretação eletrocardiográfica evitando diagnósticos perdidos por leitura apressada." },
        { term: "Ressincronização (TRC)", def: "Estimulação biventricular indicada na ICFEr (FEVE ≤ 35%) sintomática com BRE largo (especialmente QRS ≥ 150 ms)." },
        { term: "Dissociação ECG-Eco (Amiloidose)", def: "Paredes espessadas ao ecocardiograma contrastando com baixa voltagem difusa dos complexos QRS no ECG." }
      ],
      sources: "Diretriz SBC Laudos ECG (2022) · Diretriz Brasileira de IC SBC (2026) · ECG Fácil 10ª ed. · Braunwald 13ª ed.",
      flashcard: {
        front: "[Curso ECG 20/20] Qual combinação clássica entre ECG, FEVE e clínica na ICFEr tem indicação Classe I para Terapia de Ressincronização Cardíaca (TRC), e o que significa baixa voltagem no ECG com espessamento ao eco?",
        back: "TRC: ritmo sinusal, FEVE ≤ 35%, NYHA II–IV em terapia clínica otimizada e morfologia de BRE com QRS ≥ 150 ms. Baixa voltagem elétrica no ECG com hipertrofia aparente ao ecocardiograma alerta fortemente para Amiloidose Cardíaca.",
        tag: "Curso ECG · Aula 20"
      }
    }
  ];

  // Agrupa e registra tópicos, guias didáticos, flashcards e figuras por semana em Cardiologia
  var byWeekTopics = { 1: [], 2: [], 3: [], 4: [] };
  var guidesMap = {};
  var cardsByWeek = { 1: [], 2: [], 3: [], 4: [] };

  for (var i = 0; i < LESSONS.length; i++) {
    var L = LESSONS[i];
    var wkTopic = {
      id: L.id,
      dayId: L.dayId,
      courseTrack: "ecg_fisiologia",
      courseLesson: L.lessonNum,
      title: L.title,
      tag: L.tag,
      summary: L.summary,
      bullets: L.bullets,
      alert: L.alert
    };
    byWeekTopics[L.week].push(wkTopic);

    var guideObj = {
      concept: L.concept,
      physiology: L.physiology,
      clinicalReasoning: [
        L.reasoning[0],
        L.reasoning[1],
        L.reasoning[2]
      ],
      semiology: L.semiology,
      clinicalExample: L.example,
      glossary: L.glossary,
      sources: L.sources
    };
    if (L.dayId === "d1" && MODULE_FIGURES[L.week]) {
      guideObj.figures = [MODULE_FIGURES[L.week]];
    }
    guidesMap[L.id] = guideObj;

    cardsByWeek[L.week].push({
      id: L.id + "_fc",
      dayId: L.dayId,
      front: L.flashcard.front,
      back: L.flashcard.back,
      tag: L.flashcard.tag,
      source: L.sources
    });
  }

  for (var w = 1; w <= 4; w++) {
    R.registerWeek({
      areaId: "cardiologia",
      weekNumber: w,
      topics: byWeekTopics[w]
    });
    if (typeof R.registerFlashcards === "function") {
      R.registerFlashcards("cardiologia", w, cardsByWeek[w]);
    }
    if (MODULE_FIGURES[w]) {
      addWeekImageUnique("cardiologia", w, {
        src: MODULE_FIGURES[w].src,
        title: MODULE_FIGURES[w].title,
        caption: MODULE_FIGURES[w].caption,
        license: MODULE_FIGURES[w].license
      });
    }
  }

  R.registerTopicGuides(guidesMap);
})(window);

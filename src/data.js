export const talks = [
  { id:'o-que-nos-move', title:'O que nos move?', topic:'Desejo & escolhas', description:'Desejo, propósito e as escolhas que dão forma à nossa vida.', audience:'Pessoas, equipes e espaços de cultura', duration:'45–60 min', art:'sun', question:'Que perguntas orientam nossas escolhas?', outline:['Escolhas e contextos','Ambivalências do cotidiano','Perguntas para continuar a reflexão'] },
  { id:'escutar-muda-tudo',title:'Escutar muda tudo.',topic:'Escuta & relações',description:'Presença, diálogo e relações mais humanas dentro e fora do trabalho.',audience:'Equipes, lideranças e educadores',duration:'45–60 min',art:'orbit',question:'O que muda quando há espaço para diferentes pontos de vista?',outline:['A diferença entre ouvir e responder','Escuta no cotidiano de um grupo','Construção de um repertório de perguntas']},
  { id:'uma-pausa',title:'Uma pausa para pensar.',topic:'Tempo & cotidiano',description:'O lugar do tempo, dos limites e do cuidado em uma cultura de pressa.',audience:'Organizações e eventos de formação',duration:'45–60 min',art:'steps',question:'Como pensamos o tempo que nos atravessa?',outline:['Tempo e ritmo coletivo','Cultura de urgência','Perguntas sobre limites e convivência']}
];
export const books = [
  {id:'o-que-nos-habita',title:'O que nos habita',topic:'Desejo & identidade',description:'Uma conversa sobre desejo, escolhas e a vida possível.',color:'sand',chapters:['A pergunta pelo desejo','Escolhas e narrativas','Habitar as contradições'],prompt:'Que narrativas constroem o modo como olhamos para as nossas escolhas?'},
  {id:'a-coragem-de-escutar',title:'A coragem de escutar',topic:'Escuta & relações',description:'Para encontrar o outro e também a si mesmo.',color:'olive',chapters:['O outro e o diferente','A palavra e o silêncio','Conversas que se abrem'],prompt:'Que diferenças aparecem quando uma conversa acolhe uma perspectiva nova?'},
  {id:'entre-o-tempo-e-o-sentido',title:'Entre o tempo e o sentido',topic:'Tempo & cotidiano',description:'Reflexões sobre tempo, presença e vida cotidiana.',color:'wine',chapters:['A cultura da pressa','Os ritmos do dia','Um tempo para perguntar'],prompt:'De que maneiras a cultura influencia o valor que atribuímos ao tempo?'}
];
export const courses = [
  {id:'psicanalise-cotidiano',title:'Psicanálise no cotidiano',type:'Curso introdutório',topic:'Conceitos & cultura',duration:'6 encontros',description:'Uma introdução histórica e cultural a conceitos de inconsciente, desejo e escuta.',program:['Histórias e contextos da psicanálise','A ideia de inconsciente','Desejo como questão cultural','Linguagem e narrativas','Leitura comentada','Síntese de perguntas'],kind:'curso'},
  {id:'arte-dialogos',title:'A arte de construir diálogos',type:'Oficina',topic:'Comunicação & cultura',duration:'4 encontros',description:'Reflexão sobre a presença, o diálogo e as diferentes perspectivas em grupos.',program:['O lugar da palavra','Pontos de vista e contextos','Leitura e conversa em grupo','Construção de perguntas'],kind:'oficina'},
  {id:'leituras',title:'Leituras que nos atravessam',type:'Grupo de estudos',topic:'Literatura & pensamento',duration:'3 encontros',description:'Literatura e pensamento psicanalítico em uma roda de leitura que acolhe perguntas.',program:['Primeiras leituras','Conversas sobre narrativas','Síntese coletiva'],kind:'grupo'}
];
export const formats = [{id:'palestra',label:'Palestra temática',minutes:60,max:120},{id:'seminario',label:'Seminário de leitura',minutes:90,max:50},{id:'roda',label:'Roda de discussão',minutes:75,max:24}];
export const audiences=[{id:'equipe',label:'Equipe ou organização'},{id:'educacao',label:'Instituição de ensino'},{id:'cultura',label:'Grupo cultural'}];
export const modes=[{id:'presencial',label:'Presencial'},{id:'online',label:'Online'}];
export function buildPlan(input={}) {
 const talk=talks.find(t=>t.id===input.theme)||talks[0];
 const format=formats.find(f=>f.id===input.format)||formats[0];
 const audience=audiences.find(a=>a.id===input.audience)||audiences[0];
 const mode=modes.find(m=>m.id===input.mode)||modes[0];
 const n=Number(input.size); const size=Number.isFinite(n)?Math.max(5,Math.min(120,Math.floor(n))):20;
 const sessions=Math.ceil(size/format.max); const dialogue=Math.round(format.minutes*.30); const opening=10;
 const schedule=[{label:'Abertura e contexto',minutes:opening},{label:'Apresentação ou leitura comentada',minutes:format.minutes-opening-dialogue-10},{label:'Perguntas e discussão',minutes:dialogue},{label:'Síntese e fechamento',minutes:10}];
 const setup=mode.id==='online'?'Sala virtual simulada · material de leitura acessível · moderação de perguntas':'Espaço de encontro simulado · material de leitura · organização de assentos';
 return {talk,format,audience,mode,size,sessions,schedule,setup,totalMinutes:sessions*format.minutes};
}
export function planText(p) {return ['CASA DO SENTIDO — PLANO DEMONSTRATIVO','Proposta educacional/cultural fictícia. Não é inscrição, reserva, proposta comercial ou atendimento clínico.','',`Tema: ${p.talk.title}`,`Formato: ${p.format.label}`,`Público: ${p.audience.label}`,`Modalidade: ${p.mode.label}`,`Participantes estimados: ${p.size}`,`Sessões sugeridas: ${p.sessions}`,`Tempo total: ${p.totalMinutes} min`,p.setup,'',...p.schedule.map(s=>`${s.minutes} min · ${s.label}`),'','Nenhum dado foi enviado.'].join('\n');}

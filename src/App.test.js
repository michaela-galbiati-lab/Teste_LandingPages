import {render,screen,fireEvent,act} from '@testing-library/react';
import App from './App';
import {buildPlan,planText,formats,talks,audiences,modes} from './data';

beforeEach(()=>{window.location.hash='#/';window.scrollTo=jest.fn()});

test('all planner permutations have valid totals, inputs, and complete schedule',()=>{
 for(const f of formats)for(const t of talks)for(const a of audiences)for(const m of modes)for(const size of [5,22,50,120]){
  const p=buildPlan({theme:t.id,format:f.id,audience:a.id,mode:m.id,size});
  expect(p.talk).toBe(t);expect(p.size).toBe(size);expect(p.sessions).toBe(Math.ceil(size/f.max));expect(p.totalMinutes).toBe(p.sessions*f.minutes);expect(p.schedule.reduce((sum,x)=>sum+x.minutes,0)).toBe(f.minutes);expect(p.schedule.every(s=>s.minutes>0)).toBe(true);
 }
});
test('plan validates boundaries and does not imply booking or clinical care',()=>{
 const p=buildPlan({theme:'invalid',format:'roda',size:999});expect(p.size).toBe(120);expect(p.sessions).toBe(5);expect(planText(p)).toContain('Nenhum dado foi enviado');expect(planText(p)).toContain('Não é inscrição');expect(buildPlan({size:-2}).size).toBe(5);expect(buildPlan({size:'invalid'}).size).toBe(20);
});
test('home and program navigation expose different pages',async()=>{
 render(<App/>);expect(screen.getByRole('heading',{name:/O sentido.*não se encontra/i})).toBeInTheDocument();
 await act(async()=>{window.location.hash='#/palestras';window.dispatchEvent(new HashChangeEvent('hashchange'))});expect(screen.getByRole('heading',{name:/Ideias que continuam/i})).toBeInTheDocument();
 await act(async()=>{window.location.hash='#/palestras/escutar-muda-tudo';window.dispatchEvent(new HashChangeEvent('hashchange'))});expect(screen.getByRole('heading',{name:'Escutar muda tudo.',level:1})).toBeInTheDocument();
});
test('planner responds to changed choices and resets',()=>{
 window.location.hash='#/planejador?tema=escutar-muda-tudo';render(<App/>);expect(screen.getByLabelText('Tema')).toHaveValue('escutar-muda-tudo');fireEvent.change(screen.getByLabelText('Formato'),{target:{value:'roda'}});fireEvent.change(screen.getByRole('slider'),{target:{value:'70'}});expect(screen.getByText('225',{exact:false})).toBeInTheDocument();fireEvent.click(screen.getByRole('button',{name:'Restaurar escolhas'}));expect(screen.getByLabelText('Formato')).toHaveValue('palestra');expect(screen.getByRole('slider')).toHaveValue('20');
});
test('training filters and unknown routes recover',async()=>{
 window.location.hash='#/formacoes';render(<App/>);fireEvent.click(screen.getByRole('button',{name:'Grupos'}));expect(screen.getByRole('status')).toHaveTextContent(/^1 programa demonstrativo$/);expect(screen.queryByRole('heading',{name:'A arte de construir diálogos'})).not.toBeInTheDocument();await act(async()=>{window.location.hash='#/not-found';window.dispatchEvent(new HashChangeEvent('hashchange'))});expect(screen.getByRole('heading',{name:/não foi encontrado/i})).toBeInTheDocument();
});

test('ensaios por escola, pesquisa e referências verificáveis',()=>{
  window.location.hash='#/artigos';render(<App/>);
  expect(screen.getByRole('heading',{name:'Pensar em voz livre.'})).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button',{name:'Lacan'}));
  expect(screen.getByRole('status')).toHaveTextContent('2 ensaios');
  fireEvent.change(screen.getByPlaceholderText('Ex.: linguagem, Freud, consciência'),{target:{value:'espelho'}});
  expect(screen.getByRole('status')).toHaveTextContent('1 ensaios');
});
test('coleção de seis propostas é identificada como fictícia',()=>{
  window.location.hash='#/colecao';render(<App/>);
  expect(screen.getByRole('heading',{name:'Coleção Marcos Galbiati'})).toBeInTheDocument();
  expect(screen.getAllByText('Ver proposta')).toHaveLength(6);
  expect(screen.getByText(/não representam produção intelectual real/)).toBeInTheDocument();
});

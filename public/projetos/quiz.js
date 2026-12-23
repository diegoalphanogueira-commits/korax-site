'use strict';
(() => {
const questions=[
 {label:'Tipo de projeto',title:'O que você deseja desenvolver?',help:'Selecione a opção que melhor representa seu projeto.',options:['Site ou landing page','Aplicativo','Software ou sistema personalizado','Automação de processos','Inteligência artificial','Outro projeto']},
 {label:'Objetivo',title:'Qual é o objetivo principal?',help:'O que você espera conquistar com essa solução?',options:['Aumentar minhas vendas','Automatizar minha operação','Criar um novo produto digital','Melhorar um sistema existente','Reduzir custos operacionais','Outro objetivo']},
 {label:'Estágio',title:'Em que estágio está sua ideia?',help:'Assim conseguimos entender como começar.',options:['Tenho apenas uma ideia','Já tenho o projeto estruturado','Tenho um sistema que precisa evoluir']},
 {label:'Investimento',title:'Qual faixa de investimento você considera?',help:'A resposta é uma referência, não uma proposta de preço.',options:['Até R$ 2.000','De R$ 2.001 a R$ 5.000','De R$ 5.001 a R$ 10.000','Acima de R$ 10.000','Preciso de orientação']},
 {label:'Prazo',title:'Quando deseja começar?',help:'Informe sua expectativa inicial.',options:['Imediatamente','Nos próximos 30 dias','Nos próximos 90 dias','Estou pesquisando']}
];
const state={answers:[],name:'',company:'',details:''};let step=0;
const form=document.querySelector('#briefing'), content=document.querySelector('#step-content'), error=document.querySelector('#error'), next=document.querySelector('#next'), back=document.querySelector('#back'), progress=document.querySelector('.progress'), fill=document.querySelector('#progress-fill'), counter=document.querySelector('#counter');
function el(tag,txt,cls){const x=document.createElement(tag);if(txt!==undefined)x.textContent=txt;if(cls)x.className=cls;return x;}
function showError(txt){error.textContent=txt;error.hidden=!txt;}
function heading(title,help){const h=el('h2',title);h.id='quiz-title';h.tabIndex=-1;content.append(h,el('p',help));return h;}
function field(parent,key,label,placeholder,max,required,multiline=false){const wrap=el('label',label);const input=el(multiline?'textarea':'input');input.name=key;input.id='field-'+key;input.placeholder=placeholder;input.maxLength=max;input.required=required;input.value=state[key];if(key==='name')input.autocomplete='name';if(key==='company')input.autocomplete='organization';input.addEventListener('input',()=>{state[key]=input.value;showError('');});wrap.append(input);parent.append(wrap);}
function render(focus=true){showError('');content.replaceChildren();content.classList.remove('quiz-content-in');void content.offsetWidth;content.classList.add('quiz-content-in');
 const completed=step===6;const current=Math.min(step+1,6);counter.textContent=completed?'Revisão':'Etapa '+current+' de 6';progress.setAttribute('aria-valuenow',String(current));fill.style.width=(current/6*100)+'%';back.hidden=step===0;next.textContent=completed?'Abrir WhatsApp com meu briefing ↗':step===5?'Revisar briefing →':'Continuar →';
 let h;
 if(step<5){const q=questions[step];h=heading(q.title,q.help);const opts=el('div',undefined,'options');opts.setAttribute('role','radiogroup');opts.setAttribute('aria-labelledby','quiz-title');q.options.forEach((opt,i)=>{const l=el('label',undefined,'option'),r=el('input');r.type='radio';r.name='answer';r.value=opt;r.id='option-'+i;r.checked=state.answers[step]===opt;r.addEventListener('change',()=>{state.answers[step]=opt;showError('');});l.append(r,el('span',opt));opts.append(l);});content.append(opts);
 }else if(step===5){h=heading('Conte um pouco sobre você.','Ajude nossa equipe a entender o que precisa ser construído.');const fields=el('div',undefined,'fields');field(fields,'name','Seu nome','Como podemos chamar você?',90,true);field(fields,'company','Empresa (opcional)','Nome da empresa',100,false);field(fields,'details','Descreva sua ideia','Ex.: quero um sistema para organizar a operação e acompanhar clientes.',700,true,true);content.append(fields);
 }else{h=heading('Seu briefing está pronto.','Confira suas respostas antes de abrir o WhatsApp. Você decide quando enviar a mensagem.');const dl=el('dl',undefined,'summary');const items=[['Nome',state.name],['Empresa',state.company.trim()||'Não informada'],...questions.map((q,i)=>[q.label,state.answers[i]]),['Sobre o projeto',state.details]];items.forEach(([k,v])=>{const d=el('div');d.append(el('dt',k),el('dd',v));dl.append(d);});content.append(dl);}
 if(focus)h.focus({preventScroll:true});
}
form.addEventListener('submit',event=>{event.preventDefault();if(step<5){if(!state.answers[step]){showError('Selecione uma opção para continuar.');content.querySelector('input').focus();return;}step++;render();return;}
if(step===5){if(!state.name.trim()||!state.details.trim()){showError('Preencha seu nome e uma descrição do projeto.');document.querySelector(!state.name.trim()?'#field-name':'#field-details').focus();return;}step++;render();return;}
const msg=['Olá! Quero conversar com a Korax sobre um projeto personalizado.','','*BRIEFING DO PROJETO*','Nome: '+state.name.trim(),'Empresa: '+(state.company.trim()||'Não informada'),...questions.map((q,i)=>q.label+': '+state.answers[i]),'','Descrição: '+state.details.trim()].join('\n');
window.location.assign('https://wa.me/5511970349654?text='+encodeURIComponent(msg));
});
back.addEventListener('click',()=>{if(step>0){step--;render();}});render(false);
})();

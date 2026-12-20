/* Quiz reutilizável.
   Uso: <div class="quiz" data-answer="1" data-explain="..."><div class="q">Pergunta</div>
          <button>A</button><button>B</button>...</div>
   data-answer = índice (0-based) da opção correta. Opções são embaralhadas.
   Opcional: <p class="score" id="quiz-score"></p> mostra o placar. */
(function(){
  const quizzes=[...document.querySelectorAll('.quiz')];let done=0,right=0;
  const score=document.getElementById('quiz-score');
  const upd=()=>{if(score)score.textContent=`Acertos: ${right} · Respondidas: ${done} de ${quizzes.length}`;};
  quizzes.forEach(q=>{
    const btns=[...q.querySelectorAll('button')];const ans=btns[+q.dataset.answer];
    btns.sort(()=>Math.random()-.5).forEach(b=>q.appendChild(b));
    const fb=document.createElement('div');fb.className='fb';q.appendChild(fb);
    let answered=false;
    btns.forEach(b=>b.addEventListener('click',()=>{
      if(answered)return;answered=true;done++;
      if(b===ans){right++;b.classList.add('right');fb.textContent='✓ Certo. '+(q.dataset.explain||'');}
      else{b.classList.add('wrong');ans.classList.add('right');fb.textContent='✗ Não. '+(q.dataset.explain||'');}
      upd();
    }));
  });
  upd();
})();

/* Diagramas Mermaid com a paleta do curso.
   Uso: <figure class="fig"><pre class="mermaid">…código Mermaid (com < escapado)…</pre>
        <figcaption>legenda</figcaption></figure>
   Carregue antes: <script src="../assets/vendor/mermaid.min.js"></script>
   Classes prontas para usar no diagrama: :::ok  :::bad  :::accent  :::muted */
(function(){
  if(!window.mermaid){return;}
  mermaid.initialize({
    startOnLoad:true,
    theme:'base',
    fontFamily:'system-ui,-apple-system,"Segoe UI",sans-serif',
    themeVariables:{
      background:'#ffffff',
      primaryColor:'#f1edff', primaryBorderColor:'#7c5cff', primaryTextColor:'#1d1d1f',
      secondaryColor:'#fffdf8', tertiaryColor:'#fffdf8',
      lineColor:'#9a95a8', textColor:'#1d1d1f',
      clusterBkg:'#fffdf8', clusterBorder:'#e6e1d6',
      edgeLabelBackground:'#ffffff', fontSize:'15px',
      noteBkgColor:'#fff1e6', noteBorderColor:'#d9822b'
    },
    flowchart:{curve:'basis', padding:14, nodeSpacing:36, rankSpacing:46, wrappingWidth:320},
    state:{padding:10}
  });
})();

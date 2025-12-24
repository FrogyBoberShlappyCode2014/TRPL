// dednex-transpiler.js — все в одному файлі

(function(global){
  // --- Runtime ---
  const ctx = {
    log: (...a) => console.log(...a),
    defer: (fn, ms = 0) => setTimeout(fn, ms),
    tick: 0
  };

  const GOVNO = {
    працюй() {
      ctx.log("GOVNO: працюй() → хаос увімкнено");
      if (typeof document !== "undefined") {
        document.body?.insertAdjacentHTML("beforeend",
          "<govno-tab><blinkz>Валідність? Не чули.</blinkz></govno-tab>");
      }
    },
    виплюньPOST(endpoint, data) {
      ctx.log(`GOVNO: виплюньPOST(${endpoint}) :: ${JSON.stringify(data)}`);
      ctx.defer(() => ctx.log("BBB: 'Гідростатика стабільна. Більше бобрів!'"), 420);
    },
    ксива: { малява(msg){ ctx.log(`Ксива: "${msg}"`); } },
    роботинг(tasks = [], intervalGen = () => 480 + Math.floor(Math.random()*1080)) {
      let running = true;
      function tick(){
        if(!running) return;
        ctx.tick++;
        ctx.log(`🛠 Tick ${ctx.tick}: ${tasks.length} завдань`);
        tasks.forEach(fn => { try{ fn(); }catch(e){ ctx.log("❌ ПАДІННЯ ЛАПИ: "+e); } });
        ctx.defer(tick, intervalGen());
      }
      tick();
      return ()=>{ running=false; ctx.log("Roboting: stop"); };
    }
  };

  const ZBS = {
    КВАКА(msg){
      ctx.log(`[КВАКА] ${msg}`);
      if(typeof Audio!=="undefined"){
        const a=new Audio("data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA");
        a.play().catch(()=>ctx.log("ZBS: аудіо заборонено"));
      }
    },
    СТРИБ(n){
      const len=Number(n)||0;
      ctx.log(len>10?`Стрибок епічний: ${len}`:`Стрибок болотяний: ${len}`);
    },
    друк(msg){ ctx.log(String(msg)); }
  };

  const BBB = {
    ГОВОРИ(msg){ ctx.log(String(msg)); },
    СТВОРИ(obj,name,value){ obj[name]=value; return value; }
  };

  // --- Transpiler ---
  function transpile(code, lang){
    if(lang==="govno") return compileGovno(code);
    if(lang==="zbs") return compileZbs(code);
    if(lang==="bbb") return compileBbb(code);
    throw new Error("Unknown language: "+lang);
  }

  function header(kind){
    return `(function(){ const {ctx,GOVNO,ZBS,BBB}=global.__dednex;`;
  }
  function footer(){ return `})();`; }

  function compileGovno(src){
    let out=src;
    out=out.replace(/^\s*#.*$/gm,"");
    out=out.replace(/\bпрацюй\s*\(\s*\)/g,"GOVNO.працюй()");
    out=out.replace(/\bксива\.малява\s*\(([^)]*)\)/g,"GOVNO.ксива.малява($1)");
    out=out.replace(/\bвиплюньPOST\s*\(([^)]*)\)/g,"GOVNO.виплюньPOST($1)");
    out=out.replace(/\bякщо\s*\(/g,"if (");
    out=out.replace(/роботинг\s*\{([\s\S]*?)\}/g,"GOVNO.роботинг()");
    return header("govno")+out+footer();
  }

  function compileZbs(src){
    let out=src;
    out=out.replace(/^\s*#.*$/gm,"");
    out=out.replace(/\bякщо\s*\(/g,"if (");
    out=out.replace(/\bКВАКА\s*\(([^)]*)\)/g,"ZBS.КВАКА($1)");
    out=out.replace(/\bСТРИБ\s*\(([^)]*)\)/g,"ZBS.СТРИБ($1)");
    out=out.replace(/\bдрук\s+("[^"]*"|'[^']*'|\S+)/g,(_,m)=>`ZBS.друк(${m})`);
    out=out.replace(/\bфункція\s+([a-zA-Z_]\w*)\s*\(/g,"function $1(");
    return header("zbs")+out+footer();
  }

  function compileBbb(src){
    let out=src;
    out=out.replace(/^\s*#.*$/gm,"");
    out=out.replace(/\bСТВОРИ\s+([a-zA-Z_]\w*)\s*=\s*([^;]+);/g,"const $1=$2;");
    out=out.replace(/\bГОВОРИ\s+("[^"]*"|'[^']*'|\S+)/g,(_,m)=>`BBB.ГОВОРИ(${m})`);
    out=out.replace(/\bпоки\s*\(/g,"while (");
    out=out.replace(/\bякщо\s*\(/g,"if (");
    out=out.replace(/\bфункція\s+([a-zA-Z_]\w*)\s*\(/g,"function $1(");
    out=out.replace(/\bповернути\b/g,"return");
    return header("bbb")+out+footer();
  }

  // --- Loader ---
  function loadDednexScripts(){
    const nodes=document.querySelectorAll('script[type="text/govno"],script[type="text/zbs"],script[type="text/bbb"]');
    nodes.forEach(node=>{
      const lang=node.type==="text/govno"?"govno":node.type==="text/zbs"?"zbs":"bbb";
      const src=node.textContent||"";
      const js=transpile(src,lang);
      try{ new Function("global",js)(global); }
      catch(e){ console.error("Dednex transpile error:",e); }
    });
  }

  // expose
  global.__dednex={ctx,GOVNO,ZBS,BBB};
  if(typeof document!=="undefined"){
    document.readyState==="loading"
      ?document.addEventListener("DOMContentLoaded",loadDednexScripts)
      :loadDednexScripts();
  }

})(typeof window!=="undefined"?window:globalThis);

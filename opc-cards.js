
(function(){
  "use strict";
  if(window.__opcCards) return; window.__opcCards=true;var __opcS=document.createElement("style");__opcS.textContent=".op-poem-sr+.opc-share{display:none!important}.opc-share{margin:22px 0 20px;display:flex;gap:9px;align-self:flex-start;width:fit-content;align-items:center;background:none;border:0;cursor:pointer;padding:6px 0;color:#0153db;font-family:\"basic-sans\",system-ui,sans-serif;text-align:left} .opc-share .l{font-size:12.5px;text-transform:uppercase;letter-spacing:.22em;border-bottom:1.5px solid transparent;padding-bottom:2px;transition:border-color .18s} .opc-share:hover .l{border-color:#0153db} .opc-share .opc-plane{width:15px;height:15px;display:block;flex:0 0 auto;transition:transform .22s cubic-bezier(.3,.9,.4,1)} .opc-share:hover .opc-plane{transform:translate(2px,-2px)} @media (prefers-reduced-motion:reduce){.opc-share .opc-plane{transition:none}} #opc-chip{position:absolute;z-index:99998;display:none;font-family:\"basic-sans\",system-ui,sans-serif;font-size:12px;text-transform:uppercase;letter-spacing:.18em;background:#0a090c;color:#fefcff;padding:8px 15px;border-radius:11px;cursor:pointer;box-shadow:0 8px 22px rgba(0,0,0,.22);white-space:nowrap;user-select:none} #opc-chip:after{content:\"\";position:absolute;left:50%;bottom:-6px;transform:translateX(-50%);border:6px solid transparent;border-top-color:#0a090c;border-bottom:0} #opc-overlay{position:fixed;inset:0;z-index:99999;display:none;background:rgba(20,18,22,.55);backdrop-filter:blur(3px);align-items:center;justify-content:center;padding:22px} #opc-overlay *{box-sizing:border-box} .opc-modal{background:#fefcff;border-radius:16px;max-width:560px;width:100%;padding:20px;box-shadow:0 24px 70px rgba(0,0,0,.4);max-height:94vh;overflow:auto;font-family:\"basic-sans\",system-ui,sans-serif} .opc-opts{display:flex;gap:20px;flex-wrap:wrap;justify-content:center;align-items:center;margin-bottom:16px} .opc-grp{display:flex;align-items:center;gap:8px} .opc-grp>span{font-size:10.5px;text-transform:uppercase;letter-spacing:.14em;color:#6b6b70} .opc-seg{display:inline-flex;border:1px solid #e7e3ea;border-radius:11px;overflow:hidden} .opc-seg button{font-family:inherit;font-size:12.5px;border:0;background:transparent;padding:7px 14px;cursor:pointer;color:#6b6b70} .opc-seg button.on{background:#0a090c;color:#fefcff} .opc-pvwrap{display:flex;justify-content:center;margin:4px 0 12px} #opc-pv{max-width:100%;max-height:54vh;height:auto;width:auto;border-radius:10px;box-shadow:0 10px 30px rgba(0,0,0,.28)} #opc-nav{display:none;align-items:center;justify-content:center;gap:16px;margin:0 0 14px} #opc-nav .n{font-size:12px;letter-spacing:.1em;color:#6b6b70} .opc-pgbtn{font-family:inherit;width:34px;height:34px;border:1px solid #e7e3ea;background:#fefcff;border-radius:11px;cursor:pointer;font-size:16px;color:#0a090c} .opc-pgbtn:disabled{opacity:.35;cursor:default} .opc-acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap} .opc-btn{font-family:inherit;font-size:14px;display:inline-flex;align-items:center;gap:8px;padding:11px 18px;border-radius:11px;cursor:pointer;border:1px solid #0a090c;background:#0a090c;color:#fefcff} .opc-btn.ghost{background:transparent;color:#0a090c} .opc-x{float:right;margin:-6px -4px 0 0;border:0;background:transparent;font-size:22px;line-height:1;cursor:pointer;color:#6b6b70}";(document.head||document.documentElement).appendChild(__opcS);
  try{ console.log("%c[ONLY POEMS] share-cards v32 loaded","color:#0153db;font-weight:bold"); }catch(e){}

  var STACK="data:image/png;base64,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";
  var THEMES={light:{bg:"#fefcff",ink:"#0a090c",sub:"#5b5661"},dark:{bg:"#000000",ink:"#fefcff",sub:"#b7b3bd"}};
  var TACC={light:"#0153db",dark:"#ff84f9"};
  var UI="basic-sans"; var SEL_CAP=700;
  function fBody(s){return "400 "+s+'px "calluna",Georgia,serif';}
  function fPoet(s){return "400 "+s+'px "calluna",Georgia,serif';}
  function fItal(s){return "italic 400 "+s+'px "calluna",Georgia,serif';}
  /* v28: titles are set 20% larger, letterspaced, and thickened with a hairline outline in their own colour (Raffine has no weight between Regular and Medium). */
  var T_UP=1.2, T_TRK=0.045, T_STK=0.0156, T_MIN=60, P_MIN=30; /* v30: one minimum title and poet size on every card, typed or image */
  function fTitle(s){return "500 "+s+'px "cofo-raffine",Georgia,serif';}
  function measure(segs){var h=0;segs.forEach(function(s){h+=(s.spacer!=null?s.spacer:s.lh);});return h;}

  var logo=new Image(); logo.src=STACK; var logoReady=new Promise(function(r){logo.onload=r;logo.onerror=r;});
  var fontsReady=(function(){try{return Promise.all([
    document.fonts.load('400 1em "calluna"'),document.fonts.load('italic 400 1em "calluna"'),document.fonts.load('700 1em "calluna"'),document.fonts.load('italic 700 1em "calluna"'),
    document.fonts.load('700 1em "cofo-raffine"'),document.fonts.load('400 1em "basic-sans"'),document.fonts.load('500 1em "basic-sans"')
  ]).then(function(){return document.fonts.ready;}).catch(function(){});}catch(e){return Promise.resolve();}})();

  function wrap(ctx,text,maxW){ if(!text||!text.trim())return [""]; var ws=text.split(/\s+/),out=[],c=""; for(var i=0;i<ws.length;i++){var t=c?c+" "+ws[i]:ws[i]; if(ctx.measureText(t).width<=maxW||!c)c=t; else{out.push(c);c=ws[i];}} if(c)out.push(c); return out; }
  /* v19: styled-run text. A line is a list of runs [{t,it,b,sup}] so inline italics, bold and
     superscripts survive onto the card. */
  function fRun(s,it,b){ return (it?"italic ":"")+(b?"700 ":"400 ")+s+'px "calluna",Georgia,serif'; }
  function wFont(fs,f){ return fRun(f.sup?Math.max(Math.round(fs*0.62),12):fs, f.it, f.b); }
  function sameSty(a,c){ return a.it===c.it&&a.b===c.b&&a.sup===c.sup; }
  function tokenize(runs){ var toks=[],cur=null; runs.forEach(function(r){ r.t.split(/(\s+)/).forEach(function(p){ if(!p) return; if(/^\s+$/.test(p)){ cur=null; if(p.length>1&&toks.length) toks.push({gap:p.length}); } else { if(!cur){cur={frags:[]};toks.push(cur);} var lf=cur.frags[cur.frags.length-1]; if(lf&&sameSty(lf,r)) lf.t+=p; else cur.frags.push({t:p,it:r.it,b:r.b,sup:r.sup}); } }); }); return toks; }
  function tokW(ctx,tok,fs){ if(tok.gap){ ctx.font=fBody(fs); return tok.gap*ctx.measureText(" ").width; } var w=0; tok.frags.forEach(function(f){ ctx.font=wFont(fs,f); w+=ctx.measureText(f.t).width; }); return w; }
  function wrapRuns(ctx,runs,maxW,fs){ var toks=tokenize(runs); if(!toks.length) return []; ctx.font=fBody(fs); var spaceW=ctx.measureText(" ").width; var out=[],line=[],w=0; toks.forEach(function(tk){ if(tk.gap){ if(line.length){ line.push(tk); w+=tk.gap*spaceW; } return; } var tw=tokW(ctx,tk,fs),prev=line[line.length-1],sep=line.length?(prev&&prev.gap?0:spaceW):0,nw=w+sep+tw; if(line.length&&nw>maxW){ while(line.length&&line[line.length-1].gap) line.pop(); if(line.length) out.push({words:line}); line=[tk]; w=tw; } else { line.push(tk); w=nw; } }); while(line.length&&line[line.length-1].gap) line.pop(); if(line.length) out.push({words:line}); return out; }
  /* Walk a DOM subtree into lines of styled runs. Splits on <br> at ANY depth (v18 only saw
     direct children, so a <br> inside an <em> silently fused two lines) and around nested
     block elements; tracks italic from every ancestor, so inline <em>/<i> runs are kept. */
  function runsFromNode(root,baseIt){
    var BLK=/^(P|DIV|H1|H2|H3|H4|H5|H6|BLOCKQUOTE|LI|PRE|UL|OL)$/;
    var lines=[],cur=[];
    function isIt(el){ if(/^(EM|I)$/.test(el.tagName)) return true; try{ return ((getComputedStyle(el).fontStyle)||"").indexOf("italic")===0; }catch(e){ return false; } }
    function isB(el){ if(/^(STRONG|B)$/.test(el.tagName)) return true; try{ return (parseInt(getComputedStyle(el).fontWeight,10)||400)>=600; }catch(e){ return false; } }
    function flush(){ lines.push(cur); cur=[]; }
    function txt(t,sty){ t.split(/[\u2028\u2029]/).forEach(function(p,i){ if(i) flush(); if(p) cur.push({t:p,it:sty.it,b:sty.b,sup:sty.sup}); }); }   // U+2028/29 are line breaks too
    (function walk(node,sty){
      [].slice.call(node.childNodes).forEach(function(n){
        if(n.nodeType===3){ if(n.textContent) txt(n.textContent,sty); return; }
        if(n.nodeType!==1) return;
        if(n.tagName==="BR"){ flush(); return; }
        var blk=BLK.test(n.tagName);
        if(blk&&cur.length) flush();
        walk(n,{it:sty.it||isIt(n), b:sty.b||isB(n), sup:sty.sup||n.tagName==="SUP"});
        if(blk&&cur.length) flush();
      });
    })(root,(function(){ var el=(root.nodeType===1&&root.tagName!=="DIV")?root:null; return {it:!!baseIt||(el?isIt(el):false), b:el?isB(el):false, sup:false}; })());
    flush();
    return lines.map(function(rs){
      // NBSP -> space; kill true invisibles; strip zero-width joiners ONLY at whitespace/edges
      // (Webflow editor litter) so emoji ZWJ sequences inside words survive.
      var m=[]; rs.forEach(function(r){ var t=r.t.replace(/\u00a0/g," ").replace(/[\u200b\u200c\u2060\ufeff]/g,"").replace(/(^|\s)\u200d+/g,"$1").replace(/\u200d+(?=\s|$)/g,""); if(!t) return; var L=m[m.length-1]; if(L&&sameSty(L,r)) L.t+=t; else m.push({t:t,it:r.it,b:r.b,sup:r.sup}); });
      while(m.length){ m[m.length-1].t=m[m.length-1].t.replace(/\s+$/,""); if(m[m.length-1].t) break; m.pop(); }
      return {t:m.map(function(r){return r.t;}).join(""),runs:m};
    });
  }
  function tintLogo(ctx,x,y,h,color){ var w=h*(logo.naturalWidth/logo.naturalHeight||0.946),s=2; var off=document.createElement("canvas");off.width=w*s;off.height=h*s; var o=off.getContext("2d");o.scale(s,s); o.drawImage(logo,0,0,w,h);o.globalCompositeOperation="source-in";o.fillStyle=color;o.fillRect(0,0,w,h); ctx.drawImage(off,x,y,w,h); }

  function GEO(f){return f==="9x16"?[1080,1920]:[1080,1350];}
  function LAYOUT(W,H){return {padX:112,areaTop:150,lineY:H-150,maxW:W-224,availH:(H-174)-150,hang:38};}

  /* v21: internal NBSP runs (2+) survive as caesura gaps on cards (tokenize/wrapRuns/draw). v20: image poems — visual poems stored as an image asset (or an inline figure image).
     The image is drawn onto the card under the usual title/poet header. Webflow's asset CDN
     sends CORS headers, so crossOrigin="anonymous" keeps the canvas exportable. */
  var IMGEXT=/\.(jpe?g|png|webp|gif|avif)(?=$|[?#])/i;
  var __opcImgs={};
  function loadImg(u){ if(__opcImgs[u]) return __opcImgs[u]; __opcImgs[u]=new Promise(function(res,rej){ var im=new Image(); im.crossOrigin="anonymous"; im.onload=function(){res(im);}; im.onerror=function(){delete __opcImgs[u]; rej(new Error("img"));}; im.src=u; }); return __opcImgs[u]; }
  function planImage(ctx,o,W,H,img){
    var T=THEMES[o.theme],acc=TACC[o.theme],L=LAYOUT(W,H),s=[];
    var tS=T_MIN; ctx.font=fTitle(tS); ctx.letterSpacing=(tS*T_TRK)+"px";
    wrap(ctx,o.title,L.maxW).forEach(function(t){ s.push({text:t,font:fTitle(tS),color:acc,lh:tS*1.18,x:0,tS:tS}); }); ctx.letterSpacing="0px";
    if(o.poet){ s.push({spacer:14}); s.push({text:o.poet,font:fPoet(P_MIN),color:acc,lh:P_MIN*1.5,x:0}); }
    s.push({spacer:36});
    /* v23: a tall poem image is no longer crushed onto one card. Scale by WIDTH, then cut the
       image into card-height slices and hand them back as pages[] — the modal pager already
       drives those. Cuts snap to the widest run of blank pixel rows nearby, so no line is ever
       bisected; on a stitched multi-page poem that lands on the original page breaks. */
    var hH=measure(s), availH=Math.max(L.availH-hH,200);
    /* v27: a poem image with wide paper margins is cropped to its ink first, and a cropped poem that can be read whole stays on ONE card (a shaped poem cut across cards loses its shape). Images already trimmed to the ink are untouched and paginate as before. */
    var raw0=img; img=trimInk(img); var trimmed=(img!==raw0);
    var iw0=img.naturalWidth||img.width, ih0=img.naturalHeight||img.height;
    var kw=Math.min(L.maxW/iw0,trimmed?1.5:2.5), pages=[], kf=Math.min(kw,availH/ih0);
    if(ih0*kw<=availH||(trimmed&&kf>=0.6)){ var k=kf, p=s.slice();
      p.push({img:img,sy:0,sh:ih0,iw:iw0*k,ih:ih0*k,lh:ih0*k,blend:true}); pages.push(p); }
    else { var cuts=sliceImg(img,iw0,ih0,Math.floor(availH/kw));
      for(var ci=0;ci<cuts.length;ci++){ var q=s.slice(), qh=cuts[ci][1]-cuts[ci][0];
        q.push({img:img,sy:cuts[ci][0],sh:qh,iw:iw0*kw,ih:qh*kw,lh:qh*kw,blend:true}); pages.push(q); } }
    return {pages:pages,centered:true,L:L,T:T,acc:acc};
  }
  /* v27: crop a poem image to its ink (plus a small margin). Returns a canvas, or the image itself when there is little to trim or the pixels cannot be read. */
  function trimInk(img){
    if(img.__opcTrim!==undefined) return img.__opcTrim||img;
    var out=null;
    try{ var w=img.naturalWidth||img.width, h=img.naturalHeight||img.height;
      var c=document.createElement("canvas"); c.width=w; c.height=h; var x=c.getContext("2d",{willReadFrequently:true});
      x.fillStyle="#fff"; x.fillRect(0,0,w,h); x.drawImage(img,0,0);
      var d=x.getImageData(0,0,w,h).data, l=w, r=-1, t=-1, b=-1;
      for(var yy=0;yy<h;yy++){ var row=yy*w, hit=false;
        for(var xx=0;xx<w;xx++){ if(d[(row+xx)*4]<235){ hit=true; if(xx<l)l=xx; break; } }
        if(hit){ for(var xr=w-1;xr>r;xr--){ if(d[(row+xr)*4]<235){ r=xr; break; } } if(t<0)t=yy; b=yy; } }
      if(r>=l&&b>=t){ var m=Math.round(Math.max(w,h)*0.015); l=Math.max(0,l-m); t=Math.max(0,t-m); r=Math.min(w-1,r+m); b=Math.min(h-1,b+m);
        var cw=r-l+1, ch=b-t+1;
        if(cw<=w*0.9||ch<=h*0.9){ out=document.createElement("canvas"); out.width=cw; out.height=ch; out.getContext("2d").drawImage(c,l,t,cw,ch,0,0,cw,ch); out.src=(img.src||"")+"#ink"; } }
    }catch(e){ out=null; }
    img.__opcTrim=out||0; return out||img;
  }
  var __opcCuts={};
  function sliceImg(img,w,h,maxH){
    var key=(img.src||"")+"|"+maxH; if(__opcCuts[key]) return __opcCuts[key];
    var rows=null;
    try{ var cc=document.createElement("canvas"); cc.width=w; cc.height=h;
      var cx=cc.getContext("2d",{willReadFrequently:true});
      cx.fillStyle="#fff"; cx.fillRect(0,0,w,h); cx.drawImage(img,0,0);
      var d=cx.getImageData(0,0,w,h).data; rows=new Uint8Array(h);
      for(var y=0;y<h;y++){ var b=y*w; for(var x2=0;x2<w;x2+=2){ if(d[(b+x2)*4]<235){ rows[y]=1; break; } } }
    }catch(e){ rows=null; }
    var cuts=[],s0=0;
    if(!rows){ while(h-s0>maxH){ cuts.push([s0,s0+maxH]); s0+=maxH; } cuts.push([s0,h]); __opcCuts[key]=cuts; return cuts; }
    var lo=Math.round(maxH*0.35);
    while(h-s0>maxH){ var lim=s0+maxH,best=-1,bs=-1;
      for(var y2=lim;y2>s0+lo;y2--){ if(rows[y2])continue;
        var a=y2; while(a>0&&!rows[a-1])a--; var b2=y2; while(b2<h-1&&!rows[b2+1])b2++;
        var mid=Math.round((a+b2)/2); if(mid>lim)mid=lim;
        if(mid>s0+lo){ var sc=Math.min(b2-a+1,260)*2-(lim-mid)*0.35; if(sc>bs){ bs=sc; best=mid; } }
        y2=a; }
      if(best<0)best=lim; cuts.push([s0,best]); s0=best; }
    cuts.push([s0,h]); __opcCuts[key]=cuts; return cuts;
  }

  function plan(ctx,o,W,H){
    var T=THEMES[o.theme],acc=TACC[o.theme],L=LAYOUT(W,H);
    var hardMax=o.mode==="selection"?80:58, minFS=o.mode==="selection"?24:30;
    ctx.letterSpacing="0px"; ctx.font=fBody(100);
    var THRESH=50, all=o.lines.map(function(l){return l.t.trim();}).join(""), avgW=all.length?ctx.measureText(all).width/all.length:48, widest=1;
    o.lines.forEach(function(l){ var c=l.t.trim(); if(c) widest=Math.max(widest,ctx.measureText(c).width); });
    var effW=Math.min(widest,avgW*THRESH), noWrapFS=Math.floor(100*L.maxW/effW);
    function header(fs){ var s=[]; if(o.mode==="poem"){ var tS=Math.max(T_MIN,Math.round(Math.min(Math.round(fs*1.5),84)*T_UP)); ctx.font=fTitle(tS); ctx.letterSpacing=(tS*T_TRK)+"px";
        wrap(ctx,o.title,L.maxW).forEach(function(t){s.push({text:t,font:fTitle(tS),color:acc,lh:tS*1.18,x:0,tS:tS});}); ctx.letterSpacing="0px";
        if(o.poet){ var pS=Math.max(P_MIN,Math.min(fs*0.8,34)); s.push({spacer:fs*0.34}); s.push({text:o.poet,font:fPoet(pS),color:acc,lh:pS*1.5,x:0}); }
        s.push({spacer:fs*0.95}); } return s; }
    function body(fs){ var s=[]; var lh=(o.prose?1.55:1.44)*fs, gap=fs*0.86; ctx.font=fBody(fs); ctx.letterSpacing="0px"; var spaceW=ctx.measureText(" ").width||fs*0.28; var epiFs=Math.min(fs*0.8,34), tab=4*spaceW;
        o.lines.forEach(function(l){
          var txt=l.t;
          if(!txt.trim()){ s.push({spacer:gap}); return; }
          var runs=(l.runs&&l.runs.length)?l.runs:[{t:txt,it:!!l.it,b:false,sup:false}];
          if(o.prose){ wrapRuns(ctx,runs,L.maxW,fs).forEach(function(seg,i,arr){ s.push({words:seg.words,justify:i<arr.length-1,fs:fs,color:T.ink,lh:lh,x:0,jw:L.maxW}); }); return; }
          if(l.it){ wrapRuns(ctx,runs.map(function(r){return {t:r.t,it:true,b:!!r.b,sup:!!r.sup};}),L.maxW-tab,epiFs).forEach(function(seg,i){ s.push({words:seg.words,fs:epiFs,color:T.sub,lh:epiFs*1.5,x:tab+(i>0?L.hang:0)}); }); return; }   // epigraph: poet-name size, italic, tab-indented
          var lead=txt.match(/^ */)[0].length, indent=lead*spaceW;
          var avail=Math.max(L.maxW-indent, L.maxW*0.45);
          wrapRuns(ctx,runs,avail,fs).forEach(function(seg,i){ s.push({words:seg.words,fs:fs,color:T.ink,lh:lh,x:indent+(i>0?L.hang:0)}); });
        }); return s; }
    function attr(fs){ var s=[],a=Math.min(Math.max(fs*0.42,23),31); s.push({spacer:fs*1.1}); if(o.poet) s.push({text:"— "+o.poet,font:fPoet(a),color:acc,lh:a*1.42,x:0}); if(o.title && !o.interview) s.push({text:'from “'+o.title+'”',font:fItal(a*0.96),color:T.sub,lh:a*1.42,x:0}); return s; }
    function noteSegs(fs){ var s=[]; if(!o.note||o.mode!=="poem") return s; var nfs=Math.max(Math.round(fs*0.6),20); ctx.letterSpacing="0px"; s.push({spacer:fs*1.15,note:true}); var runs=[{t:"Note",it:false,b:true,sup:false},{t:"  ",it:false,b:false,sup:false}].concat(o.note); wrapRuns(ctx,runs,L.maxW,nfs).forEach(function(seg){ s.push({words:seg.words,fs:nfs,color:T.ink,lh:nfs*1.45,x:0,note:true}); }); return s; }
    var fs;
    for(fs=Math.min(hardMax,Math.max(noWrapFS,minFS)); fs>=minFS; fs-=2){ var A=header(fs).concat(body(fs),o.mode==="selection"?attr(fs):noteSegs(fs)); if(measure(A)<=L.availH) return {pages:[A],centered:true,L:L,T:T,acc:acc}; }
    if(o.mode==="selection"){ return {pages:[body(minFS).concat(attr(minFS))],centered:true,L:L,T:T,acc:acc}; }
    fs=minFS; var h=header(fs), flow=body(fs).concat(o.mode==="selection"?attr(fs):noteSegs(fs)); var hH=measure(h), pages=[],page=[],used=0,first=true;
    flow.forEach(function(s){ var sh=s.spacer!=null?s.spacer:s.lh, lim=first?L.availH-hH:L.availH; if(used+sh>lim&&page.length){ pages.push(first?h.concat(page):page); first=false; page=[]; used=0; } if(!page.length&&s.spacer!=null) return; page.push(s); used+=sh; });
    if(page.length) pages.push(first?h.concat(page):page);
    return {pages:pages,centered:false,L:L,T:T,acc:acc};
  }

  function draw(canvas,o,pl,idx){
    var sc=2,g=GEO(o.format),W=g[0],H=g[1],L=pl.L,T=pl.T,acc=pl.acc,segs=pl.pages[idx];
    canvas.width=W*sc;canvas.height=H*sc; var ctx=canvas.getContext("2d"); ctx.setTransform(sc,0,0,sc,0,0);
    ctx.fillStyle=T.bg; ctx.fillRect(0,0,W,H);
    /* v25: the credit line sits at the foot of the last card, not right under the poem */
    var nts=segs.filter(function(s){return s.note;}),nG=0,nH=0; if(nts.length){ segs=segs.filter(function(s){return !s.note;}); nts=nts.filter(function(s){ if(s.spacer!=null){nG+=s.spacer;return false;} return true; }); nH=measure(nts); }
    var y=L.areaTop+(pl.centered?Math.max(0,(L.availH-nH-nG-measure(segs))/2):0); ctx.textAlign="left"; ctx.textBaseline="alphabetic";
    function DR(s){ if(s.spacer!=null){y+=s.spacer;return;}
      if(s.img){ var ix=L.padX+(L.maxW-s.iw)/2; try{ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";}catch(e){}
        var sy0=s.sy||0, sw0=s.img.naturalWidth||s.img.width, sh0=s.sh||(s.img.naturalHeight||s.img.height);
        if(s.blend){ /* v23: the poem is black ink on white paper, so let the card show through:
             multiply on a light card; on a dark one invert (difference against white, which older
             Safari supports where ctx.filter does not) and screen. */
          var dk=(o.theme==="dark"), off=document.createElement("canvas"); off.width=sw0; off.height=sh0;
          var oc=off.getContext("2d"); oc.drawImage(s.img,0,sy0,sw0,sh0,0,0,sw0,sh0);
          if(dk){ oc.globalCompositeOperation="difference"; oc.fillStyle="#ffffff"; oc.fillRect(0,0,sw0,sh0); }
          ctx.save(); ctx.globalCompositeOperation=dk?"screen":"multiply";
          ctx.drawImage(off,ix,y,s.iw,s.ih); ctx.restore(); }
        else ctx.drawImage(s.img,0,sy0,sw0,sh0,ix,y,s.iw,s.ih);
        y+=s.ih; return; }
      ctx.fillStyle=s.color; ctx.letterSpacing=(s.tS?s.tS*T_TRK:0)+"px"; y+=s.lh*0.78;
      if(s.words){ var fs=s.fs; ctx.font=fBody(fs); var spaceW=ctx.measureText(" ").width; var cx=L.padX+(s.x||0);
        if(s.justify&&s.words.length>1){ var wsum=0; s.words.forEach(function(tk){wsum+=tokW(ctx,tk,fs);}); var gp=(s.jw-wsum)/(s.words.length-1); cx=L.padX;
          s.words.forEach(function(tk){ if(tk.gap){ cx+=tokW(ctx,tk,fs)+gp; return; } tk.frags.forEach(function(f){ ctx.font=wFont(fs,f); ctx.fillText(f.t,cx,y-(f.sup?fs*0.33:0)); cx+=ctx.measureText(f.t).width; }); cx+=gp; }); }
        else { var pg=false; s.words.forEach(function(tk,i){ if(tk.gap){ cx+=tk.gap*spaceW; pg=true; return; } if(i&&!pg)cx+=spaceW; pg=false; tk.frags.forEach(function(f){ ctx.font=wFont(fs,f); ctx.fillText(f.t,cx,y-(f.sup?fs*0.33:0)); cx+=ctx.measureText(f.t).width; }); }); } }
      else { ctx.font=s.font; ctx.fillText(s.text,L.padX+(s.x||0),y); if(s.tS){ ctx.save(); ctx.strokeStyle=s.color; ctx.lineWidth=s.tS*T_STK; ctx.lineJoin="round"; ctx.strokeText(s.text,L.padX+(s.x||0),y); ctx.restore(); } } y+=s.lh*0.22; }
    segs.forEach(DR); if(nts.length){ y=L.areaTop+L.availH-nH; nts.forEach(DR); }
    var lineY=L.lineY, lh2=64, lw=lh2*(logo.naturalWidth/logo.naturalHeight||0.946);
    tintLogo(ctx,W-L.padX-lw,lineY+22,lh2,acc);
    if(pl.pages.length>1){ ctx.textAlign="left"; ctx.font='500 19px "'+UI+'",sans-serif'; ctx.globalAlpha=0.55; ctx.fillStyle=acc; ctx.fillText((idx+1)+" / "+pl.pages.length,L.padX,lineY+22+lh2*0.6); ctx.globalAlpha=1; }
  }

  /* ---------- read the poem off the page ---------- */
  function meta(){
    var out={title:"",poet:"",type:""};
    var s=document.querySelectorAll('script[type="application/ld+json"]');
    for(var i=0;i<s.length;i++){ try{ var j=JSON.parse(s[i].textContent); var a=Array.isArray(j)?j:(j["@graph"]||[j]);
      a.forEach(function(o){ var t=(o&&o["@type"]||"")+""; if(/CreativeWork|Poem|Article|BlogPosting|Book|SocialMediaPosting/i.test(t)){ if(!out.title) out.title=o.name||o.headline||""; if(!out.type) out.type=t; var au=o.author; if(au&&!out.poet) out.poet=((Array.isArray(au)?au[au.length-1]:au)||{}).name||""; } if(/^Person$/i.test(t)&&!out.poet) out.poet=o.name||""; });
    }catch(e){} }
    if(!out.title){ var h=document.querySelector("h1"); if(h) out.title=h.textContent.trim(); }
    return out;
  }
  function bodyEl(){ return [].slice.call(document.querySelectorAll(".w-richtext")).filter(function(el){ return el.getClientRects().length && !el.closest('nav,.w-nav,footer,.footer,[class*="footer"]'); })[0]; }
  function readPoem(rt){
    var BLOCK=/^(P|H1|H2|H3|H4|H5|H6|BLOCKQUOTE|LI|PRE|UL|OL)$/;
    var kids=[]; [].slice.call(rt.children).forEach(function(c){ if(!BLOCK.test(c.tagName)) return; if(/^(UL|OL)$/.test(c.tagName)) kids=kids.concat([].slice.call(c.children).filter(function(li){return li.tagName==="LI";})); else kids.push(c); });
    // count only MEANINGFUL <br>s (something visible follows them in their block) — a trailing
    // <br>+zero-width the editor leaves at a paragraph's end must not veto prose detection
    var brCount=0; kids.forEach(function(k){ [].slice.call(k.querySelectorAll("br")).forEach(function(br){ try{ var r=document.createRange(); r.selectNodeContents(k); r.setStartAfter(br); if(r.toString().replace(/[\u200b-\u200d\u2060\ufeff\u00a0\s]/g,"").length) brCount++; }catch(e){ brCount++; } }); });
    var ne=kids.filter(function(k){return k.textContent.trim();});
    var avg=ne.length?ne.reduce(function(a,k){return a+k.textContent.trim().length;},0)/ne.length:0;
    var prose=(rt.classList&&rt.classList.contains("op-prose-poem"))||(brCount===0&&avg>=120), linePerBlock=brCount===0&&avg<70;
    var lines=[];
    function gap(){ if(lines.length&&lines[lines.length-1].t!=="") lines.push({t:"",runs:[],it:false}); }
    kids.forEach(function(b){
      var txt=b.textContent.trim();
      if(!txt){ gap(); return; }
      if(!linePerBlock) gap();
      var bl=runsFromNode(b,false);
      var allIt=true; bl.forEach(function(l){ l.runs.forEach(function(r){ if(r.t.trim()&&!r.it) allIt=false; }); });   // whole block italic → epigraph
      bl.forEach(function(l){ lines.push({t:l.t,runs:l.runs,it:allIt&&!!l.t.trim()}); });
    });
    while(lines.length&&!lines[0].t) lines.shift();
    while(lines.length&&!lines[lines.length-1].t) lines.pop();
    return {lines:lines,prose:prose};
  }

  /* ---------- modal ---------- */
  var box=document.createElement("div");
  box.innerHTML='<div id="opc-overlay"><div class="opc-modal"><button class="opc-x" id="opc-close" aria-label="Close">×</button>'
    +'<div class="opc-opts"><div class="opc-grp"><span>Theme</span><div class="opc-seg" id="opc-theme"><button data-v="light" class="on">Light</button><button data-v="dark">Dark</button></div></div>'
    +'<div class="opc-grp"><span>Size</span><div class="opc-seg" id="opc-fmt"><button data-v="4x5" class="on">4:5</button><button data-v="9x16">9:16</button></div></div></div>'
    +'<div class="opc-pvwrap"><canvas id="opc-pv"></canvas></div>'
    +'<div id="opc-nav"><button class="opc-pgbtn" id="opc-prev">‹</button><span class="n" id="opc-lbl">1 / 1</span><button class="opc-pgbtn" id="opc-next">›</button></div>'
    +'<div class="opc-acts"><button class="opc-btn" id="opc-do-share">Share ↗</button><button class="opc-btn ghost" id="opc-do-dl">Download</button><button class="opc-btn ghost" id="opc-do-copy">Copy image</button></div></div></div>'
    +'<div id="opc-chip">Share</div>';
  document.body.appendChild(box);
  var overlay=document.getElementById("opc-overlay"), pv=document.getElementById("opc-pv"), chip=document.getElementById("opc-chip");
  var mctx=document.createElement("canvas").getContext("2d");
  var st={theme:"light",fmt:"4x5",page:0}, cur=null;

  function render(){ if(!cur) return; var waits=[logoReady,fontsReady];
    if(cur.mode==="image") waits.push(loadImg(cur.imgUrl).then(function(im){cur.__img=im;}).catch(function(){cur.__img=null;}));
    Promise.all(waits).then(function(){ var g=GEO(st.fmt);
    if(cur.mode==="image"){ if(!cur.__img){ overlay.style.display="none"; alert("Couldn\u2019t load the poem image \u2014 please try again."); return; } cur.plan=planImage(mctx,mk(),g[0],g[1],cur.__img); }
    else cur.plan=plan(mctx,mk(),g[0],g[1]); if(st.page>=cur.plan.pages.length)st.page=0; draw(pv,mk(),cur.plan,st.page); var n=cur.plan.pages.length,nav=document.getElementById("opc-nav"); if(n>1){nav.style.display="flex";document.getElementById("opc-lbl").textContent=(st.page+1)+" / "+n;document.getElementById("opc-prev").disabled=st.page===0;document.getElementById("opc-next").disabled=st.page===n-1;} else nav.style.display="none"; }); }
  function mk(){ return {mode:cur.mode,title:cur.title,poet:cur.poet,lines:cur.lines,prose:cur.prose,article:cur.article,interview:cur.interview,imgUrl:cur.imgUrl,note:cur.note,theme:st.theme,format:st.fmt}; }
  function open(o){ cur=o; st.page=0; overlay.style.display="flex"; render(); }
  function segBtns(id,key){ [].slice.call(document.querySelectorAll("#"+id+" button")).forEach(function(b){ b.onclick=function(){ st[key]=b.dataset.v; [].slice.call(document.querySelectorAll("#"+id+" button")).forEach(function(x){x.classList.toggle("on",x===b);}); st.page=0; render(); }; }); }
  segBtns("opc-theme","theme"); segBtns("opc-fmt","fmt");
  document.getElementById("opc-prev").onclick=function(){ if(st.page>0){st.page--;render();} };
  document.getElementById("opc-next").onclick=function(){ if(st.page<cur.plan.pages.length-1){st.page++;render();} };
  document.getElementById("opc-close").onclick=function(){ overlay.style.display="none"; };
  overlay.onclick=function(e){ if(e.target===overlay) overlay.style.display="none"; };

  function pageBlob(i){ var c=document.createElement("canvas"); draw(c,mk(),cur.plan,i); return new Promise(function(r){c.toBlob(r,"image/png");}); }
  function fname(i){ var base=(cur.title||"poem").toLowerCase().replace(/[^a-z0-9]+/g,"-").slice(0,40),n=cur.plan.pages.length; return "onlypoems-"+base+(n>1?"-"+(i+1):"")+".png"; }
  function dlAll(){ var n=cur.plan.pages.length,i=0; (function nx(){ if(i>=n)return; pageBlob(i).then(function(b){ var a=document.createElement("a"); a.href=URL.createObjectURL(b); a.download=fname(i); a.click(); setTimeout(function(){URL.revokeObjectURL(a.href);},3000); i++; setTimeout(nx,450); }); })(); }
  document.getElementById("opc-do-dl").onclick=dlAll;
  document.getElementById("opc-do-share").onclick=function(){ var n=cur.plan.pages.length,files=[],i=0; (function nx(){ if(i>=n){ if(navigator.canShare&&navigator.canShare({files:files})){ navigator.share({files:files,title:cur.title,text:'“'+cur.title+'” — '+cur.poet+' · ONLY POEMS'}).catch(function(){}); } else { dlAll(); alert("Native share isn’t available on this browser — downloaded instead. On a phone this opens the share sheet."); } return; } pageBlob(i).then(function(b){ files.push(new File([b],fname(i),{type:"image/png"})); i++; nx(); }); })(); };
  document.getElementById("opc-do-copy").onclick=function(){ pageBlob(st.page).then(function(b){ if(!navigator.clipboard||!window.ClipboardItem){alert("Copy not supported here; use Download.");return;} navigator.clipboard.write([new ClipboardItem({"image/png":b})]).then(function(){ var el=document.getElementById("opc-do-copy"),t=el.textContent; el.textContent="Copied ✓"; setTimeout(function(){el.textContent=t;},1400); }).catch(function(){alert("Copy not supported here; use Download.");}); }); };

  /* ---------- wire into the page ---------- */
  function init(){
    var info=meta(), path=location.pathname;
    var READING=/\/(poems-catalog|poems|poem-of-the-month|blog|interviews|tags|read-poems-by-tags)\//.test(path)||/random-poem/.test(path);
    if(!READING && !info.type) return;                    // site-wide safe: only activate on reading/content pages
    var isInterview=/\/interviews\//.test(path), isBlog=/\/blog\//.test(path);
    var isPoemPath=/\/(poems-catalog|poems|poem-of-the-month|random-poem|tags|read-poems-by-tags)\//.test(path)||/random-poem/.test(path);
    var isPoemList=/random-poem/.test(path)||/\/(tags|read-poems-by-tags)\//.test(path);
    var _pure=/\/(poems-catalog|tags|read-poems-by-tags)\//.test(path)||/random-poem/.test(path);   // pure poem-list pages: every entry is a poem (allow single-line monostichs)
    // Conversations & co-authored blog posts: page JSON-LD carries only the PRIMARY (first) author,
    // so credit the interviewed poet by reading the visible "First & Second" byline (2nd name).
    if(isBlog){ try{
      var _fa=(info.poet||"").replace(/\s+/g," ").trim();
      if(_fa){ var _lc=_fa.toLowerCase(), _els=document.querySelectorAll("p,div,span,h2,h3,h4,h5,h6,a,li,em,strong,address");
        for(var _i=0;_i<_els.length;_i++){ var _el=_els[_i];
          if(_el.children.length>6||_el.closest('nav,.w-nav,footer,.footer,[class*="footer"]')) continue;
          var _tx=(_el.textContent||"").replace(/\s+/g," ").trim(); if(_tx.length<5||_tx.length>64) continue;
          var _m=_tx.match(/^(.+?)\s*[&+·•,\/]\s*(.+)$/); if(!_m||_m[1].trim().toLowerCase()!==_lc) continue;
          var _co=_m[2].trim().replace(/\s+(?:shares?|discusses?|talks?|reflects?|on|about|in|with)\b[\s\S]*$/i,"").trim();
          if(/^[A-ZÀ-Þ][A-Za-zÀ-ÿ.'\-]+(?:[\s\-][A-ZÀ-Þ][A-Za-zÀ-ÿ.'\-]+){1,3}$/.test(_co)){ info.poet=_co; break; } }
      }
    }catch(_e){} }
    // Interviews: the interviewed poet is the /poets/ link in the article header.
    if(isInterview){ try{
      var _pl=[].slice.call(document.querySelectorAll('a[href*="/poets/"]')).filter(function(a){return a.getClientRects().length&&!a.closest('nav,.w-nav,footer,.footer,[class*="footer"]');})[0];
      if(_pl&&_pl.textContent.trim()) info.poet=_pl.textContent.trim();
      else { var _im=(document.title||"").match(/interview with\s+([^|]+)/i); if(_im) info.poet=_im[1].trim(); }
    }catch(_e){} }
    function isContent(el){ return el && !el.closest('nav,.w-nav,footer,.footer,[class*="footer"]'); }
    function host(node){ var el=node&&(node.nodeType===1?node:node.parentElement); el=el&&el.closest?el.closest(".w-richtext"):null; return isContent(el)?el:null; }
    function titleFor(rt){ var el=rt; while(el){ var p=el.previousElementSibling; while(p){ var h=(/^H[1-4]$/.test(p.tagName)?p:(p.querySelector?p.querySelector("h1,h2,h3,h4"):null)); if(h&&h.textContent.trim()) return h.textContent.trim(); p=p.previousElementSibling; } el=el.parentElement; if(!el||el.tagName==="BODY") break; } return ""; }
    var POEM_SEL=".op-poem, .poem_text_potm_rich_text";   // poem-text field class → binds to exactly the poem (bio/notes/caption ignored); else fall back to a heuristic.
    // Per-poem TITLE + POET: on tags/random the poem's title & poet are field-classed headings beside it,
    // so derive them from the poem's OWN block — every poem (incl. ones loaded later via "Next") is right.
    function scopeFor(rt){ var el=rt; for(var i=0;i<8&&el;i++){ if(el.querySelector&&el.querySelector(".random-poem-poet,.random-poet,.tags-poet-name")) return el; el=el.parentElement; } return null; }
    function deriveFor(rt){ var poet=info.poet, title=""; var sc=scopeFor(rt);
      if(sc){ var pe=sc.querySelector(".random-poem-poet, .random-poet, .tags-poet-name"); if(pe&&pe.textContent.trim()) poet=pe.textContent.trim();
        var cs=[].slice.call(sc.querySelectorAll(".tag-poems_heading, .author_poems_text, .random-poem"));
        for(var i=0;i<cs.length;i++){ var c=cs[i]; if(c===pe||(pe&&c.contains(pe))||c.matches(".random-poem-poet,.random-poet,.tags-poet-name")) continue; var t=c.textContent.trim().replace(/\s+/g," "); if(t&&t.length<200&&t.toLowerCase()!==(poet||"").toLowerCase()){ title=t; break; } } }
      if(!title) title=(poems.length>1?titleFor(rt):(info.title||titleFor(rt)))||info.title||titleFor(rt); return {title:title, poet:poet}; }
    function poemEls(){ var e=[].slice.call(document.querySelectorAll(POEM_SEL)).filter(function(el){return el.getClientRects().length&&isContent(el)&&el.textContent.replace(/[\u200b-\u200d\u2060\ufeff\u00a0\s]/g,"").length;}); if(e.length) return e; var _min=_pure?1:60; return [].slice.call(document.querySelectorAll(".w-richtext")).filter(function(el){ return el.getClientRects().length&&isContent(el)&&el.textContent.trim().length>=_min&&!/\bnote\b/i.test(titleFor(el)); }); }
    function isPoemHost(h){ if(!h||!isContent(h)) return false; if(document.querySelector(POEM_SEL)) return !!(h.matches&&h.matches(POEM_SEL)); var _min=_pure?1:60; return !!(h.classList&&h.classList.contains("w-richtext"))&&h.textContent.trim().length>=_min&&!/\bnote\b/i.test(titleFor(h)); }
    var poems=poemEls();
    var blogVerse=isBlog&&poems.some(function(rt){ var br=rt.querySelectorAll("br").length, blk=rt.querySelectorAll("p,div,h1,h2,h3,li").length||1, ln=br+blk, len=(rt.textContent||"").trim().length; return ln>=3 && (len/ln)<55; });
    var poemLike=isPoemPath||blogVerse||(/creativework|poem|book|poetry/i.test(info.type)&&!isInterview&&!isBlog);
    var isArticle=!poemLike;
    try{ console.log("[ONLY POEMS] cards state · poems="+poems.length+" isArticle="+isArticle+" blogVerse="+blogVerse+' poet="'+info.poet+'"'+' title="'+info.title+'"'+" path="+path); }catch(_e){}
    /* v24: the poem’s Notes field ([data-op-notes], a sibling of the poem) becomes one small credit line on the last card */
    function noteFor(rt){ try{ var p=rt.parentElement, ne=p&&[].slice.call(p.children).filter(function(c){return c.hasAttribute&&c.hasAttribute("data-op-notes");})[0]; if(!ne||!ne.textContent.replace(/[\u200b-\u200d\u2060\ufeff\u00a0\s]/g,"").length) return null; var ls=runsFromNode(ne,false).filter(function(l){return l.t.trim();}); if(!ls.length) return null; var runs=[],n=0; ls.forEach(function(l,i){ if(i) runs.push({t:" ",it:false,b:false,sup:false}); runs=runs.concat(l.runs); n+=l.t.length+1; }); if(n>240){ runs=ls[0].runs; if(ls[0].t.length>240) return null; } return runs; }catch(e){ return null; } }
    /* v26: a poem shown as an image keeps its typed text as a 1px strip for search and screen readers (oppoemsrtext1). No button for that hidden text; the image carries the only one. */
    function isSrText(el){ if(!el||!el.classList) return false; if(el.classList.contains("op-poem-sr")) return true; var it=el.closest?el.closest(".w-dyn-item"):null; if(!it) return false; for(var c=it.firstElementChild;c;c=c.nextElementSibling){ if(c.classList.contains("poems-pdf-custom-code")&&!c.classList.contains("w-condition-invisible")) return true; } return false; }
    function addBtn(rt){ if(rt.__opcWired||isSrText(rt)) return; rt.__opcWired=true; var d=deriveFor(rt); var btn=document.createElement("button"); btn.className="opc-share"; btn.innerHTML='<svg class="opc-plane" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.5 2.5 2.9 9.4l6.6 2.6z"/><path fill="currentColor" fill-opacity=".45" d="M21.5 2.5 9.5 12l2.6 6.6z"/></svg><span class="l">Share this poem</span>'; btn.onclick=function(){ var pp=readPoem(rt); open({mode:"poem",title:d.title,poet:d.poet,lines:pp.lines,prose:pp.prose,note:noteFor(rt)}); }; rt.insertAdjacentElement("afterend",btn); try{console.log('[ONLY POEMS] wired · title="'+d.title+'" poet="'+d.poet+'"');}catch(e){} }
    function wire(){ if(isArticle) return; poemEls().forEach(addBtn); }
    wire();
    // v20: image poems — (a) the pdf/asset embed (Google viewer iframe) when the asset is an image;
    // (b) a class-bound poem rich text whose only content is an image (no text).
    function gviewUrl(f){ try{ return new URL(f.src,location.href).searchParams.get("url")||""; }catch(e){ return ""; } }
    /* v27: an image poem on a poet page takes its OWN title (the heading in its list item), not the page title, which there is the poet's name. */
    function imgTitle(el){ var it=el&&el.closest?el.closest(".w-dyn-item"):null, h=it?it.querySelector("h1,h2,h3,h4"):null, t=h?h.textContent.trim().replace(/\s+/g," "):""; return t||info.title; }
    function addImgBtn(afterEl,u,d){ if(afterEl.__opcWired) return; afterEl.__opcWired=true; var btn=document.createElement("button"); btn.className="opc-share"; btn.innerHTML='<svg class="opc-plane" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.5 2.5 2.9 9.4l6.6 2.6z"/><path fill="currentColor" fill-opacity=".45" d="M21.5 2.5 9.5 12l2.6 6.6z"/></svg><span class="l">Share this poem</span>'; btn.onclick=function(){ loadImg(u); open({mode:"image",title:(d&&d.title)||imgTitle(afterEl),poet:(d&&d.poet)||info.poet,imgUrl:u}); }; afterEl.insertAdjacentElement("afterend",btn); try{console.log('[ONLY POEMS] wired image \u00b7 title="'+info.title+'"');}catch(e){} }
    function wireImg(){ if(!isPoemPath||isArticle) return;
      [].slice.call(document.querySelectorAll('iframe[src*="gview"],iframe[src*="docs.google.com/viewer"]')).forEach(function(f){ if(!f.getClientRects().length||!isContent(f)) return; var u=gviewUrl(f); if(!u||!IMGEXT.test(u)) return;
        // Google's viewer is flaky with images — show the image itself instead, then hang the share button off it
        var host=f.closest(".w-embed")||f.parentElement||f; var im=document.createElement("img"); im.className="op-poem-img"; im.alt=info.title||"Poem"; im.style.cssText="width:100%;height:auto;display:block;";
        try{ f.parentElement.replaceChild(im,f); }catch(e){ return; } im.src=u;
        addImgBtn(host&&host!==f?host:im,u); });
      [].slice.call(document.querySelectorAll(POEM_SEL)).forEach(function(rt){ if(!rt.getClientRects().length||!isContent(rt)) return; if(rt.textContent.replace(/[\u200b-\u200d\u2060\ufeff\u00a0\s]/g,"").length) return; var im=rt.querySelector("img"); if(!im) return; var u=im.currentSrc||im.src; if(!u) return; addImgBtn(rt,u); });
      /* v32: tag pages place the picture themselves (optagspic1), also after Next: same button, with that poem's own title and poet. */
      if(isPoemList) [].slice.call(document.querySelectorAll(".poems-pdf-custom-code img.op-poem-img")).forEach(function(im){ var h=im.closest(".poems-pdf-custom-code"), u=im.getAttribute("src"); if(!h||h.__opcWired||!u||!IMGEXT.test(u)||!im.getClientRects().length||!isContent(im)) return; addImgBtn(h,im.src,deriveFor(h)); });
    }
    wireImg();
    if(isPoemList){ try{ var _wt; var _mo=new MutationObserver(function(){ clearTimeout(_wt); _wt=setTimeout(function(){ wire(); wireImg(); },120); }); _mo.observe(document.body,{childList:true,subtree:true}); }catch(_e){} }
    // highlight-to-share on the poem body; attribution derived per-poem (works for later-loaded poems too)
    var selLines=null,selProse=false,selTitle="",selPoet="";
    function refresh(){ var sel=window.getSelection(); if(!sel||sel.isCollapsed||!sel.toString().trim()){chip.style.display="none";return;} var h=host(sel.anchorNode); if(!h||h!==host(sel.focusNode)||!isPoemHost(h)){chip.style.display="none";return;} var r=sel.getRangeAt(0).getBoundingClientRect(); selLines=(function(){ try{ var range=sel.getRangeAt(0),div=document.createElement("div"); div.appendChild(range.cloneContents()); var anc=range.commonAncestorContainer; anc=anc.nodeType===1?anc:anc.parentElement; var base=false; try{ base=!!anc&&((((getComputedStyle(anc).fontStyle)||"").indexOf("italic")===0)||!!anc.closest("em,i")); }catch(e){} var ls=runsFromNode(div,base); while(ls.length&&!ls[0].t) ls.shift(); while(ls.length&&!ls[ls.length-1].t) ls.pop(); var tot=0,out=[]; for(var i=0;i<ls.length;i++){ var l=ls[i]; if(tot+l.t.length>SEL_CAP){ var room=SEL_CAP-tot,acc=0,rr=[]; for(var j=0;j<l.runs.length&&acc<room;j++){ var seg=l.runs[j].t.slice(0,room-acc); if(seg){rr.push({t:seg,it:l.runs[j].it});acc+=seg.length;} } if(rr.length){ rr[rr.length-1].t=rr[rr.length-1].t.replace(/\s+\S*$/,"")+"…"; out.push({t:rr.map(function(r){return r.t;}).join(""),runs:rr,it:false}); } break; } tot+=l.t.length; out.push({t:l.t,runs:l.runs,it:false}); } if(out.length) return out; }catch(e){} var t=sel.toString(); if(t.length>SEL_CAP)t=t.slice(0,SEL_CAP).replace(/\s+\S*$/,"")+"…"; return t.split(/\n/).map(function(x){return {t:x.replace(/\u00a0/g," ").replace(/\s+$/,""),it:false};}); })(); selProse=readPoem(h).prose; var d=deriveFor(h); selTitle=d.title; selPoet=d.poet; chip.style.display="block"; chip.style.top=(window.scrollY+r.top-chip.offsetHeight-12)+"px"; chip.style.left=(window.scrollX+r.left+r.width/2-chip.offsetWidth/2)+"px"; }
    document.addEventListener("mouseup",function(){setTimeout(refresh,10);});
    document.addEventListener("touchend",function(){setTimeout(refresh,10);});
    document.addEventListener("selectionchange",function(){ if(window.getSelection().isCollapsed) chip.style.display="none"; });
    chip.addEventListener("mousedown",function(e){e.preventDefault();});
    chip.onclick=function(){ if(!selLines||!selLines.length)return; chip.style.display="none"; open({mode:"selection",title:selTitle,poet:selPoet,lines:selLines,prose:(isArticle?true:selProse),article:isArticle,interview:isInterview}); };
  }
  function __opcRun(){ try{ init(); }catch(_e){ try{ console.warn("[ONLY POEMS] cards init failed:",_e); }catch(e){} } }
  if(document.readyState==="loading") addEventListener("DOMContentLoaded",__opcRun); else __opcRun();
})();

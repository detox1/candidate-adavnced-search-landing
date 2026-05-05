var ve=Object.defineProperty;var Se=(n,e,t)=>e in n?ve(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var g=(n,e,t)=>Se(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const c of s.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function t(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(a){if(a.ep)return;a.ep=!0;const s=t(a);fetch(a.href,s)}})();function W(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var C=W();function ce(n){C=n}var I={exec:()=>null};function u(n,e=""){let t=typeof n=="string"?n:n.source;const r={replace:(a,s)=>{let c=typeof s=="string"?s:s.source;return c=c.replace(y.caret,"$1"),t=t.replace(a,c),r},getRegex:()=>new RegExp(t,e)};return r}var y={codeRemoveIndent:/^(?: {1,4}| {0,3}\t)/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceTabs:/^\t+/,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] /,listReplaceTask:/^\[[ xX]\] +/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,unescapeTest:/&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:n=>new RegExp(`^( {0,3}${n})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:n=>new RegExp(`^ {0,${Math.min(3,n-1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),hrRegex:n=>new RegExp(`^ {0,${Math.min(3,n-1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),fencesBeginRegex:n=>new RegExp(`^ {0,${Math.min(3,n-1)}}(?:\`\`\`|~~~)`),headingBeginRegex:n=>new RegExp(`^ {0,${Math.min(3,n-1)}}#`),htmlBeginRegex:n=>new RegExp(`^ {0,${Math.min(3,n-1)}}<(?:[a-z].*>|!--)`,"i")},Ce=/^(?:[ \t]*(?:\n|$))+/,Te=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,Re=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,F=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,Ae=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,Q=/(?:[*+-]|\d{1,9}[.)])/,de=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,he=u(de).replace(/bull/g,Q).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,"").getRegex(),Ee=u(de).replace(/bull/g,Q).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),U=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,Ie=/^[^\n]+/,G=/(?!\s*\])(?:\\.|[^\[\]\\])+/,Fe=u(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",G).replace("title",/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),Oe=u(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g,Q).getRegex(),L="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",j=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,De=u("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",j).replace("tag",L).replace("attribute",/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),ue=u(U).replace("hr",F).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",L).getRegex(),Ve=u(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph",ue).getRegex(),J={blockquote:Ve,code:Te,def:Fe,fences:Re,heading:Ae,hr:F,html:De,lheading:he,list:Oe,newline:Ce,paragraph:ue,table:I,text:Ie},re=u("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",F).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",L).getRegex(),Ne={...J,lheading:Ee,table:re,paragraph:u(U).replace("hr",F).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",re).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",L).getRegex()},qe={...J,html:u(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment",j).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:I,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:u(U).replace("hr",F).replace("heading",` *#{1,6} *[^
]`).replace("lheading",he).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").getRegex()},Le=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,Pe=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,pe=/^( {2,}|\\)\n(?!\s*$)/,$e=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,P=/[\p{P}\p{S}]/u,Y=/[\s\p{P}\p{S}]/u,me=/[^\s\p{P}\p{S}]/u,_e=u(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,Y).getRegex(),ge=/(?!~)[\p{P}\p{S}]/u,He=/(?!~)[\s\p{P}\p{S}]/u,Be=/(?:[^\s\p{P}\p{S}]|~)/u,Me=/\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g,fe=/^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/,ze=u(fe,"u").replace(/punct/g,P).getRegex(),We=u(fe,"u").replace(/punct/g,ge).getRegex(),be="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",Qe=u(be,"gu").replace(/notPunctSpace/g,me).replace(/punctSpace/g,Y).replace(/punct/g,P).getRegex(),Ue=u(be,"gu").replace(/notPunctSpace/g,Be).replace(/punctSpace/g,He).replace(/punct/g,ge).getRegex(),Ge=u("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,me).replace(/punctSpace/g,Y).replace(/punct/g,P).getRegex(),je=u(/\\(punct)/,"gu").replace(/punct/g,P).getRegex(),Je=u(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),Ye=u(j).replace("(?:-->|$)","-->").getRegex(),Ze=u("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",Ye).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),V=/(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/,Ke=u(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label",V).replace("href",/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title",/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),ye=u(/^!?\[(label)\]\[(ref)\]/).replace("label",V).replace("ref",G).getRegex(),ke=u(/^!?\[(ref)\](?:\[\])?/).replace("ref",G).getRegex(),Xe=u("reflink|nolink(?!\\()","g").replace("reflink",ye).replace("nolink",ke).getRegex(),Z={_backpedal:I,anyPunctuation:je,autolink:Je,blockSkip:Me,br:pe,code:Pe,del:I,emStrongLDelim:ze,emStrongRDelimAst:Qe,emStrongRDelimUnd:Ge,escape:Le,link:Ke,nolink:ke,punctuation:_e,reflink:ye,reflinkSearch:Xe,tag:Ze,text:$e,url:I},et={...Z,link:u(/^!?\[(label)\]\((.*?)\)/).replace("label",V).getRegex(),reflink:u(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",V).getRegex()},B={...Z,emStrongRDelimAst:Ue,emStrongLDelim:We,url:u(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/,"i").replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,text:/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/},tt={...B,br:u(pe).replace("{2,}","*").getRegex(),text:u(B.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},O={normal:J,gfm:Ne,pedantic:qe},A={normal:Z,gfm:B,breaks:tt,pedantic:et},nt={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},ae=n=>nt[n];function w(n,e){if(e){if(y.escapeTest.test(n))return n.replace(y.escapeReplace,ae)}else if(y.escapeTestNoEncode.test(n))return n.replace(y.escapeReplaceNoEncode,ae);return n}function se(n){try{n=encodeURI(n).replace(y.percentDecode,"%")}catch{return null}return n}function ie(n,e){var s;const t=n.replace(y.findPipe,(c,i,d)=>{let o=!1,l=i;for(;--l>=0&&d[l]==="\\";)o=!o;return o?"|":" |"}),r=t.split(y.splitPipe);let a=0;if(r[0].trim()||r.shift(),r.length>0&&!((s=r.at(-1))!=null&&s.trim())&&r.pop(),e)if(r.length>e)r.splice(e);else for(;r.length<e;)r.push("");for(;a<r.length;a++)r[a]=r[a].trim().replace(y.slashPipe,"|");return r}function E(n,e,t){const r=n.length;if(r===0)return"";let a=0;for(;a<r&&n.charAt(r-a-1)===e;)a++;return n.slice(0,r-a)}function rt(n,e){if(n.indexOf(e[1])===-1)return-1;let t=0;for(let r=0;r<n.length;r++)if(n[r]==="\\")r++;else if(n[r]===e[0])t++;else if(n[r]===e[1]&&(t--,t<0))return r;return t>0?-2:-1}function oe(n,e,t,r,a){const s=e.href,c=e.title||null,i=n[1].replace(a.other.outputLinkReplace,"$1");r.state.inLink=!0;const d={type:n[0].charAt(0)==="!"?"image":"link",raw:t,href:s,title:c,text:i,tokens:r.inlineTokens(i)};return r.state.inLink=!1,d}function at(n,e,t){const r=n.match(t.other.indentCodeCompensation);if(r===null)return e;const a=r[1];return e.split(`
`).map(s=>{const c=s.match(t.other.beginningSpace);if(c===null)return s;const[i]=c;return i.length>=a.length?s.slice(a.length):s}).join(`
`)}var N=class{constructor(n){g(this,"options");g(this,"rules");g(this,"lexer");this.options=n||C}space(n){const e=this.rules.block.newline.exec(n);if(e&&e[0].length>0)return{type:"space",raw:e[0]}}code(n){const e=this.rules.block.code.exec(n);if(e){const t=e[0].replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:e[0],codeBlockStyle:"indented",text:this.options.pedantic?t:E(t,`
`)}}}fences(n){const e=this.rules.block.fences.exec(n);if(e){const t=e[0],r=at(t,e[3]||"",this.rules);return{type:"code",raw:t,lang:e[2]?e[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):e[2],text:r}}}heading(n){const e=this.rules.block.heading.exec(n);if(e){let t=e[2].trim();if(this.rules.other.endingHash.test(t)){const r=E(t,"#");(this.options.pedantic||!r||this.rules.other.endingSpaceChar.test(r))&&(t=r.trim())}return{type:"heading",raw:e[0],depth:e[1].length,text:t,tokens:this.lexer.inline(t)}}}hr(n){const e=this.rules.block.hr.exec(n);if(e)return{type:"hr",raw:E(e[0],`
`)}}blockquote(n){const e=this.rules.block.blockquote.exec(n);if(e){let t=E(e[0],`
`).split(`
`),r="",a="";const s=[];for(;t.length>0;){let c=!1;const i=[];let d;for(d=0;d<t.length;d++)if(this.rules.other.blockquoteStart.test(t[d]))i.push(t[d]),c=!0;else if(!c)i.push(t[d]);else break;t=t.slice(d);const o=i.join(`
`),l=o.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");r=r?`${r}
${o}`:o,a=a?`${a}
${l}`:l;const f=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(l,s,!0),this.lexer.state.top=f,t.length===0)break;const h=s.at(-1);if((h==null?void 0:h.type)==="code")break;if((h==null?void 0:h.type)==="blockquote"){const b=h,p=b.raw+`
`+t.join(`
`),k=this.blockquote(p);s[s.length-1]=k,r=r.substring(0,r.length-b.raw.length)+k.raw,a=a.substring(0,a.length-b.text.length)+k.text;break}else if((h==null?void 0:h.type)==="list"){const b=h,p=b.raw+`
`+t.join(`
`),k=this.list(p);s[s.length-1]=k,r=r.substring(0,r.length-h.raw.length)+k.raw,a=a.substring(0,a.length-b.raw.length)+k.raw,t=p.substring(s.at(-1).raw.length).split(`
`);continue}}return{type:"blockquote",raw:r,tokens:s,text:a}}}list(n){let e=this.rules.block.list.exec(n);if(e){let t=e[1].trim();const r=t.length>1,a={type:"list",raw:"",ordered:r,start:r?+t.slice(0,-1):"",loose:!1,items:[]};t=r?`\\d{1,9}\\${t.slice(-1)}`:`\\${t}`,this.options.pedantic&&(t=r?t:"[*+-]");const s=this.rules.other.listItemRegex(t);let c=!1;for(;n;){let d=!1,o="",l="";if(!(e=s.exec(n))||this.rules.block.hr.test(n))break;o=e[0],n=n.substring(o.length);let f=e[2].split(`
`,1)[0].replace(this.rules.other.listReplaceTabs,$=>" ".repeat(3*$.length)),h=n.split(`
`,1)[0],b=!f.trim(),p=0;if(this.options.pedantic?(p=2,l=f.trimStart()):b?p=e[1].length+1:(p=e[2].search(this.rules.other.nonSpaceChar),p=p>4?1:p,l=f.slice(p),p+=e[1].length),b&&this.rules.other.blankLine.test(h)&&(o+=h+`
`,n=n.substring(h.length+1),d=!0),!d){const $=this.rules.other.nextBulletRegex(p),ee=this.rules.other.hrRegex(p),te=this.rules.other.fencesBeginRegex(p),ne=this.rules.other.headingBeginRegex(p),xe=this.rules.other.htmlBeginRegex(p);for(;n;){const _=n.split(`
`,1)[0];let R;if(h=_,this.options.pedantic?(h=h.replace(this.rules.other.listReplaceNesting,"  "),R=h):R=h.replace(this.rules.other.tabCharGlobal,"    "),te.test(h)||ne.test(h)||xe.test(h)||$.test(h)||ee.test(h))break;if(R.search(this.rules.other.nonSpaceChar)>=p||!h.trim())l+=`
`+R.slice(p);else{if(b||f.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||te.test(f)||ne.test(f)||ee.test(f))break;l+=`
`+h}!b&&!h.trim()&&(b=!0),o+=_+`
`,n=n.substring(_.length+1),f=R.slice(p)}}a.loose||(c?a.loose=!0:this.rules.other.doubleBlankLine.test(o)&&(c=!0));let k=null,X;this.options.gfm&&(k=this.rules.other.listIsTask.exec(l),k&&(X=k[0]!=="[ ] ",l=l.replace(this.rules.other.listReplaceTask,""))),a.items.push({type:"list_item",raw:o,task:!!k,checked:X,loose:!1,text:l,tokens:[]}),a.raw+=o}const i=a.items.at(-1);if(i)i.raw=i.raw.trimEnd(),i.text=i.text.trimEnd();else return;a.raw=a.raw.trimEnd();for(let d=0;d<a.items.length;d++)if(this.lexer.state.top=!1,a.items[d].tokens=this.lexer.blockTokens(a.items[d].text,[]),!a.loose){const o=a.items[d].tokens.filter(f=>f.type==="space"),l=o.length>0&&o.some(f=>this.rules.other.anyLine.test(f.raw));a.loose=l}if(a.loose)for(let d=0;d<a.items.length;d++)a.items[d].loose=!0;return a}}html(n){const e=this.rules.block.html.exec(n);if(e)return{type:"html",block:!0,raw:e[0],pre:e[1]==="pre"||e[1]==="script"||e[1]==="style",text:e[0]}}def(n){const e=this.rules.block.def.exec(n);if(e){const t=e[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal," "),r=e[2]?e[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",a=e[3]?e[3].substring(1,e[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):e[3];return{type:"def",tag:t,raw:e[0],href:r,title:a}}}table(n){var c;const e=this.rules.block.table.exec(n);if(!e||!this.rules.other.tableDelimiter.test(e[2]))return;const t=ie(e[1]),r=e[2].replace(this.rules.other.tableAlignChars,"").split("|"),a=(c=e[3])!=null&&c.trim()?e[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],s={type:"table",raw:e[0],header:[],align:[],rows:[]};if(t.length===r.length){for(const i of r)this.rules.other.tableAlignRight.test(i)?s.align.push("right"):this.rules.other.tableAlignCenter.test(i)?s.align.push("center"):this.rules.other.tableAlignLeft.test(i)?s.align.push("left"):s.align.push(null);for(let i=0;i<t.length;i++)s.header.push({text:t[i],tokens:this.lexer.inline(t[i]),header:!0,align:s.align[i]});for(const i of a)s.rows.push(ie(i,s.header.length).map((d,o)=>({text:d,tokens:this.lexer.inline(d),header:!1,align:s.align[o]})));return s}}lheading(n){const e=this.rules.block.lheading.exec(n);if(e)return{type:"heading",raw:e[0],depth:e[2].charAt(0)==="="?1:2,text:e[1],tokens:this.lexer.inline(e[1])}}paragraph(n){const e=this.rules.block.paragraph.exec(n);if(e){const t=e[1].charAt(e[1].length-1)===`
`?e[1].slice(0,-1):e[1];return{type:"paragraph",raw:e[0],text:t,tokens:this.lexer.inline(t)}}}text(n){const e=this.rules.block.text.exec(n);if(e)return{type:"text",raw:e[0],text:e[0],tokens:this.lexer.inline(e[0])}}escape(n){const e=this.rules.inline.escape.exec(n);if(e)return{type:"escape",raw:e[0],text:e[1]}}tag(n){const e=this.rules.inline.tag.exec(n);if(e)return!this.lexer.state.inLink&&this.rules.other.startATag.test(e[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(e[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(e[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(e[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:e[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:e[0]}}link(n){const e=this.rules.inline.link.exec(n);if(e){const t=e[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(t)){if(!this.rules.other.endAngleBracket.test(t))return;const s=E(t.slice(0,-1),"\\");if((t.length-s.length)%2===0)return}else{const s=rt(e[2],"()");if(s===-2)return;if(s>-1){const i=(e[0].indexOf("!")===0?5:4)+e[1].length+s;e[2]=e[2].substring(0,s),e[0]=e[0].substring(0,i).trim(),e[3]=""}}let r=e[2],a="";if(this.options.pedantic){const s=this.rules.other.pedanticHrefTitle.exec(r);s&&(r=s[1],a=s[3])}else a=e[3]?e[3].slice(1,-1):"";return r=r.trim(),this.rules.other.startAngleBracket.test(r)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(t)?r=r.slice(1):r=r.slice(1,-1)),oe(e,{href:r&&r.replace(this.rules.inline.anyPunctuation,"$1"),title:a&&a.replace(this.rules.inline.anyPunctuation,"$1")},e[0],this.lexer,this.rules)}}reflink(n,e){let t;if((t=this.rules.inline.reflink.exec(n))||(t=this.rules.inline.nolink.exec(n))){const r=(t[2]||t[1]).replace(this.rules.other.multipleSpaceGlobal," "),a=e[r.toLowerCase()];if(!a){const s=t[0].charAt(0);return{type:"text",raw:s,text:s}}return oe(t,a,t[0],this.lexer,this.rules)}}emStrong(n,e,t=""){let r=this.rules.inline.emStrongLDelim.exec(n);if(!r||r[3]&&t.match(this.rules.other.unicodeAlphaNumeric))return;if(!(r[1]||r[2]||"")||!t||this.rules.inline.punctuation.exec(t)){const s=[...r[0]].length-1;let c,i,d=s,o=0;const l=r[0][0]==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(l.lastIndex=0,e=e.slice(-1*n.length+s);(r=l.exec(e))!=null;){if(c=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!c)continue;if(i=[...c].length,r[3]||r[4]){d+=i;continue}else if((r[5]||r[6])&&s%3&&!((s+i)%3)){o+=i;continue}if(d-=i,d>0)continue;i=Math.min(i,i+d+o);const f=[...r[0]][0].length,h=n.slice(0,s+r.index+f+i);if(Math.min(s,i)%2){const p=h.slice(1,-1);return{type:"em",raw:h,text:p,tokens:this.lexer.inlineTokens(p)}}const b=h.slice(2,-2);return{type:"strong",raw:h,text:b,tokens:this.lexer.inlineTokens(b)}}}}codespan(n){const e=this.rules.inline.code.exec(n);if(e){let t=e[2].replace(this.rules.other.newLineCharGlobal," ");const r=this.rules.other.nonSpaceChar.test(t),a=this.rules.other.startingSpaceChar.test(t)&&this.rules.other.endingSpaceChar.test(t);return r&&a&&(t=t.substring(1,t.length-1)),{type:"codespan",raw:e[0],text:t}}}br(n){const e=this.rules.inline.br.exec(n);if(e)return{type:"br",raw:e[0]}}del(n){const e=this.rules.inline.del.exec(n);if(e)return{type:"del",raw:e[0],text:e[2],tokens:this.lexer.inlineTokens(e[2])}}autolink(n){const e=this.rules.inline.autolink.exec(n);if(e){let t,r;return e[2]==="@"?(t=e[1],r="mailto:"+t):(t=e[1],r=t),{type:"link",raw:e[0],text:t,href:r,tokens:[{type:"text",raw:t,text:t}]}}}url(n){var t;let e;if(e=this.rules.inline.url.exec(n)){let r,a;if(e[2]==="@")r=e[0],a="mailto:"+r;else{let s;do s=e[0],e[0]=((t=this.rules.inline._backpedal.exec(e[0]))==null?void 0:t[0])??"";while(s!==e[0]);r=e[0],e[1]==="www."?a="http://"+e[0]:a=e[0]}return{type:"link",raw:e[0],text:r,href:a,tokens:[{type:"text",raw:r,text:r}]}}}inlineText(n){const e=this.rules.inline.text.exec(n);if(e){const t=this.lexer.state.inRawBlock;return{type:"text",raw:e[0],text:e[0],escaped:t}}}},x=class M{constructor(e){g(this,"tokens");g(this,"options");g(this,"state");g(this,"tokenizer");g(this,"inlineQueue");this.tokens=[],this.tokens.links=Object.create(null),this.options=e||C,this.options.tokenizer=this.options.tokenizer||new N,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,top:!0};const t={other:y,block:O.normal,inline:A.normal};this.options.pedantic?(t.block=O.pedantic,t.inline=A.pedantic):this.options.gfm&&(t.block=O.gfm,this.options.breaks?t.inline=A.breaks:t.inline=A.gfm),this.tokenizer.rules=t}static get rules(){return{block:O,inline:A}}static lex(e,t){return new M(t).lex(e)}static lexInline(e,t){return new M(t).inlineTokens(e)}lex(e){e=e.replace(y.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let t=0;t<this.inlineQueue.length;t++){const r=this.inlineQueue[t];this.inlineTokens(r.src,r.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,t=[],r=!1){var a,s,c;for(this.options.pedantic&&(e=e.replace(y.tabCharGlobal,"    ").replace(y.spaceLine,""));e;){let i;if((s=(a=this.options.extensions)==null?void 0:a.block)!=null&&s.some(o=>(i=o.call({lexer:this},e,t))?(e=e.substring(i.raw.length),t.push(i),!0):!1))continue;if(i=this.tokenizer.space(e)){e=e.substring(i.raw.length);const o=t.at(-1);i.raw.length===1&&o!==void 0?o.raw+=`
`:t.push(i);continue}if(i=this.tokenizer.code(e)){e=e.substring(i.raw.length);const o=t.at(-1);(o==null?void 0:o.type)==="paragraph"||(o==null?void 0:o.type)==="text"?(o.raw+=`
`+i.raw,o.text+=`
`+i.text,this.inlineQueue.at(-1).src=o.text):t.push(i);continue}if(i=this.tokenizer.fences(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.heading(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.hr(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.blockquote(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.list(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.html(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.def(e)){e=e.substring(i.raw.length);const o=t.at(-1);(o==null?void 0:o.type)==="paragraph"||(o==null?void 0:o.type)==="text"?(o.raw+=`
`+i.raw,o.text+=`
`+i.raw,this.inlineQueue.at(-1).src=o.text):this.tokens.links[i.tag]||(this.tokens.links[i.tag]={href:i.href,title:i.title});continue}if(i=this.tokenizer.table(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.lheading(e)){e=e.substring(i.raw.length),t.push(i);continue}let d=e;if((c=this.options.extensions)!=null&&c.startBlock){let o=1/0;const l=e.slice(1);let f;this.options.extensions.startBlock.forEach(h=>{f=h.call({lexer:this},l),typeof f=="number"&&f>=0&&(o=Math.min(o,f))}),o<1/0&&o>=0&&(d=e.substring(0,o+1))}if(this.state.top&&(i=this.tokenizer.paragraph(d))){const o=t.at(-1);r&&(o==null?void 0:o.type)==="paragraph"?(o.raw+=`
`+i.raw,o.text+=`
`+i.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=o.text):t.push(i),r=d.length!==e.length,e=e.substring(i.raw.length);continue}if(i=this.tokenizer.text(e)){e=e.substring(i.raw.length);const o=t.at(-1);(o==null?void 0:o.type)==="text"?(o.raw+=`
`+i.raw,o.text+=`
`+i.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=o.text):t.push(i);continue}if(e){const o="Infinite loop on byte: "+e.charCodeAt(0);if(this.options.silent){console.error(o);break}else throw new Error(o)}}return this.state.top=!0,t}inline(e,t=[]){return this.inlineQueue.push({src:e,tokens:t}),t}inlineTokens(e,t=[]){var i,d,o;let r=e,a=null;if(this.tokens.links){const l=Object.keys(this.tokens.links);if(l.length>0)for(;(a=this.tokenizer.rules.inline.reflinkSearch.exec(r))!=null;)l.includes(a[0].slice(a[0].lastIndexOf("[")+1,-1))&&(r=r.slice(0,a.index)+"["+"a".repeat(a[0].length-2)+"]"+r.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex))}for(;(a=this.tokenizer.rules.inline.anyPunctuation.exec(r))!=null;)r=r.slice(0,a.index)+"++"+r.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);for(;(a=this.tokenizer.rules.inline.blockSkip.exec(r))!=null;)r=r.slice(0,a.index)+"["+"a".repeat(a[0].length-2)+"]"+r.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);let s=!1,c="";for(;e;){s||(c=""),s=!1;let l;if((d=(i=this.options.extensions)==null?void 0:i.inline)!=null&&d.some(h=>(l=h.call({lexer:this},e,t))?(e=e.substring(l.raw.length),t.push(l),!0):!1))continue;if(l=this.tokenizer.escape(e)){e=e.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.tag(e)){e=e.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.link(e)){e=e.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(l.raw.length);const h=t.at(-1);l.type==="text"&&(h==null?void 0:h.type)==="text"?(h.raw+=l.raw,h.text+=l.text):t.push(l);continue}if(l=this.tokenizer.emStrong(e,r,c)){e=e.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.codespan(e)){e=e.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.br(e)){e=e.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.del(e)){e=e.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.autolink(e)){e=e.substring(l.raw.length),t.push(l);continue}if(!this.state.inLink&&(l=this.tokenizer.url(e))){e=e.substring(l.raw.length),t.push(l);continue}let f=e;if((o=this.options.extensions)!=null&&o.startInline){let h=1/0;const b=e.slice(1);let p;this.options.extensions.startInline.forEach(k=>{p=k.call({lexer:this},b),typeof p=="number"&&p>=0&&(h=Math.min(h,p))}),h<1/0&&h>=0&&(f=e.substring(0,h+1))}if(l=this.tokenizer.inlineText(f)){e=e.substring(l.raw.length),l.raw.slice(-1)!=="_"&&(c=l.raw.slice(-1)),s=!0;const h=t.at(-1);(h==null?void 0:h.type)==="text"?(h.raw+=l.raw,h.text+=l.text):t.push(l);continue}if(e){const h="Infinite loop on byte: "+e.charCodeAt(0);if(this.options.silent){console.error(h);break}else throw new Error(h)}}return t}},q=class{constructor(n){g(this,"options");g(this,"parser");this.options=n||C}space(n){return""}code({text:n,lang:e,escaped:t}){var s;const r=(s=(e||"").match(y.notSpaceStart))==null?void 0:s[0],a=n.replace(y.endingNewline,"")+`
`;return r?'<pre><code class="language-'+w(r)+'">'+(t?a:w(a,!0))+`</code></pre>
`:"<pre><code>"+(t?a:w(a,!0))+`</code></pre>
`}blockquote({tokens:n}){return`<blockquote>
${this.parser.parse(n)}</blockquote>
`}html({text:n}){return n}heading({tokens:n,depth:e}){return`<h${e}>${this.parser.parseInline(n)}</h${e}>
`}hr(n){return`<hr>
`}list(n){const e=n.ordered,t=n.start;let r="";for(let c=0;c<n.items.length;c++){const i=n.items[c];r+=this.listitem(i)}const a=e?"ol":"ul",s=e&&t!==1?' start="'+t+'"':"";return"<"+a+s+`>
`+r+"</"+a+`>
`}listitem(n){var t;let e="";if(n.task){const r=this.checkbox({checked:!!n.checked});n.loose?((t=n.tokens[0])==null?void 0:t.type)==="paragraph"?(n.tokens[0].text=r+" "+n.tokens[0].text,n.tokens[0].tokens&&n.tokens[0].tokens.length>0&&n.tokens[0].tokens[0].type==="text"&&(n.tokens[0].tokens[0].text=r+" "+w(n.tokens[0].tokens[0].text),n.tokens[0].tokens[0].escaped=!0)):n.tokens.unshift({type:"text",raw:r+" ",text:r+" ",escaped:!0}):e+=r+" "}return e+=this.parser.parse(n.tokens,!!n.loose),`<li>${e}</li>
`}checkbox({checked:n}){return"<input "+(n?'checked="" ':"")+'disabled="" type="checkbox">'}paragraph({tokens:n}){return`<p>${this.parser.parseInline(n)}</p>
`}table(n){let e="",t="";for(let a=0;a<n.header.length;a++)t+=this.tablecell(n.header[a]);e+=this.tablerow({text:t});let r="";for(let a=0;a<n.rows.length;a++){const s=n.rows[a];t="";for(let c=0;c<s.length;c++)t+=this.tablecell(s[c]);r+=this.tablerow({text:t})}return r&&(r=`<tbody>${r}</tbody>`),`<table>
<thead>
`+e+`</thead>
`+r+`</table>
`}tablerow({text:n}){return`<tr>
${n}</tr>
`}tablecell(n){const e=this.parser.parseInline(n.tokens),t=n.header?"th":"td";return(n.align?`<${t} align="${n.align}">`:`<${t}>`)+e+`</${t}>
`}strong({tokens:n}){return`<strong>${this.parser.parseInline(n)}</strong>`}em({tokens:n}){return`<em>${this.parser.parseInline(n)}</em>`}codespan({text:n}){return`<code>${w(n,!0)}</code>`}br(n){return"<br>"}del({tokens:n}){return`<del>${this.parser.parseInline(n)}</del>`}link({href:n,title:e,tokens:t}){const r=this.parser.parseInline(t),a=se(n);if(a===null)return r;n=a;let s='<a href="'+n+'"';return e&&(s+=' title="'+w(e)+'"'),s+=">"+r+"</a>",s}image({href:n,title:e,text:t,tokens:r}){r&&(t=this.parser.parseInline(r,this.parser.textRenderer));const a=se(n);if(a===null)return w(t);n=a;let s=`<img src="${n}" alt="${t}"`;return e&&(s+=` title="${w(e)}"`),s+=">",s}text(n){return"tokens"in n&&n.tokens?this.parser.parseInline(n.tokens):"escaped"in n&&n.escaped?n.text:w(n.text)}},K=class{strong({text:n}){return n}em({text:n}){return n}codespan({text:n}){return n}del({text:n}){return n}html({text:n}){return n}text({text:n}){return n}link({text:n}){return""+n}image({text:n}){return""+n}br(){return""}},v=class z{constructor(e){g(this,"options");g(this,"renderer");g(this,"textRenderer");this.options=e||C,this.options.renderer=this.options.renderer||new q,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new K}static parse(e,t){return new z(t).parse(e)}static parseInline(e,t){return new z(t).parseInline(e)}parse(e,t=!0){var a,s;let r="";for(let c=0;c<e.length;c++){const i=e[c];if((s=(a=this.options.extensions)==null?void 0:a.renderers)!=null&&s[i.type]){const o=i,l=this.options.extensions.renderers[o.type].call({parser:this},o);if(l!==!1||!["space","hr","heading","code","table","blockquote","list","html","paragraph","text"].includes(o.type)){r+=l||"";continue}}const d=i;switch(d.type){case"space":{r+=this.renderer.space(d);continue}case"hr":{r+=this.renderer.hr(d);continue}case"heading":{r+=this.renderer.heading(d);continue}case"code":{r+=this.renderer.code(d);continue}case"table":{r+=this.renderer.table(d);continue}case"blockquote":{r+=this.renderer.blockquote(d);continue}case"list":{r+=this.renderer.list(d);continue}case"html":{r+=this.renderer.html(d);continue}case"paragraph":{r+=this.renderer.paragraph(d);continue}case"text":{let o=d,l=this.renderer.text(o);for(;c+1<e.length&&e[c+1].type==="text";)o=e[++c],l+=`
`+this.renderer.text(o);t?r+=this.renderer.paragraph({type:"paragraph",raw:l,text:l,tokens:[{type:"text",raw:l,text:l,escaped:!0}]}):r+=l;continue}default:{const o='Token with "'+d.type+'" type was not found.';if(this.options.silent)return console.error(o),"";throw new Error(o)}}}return r}parseInline(e,t=this.renderer){var a,s;let r="";for(let c=0;c<e.length;c++){const i=e[c];if((s=(a=this.options.extensions)==null?void 0:a.renderers)!=null&&s[i.type]){const o=this.options.extensions.renderers[i.type].call({parser:this},i);if(o!==!1||!["escape","html","link","image","strong","em","codespan","br","del","text"].includes(i.type)){r+=o||"";continue}}const d=i;switch(d.type){case"escape":{r+=t.text(d);break}case"html":{r+=t.html(d);break}case"link":{r+=t.link(d);break}case"image":{r+=t.image(d);break}case"strong":{r+=t.strong(d);break}case"em":{r+=t.em(d);break}case"codespan":{r+=t.codespan(d);break}case"br":{r+=t.br(d);break}case"del":{r+=t.del(d);break}case"text":{r+=t.text(d);break}default:{const o='Token with "'+d.type+'" type was not found.';if(this.options.silent)return console.error(o),"";throw new Error(o)}}}return r}},H,D=(H=class{constructor(n){g(this,"options");g(this,"block");this.options=n||C}preprocess(n){return n}postprocess(n){return n}processAllTokens(n){return n}provideLexer(){return this.block?x.lex:x.lexInline}provideParser(){return this.block?v.parse:v.parseInline}},g(H,"passThroughHooks",new Set(["preprocess","postprocess","processAllTokens"])),H),st=class{constructor(...n){g(this,"defaults",W());g(this,"options",this.setOptions);g(this,"parse",this.parseMarkdown(!0));g(this,"parseInline",this.parseMarkdown(!1));g(this,"Parser",v);g(this,"Renderer",q);g(this,"TextRenderer",K);g(this,"Lexer",x);g(this,"Tokenizer",N);g(this,"Hooks",D);this.use(...n)}walkTokens(n,e){var r,a;let t=[];for(const s of n)switch(t=t.concat(e.call(this,s)),s.type){case"table":{const c=s;for(const i of c.header)t=t.concat(this.walkTokens(i.tokens,e));for(const i of c.rows)for(const d of i)t=t.concat(this.walkTokens(d.tokens,e));break}case"list":{const c=s;t=t.concat(this.walkTokens(c.items,e));break}default:{const c=s;(a=(r=this.defaults.extensions)==null?void 0:r.childTokens)!=null&&a[c.type]?this.defaults.extensions.childTokens[c.type].forEach(i=>{const d=c[i].flat(1/0);t=t.concat(this.walkTokens(d,e))}):c.tokens&&(t=t.concat(this.walkTokens(c.tokens,e)))}}return t}use(...n){const e=this.defaults.extensions||{renderers:{},childTokens:{}};return n.forEach(t=>{const r={...t};if(r.async=this.defaults.async||r.async||!1,t.extensions&&(t.extensions.forEach(a=>{if(!a.name)throw new Error("extension name required");if("renderer"in a){const s=e.renderers[a.name];s?e.renderers[a.name]=function(...c){let i=a.renderer.apply(this,c);return i===!1&&(i=s.apply(this,c)),i}:e.renderers[a.name]=a.renderer}if("tokenizer"in a){if(!a.level||a.level!=="block"&&a.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");const s=e[a.level];s?s.unshift(a.tokenizer):e[a.level]=[a.tokenizer],a.start&&(a.level==="block"?e.startBlock?e.startBlock.push(a.start):e.startBlock=[a.start]:a.level==="inline"&&(e.startInline?e.startInline.push(a.start):e.startInline=[a.start]))}"childTokens"in a&&a.childTokens&&(e.childTokens[a.name]=a.childTokens)}),r.extensions=e),t.renderer){const a=this.defaults.renderer||new q(this.defaults);for(const s in t.renderer){if(!(s in a))throw new Error(`renderer '${s}' does not exist`);if(["options","parser"].includes(s))continue;const c=s,i=t.renderer[c],d=a[c];a[c]=(...o)=>{let l=i.apply(a,o);return l===!1&&(l=d.apply(a,o)),l||""}}r.renderer=a}if(t.tokenizer){const a=this.defaults.tokenizer||new N(this.defaults);for(const s in t.tokenizer){if(!(s in a))throw new Error(`tokenizer '${s}' does not exist`);if(["options","rules","lexer"].includes(s))continue;const c=s,i=t.tokenizer[c],d=a[c];a[c]=(...o)=>{let l=i.apply(a,o);return l===!1&&(l=d.apply(a,o)),l}}r.tokenizer=a}if(t.hooks){const a=this.defaults.hooks||new D;for(const s in t.hooks){if(!(s in a))throw new Error(`hook '${s}' does not exist`);if(["options","block"].includes(s))continue;const c=s,i=t.hooks[c],d=a[c];D.passThroughHooks.has(s)?a[c]=o=>{if(this.defaults.async)return Promise.resolve(i.call(a,o)).then(f=>d.call(a,f));const l=i.call(a,o);return d.call(a,l)}:a[c]=(...o)=>{let l=i.apply(a,o);return l===!1&&(l=d.apply(a,o)),l}}r.hooks=a}if(t.walkTokens){const a=this.defaults.walkTokens,s=t.walkTokens;r.walkTokens=function(c){let i=[];return i.push(s.call(this,c)),a&&(i=i.concat(a.call(this,c))),i}}this.defaults={...this.defaults,...r}}),this}setOptions(n){return this.defaults={...this.defaults,...n},this}lexer(n,e){return x.lex(n,e??this.defaults)}parser(n,e){return v.parse(n,e??this.defaults)}parseMarkdown(n){return(t,r)=>{const a={...r},s={...this.defaults,...a},c=this.onError(!!s.silent,!!s.async);if(this.defaults.async===!0&&a.async===!1)return c(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof t>"u"||t===null)return c(new Error("marked(): input parameter is undefined or null"));if(typeof t!="string")return c(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(t)+", string expected"));s.hooks&&(s.hooks.options=s,s.hooks.block=n);const i=s.hooks?s.hooks.provideLexer():n?x.lex:x.lexInline,d=s.hooks?s.hooks.provideParser():n?v.parse:v.parseInline;if(s.async)return Promise.resolve(s.hooks?s.hooks.preprocess(t):t).then(o=>i(o,s)).then(o=>s.hooks?s.hooks.processAllTokens(o):o).then(o=>s.walkTokens?Promise.all(this.walkTokens(o,s.walkTokens)).then(()=>o):o).then(o=>d(o,s)).then(o=>s.hooks?s.hooks.postprocess(o):o).catch(c);try{s.hooks&&(t=s.hooks.preprocess(t));let o=i(t,s);s.hooks&&(o=s.hooks.processAllTokens(o)),s.walkTokens&&this.walkTokens(o,s.walkTokens);let l=d(o,s);return s.hooks&&(l=s.hooks.postprocess(l)),l}catch(o){return c(o)}}}onError(n,e){return t=>{if(t.message+=`
Please report this to https://github.com/markedjs/marked.`,n){const r="<p>An error occurred:</p><pre>"+w(t.message+"",!0)+"</pre>";return e?Promise.resolve(r):r}if(e)return Promise.reject(t);throw t}}},S=new st;function m(n,e){return S.parse(n,e)}m.options=m.setOptions=function(n){return S.setOptions(n),m.defaults=S.defaults,ce(m.defaults),m};m.getDefaults=W;m.defaults=C;m.use=function(...n){return S.use(...n),m.defaults=S.defaults,ce(m.defaults),m};m.walkTokens=function(n,e){return S.walkTokens(n,e)};m.parseInline=S.parseInline;m.Parser=v;m.parser=v.parse;m.Renderer=q;m.TextRenderer=K;m.Lexer=x;m.lexer=x.lex;m.Tokenizer=N;m.Hooks=D;m.parse=m;m.options;m.setOptions;m.use;m.walkTokens;m.parseInline;v.parse;x.lex;const it=`# Candidate Advanced Search — Introduction\r
\r
**Audience**: Recruiters, Recruiting Managers  \r
**App**: \`crm-backend\` (CRM MVC)\r
\r
---\r
\r
## What Is Candidate Advanced Search?\r
\r
Candidate Advanced Search is the power-search layer built into the CRM worklist. It goes far beyond typing a name or filtering by city — it lets you describe the candidate you are looking for in natural language, with boolean precision, or using semantic meaning, and the system finds the best matches from every uploaded CV in the database.\r
\r
Three search modes are available:\r
\r
| Mode | What you type | What the system does |\r
|------|--------------|----------------------|\r
| **Full-Text** | Keywords, boolean expressions | Scans CV text for exact words, inflections, and synonyms |\r
| **Semantic** | A natural-language description | Understands the *meaning* of your query and finds conceptually similar CVs |\r
| **Hybrid** | Keywords + natural-language description | Combines both signals for the broadest, most accurate results |\r
\r
---\r
\r
## What Is Full-Text Search?\r
\r
Full-text search (FTS) is a technique that searches the actual *content* of documents — not just database fields like name or city. The CRM indexes the raw text of every uploaded CV (\`CandidateDocuments.Content\`) using **SQL Server Full-Text Search**.\r
\r
Two sub-modes exist under the hood:\r
\r
- **Free-text** (default): You type a plain phrase like \`"Java developer with leadership experience"\`. SQL Server automatically applies stemming (matching *lead*, *leader*, *leading*), inflection, and synonym expansion. Best for natural-language phrases.\r
- **Boolean / operator** mode: You write structured expressions using \`AND\`, \`OR\`, \`NOT\`, \`NEAR\`, \`FORMSOF\`, \`ISABOUT\`, or quoted phrases. The system switches to \`CONTAINSTABLE\` automatically when it detects these operators. Best for precise, multi-term searches.\r
\r
**What full-text search is good at**: Finding candidates who literally used certain words or phrases in their CV.  \r
**Its limitation**: It does not understand meaning. Searching for \`"engineer"\` won't find a CV that only says \`"software developer"\`.\r
\r
---\r
\r
## What Is Semantic Search?\r
\r
Semantic search understands the *meaning* of your query rather than looking for specific words. It uses **vector embeddings** — a mathematical representation of meaning — to compare your query to the meaning of every indexed CV.\r
\r
How it works in the CRM:\r
\r
1. Every uploaded CV is converted to a 768-dimensional vector by an AI model ([\`nomic-embed-text\`](https://ollama.com/library/nomic-embed-text) via Ollama) and stored in the database as \`CandidateDocuments.ContentVector\`.\r
2. When you run a semantic search, the CRM converts your query text into the same kind of vector on the fly.\r
3. SQL Server computes the **cosine distance** between your query vector and every CV vector. A distance of \`0\` means perfectly identical meaning; \`2\` means completely opposite.\r
4. Only CVs with a cosine distance ≤ \`0.40\` are returned — this threshold filters out weak matches.\r
\r
**What semantic search is good at**: Finding candidates whose CV *means* the same thing as your description, even if they use completely different words. For example, \`"fullstack C# developer"\` will surface candidates whose CVs say \`.NET engineer\`, \`ASP.NET\`, \`web developer\`, etc.  \r
**Its limitation**: It requires all CVs to have been processed by the embedding model. CVs uploaded before the embedding backfill ran, or with very short text, may not appear.\r
\r
---\r
\r
## What Is Hybrid Search?\r
\r
Hybrid search runs both full-text and semantic search simultaneously and combines their scores into a single **HybridScore**:\r
\r
$$\\text{HybridScore} = \\left(\\frac{\\text{FtsRank}}{1000} \\times 0.4\\right) + \\left(\\left(1 - \\frac{\\text{VectorDistance}}{2}\\right) \\times 0.6\\right)$$\r
\r
- Full-text contributes **40%** of the score.\r
- Semantic similarity contributes **60%** of the score.\r
- A candidate only needs to match *either* source to appear in results — a FULL OUTER JOIN ensures nothing is missed.\r
- The vector branch still applies the distance gate (≤ \`0.40\`) to exclude noise.\r
\r
Results are ordered by HybridScore descending — the best all-round matches appear first.\r
\r
**When to use hybrid**: When you have a clear keyword (a job title or technology) *and* a broader conceptual description. Hybrid gives you precision and recall at the same time.\r
\r
---\r
\r
## How It Fits Into the Recruiting Workflow\r
\r
\`\`\`\r
Recruiter opens a job opening\r
        │\r
        ▼\r
Opens Candidate Worklist → clicks Advanced Search\r
        │\r
        ├─ Types keywords / boolean query  ──────────▶ Full-Text mode\r
        │\r
        ├─ Types natural-language description ────────▶ Semantic mode\r
        │\r
        └─ Types both ────────────────────────────────▶ Hybrid mode\r
                │\r
                ▼\r
        CRM queries CV documents against the input\r
                │\r
                ▼\r
        Ranked candidate list (by FtsRank / VectorDistance / HybridScore)\r
                │\r
                ▼\r
        Recruiter reviews profiles → adds to hotlist or process\r
\`\`\`\r
\r
---\r
\r
## Related Documents\r
\r
| Document | Purpose |\r
|----------|---------|\r
| [Feature Doc](../features/candidate-advanced-search.md) | Technical detail: how each mode works, config keys |\r
| [How-to Guide](../how-to/how-to-use-candidate-advanced-search.md) | Step-by-step usage for recruiters |\r
| [Workflow](../workflows/candidate-search-workflow.md) | End-to-end recruiting flow with search decision points |\r
| [Runbook](../runbooks/candidate-search-embedding-backfill.md) | Operator guide: embedding backfill, troubleshooting |\r
| [FAQ](../faq/candidate-search-faq.md) | Common questions and answers |\r
| [Onboarding](../onboarding/candidate-search-for-new-recruiters.md) | First-time guide for new recruiters |\r
`,ot=`# Runbook: Candidate Search Embedding Backfill\r
\r
**Audience**: Operators / DevOps / System Administrators  \r
**App**: \`crm-backend/EmbeddingBackfill\`  \r
**Last verified**: 2026-05-05\r
\r
---\r
\r
## Overview\r
\r
This runbook covers running the \`EmbeddingBackfill\` tool, which populates \`dbo.CandidateDocuments.ContentVector\` for CV rows that are missing a vector embedding. Semantic and Hybrid search modes in the Candidate Worklist rely on these embeddings. Run this tool:\r
\r
- After a bulk CV upload or data migration.\r
- After restoring a database backup (embeddings may be missing if the backup pre-dates the vector column).\r
- On a schedule to catch any new uploads that were not embedded at upload time.\r
\r
---\r
\r
## Prerequisites\r
\r
- [ ] **Ollama** is running locally at \`http://127.0.0.1:11434\` (or the URL configured in \`appsettings.json\`).\r
- [ ] The \`nomic-embed-text\` model is pulled in Ollama: \`ollama pull nomic-embed-text\`.\r
- [ ] SQL Server 2025 is accessible with the connection string in \`appsettings.json\`.\r
- [ ] The \`dbo.CandidateDocuments\` table has a \`ContentVector VECTOR(768)\` column (added by EF migration).\r
- [ ] .NET 10 SDK is installed on the machine running the tool.\r
\r
### Verify Ollama is ready\r
\r
\`\`\`powershell\r
curl http://127.0.0.1:11434/api/tags\r
\`\`\`\r
\r
Expected output: JSON listing available models, including \`nomic-embed-text\`.\r
\r
---\r
\r
## Steps\r
\r
### 1. Navigate to the EmbeddingBackfill project\r
\r
\`\`\`powershell\r
cd crm-backend\\EmbeddingBackfill\r
\`\`\`\r
\r
### 2. Review configuration\r
\r
Open \`appsettings.json\` and confirm:\r
\r
\`\`\`json\r
{\r
  "ConnectionStrings": {\r
    "DefaultConnection": "<your SQL Server connection string>"\r
  },\r
  "Ollama": {\r
    "BaseUrl": "http://127.0.0.1:11434/api/",\r
    "EmbeddingModel": "nomic-embed-text"\r
  }\r
}\r
\`\`\`\r
\r
For local overrides (e.g. a different connection string), create \`appsettings.local.json\` — it is git-ignored.\r
\r
### 3. Run a dry run first\r
\r
\`\`\`powershell\r
dotnet run -- --dry-run\r
\`\`\`\r
\r
**Expected output:**\r
\r
\`\`\`\r
=== CandidateDocuments Embedding Backfill ===\r
Ollama  : http://127.0.0.1:11434/api/  model=nomic-embed-text\r
DB      : Server=…;Database=CRM_DB;…\r
Batch   : 50\r
Config  : EmbeddingDimensions=768\r
*** DRY RUN — no rows will be updated ***\r
\r
[OK] Ollama is reachable.\r
[OK] Probe embedding dimensions: 768\r
[OK] Database ContentVector dimensions: 768\r
Found N rows missing ContentVector.\r
\`\`\`\r
\r
Check that:\r
\r
- Ollama is reachable (no \`[ERROR]\` lines).\r
- Probe embedding dimensions (\`768\`) match the database column dimensions (\`768\`). A mismatch means the wrong model is configured — see Troubleshooting below.\r
- The count of rows to embed is what you expect.\r
\r
### 4. Run the backfill\r
\r
\`\`\`powershell\r
dotnet run\r
\`\`\`\r
\r
The tool processes rows in batches of 50 (default). For each batch, it:\r
\r
1. Reads CV rows where \`ContentVector IS NULL\`.\r
2. Extracts plain text from the binary \`Content\` column (PDF via iText, DOCX via OpenXml, TXT direct).\r
3. Calls Ollama \`POST /api/embeddings\` with \`search_document: {text}\`.\r
4. Writes the resulting \`VECTOR(768)\` back to \`dbo.CandidateDocuments\`.\r
\r
**Expected output per batch:**\r
\r
\`\`\`\r
Processing batch: 50 rows\r
  [1/50] CandidateDocumentId=1234 … OK (768 dims)\r
  [2/50] CandidateDocumentId=1235 … OK (768 dims)\r
  …\r
Batch complete. 50 rows updated.\r
\`\`\`\r
\r
When all rows are processed:\r
\r
\`\`\`\r
All done. N rows embedded.\r
\`\`\`\r
\r
If no rows need embedding:\r
\r
\`\`\`\r
Nothing to do — all CV rows already have embeddings.\r
\`\`\`\r
\r
### 5. Override batch size (optional)\r
\r
For large datasets, increase the batch size for faster throughput (requires more memory):\r
\r
\`\`\`powershell\r
dotnet run -- --batch 100\r
\`\`\`\r
\r
For slow machines or constrained Ollama instances, reduce it:\r
\r
\`\`\`powershell\r
dotnet run -- --batch 10\r
\`\`\`\r
\r
---\r
\r
## Rollback\r
\r
The backfill tool only writes to \`ContentVector\`. To undo:\r
\r
\`\`\`sql\r
UPDATE dbo.CandidateDocuments\r
SET ContentVector = NULL\r
WHERE CreatedDateTime >= '<timestamp of your backfill run>';\r
\`\`\`\r
\r
Alternatively, restore the column from a database backup. Full-Text search is unaffected by this column.\r
\r
---\r
\r
## Troubleshooting\r
\r
### \`[ERROR] Cannot reach Ollama\`\r
\r
\`\`\`\r
[ERROR] Cannot reach Ollama at http://127.0.0.1:11434/api/: …\r
\`\`\`\r
\r
**Fix**: Start Ollama. On Windows, open the Ollama application or run \`ollama serve\` in a terminal.\r
\r
### \`[ERROR] Dimension mismatch\`\r
\r
\`\`\`\r
[ERROR] Dimension mismatch: DB column is VECTOR(768) but model 'nomic-embed-text' returned 384.\r
\`\`\`\r
\r
**Fix**: The configured model produces a different dimension than the database column. Either:\r
- Pull the correct model: \`ollama pull nomic-embed-text\` (should be 768 dims).\r
- Update \`Ollama:EmbeddingModel\` in \`appsettings.json\` to a 768-dim compatible model.\r
\r
### \`[ERROR] SQL connection failed\`\r
\r
**Fix**: Verify the connection string in \`appsettings.json\` or \`appsettings.local.json\`. Ensure the SQL Server instance is running and the database \`CRM_DB\` exists.\r
\r
### A CV row keeps failing (no embedding written)\r
\r
The tool has a safeguard: rows that cannot produce a \`ContentVector\` after repeated attempts are skipped to prevent infinite loops. Check the console output for \`[SKIP]\` or \`[ERROR]\` lines for that row. Common causes:\r
\r
- The \`Content\` column is empty or corrupted.\r
- The CV file is a scanned image-only PDF with no extractable text (requires OCR, which is not part of this tool).\r
- The extracted text is too short for a meaningful embedding.\r
\r
### Semantic search still returns no results after backfill\r
\r
Verify that the FTS catalog is enabled and check \`ContentVector IS NOT NULL\` count:\r
\r
\`\`\`sql\r
SELECT COUNT(*) FROM dbo.CandidateDocuments\r
WHERE CandidateDocumentTypeId = 1\r
  AND DeletedDateTime IS NULL\r
  AND ContentVector IS NOT NULL;\r
\`\`\`\r
\r
If the count is 0 after running the tool, re-check for \`[ERROR]\` lines in the backfill output.\r
\r
---\r
\r
## Monitoring / Scheduled Runs\r
\r
To keep embeddings current after daily CV uploads, schedule the backfill as a Windows Scheduled Task or a CI/CD pipeline step:\r
\r
\`\`\`powershell\r
# Example: scheduled task command\r
dotnet run --project "C:\\Apps\\crm-backend\\EmbeddingBackfill" -- --batch 50\r
\`\`\`\r
\r
The tool is idempotent — rows already having a \`ContentVector\` are skipped.\r
`,lt=`# Candidate Search Workflow\r
\r
**Audience**: Recruiters, Recruiting Managers  \r
**App**: \`crm-backend\` (CRM MVC)\r
\r
---\r
\r
## Overview\r
\r
This workflow describes how a recruiter uses Candidate Advanced Search to identify suitable candidates for an open position, from opening the search panel through to adding results to a hotlist or a recruiting process.\r
\r
---\r
\r
## Process Flow\r
\r
\`\`\`mermaid\r
flowchart TD\r
    A([Recruiter opens Candidate Worklist]) --> B{Need advanced\\nsearch?}\r
    B -- No --> C[Use standard column filters]\r
    B -- Yes --> D[Click Advanced Search]\r
\r
    D --> E{What do you\\nhave?}\r
\r
    E -- Keywords / boolean terms --> F[FullText Search]\r
    E -- Natural-language description --> G[Semantic Search]\r
    E -- Both keywords + description --> H[Hybrid Search]\r
\r
    F --> F1["Enter AdvancedQuery\\n(e.g. 'Java AND Spring AND microservices')"]\r
    F1 --> F2[Select mode: Full-Text]\r
\r
    G --> G1["Enter AdvancedQuery\\n(e.g. 'senior backend engineer with cloud experience')"]\r
    G1 --> G2[Select mode: Semantic]\r
\r
    H --> H1["Enter AdvancedQuery + natural-language description"]\r
    H1 --> H2[Select mode: Hybrid]\r
\r
    F2 & G2 & H2 --> I[Submit search]\r
\r
    I --> J{Results\\nreturned?}\r
    J -- No results --> K{InvalidFtsQuery?}\r
    K -- Yes --> L[Refine FTS syntax\\nsee FAQ]\r
    K -- No --> M[Broaden search terms\\nor switch mode]\r
    L & M --> D\r
\r
    J -- Results returned --> N[Review ranked candidate list\\n- FtsRank / VectorDistance / HybridScore visible]\r
\r
    N --> O{Candidate\\nsuitable?}\r
    O -- Yes --> P[Open candidate profile]\r
    P --> Q{Next action}\r
    Q -- Add to hotlist --> R[Add to Hotlist]\r
    Q -- Add to process --> S[Assign to Job Opening / Prospect]\r
    Q -- Further review --> T[Open CV / documents]\r
    O -- No --> N\r
\r
    R & S --> U([Recruiting process continues])\r
\`\`\`\r
\r
---\r
\r
## Steps\r
\r
### 1. Open the Candidate Worklist\r
\r
Navigate to **Candidates → Worklist** in the CRM.\r
\r
### 2. Decide Which Search Mode to Use\r
\r
| Situation | Recommended mode |\r
|-----------|-----------------|\r
| You know the exact job title, technology, or keyword that must appear in the CV | **Full-Text** |\r
| You want to describe the *type of person* you are looking for, even if they use different words | **Semantic** |\r
| You have a specific keyword requirement *and* a broader profile description | **Hybrid** |\r
| You just want to filter by city, category, or name | Standard filters (no advanced search needed) |\r
\r
### 3. Write Your Query\r
\r
#### Full-Text examples\r
\r
| Goal | Query |\r
|------|-------|\r
| Must have Java and Spring | \`Java AND Spring\` |\r
| Has Java or Python, not junior | \`(Java OR Python) AND NOT junior\` |\r
| Exact phrase | \`"machine learning engineer"\` |\r
| Words near each other | \`NEAR((cloud, AWS), 5)\` |\r
| Stemmed forms of a word | \`FORMSOF(INFLECTIONAL, manage)\` |\r
| Plain natural language (free-text) | \`senior backend developer with leadership experience\` |\r
\r
> **Tip**: If you use \`AND\`, \`OR\`, \`NOT\`, \`NEAR\`, \`FORMSOF\`, \`ISABOUT\`, quotes, or parentheses, the system uses structured boolean matching. Otherwise, it uses natural-language free-text matching automatically.\r
\r
#### Semantic / Hybrid examples\r
\r
Describe the candidate in plain English as you would to a colleague:\r
\r
- \`I need a fullstack C# developer with experience in cloud architecture and team leadership\`\r
- \`Senior sales manager with a background in SaaS and enterprise accounts\`\r
- \`HR business partner experienced in talent acquisition for tech companies\`\r
\r
The longer and more specific your description, the better the semantic results.\r
\r
### 4. Submit the Search\r
\r
Click **Search**. The CRM returns a ranked list:\r
\r
| Mode | Score column | Interpretation |\r
|------|-------------|----------------|\r
| Full-Text | \`FtsRank\` (0–1000) | Higher = stronger keyword match |\r
| Semantic | \`VectorDistance\` (0–2) | **Lower** = more similar meaning (0 = identical) |\r
| Hybrid | \`HybridScore\` (0–1) | Higher = best combined match |\r
\r
Results are sorted automatically by the best score for the active mode. You can also sort manually by clicking the score column header.\r
\r
### 5. Review and Act\r
\r
- Click a candidate row to open the profile.\r
- Click the CV icon to open the uploaded document.\r
- Use the **Add to Hotlist** or **Assign to Process** buttons to move the candidate forward.\r
\r
### 6. Refine If Needed\r
\r
If the results are not satisfactory:\r
\r
- Too few results: switch from Full-Text to Semantic or Hybrid, or broaden your terms.\r
- Too many irrelevant results: add \`AND NOT\` clauses, or switch to Full-Text with stricter terms.\r
- Error message "invalid search query": check your boolean syntax (see [FAQ](../faq/candidate-search-faq.md)).\r
\r
---\r
\r
## Roles & Responsibilities\r
\r
| Role | Responsibility |\r
|------|---------------|\r
| **Recruiter** | Formulates queries, reviews results, acts on candidates |\r
| **Recruiting Manager** | Reviews shortlists, approves candidate progression |\r
| **System / DevOps** | Keeps Ollama running, runs embedding backfill after bulk CV uploads |\r
\r
---\r
\r
## Related Runbooks\r
\r
- [Candidate Search Embedding Backfill](../runbooks/candidate-search-embedding-backfill.md) — required after bulk CV uploads for semantic/hybrid results to be complete\r
- [How to Use Candidate Advanced Search](../how-to/how-to-use-candidate-advanced-search.md) — step-by-step UI guide\r
`,ct='# Candidate Advanced Search\r\n\r\n**Audience**: Backend developers, DevOps, Tech Leads  \r\n**App**: `crm-backend`  \r\n**Last verified**: 2026-05-05\r\n\r\n---\r\n\r\n## Overview\r\n\r\nCandidate Advanced Search is a Dapper-based query feature that supports three search modes over the `CandidateDocuments` table: **FullText**, **Semantic**, and **Hybrid**. The entry point is `GetCandidatesBasedOnSearch.GetCandidateWorklist()`, invoked from `CandidateFeature.GetCandidatesAsync()`, which is called by `CandidateController` (MVC) and `ProspectController`.\r\n\r\n---\r\n\r\n## How It Works\r\n\r\n### Data Model\r\n\r\n| Table | Column | Purpose |\r\n|-------|--------|---------|\r\n| `CandidateDocuments` | `Content` (binary) | Raw CV file (PDF / DOCX / TXT) |\r\n| `CandidateDocuments` | `Content` (FTS index) | SQL Server Full-Text indexed text |\r\n| `CandidateDocuments` | `ContentVector` (`VECTOR(768)`) | Ollama `nomic-embed-text` embedding |\r\n| `CandidateDocuments` | `CandidateDocumentTypeId` | `1` = CV document (filtered in all queries) |\r\n\r\nThe DiskANN approximate nearest-neighbour index `IX_CandidateDocuments_ContentVector` is used automatically by `VECTOR_DISTANCE` for fast similarity lookups.\r\n\r\n### Request Object\r\n\r\n```\r\nCandidateWorklistRequest\r\n ├── CandidateWorklistFilterSearch   (standard column filters)\r\n └── CandidateWorklistAdvancedSearch\r\n      ├── AdvancedQuery   string       — FTS query text\r\n      ├── VectorQuery     string       — pre-serialised JSON float array, e.g. "[0.1,-0.2,…]"\r\n      └── Mode            AdvancedSearchMode  { FullText | Semantic | Hybrid }\r\n```\r\n\r\nSource: [Application/Requests/CandidateWorklistRequest.cs](../../crm-backend/Application/Requests/CandidateWorklistRequest.cs)\r\n\r\n### Mode Resolution (`ResolveMode`)\r\n\r\nThe effective mode is resolved at runtime based on what data is actually present, providing graceful degradation:\r\n\r\n| Requested mode | `AdvancedQuery` | `VectorQuery` | Effective mode |\r\n|----------------|----------------|---------------|----------------|\r\n| Hybrid | ✅ | ✅ | Hybrid |\r\n| Hybrid | ✅ | ❌ | FullText |\r\n| Hybrid | ❌ | ✅ | Semantic |\r\n| Semantic | ❌ | ✅ | Semantic |\r\n| Semantic | any | ❌ | FullText |\r\n| FullText | ✅ | any | FullText |\r\n| any | ❌ | ❌ | FullText (no join added) |\r\n\r\n### Full-Text Mode\r\n\r\n**SQL function used**: `CONTAINSTABLE` or `FREETEXTTABLE` on `CandidateDocuments`.\r\n\r\nThe FTS query parser (`ParseFtsQuery`) inspects the input string:\r\n\r\n- If it contains `AND`, `OR`, `NOT`, `NEAR`, `FORMSOF`, `ISABOUT`, quotes `"`, parentheses `()`, or wildcards `*` → uses **`CONTAINSTABLE`** (boolean/structured mode).\r\n- Otherwise → uses **`FREETEXTTABLE`** (natural language, with stemming, inflection, and synonyms).\r\n\r\nThe FTS subquery is inner-joined onto `Candidates` on `CandidateId`. Returns an `FtsRank` column (0–1000). Default order: `cv_fts.FtsRank DESC`.\r\n\r\nSQL errors 7630 (FTS syntax), 7645 (empty predicate), and 7618 (stopword) are caught and returned as `wrapper.InvalidFtsQuery = true`.\r\n\r\n### Semantic Mode\r\n\r\n**SQL function used**: `VECTOR_DISTANCE(\'cosine\', cd.ContentVector, CAST(@queryVector AS VECTOR(768)))`.\r\n\r\n- The caller must supply a pre-generated embedding as a JSON float array in `VectorQuery`.\r\n- The embedding is generated by `OllamaEmbeddingService.GetEmbeddingJsonAsync()`, which calls `POST /api/embeddings` on local Ollama with the `search_query: {text}` prefix (asymmetric convention for `nomic-embed-text`).\r\n- A `HAVING` clause gates results: `MIN(VECTOR_DISTANCE(...)) <= @maxVectorDistance` where `maxVectorDistance = 0.40`.\r\n- Default order: `cv_vec.VectorDistance ASC` (lower distance = closer match).\r\n\r\n### Hybrid Mode\r\n\r\nRuns both the FTS subquery and the vector subquery, connected with a `FULL OUTER JOIN` (so candidates matching either source appear). Computes:\r\n\r\n```sql\r\nHybridScore = (CAST(FtsRank AS FLOAT) / 1000.0 * 0.4)\r\n            + ((1.0 - VectorDistance / 2.0) * 0.6)\r\n```\r\n\r\n- FTS weight: **40%**\r\n- Vector weight: **60%**\r\n- Vector branch still gated by `maxVectorDistance = 0.40`.\r\n- Default order: `cv_hybrid.HybridScore DESC`.\r\n\r\n### Extra Score Columns\r\n\r\nWhen an advanced mode is active, the SELECT query adds score columns:\r\n\r\n| Mode | Extra column(s) |\r\n|------|----------------|\r\n| FullText | `cv_fts.FtsRank` |\r\n| Semantic | `cv_vec.VectorDistance` |\r\n| Hybrid | `cv_hybrid.FtsRank`, `cv_hybrid.VectorDistance`, `cv_hybrid.HybridScore` |\r\n\r\nColumn index `10` in the DataTable sort maps to the score column for the active mode.\r\n\r\n### Embedding Generation Service\r\n\r\n**Class**: `OllamaEmbeddingService` ([Services/Services/OllamaEmbeddingService.cs](../../crm-backend/Services/Services/OllamaEmbeddingService.cs))  \r\n**Interface**: `IEmbeddingService`\r\n\r\nCalls `POST {Ollama:BaseUrl}embeddings` with payload `{ model, prompt: "search_query: {text}" }`.  \r\nHandles both Ollama response shapes: `{ embedding: [...] }` and `{ data: [{ embedding: [...] }] }`.  \r\nReturns the embedding as a JSON-serialised float array string, or `null` on failure.\r\n\r\n### Embedding Backfill Tool\r\n\r\n**Location**: `crm-backend/EmbeddingBackfill/`  \r\n**Purpose**: Populates `CandidateDocuments.ContentVector` for rows where it is `NULL`.\r\n\r\nProcess: reads CV rows in batches → extracts plain text from PDF/DOCX/TXT binary → calls Ollama with `search_document: {text}` prefix → writes `VECTOR(768)` back to SQL Server.\r\n\r\nSee [Runbook: Candidate Search Embedding Backfill](../runbooks/candidate-search-embedding-backfill.md) for operation steps.\r\n\r\n---\r\n\r\n## Configuration\r\n\r\nAll keys live in `appsettings.json` under the `Ollama` section.\r\n\r\n| Key | Default | Description |\r\n|-----|---------|-------------|\r\n| `Ollama:BaseUrl` | `http://127.0.0.1:11434/api/` | Ollama API base URL |\r\n| `Ollama:EmbeddingModel` | `nomic-embed-text` | Embedding model name |\r\n| `Ollama:TimeoutSeconds` | `30` | HTTP timeout for embedding requests |\r\n| `Ollama:EmbeddingDimensions` | `768` | Fallback dimension (used if DB metadata is unavailable) |\r\n\r\nThe vector dimension is hard-coded as `VectorDimensions = 768` in `GetCandidatesBasedOnSearch`. This must match the `ContentVector` column type (`VECTOR(768)`) and the model\'s output dimension.\r\n\r\n---\r\n\r\n## API / UI Reference\r\n\r\n### MVC Controller\r\n\r\n**Controller**: `CandidateController`  \r\n**Action**: `GetCandidateAdvancedSearch(bool openInModal, int? prospectTypeId)`  \r\n**Views**: `_CandidateAdvancedSearchModal` (modal), `_CandidateAdvancedSearch` (inline)\r\n\r\nThe worklist AJAX call posts a `CandidateWorklistRequest` including the `CandidateWorklistAdvancedSearch` sub-object. The controller delegates to `CandidateFeature.GetCandidatesAsync()`.\r\n\r\nAlso available in `ProspectController` with the same `CandidateWorklistAdvancedSearch` pass-through.\r\n\r\n### WebApi\r\n\r\nNo dedicated advanced-search endpoint exists in `CRMEnterpriseSolution.WebApi` at time of writing. The feature is MVC-only.\r\n\r\n---\r\n\r\n## Known Limitations\r\n\r\n- **Semantic search requires Ollama** to be running locally. If Ollama is down, embedding generation fails silently for new searches; previously cached embeddings still work for FTS.\r\n- **CVs without embeddings are invisible to Semantic and Hybrid modes.** Run the backfill tool after bulk CV uploads.\r\n- **The `VectorQuery` must be supplied by the caller.** The frontend or API consumer is responsible for calling `OllamaEmbeddingService` to generate it before submitting the search request.\r\n- **SQL Server 2025 is required** for `VECTOR_DISTANCE` and the `VECTOR(n)` column type. Semantic/Hybrid modes will fail on earlier SQL Server versions.\r\n- **`CONTAINSTABLE` / `FREETEXTTABLE` require a Full-Text Catalog** on the `CandidateDocuments` table. If the FTS catalog is not set up, FullText mode returns `InvalidFtsQuery = true`.\r\n',dt=`# How to Use Candidate Advanced Search\r
\r
**Audience**: Recruiters  \r
**Time**: ~5 minutes\r
\r
---\r
\r
## Before You Start\r
\r
- You need an active CRM account with at least **Recruiter** role.\r
- For **Semantic** and **Hybrid** search to return results, CVs must have been processed by the embedding model. If you just uploaded a batch of CVs, ask your system administrator to run the [embedding backfill](../runbooks/candidate-search-embedding-backfill.md).\r
- Full-Text search works for all CVs regardless of embedding status.\r
\r
---\r
\r
## Steps\r
\r
### Open Advanced Search\r
\r
1. Log in to the CRM.\r
2. Navigate to **Candidates** in the top menu.\r
3. Click **Worklist**.\r
4. Click the **Advanced Search** button (or the search icon, depending on your UI version). The advanced search panel opens — either inline or as a modal.\r
\r
---\r
\r
### Run a Full-Text Search\r
\r
Use this mode when you know specific keywords, technologies, or job titles that must appear in the CV.\r
\r
1. In the **Advanced Query** field, type your search term.\r
   - For plain language: \`senior Java developer with leadership experience\`\r
   - For boolean precision: \`Java AND Spring AND NOT junior\`\r
2. Set the **Mode** selector to **Full-Text**.\r
3. Click **Search**.\r
\r
**Results are sorted by \`FtsRank\` (highest first).**  \r
A higher rank means the CV contained more or better matches to your keywords.\r
\r
#### Full-Text operator reference\r
\r
| Operator | What it does | Example |\r
|----------|-------------|---------|\r
| \`AND\` | Both terms must appear | \`Java AND Python\` |\r
| \`OR\` | Either term can appear | \`Java OR Python\` |\r
| \`NOT\` | Exclude a term | \`developer AND NOT junior\` |\r
| \`NEAR\` | Terms must be close together | \`NEAR((AWS, cloud), 5)\` |\r
| \`"…"\` | Exact phrase | \`"machine learning"\` |\r
| \`FORMSOF(INFLECTIONAL, …)\` | All grammatical forms | \`FORMSOF(INFLECTIONAL, manage)\` |\r
| \`ISABOUT(…)\` | Weighted importance | \`ISABOUT(Java weight(.8), Python weight(.5))\` |\r
| *(plain text)* | Natural-language, stemming | \`senior backend developer\` |\r
\r
> **Tip**: If you use any operator above, the system uses strict boolean matching (CONTAINSTABLE). If you type plain text without operators, it uses natural-language matching (FREETEXTTABLE) which automatically handles plurals, tenses, and synonyms.\r
\r
---\r
\r
### Run a Semantic Search\r
\r
Use this mode when you want to describe the type of candidate in plain English, regardless of what exact words appear in their CV.\r
\r
1. In the **Advanced Query** field, type a natural-language description of the candidate you are looking for. Be specific and descriptive:\r
   - \`I need a fullstack C# and React developer with cloud architecture experience\`\r
   - \`Senior HR business partner with tech industry and talent acquisition background\`\r
2. Set the **Mode** selector to **Semantic**.\r
3. Click **Search**.\r
\r
**Results are sorted by \`VectorDistance\` (lowest first).**  \r
A lower distance means the CV is conceptually closer to your description. Scores above \`0.40\` are automatically excluded as too dissimilar.\r
\r
> **Why might I see fewer results in Semantic mode?**  \r
> Only CVs that have been processed by the AI embedding model are searchable in semantic mode. If a CV was uploaded recently, it may not yet have an embedding. Ask your administrator to run the backfill. See [FAQ](../faq/candidate-search-faq.md) for more.\r
\r
---\r
\r
### Run a Hybrid Search\r
\r
Use this mode when you want the best of both worlds — keyword precision combined with semantic understanding.\r
\r
1. In the **Advanced Query** field, type your search (can be keywords, boolean, or natural language).\r
2. Set the **Mode** selector to **Hybrid**.\r
3. Click **Search**.\r
\r
**Results are sorted by \`HybridScore\` (highest first).**  \r
The hybrid score combines FTS keyword rank (40%) and semantic similarity (60%) into a single relevance score between 0 and 1.\r
\r
> **Tip**: Hybrid mode gives the most complete results. A candidate who uses different words but has the same meaning as your query will still appear, ranked by how well they match semantically.\r
\r
---\r
\r
### Sort and Filter Results\r
\r
- Click any column header to sort by that column.\r
- Click the **score column** (FtsRank / VectorDistance / HybridScore) to sort by relevance score.\r
- Combine Advanced Search with the standard column filters (city, category, GDPR status, etc.) — they work together.\r
\r
---\r
\r
### Act on Results\r
\r
1. Click a candidate row to open their profile.\r
2. To open the CV document, click the **CV** icon in the profile.\r
3. To shortlist the candidate:\r
   - Click **Add to Hotlist** to add them to your personal hotlist.\r
   - Click **Assign to Process** (or **Add to Prospect**) to link them to a job opening.\r
\r
---\r
\r
## Verify\r
\r
After running a search:\r
\r
- You should see a ranked list of candidates with score values in the last column.\r
- The results counter shows the total number of matching candidates.\r
- If you see the message *"Invalid search query"*, your Full-Text syntax has an error — see [FAQ](../faq/candidate-search-faq.md).\r
\r
---\r
\r
## Next Steps\r
\r
- [Workflow: End-to-end candidate search process](../workflows/candidate-search-workflow.md)\r
- [FAQ: Common questions about advanced search](../faq/candidate-search-faq.md)\r
- [Introduction: What is full-text and semantic search?](../candidate-advanced-search/INTRODUCTION.md)\r
`,ht=`# FAQ: Candidate Advanced Search\r
\r
**Audience**: Recruiters, Recruiting Managers  \r
**App**: \`crm-backend\` (CRM MVC)\r
\r
---\r
\r
## General\r
\r
### What is the difference between Full-Text, Semantic, and Hybrid search?\r
\r
| Mode | Finds candidates by | Best for |\r
|------|---------------------|---------|\r
| **Full-Text** | Exact words, boolean logic, stemmed forms | Known keywords, job titles, technology names |\r
| **Semantic** | Conceptual meaning, regardless of exact wording | Describing a profile in plain English |\r
| **Hybrid** | Both keywords and meaning, combined | When you want precision and broad recall together |\r
\r
---\r
\r
### Which mode should I use?\r
\r
- Use **Full-Text** if you know the exact word that *must* be in the CV (e.g. \`Java\`, \`SAP\`, \`Scrum Master\`).\r
- Use **Semantic** if you want to describe the person: "I need someone who has managed cross-functional teams in a SaaS company."\r
- Use **Hybrid** when in doubt — it produces the most complete results.\r
\r
---\r
\r
### Can I combine Advanced Search with the standard filters (city, category, etc.)?\r
\r
Yes. Standard column filters (city, category, GDPR status, owner, etc.) and Advanced Search work together. The CRM applies both simultaneously — results must satisfy both the filter criteria and the search query.\r
\r
---\r
\r
## Full-Text Search\r
\r
### I typed a query and got an "invalid search query" error. What went wrong?\r
\r
Your query contains Full-Text boolean syntax that is malformed. Common causes:\r
\r
| Problem | Example | Fix |\r
|---------|---------|-----|\r
| Unclosed quote | \`"Java developer\` | Close the quote: \`"Java developer"\` |\r
| Operator without operand | \`AND Spring\` | Add the first term: \`Java AND Spring\` |\r
| Term is a stopword (e.g. \`the\`, \`a\`, \`is\`) | \`a developer\` | Remove the stopword or add more terms |\r
| Invalid NEAR syntax | \`NEAR(Java Spring)\` | Use: \`NEAR((Java, Spring), 5)\` |\r
\r
For plain-language queries without operators, no syntax errors are possible — the system uses free-text mode automatically.\r
\r
---\r
\r
### My query returned no results even though I know CVs with those words exist.\r
\r
Possible causes:\r
\r
1. **The word is a stopword**: Common words like *the*, *a*, *is*, *in* are excluded from the FTS index. Remove them or search for more specific terms.\r
2. **The full-text catalog is not covering that document**: Check with your administrator that the \`CandidateDocuments\` FTS catalog is active and the document was indexed after upload.\r
3. **The word only exists in a scanned image PDF**: FTS searches text content, not images. The CV text must have been extractable.\r
\r
---\r
\r
### What is the difference between plain text and boolean queries in Full-Text mode?\r
\r
If your query contains \`AND\`, \`OR\`, \`NOT\`, \`NEAR\`, \`FORMSOF\`, \`ISABOUT\`, double quotes, parentheses, or wildcards (\`*\`), the system uses **structured boolean matching** (CONTAINSTABLE), which requires all conditions to be satisfied exactly.\r
\r
If you type plain text without any of those symbols, the system uses **natural-language free-text matching** (FREETEXTTABLE), which handles plurals, tenses, and synonyms automatically.\r
\r
Example:\r
- \`senior developer\` → free-text mode → also finds "seniors developing", "development senior"\r
- \`"senior developer"\` → boolean mode → exact phrase only\r
\r
---\r
\r
## Semantic Search\r
\r
### Why does Semantic search return fewer candidates than Full-Text for the same query?\r
\r
Semantic search only returns candidates whose CVs have been processed by the AI embedding model. CVs uploaded before the embedding system was set up, or uploaded recently without a backfill run, do not have embeddings and are invisible in semantic mode.\r
\r
Ask your system administrator to run the [embedding backfill](../runbooks/candidate-search-embedding-backfill.md).\r
\r
---\r
\r
### What is a VectorDistance score and what does it mean?\r
\r
\`VectorDistance\` is a cosine distance between your query and the CV content. It ranges from \`0\` to \`2\`:\r
\r
| Score | Meaning |\r
|-------|---------|\r
| \`0.00\` | Perfectly identical meaning |\r
| \`0.10–0.25\` | Highly similar — strong match |\r
| \`0.26–0.40\` | Moderately similar — relevant match |\r
| \`> 0.40\` | Too dissimilar — excluded automatically |\r
\r
Results are sorted lowest-first. The closer to \`0\`, the better.\r
\r
---\r
\r
### How does the system understand my query semantically?\r
\r
Your query text is converted into a 768-dimensional vector by an AI model (\`nomic-embed-text\` running locally via Ollama). The CRM then computes the geometric distance between your query vector and the pre-computed vectors stored for every CV. Candidates whose CV vectors are closest in this high-dimensional space are returned as the best semantic matches.\r
\r
This is the same technique used by modern AI search engines — it captures meaning, not just words.\r
\r
---\r
\r
### Can I search in a language other than English?\r
\r
The \`nomic-embed-text\` model supports multilingual embeddings. You can write your semantic query in German, English, or other languages and it will compare against CV content in any language. Quality is best for English and German.\r
\r
For Full-Text search, the language depends on the SQL Server FTS language configured for the \`CandidateDocuments\` full-text catalog.\r
\r
---\r
\r
## Hybrid Search\r
\r
### How is the HybridScore calculated?\r
\r
$$\\text{HybridScore} = \\left(\\frac{\\text{FtsRank}}{1000} \\times 0.4\\right) + \\left(\\left(1 - \\frac{\\text{VectorDistance}}{2}\\right) \\times 0.6\\right)$$\r
\r
- **FtsRank** (0–1000) is the SQL Server full-text rank, normalised to 0–1 by dividing by 1000.\r
- **VectorDistance** (0–2) is the cosine distance, converted to a similarity (0–1) by computing \`1 - distance/2\`.\r
- Vector similarity is weighted at **60%**, FTS at **40%**.\r
- Score ranges from \`0\` (no match) to \`1\` (perfect match on both signals).\r
\r
---\r
\r
### Does a candidate need to match both FTS and semantic to appear in Hybrid results?\r
\r
No. Hybrid uses a **FULL OUTER JOIN** between the FTS result set and the semantic result set. A candidate who appears in either source will be included in the results. If they only match via FTS, their VectorDistance defaults to \`2.0\` (worst case) in the score calculation. If they only match semantically, their FtsRank defaults to \`0\`.\r
\r
---\r
\r
### I selected Hybrid but only entered a text query (no description). What happens?\r
\r
The system detects the missing vector embedding and gracefully falls back to **Full-Text mode**. You will see FTS results rather than hybrid results. To get true hybrid results, enter both an \`AdvancedQuery\` and ensure the mode is set to Hybrid — the UI generates the vector from your query text automatically.\r
\r
---\r
\r
## Scores and Ranking\r
\r
### Can I sort by score?\r
\r
Yes. Click the score column header (labelled \`FtsRank\`, \`VectorDistance\`, or \`HybridScore\` depending on the active mode) to sort ascending or descending. The default sort is always by the best score for the active mode.\r
\r
---\r
\r
### Why are my results not sorted by relevance?\r
\r
If you manually clicked another column header (e.g. name or city), the sort switched to that column. Click the score column header to restore relevance ranking, or re-run the search (which resets the sort to default).\r
`,ut=`# Candidate Advanced Search — Onboarding Guide for New Recruiters\r
\r
**Audience**: New Recruiters (Day 1 / Week 1)  \r
**Time**: ~20 minutes to read and try\r
\r
---\r
\r
## Welcome\r
\r
The CRM has a powerful candidate search engine that goes well beyond filtering by name or city. This guide will walk you through everything you need to know to find the right candidates quickly — even when you do not know their names.\r
\r
By the end of this guide you will:\r
\r
- Understand the three search modes (Full-Text, Semantic, Hybrid)\r
- Know which mode to choose for different situations\r
- Be able to run your first searches with confidence\r
- Know what to do when results are not what you expected\r
\r
---\r
\r
## Part 1 — The Big Picture: How Search Works in the CRM\r
\r
Every candidate in the CRM has a profile and one or more uploaded documents (typically their CV). When a recruiter runs an Advanced Search, the CRM does not search profile fields like name or title — it searches the **full text content of the CV documents themselves**.\r
\r
This means:\r
\r
- A candidate with \`Python\` mentioned in their CV but not in a profile field *will still appear* in a Python search.\r
- A candidate with an excellent background but no CV uploaded *will not appear* in advanced search results.\r
\r
There are three ways the CRM can search CV content:\r
\r
---\r
\r
### Full-Text Search — "Does the CV contain this word?"\r
\r
Think of this as a very smart \`Ctrl+F\` across thousands of CVs simultaneously. It finds candidates whose CVs contain the words you specify.\r
\r
**It understands:**\r
- Plurals and tenses (\`manage\` → also finds \`manages\`, \`managed\`, \`managing\`)\r
- Synonyms (in natural-language mode)\r
- Boolean logic: \`Java AND NOT junior\`, \`NEAR((cloud, AWS), 5)\`\r
\r
**It does NOT understand:**\r
- Meaning. Searching \`"software engineer"\` will not find a CV that only says \`"developer"\`.\r
\r
**When to use it**: When you know a specific word that *must* be in the CV. Job titles, technology names, certifications, company names.\r
\r
---\r
\r
### Semantic Search — "Does the CV *mean* the same as my description?"\r
\r
This is powered by AI. You describe the type of candidate you are looking for in plain English, and the system finds CVs that are *conceptually similar* — even if they use completely different words.\r
\r
**Under the hood**: Every CV in the database has been converted to a mathematical "fingerprint" of its meaning (called a vector embedding). When you run a semantic search, your query is converted to the same kind of fingerprint, and the CRM finds CVs with the closest matching fingerprints.\r
\r
**Example**: You type \`"experienced cloud architect with team leadership background"\`. The system can find a CV that says \`"led DevOps transformation, AWS infrastructure, mentored 5 engineers"\` — even though none of your exact words appear in that CV.\r
\r
**When to use it**: When you want to describe a profile rather than search for specific words. Great for senior or specialist roles.\r
\r
**Important**: Semantic search only works for CVs that have been processed by the AI model. If a CV was just uploaded, it may take some time before it is searchable semantically. Ask your administrator if you notice this.\r
\r
---\r
\r
### Hybrid Search — "Give me the best of both"\r
\r
Hybrid search runs Full-Text and Semantic simultaneously and combines their scores. The result is a ranked list where candidates who match both your keywords *and* your conceptual description rank highest.\r
\r
**When to use it**: Almost always. If you are unsure which mode to pick, choose Hybrid — it casts the widest net while still ranking the best matches at the top.\r
\r
---\r
\r
## Part 2 — Your First Searches\r
\r
### Exercise 1: Full-Text Search\r
\r
Goal: Find all candidates who have \`Scrum\` in their CV.\r
\r
1. Go to **Candidates → Worklist**.\r
2. Click **Advanced Search**.\r
3. In the **Advanced Query** field, type: \`Scrum\`\r
4. Set **Mode** to **Full-Text**.\r
5. Click **Search**.\r
\r
You should see a list of candidates ranked by \`FtsRank\`. The higher the rank, the more prominently Scrum appears in their CV.\r
\r
**Try a boolean query**: Type \`Scrum AND (Java OR Python)\` — this finds candidates who mention Scrum *and* either Java or Python in their CV.\r
\r
---\r
\r
### Exercise 2: Semantic Search\r
\r
Goal: Find candidates who are conceptually a good fit for a backend engineering role.\r
\r
1. In the **Advanced Query** field, type:  \r
   \`experienced backend developer with REST API and database experience\`\r
2. Set **Mode** to **Semantic**.\r
3. Click **Search**.\r
\r
You should see a list sorted by \`VectorDistance\`. Scores closer to \`0\` are better matches. Note that candidates who never used the words "backend" or "REST API" in their CV can still appear if their overall CV profile matches your description.\r
\r
---\r
\r
### Exercise 3: Hybrid Search\r
\r
Goal: Find candidates specifically mentioning \`Java\` who also broadly fit a senior software engineer profile.\r
\r
1. In the **Advanced Query** field, type:  \r
   \`senior Java software engineer with cloud and microservices experience\`\r
2. Set **Mode** to **Hybrid**.\r
3. Click **Search**.\r
\r
Results are sorted by \`HybridScore\`. Candidates with both strong keyword matches and semantic similarity rank highest.\r
\r
---\r
\r
## Part 3 — Reading the Results\r
\r
| Column | Mode | What it means |\r
|--------|------|--------------|\r
| \`FtsRank\` | Full-Text | 0–1000. Higher = better keyword match. |\r
| \`VectorDistance\` | Semantic | 0–2. **Lower = better** semantic match. Scores > 0.40 are excluded. |\r
| \`HybridScore\` | Hybrid | 0–1. Higher = better combined match. |\r
\r
**Default sort**: The CRM automatically sorts by the best score for the active mode. You can click any column header to change the sort.\r
\r
---\r
\r
## Part 4 — When Things Don't Work As Expected\r
\r
### "I got an 'invalid search query' error"\r
\r
You have a syntax error in a boolean Full-Text query. The most common fix is to remove special characters, close all quotes and parentheses, or simplify to plain text. See [FAQ](../faq/candidate-search-faq.md) for specific error patterns.\r
\r
### "Semantic search returns very few results"\r
\r
Some CVs may not yet have been processed by the AI model. Use Full-Text or Hybrid mode as a workaround, and ask your administrator to run the embedding backfill.\r
\r
### "I can't find a candidate I know exists"\r
\r
- Check if the candidate has a CV uploaded (profile documents section).\r
- Try a simpler, broader query.\r
- Try a different mode — what Full-Text misses, Semantic may find, and vice versa.\r
- The candidate may be filtered out by a standard filter (GDPR status, category, owner). Check those filters.\r
\r
---\r
\r
## Part 5 — Quick Reference Card\r
\r
| I want to… | Use this mode | Example query |\r
|-----------|--------------|---------------|\r
| Find everyone who mentions "SAP" | Full-Text | \`SAP\` |\r
| Find Java + Spring developers (not junior) | Full-Text | \`Java AND Spring AND NOT junior\` |\r
| Find an exact phrase | Full-Text | \`"project manager"\` |\r
| Describe a profile in plain English | Semantic | \`experienced HR business partner with talent acquisition background\` |\r
| Broad search combining keyword + description | Hybrid | \`senior C# developer with cloud and leadership experience\` |\r
| Not sure — want best results | **Hybrid** | any query |\r
\r
---\r
\r
## Next Steps\r
\r
- [How-to Guide: Step-by-step instructions](../how-to/how-to-use-candidate-advanced-search.md)\r
- [Workflow: End-to-end recruiting flow with search](../workflows/candidate-search-workflow.md)\r
- [FAQ: Common questions](../faq/candidate-search-faq.md)\r
- [Introduction: Technical explanation of the search modes](../candidate-advanced-search/INTRODUCTION.md)\r
`,T=[{id:"introduction",label:"Introduction",title:"Introduction",markdown:it},{id:"runbook",label:"Runbook",title:"Runbook",markdown:ot},{id:"workflow",label:"Workflow",title:"Workflow",markdown:lt},{id:"feature-doc",label:"Feature Doc",title:"Feature Doc",markdown:ct},{id:"how-to",label:"How-To",title:"How-To",markdown:dt},{id:"faq",label:"FAQ",title:"FAQ",markdown:ht},{id:"onboarding",label:"Onboarding",title:"Onboarding",markdown:ut}],pt=document.querySelector("#app");pt.innerHTML=`
  <div class="page-bg"></div>

  <section class="hero" aria-label="Product hero">
    <div class="hero-glow hero-glow--1"></div>
    <div class="hero-glow hero-glow--2"></div>
    <div class="hero-glow hero-glow--3"></div>

    <div class="hero-inner">
      <div class="hero-badge">
        <span class="hero-badge__dot"></span>
        AI-Powered Search
      </div>

      <h1 class="hero-headline">
        Find the right talent<br>
        <span class="hero-headline__gradient">at the speed of thought</span>
      </h1>

      <p class="hero-sub">
        Combine full-text precision, semantic understanding, and hybrid ranking
        to surface the exact candidates your team needs — instantly.
      </p>

      <div class="hero-search-demo" aria-hidden="true">
        <span class="hero-search-demo__icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </span>
        <span class="hero-search-demo__text" id="hero-typing"></span>
        <span class="hero-search-demo__cursor"></span>
        <span class="hero-search-demo__tag">Semantic</span>
      </div>

      <div class="hero-ctas">
        <a href="#introduction" class="hero-cta hero-cta--primary">Get Started</a>
        <a href="#feature-doc" class="hero-cta hero-cta--ghost">Explore Features</a>
      </div>

      <div class="hero-stats">
        <div class="hero-stat">
          <span class="hero-stat__value">3×</span>
          <span class="hero-stat__label">Faster shortlisting</span>
        </div>
        <div class="hero-stat-divider"></div>
        <div class="hero-stat">
          <span class="hero-stat__value">97%</span>
          <span class="hero-stat__label">Semantic recall</span>
        </div>
        <div class="hero-stat-divider"></div>
        <div class="hero-stat">
          <span class="hero-stat__value">3</span>
          <span class="hero-stat__label">Search modes</span>
        </div>
      </div>
    </div>

    <div class="hero-chips" aria-hidden="true">
      <span class="hero-chip">Full-Text</span>
      <span class="hero-chip hero-chip--active">Semantic</span>
      <span class="hero-chip">Hybrid</span>
      <span class="hero-chip">pgvector</span>
      <span class="hero-chip">Embeddings</span>
      <span class="hero-chip">BM25</span>
    </div>
  </section>

  <header class="header">
    <h2 class="header-docs-title">Documentation</h2>
    <p>Browse the full reference for every search mode and workflow.</p>
  </header>
  <nav class="navbar" aria-label="Documentation sections"></nav>
  <main class="content" id="content" aria-live="polite"></main>
`;const le=document.querySelector(".navbar"),mt=document.querySelector("#content");function gt(n){return n.replace(/[^a-z0-9-]/gi,"").toLowerCase()}function ft(){const n=window.location.hash.replace("#","").trim();return n&&T.some(t=>t.id===n)?n:T[0].id}function bt(n){le.innerHTML="",T.forEach(e=>{const t=document.createElement("button");t.type="button",t.className=`nav-item${e.id===n?" active":""}`,t.textContent=e.label,t.setAttribute("aria-current",e.id===n?"page":"false"),t.dataset.section=e.id,t.addEventListener("click",()=>{window.location.hash=gt(e.id)}),le.appendChild(t)})}function yt(n){const e=T.find(r=>r.id===n)??T[0],t=m.parse(e.markdown,{breaks:!0});mt.innerHTML=`
    <article class="doc-card">
      <h2>${e.title}</h2>
      <div class="doc-body">${t}</div>
    </article>
  `}function we(){const n=ft();bt(n),yt(n)}window.addEventListener("hashchange",we);we();(function(){const e=document.getElementById("hero-typing");if(!e)return;const t=["senior React engineer, remote, 5+ yrs","ML engineer with PyTorch experience","product designer, fintech background","backend engineer, Rust or Go","data scientist, NLP specialist"];let r=0,a=0,s=!1,c=0;function i(){const d=t[r];if(c>0){c--,setTimeout(i,80);return}s?(a--,e.textContent=d.slice(0,a),a===0&&(s=!1,r=(r+1)%t.length,c=6),setTimeout(i,30)):(a++,e.textContent=d.slice(0,a),a===d.length&&(s=!0,c=22),setTimeout(i,55))}i()})();

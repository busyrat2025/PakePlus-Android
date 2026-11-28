/*!
 * vConsole v3.15.1 (https://github.com/Tencent/vConsole)
 *
 * Tencent is pleased to support the open source community by making vConsole available.
 * Copyright (C) 2017 THL A29 Limited, a Tencent company. All rights reserved.
 * Licensed under the MIT License (the "License"); you may not use this file except in compliance with the License. You may obtain a copy of the License at
 * http://opensource.org/licenses/MIT
 * Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.
 */
!function(t,n){"object"==typeof exports&&"object"==typeof module?module.exports=n():"function"==typeof define&&define.amd?define("VConsole",[],n):"object"==typeof exports?exports.VConsole=n():t.VConsole=n()}(this||self,(function(){return function(){var __webpack_modules__={4264:function(t,n,e){t.exports=e(7588)},5036:function(t,n,e){e(1719),e(5677),e(6394),e(5334),e(6969),e(2021),e(8328),e(2129);var o=e(1287);t.exports=o.Promise},2582:function(t,n,e){e(1646),e(6394),e(2004),e(462),e(8407),e(2429),e(1172),e(8288),e(1274),e(8201),e(6626),e(3211),e(9952),e(15),e(9831),e(7521),e(2972),e(6956),e(5222),e(2257);var o=e(1287);t.exports=o.Symbol},8257:function(t,n,e){var o=e(7583),r=e(9212),i=e(5637),a=o.TypeError;t.exports=function(t){if(r(t))return t;throw a(i(t)+" is not a function")}},1186:function(t,n,e){var o=e(7583),r=e(2097),i=e(5637),a=o.TypeError;t.exports=function(t){if(r(t))return t;throw a(i(t)+" is not a constructor")}},9882:function(t,n,e){var o=e(7583),r=e(9212),i=o.String,a=o.TypeError;t.exports=function(t){if("object"==typeof t||r(t))return t;throw a("Can't set "+i(t)+" as a prototype")}},6288:function(t,n,e){var o=e(3649),r=e(3590),i=e(4615),a=o("unscopables"),c=Array.prototype;null==c[a]&&i.f(c,a,{configurable:!0,value:r(null)}),t.exports=function(t){c[a][t]=!0}},4761:function(t,n,e){var o=e(7583),r=e(2447),i=o.TypeError;t.exports=function(t,n){if(r(n,t))return t;throw i("Incorrect invocation")}},2569:function(t,n,e){var o=e(7583),r=e(794),i=o.String,a=o.TypeError;t.exports=function(t){if(r(t))return t;throw a(i(t)+" is not an object")}},5766:function(t,n,e){var o=e(2977),r=e(6782),i=e(1825),a=function(t){return function(n,e,a){var c,u=o(n),s=i(u),l=r(a,s);if(t&&e!=e){for(;s>l;)if((c=u[l++])!=c)return!0}else for(;s>l;l++)if((t||l in u)&&u[l]===e)return t||l||0;return!t&&-1}};t.exports={includes:a(!0),indexOf:a(!1)}},4805:function(t,n,e){var o=e(2938),r=e(7386),i=e(5044),a=e(1324),c=e(1825),u=e(4822),s=r([].push),l=function(t){var n=1==t,e=2==t,r=3==t,l=4==t,f=6==t,d=7==t,v=5==t||f;return function(p,h,g,m){for(var _,b,y=a(p),w=i(y),E=o(h,g),L=c(w),T=0,x=m||u,C=n?x(p,L):e||d?x(p,0):void 0;L>T;T++)if((v||T in w)&&(b=E(_=w[T],T,y),t))if(n)C[T]=b;else if(b)switch(t){case 3:return!0;case 5:return _;case 6:return T;case 2:s(C,_)}else switch(t){case 4:return!1;case 7:s(C,_)}return f?-1:r||l?l:C}};t.exports={forEach:l(0),map:l(1),filter:l(2),some:l(3),every:l(4),find:l(5),findIndex:l(6),filterReject:l(7)}},9269:function(t,n,e){var o=e(6544),r=e(3649),i=e(4061),a=r("species");t.exports=function(t){return i>=51||!o((function(){var n=[];return(n.constructor={})[a]=function(){return{foo:1}},1!==n[t](Boolean).foo}))}},4546:function(t,n,e){var o=e(7583),r=e(6782),i=e(1825),a=e(5999),c=o.Array,u=Math.max;t.exports=function(t,n,e){for(var o=i(t),s=r(n,o),l=r(void 0===e?o:e,o),f=c(u(l-s,0)),d=0;s<l;s++,d++)a(f,d,t[s]);return f.length=d,f}},6917:function(t,n,e){var o=e(7386);t.exports=o([].slice)},5289:function(t,n,e){var o=e(7583),r=e(4521),i=e(2097),a=e(794),c=e(3649)("species"),u=o.Array;t.exports=function(t){var n;return r(t)&&(n=t.constructor,(i(n)&&(n===u||r(n.prototype))||a(n)&&null===(n=n[c]))&&(n=void 0)),void 0===n?u:n}},4822:function(t,n,e){var o=e(5289);t.exports=function(t,n){return new(o(t))(0===n?0:n)}},3616:function(t,n,e){var o=e(3649)("iterator"),r=!1;try{var i=0,a={next:function(){return{done:!!i++}},return:function(){r=!0}};a[o]=function(){return this},Array.from(a,(function(){throw 2}))}catch(t){}t.exports=function(t,n){if(!n&&!r)return!1;var e=!1;try{var i={};i[o]=function(){return{next:function(){return{done:e=!0}}}},t(i)}catch(t){}return e}},9624:function(t,n,e){var o=e(7386),r=o({}.toString),i=o("".slice);t.exports=function(t){return i(r(t),8,-1)}},3058:function(t,n,e){var o=e(7583),r=e(8191),i=e(9212),a=e(9624),c=e(3649)("toStringTag"),u=o.Object,s="Arguments"==a(function(){return arguments}());t.exports=r?a:function(t){var n,e,o;return void 0===t?"Undefined":null===t?"Null":"string"==typeof(e=function(t,n){try{return t[n]}catch(t){}}(n=u(t),c))?e:s?a(n):"Object"==(o=a(n))&&i(n.callee)?"Arguments":o}},1509:function(t,n,e){var o=e(7386)("".replace),r=String(Error("zxcasd").stack),i=/\n\s*at [^:]*:[^\n]*/,a=i.test(r);t.exports=function(t,n){if(a&&"string"==typeof t)for(;n--;)t=o(t,i,"");return t}},3478:function(t,n,e){var o=e(2870),r=e(929),i=e(6683),a=e(4615);t.exports=function(t,n,e){for(var c=r(n),u=a.f,s=i.f,l=0;l<c.length;l++){var f=c[l];o(t,f)||e&&o(e,f)||u(t,f,s(n,f))}}},926:function(t,n,e){var o=e(6544);t.exports=!o((function(){function t(){}return t.prototype.constructor=null,Object.getPrototypeOf(new t)!==t.prototype}))},4683:function(t,n,e){"use strict";var o=e(2365).IteratorPrototype,r=e(3590),i=e(4677),a=e(8821),c=e(339),u=function(){return this};t.exports=function(t,n,e,s){var l=n+" Iterator";return t.prototype=r(o,{next:i(+!s,e)}),a(t,l,!1,!0),c[l]=u,t}},57:function(t,n,e){var o=e(8494),r=e(4615),i=e(4677);t.exports=o?function(t,n,e){return r.f(t,n,i(1,e))}:function(t,n,e){return t[n]=e,t}},4677:function(t){t.exports=function(t,n){return{enumerable:!(1&t),configurable:!(2&t),writable:!(4&t),value:n}}},5999:function(t,n,e){"use strict";var o=e(8734),r=e(4615),i=e(4677);t.exports=function(t,n,e){var a=o(n);a in t?r.f(t,a,i(0,e)):t[a]=e}},9012:function(t,n,e){"use strict";var o=e(7263),r=e(8262),i=e(6268),a=e(4340),c=e(9212),u=e(4683),s=e(729),l=e(7496),f=e(8821),d=e(57),v=e(1270),p=e(3649),h=e(339),g=e(2365),m=a.PROPER,_=a.CONFIGURABLE,b=g.IteratorPrototype,y=g.BUGGY_SAFARI_ITERATORS,w=p("iterator"),E="keys",L="values",T="entries",x=function(){return this};t.exports=function(t,n,e,a,p,g,C){u(e,n,a);var O,I,D,$=function(t){if(t===p&&S)return S;if(!y&&t in P)return P[t];switch(t){case E:case L:case T:return function(){return new e(this,t)}}return function(){return new e(this)}},R=n+" Iterator",k=!1,P=t.prototype,M=P[w]||P["@@iterator"]||p&&P[p],S=!y&&M||$(p),j="Array"==n&&P.entries||M;if(j&&(O=s(j.call(new t)))!==Object.prototype&&O.next&&(i||s(O)===b||(l?l(O,b):c(O[w])||v(O,w,x)),f(O,R,!0,!0),i&&(h[R]=x)),m&&p==L&&M&&M.name!==L&&(!i&&_?d(P,"name",L):(k=!0,S=function(){return r(M,this)})),p)if(I={values:$(L),keys:g?S:$(E),entries:$(T)},C)for(D in I)(y||k||!(D in P))&&v(P,D,I[D]);else o({target:n,proto:!0,forced:y||k},I);return i&&!C||P[w]===S||v(P,w,S,{name:p}),h[n]=S,I}},2219:function(t,n,e){var o=e(1287),r=e(2870),i=e(491),a=e(4615).f;t.exports=function(t){var n=o.Symbol||(o.Symbol={});r(n,t)||a(n,t,{value:i.f(t)})}},8494:function(t,n,e){var o=e(6544);t.exports=!o((function(){return 7!=Object.defineProperty({},1,{get:function(){return 7}})[1]}))},6668:function(t,n,e){var o=e(7583),r=e(794),i=o.document,a=r(i)&&r(i.createElement);t.exports=function(t){return a?i.createElement(t):{}}},6778:function(t){t.exports={CSSRuleList:0,CSSStyleDeclaration:0,CSSValueList:0,ClientRectList:0,DOMRectList:0,DOMStringList:0,DOMTokenList:1,DataTransferItemList:0,FileList:0,HTMLAllCollection:0,HTMLCollection:0,HTMLFormElement:0,HTMLSelectElement:0,MediaList:0,MimeTypeArray:0,NamedNodeMap:0,NodeList:1,PaintRequestList:0,Plugin:0,PluginArray:0,SVGLengthList:0,SVGNumberList:0,SVGPathSegList:0,SVGPointList:0,SVGStringList:0,SVGTransformList:0,SourceBufferList:0,StyleSheetList:0,TextTrackCueList:0,TextTrackList:0,TouchList:0}},9307:function(t,n,e){var o=e(6668)("span").classList,r=o&&o.constructor&&o.constructor.prototype;t.exports=r===Object.prototype?void 0:r},2274:function(t){t.exports="object"==typeof window},3256:function(t,n,e){var o=e(6918),r=e(7583);t.exports=/ipad|iphone|ipod/i.test(o)&&void 0!==r.Pebble},7020:function(t,n,e){var o=e(6918);t.exports=/(?:ipad|iphone|ipod).*applewebkit/i.test(o)},5354:function(t,n,e){var o=e(9624),r=e(7583);t.exports="process"==o(r.process)},6846:function(t,n,e){var o=e(6918);t.exports=/web0s(?!.*chrome)/i.test(o)},6918:function(t,n,e){var o=e(5897);t.exports=o("navigator","userAgent")||""},4061:function(t,n,e){var o,r,i=e(7583),a=e(6918),c=i.process,u=i.Deno,s=c&&c.versions||u&&u.version,l=s&&s.v8;l&&(r=(o=l.split("."))[0]>0&&o[0]<4?1:+(o[0]+o[1])),!r&&a&&(!(o=a.match(/Edge\/(\d+)/))||o[1]>=74)&&(o=a.match(/Chrome\/(\d+)/))&&(r=+o[1]),t.exports=r},5690:function(t){t.exports=["constructor","hasOwnProperty","isPrototypeOf","propertyIsEnumerable","toLocaleString","toString","valueOf"]},1178:function(t,n,e){var o=e(6544),r=e(4677);t.exports=!o((function(){var t=Error("a");return!("stack"in t)||(Object.defineProperty(t,"stack",r(1,7)),7!==t.stack)}))},7263:function(t,n,e){var o=e(7583),r=e(6683).f,i=e(57),a=e(1270),c=e(460),u=e(3478),s=e(4451);t.exports=function(t,n){var e,l,f,d,v,p=t.target,h=t.global,g=t.stat;if(e=h?o:g?o[p]||c(p,{}):(o[p]||{}).prototype)for(l in n){if(d=n[l],f=t.noTargetGet?(v=r(e,l))&&v.value:e[l],!s(h?l:p+(g?".":"#")+l,t.forced)&&void 0!==f){if(typeof d==typeof f)continue;u(d,f)}(t.sham||f&&f.sham)&&i(d,"sham",!0),a(e,l,d,t)}}},6544:function(t){t.exports=function(t){try{return!!t()}catch(t){return!0}}},1611:function(t,n,e){var o=e(8987),r=Function.prototype,i=r.apply,a=r.call;t.exports="object"==typeof Reflect&&Reflect.apply||(o?a.bind(i):function(){return a.apply(i,arguments)})},2938:function(t,n,e){var o=e(7386),r=e(8257),i=e(8987),a=o(o.bind);t.exports=function(t,n){return r(t),void 0===n?t:i?a(t,n):function(){return t.apply(n,arguments)}}},8987:function(t,n,e){var o=e(6544);t.exports=!o((function(){var t=function(){}.bind();return"function"!=typeof t||t.hasOwnProperty("prototype")}))},8262:function(t,n,e){var o=e(8987),r=Function.prototype.call;t.exports=o?r.bind(r):function(){return r.apply(r,arguments)}},4340:function(t,n,e){var o=e(8494),r=e(2870),i=Function.prototype,a=o&&Object.getOwnPropertyDescriptor,c=r(i,"name"),u=c&&"something"===function(){}.name,s=c&&(!o||o&&a(i,"name").configurable);t.exports={EXISTS:c,PROPER:u,CONFIGURABLE:s}},7386:function(t,n,e){var o=e(8987),r=Function.prototype,i=r.bind,a=r.call,c=o&&i.bind(a,a);t.exports=o?function(t){return t&&c(t)}:function(t){return t&&function(){return a.apply(t,arguments)}}},5897:function(t,n,e){var o=e(7583),r=e(9212),i=function(t){return r(t)?t:void 0};t.exports=function(t,n){return arguments.length<2?i(o[t]):o[t]&&o[t][n]}},8272:function(t,n,e){var o=e(3058),r=e(911),i=e(339),a=e(3649)("iterator");t.exports=function(t){if(null!=t)return r(t,a)||r(t,"@@iterator")||i[o(t)]}},6307:function(t,n,e){var o=e(7583),r=e(8262),i=e(8257),a=e(2569),c=e(5637),u=e(8272),s=o.TypeError;t.exports=function(t,n){var e=arguments.length<2?u(t):n;if(i(e))return a(r(e,t));throw s(c(t)+" is not iterable")}},911:function(t,n,e){var o=e(8257);t.exports=function(t,n){var e=t[n];return null==e?void 0:o(e)}},7583:function(t,n,e){var o=function(t){return t&&t.Math==Math&&t};t.exports=o("object"==typeof globalThis&&globalThis)||o("object"==typeof window&&window)||o("object"==typeof self&&self)||o("object"==typeof e.g&&e.g)||function(){return this}()||Function("return this")()},2870:function(t,n,e){var o=e(7386),r=e(1324),i=o({}.hasOwnProperty);t.exports=Object.hasOwn||function(t,n){return i(r(t),n)}},4639:function(t){t.exports={}},2716:function(t,n,e){var o=e(7583);t.exports=function(t,n){var e=o.console;e&&e.error&&(1==arguments.length?e.error(t):e.error(t,n))}},482:function(t,n,e){var o=e(5897);t.exports=o("document","documentElement")},275:function(t,n,e){var o=e(8494),r=e(6544),i=e(6668);t.exports=!o&&!r((function(){return 7!=Object.defineProperty(i("div"),"a",{get:function(){return 7}}).a}))},5044:function(t,n,e){var o=e(7583),r=e(7386),i=e(6544),a=e(9624),c=o.Object,u=r("".split);t.exports=i((function(){return!c("z").propertyIsEnumerable(0)}))?function(t){return"String"==a(t)?u(t,""):c(t)}:c},9734:function(t,n,e){var o=e(7386),r=e(9212),i=e(1314),a=o(Function.toString);r(i.inspectSource)||(i.inspectSource=function(t){return a(t)}),t.exports=i.inspectSource},4402:function(t,n,e){var o=e(794),r=e(57);t.exports=function(t,n){o(n)&&"cause"in n&&r(t,"cause",n.cause)}},2743:function(t,n,e){var o,r,i,a=e(9491),c=e(7583),u=e(7386),s=e(794),l=e(57),f=e(2870),d=e(1314),v=e(9137),p=e(4639),h="Object already initialized",g=c.TypeError,m=c.WeakMap;if(a||d.state){var _=d.state||(d.state=new m),b=u(_.get),y=u(_.has),w=u(_.set);o=function(t,n){if(y(_,t))throw new g(h);return n.facade=t,w(_,t,n),n},r=function(t){return b(_,t)||{}},i=function(t){return y(_,t)}}else{var E=v("state");p[E]=!0,o=function(t,n){if(f(t,E))throw new g(h);return n.facade=t,l(t,E,n),n},r=function(t){return f(t,E)?t[E]:{}},i=function(t){return f(t,E)}}t.exports={set:o,get:r,has:i,enforce:function(t){return i(t)?r(t):o(t,{})},getterFor:function(t){return function(n){var e;if(!s(n)||(e=r(n)).type!==t)throw g("Incompatible receiver, "+t+" required");return e}}}},114:function(t,n,e){var o=e(3649),r=e(339),i=o("iterator"),a=Array.prototype;t.exports=function(t){return void 0!==t&&(r.Array===t||a[i]===t)}},4521:function(t,n,e){var o=e(9624);t.exports=Array.isArray||function(t){return"Array"==o(t)}},9212:function(t){t.exports=function(t){return"function"==typeof t}},2097:function(t,n,e){var o=e(7386),r=e(6544),i=e(9212),a=e(3058),c=e(5897),u=e(9734),s=function(){},l=[],f=c("Reflect","construct"),d=/^\s*(?:class|function)\b/,v=o(d.exec),p=!d.exec(s),h=function(t){if(!i(t))return!1;try{return f(s,l,t),!0}catch(t){return!1}},g=function(t){if(!i(t))return!1;switch(a(t)){case"AsyncFunction":case"GeneratorFunction":case"AsyncGeneratorFunction":return!1}try{return p||!!v(d,u(t))}catch(t){return!0}};g.sham=!0,t.exports=!f||r((function(){var t;return h(h.call)||!h(Object)||!h((function(){t=!0}))||t}))?g:h},4451:function(t,n,e){var o=e(6544),r=e(9212),i=/#|\.prototype\./,a=function(t,n){var e=u[c(t)];return e==l||e!=s&&(r(n)?o(n):!!n)},c=a.normalize=function(t){return String(t).replace(i,".").toLowerCase()},u=a.data={},s=a.NATIVE="N",l=a.POLYFILL="P";t.exports=a},794:function(t,n,e){var o=e(9212);t.exports=function(t){return"object"==typeof t?null!==t:o(t)}},6268:function(t){t.exports=!1},5871:function(t,n,e){var o=e(7583),r=e(5897),i=e(9212),a=e(2447),c=e(7786),u=o.Object;t.exports=c?function(t){return"symbol"==typeof t}:function(t){var n=r("Symbol");return i(n)&&a(n.prototype,u(t))}},4026:function(t,n,e){var o=e(7583),r=e(2938),i=e(8262),a=e(2569),c=e(5637),u=e(114),s=e(1825),l=e(2447),f=e(6307),d=e(8272),v=e(7093),p=o.TypeError,h=function(t,n){this.stopped=t,this.result=n},g=h.prototype;t.exports=function(t,n,e){var o,m,_,b,y,w,E,L=e&&e.that,T=!(!e||!e.AS_ENTRIES),x=!(!e||!e.IS_ITERATOR),C=!(!e||!e.INTERRUPTED),O=r(n,L),I=function(t){return o&&v(o,"normal",t),new h(!0,t)},D=function(t){return T?(a(t),C?O(t[0],t[1],I):O(t[0],t[1])):C?O(t,I):O(t)};if(x)o=t;else{if(!(m=d(t)))throw p(c(t)+" is not iterable");if(u(m)){for(_=0,b=s(t);b>_;_++)if((y=D(t[_]))&&l(g,y))return y;return new h(!1)}o=f(t,m)}for(w=o.next;!(E=i(w,o)).done;){try{y=D(E.value)}catch(t){v(o,"throw",t)}if("object"==typeof y&&y&&l(g,y))return y}return new h(!1)}},7093:function(t,n,e){var o=e(8262),r=e(2569),i=e(911);t.exports=function(t,n,e){var a,c;r(t);try{if(!(a=i(t,"return"))){if("throw"===n)throw e;return e}a=o(a,t)}catch(t){c=!0,a=t}if("throw"===n)throw e;if(c)throw a;return r(a),e}},2365:function(t,n,e){"use strict";var o,r,i,a=e(6544),c=e(9212),u=e(3590),s=e(729),l=e(1270),f=e(3649),d=e(6268),v=f("iterator"),p=!1;[].keys&&("next"in(i=[].keys())?(r=s(s(i)))!==Object.prototype&&(o=r):p=!0),null==o||a((function(){var t={};return o[v].call(t)!==t}))?o={}:d&&(o=u(o)),c(o[v])||l(o,v,(function(){return this})),t.exports={IteratorPrototype:o,BUGGY_SAFARI_ITERATORS:p}},339:function(t){t.exports={}},1825:function(t,n,e){var o=e(97);t.exports=function(t){return o(t.length)}},2095:function(t,n,e){var o,r,i,a,c,u,s,l,f=e(7583),d=e(2938),v=e(6683).f,p=e(8117).set,h=e(7020),g=e(3256),m=e(6846),_=e(5354),b=f.MutationObserver||f.WebKitMutationObserver,y=f.document,w=f.process,E=f.Promise,L=v(f,"queueMicrotask"),T=L&&L.value;T||(o=function(){var t,n;for(_&&(t=w.domain)&&t.exit();r;){n=r.fn,r=r.next;try{n()}catch(t){throw r?a():i=void 0,t}}i=void 0,t&&t.enter()},h||_||m||!b||!y?!g&&E&&E.resolve?((s=E.resolve(void 0)).constructor=E,l=d(s.then,s),a=function(){l(o)}):_?a=function(){w.nextTick(o)}:(p=d(p,f),a=function(){p(o)}):(c=!0,u=y.createTextNode(""),new b(o).observe(u,{characterData:!0}),a=function(){u.data=c=!c})),t.exports=T||function(t){var n={fn:t,next:void 0};i&&(i.next=n),r||(r=n,a()),i=n}},783:function(t,n,e){var o=e(7583);t.exports=o.Promise},8640:function(t,n,e){var o=e(4061),r=e(6544);t.exports=!!Object.getOwnPropertySymbols&&!r((function(){var t=Symbol();return!String(t)||!(Object(t)instanceof Symbol)||!Symbol.sham&&o&&o<41}))},9491:function(t,n,e){var o=e(7583),r=e(9212),i=e(9734),a=o.WeakMap;t.exports=r(a)&&/native code/.test(i(a))},5084:function(t,n,e){"use strict";var o=e(8257),r=function(t){var n,e;this.promise=new t((function(t,o){if(void 0!==n||void 0!==e)throw TypeError("Bad Promise constructor");n=t,e=o})),this.resolve=o(n),this.reject=o(e)};t.exports.f=function(t){return new r(t)}},2764:function(t,n,e){var o=e(8320);t.exports=function(t,n){return void 0===t?arguments.length<2?"":n:o(t)}},3590:function(t,n,e){var o,r=e(2569),i=e(8728),a=e(5690),c=e(4639),u=e(482),s=e(6668),l=e(9137),f=l("IE_PROTO"),d=function(){},v=function(t){return"<script>"+t+"</"+"script>"},p=function(t){t.write(v("")),t.close();var n=t.parentWindow.Object;return t=null,n},h=function(){try{o=new ActiveXObject("htmlfile")}catch(t){}var t,n;h="undefined"!=typeof document?document.domain&&o?p(o):((n=s("iframe")).style.display="none",u.appendChild(n),n.src=String("javascript:"),(t=n.contentWindow.document).open(),t.write(v("document.F=Object")),t.close(),t.F):p(o);for(var e=a.length;e--;)delete h.prototype[a[e]];return h()};c[f]=!0,t.exports=Object.create||function(t,n){var e;return null!==t?(d.prototype=r(t),e=new d,d.prototype=null,e[f]=t):e=h(),void 0===n?e:i.f(e,n)}},8728:function(t,n,e){var o=e(8494),r=e(7670),i=e(4615),a=e(2569),c=e(2977),u=e(5432);n.f=o&&!r?Object.defineProperties:function(t,n){a(t);for(var e,o=c(n),r=u(n),s=r.length,l=0;s>l;)i.f(t,e=r[l++],o[e]);return t}},4615:function(t,n,e){var o=e(7583),r=e(8494),i=e(275),a=e(7670),c=e(2569),u=e(8734),s=o.TypeError,l=Object.defineProperty,f=Object.getOwnPropertyDescriptor,d="enumerable",v="configurable",p="writable";n.f=r?a?function(t,n,e){if(c(t),n=u(n),c(e),"function"==typeof t&&"prototype"===n&&"value"in e&&p in e&&!e.writable){var o=f(t,n);o&&o.writable&&(t[n]=e.value,e={configurable:v in e?e.configurable:o.configurable,enumerable:d in e?e.enumerable:o.enumerable,writable:!1})}return l(t,n,e)}:l:function(t,n,e){if(c(t),n=u(n),c(e),i)try{return l(t,n,e)}catch(t){}if("get"in e||"set"in e)throw s("Accessors not supported");return"value"in e&&(t[n]=e.value),t}},6683:function(t,n,e){var o=e(8494),r=e(8262),i=e(112),a=e(4677),c=e(2977),u=e(8734),s=e(2870),l=e(275),f=Object.getOwnPropertyDescriptor;n.f=o?f:function(t,n){if(t=c(t),n=u(n),l)try{return f(t,n)}catch(t){}if(s(t,n))return a(!r(i.f,t,n),t[n])}},3130:function(t,n,e){var o=e(9624),r=e(2977),i=e(9275).f,a=e(4546),c="object"==typeof window&&window&&Object.getOwnPropertyNames?Object.getOwnPropertyNames(window):[];t.exports.f=function(t){return c&&"Window"==o(t)?function(t){try{return i(t)}catch(t){return a(c)}}(t):i(r(t))}},9275:function(t,n,e){var o=e(8356),r=e(5690).concat("length","prototype");n.f=Object.getOwnPropertyNames||function(t){return o(t,r)}},4012:function(t,n){n.f=Object.getOwnPropertySymbols},729:function(t,n,e){var o=e(7583),r=e(2870),i=e(9212),a=e(1324),c=e(9137),u=e(926),s=c("IE_PROTO"),l=o.Object,f=l.prototype;t.exports=u?l.getPrototypeOf:function(t){var n=a(t);if(r(n,s))return n[s];var e=n.constructor;return i(e)&&n instanceof e?e.prototype:n instanceof l?f:null}},2447:function(t,n,e){var o=e(7386);t.exports=o({}.isPrototypeOf)},8356:function(t,n,e){var o=e(7386),r=e(2870),i=e(2977),a=e(5766).indexOf,c=e(4639),u=o([].push);t.exports=function(t,n){var e,o=i(t),s=0,l=[];for(e in o)!r(c,e)&&r(o,e)&&u(l,e);for(;n.length>s;)r(o,e=n[s++])&&(~a(l,e)||u(l,e));return l}},5432:function(t,n,e){var o=e(8356),r=e(5690);t.exports=Object.keys||function(t){return o(t,r)}},112:function(t,n){"use strict";var e={}.propertyIsEnumerable,o=Object.getOwnPropertyDescriptor,r=o&&!e.call({1:2},1);n.f=r?function(t){var n=o(this,t);return!!n&&n.enumerable}:e},7496:function(t,n,e){var o=e(7386),r=e(2569),i=e(9882);t.exports=Object.setPrototypeOf||("__proto__"in{}?function(){var t,n=!1,e={};try{(t=o(Object.getOwnPropertyDescriptor(Object.prototype,"__proto__").set))(e,[]),n=e instanceof Array}catch(t){}return function(e,o){return r(e),i(o),n?t(e,o):e.__proto__=o,e}}():void 0)},3060:function(t,n,e){"use strict";var o=e(8191),r=e(3058);t.exports=o?{}.toString:function(){return"[object "+r(this)+"]"}},6252:function(t,n,e){var o=e(7583),r=e(8262),i=e(9212),a=e(794),c=o.TypeError;t.exports=function(t,n){var e,o;if("string"===n&&i(e=t.toString)&&!a(o=r(e,t)))return o;if(i(e=t.valueOf)&&!a(o=r(e,t)))return o;if("string"!==n&&i(e=t.toString)&&!a(o=r(e,t)))return o;throw c("Can't convert object to primitive value")}},929:function(t,n,e){var o=e(5897),r=e(7386),i=e(9275),a=e(4012),c=e(2569),u=r([].concat);t.exports=o("Reflect","ownKeys")||function(t){var n=i.f(c(t)),e=a.f;return e?u(n,e(t)):n}},1287:function(t,n,e){var o=e(7583);t.exports=o},544:function(t){t.exports=function(t){try{return{error:!1,value:t()}}catch(t){return{error:!0,value:t}}}},5732:function(t,n,e){var o=e(2569),r=e(794),i=e(5084);t.exports=function(t,n){if(o(t),r(n)&&n.constructor===t)return n;var e=i.f(t);return(0,e.resolve)(n),e.promise}},2723:function(t){var n=function(){this.head=null,this.tail=null};n.prototype={add:function(t){var n={item:t,next:null};this.head?this.tail.next=n:this.head=n,this.tail=n},get:function(){var t=this.head;if(t)return this.head=t.next,this.tail===t&&(this.tail=null),t.item}},t.exports=n},6893:function(t,n,e){var o=e(1270);t.exports=function(t,n,e){for(var r in n)o(t,r,n[r],e);return t}},1270:function(t,n,e){var o=e(7583),r=e(9212),i=e(2870),a=e(57),c=e(460),u=e(9734),s=e(2743),l=e(4340).CONFIGURABLE,f=s.get,d=s.enforce,v=String(String).split("String");(t.exports=function(t,n,e,u){var s,f=!!u&&!!u.unsafe,p=!!u&&!!u.enumerable,h=!!u&&!!u.noTargetGet,g=u&&void 0!==u.name?u.name:n;r(e)&&("Symbol("===String(g).slice(0,7)&&(g="["+String(g).replace(/^Symbol\(([^)]*)\)/,"$1")+"]"),(!i(e,"name")||l&&e.name!==g)&&a(e,"name",g),(s=d(e)).source||(s.source=v.join("string"==typeof g?g:""))),t!==o?(f?!h&&t[n]&&(p=!0):delete t[n],p?t[n]=e:a(t,n,e)):p?t[n]=e:c(n,e)})(Function.prototype,"toString",(function(){return r(this)&&f(this).source||u(this)}))},3955:function(t,n,e){var o=e(7583).TypeError;t.exports=function(t){if(null==t)throw o("Can't call method on "+t);return t}},460:function(t,n,e){var o=e(7583),r=Object.defineProperty;t.exports=function(t,n){try{r(o,t,{value:n,configurable:!0,writable:!0})}catch(e){o[t]=n}return n}},7730:function(t,n,e){"use strict";var o=e(5897),r=e(4615),i=e(3649),a=e(8494),c=i("species");t.exports=function(t){var n=o(t),e=r.f;a&&n&&!n[c]&&e(n,c,{configurable:!0,get:function(){return this}})}},8821:function(t,n,e){var o=e(4615).f,r=e(2870),i=e(3649)("toStringTag");t.exports=function(t,n,e){t&&!e&&(t=t.prototype),t&&!r(t,i)&&o(t,i,{configurable:!0,value:n})}},9137:function(t,n,e){var o=e(7836),r=e(8284),i=o("keys");t.exports=function(t){return i[t]||(i[t]=r(t))}},1314:function(t,n,e){var o=e(7583),r=e(460),i="__core-js_shared__",a=o[i]||r(i,{});t.exports=a},7836:function(t,n,e){var o=e(6268),r=e(1314);(t.exports=function(t,n){return r[t]||(r[t]=void 0!==n?n:{})})("versions",[]).push({version:"3.21.1",mode:o?"pure":"global",copyright:"© 2014-2022 Denis Pushkarev (zloirock.ru)",license:"https://github.com/zloirock/core-js/blob/v3.21.1/LICENSE",source:"https://github.com/zloirock/core-js"})},564:function(t,n,e){var o=e(2569),r=e(1186),i=e(3649)("species");t.exports=function(t,n){var e,a=o(t).constructor;return void 0===a||null==(e=o(a)[i])?n:r(e)}},6389:function(t,n,e){var o=e(7386),r=e(7486),i=e(8320),a=e(3955),c=o("".charAt),u=o("".charCodeAt),s=o("".slice),l=function(t){return function(n,e){var o,l,f=i(a(n)),d=r(e),v=f.length;return d<0||d>=v?t?"":void 0:(o=u(f,d))<55296||o>56319||d+1===v||(l=u(f,d+1))<56320||l>57343?t?c(f,d):o:t?s(f,d,d+2):l-56320+(o-55296<<10)+65536}};t.exports={codeAt:l(!1),charAt:l(!0)}},8117:function(t,n,e){var o,r,i,a,c=e(7583),u=e(1611),s=e(2938),l=e(9212),f=e(2870),d=e(6544),v=e(482),p=e(6917),h=e(6668),g=e(7520),m=e(7020),_=e(5354),b=c.setImmediate,y=c.clearImmediate,w=c.process,E=c.Dispatch,L=c.Function,T=c.MessageChannel,x=c.String,C=0,O={},I="onreadystatechange";try{o=c.location}catch(t){}var D=function(t){if(f(O,t)){var n=O[t];delete O[t],n()}},$=function(t){return function(){D(t)}},R=function(t){D(t.data)},k=function(t){c.postMessage(x(t),o.protocol+"//"+o.host)};b&&y||(b=function(t){g(arguments.length,1);var n=l(t)?t:L(t),e=p(arguments,1);return O[++C]=function(){u(n,void 0,e)},r(C),C},y=function(t){delete O[t]},_?r=function(t){w.nextTick($(t))}:E&&E.now?r=function(t){E.now($(t))}:T&&!m?(a=(i=new T).port2,i.port1.onmessage=R,r=s(a.postMessage,a)):c.addEventListener&&l(c.postMessage)&&!c.importScripts&&o&&"file:"!==o.protocol&&!d(k)?(r=k,c.addEventListener("message",R,!1)):r=I in h("script")?function(t){v.appendChild(h("script")).onreadystatechange=function(){v.removeChild(this),D(t)}}:function(t){setTimeout($(t),0)}),t.exports={set:b,clear:y}},6782:function(t,n,e){var o=e(7486),r=Math.max,i=Math.min;t.exports=function(t,n){var e=o(t);return e<0?r(e+n,0):i(e,n)}},2977:function(t,n,e){var o=e(5044),r=e(3955);t.exports=function(t){return o(r(t))}},7486:function(t){var n=Math.ceil,e=Math.floor;t.exports=function(t){var o=+t;return o!=o||0===o?0:(o>0?e:n)(o)}},97:function(t,n,e){var o=e(7486),r=Math.min;t.exports=function(t){return t>0?r(o(t),9007199254740991):0}},1324:function(t,n,e){var o=e(7583),r=e(3955),i=o.Object;t.exports=function(t){return i(r(t))}},2670:function(t,n,e){var o=e(7583),r=e(8262),i=e(794),a=e(5871),c=e(911),u=e(6252),s=e(3649),l=o.TypeError,f=s("toPrimitive");t.exports=function(t,n){if(!i(t)||a(t))return t;var e,o=c(t,f);if(o){if(void 0===n&&(n="default"),e=r(o,t,n),!i(e)||a(e))return e;throw l("Can't convert object to primitive value")}return void 0===n&&(n="number"),u(t,n)}},8734:function(t,n,e){var o=e(2670),r=e(5871);t.exports=function(t){var n=o(t,"string");return r(n)?n:n+""}},8191:function(t,n,e){var o={};o[e(3649)("toStringTag")]="z",t.exports="[object z]"===String(o)},8320:function(t,n,e){var o=e(7583),r=e(3058),i=o.String;t.exports=function(t){if("Symbol"===r(t))throw TypeError("Cannot convert a Symbol value to a string");return i(t)}},5637:function(t,n,e){var o=e(7583).String;t.exports=function(t){try{return o(t)}catch(t){return"Object"}}},8284:function(t,n,e){var o=e(7386),r=0,i=Math.random(),a=o(1..toString);t.exports=function(t){return"Symbol("+(void 0===t?"":t)+")_"+a(++r+i,36)}},7786:function(t,n,e){var o=e(8640);t.exports=o&&!Symbol.sham&&"symbol"==typeof Symbol.iterator},7670:function(t,n,e){var o=e(8494),r=e(6544);t.exports=o&&r((function(){return 42!=Object.defineProperty((function(){}),"prototype",{value:42,writable:!1}).prototype}))},7520:function(t,n,e){var o=e(7583).TypeError;t.exports=function(t,n){if(t<n)throw o("Not enough arguments");return t}},491:function(t,n,e){var o=e(3649);n.f=o},3649:function(t,n,e){var o=e(7583),r=e(7836),i=e(2870),a=e(8284),c=e(8640),u=e(7786),s=r("wks"),l=o.Symbol,f=l&&l.for,d=u?l:l&&l.withoutSetter||a;t.exports=function(t){if(!i(s,t)||!c&&"string"!=typeof s[t]){var n="Symbol."+t;c&&i(l,t)?s[t]=l[t]:s[t]=u&&f?f(n):d(n)}return s[t]}},1719:function(t,n,e){"use strict";var o=e(7263),r=e(7583),i=e(2447),a=e(729),c=e(7496),u=e(3478),s=e(3590),l=e(57),f=e(4677),d=e(1509),v=e(4402),p=e(4026),h=e(2764),g=e(3649),m=e(1178),_=g("toStringTag"),b=r.Error,y=[].push,w=function(t,n){var e,o=arguments.length>2?arguments[2]:void 0,r=i(E,this);c?e=c(new b,r?a(this):E):(e=r?this:s(E),l(e,_,"Error")),void 0!==n&&l(e,"message",h(n)),m&&l(e,"stack",d(e.stack,1)),v(e,o);var u=[];return p(t,y,{that:u}),l(e,"errors",u),e};c?c(w,b):u(w,b,{name:!0});var E=w.prototype=s(b.prototype,{constructor:f(1,w),message:f(1,""),name:f(1,"AggregateError")});o({global:!0},{AggregateError:w})},1646:function(t,n,e){"use strict";var o=e(7263),r=e(7583),i=e(6544),a=e(4521),c=e(794),u=e(1324),s=e(1825),l=e(5999),f=e(4822),d=e(9269),v=e(3649),p=e(4061),h=v("isConcatSpreadable"),g=9007199254740991,m="Maximum allowed index exceeded",_=r.TypeError,b=p>=51||!i((function(){var t=[];return t[h]=!1,t.concat()[0]!==t})),y=d("concat"),w=function(t){if(!c(t))return!1;var n=t[h];return void 0!==n?!!n:a(t)};o({target:"Array",proto:!0,forced:!b||!y},{concat:function(t){var n,e,o,r,i,a=u(this),c=f(a,0),d=0;for(n=-1,o=arguments.length;n<o;n++)if(w(i=-1===n?a:arguments[n])){if(d+(r=s(i))>g)throw _(m);for(e=0;e<r;e++,d++)e in i&&l(c,d,i[e])}else{if(d>=g)throw _(m);l(c,d++,i)}return c.length=d,c}})},5677:function(t,n,e){"use strict";var o=e(2977),r=e(6288),i=e(339),a=e(2743),c=e(4615).f,u=e(9012),s=e(6268),l=e(8494),f="Array Iterator",d=a.set,v=a.getterFor(f);t.exports=u(Array,"Array",(function(t,n){d(this,{type:f,target:o(t),index:0,kind:n})}),(function(){var t=v(this),n=t.target,e=t.kind,o=t.index++;return!n||o>=n.length?(t.target=void 0,{value:void 0,done:!0}):"keys"==e?{value:o,done:!1}:"values"==e?{value:n[o],done:!1}:{value:[o,n[o]],done:!1}}),"values");var p=i.Arguments=i.Array;if(r("keys"),r("values"),r("entries"),!s&&l&&"values"!==p.name)try{c(p,"name",{value:"values"})}catch(t){}},6956:function(t,n,e){var o=e(7583);e(8821)(o.JSON,"JSON",!0)},5222:function(t,n,e){e(8821)(Math,"Math",!0)},6394:function(t,n,e){var o=e(8191),r=e(1270),i=e(3060);o||r(Object.prototype,"toString",i,{unsafe:!0})},6969:function(t,n,e){"use strict";var o=e(7263),r=e(8262),i=e(8257),a=e(5084),c=e(544),u=e(4026);o({target:"Promise",stat:!0},{allSettled:function(t){var n=this,e=a.f(n),o=e.resolve,s=e.reject,l=c((function(){var e=i(n.resolve),a=[],c=0,s=1;u(t,(function(t){var i=c++,u=!1;s++,r(e,n,t).then((function(t){u||(u=!0,a[i]={status:"fulfilled",value:t},--s||o(a))}),(function(t){u||(u=!0,a[i]={status:"rejected",reason:t},--s||o(a))}))})),--s||o(a)}));return l.error&&s(l.value),e.promise}})},2021:function(t,n,e){"use strict";var o=e(7263),r=e(8257),i=e(5897),a=e(8262),c=e(5084),u=e(544),s=e(4026),l="No one promise resolved";o({target:"Promise",stat:!0},{any:function(t){var n=this,e=i("AggregateError"),o=c.f(n),f=o.resolve,d=o.reject,v=u((function(){var o=r(n.resolve),i=[],c=0,u=1,v=!1;s(t,(function(t){var r=c++,s=!1;u++,a(o,n,t).then((function(t){s||v||(v=!0,f(t))}),(function(t){s||v||(s=!0,i[r]=t,--u||d(new e(i,l)))}))})),--u||d(new e(i,l))}));return v.error&&d(v.value),o.promise}})},8328:function(t,n,e){"use strict";var o=e(7263),r=e(6268),i=e(783),a=e(6544),c=e(5897),u=e(9212),s=e(564),l=e(5732),f=e(1270);if(o({target:"Promise",proto:!0,real:!0,forced:!!i&&a((function(){i.prototype.finally.call({then:function(){}},(function(){}))}))},{finally:function(t){var n=s(this,c("Promise")),e=u(t);return this.then(e?function(e){return l(n,t()).then((function(){return e}))}:t,e?function(e){return l(n,t()).then((function(){throw e}))}:t)}}),!r&&u(i)){var d=c("Promise").prototype.finally;i.prototype.finally!==d&&f(i.prototype,"finally",d,{unsafe:!0})}},5334:function(t,n,e){"use strict";var o,r,i,a,c=e(7263),u=e(6268),s=e(7583),l=e(5897),f=e(8262),d=e(783),v=e(1270),p=e(6893),h=e(7496),g=e(8821),m=e(7730),_=e(8257),b=e(9212),y=e(794),w=e(4761),E=e(9734),L=e(4026),T=e(3616),x=e(564),C=e(8117).set,O=e(2095),I=e(5732),D=e(2716),$=e(5084),R=e(544),k=e(2723),P=e(2743),M=e(4451),S=e(3649),j=e(2274),B=e(5354),A=e(4061),U=S("species"),G="Promise",N=P.getterFor(G),V=P.set,W=P.getterFor(G),K=d&&d.prototype,H=d,F=K,Z=s.TypeError,q=s.document,X=s.process,z=$.f,Y=z,J=!!(q&&q.createEvent&&s.dispatchEvent),Q=b(s.PromiseRejectionEvent),tt="unhandledrejection",nt=!1,et=M(G,(function(){var t=E(H),n=t!==String(H);if(!n&&66===A)return!0;if(u&&!F.finally)return!0;if(A>=51&&/native code/.test(t))return!1;var e=new H((function(t){t(1)})),o=function(t){t((function(){}),(function(){}))};return(e.constructor={})[U]=o,!(nt=e.then((function(){}))instanceof o)||!n&&j&&!Q})),ot=et||!T((function(t){H.all(t).catch((function(){}))})),rt=function(t){var n;return!(!y(t)||!b(n=t.then))&&n},it=function(t,n){var e,o,r,i=n.value,a=1==n.state,c=a?t.ok:t.fail,u=t.resolve,s=t.reject,l=t.domain;try{c?(a||(2===n.rejection&&lt(n),n.rejection=1),!0===c?e=i:(l&&l.enter(),e=c(i),l&&(l.exit(),r=!0)),e===t.promise?s(Z("Promise-chain cycle")):(o=rt(e))?f(o,e,u,s):u(e)):s(i)}catch(t){l&&!r&&l.exit(),s(t)}},at=function(t,n){t.notified||(t.notified=!0,O((function(){for(var e,o=t.reactions;e=o.get();)it(e,t);t.notified=!1,n&&!t.rejection&&ut(t)})))},ct=function(t,n,e){var o,r;J?((o=q.createEvent("Event")).promise=n,o.reason=e,o.initEvent(t,!1,!0),s.dispatchEvent(o)):o={promise:n,reason:e},!Q&&(r=s["on"+t])?r(o):t===tt&&D("Unhandled promise rejection",e)},ut=function(t){f(C,s,(function(){var n,e=t.facade,o=t.value;if(st(t)&&(n=R((function(){B?X.emit("unhandledRejection",o,e):ct(tt,e,o)})),t.rejection=B||st(t)?2:1,n.error))throw n.value}))},st=function(t){return 1!==t.rejection&&!t.parent},lt=function(t){f(C,s,(function(){var n=t.facade;B?X.emit("rejectionHandled",n):ct("rejectionhandled",n,t.value)}))},ft=function(t,n,e){return function(o){t(n,o,e)}},dt=function(t,n,e){t.done||(t.done=!0,e&&(t=e),t.value=n,t.state=2,at(t,!0))},vt=function t(n,e,o){if(!n.done){n.done=!0,o&&(n=o);try{if(n.facade===e)throw Z("Promise can't be resolved itself");var r=rt(e);r?O((function(){var o={done:!1};try{f(r,e,ft(t,o,n),ft(dt,o,n))}catch(t){dt(o,t,n)}})):(n.value=e,n.state=1,at(n,!1))}catch(t){dt({done:!1},t,n)}}};if(et&&(F=(H=function(t){w(this,F),_(t),f(o,this);var n=N(this);try{t(ft(vt,n),ft(dt,n))}catch(t){dt(n,t)}}).prototype,(o=function(t){V(this,{type:G,done:!1,notified:!1,parent:!1,reactions:new k,rejection:!1,state:0,value:void 0})}).prototype=p(F,{then:function(t,n){var e=W(this),o=z(x(this,H));return e.parent=!0,o.ok=!b(t)||t,o.fail=b(n)&&n,o.domain=B?X.domain:void 0,0==e.state?e.reactions.add(o):O((function(){it(o,e)})),o.promise},catch:function(t){return this.then(void 0,t)}}),r=function(){var t=new o,n=N(t);this.promise=t,this.resolve=ft(vt,n),this.reject=ft(dt,n)},$.f=z=function(t){return t===H||t===i?new r(t):Y(t)},!u&&b(d)&&K!==Object.prototype)){a=K.then,nt||(v(K,"then",(function(t,n){var e=this;return new H((function(t,n){f(a,e,t,n)})).then(t,n)}),{unsafe:!0}),v(K,"catch",F.catch,{unsafe:!0}));try{delete K.constructor}catch(t){}h&&h(K,F)}c({global:!0,wrap:!0,forced:et},{Promise:H}),g(H,G,!1,!0),m(G),i=l(G),c({target:G,stat:!0,forced:et},{reject:function(t){var n=z(this);return f(n.reject,void 0,t),n.promise}}),c({target:G,stat:!0,forced:u||et},{resolve:function(t){return I(u&&this===i?H:this,t)}}),c({target:G,stat:!0,forced:ot},{all:function(t){var n=this,e=z(n),o=e.resolve,r=e.reject,i=R((function(){var e=_(n.resolve),i=[],a=0,c=1;L(t,(function(t){var u=a++,s=!1;c++,f(e,n,t).then((function(t){s||(s=!0,i[u]=t,--c||o(i))}),r)})),--c||o(i)}));return i.error&&r(i.value),e.promise},race:function(t){var n=this,e=z(n),o=e.reject,r=R((function(){var r=_(n.resolve);L(t,(function(t){f(r,n,t).then(e.resolve,o)}))}));return r.error&&o(r.value),e.promise}})},2257:function(t,n,e){var o=e(7263),r=e(7583),i=e(8821);o({global:!0},{Reflect:{}}),i(r.Reflect,"Reflect",!0)},2129:function(t,n,e){"use strict";var o=e(6389).charAt,r=e(8320),i=e(2743),a=e(9012),c="String Iterator",u=i.set,s=i.getterFor(c);a(String,"String",(function(t){u(this,{type:c,string:r(t),index:0})}),(function(){var t,n=s(this),e=n.string,r=n.index;return r>=e.length?{value:void 0,done:!0}:(t=o(e,r),n.index+=t.length,{value:t,done:!1})}))},462:function(t,n,e){e(2219)("asyncIterator")},8407:function(t,n,e){"use strict";var o=e(7263),r=e(8494),i=e(7583),a=e(7386),c=e(2870),u=e(9212),s=e(2447),l=e(8320),f=e(4615).f,d=e(3478),v=i.Symbol,p=v&&v.prototype;if(r&&u(v)&&(!("description"in p)||void 0!==v().description)){var h={},g=function(){var t=arguments.length<1||void 0===arguments[0]?void 0:l(arguments[0]),n=s(p,this)?new v(t):void 0===t?v():v(t);return""===t&&(h[n]=!0),n};d(g,v),g.prototype=p,p.constructor=g;var m="Symbol(test)"==String(v("test")),_=a(p.toString),b=a(p.valueOf),y=/^Symbol\((.*)\)[^)]+$/,w=a("".replace),E=a("".slice);f(p,"description",{configurable:!0,get:function(){var t=b(this),n=_(t);if(c(h,t))return"";var e=m?E(n,7,-1):w(n,y,"$1");return""===e?void 0:e}}),o({global:!0,forced:!0},{Symbol:g})}},2429:function(t,n,e){e(2219)("hasInstance")},1172:function(t,n,e){e(2219)("isConcatSpreadable")},8288:function(t,n,e){e(2219)("iterator")},2004:function(t,n,e){"use strict";var o=e(7263),r=e(7583),i=e(5897),a=e(1611),c=e(8262),u=e(7386),s=e(6268),l=e(8494),f=e(8640),d=e(6544),v=e(2870),p=e(4521),h=e(9212),g=e(794),m=e(2447),_=e(5871),b=e(2569),y=e(1324),w=e(2977),E=e(8734),L=e(8320),T=e(4677),x=e(3590),C=e(5432),O=e(9275),I=e(3130),D=e(4012),$=e(6683),R=e(4615),k=e(8728),P=e(112),M=e(6917),S=e(1270),j=e(7836),B=e(9137),A=e(4639),U=e(8284),G=e(3649),N=e(491),V=e(2219),W=e(8821),K=e(2743),H=e(4805).forEach,F=B("hidden"),Z="Symbol",q=G("toPrimitive"),X=K.set,z=K.getterFor(Z),Y=Object.prototype,J=r.Symbol,Q=J&&J.prototype,tt=r.TypeError,nt=r.QObject,et=i("JSON","stringify"),ot=$.f,rt=R.f,it=I.f,at=P.f,ct=u([].push),ut=j("symbols"),st=j("op-symbols"),lt=j("string-to-symbol-registry"),ft=j("symbol-to-string-registry"),dt=j("wks"),vt=!nt||!nt.prototype||!nt.prototype.findChild,pt=l&&d((function(){return 7!=x(rt({},"a",{get:function(){return rt(this,"a",{value:7}).a}})).a}))?function(t,n,e){var o=ot(Y,n);o&&delete Y[n],rt(t,n,e),o&&t!==Y&&rt(Y,n,o)}:rt,ht=function(t,n){var e=ut[t]=x(Q);return X(e,{type:Z,tag:t,description:n}),l||(e.description=n),e},gt=function(t,n,e){t===Y&&gt(st,n,e),b(t);var o=E(n);return b(e),v(ut,o)?(e.enumerable?(v(t,F)&&t[F][o]&&(t[F][o]=!1),e=x(e,{enumerable:T(0,!1)})):(v(t,F)||rt(t,F,T(1,{})),t[F][o]=!0),pt(t,o,e)):rt(t,o,e)},mt=function(t,n){b(t);var e=w(n),o=C(e).concat(wt(e));return H(o,(function(n){l&&!c(_t,e,n)||gt(t,n,e[n])})),t},_t=function(t){var n=E(t),e=c(at,this,n);return!(this===Y&&v(ut,n)&&!v(st,n))&&(!(e||!v(this,n)||!v(ut,n)||v(this,F)&&this[F][n])||e)},bt=function(t,n){var e=w(t),o=E(n);if(e!==Y||!v(ut,o)||v(st,o)){var r=ot(e,o);return!r||!v(ut,o)||v(e,F)&&e[F][o]||(r.enumerable=!0),r}},yt=function(t){var n=it(w(t)),e=[];return H(n,(function(t){v(ut,t)||v(A,t)||ct(e,t)})),e},wt=function(t){var n=t===Y,e=it(n?st:w(t)),o=[];return H(e,(function(t){!v(ut,t)||n&&!v(Y,t)||ct(o,ut[t])})),o};(f||(J=function(){if(m(Q,this))throw tt("Symbol is not a constructor");var t=arguments.length&&void 0!==arguments[0]?L(arguments[0]):void 0,n=U(t),e=function t(e){this===Y&&c(t,st,e),v(this,F)&&v(this[F],n)&&(this[F][n]=!1),pt(this,n,T(1,e))};return l&&vt&&pt(Y,n,{configurable:!0,set:e}),ht(n,t)},S(Q=J.prototype,"toString",(function(){return z(this).tag})),S(J,"withoutSetter",(function(t){return ht(U(t),t)})),P.f=_t,R.f=gt,k.f=mt,$.f=bt,O.f=I.f=yt,D.f=wt,N.f=function(t){return ht(G(t),t)},l&&(rt(Q,"description",{configurable:!0,get:function(){return z(this).description}}),s||S(Y,"propertyIsEnumerable",_t,{unsafe:!0}))),o({global:!0,wrap:!0,forced:!f,sham:!f},{Symbol:J}),H(C(dt),(function(t){V(t)})),o({target:Z,stat:!0,forced:!f},{for:function(t){var n=L(t);if(v(lt,n))return lt[n];var e=J(n);return lt[n]=e,ft[e]=n,e},keyFor:function(t){if(!_(t))throw tt(t+" is not a symbol");if(v(ft,t))return ft[t]},useSetter:function(){vt=!0},useSimple:function(){vt=!1}}),o({target:"Object",stat:!0,forced:!f,sham:!l},{create:function(t,n){return void 0===n?x(t):mt(x(t),n)},defineProperty:gt,defineProperties:mt,getOwnPropertyDescriptor:bt}),o({target:"Object",stat:!0,forced:!f},{getOwnPropertyNames:yt,getOwnPropertySymbols:wt}),o({target:"Object",stat:!0,forced:d((function(){D.f(1)}))},{getOwnPropertySymbols:function(t){return D.f(y(t))}}),et)&&o({target:"JSON",stat:!0,forced:!f||d((function(){var t=J();return"[null]"!=et([t])||"{}"!=et({a:t})||"{}"!=et(Object(t))}))},{stringify:function(t,n,e){var o=M(arguments),r=n;if((g(n)||void 0!==t)&&!_(t))return p(n)||(n=function(t,n){if(h(r)&&(n=c(r,this,t,n)),!_(n))return n}),o[1]=n,a(et,null,o)}});if(!Q[q]){var Et=Q.valueOf;S(Q,q,(function(t){return c(Et,this)}))}W(J,Z),A[F]=!0},8201:function(t,n,e){e(2219)("matchAll")},1274:function(t,n,e){e(2219)("match")},6626:function(t,n,e){e(2219)("replace")},3211:function(t,n,e){e(2219)("search")},9952:function(t,n,e){e(2219)("species")},15:function(t,n,e){e(2219)("split")},9831:function(t,n,e){e(2219)("toPrimitive")},7521:function(t,n,e){e(2219)("toStringTag")},2972:function(t,n,e){e(2219)("unscopables")},4655:function(t,n,e){var o=e(7583),r=e(6778),i=e(9307),a=e(5677),c=e(57),u=e(3649),s=u("iterator"),l=u("toStringTag"),f=a.values,d=function(t,n){if(t){if(t[s]!==f)try{c(t,s,f)}catch(n){t[s]=f}if(t[l]||c(t,l,n),r[n])for(var e in a)if(t[e]!==a[e])try{c(t,e,a[e])}catch(n){t[e]=a[e]}}};for(var v in r)d(o[v]&&o[v].prototype,v);d(i,"DOMTokenList")},8765:function(t,n,e){var o=e(5036);e(4655),t.exports=o},5441:function(t,n,e){var o=e(2582);e(4655),t.exports=o},7705:function(t){"use strict";t.exports=function(t){var n=[];return n.toString=function(){return this.map((function(n){var e="",o=void 0!==n[5];return n[4]&&(e+="@supports (".concat(n[4],") {")),n[2]&&(e+="@media ".concat(n[2]," {")),o&&(e+="@layer".concat(n[5].length>0?" ".concat(n[5]):""," {")),e+=t(n),o&&(e+="}"),n[2]&&(e+="}"),n[4]&&(e+="}"),e})).join("")},n.i=function(t,e,o,r,i){"string"==typeof t&&(t=[[null,t,void 0]]);var a={};if(o)for(var c=0;c<this.length;c++){var u=this[c][0];null!=u&&(a[u]=!0)}for(var s=0;s<t.length;s++){var l=[].concat(t[s]);o&&a[l[0]]||(void 0!==i&&(void 0===l[5]||(l[1]="@layer".concat(l[5].length>0?" ".concat(l[5]):""," {").concat(l[1],"}")),l[5]=i),e&&(l[2]?(l[1]="@media ".concat(l[2]," {").concat(l[1],"}"),l[2]=e):l[2]=e),r&&(l[4]?(l[1]="@supports (".concat(l[4],") {").concat(l[1],"}"),l[4]=r):l[4]="".concat(r)),n.push(l))}},n}},6738:function(t){"use strict";t.exports=function(t){return t[1]}},8679:function(t){var n=window.MutationObserver||window.WebKitMutationObserver||window.MozMutationObserver,e=window.WeakMap;if(void 0===e){var o=Object.defineProperty,r=Date.now()%1e9;(e=function(){this.name="__st"+(1e9*Math.random()>>>0)+r+++"__"}).prototype={set:function(t,n){var e=t[this.name];return e&&e[0]===t?e[1]=n:o(t,this.name,{value:[t,n],writable:!0}),this},get:function(t){var n;return(n=t[this.name])&&n[0]===t?n[1]:void 0},delete:function(t){var n=t[this.name];if(!n)return!1;var e=n[0]===t;return n[0]=n[1]=void 0,e},has:function(t){var n=t[this.name];return!!n&&n[0]===t}}}var i=new e,a=window.msSetImmediate;if(!a){var c=[],u=String(Math.random());window.addEventListener("message",(function(t){if(t.data===u){var n=c;c=[],n.forEach((function(t){t()}))}})),a=function(t){c.push(t),window.postMessage(u,"*")}}var s=!1,l=[];function f(){s=!1;var t=l;l=[],t.sort((function(t,n){return t.uid_-n.uid_}));var n=!1;t.forEach((function(t){var e=t.takeRecords();!function(t){t.nodes_.forEach((function(n){var e=i.get(n);e&&e.forEach((function(n){n.observer===t&&n.removeTransientObservers()}))}))}(t),e.length&&(t.callback_(e,t),n=!0)})),n&&f()}function d(t,n){for(var e=t;e;e=e.parentNode){var o=i.get(e);if(o)for(var r=0;r<o.length;r++){var a=o[r],c=a.options;if(e===t||c.subtree){var u=n(c);u&&a.enqueue(u)}}}}var v,p,h=0;function g(t){this.callback_=t,this.nodes_=[],this.records_=[],this.uid_=++h}function m(t,n){this.type=t,this.target=n,this.addedNodes=[],this.removedNodes=[],this.previousSibling=null,this.nextSibling=null,this.attributeName=null,this.attributeNamespace=null,this.oldValue=null}function _(t,n){return v=new m(t,n)}function b(t){return p||((e=new m((n=v).type,n.target)).addedNodes=n.addedNodes.slice(),e.removedNodes=n.removedNodes.slice(),e.previousSibling=n.previousSibling,e.nextSibling=n.nextSibling,e.attributeName=n.attributeName,e.attributeNamespace=n.attributeNamespace,e.oldValue=n.oldValue,(p=e).oldValue=t,p);var n,e}function y(t,n){return t===n?t:p&&((e=t)===p||e===v)?p:null;var e}function w(t,n,e){this.observer=t,this.target=n,this.options=e,this.transientObservedNodes=[]}g.prototype={observe:function(t,n){var e;if(e=t,t=window.ShadowDOMPolyfill&&window.ShadowDOMPolyfill.wrapIfNeeded(e)||e,!n.childList&&!n.attributes&&!n.characterData||n.attributeOldValue&&!n.attributes||n.attributeFilter&&n.attributeFilter.length&&!n.attributes||n.characterDataOldValue&&!n.characterData)throw new SyntaxError;var o,r=i.get(t);r||i.set(t,r=[]);for(var a=0;a<r.length;a++)if(r[a].observer===this){(o=r[a]).removeListeners(),o.options=n;break}o||(o=new w(this,t,n),r.push(o),this.nodes_.push(t)),o.addListeners()},disconnect:function(){this.nodes_.forEach((function(t){for(var n=i.get(t),e=0;e<n.length;e++){var o=n[e];if(o.observer===this){o.removeListeners(),n.splice(e,1);break}}}),this),this.records_=[]},takeRecords:function(){var t=this.records_;return this.records_=[],t}},w.prototype={enqueue:function(t){var n,e=this.observer.records_,o=e.length;if(e.length>0){var r=y(e[o-1],t);if(r)return void(e[o-1]=r)}else n=this.observer,l.push(n),s||(s=!0,a(f));e[o]=t},addListeners:function(){this.addListeners_(this.target)},addListeners_:function(t){var n=this.options;n.attributes&&t.addEventListener("DOMAttrModified",this,!0),n.characterData&&t.addEventListener("DOMCharacterDataModified",this,!0),n.childList&&t.addEventListener("DOMNodeInserted",this,!0),(n.childList||n.subtree)&&t.addEventListener("DOMNodeRemoved",this,!0)},removeListeners:function(){this.removeListeners_(this.target)},removeListeners_:function(t){var n=this.options;n.attributes&&t.removeEventListener("DOMAttrModified",this,!0),n.characterData&&t.removeEventListener("DOMCharacterDataModified",this,!0),n.childList&&t.removeEventListener("DOMNodeInserted",this,!0),(n.childList||n.subtree)&&t.removeEventListener("DOMNodeRemoved",this,!0)},addTransientObserver:function(t){if(t!==this.target){this.addListeners_(t),this.transientObservedNodes.push(t);var n=i.get(t);n||i.set(t,n=[]),n.push(this)}},removeTransientObservers:function(){var t=this.transientObservedNodes;this.transientObservedNodes=[],t.forEach((function(t){this.removeListeners_(t);for(var n=i.get(t),e=0;e<n.length;e++)if(n[e]===this){n.splice(e,1);break}}),this)},handleEvent:function(t){switch(t.stopImmediatePropagation(),t.type){case"DOMAttrModified":var n=t.attrName,e=t.relatedNode.namespaceURI,o=t.target;(i=new _("attributes",o)).attributeName=n,i.attributeNamespace=e;var r=null;"undefined"!=typeof MutationEvent&&t.attrChange===MutationEvent.ADDITION||(r=t.prevValue),d(o,(function(t){if(t.attributes&&(!t.attributeFilter||!t.attributeFilter.length||-1!==t.attributeFilter.indexOf(n)||-1!==t.attributeFilter.indexOf(e)))return t.attributeOldValue?b(r):i}));break;case"DOMCharacterDataModified":var i=_("characterData",o=t.target);r=t.prevValue;d(o,(function(t){if(t.characterData)return t.characterDataOldValue?b(r):i}));break;case"DOMNodeRemoved":this.addTransientObserver(t.target);case"DOMNodeInserted":o=t.relatedNode;var a,c,u=t.target;"DOMNodeInserted"===t.type?(a=[u],c=[]):(a=[],c=[u]);var s=u.previousSibling,l=u.nextSibling;(i=_("childList",o)).addedNodes=a,i.removedNodes=c,i.previousSibling=s,i.nextSibling=l,d(o,(function(t){if(t.childList)return i}))}v=p=void 0}},n||(n=g),t.exports=n},7588:function(t){var n=function(t){"use strict";var n,e=Object.prototype,o=e.hasOwnProperty,r="function"==typeof Symbol?Symbol:{},i=r.iterator||"@@iterator",a=r.asyncIterator||"@@asyncIterator",c=r.toStringTag||"@@toStringTag";function u(t,n,e){return Object.defineProperty(t,n,{value:e,enumerable:!0,configurable:!0,writable:!0}),t[n]}try{u({},"")}catch(t){u=function(t,n,e){return t[n]=e}}function s(t,n,e,o){var r=n&&n.prototype instanceof g?n:g,i=Object.create(r.prototype),a=new I(o||[]);return i._invoke=function(t,n,e){var o=f;return function(r,i){if(o===v)throw new Error("Generator is already running");if(o===p){if("throw"===r)throw i;return $()}for(e.method=r,e.arg=i;;){var a=e.delegate;if(a){var c=x(a,e);if(c){if(c===h)continue;return c}}if("next"===e.method)e.sent=e._sent=e.arg;else if("throw"===e.method){if(o===f)throw o=p,e.arg;e.dispatchException(e.arg)}else"return"===e.method&&e.abrupt("return",e.arg);o=v;var u=l(t,n,e);if("normal"===u.type){if(o=e.done?p:d,u.arg===h)continue;return{value:u.arg,done:e.done}}"throw"===u.type&&(o=p,e.method="throw",e.arg=u.arg)}}}(t,e,a),i}function l(t,n,e){try{return{type:"normal",arg:t.call(n,e)}}catch(t){return{type:"throw",arg:t}}}t.wrap=s;var f="suspendedStart",d="suspendedYield",v="executing",p="completed",h={};function g(){}function m(){}function _(){}var b={};u(b,i,(function(){return this}));var y=Object.getPrototypeOf,w=y&&y(y(D([])));w&&w!==e&&o.call(w,i)&&(b=w);var E=_.prototype=g.prototype=Object.create(b);function L(t){["next","throw","return"].forEach((function(n){u(t,n,(function(t){return this._invoke(n,t)}))}))}function T(t,n){function e(r,i,a,c){var u=l(t[r],t,i);if("throw"!==u.type){var s=u.arg,f=s.value;return f&&"object"==typeof f&&o.call(f,"__await")?n.resolve(f.__await).then((function(t){e("next",t,a,c)}),(function(t){e("throw",t,a,c)})):n.resolve(f).then((function(t){s.value=t,a(s)}),(function(t){return e("throw",t,a,c)}))}c(u.arg)}var r;this._invoke=function(t,o){function i(){return new n((function(n,r){e(t,o,n,r)}))}return r=r?r.then(i,i):i()}}function x(t,e){var o=t.iterator[e.method];if(o===n){if(e.delegate=null,"throw"===e.method){if(t.iterator.return&&(e.method="return",e.arg=n,x(t,e),"throw"===e.method))return h;e.method="throw",e.arg=new TypeError("The iterator does not provide a 'throw' method")}return h}var r=l(o,t.iterator,e.arg);if("throw"===r.type)return e.method="throw",e.arg=r.arg,e.delegate=null,h;var i=r.arg;return i?i.done?(e[t.resultName]=i.value,e.next=t.nextLoc,"return"!==e.method&&(e.method="next",e.arg=n),e.delegate=null,h):i:(e.method="throw",e.arg=new TypeError("iterator result is not an object"),e.delegate=null,h)}function C(t){var n={tryLoc:t[0]};1 in t&&(n.catchLoc=t[1]),2 in t&&(n.finallyLoc=t[2],n.afterLoc=t[3]),this.tryEntries.push(n)}function O(t){var n=t.completion||{};n.type="normal",delete n.arg,t.completion=n}function I(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(C,this),this.reset(!0)}function D(t){if(t){var e=t[i];if(e)return e.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var r=-1,a=function e(){for(;++r<t.length;)if(o.call(t,r))return e.value=t[r],e.done=!1,e;return e.value=n,e.done=!0,e};return a.next=a}}return{next:$}}function $(){return{value:n,done:!0}}return m.prototype=_,u(E,"constructor",_),u(_,"constructor",m),m.displayName=u(_,c,"GeneratorFunction"),t.isGeneratorFunction=function(t){var n="function"==typeof t&&t.constructor;return!!n&&(n===m||"GeneratorFunction"===(n.displayName||n.name))},t.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,_):(t.__proto__=_,u(t,c,"GeneratorFunction")),t.prototype=Object.create(E),t},t.awrap=function(t){return{__await:t}},L(T.prototype),u(T.prototype,a,(function(){return this})),t.AsyncIterator=T,t.async=function(n,e,o,r,i){void 0===i&&(i=Promise);var a=new T(s(n,e,o,r),i);return t.isGeneratorFunction(e)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},L(E),u(E,c,"Generator"),u(E,i,(function(){return this})),u(E,"toString",(function(){return"[object Generator]"})),t.keys=function(t){var n=[];for(var e in t)n.push(e);return n.reverse(),function e(){for(;n.length;){var o=n.pop();if(o in t)return e.value=o,e.done=!1,e}return e.done=!0,e}},t.values=D,I.prototype={constructor:I,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=n,this.done=!1,this.delegate=null,this.method="next",this.arg=n,this.tryEntries.forEach(O),!t)for(var e in this)"t"===e.charAt(0)&&o.call(this,e)&&!isNaN(+e.slice(1))&&(this[e]=n)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var e=this;function r(o,r){return c.type="throw",c.arg=t,e.next=o,r&&(e.method="next",e.arg=n),!!r}for(var i=this.tryEntries.length-1;i>=0;--i){var a=this.tryEntries[i],c=a.completion;if("root"===a.tryLoc)return r("end");if(a.tryLoc<=this.prev){var u=o.call(a,"catchLoc"),s=o.call(a,"finallyLoc");if(u&&s){if(this.prev<a.catchLoc)return r(a.catchLoc,!0);if(this.prev<a.finallyLoc)return r(a.finallyLoc)}else if(u){if(this.prev<a.catchLoc)return r(a.catchLoc,!0)}else{if(!s)throw new Error("try statement without catch or finally");if(this.prev<a.finallyLoc)return r(a.finallyLoc)}}}},abrupt:function(t,n){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.tryLoc<=this.prev&&o.call(r,"finallyLoc")&&this.prev<r.finallyLoc){var i=r;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=n&&n<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=n,i?(this.method="next",this.next=i.finallyLoc,h):this.complete(a)},complete:function(t,n){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&n&&(this.next=n),h},finish:function(t){for(var n=this.tryEntries.length-1;n>=0;--n){var e=this.tryEntries[n];if(e.finallyLoc===t)return this.complete(e.completion,e.afterLoc),O(e),h}},catch:function(t){for(var n=this.tryEntries.length-1;n>=0;--n){var e=this.tryEntries[n];if(e.tryLoc===t){var o=e.completion;if("throw"===o.type){var r=o.arg;O(e)}return r}}throw new Error("illegal catch attempt")},delegateYield:function(t,e,o){return this.delegate={iterator:D(t),resultName:e,nextLoc:o},"next"===this.method&&(this.arg=n),h}},t}(t.exports);try{regeneratorRuntime=n}catch(t){"object"==typeof globalThis?globalThis.regeneratorRuntime=n:Function("r","regeneratorRuntime = r")(n)}},8702:function(t,n,e){"use strict";e.d(n,{Z:function(){return j}});var o=e(4296),r=e(6464),i=e(6881),a=e(2942),c=e(7003),u=e(3379),s=e.n(u),l=e(7795),f=e.n(l),d=e(569),v=e.n(d),p=e(3565),h=e.n(p),g=e(9216),m=e.n(g),_=e(4589),b=e.n(_),y=e(5313),w={};y.Z&&y.Z.locals&&(w.locals=y.Z.locals);var E,L=0,T={};T.styleTagTransform=b(),T.setAttributes=h(),T.insert=v().bind(null,"head"),T.domAPI=f(),T.insertStyleElement=m(),w.use=function(t){return T.options=t||{},L++||(E=s()(y.Z,T)),w},w.unuse=function(){L>0&&!--L&&(E(),E=null)};var x=w;function C(t){var n,e;return{c:function(){n=(0,a.bi5)("svg"),e=(0,a.bi5)("path"),(0,a.Ljt)(e,"d","M599.99999 832.000004h47.999999a24 24 0 0 0 23.999999-24V376.000013a24 24 0 0 0-23.999999-24h-47.999999a24 24 0 0 0-24 24v431.999991a24 24 0 0 0 24 24zM927.999983 160.000017h-164.819997l-67.999998-113.399998A95.999998 95.999998 0 0 0 612.819989 0.00002H411.179993a95.999998 95.999998 0 0 0-82.319998 46.599999L260.819996 160.000017H95.999999A31.999999 31.999999 0 0 0 64 192.000016v32a31.999999 31.999999 0 0 0 31.999999 31.999999h32v671.999987a95.999998 95.999998 0 0 0 95.999998 95.999998h575.999989a95.999998 95.999998 0 0 0 95.999998-95.999998V256.000015h31.999999a31.999999 31.999999 0 0 0 32-31.999999V192.000016a31.999999 31.999999 0 0 0-32-31.999999zM407.679993 101.820018A12 12 0 0 1 417.999993 96.000018h187.999996a12 12 0 0 1 10.3 5.82L651.219989 160.000017H372.779994zM799.999986 928.000002H223.999997V256.000015h575.999989z m-423.999992-95.999998h47.999999a24 24 0 0 0 24-24V376.000013a24 24 0 0 0-24-24h-47.999999a24 24 0 0 0-24 24v431.999991a24 24 0 0 0 24 24z"),(0,a.Ljt)(n,"class","vc-icon-delete"),(0,a.Ljt)(n,"viewBox","0 0 1024 1024"),(0,a.Ljt)(n,"width","200"),(0,a.Ljt)(n,"height","200")},m:function(t,o){(0,a.$Tr)(t,n,o),(0,a.R3I)(n,e)},d:function(t){t&&(0,a.ogt)(n)}}}function O(t){var n,e,o;return{c:function(){n=(0,a.bi5)("svg"),e=(0,a.bi5)("path"),o=(0,a.bi5)("path"),(0,a.Ljt)(e,"d","M874.154197 150.116875A511.970373 511.970373 0 1 0 1023.993986 511.991687a511.927744 511.927744 0 0 0-149.839789-361.874812z m-75.324866 648.382129A405.398688 405.398688 0 1 1 917.422301 511.991687a405.313431 405.313431 0 0 1-118.59297 286.507317z"),(0,a.Ljt)(o,"d","M725.039096 299.274605a54.351559 54.351559 0 0 0-76.731613 0l-135.431297 135.431297L377.274375 299.274605a54.436817 54.436817 0 0 0-76.944756 76.987385l135.388668 135.431297-135.388668 135.473925a54.436817 54.436817 0 0 0 76.944756 76.987385l135.388668-135.431297 135.431297 135.473926a54.436817 54.436817 0 0 0 76.731613-76.987385l-135.388668-135.473926 135.388668-135.431296a54.479445 54.479445 0 0 0 0.213143-77.030014z"),(0,a.Ljt)(n,"viewBox","0 0 1024 1024"),(0,a.Ljt)(n,"width","200"),(0,a.Ljt)(n,"height","200")},m:function(t,r){(0,a.$Tr)(t,n,r),(0,a.R3I)(n,e),(0,a.R3I)(n,o)},d:function(t){t&&(0,a.ogt)(n)}}}function I(t){var n,e;return{c:function(){n=(0,a.bi5)("svg"),e=(0,a.bi5)("path"),(0,a.Ljt)(e,"fill-rule","evenodd"),(0,a.Ljt)(e,"d","M5.75 1a.75.75 0 00-.75.75v3c0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75v-3a.75.75 0 00-.75-.75h-4.5zm.75 3V2.5h3V4h-3zm-2.874-.467a.75.75 0 00-.752-1.298A1.75 1.75 0 002 3.75v9.5c0 .966.784 1.75 1.75 1.75h8.5A1.75 1.75 0 0014 13.25v-9.5a1.75 1.75 0 00-.874-1.515.75.75 0 10-.752 1.298.25.25 0 01.126.217v9.5a.25.25 0 01-.25.25h-8.5a.25.25 0 01-.25-.25v-9.5a.25.25 0 01.126-.217z"),(0,a.Ljt)(n,"class","vc-icon-copy"),(0,a.Ljt)(n,"viewBox","0 0 16 16")},m:function(t,o){(0,a.$Tr)(t,n,o),(0,a.R3I)(n,e)},d:function(t){t&&(0,a.ogt)(n)}}}function D(t){var n,e;return{c:function(){n=(0,a.bi5)("svg"),e=(0,a.bi5)("path"),(0,a.Ljt)(e,"fill-rule","evenodd"),(0,a.Ljt)(e,"d","M13.78 4.22a.75.75 0 010 1.06l-7.25 7.25a.75.75 0 01-1.06 0L2.22 9.28a.75.75 0 011.06-1.06L6 10.94l6.72-6.72a.75.75 0 011.06 0z"),(0,a.Ljt)(n,"class","vc-icon-suc"),(0,a.Ljt)(n,"viewBox","0 0 16 16")},m:function(t,o){(0,a.$Tr)(t,n,o),(0,a.R3I)(n,e)},d:function(t){t&&(0,a.ogt)(n)}}}function $(t){var n,e,o;return{c:function(){n=(0,a.bi5)("svg"),e=(0,a.bi5)("path"),o=(0,a.bi5)("path"),(0,a.Ljt)(e,"d","M776.533333 1024 162.133333 1024C72.533333 1024 0 951.466667 0 861.866667L0 247.466667C0 157.866667 72.533333 85.333333 162.133333 85.333333L469.333333 85.333333c25.6 0 42.666667 17.066667 42.666667 42.666667s-17.066667 42.666667-42.666667 42.666667L162.133333 170.666667C119.466667 170.666667 85.333333 204.8 85.333333 247.466667l0 610.133333c0 42.666667 34.133333 76.8 76.8 76.8l610.133333 0c42.666667 0 76.8-34.133333 76.8-76.8L849.066667 554.666667c0-25.6 17.066667-42.666667 42.666667-42.666667s42.666667 17.066667 42.666667 42.666667l0 307.2C938.666667 951.466667 866.133333 1024 776.533333 1024z"),(0,a.Ljt)(o,"d","M256 810.666667c-12.8 0-21.333333-4.266667-29.866667-12.8C217.6 789.333333 213.333333 772.266667 213.333333 759.466667l42.666667-213.333333c0-8.533333 4.266667-17.066667 12.8-21.333333l512-512c17.066667-17.066667 42.666667-17.066667 59.733333 0l170.666667 170.666667c17.066667 17.066667 17.066667 42.666667 0 59.733333l-512 512c-4.266667 4.266667-12.8 8.533333-21.333333 12.8l-213.333333 42.666667C260.266667 810.666667 260.266667 810.666667 256 810.666667zM337.066667 576l-25.6 136.533333 136.533333-25.6L921.6 213.333333 810.666667 102.4 337.066667 576z"),(0,a.Ljt)(n,"class","vc-icon-edit"),(0,a.Ljt)(n,"viewBox","0 0 1024 1024"),(0,a.Ljt)(n,"width","200"),(0,a.Ljt)(n,"height","200")},m:function(t,r){(0,a.$Tr)(t,n,r),(0,a.R3I)(n,e),(0,a.R3I)(n,o)},d:function(t){t&&(0,a.ogt)(n)}}}function R(t){var n,e;return{c:function(){n=(0,a.bi5)("svg"),e=(0,a.bi5)("path"),(0,a.Ljt)(e,"d","M581.338005 987.646578c-2.867097 4.095853-4.573702 8.669555-8.191705 12.287558a83.214071 83.214071 0 0 1-60.959939 24.029001 83.214071 83.214071 0 0 1-61.028203-24.029001c-3.618003-3.618003-5.324608-8.191705-8.123441-12.15103L24.370323 569.050448a83.418864 83.418864 0 0 1 117.892289-117.89229l369.923749 369.92375L1308.829682 24.438587A83.418864 83.418864 0 0 1 1426.721971 142.194348L581.338005 987.646578z"),(0,a.Ljt)(n,"class","vc-icon-don"),(0,a.Ljt)(n,"viewBox","0 0 1501 1024"),(0,a.Ljt)(n,"width","200"),(0,a.Ljt)(n,"height","200")},m:function(t,o){(0,a.$Tr)(t,n,o),(0,a.R3I)(n,e)},d:function(t){t&&(0,a.ogt)(n)}}}function k(t){var n,e;return{c:function(){n=(0,a.bi5)("svg"),e=(0,a.bi5)("path"),(0,a.Ljt)(e,"d","M894.976 574.464q0 78.848-29.696 148.48t-81.408 123.392-121.856 88.064-151.04 41.472q-5.12 1.024-9.216 1.536t-9.216 0.512l-177.152 0q-17.408 0-34.304-6.144t-30.208-16.896-22.016-25.088-8.704-29.696 8.192-29.696 21.504-24.576 29.696-16.384 33.792-6.144l158.72 1.024q54.272 0 102.4-19.968t83.968-53.76 56.32-79.36 20.48-97.792q0-49.152-18.432-92.16t-50.688-76.8-75.264-54.784-93.184-26.112q-2.048 0-2.56 0.512t-2.56 0.512l-162.816 0 0 80.896q0 17.408-13.824 25.6t-44.544-10.24q-8.192-5.12-26.112-17.92t-41.984-30.208-50.688-36.864l-51.2-38.912q-15.36-12.288-26.624-22.016t-11.264-24.064q0-12.288 12.8-25.6t29.184-26.624q18.432-15.36 44.032-35.84t50.688-39.936 45.056-35.328 28.16-22.016q24.576-17.408 39.936-7.168t16.384 30.72l0 81.92 162.816 0q5.12 0 10.752 1.024t10.752 2.048q79.872 8.192 149.504 41.984t121.344 87.552 80.896 123.392 29.184 147.456z"),(0,a.Ljt)(n,"class","vc-icon-cancel"),(0,a.Ljt)(n,"viewBox","0 0 1024 1024"),(0,a.Ljt)(n,"width","200"),(0,a.Ljt)(n,"height","200")},m:function(t,o){(0,a.$Tr)(t,n,o),(0,a.R3I)(n,e)},d:function(t){t&&(0,a.ogt)(n)}}}function P(t){var n,e,o,r,i,c,u,s,l,f="delete"===t[0]&&C(),d="clear"===t[0]&&O(),v="copy"===t[0]&&I(),p="success"===t[0]&&D(),h="edit"===t[0]&&$(),g="done"===t[0]&&R(),m="cancel"===t[0]&&k();return{c:function(){n=(0,a.bGB)("i"),f&&f.c(),e=(0,a.DhX)(),d&&d.c(),o=(0,a.DhX)(),v&&v.c(),r=(0,a.DhX)(),p&&p.c(),i=(0,a.DhX)(),h&&h.c(),c=(0,a.DhX)(),g&&g.c(),u=(0,a.DhX)(),m&&m.c(),(0,a.Ljt)(n,"class","vc-icon")},m:function(_,b){(0,a.$Tr)(_,n,b),f&&f.m(n,null),(0,a.R3I)(n,e),d&&d.m(n,null),(0,a.R3I)(n,o),v&&v.m(n,null),(0,a.R3I)(n,r),p&&p.m(n,null),(0,a.R3I)(n,i),h&&h.m(n,null),(0,a.R3I)(n,c),g&&g.m(n,null),(0,a.R3I)(n,u),m&&m.m(n,null),s||(l=(0,a.oLt)(n,"click",t[1]),s=!0)},p:function(t,a){a[0];"delete"===t[0]?f||((f=C()).c(),f.m(n,e)):f&&(f.d(1),f=null),"clear"===t[0]?d||((d=O()).c(),d.m(n,o)):d&&(d.d(1),d=null),"copy"===t[0]?v||((v=I()).c(),v.m(n,r)):v&&(v.d(1),v=null),"success"===t[0]?p||((p=D()).c(),p.m(n,i)):p&&(p.d(1),p=null),"edit"===t[0]?h||((h=$()).c(),h.m(n,c)):h&&(h.d(1),h=null),"done"===t[0]?g||((g=R()).c(),g.m(n,u)):g&&(g.d(1),g=null),"cancel"===t[0]?m||((m=k()).c(),m.m(n,null)):m&&(m.d(1),m=null)},i:a.ZTd,o:a.ZTd,d:function(t){t&&(0,a.ogt)(n),f&&f.d(),d&&d.d(),v&&v.d(),p&&p.d(),h&&h.d(),g&&g.d(),m&&m.d(),s=!1,l()}}}function M(t,n,e){var o=n.name;return(0,c.H3)((function(){x.use()})),(0,c.ev)((function(){x.unuse()})),t.$$set=function(t){"name"in t&&e(0,o=t.name)},[o,function(n){a.cKT.call(this,t,n)}]}var S=function(t){function n(n){var e;return e=t.call(this)||this,(0,a.S1n)((0,r.Z)(e),n,M,P,a.N8,{name:0}),e}return(0,i.Z)(n,t),(0,o.Z)(n,[{key:"name",get:function(){return this.$$.ctx[0]},set:function(t){this.$$set({name:t}),(0,a.yl1)()}}]),n}(a.f_C),j=S},3903:function(__unused_webpack_module,__webpack_exports__,__webpack_require__){"use strict";var _babel_runtime_helpers_assertThisInitialized__WEBPACK_IMPORTED_MODULE_7__=__webpack_require__(6464),_babel_runtime_helpers_inheritsLoose__WEBPACK_IMPORTED_MODULE_6__=__webpack_require__(6881),svelte_internal__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__(2942),svelte__WEBPACK_IMPORTED_MODULE_1__=__webpack_require__(7003),_component_icon_icon_svelte__WEBPACK_IMPORTED_MODULE_2__=__webpack_require__(8702),_logTool__WEBPACK_IMPORTED_MODULE_5__=__webpack_require__(8665),_log_model__WEBPACK_IMPORTED_MODULE_3__=__webpack_require__(5629),_logCommand_less__WEBPACK_IMPORTED_MODULE_4__=__webpack_require__(3411);function get_each_context(t,n,e){var o=t.slice();return o[28]=n[e],o}function create_if_block_2(t){var n,e,o;return{c:function(){(n=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.bGB)("li")).textContent="Close",(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ljt)(n,"class","vc-cmd-prompted-hide")},m:function(r,i){(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.$Tr)(r,n,i),e||(o=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.oLt)(n,"click",t[5]),e=!0)},p:svelte_internal__WEBPACK_IMPORTED_MODULE_0__.ZTd,d:function(t){t&&(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.ogt)(n),e=!1,o()}}}function create_else_block(t){var n;return{c:function(){(n=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.bGB)("li")).textContent="No Prompted"},m:function(t,e){(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.$Tr)(t,n,e)},p:svelte_internal__WEBPACK_IMPORTED_MODULE_0__.ZTd,d:function(t){t&&(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.ogt)(n)}}}function create_each_block(t){var n,e,o,r,i=t[28].text+"";function a(){return t[14](t[28])}return{c:function(){n=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.bGB)("li"),e=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.fLW)(i)},m:function(t,i){(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.$Tr)(t,n,i),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.R3I)(n,e),o||(r=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.oLt)(n,"click",a),o=!0)},p:function(n,o){t=n,8&o&&i!==(i=t[28].text+"")&&(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.rTO)(e,i)},d:function(t){t&&(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.ogt)(n),o=!1,r()}}}function create_if_block_1(t){var n,e,o,r,i;return e=new _component_icon_icon_svelte__WEBPACK_IMPORTED_MODULE_2__.Z({props:{name:"clear"}}),{c:function(){n=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.bGB)("div"),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.YCL)(e.$$.fragment),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ljt)(n,"class","vc-cmd-clear-btn")},m:function(a,c){(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.$Tr)(a,n,c),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.yef)(e,n,null),o=!0,r||(i=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.oLt)(n,"click",(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.AT7)(t[17])),r=!0)},p:svelte_internal__WEBPACK_IMPORTED_MODULE_0__.ZTd,i:function(t){o||((0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ui)(e.$$.fragment,t),o=!0)},o:function(t){(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.etI)(e.$$.fragment,t),o=!1},d:function(t){t&&(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.ogt)(n),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.vpE)(e),r=!1,i()}}}function create_if_block(t){var n,e,o,r,i;return e=new _component_icon_icon_svelte__WEBPACK_IMPORTED_MODULE_2__.Z({props:{name:"clear"}}),{c:function(){n=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.bGB)("div"),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.YCL)(e.$$.fragment),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ljt)(n,"class","vc-cmd-clear-btn")},m:function(a,c){(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.$Tr)(a,n,c),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.yef)(e,n,null),o=!0,r||(i=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.oLt)(n,"click",(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.AT7)(t[19])),r=!0)},p:svelte_internal__WEBPACK_IMPORTED_MODULE_0__.ZTd,i:function(t){o||((0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ui)(e.$$.fragment,t),o=!0)},o:function(t){(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.etI)(e.$$.fragment,t),o=!1},d:function(t){t&&(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.ogt)(n),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.vpE)(e),r=!1,i()}}}function create_fragment(t){for(var n,e,o,r,i,a,c,u,s,l,f,d,v,p,h,g,m,_,b,y,w,E=t[3].length>0&&create_if_block_2(t),L=t[3],T=[],x=0;x<L.length;x+=1)T[x]=create_each_block(get_each_context(t,L,x));var C=null;L.length||(C=create_else_block(t));var O=t[1].length>0&&create_if_block_1(t),I=t[4].length>0&&create_if_block(t);return{c:function(){n=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.bGB)("form"),e=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.bGB)("ul"),E&&E.c(),o=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.DhX)();for(var b=0;b<T.length;b+=1)T[b].c();C&&C.c(),r=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.DhX)(),i=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.bGB)("div"),a=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.bGB)("textarea"),c=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.DhX)(),O&&O.c(),u=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.DhX)(),(s=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.bGB)("button")).textContent="OK",l=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.DhX)(),f=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.bGB)("form"),d=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.bGB)("ul"),v=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.DhX)(),p=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.bGB)("div"),h=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.bGB)("textarea"),g=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.DhX)(),I&&I.c(),m=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.DhX)(),(_=(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.bGB)("button")).textContent="Filter",(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ljt)(e,"class","vc-cmd-prompted"),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ljt)(e,"style",t[2]),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ljt)(a,"class","vc-cmd-input"),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ljt)(a,"placeholder","command..."),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ljt)(i,"class","vc-cmd-input-wrap"),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ljt)(s,"class","vc-cmd-btn"),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ljt)(s,"type","submit"),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ljt)(n,"class","vc-cmd"),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ljt)(d,"class","vc-cmd-prompted"),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ljt)(h,"class","vc-cmd-input"),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ljt)(h,"placeholder","filter..."),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ljt)(p,"class","vc-cmd-input-wrap"),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ljt)(_,"class","vc-cmd-btn"),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ljt)(_,"type","submit"),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ljt)(f,"class","vc-cmd vc-filter")},m:function(L,x){(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.$Tr)(L,n,x),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.R3I)(n,e),E&&E.m(e,null),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.R3I)(e,o);for(var D=0;D<T.length;D+=1)T[D].m(e,null);C&&C.m(e,null),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.R3I)(n,r),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.R3I)(n,i),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.R3I)(i,a),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.BmG)(a,t[1]),t[16](a),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.R3I)(i,c),O&&O.m(i,null),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.R3I)(n,u),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.R3I)(n,s),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.$Tr)(L,l,x),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.$Tr)(L,f,x),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.R3I)(f,d),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.R3I)(f,v),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.R3I)(f,p),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.R3I)(p,h),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.BmG)(h,t[4]),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.R3I)(p,g),I&&I.m(p,null),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.R3I)(f,m),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.R3I)(f,_),b=!0,y||(w=[(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.oLt)(a,"input",t[15]),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.oLt)(a,"keydown",t[10]),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.oLt)(a,"keyup",t[11]),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.oLt)(a,"focus",t[8]),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.oLt)(a,"blur",t[9]),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.oLt)(n,"submit",(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.AT7)(t[12])),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.oLt)(h,"input",t[18]),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.oLt)(f,"submit",(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.AT7)(t[13]))],y=!0)},p:function(t,n){var r=n[0];if(t[3].length>0?E?E.p(t,r):((E=create_if_block_2(t)).c(),E.m(e,o)):E&&(E.d(1),E=null),136&r){var c;for(L=t[3],c=0;c<L.length;c+=1){var u=get_each_context(t,L,c);T[c]?T[c].p(u,r):(T[c]=create_each_block(u),T[c].c(),T[c].m(e,null))}for(;c<T.length;c+=1)T[c].d(1);T.length=L.length,!L.length&&C?C.p(t,r):L.length?C&&(C.d(1),C=null):((C=create_else_block(t)).c(),C.m(e,null))}(!b||4&r)&&(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ljt)(e,"style",t[2]),2&r&&(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.BmG)(a,t[1]),t[1].length>0?O?(O.p(t,r),2&r&&(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ui)(O,1)):((O=create_if_block_1(t)).c(),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ui)(O,1),O.m(i,null)):O&&((0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.dvw)(),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.etI)(O,1,1,(function(){O=null})),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.gbL)()),16&r&&(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.BmG)(h,t[4]),t[4].length>0?I?(I.p(t,r),16&r&&(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ui)(I,1)):((I=create_if_block(t)).c(),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ui)(I,1),I.m(p,null)):I&&((0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.dvw)(),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.etI)(I,1,1,(function(){I=null})),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.gbL)())},i:function(t){b||((0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ui)(O),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.Ui)(I),b=!0)},o:function(t){(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.etI)(O),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.etI)(I),b=!1},d:function(e){e&&(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.ogt)(n),E&&E.d(),(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.RMB)(T,e),C&&C.d(),t[16](null),O&&O.d(),e&&(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.ogt)(l),e&&(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.ogt)(f),I&&I.d(),y=!1,(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.j7q)(w)}}}function instance($$self,$$props,$$invalidate){var module=_log_model__WEBPACK_IMPORTED_MODULE_3__.W.getSingleton(_log_model__WEBPACK_IMPORTED_MODULE_3__.W,"VConsoleLogModel"),cachedObjKeys={},dispatch=(0,svelte__WEBPACK_IMPORTED_MODULE_1__.x)(),cmdElement,cmdValue="",promptedStyle="",promptedList=[],filterValue="";(0,svelte__WEBPACK_IMPORTED_MODULE_1__.H3)((function(){_logCommand_less__WEBPACK_IMPORTED_MODULE_4__.Z.use()})),(0,svelte__WEBPACK_IMPORTED_MODULE_1__.ev)((function(){_logCommand_less__WEBPACK_IMPORTED_MODULE_4__.Z.unuse()}));var evalCommand=function(t){module.evalCommand(t)},moveCursorToPos=function(t,n){t.setSelectionRange&&setTimeout((function(){t.setSelectionRange(n,n)}),1)},clearPromptedList=function(){$$invalidate(2,promptedStyle="display: none;"),$$invalidate(3,promptedList=[])},updatePromptedList=function updatePromptedList(identifier){if(""!==cmdValue){identifier||(identifier=(0,_logTool__WEBPACK_IMPORTED_MODULE_5__.oj)(cmdValue));var objName="window",keyName=cmdValue;if("."!==identifier.front.text&&"["!==identifier.front.text||(objName=identifier.front.before,keyName=""!==identifier.back.text?identifier.back.before:identifier.front.after),keyName=keyName.replace(/(^['"]+)|(['"']+$)/g,""),!cachedObjKeys[objName])try{cachedObjKeys[objName]=Object.getOwnPropertyNames(eval("("+objName+")")).sort()}catch(t){}try{if(cachedObjKeys[objName])for(var i=0;i<cachedObjKeys[objName].length&&!(promptedList.length>=100);i++){var key=String(cachedObjKeys[objName][i]),keyPattern=new RegExp("^"+keyName,"i");if(keyPattern.test(key)){var completeCmd=objName;"."===identifier.front.text||""===identifier.front.text?completeCmd+="."+key:"["===identifier.front.text&&(completeCmd+="['"+key+"']"),promptedList.push({text:key,value:completeCmd})}}}catch(t){}if(promptedList.length>0){var m=Math.min(200,31*(promptedList.length+1));$$invalidate(2,promptedStyle="display: block; height: "+m+"px; margin-top: "+(-m-2)+"px;"),$$invalidate(3,promptedList)}else clearPromptedList()}else clearPromptedList()},autoCompleteBrackets=function(t,n){if(!(8===n||46===n)&&""===t.front.after)switch(t.front.text){case"[":return $$invalidate(1,cmdValue+="]"),void moveCursorToPos(cmdElement,cmdValue.length-1);case"(":return $$invalidate(1,cmdValue+=")"),void moveCursorToPos(cmdElement,cmdValue.length-1);case"{":return $$invalidate(1,cmdValue+="}"),void moveCursorToPos(cmdElement,cmdValue.length-1)}},dispatchFilterEvent=function(){dispatch("filterText",{filterText:filterValue})},onTapClearText=function(t){"cmd"===t?($$invalidate(1,cmdValue=""),clearPromptedList()):"filter"===t&&($$invalidate(4,filterValue=""),dispatchFilterEvent())},onTapPromptedItem=function onTapPromptedItem(item){var type="";try{type=eval("typeof "+item.value)}catch(t){}$$invalidate(1,cmdValue=item.value+("function"===type?"()":"")),clearPromptedList()},onCmdFocus=function(){updatePromptedList()},onCmdBlur=function(){},onCmdKeyDown=function(t){13===t.keyCode&&(t.preventDefault(),onCmdSubmit())},onCmdKeyUp=function(t){$$invalidate(3,promptedList=[]);var n=(0,_logTool__WEBPACK_IMPORTED_MODULE_5__.oj)(t.target.value);autoCompleteBrackets(n,t.keyCode),updatePromptedList(n)},onCmdSubmit=function(){""!==cmdValue&&evalCommand(cmdValue),clearPromptedList()},onFilterSubmit=function(t){dispatchFilterEvent()},click_handler=function(t){return onTapPromptedItem(t)};function textarea0_input_handler(){cmdValue=this.value,$$invalidate(1,cmdValue)}function textarea0_binding(t){svelte_internal__WEBPACK_IMPORTED_MODULE_0__.VnY[t?"unshift":"push"]((function(){$$invalidate(0,cmdElement=t)}))}var click_handler_1=function(){return onTapClearText("cmd")};function textarea1_input_handler(){filterValue=this.value,$$invalidate(4,filterValue)}var click_handler_2=function(){return onTapClearText("filter")};return[cmdElement,cmdValue,promptedStyle,promptedList,filterValue,clearPromptedList,onTapClearText,onTapPromptedItem,onCmdFocus,onCmdBlur,onCmdKeyDown,onCmdKeyUp,onCmdSubmit,onFilterSubmit,click_handler,textarea0_input_handler,textarea0_binding,click_handler_1,textarea1_input_handler,click_handler_2]}var LogCommand=function(t){function n(n){var e;return e=t.call(this)||this,(0,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.S1n)((0,_babel_runtime_helpers_assertThisInitialized__WEBPACK_IMPORTED_MODULE_7__.Z)(e),n,instance,create_fragment,svelte_internal__WEBPACK_IMPORTED_MODULE_0__.N8,{}),e}return(0,_babel_runtime_helpers_inheritsLoose__WEBPACK_IMPORTED_MODULE_6__.Z)(n,t),n}(svelte_internal__WEBPACK_IMPORTED_MODULE_0__.f_C);__webpack_exports__.Z=LogCommand},4687:function(t,n,e){"use strict";e.d(n,{x:function(){return r}});var o=e(3313),r=function(){var t=(0,o.fZ)({updateTime:0}),n=t.subscribe,e=t.set,r=t.update;return{subscribe:n,set:e,update:r,updateTime:function(){r((function(t){return t.updateTime=Date.now(),t}))}}}()},643:function(t,n,e){"use strict";e.d(n,{N:function(){return o}});var o=function(){function t(){this._onDataUpdateCallbacks=[]}return t.getSingleton=function(n,e){return e||(e=n.toString()),t.singleton[e]||(t.singleton[e]=new n),t.singleton[e]},t}();o.singleton={}},5103:function(t,n,e){"use strict";function o(t){var n=t>0?new Date(t):new Date,e=n.getDate()<10?"0"+n.getDate():n.getDate(),o=n.getMonth()<9?"0"+(n.getMonth()+1):n.getMonth()+1,r=n.getFullYear(),i=n.getHours()<10?"0"+n.getHours():n.getHours(),a=n.getMinutes()<10?"0"+n.getMinutes():n.getMinutes(),c=n.getSeconds()<10?"0"+n.getSeconds():n.getSeconds(),u=n.getMilliseconds()<10?"0"+n.getMilliseconds():n.getMilliseconds();return u<100&&(u="0"+u),{time:+n,year:r,month:o,day:e,hour:i,minute:a,second:c,millisecond:u}}function r(t){return"[object Number]"===Object.prototype.toString.call(t)}function i(t){return"bigint"==typeof t}function a(t){return"string"==typeof t}function c(t){return"[object Array]"===Object.prototype.toString.call(t)}function u(t){return"boolean"==typeof t}function s(t){return void 0===t}function l(t){return null===t}function f(t){return"symbol"==typeof t}function d(t){return!("[object Object]"!==Object.prototype.toString.call(t)&&(r(t)||i(t)||a(t)||u(t)||c(t)||l(t)||v(t)||s(t)||f(t)))}function v(t){return"function"==typeof t}function p(t){return"object"==typeof HTMLElement?t instanceof HTMLElement:t&&"object"==typeof t&&null!==t&&1===t.nodeType&&"string"==typeof t.nodeName}function h(t){var n=Object.prototype.toString.call(t);return"[object Window]"===n||"[object DOMWindow]"===n||"[object global]"===n}function g(t){return null!=t&&"string"!=typeof t&&"boolean"!=typeof t&&"number"!=typeof t&&"function"!=typeof t&&"symbol"!=typeof t&&"bigint"!=typeof t&&("undefined"!=typeof Symbol&&"function"==typeof t[Symbol.iterator])}function m(t){return Object.prototype.toString.call(t).replace(/\[object (.*)\]/,"$1")}e.d(n,{C4:function(){return i},DV:function(){return b},FJ:function(){return h},Ft:function(){return l},HD:function(){return a},H_:function(){return B},KL:function(){return O},Kn:function(){return d},MH:function(){return R},PO:function(){return y},QI:function(){return j},QK:function(){return k},TW:function(){return g},_3:function(){return o},_D:function(){return P},cF:function(){return S},hZ:function(){return C},hj:function(){return r},id:function(){return I},jn:function(){return u},kJ:function(){return c},kK:function(){return p},mf:function(){return v},o8:function(){return s},po:function(){return M},qr:function(){return $},qt:function(){return A},rE:function(){return L},yk:function(){return f},zl:function(){return m}});var _=/(function|class) ([^ \{\()}]{1,})[\(| ]/;function b(t){var n;if(null==t)return"";var e=_.exec((null==t||null==(n=t.constructor)?void 0:n.toString())||"");return e&&e.length>1?e[2]:""}function y(t){var n,e=Object.prototype.hasOwnProperty;if(!t||"object"!=typeof t||t.nodeType||h(t))return!1;try{if(t.constructor&&!e.call(t,"constructor")&&!e.call(t.constructor.prototype,"isPrototypeOf"))return!1}catch(t){return!1}for(n in t);return void 0===n||e.call(t,n)}var w=/[\n\t]/g,E=function(t){return{"\n":"\\n","\t":"\\t"}[t]};function L(t){return"string"!=typeof t?t:String(t).replace(w,E)}var T=function(t,n){void 0===n&&(n=0);var e="";return a(t)?(n>0&&(t=I(t,n)),e+='"'+L(t)+'"'):f(t)?e+=String(t).replace(/^Symbol\((.*)\)$/i,'Symbol("$1")'):v(t)?e+=(t.name||"function")+"()":i(t)?e+=String(t)+"n":e+=String(t),e},x=function t(n,e,o){if(void 0===o&&(o=0),d(n)||c(n))if(e.circularFinder(n)){var r="";if(c(n))r="(Circular Array)";else if(d(n)){var i;r="(Circular "+((null==(i=n.constructor)?void 0:i.name)||"Object")+")"}e.ret+=e.standardJSON?'"'+r+'"':r}else{var u="",s="";if(e.pretty){for(var l=0;l<=o;l++)u+="  ";s="\n"}var v="{",p="}";c(n)&&(v="[",p="]"),e.ret+=v+s;for(var h=R(n),g=0;g<h.length;g++){var m=h[g];e.ret+=u;try{c(n)||(d(m)||c(m)||f(m)?e.ret+=Object.prototype.toString.call(m):a(m)&&e.standardJSON?e.ret+='"'+m+'"':e.ret+=m,e.ret+=": ")}catch(t){continue}try{var _=n[m];if(c(_))e.maxDepth>-1&&o>=e.maxDepth?e.ret+="Array("+_.length+")":t(_,e,o+1);else if(d(_)){var b;if(e.maxDepth>-1&&o>=e.maxDepth)e.ret+=((null==(b=_.constructor)?void 0:b.name)||"Object")+" {}";else t(_,e,o+1)}else e.ret+=T(_,e.keyMaxLen)}catch(t){e.ret+=e.standardJSON?'"(PARSE_ERROR)"':"(PARSE_ERROR)"}if(e.keyMaxLen>0&&e.ret.length>=10*e.keyMaxLen){e.ret+=", (...)";break}g<h.length-1&&(e.ret+=", "),e.ret+=s}e.ret+=u.substring(0,u.length-2)+p}else e.ret+=T(n,e.keyMaxLen)};function C(t,n){void 0===n&&(n={maxDepth:-1,keyMaxLen:-1,pretty:!1,standardJSON:!1});var e,o=Object.assign({ret:"",maxDepth:-1,keyMaxLen:-1,pretty:!1,standardJSON:!1,circularFinder:(e=new WeakSet,function(t){if("object"==typeof t&&null!==t){if(e.has(t))return!0;e.add(t)}return!1})},n);return x(t,o),o.ret}function O(t){return t<=0?"":t>=1e6?(t/1e3/1e3).toFixed(1)+" MB":t>=1e3?(t/1e3).toFixed(1)+" KB":t+" B"}function I(t,n){return t.length>n&&(t=t.substring(0,n)+"...("+O(function(t){try{return encodeURI(t).split(/%(?:u[0-9A-F]{2})?[0-9A-F]{2}|./).length-1}catch(t){return 0}}(t))+")"),t}var D=function(t,n){return String(t).localeCompare(String(n),void 0,{numeric:!0,sensitivity:"base"})};function $(t){return t.sort(D)}function R(t){return d(t)||c(t)?Object.keys(t):[]}function k(t){var n=R(t),e=function(t){return d(t)||c(t)?Object.getOwnPropertyNames(t):[]}(t);return e.filter((function(t){return-1===n.indexOf(t)}))}function P(t){return d(t)||c(t)?Object.getOwnPropertySymbols(t):[]}function M(t,n){window.localStorage&&(t="vConsole_"+t,localStorage.setItem(t,n))}function S(t){if(window.localStorage)return t="vConsole_"+t,localStorage.getItem(t)}function j(t){return void 0===t&&(t=""),"__vc_"+t+Math.random().toString(36).substring(2,8)}function B(){return"undefined"!=typeof window&&!!window.__wxConfig&&!!window.wx&&!!window.__virtualDOM__}function A(t){if(B()&&"function"==typeof window.wx[t])try{for(var n,e=arguments.length,o=new Array(e>1?e-1:0),r=1;r<e;r++)o[r-1]=arguments[r];var i=(n=window.wx[t]).call.apply(n,[window.wx].concat(o));return i}catch(n){return void console.debug("[vConsole] Fail to call wx."+t+"():",n)}}},5629:function(t,n,e){"use strict";e.d(n,{W:function(){return p}});var o=e(8270),r=e(6881),i=e(5103),a=e(643),c=e(4687),u=e(8665),s=e(9923);function l(t,n){var e=Object.keys(t);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(t);n&&(o=o.filter((function(n){return Object.getOwnPropertyDescriptor(t,n).enumerable}))),e.push.apply(e,o)}return e}function f(t){for(var n=1;n<arguments.length;n++){var e=null!=arguments[n]?arguments[n]:{};n%2?l(Object(e),!0).forEach((function(n){(0,o.Z)(t,n,e[n])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(e)):l(Object(e)).forEach((function(n){Object.defineProperty(t,n,Object.getOwnPropertyDescriptor(e,n))}))}return t}function d(t,n){var e="undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(e)return(e=e.call(t)).next.bind(e);if(Array.isArray(t)||(e=function(t,n){if(!t)return;if("string"==typeof t)return v(t,n);var e=Object.prototype.toString.call(t).slice(8,-1);"Object"===e&&t.constructor&&(e=t.constructor.name);if("Map"===e||"Set"===e)return Array.from(t);if("Arguments"===e||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e))return v(t,n)}(t))||n&&t&&"number"==typeof t.length){e&&(t=e);var o=0;return function(){return o>=t.length?{done:!0}:{done:!1,value:t[o++]}}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}function v(t,n){(null==n||n>t.length)&&(n=t.length);for(var e=0,o=new Array(n);e<n;e++)o[e]=t[e];return o}var p=function(t){function n(){for(var n,e=arguments.length,o=new Array(e),r=0;r<e;r++)o[r]=arguments[r];return(n=t.call.apply(t,[this].concat(o))||this).LOG_METHODS=["log","info","warn","debug","error"],n.ADDED_LOG_PLUGIN_ID=[],n.maxLogNumber=1e3,n.logCounter=0,n.groupLevel=0,n.groupLabelCollapsedStack=[],n.pluginPattern=void 0,n.logQueue=[],n.flushLogScheduled=!1,n.origConsole={},n}(0,r.Z)(n,t);var e=n.prototype;return e.bindPlugin=function(t){return!(this.ADDED_LOG_PLUGIN_ID.indexOf(t)>-1)&&(0===this.ADDED_LOG_PLUGIN_ID.length&&this.mockConsole(),s.O.create(t),this.ADDED_LOG_PLUGIN_ID.push(t),this.pluginPattern=new RegExp("^\\[("+this.ADDED_LOG_PLUGIN_ID.join("|")+")\\]$","i"),!0)},e.unbindPlugin=function(t){var n=this.ADDED_LOG_PLUGIN_ID.indexOf(t);return-1!==n&&(this.ADDED_LOG_PLUGIN_ID.splice(n,1),s.O.delete(t),0===this.ADDED_LOG_PLUGIN_ID.length&&this.unmockConsole(),!0)},e.mockConsole=function(){var t=this;"function"!=typeof this.origConsole.log&&(window.console?(this.LOG_METHODS.map((function(n){t.origConsole[n]=window.console[n]})),this.origConsole.time=window.console.time,this.origConsole.timeEnd=window.console.timeEnd,this.origConsole.clear=window.console.clear,this.origConsole.group=window.console.group,this.origConsole.groupCollapsed=window.console.groupCollapsed,this.origConsole.groupEnd=window.console.groupEnd):window.console={},this._mockConsoleLog(),this._mockConsoleTime(),this._mockConsoleGroup(),this._mockConsoleClear(),window._vcOrigConsole=this.origConsole)},e._mockConsoleLog=function(){var t=this;this.LOG_METHODS.map((function(n){window.console[n]=function(){for(var e=arguments.length,o=new Array(e),r=0;r<e;r++)o[r]=arguments[r];t.addLog({type:n,origData:o||[]})}.bind(window.console)}))},e._mockConsoleTime=function(){var t=this,n={};window.console.time=function(t){void 0===t&&(t=""),n[t]=Date.now()}.bind(window.console),window.console.timeEnd=function(e){void 0===e&&(e="");var o=n[e],r=0;o&&(r=Date.now()-o,delete n[e]),t.addLog({type:"log",origData:[e+": "+r+"ms"]})}.bind(window.console)},e._mockConsoleGroup=function(){var t=this,n=function(n){return function(e){void 0===e&&(e="console.group");var o=Symbol(e);t.groupLabelCollapsedStack.push({label:o,collapsed:n}),t.addLog({type:"log",origData:[e],isGroupHeader:n?2:1,isGroupCollapsed:!1},{noOrig:!0}),t.groupLevel++,n?t.origConsole.groupCollapsed(e):t.origConsole.group(e)}.bind(window.console)};window.console.group=n(!1),window.console.groupCollapsed=n(!0),window.console.groupEnd=function(){t.groupLabelCollapsedStack.pop(),t.groupLevel=Math.max(0,t.groupLevel-1),t.origConsole.groupEnd()}.bind(window.console)},e._mockConsoleClear=function(){var t=this;window.console.clear=function(){t.resetGroup(),t.clearLog();for(var n=arguments.length,e=new Array(n),o=0;o<n;o++)e[o]=arguments[o];t.callOriginalConsole.apply(t,["clear"].concat(e))}.bind(window.console)},e.unmockConsole=function(){for(var t in this.origConsole)window.console[t]=this.origConsole[t],delete this.origConsole[t];window._vcOrigConsole&&delete window._vcOrigConsole},e.callOriginalConsole=function(t){if("function"==typeof this.origConsole[t]){for(var n=arguments.length,e=new Array(n>1?n-1:0),o=1;o<n;o++)e[o-1]=arguments[o];this.origConsole[t].apply(window.console,e)}},e.resetGroup=function(){for(;this.groupLevel>0;)console.groupEnd()},e.clearLog=function(){var t=s.O.getAll();for(var n in t)this.clearPluginLog(n)},e.clearPluginLog=function(t){var n=this.logQueue;this.logQueue=[];for(var e,o=d(n);!(e=o()).done;){var r=e.value;this._extractPluginIdByLog(r)!==t&&this.logQueue.push(r)}s.O.get(t).update((function(t){return t.logList.length=0,t})),c.x.updateTime()},e.addLog=function(t,n){void 0===t&&(t={type:"log",origData:[],isGroupHeader:0,isGroupCollapsed:!1});var e=this.groupLabelCollapsedStack[this.groupLabelCollapsedStack.length-2],o=this.groupLabelCollapsedStack[this.groupLabelCollapsedStack.length-1],r={_id:i.QI(),type:t.type,cmdType:null==n?void 0:n.cmdType,toggle:{},date:Date.now(),data:(0,u.b1)(t.origData||[]),repeated:0,groupLabel:null==o?void 0:o.label,groupLevel:this.groupLevel,groupHeader:t.isGroupHeader,groupCollapsed:t.isGroupHeader?!(null==e||!e.collapsed):!(null==o||!o.collapsed)};this._signalLog(r),null!=n&&n.noOrig||this.callOriginalConsole.apply(this,[t.type].concat(t.origData))},e.evalCommand=function(t){this.addLog({type:"log",origData:[t]},{cmdType:"input"});var n=void 0;try{n=eval.call(window,"("+t+")")}catch(e){try{n=eval.call(window,t)}catch(t){}}this.addLog({type:"log",origData:[n]},{cmdType:"output"})},e._signalLog=function(t){var n=this;this.flushLogScheduled||(this.flushLogScheduled=!0,window.requestAnimationFrame((function(){n.flushLogScheduled=!1,n._flushLogs()}))),this.logQueue.push(t)},e._flushLogs=function(){var t=this,n=this.logQueue;this.logQueue=[];for(var e,o={},r=d(n);!(e=r()).done;){var i=e.value,a=this._extractPluginIdByLog(i);(o[a]=o[a]||[]).push(i)}for(var u=function(n){var e=o[n];s.O.get(n).update((function(n){for(var o,r=[].concat(n.logList),i=d(e);!(o=i()).done;){var a=o.value;t._isRepeatedLog(r,a)?t._updateLastLogRepeated(r):r.push(a)}return{logList:r=t._limitLogListLength(r)}}))},l=0,f=Object.keys(o);l<f.length;l++){u(f[l])}c.x.updateTime()},e._extractPluginIdByLog=function(t){var n,e="default",o=null==(n=t.data[0])?void 0:n.origData;if(i.HD(o)){var r=o.match(this.pluginPattern);if(null!==r&&r.length>1){var a=r[1].toLowerCase();this.ADDED_LOG_PLUGIN_ID.indexOf(a)>-1&&(e=a,t.data.shift())}}return e},e._isRepeatedLog=function(t,n){var e=t[t.length-1];if(!e)return!1;var o=!1;if(n.type===e.type&&n.cmdType===e.cmdType&&n.data.length===e.data.length){o=!0;for(var r=0;r<n.data.length;r++)if(n.data[r].origData!==e.data[r].origData){o=!1;break}}return o},e._updateLastLogRepeated=function(t){var n=t[t.length-1],e=n.repeated?n.repeated+1:2;return t[t.length-1]=f(f({},n),{},{repeated:e}),t},e._limitLogListLength=function(t){var n=t.length,e=this.maxLogNumber;return n>e?t.slice(n-e,n):t},n}(a.N)},9923:function(t,n,e){"use strict";e.d(n,{O:function(){return r}});var o=e(3313),r=function(){function t(){}return t.create=function(t){return this.storeMap[t]||(this.storeMap[t]=(0,o.fZ)({logList:[]})),this.storeMap[t]},t.delete=function(t){this.storeMap[t]&&delete this.storeMap[t]},t.get=function(t){return this.storeMap[t]},t.getRaw=function(t){return(0,o.U2)(this.storeMap[t])},t.getAll=function(){return this.storeMap},t}();r.storeMap={}},8665:function(t,n,e){"use strict";e.d(n,{HX:function(){return l},LH:function(){return i},Tg:function(){return v},b1:function(){return d},oj:function(){return s}});var o=e(5103),r=function(t){var n=o.hZ(t,{maxDepth:0}),e=n.substring(0,36),r=o.DV(t);return n.length>36&&(e+="..."),r=o.rE(r+" "+e)},i=function(t,n){void 0===n&&(n=!0);var e="undefined",i=t;return t instanceof v?(e="uninvocatable",i="(...)"):o.kJ(t)?(e="array",i=r(t)):o.Kn(t)?(e="object",i=r(t)):o.HD(t)?(e="string",i=o.rE(t),n&&(i='"'+i+'"')):o.hj(t)?(e="number",i=String(t)):o.C4(t)?(e="bigint",i=String(t)+"n"):o.jn(t)?(e="boolean",i=String(t)):o.Ft(t)?(e="null",i="null"):o.o8(t)?(e="undefined",i="undefined"):o.mf(t)?(e="function",i=(t.name||"function")+"()"):o.yk(t)&&(e="symbol",i=String(t)),{text:i,valueType:e}},a=[".","[","(","{","}"],c=["]",")","}"],u=function(t,n,e){void 0===e&&(e=0);for(var o={text:"",pos:-1,before:"",after:""},r=t.length-1;r>=e;r--){var i=n.indexOf(t[r]);if(i>-1){o.text=n[i],o.pos=r,o.before=t.substring(e,r),o.after=t.substring(r+1,t.length);break}}return o},s=function(t){var n=u(t,a,0);return{front:n,back:u(t,c,n.pos+1)}},l=function(t,n){if(""===n)return!0;for(var e=0;e<t.data.length;e++){if("string"===typeof t.data[e].origData&&t.data[e].origData.indexOf(n)>-1)return!0}return!1},f=/(\%[csdo] )|( \%[csdo])/g,d=function(t){if(f.lastIndex=0,o.HD(t[0])&&f.test(t[0])){for(var n,e=[].concat(t),r=e.shift().split(f).filter((function(t){return void 0!==t&&""!==t})),i=e,a=[],c=!1,u="";r.length>0;){var s=r.shift();if(/ ?\%c ?/.test(s)?i.length>0?"string"!=typeof(u=i.shift())&&(u=""):(n=s,u="",c=!0):/ ?\%[sd] ?/.test(s)?(n=i.length>0?o.Kn(i[0])?o.DV(i.shift()):String(i.shift()):s,c=!0):/ ?\%o ?/.test(s)?(n=i.length>0?i.shift():s,c=!0):(n=s,c=!0),c){var l={origData:n};u&&(l.style=u),a.push(l),c=!1,n=void 0,u=""}}for(var d=0;d<i.length;d++)a.push({origData:i[d]});return a}for(var v=[],p=0;p<t.length;p++)v.push({origData:t[p]});return v},v=function(){}},5313:function(t,n,e){"use strict";var o=e(6738),r=e.n(o),i=e(7705),a=e.n(i)()(r());a.push([t.id,".vc-icon {\n  word-break: normal;\n  white-space: normal;\n  overflow: visible;\n}\n.vc-icon svg {\n  fill: var(--VC-FG-2);\n  height: 1em;\n  width: 1em;\n  vertical-align: -0.11em;\n}\n.vc-icon .vc-icon-delete {\n  vertical-align: -0.11em;\n}\n.vc-icon .vc-icon-copy {\n  height: 1.1em;\n  width: 1.1em;\n  vertical-align: -0.16em;\n}\n.vc-icon .vc-icon-suc {\n  fill: var(--VC-TEXTGREEN);\n  height: 1.1em;\n  width: 1.1em;\n  vertical-align: -0.16em;\n}\n",""]),n.Z=a},1142:function(t,n,e){"use strict";var o=e(6738),r=e.n(o),i=e(7705),a=e.n(i)()(r());a.push([t.id,".vc-scroller-viewport {\n  position: relative;\n  overflow: hidden;\n  height: 100%;\n}\n.vc-scroller-contents {\n  min-height: 100%;\n  will-change: transform;\n}\n.vc-scroller-items {\n  will-change: height;\n  position: relative;\n}\n.vc-scroller-item {\n  display: none;\n  position: absolute;\n  left: 0;\n  right: 0;\n}\n.vc-scroller-viewport.static .vc-scroller-item {\n  display: block;\n  position: static;\n}\n.vc-scroller-scrollbar-track {\n  width: 4px;\n  position: absolute;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  padding: 1px;\n}\n.vc-scroller-scrollbar-thumb {\n  position: relative;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.5);\n  border-radius: 999px;\n}\n",""]),n.Z=a},3283:function(t,n,e){"use strict";var o=e(6738),r=e.n(o),i=e(7705),a=e.n(i)()(r());a.push([t.id,'#__vconsole {\n  --VC-BG-0: #ededed;\n  --VC-BG-1: #f7f7f7;\n  --VC-BG-2: #fff;\n  --VC-BG-3: #f7f7f7;\n  --VC-BG-4: #4c4c4c;\n  --VC-BG-5: #fff;\n  --VC-BG-6: rgba(0, 0, 0, 0.1);\n  --VC-FG-0: rgba(0, 0, 0, 0.9);\n  --VC-FG-HALF: rgba(0, 0, 0, 0.9);\n  --VC-FG-1: rgba(0, 0, 0, 0.5);\n  --VC-FG-2: rgba(0, 0, 0, 0.3);\n  --VC-FG-3: rgba(0, 0, 0, 0.1);\n  --VC-RED: #fa5151;\n  --VC-ORANGE: #fa9d3b;\n  --VC-YELLOW: #ffc300;\n  --VC-GREEN: #91d300;\n  --VC-LIGHTGREEN: #95ec69;\n  --VC-BRAND: #07c160;\n  --VC-BLUE: #10aeff;\n  --VC-INDIGO: #1485ee;\n  --VC-PURPLE: #6467f0;\n  --VC-LINK: #576b95;\n  --VC-TEXTGREEN: #06ae56;\n  --VC-FG: black;\n  --VC-BG: white;\n  --VC-BG-COLOR-ACTIVE: #ececec;\n  --VC-WARN-BG: #fff3cc;\n  --VC-WARN-BORDER: #ffe799;\n  --VC-ERROR-BG: #fedcdc;\n  --VC-ERROR-BORDER: #fdb9b9;\n  --VC-DOM-TAG-NAME-COLOR: #881280;\n  --VC-DOM-ATTRIBUTE-NAME-COLOR: #994500;\n  --VC-DOM-ATTRIBUTE-VALUE-COLOR: #1a1aa6;\n  --VC-CODE-KEY-FG: #881391;\n  --VC-CODE-PRIVATE-KEY-FG: #cfa1d3;\n  --VC-CODE-FUNC-FG: #0d22aa;\n  --VC-CODE-NUMBER-FG: #1c00cf;\n  --VC-CODE-STR-FG: #c41a16;\n  --VC-CODE-NULL-FG: #808080;\n  color: var(--VC-FG-0);\n  font-size: 13px;\n  font-family: Helvetica Neue, Helvetica, Arial, sans-serif;\n  -webkit-user-select: auto;\n  /* global */\n}\n#__vconsole .vc-max-height {\n  max-height: 19.23076923em;\n}\n#__vconsole .vc-max-height-line {\n  max-height: 6.30769231em;\n}\n#__vconsole .vc-min-height {\n  min-height: 3.07692308em;\n}\n#__vconsole dd,\n#__vconsole dl,\n#__vconsole pre {\n  margin: 0;\n}\n#__vconsole pre {\n  white-space: pre-wrap;\n}\n#__vconsole i {\n  font-style: normal;\n}\n.vc-table {\n  height: 100%;\n}\n.vc-table .vc-table-row {\n  line-height: 1.5;\n  display: -webkit-box;\n  display: -webkit-flex;\n  display: -moz-box;\n  display: -ms-flexbox;\n  display: flex;\n  -webkit-box-orient: horizontal;\n  -webkit-box-direction: normal;\n  -webkit-flex-direction: row;\n  -moz-box-orient: horizontal;\n  -moz-box-direction: normal;\n  -ms-flex-direction: row;\n  flex-direction: row;\n  -webkit-flex-wrap: wrap;\n  -ms-flex-wrap: wrap;\n  flex-wrap: wrap;\n  overflow: hidden;\n  border-bottom: 1px solid var(--VC-FG-3);\n}\n.vc-table .vc-table-row.vc-left-border {\n  border-left: 1px solid var(--VC-FG-3);\n}\n.vc-table .vc-table-row-icon {\n  margin-left: 4px;\n}\n.vc-table .vc-table-col {\n  -webkit-box-flex: 1;\n  -webkit-flex: 1;\n  -moz-box-flex: 1;\n  -ms-flex: 1;\n  flex: 1;\n  padding: 0.23076923em 0.30769231em;\n  border-left: 1px solid var(--VC-FG-3);\n  overflow: auto;\n}\n.vc-table .vc-table-col:first-child {\n  border: none;\n}\n.vc-table .vc-table-col-value {\n  white-space: pre-wrap;\n  word-break: break-word;\n  /*white-space: nowrap;\n    text-overflow: ellipsis;*/\n  -webkit-overflow-scrolling: touch;\n}\n.vc-table .vc-small .vc-table-col {\n  padding: 0 0.30769231em;\n  font-size: 0.92307692em;\n}\n.vc-table .vc-table-col-2 {\n  -webkit-box-flex: 2;\n  -webkit-flex: 2;\n  -moz-box-flex: 2;\n  -ms-flex: 2;\n  flex: 2;\n}\n.vc-table .vc-table-col-3 {\n  -webkit-box-flex: 3;\n  -webkit-flex: 3;\n  -moz-box-flex: 3;\n  -ms-flex: 3;\n  flex: 3;\n}\n.vc-table .vc-table-col-4 {\n  -webkit-box-flex: 4;\n  -webkit-flex: 4;\n  -moz-box-flex: 4;\n  -ms-flex: 4;\n  flex: 4;\n}\n.vc-table .vc-table-col-5 {\n  -webkit-box-flex: 5;\n  -webkit-flex: 5;\n  -moz-box-flex: 5;\n  -ms-flex: 5;\n  flex: 5;\n}\n.vc-table .vc-table-col-6 {\n  -webkit-box-flex: 6;\n  -webkit-flex: 6;\n  -moz-box-flex: 6;\n  -ms-flex: 6;\n  flex: 6;\n}\n.vc-table .vc-table-row-error {\n  border-color: var(--VC-ERROR-BORDER);\n  background-color: var(--VC-ERROR-BG);\n}\n.vc-table .vc-table-row-error .vc-table-col {\n  color: var(--VC-RED);\n  border-color: var(--VC-ERROR-BORDER);\n}\n.vc-table .vc-table-col-title {\n  font-weight: bold;\n}\n.vc-table .vc-table-action {\n  display: flex;\n  justify-content: space-evenly;\n}\n.vc-table .vc-table-action .vc-icon {\n  flex: 1;\n  text-align: center;\n  display: block;\n}\n.vc-table .vc-table-action .vc-icon:hover {\n  background: var(--VC-BG-3);\n}\n.vc-table .vc-table-action .vc-icon:active {\n  background: var(--VC-BG-1);\n}\n.vc-table .vc-table-input {\n  width: 100%;\n  border: none;\n  color: var(--VC-FG-0);\n  background-color: var(--VC-BG-6);\n  height: 3.53846154em;\n}\n.vc-table .vc-table-input:focus {\n  background-color: var(--VC-FG-2);\n}\n@media (prefers-color-scheme: dark) {\n  #__vconsole:not([data-theme="light"]) {\n    --VC-BG-0: #191919;\n    --VC-BG-1: #1f1f1f;\n    --VC-BG-2: #232323;\n    --VC-BG-3: #2f2f2f;\n    --VC-BG-4: #606060;\n    --VC-BG-5: #2c2c2c;\n    --VC-BG-6: rgba(255, 255, 255, 0.2);\n    --VC-FG-0: rgba(255, 255, 255, 0.8);\n    --VC-FG-HALF: rgba(255, 255, 255, 0.6);\n    --VC-FG-1: rgba(255, 255, 255, 0.5);\n    --VC-FG-2: rgba(255, 255, 255, 0.3);\n    --VC-FG-3: rgba(255, 255, 255, 0.05);\n    --VC-RED: #fa5151;\n    --VC-ORANGE: #c87d2f;\n    --VC-YELLOW: #cc9c00;\n    --VC-GREEN: #74a800;\n    --VC-LIGHTGREEN: #28b561;\n    --VC-BRAND: #07c160;\n    --VC-BLUE: #10aeff;\n    --VC-INDIGO: #1196ff;\n    --VC-PURPLE: #8183ff;\n    --VC-LINK: #7d90a9;\n    --VC-TEXTGREEN: #259c5c;\n    --VC-FG: white;\n    --VC-BG: black;\n    --VC-BG-COLOR-ACTIVE: #282828;\n    --VC-WARN-BG: #332700;\n    --VC-WARN-BORDER: #664e00;\n    --VC-ERROR-BG: #321010;\n    --VC-ERROR-BORDER: #642020;\n    --VC-DOM-TAG-NAME-COLOR: #5DB0D7;\n    --VC-DOM-ATTRIBUTE-NAME-COLOR: #9BBBDC;\n    --VC-DOM-ATTRIBUTE-VALUE-COLOR: #f29766;\n    --VC-CODE-KEY-FG: #e36eec;\n    --VC-CODE-PRIVATE-KEY-FG: #f4c5f7;\n    --VC-CODE-FUNC-FG: #556af2;\n    --VC-CODE-NUMBER-FG: #9980ff;\n    --VC-CODE-STR-FG: #e93f3b;\n    --VC-CODE-NULL-FG: #808080;\n  }\n}\n#__vconsole[data-theme="dark"] {\n  --VC-BG-0: #191919;\n  --VC-BG-1: #1f1f1f;\n  --VC-BG-2: #232323;\n  --VC-BG-3: #2f2f2f;\n  --VC-BG-4: #606060;\n  --VC-BG-5: #2c2c2c;\n  --VC-BG-6: rgba(255, 255, 255, 0.2);\n  --VC-FG-0: rgba(255, 255, 255, 0.8);\n  --VC-FG-HALF: rgba(255, 255, 255, 0.6);\n  --VC-FG-1: rgba(255, 255, 255, 0.5);\n  --VC-FG-2: rgba(255, 255, 255, 0.3);\n  --VC-FG-3: rgba(255, 255, 255, 0.05);\n  --VC-RED: #fa5151;\n  --VC-ORANGE: #c87d2f;\n  --VC-YELLOW: #cc9c00;\n  --VC-GREEN: #74a800;\n  --VC-LIGHTGREEN: #28b561;\n  --VC-BRAND: #07c160;\n  --VC-BLUE: #10aeff;\n  --VC-INDIGO: #1196ff;\n  --VC-PURPLE: #8183ff;\n  --VC-LINK: #7d90a9;\n  --VC-TEXTGREEN: #259c5c;\n  --VC-FG: white;\n  --VC-BG: black;\n  --VC-BG-COLOR-ACTIVE: #282828;\n  --VC-WARN-BG: #332700;\n  --VC-WARN-BORDER: #664e00;\n  --VC-ERROR-BG: #321010;\n  --VC-ERROR-BORDER: #642020;\n  --VC-DOM-TAG-NAME-COLOR: #5DB0D7;\n  --VC-DOM-ATTRIBUTE-NAME-COLOR: #9BBBDC;\n  --VC-DOM-ATTRIBUTE-VALUE-COLOR: #f29766;\n  --VC-CODE-KEY-FG: #e36eec;\n  --VC-CODE-PRIVATE-KEY-FG: #f4c5f7;\n  --VC-CODE-FUNC-FG: #556af2;\n  --VC-CODE-NUMBER-FG: #9980ff;\n  --VC-CODE-STR-FG: #e93f3b;\n  --VC-CODE-NULL-FG: #808080;\n}\n.vc-tabbar {\n  border-bottom: 1px solid var(--VC-FG-3);\n  overflow-x: auto;\n  height: 3em;\n  width: auto;\n  white-space: nowrap;\n}\n.vc-tabbar .vc-tab {\n  display: inline-block;\n  line-height: 3em;\n  padding: 0 1.15384615em;\n  border-right: 1px solid var(--VC-FG-3);\n  text-decoration: none;\n  color: var(--VC-FG-0);\n  -webkit-tap-highlight-color: transparent;\n  -webkit-touch-callout: none;\n}\n.vc-tabbar .vc-tab:active {\n  background-color: rgba(0, 0, 0, 0.15);\n}\n.vc-tabbar .vc-tab.vc-actived {\n  background-color: var(--VC-BG-1);\n}\n.vc-toolbar {\n  border-top: 1px solid var(--VC-FG-3);\n  line-height: 3em;\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  display: -webkit-box;\n  display: -webkit-flex;\n  display: -moz-box;\n  display: -ms-flexbox;\n  display: flex;\n  -webkit-box-orient: horizontal;\n  -webkit-box-direction: normal;\n  -webkit-flex-direction: row;\n  -moz-box-orient: horizontal;\n  -moz-box-direction: normal;\n  -ms-flex-direction: row;\n  flex-direction: row;\n}\n.vc-toolbar .vc-tool {\n  display: none;\n  font-style: normal;\n  text-decoration: none;\n  color: var(--VC-FG-0);\n  width: 50%;\n  -webkit-box-flex: 1;\n  -webkit-flex: 1;\n  -moz-box-flex: 1;\n  -ms-flex: 1;\n  flex: 1;\n  text-align: center;\n  position: relative;\n  -webkit-touch-callout: none;\n}\n.vc-toolbar .vc-tool.vc-toggle,\n.vc-toolbar .vc-tool.vc-global-tool {\n  display: block;\n}\n.vc-toolbar .vc-tool:active {\n  background-color: rgba(0, 0, 0, 0.15);\n}\n.vc-toolbar .vc-tool:after {\n  content: " ";\n  position: absolute;\n  top: 0.53846154em;\n  bottom: 0.53846154em;\n  right: 0;\n  border-left: 1px solid var(--VC-FG-3);\n}\n.vc-toolbar .vc-tool-last:after {\n  border: none;\n}\n.vc-topbar {\n  background-color: var(--VC-BG-1);\n  display: -webkit-box;\n  display: -webkit-flex;\n  display: -moz-box;\n  display: -ms-flexbox;\n  display: flex;\n  -webkit-box-orient: horizontal;\n  -webkit-box-direction: normal;\n  -webkit-flex-direction: row;\n  -moz-box-orient: horizontal;\n  -moz-box-direction: normal;\n  -ms-flex-direction: row;\n  flex-direction: row;\n  -webkit-flex-wrap: wrap;\n  -ms-flex-wrap: wrap;\n  flex-wrap: wrap;\n  width: 100%;\n}\n.vc-topbar .vc-toptab {\n  display: none;\n  -webkit-box-flex: 1;\n  -webkit-flex: 1;\n  -moz-box-flex: 1;\n  -ms-flex: 1;\n  flex: 1;\n  line-height: 2.30769231em;\n  padding: 0 1.15384615em;\n  border-bottom: 1px solid var(--VC-FG-3);\n  text-decoration: none;\n  text-align: center;\n  color: var(--VC-FG-0);\n  -webkit-tap-highlight-color: transparent;\n  -webkit-touch-callout: none;\n}\n.vc-topbar .vc-toptab.vc-toggle {\n  display: block;\n}\n.vc-topbar .vc-toptab:active {\n  background-color: rgba(0, 0, 0, 0.15);\n}\n.vc-topbar .vc-toptab.vc-actived {\n  border-bottom: 1px solid var(--VC-INDIGO);\n}\n.vc-mask {\n  display: none;\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0);\n  z-index: 10001;\n  -webkit-transition: background 0.3s;\n  transition: background 0.3s;\n  -webkit-tap-highlight-color: transparent;\n  overflow-y: scroll;\n}\n.vc-panel {\n  display: none;\n  position: fixed;\n  min-height: 85%;\n  left: 0;\n  right: 0;\n  bottom: -100%;\n  z-index: 10002;\n  background-color: var(--VC-BG-0);\n  transition: bottom 0.3s;\n}\n.vc-toggle .vc-switch {\n  display: none;\n}\n.vc-toggle .vc-mask {\n  background: rgba(0, 0, 0, 0.6);\n  display: block;\n}\n.vc-toggle .vc-panel {\n  bottom: 0;\n}\n.vc-content {\n  background-color: var(--VC-BG-2);\n  overflow-x: hidden;\n  overflow-y: auto;\n  position: absolute;\n  top: 3.07692308em;\n  left: 0;\n  right: 0;\n  bottom: 3.07692308em;\n  -webkit-overflow-scrolling: touch;\n  margin-bottom: constant(safe-area-inset-bottom);\n  margin-bottom: env(safe-area-inset-bottom);\n}\n.vc-content.vc-has-topbar {\n  top: 5.46153846em;\n}\n.vc-plugin-box {\n  display: none;\n  position: relative;\n  min-height: 100%;\n}\n.vc-plugin-box.vc-fixed-height {\n  height: 100%;\n}\n.vc-plugin-box.vc-actived {\n  display: block;\n}\n.vc-plugin-content {\n  display: flex;\n  width: 100%;\n  height: 100%;\n  overflow-y: auto;\n  flex-direction: column;\n  -webkit-tap-highlight-color: transparent;\n}\n.vc-plugin-content:empty:before {\n  content: "Empty";\n  color: var(--VC-FG-1);\n  position: absolute;\n  top: 45%;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  font-size: 1.15384615em;\n  text-align: center;\n}\n.vc-plugin-empty {\n  color: var(--VC-FG-1);\n  font-size: 1.15384615em;\n  height: 100%;\n  width: 100%;\n  padding: 1.15384615em 0;\n  text-align: center;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n}\n@supports (bottom: constant(safe-area-inset-bottom)) or (bottom: env(safe-area-inset-bottom)) {\n  .vc-toolbar,\n  .vc-switch {\n    bottom: constant(safe-area-inset-bottom);\n    bottom: env(safe-area-inset-bottom);\n  }\n}\n',""]),n.Z=a},7558:function(t,n,e){"use strict";var o=e(6738),r=e.n(o),i=e(7705),a=e.n(i)()(r());a.push([t.id,".vc-switch {\n  display: block;\n  position: fixed;\n  right: 0.76923077em;\n  bottom: 0.76923077em;\n  color: #FFF;\n  background-color: var(--VC-BRAND);\n  line-height: 1;\n  font-size: 1.07692308em;\n  padding: 0.61538462em 1.23076923em;\n  z-index: 10000;\n  border-radius: 0.30769231em;\n  box-shadow: 0 0 0.61538462em rgba(0, 0, 0, 0.4);\n}\n",""]),n.Z=a},5670:function(t,n,e){"use strict";var o=e(6738),r=e.n(o),i=e(7705),a=e.n(i)()(r());a.push([t.id,'/* color */\n.vcelm-node {\n  color: var(--VC-DOM-TAG-NAME-COLOR);\n}\n.vcelm-k {\n  color: var(--VC-DOM-ATTRIBUTE-NAME-COLOR);\n}\n.vcelm-v {\n  color: var(--VC-DOM-ATTRIBUTE-VALUE-COLOR);\n}\n.vcelm-l.vc-actived > .vcelm-node {\n  background-color: var(--VC-FG-3);\n}\n/* layout */\n.vcelm-l {\n  padding-left: 8px;\n  position: relative;\n  word-wrap: break-word;\n  line-height: 1.2;\n}\n/*.vcelm-l.vcelm-noc {\n  padding-left: 0;\n}*/\n.vcelm-l .vcelm-node:active {\n  background-color: var(--VC-BG-COLOR-ACTIVE);\n}\n.vcelm-l.vcelm-noc .vcelm-node:active {\n  background-color: transparent;\n}\n.vcelm-t {\n  white-space: pre-wrap;\n  word-wrap: break-word;\n}\n/* level */\n/* arrow */\n.vcelm-l:before {\n  content: "";\n  display: block;\n  position: absolute;\n  top: 6px;\n  left: 3px;\n  width: 0;\n  height: 0;\n  border: transparent solid 3px;\n  border-left-color: var(--VC-FG-1);\n}\n.vcelm-l.vc-toggle:before {\n  display: block;\n  top: 6px;\n  left: 0;\n  border-top-color: var(--VC-FG-1);\n  border-left-color: transparent;\n}\n.vcelm-l.vcelm-noc:before {\n  display: none;\n}\n',""]),n.Z=a},3327:function(t,n,e){"use strict";var o=e(6738),r=e.n(o),i=e(7705),a=e.n(i)()(r());a.push([t.id,"",""]),n.Z=a},1130:function(t,n,e){"use strict";var o=e(6738),r=e.n(o),i=e(7705),a=e.n(i)()(r());a.push([t.id,".vc-cmd {\n  height: 3.07692308em;\n  border-top: 1px solid var(--VC-FG-3);\n  display: flex;\n  flex-direction: row;\n}\n.vc-cmd.vc-filter {\n  bottom: 0;\n}\n.vc-cmd-input-wrap {\n  display: flex;\n  align-items: center;\n  flex: 1;\n  position: relative;\n  height: 2.15384615em;\n  padding: 0.46153846em 0.61538462em;\n}\n.vc-cmd-input {\n  width: 100%;\n  border: none;\n  resize: none;\n  outline: none;\n  padding: 0;\n  font-size: 0.92307692em;\n  background-color: transparent;\n  color: var(--VC-FG-0);\n}\n.vc-cmd-input::-webkit-input-placeholder {\n  line-height: 2.15384615em;\n}\n.vc-cmd-btn {\n  width: 3.07692308em;\n  border: none;\n  background-color: var(--VC-BG-0);\n  color: var(--VC-FG-0);\n  outline: none;\n  -webkit-touch-callout: none;\n  font-size: 1em;\n}\n.vc-cmd-clear-btn {\n  flex: 1 3.07692308em;\n  text-align: center;\n  line-height: 3.07692308em;\n}\n.vc-cmd-btn:active,\n.vc-cmd-clear-btn:active {\n  background-color: var(--VC-BG-COLOR-ACTIVE);\n}\n.vc-cmd-prompted {\n  position: absolute;\n  left: 0.46153846em;\n  right: 0.46153846em;\n  background-color: var(--VC-BG-3);\n  border: 1px solid var(--VC-FG-3);\n  overflow-x: scroll;\n  display: none;\n}\n.vc-cmd-prompted li {\n  list-style: none;\n  line-height: 30px;\n  padding: 0 0.46153846em;\n  border-bottom: 1px solid var(--VC-FG-3);\n}\n.vc-cmd-prompted li:active {\n  background-color: var(--VC-BG-COLOR-ACTIVE);\n}\n.vc-cmd-prompted-hide {\n  text-align: center;\n}\n",""]),n.Z=a},7147:function(t,n,e){"use strict";var o=e(6738),r=e.n(o),i=e(7705),a=e.n(i)()(r());a.push([t.id,'.vc-log-row {\n  margin: 0;\n  padding: 0.46153846em 0.61538462em;\n  overflow: hidden;\n  line-height: 1.3;\n  border-bottom: 1px solid var(--VC-FG-3);\n  word-break: break-word;\n  position: relative;\n  display: flex;\n}\n.vc-log-info {\n  color: var(--VC-PURPLE);\n}\n.vc-log-debug {\n  color: var(--VC-YELLOW);\n}\n.vc-log-warn {\n  color: var(--VC-ORANGE);\n  border-color: var(--VC-WARN-BORDER);\n  background-color: var(--VC-WARN-BG);\n}\n.vc-log-error {\n  color: var(--VC-RED);\n  border-color: var(--VC-ERROR-BORDER);\n  background-color: var(--VC-ERROR-BG);\n}\n.vc-logrow-icon {\n  margin-left: auto;\n}\n.vc-log-padding {\n  width: 1.53846154em;\n  border-left: 1px solid var(--VC-FG-3);\n}\n.vc-log-group .vc-log-content {\n  font-weight: bold;\n}\n.vc-log-group-toggle {\n  padding-left: 0.76923077em;\n}\n.vc-log-group-toggle {\n  display: block;\n  font-style: italic;\n  padding-left: 0.76923077em;\n  position: relative;\n}\n.vc-log-group-toggle:active {\n  background-color: var(--VC-BG-COLOR-ACTIVE);\n}\n.vc-log-group > .vc-log-group-toggle::before {\n  content: "";\n  position: absolute;\n  top: 0.30769231em;\n  left: 0.15384615em;\n  width: 0;\n  height: 0;\n  border: transparent solid 0.30769231em;\n  border-left-color: var(--VC-FG-1);\n}\n.vc-log-group.vc-toggle > .vc-log-group-toggle::before {\n  top: 0.46153846em;\n  left: 0;\n  border-top-color: var(--VC-FG-1);\n  border-left-color: transparent;\n}\n.vc-log-time {\n  width: 6.15384615em;\n  color: #777;\n}\n.vc-log-repeat i {\n  margin-right: 0.30769231em;\n  padding: 0 6.5px;\n  color: #D7E0EF;\n  background-color: #42597F;\n  border-radius: 8.66666667px;\n}\n.vc-log-error .vc-log-repeat i {\n  color: #901818;\n  background-color: var(--VC-RED);\n}\n.vc-log-warn .vc-log-repeat i {\n  color: #987D20;\n  background-color: #F4BD02;\n}\n.vc-log-content {\n  flex: 1;\n}\n.vc-log-input,\n.vc-log-output {\n  padding-left: 0.92307692em;\n}\n.vc-log-input:before,\n.vc-log-output:before {\n  content: "›";\n  position: absolute;\n  top: 0.15384615em;\n  left: 0;\n  font-size: 1.23076923em;\n  color: #6A5ACD;\n}\n.vc-log-output:before {\n  content: "‹";\n}\n',""]),n.Z=a},1237:function(t,n,e){"use strict";var o=e(6738),r=e.n(o),i=e(7705),a=e.n(i)()(r());a.push([t.id,'.vc-log-tree {\n  display: block;\n  overflow: auto;\n  position: relative;\n  -webkit-overflow-scrolling: touch;\n}\n.vc-log-tree-node {\n  display: block;\n  font-style: italic;\n  padding-left: 0.76923077em;\n  position: relative;\n}\n.vc-log-tree.vc-is-tree > .vc-log-tree-node:active {\n  background-color: var(--VC-BG-COLOR-ACTIVE);\n}\n.vc-log-tree.vc-is-tree > .vc-log-tree-node::before {\n  content: "";\n  position: absolute;\n  top: 0.30769231em;\n  left: 0.15384615em;\n  width: 0;\n  height: 0;\n  border: transparent solid 0.30769231em;\n  border-left-color: var(--VC-FG-1);\n}\n.vc-log-tree.vc-is-tree.vc-toggle > .vc-log-tree-node::before {\n  top: 0.46153846em;\n  left: 0;\n  border-top-color: var(--VC-FG-1);\n  border-left-color: transparent;\n}\n.vc-log-tree-child {\n  margin-left: 0.76923077em;\n}\n.vc-log-tree-loadmore {\n  text-decoration: underline;\n  padding-left: 1.84615385em;\n  position: relative;\n  color: var(--VC-CODE-FUNC-FG);\n}\n.vc-log-tree-loadmore::before {\n  content: "››";\n  position: absolute;\n  top: -0.15384615em;\n  left: 0.76923077em;\n  font-size: 1.23076923em;\n  color: var(--VC-CODE-FUNC-FG);\n}\n.vc-log-tree-loadmore:active {\n  background-color: var(--VC-BG-COLOR-ACTIVE);\n}\n',""]),n.Z=a},845:function(t,n,e){"use strict";var o=e(6738),r=e.n(o),i=e(7705),a=e.n(i)()(r());a.push([t.id,".vc-log-key {\n  color: var(--VC-CODE-KEY-FG);\n}\n.vc-log-key-private {\n  color: var(--VC-CODE-PRIVATE-KEY-FG);\n}\n.vc-log-val {\n  white-space: pre-line;\n}\n.vc-log-val-function {\n  color: var(--VC-CODE-FUNC-FG);\n  font-style: italic !important;\n}\n.vc-log-val-bigint {\n  color: var(--VC-CODE-FUNC-FG);\n}\n.vc-log-val-number,\n.vc-log-val-boolean {\n  color: var(--VC-CODE-NUMBER-FG);\n}\n.vc-log-val-string {\n  white-space: pre-wrap;\n}\n.vc-log-val-string.vc-log-val-haskey {\n  color: var(--VC-CODE-STR-FG);\n  white-space: normal;\n}\n.vc-log-val-null,\n.vc-log-val-undefined,\n.vc-log-val-uninvocatable {\n  color: var(--VC-CODE-NULL-FG);\n}\n.vc-log-val-symbol {\n  color: var(--VC-CODE-STR-FG);\n}\n",""]),n.Z=a},8747:function(t,n,e){"use strict";var o=e(6738),r=e.n(o),i=e(7705),a=e.n(i)()(r());a.push([t.id,".vc-group .vc-group-preview {\n  -webkit-touch-callout: none;\n}\n.vc-group .vc-group-preview:active {\n  background-color: var(--VC-BG-COLOR-ACTIVE);\n}\n.vc-group .vc-group-detail {\n  display: none;\n  padding: 0 0 0.76923077em 1.53846154em;\n  border-bottom: 1px solid var(--VC-FG-3);\n}\n.vc-group.vc-actived .vc-group-detail {\n  display: block;\n  background-color: var(--VC-BG-1);\n}\n.vc-group.vc-actived .vc-table-row {\n  background-color: var(--VC-BG-2);\n}\n.vc-group.vc-actived .vc-group-preview {\n  background-color: var(--VC-BG-1);\n}\n",""]),n.Z=a},3411:function(t,n,e){"use strict";var o=e(3379),r=e.n(o),i=e(7795),a=e.n(i),c=e(569),u=e.n(c),s=e(3565),l=e.n(s),f=e(9216),d=e.n(f),v=e(4589),p=e.n(v),h=e(1130),g={};h.Z&&h.Z.locals&&(g.locals=h.Z.locals);var m,_=0,b={};b.styleTagTransform=p(),b.setAttributes=l(),b.insert=u().bind(null,"head"),b.domAPI=a(),b.insertStyleElement=d(),g.use=function(t){return b.options=t||{},_++||(m=r()(h.Z,b)),g},g.unuse=function(){_>0&&!--_&&(m(),m=null)},n.Z=g},3379:function(t){"use strict";var n=[];function e(t){for(var e=-1,o=0;o<n.length;o++)if(n[o].identifier===t){e=o;break}return e}function o(t,o){for(var i={},a=[],c=0;c<t.length;c++){var u=t[c],s=o.base?u[0]+o.base:u[0],l=i[s]||0,f="".concat(s," ").concat(l);i[s]=l+1;var d=e(f),v={css:u[1],media:u[2],sourceMap:u[3],supports:u[4],layer:u[5]};if(-1!==d)n[d].references++,n[d].updater(v);else{var p=r(v,o);o.byIndex=c,n.splice(c,0,{identifier:f,updater:p,references:1})}a.push(f)}return a}function r(t,n){var e=n.domAPI(n);e.update(t);return function(n){if(n){if(n.css===t.css&&n.media===t.media&&n.sourceMap===t.sourceMap&&n.supports===t.supports&&n.layer===t.layer)return;e.update(t=n)}else e.remove()}}t.exports=function(t,r){var i=o(t=t||[],r=r||{});return function(t){t=t||[];for(var a=0;a<i.length;a++){var c=e(i[a]);n[c].references--}for(var u=o(t,r),s=0;s<i.length;s++){var l=e(i[s]);0===n[l].references&&(n[l].updater(),n.splice(l,1))}i=u}}},569:function(t){"use strict";var n={};t.exports=function(t,e){var o=function(t){if(void 0===n[t]){var e=document.querySelector(t);if(window.HTMLIFrameElement&&e instanceof window.HTMLIFrameElement)try{e=e.contentDocument.head}catch(t){e=null}n[t]=e}return n[t]}(t);if(!o)throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");o.appendChild(e)}},9216:function(t){"use strict";t.exports=function(t){var n=document.createElement("style");return t.setAttributes(n,t.attributes),t.insert(n,t.options),n}},3565:function(t,n,e){"use strict";t.exports=function(t){var n=e.nc;n&&t.setAttribute("nonce",n)}},7795:function(t){"use strict";t.exports=function(t){var n=t.insertStyleElement(t);return{update:function(e){!function(t,n,e){var o="";e.supports&&(o+="@supports (".concat(e.supports,") {")),e.media&&(o+="@media ".concat(e.media," {"));var r=void 0!==e.layer;r&&(o+="@layer".concat(e.layer.length>0?" ".concat(e.layer):""," {")),o+=e.css,r&&(o+="}"),e.media&&(o+="}"),e.supports&&(o+="}");var i=e.sourceMap;i&&"undefined"!=typeof btoa&&(o+="\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(i))))," */")),n.styleTagTransform(o,t,n.options)}(n,t,e)},remove:function(){!function(t){if(null===t.parentNode)return!1;t.parentNode.removeChild(t)}(n)}}}},4589:function(t){"use strict";t.exports=function(t,n){if(n.styleSheet)n.styleSheet.cssText=t;else{for(;n.firstChild;)n.removeChild(n.firstChild);n.appendChild(document.createTextNode(t))}}},6464:function(t,n,e){"use strict";function o(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}e.d(n,{Z:function(){return o}})},4296:function(t,n,e){"use strict";function o(t,n){for(var e=0;e<n.length;e++){var o=n[e];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(t,o.key,o)}}function r(t,n,e){return n&&o(t.prototype,n),e&&o(t,e),Object.defineProperty(t,"prototype",{writable:!1}),t}e.d(n,{Z:function(){return r}})},8270:function(t,n,e){"use strict";function o(t,n,e){return n in t?Object.defineProperty(t,n,{value:e,enumerable:!0,configurable:!0,writable:!0}):t[n]=e,t}e.d(n,{Z:function(){return o}})},6881:function(t,n,e){"use strict";e.d(n,{Z:function(){return r}});var o=e(2717);function r(t,n){t.prototype=Object.create(n.prototype),t.prototype.constructor=t,(0,o.Z)(t,n)}},2717:function(t,n,e){"use strict";function o(t,n){return o=Object.setPrototypeOf||function(t,n){return t.__proto__=n,t},o(t,n)}e.d(n,{Z:function(){return o}})},7003:function(t,n,e){"use strict";e.d(n,{H3:function(){return o.H3E},ev:function(){return o.evW},x:function(){return o.xa3}});var o=e(2942)},2942:function(t,n,e){"use strict";function o(t){return o=Object.setPrototypeOf?Object.getPrototypeOf:function(t){return t.__proto__||Object.getPrototypeOf(t)},o(t)}e.d(n,{f_C:function(){return Ct},hjT:function(){return at},R3I:function(){return O},Ljt:function(){return U},akz:function(){return yt},VnY:function(){return Q},cKT:function(){return Y},gbL:function(){return pt},FIv:function(){return b},XGm:function(){return x},xa3:function(){return z},YCL:function(){return wt},nuO:function(){return y},vpE:function(){return Lt},RMB:function(){return $},ogt:function(){return D},bGB:function(){return R},cSb:function(){return S},yl1:function(){return st},VOJ:function(){return T},u2N:function(){return E},$XI:function(){return _},lig:function(){return mt},dvw:function(){return vt},S1n:function(){return xt},$Tr:function(){return I},sBU:function(){return v},oLt:function(){return j},yef:function(){return Et},ZTd:function(){return s},AqN:function(){return h},evW:function(){return X},H3E:function(){return q},cly:function(){return _t},AT7:function(){return B},j7q:function(){return d},N8:function(){return p},rTO:function(){return G},BmG:function(){return N},fxP:function(){return C},czc:function(){return V},DhX:function(){return M},XET:function(){return A},LdU:function(){return m},bi5:function(){return k},fLW:function(){return P},VHj:function(){return W},Ui:function(){return ht},etI:function(){return gt},GQg:function(){return bt},kmG:function(){return L}});var r=e(2717);function i(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch(t){return!1}}function a(t,n,e){return a=i()?Reflect.construct:function(t,n,e){var o=[null];o.push.apply(o,n);var i=new(Function.bind.apply(t,o));return e&&(0,r.Z)(i,e.prototype),i},a.apply(null,arguments)}function c(t){var n="function"==typeof Map?new Map:void 0;return c=function(t){if(null===t||(e=t,-1===Function.toString.call(e).indexOf("[native code]")))return t;var e;if("function"!=typeof t)throw new TypeError("Super expression must either be null or a function");if(void 0!==n){if(n.has(t))return n.get(t);n.set(t,i)}function i(){return a(t,arguments,o(this).constructor)}return i.prototype=Object.create(t.prototype,{constructor:{value:i,enumerable:!1,writable:!0,configurable:!0}}),(0,r.Z)(i,t)},c(t)}var u=e(6881);function s(){}function l(t){return t()}function f(){return Object.create(null)}function d(t){t.forEach(l)}function v(t){return"function"==typeof t}function p(t,n){return t!=t?n==n:t!==n||t&&"object"==typeof t||"function"==typeof t}function h(t,n){return t!=t?n==n:t!==n}function g(t){return 0===Object.keys(t).length}function m(t){if(null==t)return s;for(var n=arguments.length,e=new Array(n>1?n-1:0),o=1;o<n;o++)e[o-1]=arguments[o];var r=t.subscribe.apply(t,e);return r.unsubscribe?function(){return r.unsubscribe()}:r}function _(t){var n;return m(t,(function(t){return n=t}))(),n}function b(t,n,e){t.$$.on_destroy.push(m(n,e))}function y(t,n,e,o){if(t){var r=w(t,n,e,o);return t[0](r)}}function w(t,n,e,o){return t[1]&&o?function(t,n){for(var e in n)t[e]=n[e];return t}(e.ctx.slice(),t[1](o(n))):e.ctx}function E(t,n,e,o){if(t[2]&&o){var r=t[2](o(e));if(void 0===n.dirty)return r;if("object"==typeof r){for(var i=[],a=Math.max(n.dirty.length,r.length),c=0;c<a;c+=1)i[c]=n.dirty[c]|r[c];return i}return n.dirty|r}return n.dirty}function L(t,n,e,o,r,i){if(r){var a=w(n,e,o,i);t.p(a,r)}}function T(t){if(t.ctx.length>32){for(var n=[],e=t.ctx.length/32,o=0;o<e;o++)n[o]=-1;return n}return-1}function x(t){var n={};for(var e in t)n[e]=!0;return n}function C(t,n,e){return t.set(e),n}new Set;function O(t,n){t.appendChild(n)}function I(t,n,e){t.insertBefore(n,e||null)}function D(t){t.parentNode.removeChild(t)}function $(t,n){for(var e=0;e<t.length;e+=1)t[e]&&t[e].d(n)}function R(t){return document.createElement(t)}function k(t){return document.createElementNS("http://www.w3.org/2000/svg",t)}function P(t){return document.createTextNode(t)}function M(){return P(" ")}function S(){return P("")}function j(t,n,e,o){return t.addEventListener(n,e,o),function(){return t.removeEventListener(n,e,o)}}function B(t){return function(n){return n.preventDefault(),t.call(this,n)}}function A(t){return function(n){return n.stopPropagation(),t.call(this,n)}}function U(t,n,e){null==e?t.removeAttribute(n):t.getAttribute(n)!==e&&t.setAttribute(n,e)}function G(t,n){n=""+n,t.wholeText!==n&&(t.data=n)}function N(t,n){t.value=null==n?"":n}function V(t,n,e,o){null===e?t.style.removeProperty(n):t.style.setProperty(n,e,o?"important":"")}function W(t,n,e){t.classList[e?"add":"remove"](n)}function K(t,n,e){void 0===e&&(e=!1);var o=document.createEvent("CustomEvent");return o.initCustomEvent(t,e,!1,n),o}var H;new Map;function F(t){H=t}function Z(){if(!H)throw new Error("Function called outside component initialization");return H}function q(t){Z().$$.on_mount.push(t)}function X(t){Z().$$.on_destroy.push(t)}function z(){var t=Z();return function(n,e){var o=t.$$.callbacks[n];if(o){var r=K(n,e);o.slice().forEach((function(n){n.call(t,r)}))}}}function Y(t,n){var e=this,o=t.$$.callbacks[n.type];o&&o.slice().forEach((function(t){return t.call(e,n)}))}var J=[],Q=[],tt=[],nt=[],et=Promise.resolve(),ot=!1;function rt(){ot||(ot=!0,et.then(st))}function it(t){tt.push(t)}function at(t){nt.push(t)}var ct=new Set,ut=0;function st(){var t=H;do{for(;ut<J.length;){var n=J[ut];ut++,F(n),lt(n.$$)}for(F(null),J.length=0,ut=0;Q.length;)Q.pop()();for(var e=0;e<tt.length;e+=1){var o=tt[e];ct.has(o)||(ct.add(o),o())}tt.length=0}while(J.length);for(;nt.length;)nt.pop()();ot=!1,ct.clear(),F(t)}function lt(t){if(null!==t.fragment){t.update(),d(t.before_update);var n=t.dirty;t.dirty=[-1],t.fragment&&t.fragment.p(t.ctx,n),t.after_update.forEach(it)}}var ft,dt=new Set;function vt(){ft={r:0,c:[],p:ft}}function pt(){ft.r||d(ft.c),ft=ft.p}function ht(t,n){t&&t.i&&(dt.delete(t),t.i(n))}function gt(t,n,e,o){if(t&&t.o){if(dt.has(t))return;dt.add(t),ft.c.push((function(){dt.delete(t),o&&(e&&t.d(1),o())})),t.o(n)}}var mt="undefined"!=typeof window?window:"undefined"!=typeof globalThis?globalThis:global;function _t(t,n){gt(t,1,1,(function(){n.delete(t.key)}))}function bt(t,n,e,o,r,i,a,c,u,s,l,f){for(var d=t.length,v=i.length,p=d,h={};p--;)h[t[p].key]=p;var g=[],m=new Map,_=new Map;for(p=v;p--;){var b=f(r,i,p),y=e(b),w=a.get(y);w?o&&w.p(b,n):(w=s(y,b)).c(),m.set(y,g[p]=w),y in h&&_.set(y,Math.abs(p-h[y]))}var E=new Set,L=new Set;function T(t){ht(t,1),t.m(c,l),a.set(t.key,t),l=t.first,v--}for(;d&&v;){var x=g[v-1],C=t[d-1],O=x.key,I=C.key;x===C?(l=x.first,d--,v--):m.has(I)?!a.has(O)||E.has(O)?T(x):L.has(I)?d--:_.get(O)>_.get(I)?(L.add(O),T(x)):(E.add(I),d--):(u(C,a),d--)}for(;d--;){var D=t[d];m.has(D.key)||u(D,a)}for(;v;)T(g[v-1]);return g}new Set(["allowfullscreen","allowpaymentrequest","async","autofocus","autoplay","checked","controls","default","defer","disabled","formnovalidate","hidden","ismap","loop","multiple","muted","nomodule","novalidate","open","playsinline","readonly","required","reversed","selected"]);function yt(t,n,e){var o=t.$$.props[n];void 0!==o&&(t.$$.bound[o]=e,e(t.$$.ctx[o]))}function wt(t){t&&t.c()}function Et(t,n,e,o){var r=t.$$,i=r.fragment,a=r.on_mount,c=r.on_destroy,u=r.after_update;i&&i.m(n,e),o||it((function(){var n=a.map(l).filter(v);c?c.push.apply(c,n):d(n),t.$$.on_mount=[]})),u.forEach(it)}function Lt(t,n){var e=t.$$;null!==e.fragment&&(d(e.on_destroy),e.fragment&&e.fragment.d(n),e.on_destroy=e.fragment=null,e.ctx=[])}function Tt(t,n){-1===t.$$.dirty[0]&&(J.push(t),rt(),t.$$.dirty.fill(0)),t.$$.dirty[n/31|0]|=1<<n%31}function xt(t,n,e,o,r,i,a,c){void 0===c&&(c=[-1]);var u=H;F(t);var l=t.$$={fragment:null,ctx:null,props:i,update:s,not_equal:r,bound:f(),on_mount:[],on_destroy:[],on_disconnect:[],before_update:[],after_update:[],context:new Map(n.context||(u?u.$$.context:[])),callbacks:f(),dirty:c,skip_bound:!1,root:n.target||u.$$.root};a&&a(l.root);var v,p=!1;if(l.ctx=e?e(t,n.props||{},(function(n,e){var o=!(arguments.length<=2)&&arguments.length-2?arguments.length<=2?void 0:arguments[2]:e;return l.ctx&&r(l.ctx[n],l.ctx[n]=o)&&(!l.skip_bound&&l.bound[n]&&l.bound[n](o),p&&Tt(t,n)),e})):[],l.update(),p=!0,d(l.before_update),l.fragment=!!o&&o(l.ctx),n.target){if(n.hydrate){!0;var h=(v=n.target,Array.from(v.childNodes));l.fragment&&l.fragment.l(h),h.forEach(D)}else l.fragment&&l.fragment.c();n.intro&&ht(t.$$.fragment),Et(t,n.target,n.anchor,n.customElement),!1,st()}F(u)}"function"==typeof HTMLElement&&HTMLElement;var Ct=function(){function t(){}var n=t.prototype;return n.$destroy=function(){Lt(this,1),this.$destroy=s},n.$on=function(t,n){var e=this.$$.callbacks[t]||(this.$$.callbacks[t]=[]);return e.push(n),function(){var t=e.indexOf(n);-1!==t&&e.splice(t,1)}},n.$set=function(t){this.$$set&&!g(t)&&(this.$$.skip_bound=!0,this.$$set(t),this.$$.skip_bound=!1)},t}()},3313:function(t,n,e){"use strict";e.d(n,{U2:function(){return o.$XI},fZ:function(){return c}});var o=e(2942);function r(t,n){var e="undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(e)return(e=e.call(t)).next.bind(e);if(Array.isArray(t)||(e=function(t,n){if(!t)return;if("string"==typeof t)return i(t,n);var e=Object.prototype.toString.call(t).slice(8,-1);"Object"===e&&t.constructor&&(e=t.constructor.name);if("Map"===e||"Set"===e)return Array.from(t);if("Arguments"===e||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e))return i(t,n)}(t))||n&&t&&"number"==typeof t.length){e&&(t=e);var o=0;return function(){return o>=t.length?{done:!0}:{done:!1,value:t[o++]}}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}function i(t,n){(null==n||n>t.length)&&(n=t.length);for(var e=0,o=new Array(n);e<n;e++)o[e]=t[e];return o}var a=[];function c(t,n){var e;void 0===n&&(n=o.ZTd);var i=new Set;function c(n){if((0,o.N8)(t,n)&&(t=n,e)){for(var c,u=!a.length,s=r(i);!(c=s()).done;){var l=c.value;l[1](),a.push(l,t)}if(u){for(var f=0;f<a.length;f+=2)a[f][0](a[f+1]);a.length=0}}}return{set:c,update:function(n){c(n(t))},subscribe:function(r,a){void 0===a&&(a=o.ZTd);var u=[r,a];return i.add(u),1===i.size&&(e=n(c)||o.ZTd),r(t),function(){i.delete(u),0===i.size&&(e(),e=null)}}}}}},__webpack_module_cache__={};function __webpack_require__(t){var n=__webpack_module_cache__[t];if(void 0!==n)return n.exports;var e=__webpack_module_cache__[t]={id:t,exports:{}};return __webpack_modules__[t](e,e.exports,__webpack_require__),e.exports}__webpack_require__.n=function(t){var n=t&&t.__esModule?function(){return t.default}:function(){return t};return __webpack_require__.d(n,{a:n}),n},__webpack_require__.d=function(t,n){for(var e in n)__webpack_require__.o(n,e)&&!__webpack_require__.o(t,e)&&Object.defineProperty(t,e,{enumerable:!0,get:n[e]})},__webpack_require__.g=function(){if("object"==typeof globalThis)return globalThis;try{return this||new Function("return this")()}catch(t){if("object"==typeof window)return window}}(),__webpack_require__.o=function(t,n){return Object.prototype.hasOwnProperty.call(t,n)};var __webpack_exports__={};return function(){"use strict";__webpack_require__.d(__webpack_exports__,{default:function(){return Br}});__webpack_require__(5441),__webpack_require__(8765);var t=__webpack_require__(4296),n=__webpack_require__(5103),e={one:function(t,n){void 0===n&&(n=document);try{return n.querySelector(t)||void 0}catch(t){return}},all:function(t,n){void 0===n&&(n=document);try{var e=n.querySelectorAll(t);return[].slice.call(e)}catch(t){return[]}},addClass:function(t,e){if(t)for(var o=(0,n.kJ)(t)?t:[t],r=0;r<o.length;r++){var i=(o[r].className||"").split(" ");i.indexOf(e)>-1||(i.push(e),o[r].className=i.join(" "))}},removeClass:function(t,e){if(t)for(var o=(0,n.kJ)(t)?t:[t],r=0;r<o.length;r++){for(var i=o[r].className.split(" "),a=0;a<i.length;a++)i[a]==e&&(i[a]="");o[r].className=i.join(" ").trim()}},hasClass:function(t,n){return!(!t||!t.classList)&&t.classList.contains(n)},bind:function(t,e,o,r){(void 0===r&&(r=!1),t)&&((0,n.kJ)(t)?t:[t]).forEach((function(t){t.addEventListener(e,o,!!r)}))},delegate:function(t,n,o,r){t&&t.addEventListener(n,(function(n){var i=e.all(o,t);if(i)t:for(var a=0;a<i.length;a++)for(var c=n.target;c;){if(c==i[a]){r.call(c,n,c);break t}if((c=c.parentNode)==t)break}}),!1)},removeChildren:function(t){for(;t.firstChild;)t.removeChild(t.lastChild);return t}},o=e,r=__webpack_require__(6464),i=__webpack_require__(6881),a=__webpack_require__(2942),c=__webpack_require__(7003),u=__webpack_require__(3379),s=__webpack_require__.n(u),l=__webpack_require__(7795),f=__webpack_require__.n(l),d=__webpack_require__(569),v=__webpack_require__.n(d),p=__webpack_require__(3565),h=__webpack_require__.n(p),g=__webpack_require__(9216),m=__webpack_require__.n(g),_=__webpack_require__(4589),b=__webpack_require__.n(_),y=__webpack_require__(7558),w={};y.Z&&y.Z.locals&&(w.locals=y.Z.locals);var E,L=0,T={};T.styleTagTransform=b(),T.setAttributes=h(),T.insert=v().bind(null,"head"),T.domAPI=f(),T.insertStyleElement=m(),w.use=function(t){return T.options=t||{},L++||(E=s()(y.Z,T)),w},w.unuse=function(){L>0&&!--L&&(E(),E=null)};var x=w;function C(t){var n,e,o,r;return{c:function(){n=(0,a.bGB)("div"),e=(0,a.fLW)("vConsole"),(0,a.Ljt)(n,"class","vc-switch"),(0,a.czc)(n,"right",t[2].x+"px"),(0,a.czc)(n,"bottom",t[2].y+"px"),(0,a.czc)(n,"display",t[0]?"block":"none")},m:function(i,c){(0,a.$Tr)(i,n,c),(0,a.R3I)(n,e),t[8](n),o||(r=[(0,a.oLt)(n,"touchstart",t[3],{passive:!1}),(0,a.oLt)(n,"touchend",t[4],{passive:!1}),(0,a.oLt)(n,"touchmove",t[5],{passive:!1}),(0,a.oLt)(n,"click",t[7])],o=!0)},p:function(t,e){var o=e[0];4&o&&(0,a.czc)(n,"right",t[2].x+"px"),4&o&&(0,a.czc)(n,"bottom",t[2].y+"px"),1&o&&(0,a.czc)(n,"display",t[0]?"block":"none")},i:a.ZTd,o:a.ZTd,d:function(e){e&&(0,a.ogt)(n),t[8](null),o=!1,(0,a.j7q)(r)}}}function O(t,e,o){var r,i=e.show,u=void 0===i||i,s=e.position,l=void 0===s?{x:0,y:0}:s,f={hasMoved:!1,x:0,y:0,startX:0,startY:0,endX:0,endY:0},d={x:0,y:0};(0,c.H3)((function(){x.use()})),(0,c.ev)((function(){x.unuse()}));var v=function(t,e){var r=p(t,e);t=r[0],e=r[1],f.x=t,f.y=e,o(2,d.x=t,d),o(2,d.y=e,d),n.po("switch_x",t+""),n.po("switch_y",e+"")},p=function(t,n){var e=Math.max(document.documentElement.offsetWidth,window.innerWidth),o=Math.max(document.documentElement.offsetHeight,window.innerHeight);return t+r.offsetWidth>e&&(t=e-r.offsetWidth),n+r.offsetHeight>o&&(n=o-r.offsetHeight),t<0&&(t=0),n<20&&(n=20),[t,n]};return t.$$set=function(t){"show"in t&&o(0,u=t.show),"position"in t&&o(6,l=t.position)},t.$$.update=function(){66&t.$$.dirty&&r&&v(l.x,l.y)},[u,r,d,function(t){f.startX=t.touches[0].pageX,f.startY=t.touches[0].pageY,f.hasMoved=!1},function(t){f.hasMoved&&(f.startX=0,f.startY=0,f.hasMoved=!1,v(f.endX,f.endY))},function(t){if(!(t.touches.length<=0)){var n=t.touches[0].pageX-f.startX,e=t.touches[0].pageY-f.startY,r=Math.floor(f.x-n),i=Math.floor(f.y-e),a=p(r,i);r=a[0],i=a[1],o(2,d.x=r,d),o(2,d.y=i,d),f.endX=r,f.endY=i,f.hasMoved=!0,t.preventDefault()}},l,function(n){a.cKT.call(this,t,n)},function(t){a.VnY[t?"unshift":"push"]((function(){o(1,r=t)}))}]}var I=function(n){function e(t){var e;return e=n.call(this)||this,(0,a.S1n)((0,r.Z)(e),t,O,C,a.N8,{show:0,position:6}),e}return(0,i.Z)(e,n),(0,t.Z)(e,[{key:"show",get:function(){return this.$$.ctx[0]},set:function(t){this.$$set({show:t}),(0,a.yl1)()}},{key:"position",get:function(){return this.$$.ctx[6]},set:function(t){this.$$set({position:t}),(0,a.yl1)()}}]),e}(a.f_C),D=I;function $(t){var n,e;return{c:function(){n=(0,a.bGB)("div"),(0,a.Ljt)(n,"id",e="__vc_plug_"+t[0]),(0,a.Ljt)(n,"class","vc-plugin-box"),(0,a.VHj)(n,"vc-fixed-height",t[1]),(0,a.VHj)(n,"vc-actived",t[2])},m:function(e,o){(0,a.$Tr)(e,n,o),t[6](n)},p:function(t,o){var r=o[0];1&r&&e!==(e="__vc_plug_"+t[0])&&(0,a.Ljt)(n,"id",e),2&r&&(0,a.VHj)(n,"vc-fixed-height",t[1]),4&r&&(0,a.VHj)(n,"vc-actived",t[2])},i:a.ZTd,o:a.ZTd,d:function(e){e&&(0,a.ogt)(n),t[6](null)}}}function R(t,e,o){var r=e.pluginId,i=void 0===r?"":r,c=e.fixedHeight,u=void 0!==c&&c,s=e.actived,l=void 0!==s&&s,f=e.content,d=void 0===f?void 0:f,v=void 0,p=void 0;return t.$$set=function(t){"pluginId"in t&&o(0,i=t.pluginId),"fixedHeight"in t&&o(1,u=t.fixedHeight),"actived"in t&&o(2,l=t.actived),"content"in t&&o(4,d=t.content)},t.$$.update=function(){57&t.$$.dirty&&p!==i&&d&&v&&(o(5,p=i),o(3,v.innerHTML="",v),(0,n.HD)(d)?o(3,v.innerHTML=d,v):(0,n.kK)(d)&&v.appendChild(d))},[i,u,l,v,d,p,function(t){a.VnY[t?"unshift":"push"]((function(){o(3,v=t),o(5,p),o(0,i),o(4,d)}))}]}var k=function(n){function e(t){var e;return e=n.call(this)||this,(0,a.S1n)((0,r.Z)(e),t,R,$,a.N8,{pluginId:0,fixedHeight:1,actived:2,content:4}),e}return(0,i.Z)(e,n),(0,t.Z)(e,[{key:"pluginId",get:function(){return this.$$.ctx[0]},set:function(t){this.$$set({pluginId:t}),(0,a.yl1)()}},{key:"fixedHeight",get:function(){return this.$$.ctx[1]},set:function(t){this.$$set({fixedHeight:t}),(0,a.yl1)()}},{key:"actived",get:function(){return this.$$.ctx[2]},set:function(t){this.$$set({actived:t}),(0,a.yl1)()}},{key:"content",get:function(){return this.$$.ctx[4]},set:function(t){this.$$set({content:t}),(0,a.yl1)()}}]),e}(a.f_C),P=k,M=__webpack_require__(4687),S=__webpack_require__(3283),j={};S.Z&&S.Z.locals&&(j.locals=S.Z.locals);var B,A=0,U={};U.styleTagTransform=b(),U.setAttributes=h(),U.insert=v().bind(null,"head"),U.domAPI=f(),U.insertStyleElement=m(),j.use=function(t){return U.options=t||{},A++||(B=s()(S.Z,U)),j},j.unuse=function(){A>0&&!--A&&(B(),B=null)};var G=j;function N(t,n,e){var o=t.slice();return o[39]=n[e][0],o[40]=n[e][1],o}function V(t,n,e){var o=t.slice();return o[43]=n[e],o[45]=e,o}function W(t,n,e){var o=t.slice();return o[39]=n[e][0],o[40]=n[e][1],o}function K(t,n,e){var o=t.slice();return o[39]=n[e][0],o[40]=n[e][1],o}function H(t,n,e){var o=t.slice();return o[43]=n[e],o[45]=e,o}function F(t,n,e){var o=t.slice();return o[39]=n[e][0],o[40]=n[e][1],o}function Z(t){var n,e,o,r,i,c=t[40].name+"";function u(){return t[25](t[40])}return{c:function(){n=(0,a.bGB)("a"),e=(0,a.fLW)(c),(0,a.Ljt)(n,"class","vc-tab"),(0,a.Ljt)(n,"id",o="__vc_tab_"+t[40].id),(0,a.VHj)(n,"vc-actived",t[40].id===t[2])},m:function(t,o){(0,a.$Tr)(t,n,o),(0,a.R3I)(n,e),r||(i=(0,a.oLt)(n,"click",u),r=!0)},p:function(r,i){t=r,8&i[0]&&c!==(c=t[40].name+"")&&(0,a.rTO)(e,c),8&i[0]&&o!==(o="__vc_tab_"+t[40].id)&&(0,a.Ljt)(n,"id",o),12&i[0]&&(0,a.VHj)(n,"vc-actived",t[40].id===t[2])},d:function(t){t&&(0,a.ogt)(n),r=!1,i()}}}function q(t){var n,e=t[40].hasTabPanel&&Z(t);return{c:function(){e&&e.c(),n=(0,a.cSb)()},m:function(t,o){e&&e.m(t,o),(0,a.$Tr)(t,n,o)},p:function(t,o){t[40].hasTabPanel?e?e.p(t,o):((e=Z(t)).c(),e.m(n.parentNode,n)):e&&(e.d(1),e=null)},d:function(t){e&&e.d(t),t&&(0,a.ogt)(n)}}}function X(t){var n,e,o,r,i,c=t[43].name+"";function u(){for(var n,e=arguments.length,o=new Array(e),r=0;r<e;r++)o[r]=arguments[r];return(n=t)[26].apply(n,[t[40],t[45]].concat(o))}return{c:function(){n=(0,a.bGB)("i"),e=(0,a.fLW)(c),(0,a.Ljt)(n,"class",o="vc-toptab vc-topbar-"+t[40].id+" "+t[43].className),(0,a.VHj)(n,"vc-toggle",t[40].id===t[2]),(0,a.VHj)(n,"vc-actived",t[43].actived)},m:function(t,o){(0,a.$Tr)(t,n,o),(0,a.R3I)(n,e),r||(i=(0,a.oLt)(n,"click",u),r=!0)},p:function(r,i){t=r,8&i[0]&&c!==(c=t[43].name+"")&&(0,a.rTO)(e,c),8&i[0]&&o!==(o="vc-toptab vc-topbar-"+t[40].id+" "+t[43].className)&&(0,a.Ljt)(n,"class",o),12&i[0]&&(0,a.VHj)(n,"vc-toggle",t[40].id===t[2]),8&i[0]&&(0,a.VHj)(n,"vc-actived",t[43].actived)},d:function(t){t&&(0,a.ogt)(n),r=!1,i()}}}function z(t){for(var n,e=t[40].topbarList,o=[],r=0;r<e.length;r+=1)o[r]=X(H(t,e,r));return{c:function(){for(var t=0;t<o.length;t+=1)o[t].c();n=(0,a.cSb)()},m:function(t,e){for(var r=0;r<o.length;r+=1)o[r].m(t,e);(0,a.$Tr)(t,n,e)},p:function(t,r){if(8204&r[0]){var i;for(e=t[40].topbarList,i=0;i<e.length;i+=1){var a=H(t,e,i);o[i]?o[i].p(a,r):(o[i]=X(a),o[i].c(),o[i].m(n.parentNode,n))}for(;i<o.length;i+=1)o[i].d(1);o.length=e.length}},d:function(t){(0,a.RMB)(o,t),t&&(0,a.ogt)(n)}}}function Y(t){var n,e,o,r=P;function i(t){var n;return{props:{pluginId:t[40].id,fixedHeight:null==(n=t[40].tabOptions)?void 0:n.fixedHeight,actived:t[40].id===t[2],content:t[40].content}}}return r&&(n=new r(i(t))),{c:function(){n&&(0,a.YCL)(n.$$.fragment),e=(0,a.cSb)()},m:function(t,r){n&&(0,a.yef)(n,t,r),(0,a.$Tr)(t,e,r),o=!0},p:function(t,o){var c,u={};if(8&o[0]&&(u.pluginId=t[40].id),8&o[0]&&(u.fixedHeight=null==(c=t[40].tabOptions)?void 0:c.fixedHeight),12&o[0]&&(u.actived=t[40].id===t[2]),8&o[0]&&(u.content=t[40].content),r!==(r=P)){if(n){(0,a.dvw)();var s=n;(0,a.etI)(s.$$.fragment,1,0,(function(){(0,a.vpE)(s,1)})),(0,a.gbL)()}r?(n=new r(i(t)),(0,a.YCL)(n.$$.fragment),(0,a.Ui)(n.$$.fragment,1),(0,a.yef)(n,e.parentNode,e)):n=null}else r&&n.$set(u)},i:function(t){o||(n&&(0,a.Ui)(n.$$.fragment,t),o=!0)},o:function(t){n&&(0,a.etI)(n.$$.fragment,t),o=!1},d:function(t){t&&(0,a.ogt)(e),n&&(0,a.vpE)(n,t)}}}function J(t){var n,e,o,r,i,c=t[43].name+"";function u(){for(var n,e=arguments.length,o=new Array(e),r=0;r<e;r++)o[r]=arguments[r];return(n=t)[28].apply(n,[t[40],t[45]].concat(o))}return{c:function(){n=(0,a.bGB)("i"),e=(0,a.fLW)(c),(0,a.Ljt)(n,"class",o="vc-tool vc-tool-"+t[40].id),(0,a.VHj)(n,"vc-global-tool",t[43].global),(0,a.VHj)(n,"vc-toggle",t[40].id===t[2])},m:function(t,o){(0,a.$Tr)(t,n,o),(0,a.R3I)(n,e),r||(i=(0,a.oLt)(n,"click",u),r=!0)},p:function(r,i){t=r,8&i[0]&&c!==(c=t[43].name+"")&&(0,a.rTO)(e,c),8&i[0]&&o!==(o="vc-tool vc-tool-"+t[40].id)&&(0,a.Ljt)(n,"class",o),8&i[0]&&(0,a.VHj)(n,"vc-global-tool",t[43].global),12&i[0]&&(0,a.VHj)(n,"vc-toggle",t[40].id===t[2])},d:function(t){t&&(0,a.ogt)(n),r=!1,i()}}}function Q(t){for(var n,e=t[40].toolbarList,o=[],r=0;r<e.length;r+=1)o[r]=J(V(t,e,r));return{c:function(){for(var t=0;t<o.length;t+=1)o[t].c();n=(0,a.cSb)()},m:function(t,e){for(var r=0;r<o.length;r+=1)o[r].m(t,e);(0,a.$Tr)(t,n,e)},p:function(t,r){if(16396&r[0]){var i;for(e=t[40].toolbarList,i=0;i<e.length;i+=1){var a=V(t,e,i);o[i]?o[i].p(a,r):(o[i]=J(a),o[i].c(),o[i].m(n.parentNode,n))}for(;i<o.length;i+=1)o[i].d(1);o.length=e.length}},d:function(t){(0,a.RMB)(o,t),t&&(0,a.ogt)(n)}}}function tt(t){var n,e,o,r,i,c,u,s,l,f,d,v,p,h,g,m,_,b,y,w,E;function L(n){t[23](n)}function T(n){t[24](n)}var x={};void 0!==t[0]&&(x.show=t[0]),void 0!==t[1]&&(x.position=t[1]),e=new D({props:x}),a.VnY.push((function(){return(0,a.akz)(e,"show",L)})),a.VnY.push((function(){return(0,a.akz)(e,"position",T)})),e.$on("click",t[10]);for(var C=Object.entries(t[3]),O=[],I=0;I<C.length;I+=1)O[I]=q(F(t,C,I));for(var $=Object.entries(t[3]),R=[],k=0;k<$.length;k+=1)R[k]=z(K(t,$,k));for(var P=Object.entries(t[3]),M=[],S=0;S<P.length;S+=1)M[S]=Y(W(t,P,S));for(var j=function(t){return(0,a.etI)(M[t],1,1,(function(){M[t]=null}))},B=Object.entries(t[3]),A=[],U=0;U<B.length;U+=1)A[U]=Q(N(t,B,U));return{c:function(){var o,r;n=(0,a.bGB)("div"),(0,a.YCL)(e.$$.fragment),i=(0,a.DhX)(),c=(0,a.bGB)("div"),u=(0,a.DhX)(),s=(0,a.bGB)("div"),l=(0,a.bGB)("div");for(var y=0;y<O.length;y+=1)O[y].c();f=(0,a.DhX)(),d=(0,a.bGB)("div");for(var w=0;w<R.length;w+=1)R[w].c();v=(0,a.DhX)(),p=(0,a.bGB)("div");for(var E=0;E<M.length;E+=1)M[E].c();h=(0,a.DhX)(),g=(0,a.bGB)("div");for(var L=0;L<A.length;L+=1)A[L].c();m=(0,a.DhX)(),(_=(0,a.bGB)("i")).textContent="Hide",(0,a.Ljt)(c,"class","vc-mask"),(0,a.czc)(c,"display",t[8]?"block":"none"),(0,a.Ljt)(l,"class","vc-tabbar"),(0,a.Ljt)(d,"class","vc-topbar"),(0,a.Ljt)(p,"class","vc-content"),(0,a.VHj)(p,"vc-has-topbar",(null==(o=t[3][t[2]])||null==(r=o.topbarList)?void 0:r.length)>0),(0,a.Ljt)(_,"class","vc-tool vc-global-tool vc-tool-last vc-hide"),(0,a.Ljt)(g,"class","vc-toolbar"),(0,a.Ljt)(s,"class","vc-panel"),(0,a.czc)(s,"display",t[7]?"block":"none"),(0,a.Ljt)(n,"id","__vconsole"),(0,a.Ljt)(n,"style",b=t[5]?"font-size:"+t[5]+";":""),(0,a.Ljt)(n,"data-theme",t[4]),(0,a.VHj)(n,"vc-toggle",t[6])},m:function(o,r){(0,a.$Tr)(o,n,r),(0,a.yef)(e,n,null),(0,a.R3I)(n,i),(0,a.R3I)(n,c),(0,a.R3I)(n,u),(0,a.R3I)(n,s),(0,a.R3I)(s,l);for(var b=0;b<O.length;b+=1)O[b].m(l,null);(0,a.R3I)(s,f),(0,a.R3I)(s,d);for(var L=0;L<R.length;L+=1)R[L].m(d,null);(0,a.R3I)(s,v),(0,a.R3I)(s,p);for(var T=0;T<M.length;T+=1)M[T].m(p,null);t[27](p),(0,a.R3I)(s,h),(0,a.R3I)(s,g);for(var x=0;x<A.length;x+=1)A[x].m(g,null);(0,a.R3I)(g,m),(0,a.R3I)(g,_),y=!0,w||(E=[(0,a.oLt)(c,"click",t[11]),(0,a.oLt)(p,"touchstart",t[15]),(0,a.oLt)(p,"touchmove",t[16]),(0,a.oLt)(p,"touchend",t[17]),(0,a.oLt)(p,"scroll",t[18]),(0,a.oLt)(_,"click",t[11]),(0,a.oLt)(n,"touchstart",t[19].touchStart,{passive:!1,capture:!0}),(0,a.oLt)(n,"touchmove",t[19].touchMove,{passive:!1,capture:!0}),(0,a.oLt)(n,"touchend",t[19].touchEnd,{passive:!1,capture:!0})],w=!0)},p:function(t,i){var u,f,v={};if(!o&&1&i[0]&&(o=!0,v.show=t[0],(0,a.hjT)((function(){return o=!1}))),!r&&2&i[0]&&(r=!0,v.position=t[1],(0,a.hjT)((function(){return r=!1}))),e.$set(v),(!y||256&i[0])&&(0,a.czc)(c,"display",t[8]?"block":"none"),4108&i[0]){var h;for(C=Object.entries(t[3]),h=0;h<C.length;h+=1){var _=F(t,C,h);O[h]?O[h].p(_,i):(O[h]=q(_),O[h].c(),O[h].m(l,null))}for(;h<O.length;h+=1)O[h].d(1);O.length=C.length}if(8204&i[0]){var w;for($=Object.entries(t[3]),w=0;w<$.length;w+=1){var E=K(t,$,w);R[w]?R[w].p(E,i):(R[w]=z(E),R[w].c(),R[w].m(d,null))}for(;w<R.length;w+=1)R[w].d(1);R.length=$.length}if(12&i[0]){var L;for(P=Object.entries(t[3]),L=0;L<P.length;L+=1){var T=W(t,P,L);M[L]?(M[L].p(T,i),(0,a.Ui)(M[L],1)):(M[L]=Y(T),M[L].c(),(0,a.Ui)(M[L],1),M[L].m(p,null))}for((0,a.dvw)(),L=P.length;L<M.length;L+=1)j(L);(0,a.gbL)()}12&i[0]&&(0,a.VHj)(p,"vc-has-topbar",(null==(u=t[3][t[2]])||null==(f=u.topbarList)?void 0:f.length)>0);if(16396&i[0]){var x;for(B=Object.entries(t[3]),x=0;x<B.length;x+=1){var I=N(t,B,x);A[x]?A[x].p(I,i):(A[x]=Q(I),A[x].c(),A[x].m(g,m))}for(;x<A.length;x+=1)A[x].d(1);A.length=B.length}(!y||128&i[0])&&(0,a.czc)(s,"display",t[7]?"block":"none"),(!y||32&i[0]&&b!==(b=t[5]?"font-size:"+t[5]+";":""))&&(0,a.Ljt)(n,"style",b),(!y||16&i[0])&&(0,a.Ljt)(n,"data-theme",t[4]),64&i[0]&&(0,a.VHj)(n,"vc-toggle",t[6])},i:function(t){if(!y){(0,a.Ui)(e.$$.fragment,t);for(var n=0;n<P.length;n+=1)(0,a.Ui)(M[n]);y=!0}},o:function(t){(0,a.etI)(e.$$.fragment,t),M=M.filter(Boolean);for(var n=0;n<M.length;n+=1)(0,a.etI)(M[n]);y=!1},d:function(o){o&&(0,a.ogt)(n),(0,a.vpE)(e),(0,a.RMB)(O,o),(0,a.RMB)(R,o),(0,a.RMB)(M,o),t[27](null),(0,a.RMB)(A,o),w=!1,(0,a.j7q)(E)}}}function nt(t,e,o){var r,i,u=e.theme,s=void 0===u?"":u,l=e.disableScrolling,f=void 0!==l&&l,d=e.show,v=void 0!==d&&d,p=e.showSwitchButton,h=void 0===p||p,g=e.switchButtonPosition,m=void 0===g?{x:0,y:0}:g,_=e.activedPluginId,b=void 0===_?"":_,y=e.pluginList,w=void 0===y?{}:y,E=(0,c.x)(),L=!1,T="",x=!1,C=!1,O=!1,I=!0,D=0,$=null,R={};(0,c.H3)((function(){var t=document.querySelectorAll('[name="viewport"]');if(t&&t[0]){var n=(t[t.length-1].getAttribute("content")||"").match(/initial\-scale\=\d+(\.\d+)?/),e=n?parseFloat(n[0].split("=")[1]):1;1!==e&&o(5,T=Math.floor(1/e*13)+"px")}G.use&&G.use(),r=M.x.subscribe((function(t){v&&D!==t.updateTime&&(D=t.updateTime,k())}))})),(0,c.ev)((function(){G.unuse&&G.unuse(),r&&r()}));var k=function(){!f&&I&&i&&o(9,i.scrollTop=i.scrollHeight-i.offsetHeight,i)},P=function(t){t!==b&&(o(2,b=t),E("changePanel",{pluginId:t}),setTimeout((function(){i&&o(9,i.scrollTop=R[b]||0,i)}),0))},S=function(t,e,r){var i=w[e].topbarList[r],a=!0;if(n.mf(i.onClick)&&(a=i.onClick.call(t.target,t,i.data)),!1===a);else{for(var c=0;c<w[e].topbarList.length;c++)o(3,w[e].topbarList[c].actived=r===c,w);o(3,w)}},j=function(t,e,o){var r=w[e].toolbarList[o];n.mf(r.onClick)&&r.onClick.call(t.target,t,r.data)},B={tapTime:700,tapBoundary:10,lastTouchStartTime:0,touchstartX:0,touchstartY:0,touchHasMoved:!1,targetElem:null},A={touchStart:function(t){if(0===B.lastTouchStartTime){var n=t.targetTouches[0];B.touchstartX=n.pageX,B.touchstartY=n.pageY,B.lastTouchStartTime=t.timeStamp,B.targetElem=t.target.nodeType===Node.TEXT_NODE?t.target.parentNode:t.target}},touchMove:function(t){var n=t.changedTouches[0];(Math.abs(n.pageX-B.touchstartX)>B.tapBoundary||Math.abs(n.pageY-B.touchstartY)>B.tapBoundary)&&(B.touchHasMoved=!0)},touchEnd:function(t){if(!1===B.touchHasMoved&&t.timeStamp-B.lastTouchStartTime<B.tapTime&&null!=B.targetElem){var n=!1;switch(B.targetElem.tagName.toLowerCase()){case"textarea":n=!0;break;case"select":n=!B.targetElem.disabled&&!B.targetElem.readOnly;break;case"input":switch(B.targetElem.type){case"button":case"checkbox":case"file":case"image":case"radio":case"submit":n=!1;break;default:n=!B.targetElem.disabled&&!B.targetElem.readOnly}}n?B.targetElem.focus():t.preventDefault();var e=t.changedTouches[0],o=new MouseEvent("click",{bubbles:!0,cancelable:!0,view:window,screenX:e.screenX,screenY:e.screenY,clientX:e.clientX,clientY:e.clientY});B.targetElem.dispatchEvent(o)}B.lastTouchStartTime=0,B.touchHasMoved=!1,B.targetElem=null}};return t.$$set=function(t){"theme"in t&&o(4,s=t.theme),"disableScrolling"in t&&o(20,f=t.disableScrolling),"show"in t&&o(21,v=t.show),"showSwitchButton"in t&&o(0,h=t.showSwitchButton),"switchButtonPosition"in t&&o(1,m=t.switchButtonPosition),"activedPluginId"in t&&o(2,b=t.activedPluginId),"pluginList"in t&&o(3,w=t.pluginList)},t.$$.update=function(){6291456&t.$$.dirty[0]&&(!0===v?(o(7,C=!0),o(8,O=!0),$&&clearTimeout($),o(22,$=setTimeout((function(){o(6,x=!0),k()}),10))):(o(6,x=!1),$&&clearTimeout($),o(22,$=setTimeout((function(){o(7,C=!1),o(8,O=!1)}),330))))},[h,m,b,w,s,T,x,C,O,i,function(t){E("show",{show:!0})},function(t){E("show",{show:!1})},P,S,j,function(t){if(!("INPUT"===t.target.tagName||"TEXTAREA"===t.target.tagName)){var n=!1;if("function"==typeof window.getComputedStyle){var e=window.getComputedStyle(t.target);"auto"!==e.overflow&&"initial"!==e.overflow&&"scroll"!==e.overflow||(n=!0)}if(!n){var r=i.scrollTop,a=i.scrollHeight,c=r+i.offsetHeight;0===r?(o(9,i.scrollTop=1,i),0===i.scrollTop&&(L=!0)):c===a&&(o(9,i.scrollTop=r-1,i),i.scrollTop===r&&(L=!0))}}},function(t){L&&t.preventDefault()},function(t){L=!1},function(t){v&&(I=i.scrollTop+i.offsetHeight>=i.scrollHeight-50,R[b]=i.scrollTop)},A,f,v,$,function(t){o(0,h=t)},function(t){o(1,m=t)},function(t){return P(t.id)},function(t,n,e){return S(e,t.id,n)},function(t){a.VnY[t?"unshift":"push"]((function(){o(9,i=t)}))},function(t,n,e){return j(e,t.id,n)}]}var et=function(n){function e(t){var e;return e=n.call(this)||this,(0,a.S1n)((0,r.Z)(e),t,nt,tt,a.N8,{theme:4,disableScrolling:20,show:21,showSwitchButton:0,switchButtonPosition:1,activedPluginId:2,pluginList:3},null,[-1,-1]),e}return(0,i.Z)(e,n),(0,t.Z)(e,[{key:"theme",get:function(){return this.$$.ctx[4]},set:function(t){this.$$set({theme:t}),(0,a.yl1)()}},{key:"disableScrolling",get:function(){return this.$$.ctx[20]},set:function(t){this.$$set({disableScrolling:t}),(0,a.yl1)()}},{key:"show",get:function(){return this.$$.ctx[21]},set:function(t){this.$$set({show:t}),(0,a.yl1)()}},{key:"showSwitchButton",get:function(){return this.$$.ctx[0]},set:function(t){this.$$set({showSwitchButton:t}),(0,a.yl1)()}},{key:"switchButtonPosition",get:function(){return this.$$.ctx[1]},set:function(t){this.$$set({switchButtonPosition:t}),(0,a.yl1)()}},{key:"activedPluginId",get:function(){return this.$$.ctx[2]},set:function(t){this.$$set({activedPluginId:t}),(0,a.yl1)()}},{key:"pluginList",get:function(){return this.$$.ctx[3]},set:function(t){this.$$set({pluginList:t}),(0,a.yl1)()}}]),e}(a.f_C),ot=et,rt=function(){function e(t,n){void 0===n&&(n="newPlugin"),this.isReady=!1,this.eventMap=new Map,this.exporter=void 0,this._id=void 0,this._name=void 0,this._vConsole=void 0,this.id=t,this.name=n,this.isReady=!1}var o=e.prototype;return o.on=function(t,n){return this.eventMap.set(t,n),this},o.onRemove=function(){this.unbindExporter()},o.trigger=function(t,n){var e=this.eventMap.get(t);if("function"==typeof e)e.call(this,n);else{var o="on"+t.charAt(0).toUpperCase()+t.slice(1);"function"==typeof this[o]&&this[o].call(this,n)}return this},o.bindExporter=function(){if(this._vConsole&&this.exporter){var t="default"===this.id?"log":this.id;this._vConsole[t]=this.exporter}},o.unbindExporter=function(){var t="default"===this.id?"log":this.id;this._vConsole&&this._vConsole[t]&&(this._vConsole[t]=void 0)},o.getUniqueID=function(t){return void 0===t&&(t=""),(0,n.QI)(t)},(0,t.Z)(e,[{key:"id",get:function(){return this._id},set:function(t){if("string"!=typeof t)throw"[vConsole] Plugin ID must be a string.";if(!t)throw"[vConsole] Plugin ID cannot be empty.";this._id=t.toLowerCase()}},{key:"name",get:function(){return this._name},set:function(t){if("string"!=typeof t)throw"[vConsole] Plugin name must be a string.";if(!t)throw"[vConsole] Plugin name cannot be empty.";this._name=t}},{key:"vConsole",get:function(){return this._vConsole||void 0},set:function(t){if(!t)throw"[vConsole] vConsole cannot be empty";this._vConsole=t,this.bindExporter()}}]),e}(),it=function(t){function n(n,e,o,r){var i;return(i=t.call(this,n,e)||this).CompClass=void 0,i.compInstance=void 0,i.initialProps=void 0,i.CompClass=o,i.initialProps=r,i}(0,i.Z)(n,t);var e=n.prototype;return e.onReady=function(){this.isReady=!0},e.onRenderTab=function(t){var n=document.createElement("div"),e=this.compInstance=new this.CompClass({target:n,props:this.initialProps});t(n.firstElementChild,e.options)},e.onRemove=function(){t.prototype.onRemove&&t.prototype.onRemove.call(this),this.compInstance&&this.compInstance.$destroy()},n}(rt),at=__webpack_require__(8665),ct=__webpack_require__(9923);var ut=__webpack_require__(8702);function st(t){var n,e;return(n=new ut.Z({props:{name:t[0]?"success":"copy"}})).$on("click",t[1]),{c:function(){(0,a.YCL)(n.$$.fragment)},m:function(t,o){(0,a.yef)(n,t,o),e=!0},p:function(t,e){var o={};1&e[0]&&(o.name=t[0]?"success":"copy"),n.$set(o)},i:function(t){e||((0,a.Ui)(n.$$.fragment,t),e=!0)},o:function(t){(0,a.etI)(n.$$.fragment,t),e=!1},d:function(t){(0,a.vpE)(n,t)}}}function lt(t,e,o){var r=e.content,i=void 0===r?"":r,a=e.handler,c=void 0===a?void 0:a,u={target:document.documentElement},s=!1;return t.$$set=function(t){"content"in t&&o(2,i=t.content),"handler"in t&&o(3,c=t.handler)},[s,function(t){(function(t,n){var e=(void 0===n?{}:n).target,o=void 0===e?document.body:e,r=document.createElement("textarea"),i=document.activeElement;r.value=t,r.setAttribute("readonly",""),r.style.contain="strict",r.style.position="absolute",r.style.left="-9999px",r.style.fontSize="12pt";var a=document.getSelection(),c=!1;a.rangeCount>0&&(c=a.getRangeAt(0)),o.append(r),r.select(),r.selectionStart=0,r.selectionEnd=t.length;var u=!1;try{u=document.execCommand("copy")}catch(t){}r.remove(),c&&(a.removeAllRanges(),a.addRange(c)),i&&i.focus()})(n.mf(c)?c(i)||"":n.Kn(i)||n.kJ(i)?n.hZ(i,{maxDepth:10,keyMaxLen:1e4,pretty:!1,standardJSON:!0}):i,u),o(0,s=!0),setTimeout((function(){o(0,s=!1)}),600)},i,c]}var ft=function(n){function e(t){var e;return e=n.call(this)||this,(0,a.S1n)((0,r.Z)(e),t,lt,st,a.N8,{content:2,handler:3}),e}return(0,i.Z)(e,n),(0,t.Z)(e,[{key:"content",get:function(){return this.$$.ctx[2]},set:function(t){this.$$set({content:t}),(0,a.yl1)()}},{key:"handler",get:function(){return this.$$.ctx[3]},set:function(t){this.$$set({handler:t}),(0,a.yl1)()}}]),e}(a.f_C),dt=ft,vt=__webpack_require__(845),pt={};vt.Z&&vt.Z.locals&&(pt.locals=vt.Z.locals);var ht,gt=0,mt={};mt.styleTagTransform=b(),mt.setAttributes=h(),mt.insert=v().bind(null,"head"),mt.domAPI=f(),mt.insertStyleElement=m(),pt.use=function(t){return mt.options=t||{},gt++||(ht=s()(vt.Z,mt)),pt},pt.unuse=function(){gt>0&&!--gt&&(ht(),ht=null)};var _t=pt;function bt(t){var e,o,r,i=n.rE(t[1])+"";return{c:function(){e=(0,a.bGB)("i"),o=(0,a.fLW)(i),r=(0,a.fLW)(":"),(0,a.Ljt)(e,"class","vc-log-key"),(0,a.VHj)(e,"vc-log-key-symbol","symbol"===t[2]),(0,a.VHj)(e,"vc-log-key-private","private"===t[2])},m:function(t,n){(0,a.$Tr)(t,e,n),(0,a.R3I)(e,o),(0,a.$Tr)(t,r,n)},p:function(t,r){2&r&&i!==(i=n.rE(t[1])+"")&&(0,a.rTO)(o,i),4&r&&(0,a.VHj)(e,"vc-log-key-symbol","symbol"===t[2]),4&r&&(0,a.VHj)(e,"vc-log-key-private","private"===t[2])},d:function(t){t&&(0,a.ogt)(e),t&&(0,a.ogt)(r)}}}function yt(t){var n,e,o,r,i=void 0!==t[1]&&bt(t);return{c:function(){i&&i.c(),n=(0,a.DhX)(),e=(0,a.bGB)("i"),o=(0,a.fLW)(t[3]),(0,a.Ljt)(e,"class",r="vc-log-val vc-log-val-"+t[4]),(0,a.Ljt)(e,"style",t[0]),(0,a.VHj)(e,"vc-log-val-haskey",void 0!==t[1])},m:function(t,r){i&&i.m(t,r),(0,a.$Tr)(t,n,r),(0,a.$Tr)(t,e,r),(0,a.R3I)(e,o)},p:function(t,c){var u=c[0];void 0!==t[1]?i?i.p(t,u):((i=bt(t)).c(),i.m(n.parentNode,n)):i&&(i.d(1),i=null),8&u&&(0,a.rTO)(o,t[3]),16&u&&r!==(r="vc-log-val vc-log-val-"+t[4])&&(0,a.Ljt)(e,"class",r),1&u&&(0,a.Ljt)(e,"style",t[0]),18&u&&(0,a.VHj)(e,"vc-log-val-haskey",void 0!==t[1])},i:a.ZTd,o:a.ZTd,d:function(t){i&&i.d(t),t&&(0,a.ogt)(n),t&&(0,a.ogt)(e)}}}function wt(t,n,e){var o=n.origData,r=n.style,i=void 0===r?"":r,a=n.dataKey,u=void 0===a?void 0:a,s=n.keyType,l=void 0===s?"":s,f="",d="",v=!1;return(0,c.H3)((function(){_t.use()})),(0,c.ev)((function(){_t.unuse()})),t.$$set=function(t){"origData"in t&&e(5,o=t.origData),"style"in t&&e(0,i=t.style),"dataKey"in t&&e(1,u=t.dataKey),"keyType"in t&&e(2,l=t.keyType)},t.$$.update=function(){if(122&t.$$.dirty){e(6,v=void 0!==u);var n=(0,at.LH)(o,v);e(4,d=n.valueType),e(3,f=n.text),v||"string"!==d||e(3,f=f.replace(/\\n/g,"\n").replace(/\\t/g,"    "))}},[i,u,l,f,d,o,v]}var Et=function(n){function e(t){var e;return e=n.call(this)||this,(0,a.S1n)((0,r.Z)(e),t,wt,yt,a.AqN,{origData:5,style:0,dataKey:1,keyType:2}),e}return(0,i.Z)(e,n),(0,t.Z)(e,[{key:"origData",get:function(){return this.$$.ctx[5]},set:function(t){this.$$set({origData:t}),(0,a.yl1)()}},{key:"style",get:function(){return this.$$.ctx[0]},set:function(t){this.$$set({style:t}),(0,a.yl1)()}},{key:"dataKey",get:function(){return this.$$.ctx[1]},set:function(t){this.$$set({dataKey:t}),(0,a.yl1)()}},{key:"keyType",get:function(){return this.$$.ctx[2]},set:function(t){this.$$set({keyType:t}),(0,a.yl1)()}}]),e}(a.f_C),Lt=Et,Tt=__webpack_require__(1237),xt={};Tt.Z&&Tt.Z.locals&&(xt.locals=Tt.Z.locals);var Ct,Ot=0,It={};It.styleTagTransform=b(),It.setAttributes=h(),It.insert=v().bind(null,"head"),It.domAPI=f(),It.insertStyleElement=m(),xt.use=function(t){return It.options=t||{},Ot++||(Ct=s()(Tt.Z,It)),xt},xt.unuse=function(){Ot>0&&!--Ot&&(Ct(),Ct=null)};var Dt=xt;function $t(t,n,e){var o=t.slice();return o[19]=n[e],o[21]=e,o}function Rt(t,n,e){var o=t.slice();return o[19]=n[e],o}function kt(t,n,e){var o=t.slice();return o[19]=n[e],o[21]=e,o}function Pt(t){for(var n,e,o,r,i,c,u,s=[],l=new Map,f=[],d=new Map,v=[],p=new Map,h=t[7],g=function(t){return t[19]},m=0;m<h.length;m+=1){var _=kt(t,h,m),b=g(_);l.set(b,s[m]=St(b,_))}for(var y=t[11]<t[7].length&&jt(t),w=t[9],E=function(t){return t[19]},L=0;L<w.length;L+=1){var T=Rt(t,w,L),x=E(T);d.set(x,f[L]=Bt(x,T))}for(var C=t[8],O=function(t){return t[19]},I=0;I<C.length;I+=1){var D=$t(t,C,I),$=O(D);p.set($,v[I]=Ut($,D))}var R=t[12]<t[8].length&&Gt(t),k=t[10]&&Nt(t);return{c:function(){n=(0,a.bGB)("div");for(var t=0;t<s.length;t+=1)s[t].c();e=(0,a.DhX)(),y&&y.c(),o=(0,a.DhX)();for(var u=0;u<f.length;u+=1)f[u].c();r=(0,a.DhX)();for(var l=0;l<v.length;l+=1)v[l].c();i=(0,a.DhX)(),R&&R.c(),c=(0,a.DhX)(),k&&k.c(),(0,a.Ljt)(n,"class","vc-log-tree-child")},m:function(t,l){(0,a.$Tr)(t,n,l);for(var d=0;d<s.length;d+=1)s[d].m(n,null);(0,a.R3I)(n,e),y&&y.m(n,null),(0,a.R3I)(n,o);for(var p=0;p<f.length;p+=1)f[p].m(n,null);(0,a.R3I)(n,r);for(var h=0;h<v.length;h+=1)v[h].m(n,null);(0,a.R3I)(n,i),R&&R.m(n,null),(0,a.R3I)(n,c),k&&k.m(n,null),u=!0},p:function(t,u){67721&u&&(h=t[7],(0,a.dvw)(),s=(0,a.GQg)(s,u,g,1,t,h,l,n,a.cly,St,e,kt),(0,a.gbL)()),t[11]<t[7].length?y?y.p(t,u):((y=jt(t)).c(),y.m(n,o)):y&&(y.d(1),y=null),66057&u&&(w=t[9],(0,a.dvw)(),f=(0,a.GQg)(f,u,E,1,t,w,d,n,a.cly,Bt,r,Rt),(0,a.gbL)()),69897&u&&(C=t[8],(0,a.dvw)(),v=(0,a.GQg)(v,u,O,1,t,C,p,n,a.cly,Ut,i,$t),(0,a.gbL)()),t[12]<t[8].length?R?R.p(t,u):((R=Gt(t)).c(),R.m(n,c)):R&&(R.d(1),R=null),t[10]?k?(k.p(t,u),1024&u&&(0,a.Ui)(k,1)):((k=Nt(t)).c(),(0,a.Ui)(k,1),k.m(n,null)):k&&((0,a.dvw)(),(0,a.etI)(k,1,1,(function(){k=null})),(0,a.gbL)())},i:function(t){if(!u){for(var n=0;n<h.length;n+=1)(0,a.Ui)(s[n]);for(var e=0;e<w.length;e+=1)(0,a.Ui)(f[e]);for(var o=0;o<C.length;o+=1)(0,a.Ui)(v[o]);(0,a.Ui)(k),u=!0}},o:function(t){for(var n=0;n<s.length;n+=1)(0,a.etI)(s[n]);for(var e=0;e<f.length;e+=1)(0,a.etI)(f[e]);for(var o=0;o<v.length;o+=1)(0,a.etI)(v[o]);(0,a.etI)(k),u=!1},d:function(t){t&&(0,a.ogt)(n);for(var e=0;e<s.length;e+=1)s[e].d();y&&y.d();for(var o=0;o<f.length;o+=1)f[o].d();for(var r=0;r<v.length;r+=1)v[r].d();R&&R.d(),k&&k.d()}}}function Mt(t){var n,e;return n=new Kt({props:{origData:t[16](t[19]),dataKey:t[19],keyPath:t[3]+"."+t[19],toggle:t[0]}}),{c:function(){(0,a.YCL)(n.$$.fragment)},m:function(t,o){(0,a.yef)(n,t,o),e=!0},p:function(t,e){var o={};128&e&&(o.origData=t[16](t[19])),128&e&&(o.dataKey=t[19]),136&e&&(o.keyPath=t[3]+"."+t[19]),1&e&&(o.toggle=t[0]),n.$set(o)},i:function(t){e||((0,a.Ui)(n.$$.fragment,t),e=!0)},o:function(t){(0,a.etI)(n.$$.fragment,t),e=!1},d:function(t){(0,a.vpE)(n,t)}}}function St(t,n){var e,o,r,i=n[21]<n[11]&&Mt(n);return{key:t,first:null,c:function(){e=(0,a.cSb)(),i&&i.c(),o=(0,a.cSb)(),this.first=e},m:function(t,n){(0,a.$Tr)(t,e,n),i&&i.m(t,n),(0,a.$Tr)(t,o,n),r=!0},p:function(t,e){(n=t)[21]<n[11]?i?(i.p(n,e),2176&e&&(0,a.Ui)(i,1)):((i=Mt(n)).c(),(0,a.Ui)(i,1),i.m(o.parentNode,o)):i&&((0,a.dvw)(),(0,a.etI)(i,1,1,(function(){i=null})),(0,a.gbL)())},i:function(t){r||((0,a.Ui)(i),r=!0)},o:function(t){(0,a.etI)(i),r=!1},d:function(t){t&&(0,a.ogt)(e),i&&i.d(t),t&&(0,a.ogt)(o)}}}function jt(t){var n,e,o,r,i=t[14](t[7].length-t[11])+"";return{c:function(){n=(0,a.bGB)("div"),e=(0,a.fLW)(i),(0,a.Ljt)(n,"class","vc-log-tree-loadmore")},m:function(i,c){(0,a.$Tr)(i,n,c),(0,a.R3I)(n,e),o||(r=(0,a.oLt)(n,"click",t[17]),o=!0)},p:function(t,n){2176&n&&i!==(i=t[14](t[7].length-t[11])+"")&&(0,a.rTO)(e,i)},d:function(t){t&&(0,a.ogt)(n),o=!1,r()}}}function Bt(t,n){var e,o,r;return o=new Kt({props:{origData:n[16](n[19]),dataKey:String(n[19]),keyType:"symbol",keyPath:n[3]+"["+String(n[19])+"]",toggle:n[0]}}),{key:t,first:null,c:function(){e=(0,a.cSb)(),(0,a.YCL)(o.$$.fragment),this.first=e},m:function(t,n){(0,a.$Tr)(t,e,n),(0,a.yef)(o,t,n),r=!0},p:function(t,e){n=t;var r={};512&e&&(r.origData=n[16](n[19])),512&e&&(r.dataKey=String(n[19])),520&e&&(r.keyPath=n[3]+"["+String(n[19])+"]"),1&e&&(r.toggle=n[0]),o.$set(r)},i:function(t){r||((0,a.Ui)(o.$$.fragment,t),r=!0)},o:function(t){(0,a.etI)(o.$$.fragment,t),r=!1},d:function(t){t&&(0,a.ogt)(e),(0,a.vpE)(o,t)}}}function At(t){var n,e;return n=new Kt({props:{origData:t[16](t[19]),dataKey:t[19],keyType:"private",keyPath:t[3]+"."+t[19],toggle:t[0]}}),{c:function(){(0,a.YCL)(n.$$.fragment)},m:function(t,o){(0,a.yef)(n,t,o),e=!0},p:function(t,e){var o={};256&e&&(o.origData=t[16](t[19])),256&e&&(o.dataKey=t[19]),264&e&&(o.keyPath=t[3]+"."+t[19]),1&e&&(o.toggle=t[0]),n.$set(o)},i:function(t){e||((0,a.Ui)(n.$$.fragment,t),e=!0)},o:function(t){(0,a.etI)(n.$$.fragment,t),e=!1},d:function(t){(0,a.vpE)(n,t)}}}function Ut(t,n){var e,o,r,i=n[21]<n[12]&&At(n);return{key:t,first:null,c:function(){e=(0,a.cSb)(),i&&i.c(),o=(0,a.cSb)(),this.first=e},m:function(t,n){(0,a.$Tr)(t,e,n),i&&i.m(t,n),(0,a.$Tr)(t,o,n),r=!0},p:function(t,e){(n=t)[21]<n[12]?i?(i.p(n,e),4352&e&&(0,a.Ui)(i,1)):((i=At(n)).c(),(0,a.Ui)(i,1),i.m(o.parentNode,o)):i&&((0,a.dvw)(),(0,a.etI)(i,1,1,(function(){i=null})),(0,a.gbL)())},i:function(t){r||((0,a.Ui)(i),r=!0)},o:function(t){(0,a.etI)(i),r=!1},d:function(t){t&&(0,a.ogt)(e),i&&i.d(t),t&&(0,a.ogt)(o)}}}function Gt(t){var n,e,o,r,i=t[14](t[8].length-t[12])+"";return{c:function(){n=(0,a.bGB)("div"),e=(0,a.fLW)(i),(0,a.Ljt)(n,"class","vc-log-tree-loadmore")},m:function(i,c){(0,a.$Tr)(i,n,c),(0,a.R3I)(n,e),o||(r=(0,a.oLt)(n,"click",t[18]),o=!0)},p:function(t,n){4352&n&&i!==(i=t[14](t[8].length-t[12])+"")&&(0,a.rTO)(e,i)},d:function(t){t&&(0,a.ogt)(n),o=!1,r()}}}function Nt(t){var n,e;return n=new Kt({props:{origData:t[16]("__proto__"),dataKey:"__proto__",keyType:"private",keyPath:t[3]+".__proto__",toggle:t[0]}}),{c:function(){(0,a.YCL)(n.$$.fragment)},m:function(t,o){(0,a.yef)(n,t,o),e=!0},p:function(t,e){var o={};8&e&&(o.keyPath=t[3]+".__proto__"),1&e&&(o.toggle=t[0]),n.$set(o)},i:function(t){e||((0,a.Ui)(n.$$.fragment,t),e=!0)},o:function(t){(0,a.etI)(n.$$.fragment,t),e=!1},d:function(t){(0,a.vpE)(n,t)}}}function Vt(t){var n,e,o,r,i,c,u;o=new Lt({props:{origData:t[1],dataKey:t[2],keyType:t[4]}});var s=t[6]&&t[5]&&Pt(t);return{c:function(){n=(0,a.bGB)("div"),e=(0,a.bGB)("div"),(0,a.YCL)(o.$$.fragment),r=(0,a.DhX)(),s&&s.c(),(0,a.Ljt)(e,"class","vc-log-tree-node"),(0,a.Ljt)(n,"class","vc-log-tree"),(0,a.Ljt)(n,"data-keypath",t[3]),(0,a.VHj)(n,"vc-toggle",t[5]),(0,a.VHj)(n,"vc-is-tree",t[6])},m:function(l,f){(0,a.$Tr)(l,n,f),(0,a.R3I)(n,e),(0,a.yef)(o,e,null),(0,a.R3I)(n,r),s&&s.m(n,null),i=!0,c||(u=(0,a.oLt)(e,"click",(0,a.XET)(t[15])),c=!0)},p:function(t,e){var r=e[0],c={};2&r&&(c.origData=t[1]),4&r&&(c.dataKey=t[2]),16&r&&(c.keyType=t[4]),o.$set(c),t[6]&&t[5]?s?(s.p(t,r),96&r&&(0,a.Ui)(s,1)):((s=Pt(t)).c(),(0,a.Ui)(s,1),s.m(n,null)):s&&((0,a.dvw)(),(0,a.etI)(s,1,1,(function(){s=null})),(0,a.gbL)()),(!i||8&r)&&(0,a.Ljt)(n,"data-keypath",t[3]),32&r&&(0,a.VHj)(n,"vc-toggle",t[5]),64&r&&(0,a.VHj)(n,"vc-is-tree",t[6])},i:function(t){i||((0,a.Ui)(o.$$.fragment,t),(0,a.Ui)(s),i=!0)},o:function(t){(0,a.etI)(o.$$.fragment,t),(0,a.etI)(s),i=!1},d:function(t){t&&(0,a.ogt)(n),(0,a.vpE)(o),s&&s.d(),c=!1,u()}}}function Wt(t,e,o){var r,i,a,u=e.origData,s=e.dataKey,l=void 0===s?void 0:s,f=e.keyPath,d=void 0===f?"":f,v=e.keyType,p=void 0===v?"":v,h=e.toggle,g=void 0===h?{}:h,m=!1,_=!1,b=!1,y=50,w=50;(0,c.H3)((function(){Dt.use()})),(0,c.ev)((function(){Dt.unuse()}));var E=function(t){"enum"===t?o(11,y+=50):"nonEnum"===t&&o(12,w+=50)};return t.$$set=function(t){"origData"in t&&o(1,u=t.origData),"dataKey"in t&&o(2,l=t.dataKey),"keyPath"in t&&o(3,d=t.keyPath),"keyType"in t&&o(4,p=t.keyType),"toggle"in t&&o(0,g=t.toggle)},t.$$.update=function(){1003&t.$$.dirty&&(o(5,m=g[d]||!1),o(6,_=!(u instanceof at.Tg)&&(n.kJ(u)||n.Kn(u))),_&&m&&(o(7,r=r||n.qr(n.MH(u))),o(8,i=i||n.qr(n.QK(u))),o(9,a=a||n._D(u)),o(10,b=n.Kn(u)&&-1===i.indexOf("__proto__"))))},[g,u,l,d,p,m,_,r,i,a,b,y,w,E,function(t){return"(..."+t+" Key"+(t>1?"s":"")+" Left)"},function(){o(5,m=!m),o(0,g[d]=m,g)},function(t){try{return u[t]}catch(t){return new at.Tg}},function(){return E("enum")},function(){return E("nonEnum")}]}var Kt=function(n){function e(t){var e;return e=n.call(this)||this,(0,a.S1n)((0,r.Z)(e),t,Wt,Vt,a.AqN,{origData:1,dataKey:2,keyPath:3,keyType:4,toggle:0}),e}return(0,i.Z)(e,n),(0,t.Z)(e,[{key:"origData",get:function(){return this.$$.ctx[1]},set:function(t){this.$$set({origData:t}),(0,a.yl1)()}},{key:"dataKey",get:function(){return this.$$.ctx[2]},set:function(t){this.$$set({dataKey:t}),(0,a.yl1)()}},{key:"keyPath",get:function(){return this.$$.ctx[3]},set:function(t){this.$$set({keyPath:t}),(0,a.yl1)()}},{key:"keyType",get:function(){return this.$$.ctx[4]},set:function(t){this.$$set({keyType:t}),(0,a.yl1)()}},{key:"toggle",get:function(){return this.$$.ctx[0]},set:function(t){this.$$set({toggle:t}),(0,a.yl1)()}}]),e}(a.f_C),Ht=Kt,Ft=__webpack_require__(7147),Zt={};Ft.Z&&Ft.Z.locals&&(Zt.locals=Ft.Z.locals);var qt,Xt=0,zt={};zt.styleTagTransform=b(),zt.setAttributes=h(),zt.insert=v().bind(null,"head"),zt.domAPI=f(),zt.insertStyleElement=m(),Zt.use=function(t){return zt.options=t||{},Xt++||(qt=s()(Ft.Z,zt)),Zt},Zt.unuse=function(){Xt>0&&!--Xt&&(qt(),qt=null)};var Yt=Zt;function Jt(t,n,e){var o=t.slice();return o[9]=n[e],o[11]=e,o}function Qt(t,n,e){var o=t.slice();return o[12]=n[e],o}function tn(t){for(var n,e,o,r,i,c,u,s,l,f,d,v,p,h=[],g=new Map,m=t[0].groupLevel&&nn(t),_=t[2]>0&&on(t),b=t[1]&&rn(t),y=t[0].repeated&&an(t),w=t[0].data,E=function(t){return t[11]},L=0;L<w.length;L+=1){var T=Jt(t,w,L),x=E(T);g.set(x,h[L]=sn(x,T))}return l=new dt({props:{handler:t[6]}}),{c:function(){n=(0,a.bGB)("div"),m&&m.c(),e=(0,a.DhX)(),_&&_.c(),o=(0,a.DhX)(),b&&b.c(),r=(0,a.DhX)(),y&&y.c(),i=(0,a.DhX)(),c=(0,a.bGB)("div");for(var d=0;d<h.length;d+=1)h[d].c();u=(0,a.DhX)(),s=(0,a.bGB)("div"),(0,a.YCL)(l.$$.fragment),(0,a.Ljt)(c,"class","vc-log-content"),(0,a.Ljt)(s,"class","vc-logrow-icon"),(0,a.Ljt)(n,"class",f="vc-log-row vc-log-"+t[0].type),(0,a.VHj)(n,"vc-log-input","input"===t[0].cmdType),(0,a.VHj)(n,"vc-log-output","output"===t[0].cmdType),(0,a.VHj)(n,"vc-log-group",t[2]>0),(0,a.VHj)(n,"vc-toggle",1===t[2])},m:function(f,g){(0,a.$Tr)(f,n,g),m&&m.m(n,null),(0,a.R3I)(n,e),_&&_.m(n,null),(0,a.R3I)(n,o),b&&b.m(n,null),(0,a.R3I)(n,r),y&&y.m(n,null),(0,a.R3I)(n,i),(0,a.R3I)(n,c);for(var w=0;w<h.length;w+=1)h[w].m(c,null);(0,a.R3I)(n,u),(0,a.R3I)(n,s),(0,a.yef)(l,s,null),d=!0,v||(p=(0,a.oLt)(n,"click",t[5]),v=!0)},p:function(t,u){t[0].groupLevel?m?m.p(t,u):((m=nn(t)).c(),m.m(n,e)):m&&(m.d(1),m=null),t[2]>0?_||((_=on(t)).c(),_.m(n,o)):_&&(_.d(1),_=null),t[1]?b?b.p(t,u):((b=rn(t)).c(),b.m(n,r)):b&&(b.d(1),b=null),t[0].repeated?y?y.p(t,u):((y=an(t)).c(),y.m(n,i)):y&&(y.d(1),y=null),17&u&&(w=t[0].data,(0,a.dvw)(),h=(0,a.GQg)(h,u,E,1,t,w,g,c,a.cly,sn,null,Jt),(0,a.gbL)()),(!d||1&u&&f!==(f="vc-log-row vc-log-"+t[0].type))&&(0,a.Ljt)(n,"class",f),1&u&&(0,a.VHj)(n,"vc-log-input","input"===t[0].cmdType),1&u&&(0,a.VHj)(n,"vc-log-output","output"===t[0].cmdType),5&u&&(0,a.VHj)(n,"vc-log-group",t[2]>0),5&u&&(0,a.VHj)(n,"vc-toggle",1===t[2])},i:function(t){if(!d){for(var n=0;n<w.length;n+=1)(0,a.Ui)(h[n]);(0,a.Ui)(l.$$.fragment,t),d=!0}},o:function(t){for(var n=0;n<h.length;n+=1)(0,a.etI)(h[n]);(0,a.etI)(l.$$.fragment,t),d=!1},d:function(t){t&&(0,a.ogt)(n),m&&m.d(),_&&_.d(),b&&b.d(),y&&y.d();for(var e=0;e<h.length;e+=1)h[e].d();(0,a.vpE)(l),v=!1,p()}}}function nn(t){for(var n,e=new Array(t[0].groupLevel),o=[],r=0;r<e.length;r+=1)o[r]=en(Qt(t,e,r));return{c:function(){for(var t=0;t<o.length;t+=1)o[t].c();n=(0,a.cSb)()},m:function(t,e){for(var r=0;r<o.length;r+=1)o[r].m(t,e);(0,a.$Tr)(t,n,e)},p:function(t,r){if(1&r){var i;for(e=new Array(t[0].groupLevel),i=0;i<e.length;i+=1){var a=Qt(t,e,i);o[i]?o[i].p(a,r):(o[i]=en(a),o[i].c(),o[i].m(n.parentNode,n))}for(;i<o.length;i+=1)o[i].d(1);o.length=e.length}},d:function(t){(0,a.RMB)(o,t),t&&(0,a.ogt)(n)}}}function en(t){var n;return{c:function(){n=(0,a.bGB)("i"),(0,a.Ljt)(n,"class","vc-log-padding")},m:function(t,e){(0,a.$Tr)(t,n,e)},p:a.ZTd,d:function(t){t&&(0,a.ogt)(n)}}}function on(t){var n;return{c:function(){n=(0,a.bGB)("div"),(0,a.Ljt)(n,"class","vc-log-group-toggle")},m:function(t,e){(0,a.$Tr)(t,n,e)},d:function(t){t&&(0,a.ogt)(n)}}}function rn(t){var n,e;return{c:function(){n=(0,a.bGB)("div"),e=(0,a.fLW)(t[3]),(0,a.Ljt)(n,"class","vc-log-time")},m:function(t,o){(0,a.$Tr)(t,n,o),(0,a.R3I)(n,e)},p:function(t,n){8&n&&(0,a.rTO)(e,t[3])},d:function(t){t&&(0,a.ogt)(n)}}}function an(t){var n,e,o,r=t[0].repeated+"";return{c:function(){n=(0,a.bGB)("div"),e=(0,a.bGB)("i"),o=(0,a.fLW)(r),(0,a.Ljt)(n,"class","vc-log-repeat")},m:function(t,r){(0,a.$Tr)(t,n,r),(0,a.R3I)(n,e),(0,a.R3I)(e,o)},p:function(t,n){1&n&&r!==(r=t[0].repeated+"")&&(0,a.rTO)(o,r)},d:function(t){t&&(0,a.ogt)(n)}}}function cn(t){var n,e;return n=new Lt({props:{origData:t[9].origData,style:t[9].style}}),{c:function(){(0,a.YCL)(n.$$.fragment)},m:function(t,o){(0,a.yef)(n,t,o),e=!0},p:function(t,e){var o={};1&e&&(o.origData=t[9].origData),1&e&&(o.style=t[9].style),n.$set(o)},i:function(t){e||((0,a.Ui)(n.$$.fragment,t),e=!0)},o:function(t){(0,a.etI)(n.$$.fragment,t),e=!1},d:function(t){(0,a.vpE)(n,t)}}}function un(t){var n,e;return n=new Ht({props:{origData:t[9].origData,keyPath:String(t[11]),toggle:t[0].toggle}}),{c:function(){(0,a.YCL)(n.$$.fragment)},m:function(t,o){(0,a.yef)(n,t,o),e=!0},p:function(t,e){var o={};1&e&&(o.origData=t[9].origData),1&e&&(o.keyPath=String(t[11])),1&e&&(o.toggle=t[0].toggle),n.$set(o)},i:function(t){e||((0,a.Ui)(n.$$.fragment,t),e=!0)},o:function(t){(0,a.etI)(n.$$.fragment,t),e=!1},d:function(t){(0,a.vpE)(n,t)}}}function sn(t,n){var e,o,r,i,c,u,s=[un,cn],l=[];function f(t,n){return 1&n&&(o=null),null==o&&(o=!!t[4](t[9].origData)),o?0:1}return r=f(n,-1),i=l[r]=s[r](n),{key:t,first:null,c:function(){e=(0,a.cSb)(),i.c(),c=(0,a.cSb)(),this.first=e},m:function(t,n){(0,a.$Tr)(t,e,n),l[r].m(t,n),(0,a.$Tr)(t,c,n),u=!0},p:function(t,e){var o=r;(r=f(n=t,e))===o?l[r].p(n,e):((0,a.dvw)(),(0,a.etI)(l[o],1,1,(function(){l[o]=null})),(0,a.gbL)(),(i=l[r])?i.p(n,e):(i=l[r]=s[r](n)).c(),(0,a.Ui)(i,1),i.m(c.parentNode,c))},i:function(t){u||((0,a.Ui)(i),u=!0)},o:function(t){(0,a.etI)(i),u=!1},d:function(t){t&&(0,a.ogt)(e),l[r].d(t),t&&(0,a.ogt)(c)}}}function ln(t){var n,e,o=t[0]&&tn(t);return{c:function(){o&&o.c(),n=(0,a.cSb)()},m:function(t,r){o&&o.m(t,r),(0,a.$Tr)(t,n,r),e=!0},p:function(t,e){var r=e[0];t[0]?o?(o.p(t,r),1&r&&(0,a.Ui)(o,1)):((o=tn(t)).c(),(0,a.Ui)(o,1),o.m(n.parentNode,n)):o&&((0,a.dvw)(),(0,a.etI)(o,1,1,(function(){o=null})),(0,a.gbL)())},i:function(t){e||((0,a.Ui)(o),e=!0)},o:function(t){(0,a.etI)(o),e=!1},d:function(t){o&&o.d(t),t&&(0,a.ogt)(n)}}}function fn(t,e,o){var r=e.log,i=e.showTimestamps,a=void 0!==i&&i,u=e.groupHeader,s=void 0===u?0:u,l=(0,c.x)(),f="",d=function(t,n){var e="000"+t;return e.substring(e.length-n)};(0,c.H3)((function(){Yt.use()})),(0,c.ev)((function(){Yt.unuse()}));return t.$$set=function(t){"log"in t&&o(0,r=t.log),"showTimestamps"in t&&o(1,a=t.showTimestamps),"groupHeader"in t&&o(2,s=t.groupHeader)},t.$$.update=function(){if(3&t.$$.dirty&&a){var n=new Date(r.date);o(3,f=d(n.getHours(),2)+":"+d(n.getMinutes(),2)+":"+d(n.getSeconds(),2)+":"+d(n.getMilliseconds(),3))}},[r,a,s,f,function(t){return!(t instanceof at.Tg)&&(n.kJ(t)||n.Kn(t))},function(){s>0&&l("groupCollapsed",{groupLabel:r.groupLabel,groupHeader:1===s?2:1,isGroupCollapsed:1===s})},function(){var t=[];try{for(var e=0;e<r.data.length;e++)n.HD(r.data[e].origData)||n.hj(r.data[e].origData)?t.push(r.data[e].origData):t.push(n.hZ(r.data[e].origData,{maxDepth:10,keyMaxLen:1e4,pretty:!1,standardJSON:!0}))}catch(t){}return t.join(" ")}]}var dn=function(n){function e(t){var e;return e=n.call(this)||this,(0,a.S1n)((0,r.Z)(e),t,fn,ln,a.AqN,{log:0,showTimestamps:1,groupHeader:2}),e}return(0,i.Z)(e,n),(0,t.Z)(e,[{key:"log",get:function(){return this.$$.ctx[0]},set:function(t){this.$$set({log:t}),(0,a.yl1)()}},{key:"showTimestamps",get:function(){return this.$$.ctx[1]},set:function(t){this.$$set({showTimestamps:t}),(0,a.yl1)()}},{key:"groupHeader",get:function(){return this.$$.ctx[2]},set:function(t){this.$$set({groupHeader:t}),(0,a.yl1)()}}]),e}(a.f_C),vn=dn,pn=__webpack_require__(3903),hn=__webpack_require__(3327),gn={};hn.Z&&hn.Z.locals&&(gn.locals=hn.Z.locals);var mn,_n=0,bn={};bn.styleTagTransform=b(),bn.setAttributes=h(),bn.insert=v().bind(null,"head"),bn.domAPI=f(),bn.insertStyleElement=m(),gn.use=function(t){return bn.options=t||{},_n++||(mn=s()(hn.Z,bn)),gn},gn.unuse=function(){_n>0&&!--_n&&(mn(),mn=null)};var yn=gn,wn=__webpack_require__(4264),En=__webpack_require__.n(wn),Ln=function(){function t(t){console.debug("[vConsole] `ResizeObserver` is not supported in the browser, vConsole cannot render correctly.");t([{contentRect:{height:30}}],this)}var n=t.prototype;return n.disconnect=function(){},n.observe=function(t,n){},n.unobserve=function(t){},t}(),Tn=function(){return"function"==typeof window.ResizeObserver},xn=function(){return window.ResizeObserver||Ln};function Cn(t){var n,e,o=t[6].default,r=(0,a.nuO)(o,t,t[5],null);return{c:function(){n=(0,a.bGB)("div"),r&&r.c(),(0,a.Ljt)(n,"class","vc-scroller-item"),(0,a.czc)(n,"display",t[0]?"block":"none",!1),(0,a.czc)(n,"top",t[3]?t[1]+"px":"auto",!1)},m:function(o,i){(0,a.$Tr)(o,n,i),r&&r.m(n,null),t[7](n),e=!0},p:function(t,i){var c=i[0];r&&r.p&&(!e||32&c)&&(0,a.kmG)(r,o,t,t[5],e?(0,a.u2N)(o,t[5],c,null):(0,a.VOJ)(t[5]),null),1&c&&(0,a.czc)(n,"display",t[0]?"block":"none",!1),2&c&&(0,a.czc)(n,"top",t[3]?t[1]+"px":"auto",!1)},i:function(t){e||((0,a.Ui)(r,t),e=!0)},o:function(t){(0,a.etI)(r,t),e=!1},d:function(e){e&&(0,a.ogt)(n),r&&r.d(e),t[7](null)}}}function On(t,n,e){var o,r=n.$$slots,i=void 0===r?{}:r,u=n.$$scope,s=n.show,l=void 0===s?!Tn():s,f=n.top,d=n.onResize,v=void 0===d?function(){}:d,p=null,h=Tn();return(0,c.H3)((function(){if(l&&v(o.getBoundingClientRect().height),h){var t=xn();(p=new t((function(t){var n=t[0];l&&v(n.contentRect.height)}))).observe(o)}})),(0,c.ev)((function(){h&&p.disconnect()})),t.$$set=function(t){"show"in t&&e(0,l=t.show),"top"in t&&e(1,f=t.top),"onResize"in t&&e(4,v=t.onResize),"$$scope"in t&&e(5,u=t.$$scope)},[l,f,o,h,v,u,i,function(t){a.VnY[t?"unshift":"push"]((function(){e(2,o=t)}))}]}var In=function(n){function e(t){var e;return e=n.call(this)||this,(0,a.S1n)((0,r.Z)(e),t,On,Cn,a.N8,{show:0,top:1,onResize:4}),e}return(0,i.Z)(e,n),(0,t.Z)(e,[{key:"show",get:function(){return this.$$.ctx[0]},set:function(t){this.$$set({show:t}),(0,a.yl1)()}},{key:"top",get:function(){return this.$$.ctx[1]},set:function(t){this.$$set({top:t}),(0,a.yl1)()}},{key:"onResize",get:function(){return this.$$.ctx[4]},set:function(t){this.$$set({onResize:t}),(0,a.yl1)()}}]),e}(a.f_C),Dn=In,$n=function(){function t(){this._x=0,this._endX=0,this._v=0,this._startTime=0,this._endTime=0}var n=t.prototype;return n.set=function(t,n,e,o){this._x=t,this._endX=n,this._v=(n-t)/e,this._startTime=o||Date.now(),this._endTime=this._startTime+e},n.x=function(t){if(this.done(t))return this._endX;var n=t-this._startTime;return this._x+this._v*n},n.dx=function(t){return this.done(t)?0:this._v},n.done=function(t){return t>=this._endTime},t}(),Rn=function(){function t(t){this._drag=void 0,this._dragLog=void 0,this._x=0,this._v=0,this._startTime=0,this._drag=t,this._dragLog=Math.log(t)}var n=t.prototype;return n.set=function(t,n,e){this._x=t,this._v=n,this._startTime=e||Date.now()},n.x=function(t){var n=(t-this._startTime)/1e3;return this._x+this._v*Math.pow(this._drag,n)/this._dragLog-this._v/this._dragLog},n.dx=function(t){var n=(t-this._startTime)/1e3;return this._v*Math.pow(this._drag,n)},n.done=function(t){return Math.abs(this.dx(t))<3},t}(),kn=function(t,n){return t>n-.1&&t<n+.1},Pn=function(t){return kn(t,0)},Mn=function(){function t(t,n,e){this._solver=void 0,this._solution=void 0,this._endPosition=void 0,this._startTime=void 0,this._solver=function(t,n,e){var o=e,r=t,i=n,a=o*o-4*r*i;if(0==a){var c=-o/(2*r);return function(t,n){var e=t,o=n/(c*t);return{x:function(t){return(e+o*t)*Math.pow(Math.E,c*t)},dx:function(t){return(c*(e+o*t)+o)*Math.pow(Math.E,c*t)}}}}if(a>0){var u=(-o-Math.sqrt(a))/(2*r),s=(-o+Math.sqrt(a))/(2*r);return function(t,n){var e=(n-u*t)/(s-u),o=t-e;return{x:function(t){return o*Math.pow(Math.E,u*t)+e*Math.pow(Math.E,s*t)},dx:function(t){return o*u*Math.pow(Math.E,u*t)+e*s*Math.pow(Math.E,s*t)}}}}var l=Math.sqrt(4*r*i-o*o)/(2*r),f=-o/2*r;return function(t,n){var e=t,o=(n-f*t)/l;return{x:function(t){return Math.pow(Math.E,f*t)*(e*Math.cos(l*t)+o*Math.sin(l*t))},dx:function(t){var n=Math.pow(Math.E,f*t),r=Math.cos(l*t),i=Math.sin(l*t);return n*(o*l*r-e*l*i)+f*n*(o*i+e*r)}}}}(t,n,e),this._solution=null,this._endPosition=0,this._startTime=0}var n=t.prototype;return n.x=function(t){if(!this._solution)return 0;var n=(t-this._startTime)/1e3;return this._endPosition+this._solution.x(n)},n.dx=function(t){if(!this._solution)return 0;var n=(t-this._startTime)/1e3;return this._solution.dx(n)},n.set=function(t,n,e,o){o||(o=Date.now()),this._endPosition=t,n==t&&Pn(e)||(this._solution=this._solver(n-t,e),this._startTime=o)},n.done=function(t){return t||(t=Date.now()),kn(this.x(t),this._endPosition)&&Pn(this.dx(t))},t}(),Sn=function(){function t(t,n){this._enableSpring=n,this._getExtend=void 0,this._friction=new Rn(.05),this._spring=new Mn(1,90,20),this._toEdge=!1,this._getExtend=t}var n=t.prototype;return n.set=function(t,n,e){if(void 0===e&&(e=Date.now()),this._friction.set(t,n,e),t>0&&n>=0)this._toEdge=!0,this._enableSpring&&this._spring.set(0,t,n,e);else{var o=this._getExtend();t<-o&&n<=0?(this._toEdge=!0,this._enableSpring&&this._spring.set(-o,t,n,e)):this._toEdge=!1}},n.x=function(t){if(this._enableSpring&&this._toEdge)return this._spring.x(t);var n=this._friction.x(t),e=this._friction.dx(t);if(n>0&&e>=0){if(this._toEdge=!0,!this._enableSpring)return 0;this._spring.set(0,n,e,t)}else{var o=this._getExtend();if(n<-o&&e<=0){if(this._toEdge=!0,!this._enableSpring)return-o;this._spring.set(-o,n,e,t)}}return n},n.dx=function(t){return this._toEdge?this._enableSpring?this._spring.dx(t):0:this._friction.dx(t)},n.done=function(t){return this._toEdge?!this._enableSpring||this._spring.done(t):this._friction.done(t)},t}();function jn(t,n){var e,o;return function r(){if(!o){var i=Date.now();n(i),t.done(i)||(e=requestAnimationFrame(r))}}(),{cancel:function(){cancelAnimationFrame(e),o=!0}}}var Bn=function(){function t(t,n){this._updatePosition=n,this._scrollModel=void 0,this._linearModel=void 0,this._startPosition=0,this._position=0,this._animate=null,this._getExtent=void 0,this._getExtent=t,this._scrollModel=new Sn(t,!1),this._linearModel=new $n}var n=t.prototype;return n.onTouchStart=function(){var t=this._position;if(t>0)t*=0;else{var n=this._getExtent();t<-n&&(t=0*(t+n)-n)}this._startPosition=this._position=t,this._animate&&(this._animate.cancel(),this._animate=null),this._updatePosition(-t)},n.onTouchMove=function(t,n){var e=n+this._startPosition;if(e>0)e*=0;else{var o=this._getExtent();e<-o&&(e=0*(e+o)-o)}this._position=e,this._updatePosition(-e)},n.onTouchEnd=function(t,n,e,o){var r=this,i=n+this._startPosition;if(i>0)i*=0;else{var a=this._getExtent();i<-a&&(i=0*(i+a)-a)}if(this._position=i,this._updatePosition(-i),!(Math.abs(n)<=.1&&Math.abs(o)<=.1)){var c=this._scrollModel;c.set(i,o),this._animate=jn(c,(function(t){var n=r._position=c.x(t);r._updatePosition(-n)}))}},n.onTouchCancel=function(){var t=this,n=this._position;if(n>0)n*=0;else{var e=this._getExtent();n<-e&&(n=0*(n+e)-e)}this._position=n;var o=this._scrollModel;o.set(n,0),this._animate=jn(o,(function(n){var e=t._position=o.x(n);t._updatePosition(-e)}))},n.onWheel=function(t,n){var e=this._position-n;if(this._animate&&(this._animate.cancel(),this._animate=null),e>0)e=0;else{var o=this._getExtent();e<-o&&(e=-o)}this._position=e,this._updatePosition(-e)},n.getPosition=function(){return-this._position},n.updatePosition=function(t){var n=-t-this._position;this._startPosition+=n,this._position+=n;var e=this._position;this._updatePosition(-e);var o=this._scrollModel,r=Date.now();if(!o.done(r)){var i=o.dx(r);o.set(e,i,r)}},n.scrollTo=function(t,n){var e=this;if(this._animate&&(this._animate.cancel(),this._animate=null),n>0){var o=this._linearModel;o.set(this._position,-t,n),this._animate=jn(this._linearModel,(function(t){var n=e._position=o.x(t);e._updatePosition(-n)}))}else this._updatePosition(t)},t}();function An(t,n){var e="undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(e)return(e=e.call(t)).next.bind(e);if(Array.isArray(t)||(e=function(t,n){if(!t)return;if("string"==typeof t)return Un(t,n);var e=Object.prototype.toString.call(t).slice(8,-1);"Object"===e&&t.constructor&&(e=t.constructor.name);if("Map"===e||"Set"===e)return Array.from(t);if("Arguments"===e||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e))return Un(t,n)}(t))||n&&t&&"number"==typeof t.length){e&&(t=e);var o=0;return function(){return o>=t.length?{done:!0}:{done:!1,value:t[o++]}}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}function Un(t,n){(null==n||n>t.length)&&(n=t.length);for(var e=0,o=new Array(n);e<n;e++)o[e]=t[e];return o}var Gn=function(t){var n=null,e=!1,o=function o(){e=!1,t(),n=requestAnimationFrame((function(){n=null,e&&o()}))};return{trigger:function(){null===n?o():e=!0},cancel:function(){n&&(cancelAnimationFrame(n),e=!1,n=null)}}},Nn=function(){function t(t){var n=this;this._handler=t,this._touchId=null,this._startX=0,this._startY=0,this._historyX=[],this._historyY=[],this._historyTime=[],this._wheelDeltaX=0,this._wheelDeltaY=0,this._onTouchMove=function(){var t=n._historyX[n._historyX.length-1],e=n._historyY[n._historyY.length-1];n._handler.onTouchMove(t,e)},this._onWheel=Gn((function(){var t=n._wheelDeltaX,e=n._wheelDeltaY;n._wheelDeltaX=0,n._wheelDeltaY=0,n._handler.onWheel(t,e)})),this.handleTouchStart=function(t){var e;if("1"!==(null==(e=t.target.dataset)?void 0:e.scrollable)){t.preventDefault();var o=t.touches[0];n._touchId=o.identifier,n._startX=o.pageX,n._startY=o.pageY,n._historyX=[0],n._historyY=[0],n._historyTime=[Date.now()],n._handler.onTouchStart()}},this.handleTouchMove=function(t){var e;if("1"!==(null==(e=t.target.dataset)?void 0:e.scrollable)){t.preventDefault();var o=n._getTouchDelta(t);null!==o&&(n._historyX.push(o.x),n._historyY.push(o.y),n._historyTime.push(Date.now()),n._onTouchMove())}},this.handleTouchEnd=function(t){var e;if("1"!==(null==(e=t.target.dataset)?void 0:e.scrollable)){t.preventDefault();var o=n._getTouchDelta(t);if(null!==o){for(var r=0,i=0,a=Date.now(),c=o.y,u=o.x,s=n._historyTime,l=s.length-1;l>0;l-=1){var f=a-s[l];if(f>30){r=1e3*(u-n._historyX[l])/f,i=1e3*(c-n._historyY[l])/f;break}}n._touchId=null,n._handler.onTouchEnd(o.x,o.y,r,i)}}},this.handleTouchCancel=function(t){var e;"1"!==(null==(e=t.target.dataset)?void 0:e.scrollable)&&(t.preventDefault(),null!==n._getTouchDelta(t)&&(n._touchId=null,n._handler.onTouchCancel()))},this.handleWheel=function(t){var e;"1"!==(null==(e=t.target.dataset)?void 0:e.scrollable)&&(t.preventDefault(),n._wheelDeltaX+=t.deltaX,n._wheelDeltaY+=t.deltaY,n._onWheel.trigger())}}return t.prototype._getTouchDelta=function(t){if(null===this._touchId)return null;for(var n,e=An(t.changedTouches);!(n=e()).done;){var o=n.value;if(o.identifier===this._touchId)return{x:o.pageX-this._startX,y:o.pageY-this._startY}}return null},t}(),Vn=__webpack_require__(1142),Wn={};Vn.Z&&Vn.Z.locals&&(Wn.locals=Vn.Z.locals);var Kn,Hn=0,Fn={};Fn.styleTagTransform=b(),Fn.setAttributes=h(),Fn.insert=v().bind(null,"head"),Fn.domAPI=f(),Fn.insertStyleElement=m(),Wn.use=function(t){return Fn.options=t||{},Hn++||(Kn=s()(Vn.Z,Fn)),Wn},Wn.unuse=function(){Hn>0&&!--Hn&&(Kn(),Kn=null)};var Zn=Wn,qn=function(){var t=[],n=[],e=0,o=0,r=0,i=0,a=0;return function(c,u,s){if(r===c&&i===u&&a===s)return t;var l=n.length,f=u<=o?Math.max(0,Math.min(u,Math.max(e,Math.min(o-1,s-l)))):u,d=e<=s?Math.max(s,Math.min(c,Math.max(e+1,Math.min(o,f+l)))):s;if(0===l||d-f<l){for(var v=t.length=n.length=s-u,p=0;p<v;p+=1)n[p]=p,t[p]={key:p,index:p+u,show:!0};return e=u,o=s,r=c,i=u,a=s,t}var h=0,g=0,m=0,_=0;o<f||d<e?(m=f,_=f+l):e<f?(g=f-e,m=f,_=f+l):d<o?(g=l-(o-d),m=d-l,_=d):f<=e&&o<=d&&(m=e,_=o);for(var b=f;b<u;b+=1,h+=1){var y=n[(g+h)%l],w=t[b-f];w.key=y,w.index=b,w.show=!1}for(var E=u,L=0;E<s;E+=1){var T=void 0;m<=E&&E<_?(T=n[(g+h)%l],h+=1):(T=l+L,L+=1);var x=E-f;if(x<t.length){var C=t[x];C.key=T,C.index=E,C.show=!0}else t.push({key:T,index:E,show:!0})}for(var O=s;O<d;O+=1,h+=1){var I=n[(g+h)%l],D=t[O-f];D.key=I,D.index=O,D.show=!1}for(var $=0;$<t.length;$+=1)n[$]=t[$].key;return t.sort((function(t,n){return t.key-n.key})),e=f,o=d,r=c,i=u,a=s,t}},Xn=a.lig.Map,zn=function(t){return{}},Yn=function(t){return{}},Jn=function(t){return{}},Qn=function(t){return{}};function te(t,n,e){var o=t.slice();return o[53]=n[e],o[55]=e,o}var ne=function(t){return{item:1025&t[0]}},ee=function(t){return{item:t[0][t[53].index]}},oe=function(t){return{}},re=function(t){return{}};function ie(t){var n,e,o=t[24].header,r=(0,a.nuO)(o,t,t[31],re);return{c:function(){n=(0,a.bGB)("div"),r&&r.c(),(0,a.Ljt)(n,"class","vc-scroller-header")},m:function(o,i){(0,a.$Tr)(o,n,i),r&&r.m(n,null),t[25](n),e=!0},p:function(t,n){r&&r.p&&(!e||1&n[1])&&(0,a.kmG)(r,o,t,t[31],e?(0,a.u2N)(o,t[31],n,oe):(0,a.VOJ)(t[31]),re)},i:function(t){e||((0,a.Ui)(r,t),e=!0)},o:function(t){(0,a.etI)(r,t),e=!1},d:function(e){e&&(0,a.ogt)(n),r&&r.d(e),t[25](null)}}}function ae(t){var n,e=t[24].empty,o=(0,a.nuO)(e,t,t[31],Qn);return{c:function(){o&&o.c()},m:function(t,e){o&&o.m(t,e),n=!0},p:function(t,r){o&&o.p&&(!n||1&r[1])&&(0,a.kmG)(o,e,t,t[31],n?(0,a.u2N)(e,t[31],r,Jn):(0,a.VOJ)(t[31]),Qn)},i:function(t){n||((0,a.Ui)(o,t),n=!0)},o:function(t){(0,a.etI)(o,t),n=!1},d:function(t){o&&o.d(t)}}}function ce(t){for(var n,e,o=[],r=new Xn,i=t[10],c=function(t){return t[53].key},u=0;u<i.length;u+=1){var s=te(t,i,u),l=c(s);r.set(l,o[u]=se(l,s))}return{c:function(){for(var t=0;t<o.length;t+=1)o[t].c();n=(0,a.cSb)()},m:function(t,r){for(var i=0;i<o.length;i+=1)o[i].m(t,r);(0,a.$Tr)(t,n,r),e=!0},p:function(t,e){17921&e[0]|1&e[1]&&(i=t[10],(0,a.dvw)(),o=(0,a.GQg)(o,e,c,1,t,i,r,n.parentNode,a.cly,se,n,te),(0,a.gbL)())},i:function(t){if(!e){for(var n=0;n<i.length;n+=1)(0,a.Ui)(o[n]);e=!0}},o:function(t){for(var n=0;n<o.length;n+=1)(0,a.etI)(o[n]);e=!1},d:function(t){for(var e=0;e<o.length;e+=1)o[e].d(t);t&&(0,a.ogt)(n)}}}function ue(t){var n,e,o=t[24].item,r=(0,a.nuO)(o,t,t[31],ee),i=r||function(t){var n;return{c:function(){n=(0,a.fLW)("Missing template")},m:function(t,e){(0,a.$Tr)(t,n,e)},d:function(t){t&&(0,a.ogt)(n)}}}();return{c:function(){i&&i.c(),n=(0,a.DhX)()},m:function(t,o){i&&i.m(t,o),(0,a.$Tr)(t,n,o),e=!0},p:function(t,n){r&&r.p&&(!e||1025&n[0]|1&n[1])&&(0,a.kmG)(r,o,t,t[31],e?(0,a.u2N)(o,t[31],n,ne):(0,a.VOJ)(t[31]),ee)},i:function(t){e||((0,a.Ui)(i,t),e=!0)},o:function(t){(0,a.etI)(i,t),e=!1},d:function(t){i&&i.d(t),t&&(0,a.ogt)(n)}}}function se(t,n){var e,o,r;function i(){for(var t,e=arguments.length,o=new Array(e),r=0;r<e;r++)o[r]=arguments[r];return(t=n)[26].apply(t,[n[53]].concat(o))}return o=new Dn({props:{show:n[53].show,top:n[9][n[53].index],onResize:i,$$slots:{default:[ue]},$$scope:{ctx:n}}}),{key:t,first:null,c:function(){e=(0,a.cSb)(),(0,a.YCL)(o.$$.fragment),this.first=e},m:function(t,n){(0,a.$Tr)(t,e,n),(0,a.yef)(o,t,n),r=!0},p:function(t,e){n=t;var r={};1024&e[0]&&(r.show=n[53].show),1536&e[0]&&(r.top=n[9][n[53].index]),1024&e[0]&&(r.onResize=i),1025&e[0]|1&e[1]&&(r.$$scope={dirty:e,ctx:n}),o.$set(r)},i:function(t){r||((0,a.Ui)(o.$$.fragment,t),r=!0)},o:function(t){(0,a.etI)(o.$$.fragment,t),r=!1},d:function(t){t&&(0,a.ogt)(e),(0,a.vpE)(o,t)}}}function le(t){var n,e,o=t[24].footer,r=(0,a.nuO)(o,t,t[31],Yn);return{c:function(){n=(0,a.bGB)("div"),r&&r.c(),(0,a.Ljt)(n,"class","vc-scroller-footer")},m:function(o,i){(0,a.$Tr)(o,n,i),r&&r.m(n,null),t[28](n),e=!0},p:function(t,n){r&&r.p&&(!e||1&n[1])&&(0,a.kmG)(r,o,t,t[31],e?(0,a.u2N)(o,t[31],n,zn):(0,a.VOJ)(t[31]),Yn)},i:function(t){e||((0,a.Ui)(r,t),e=!0)},o:function(t){(0,a.etI)(r,t),e=!1},d:function(e){e&&(0,a.ogt)(n),r&&r.d(e),t[28](null)}}}function fe(t){var n,e,o=t[7]+"%",r=t[8]+"%";return{c:function(){n=(0,a.bGB)("div"),e=(0,a.bGB)("div"),(0,a.Ljt)(e,"class","vc-scroller-scrollbar-thumb"),(0,a.czc)(e,"height",o,!1),(0,a.czc)(e,"top",r,!1),(0,a.Ljt)(n,"class","vc-scroller-scrollbar-track"),(0,a.czc)(n,"display",t[7]<100?"block":"none",!1)},m:function(t,o){(0,a.$Tr)(t,n,o),(0,a.R3I)(n,e)},p:function(t,i){128&i[0]&&o!==(o=t[7]+"%")&&(0,a.czc)(e,"height",o,!1),256&i[0]&&r!==(r=t[8]+"%")&&(0,a.czc)(e,"top",r,!1),128&i[0]&&(0,a.czc)(n,"display",t[7]<100?"block":"none",!1)},d:function(t){t&&(0,a.ogt)(n)}}}function de(t){var n,e,o,r,i,c,u,s,l,f,d,v=t[15].header&&ie(t),p=[ce,ae],h=[];function g(t,n){return t[0].length?0:1}i=g(t),c=h[i]=p[i](t);var m=t[15].footer&&le(t),_=t[1]&&fe(t);return{c:function(){n=(0,a.bGB)("div"),e=(0,a.bGB)("div"),v&&v.c(),o=(0,a.DhX)(),r=(0,a.bGB)("div"),c.c(),u=(0,a.DhX)(),m&&m.c(),s=(0,a.DhX)(),_&&_.c(),(0,a.Ljt)(r,"class","vc-scroller-items"),(0,a.Ljt)(e,"class","vc-scroller-contents"),(0,a.Ljt)(n,"class","vc-scroller-viewport"),(0,a.VHj)(n,"static",!t[13])},m:function(c,p){(0,a.$Tr)(c,n,p),(0,a.R3I)(n,e),v&&v.m(e,null),(0,a.R3I)(e,o),(0,a.R3I)(e,r),h[i].m(r,null),t[27](r),(0,a.R3I)(e,u),m&&m.m(e,null),t[29](e),(0,a.R3I)(n,s),_&&_.m(n,null),t[30](n),l=!0,f||(d=[(0,a.oLt)(n,"touchstart",(function(){(0,a.sBU)(t[13]?t[11].handleTouchStart:t[12])&&(t[13]?t[11].handleTouchStart:t[12]).apply(this,arguments)})),(0,a.oLt)(n,"touchmove",(function(){(0,a.sBU)(t[13]?t[11].handleTouchMove:t[12])&&(t[13]?t[11].handleTouchMove:t[12]).apply(this,arguments)})),(0,a.oLt)(n,"touchend",(function(){(0,a.sBU)(t[13]?t[11].handleTouchEnd:t[12])&&(t[13]?t[11].handleTouchEnd:t[12]).apply(this,arguments)})),(0,a.oLt)(n,"touchcancel",(function(){(0,a.sBU)(t[13]?t[11].handleTouchCancel:t[12])&&(t[13]?t[11].handleTouchCancel:t[12]).apply(this,arguments)})),(0,a.oLt)(n,"wheel",(function(){(0,a.sBU)(t[13]?t[11].handleWheel:t[12])&&(t[13]?t[11].handleWheel:t[12]).apply(this,arguments)}))],f=!0)},p:function(u,s){(t=u)[15].header?v?(v.p(t,s),32768&s[0]&&(0,a.Ui)(v,1)):((v=ie(t)).c(),(0,a.Ui)(v,1),v.m(e,o)):v&&((0,a.dvw)(),(0,a.etI)(v,1,1,(function(){v=null})),(0,a.gbL)());var l=i;(i=g(t))===l?h[i].p(t,s):((0,a.dvw)(),(0,a.etI)(h[l],1,1,(function(){h[l]=null})),(0,a.gbL)(),(c=h[i])?c.p(t,s):(c=h[i]=p[i](t)).c(),(0,a.Ui)(c,1),c.m(r,null)),t[15].footer?m?(m.p(t,s),32768&s[0]&&(0,a.Ui)(m,1)):((m=le(t)).c(),(0,a.Ui)(m,1),m.m(e,null)):m&&((0,a.dvw)(),(0,a.etI)(m,1,1,(function(){m=null})),(0,a.gbL)()),t[1]?_?_.p(t,s):((_=fe(t)).c(),_.m(n,null)):_&&(_.d(1),_=null)},i:function(t){l||((0,a.Ui)(v),(0,a.Ui)(c),(0,a.Ui)(m),l=!0)},o:function(t){(0,a.etI)(v),(0,a.etI)(c),(0,a.etI)(m),l=!1},d:function(e){e&&(0,a.ogt)(n),v&&v.d(),h[i].d(),t[27](null),m&&m.d(),t[29](null),_&&_.d(),t[30](null),f=!1,(0,a.j7q)(d)}}}function ve(t,n,e){var o,r,i,u,s,l,f,d=n.$$slots,v=void 0===d?{}:d,p=n.$$scope,h=(0,a.XGm)(v),g=this&&this.__awaiter||function(t,n,e,o){return new(e||(e=Promise))((function(r,i){function a(t){try{u(o.next(t))}catch(t){i(t)}}function c(t){try{u(o.throw(t))}catch(t){i(t)}}function u(t){var n;t.done?r(t.value):(n=t.value,n instanceof e?n:new e((function(t){t(n)}))).then(a,c)}u((o=o.apply(t,n||[])).next())}))},m=n.items,_=n.itemKey,b=void 0===_?void 0:_,y=n.itemHeight,w=void 0===y?void 0:y,E=n.buffer,L=void 0===E?200:E,T=n.stickToBottom,x=void 0!==T&&T,C=n.scrollbar,O=void 0!==C&&C,I=n.start,D=void 0===I?0:I,$=n.end,R=void 0===$?0:$,k=0,P=0,M=0,S=0,j=100,B=0,A=[],U=[],G=[],N=qn(),V=function(){return Math.max(0,S+k+P-M)},W=!0,K=!1,H=[],F=!1,Z=!1,q=Tn(),X=function(t,n){var e;(0,c.H3)((function(){var o=t();if(o){n(o.getBoundingClientRect().height),e&&e.disconnect();var r=xn();(e=new r((function(t){var e=t[0];n(e.contentRect.height)}))).observe(o)}else n(0),e&&(e.disconnect(),e=null)})),(0,c.ev)((function(){e&&(e.disconnect(),e=null)}))},z=function(){var t=l.getPosition(),n=100/(S+k+P);e(8,B=t*n),e(7,j=M*n)},Y=function(t){var n=V();(t||l.getPosition()>n)&&l.updatePosition(n)},J=function(t){!function(t,n,o){for(var r=new Map,i=0;i<H.length;i+=1){var a=H[i],c=void 0===b?a:a[b];r.set(c,A[i])}e(9,U.length=A.length=t.length,U);for(var u=0,f=0;f<t.length;f+=1){var d=t[f],v=void 0===b?d:d[b];r.has(v)?A[f]=r.get(v):A[f]=o,e(9,U[f]=u,U),u+=A[f]}S=Math.max(u,n-k-P),H=t,q?(Q(t,l.getPosition(),n),e(6,s.style.height=S+"px",s),Y(W&&x),z()):Q(t,0,9e6)}(t,M,w)};function Q(t,n,o){for(var r=0,i=0;r<t.length&&i+A[r]<n-L;)i+=A[r],r+=1;for(e(16,D=r);r<t.length&&o&&i<n+o+L;)i+=A[r],r+=1;e(17,R=r),e(10,G=N(t.length,D,R))}var tt=function(t,n){return g(void 0,void 0,void 0,En().mark((function o(){var r,i,a,c;return En().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if(A[t]!==n&&0!==M){o.next=2;break}return o.abrupt("return");case 2:for(r=A[t],A[t]=n,i=m.length,a=t;a<i-1;a+=1)e(9,U[a+1]=U[a]+A[a],U);return S=Math.max(U[i-1]+A[i-1],M-k-P),c=l.getPosition(),K=!0,U[t]+r<c?l.updatePosition(c+n-r):Y(W&&x),o.next=12,new Promise((function(t){return setTimeout(t,0)}));case 12:Q(m,l.getPosition(),M),e(6,s.style.height=S+"px",s),z();case 15:case"end":return o.stop()}}),o)})))};(0,c.H3)((function(){e(23,F=!0),Zn.use()})),(0,c.ev)((function(){Zn.unuse()})),q&&(q&&(l=l||new Bn(V,(function(t){return g(void 0,void 0,void 0,En().mark((function n(){var o;return En().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(o=V(),W=Math.abs(t-o)<=1,e(5,u.style.transform="translateY("+-t+"px) translateZ(0)",u),z(),!K){n.next=8;break}K=!1,n.next=11;break;case 8:return n.next=10,new Promise((function(t){return setTimeout(t,0)}));case 10:Q(m,t,M);case 11:case"end":return n.stop()}}),n)})))})),e(11,f=f||new Nn(l))),!Z&&q&&(X((function(){return i}),(function(t){return g(void 0,void 0,void 0,En().mark((function n(){var o,r;return En().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(M!==t){n.next=2;break}return n.abrupt("return");case 2:for(M=t,o=0,r=0;r<m.length;r+=1)o+=A[r];return S=Math.max(o,M-P),e(6,s.style.height=S+"px",s),n.next=9,new Promise((function(t){return setTimeout(t,0)}));case 9:J(m),Q(m,l.getPosition(),M),0!==M&&Y(W&&x),z();case 13:case"end":return n.stop()}}),n)})))})),X((function(){return r}),(function(t){if(P!==t){P=t;for(var n=0,o=0;o<m.length;o+=1)n+=A[o];S=Math.max(n,M-k-P),e(6,s.style.height=S+"px",s),0!==M&&Y(W&&x),z()}})),X((function(){return o}),(function(t){k!==t&&(k=t,J(m),z())}))));var nt={scrollTo:function(t){if(q){var n=U[Math.max(0,Math.min(m.length-1,t))],e=Math.min(V(),n),o=Math.min(Math.floor(500*Math.abs(l.getPosition()-e)/2e3),500);l.scrollTo(e,o)}}};return t.$$set=function(t){"items"in t&&e(0,m=t.items),"itemKey"in t&&e(18,b=t.itemKey),"itemHeight"in t&&e(19,w=t.itemHeight),"buffer"in t&&e(20,L=t.buffer),"stickToBottom"in t&&e(21,x=t.stickToBottom),"scrollbar"in t&&e(1,O=t.scrollbar),"start"in t&&e(16,D=t.start),"end"in t&&e(17,R=t.end),"$$scope"in t&&e(31,p=t.$$scope)},t.$$.update=function(){8388609&t.$$.dirty[0]&&F&&(q||e(4,i.parentElement.style.height="auto",i),J(m),Z=!0)},[m,O,o,r,i,u,s,j,B,U,G,f,function(){},q,tt,h,D,R,b,w,L,x,nt,F,v,function(t){a.VnY[t?"unshift":"push"]((function(){e(2,o=t)}))},function(t,n){return tt(t.index,n)},function(t){a.VnY[t?"unshift":"push"]((function(){e(6,s=t)}))},function(t){a.VnY[t?"unshift":"push"]((function(){e(3,r=t)}))},function(t){a.VnY[t?"unshift":"push"]((function(){e(5,u=t)}))},function(t){a.VnY[t?"unshift":"push"]((function(){e(4,i=t),e(23,F),e(13,q),e(0,m)}))},p]}var pe=function(n){function e(t){var e;return e=n.call(this)||this,(0,a.S1n)((0,r.Z)(e),t,ve,de,a.N8,{items:0,itemKey:18,itemHeight:19,buffer:20,stickToBottom:21,scrollbar:1,start:16,end:17,handler:22},null,[-1,-1]),e}return(0,i.Z)(e,n),(0,t.Z)(e,[{key:"items",get:function(){return this.$$.ctx[0]},set:function(t){this.$$set({items:t}),(0,a.yl1)()}},{key:"itemKey",get:function(){return this.$$.ctx[18]},set:function(t){this.$$set({itemKey:t}),(0,a.yl1)()}},{key:"itemHeight",get:function(){return this.$$.ctx[19]},set:function(t){this.$$set({itemHeight:t}),(0,a.yl1)()}},{key:"buffer",get:function(){return this.$$.ctx[20]},set:function(t){this.$$set({buffer:t}),(0,a.yl1)()}},{key:"stickToBottom",get:function(){return this.$$.ctx[21]},set:function(t){this.$$set({stickToBottom:t}),(0,a.yl1)()}},{key:"scrollbar",get:function(){return this.$$.ctx[1]},set:function(t){this.$$set({scrollbar:t}),(0,a.yl1)()}},{key:"start",get:function(){return this.$$.ctx[16]},set:function(t){this.$$set({start:t}),(0,a.yl1)()}},{key:"end",get:function(){return this.$$.ctx[17]},set:function(t){this.$$set({end:t}),(0,a.yl1)()}},{key:"handler",get:function(){return this.$$.ctx[22]}}]),e}(a.f_C),he=pe;function ge(t){var n;return{c:function(){(n=(0,a.bGB)("div")).textContent="Empty",(0,a.Ljt)(n,"slot","empty"),(0,a.Ljt)(n,"class","vc-plugin-empty")},m:function(t,e){(0,a.$Tr)(t,n,e)},p:a.ZTd,d:function(t){t&&(0,a.ogt)(n)}}}function me(t){var n,e;return(n=new vn({props:{slot:"item",log:t[16],showTimestamps:t[1],groupHeader:t[16].groupHeader}})).$on("groupCollapsed",t[6]),{c:function(){(0,a.YCL)(n.$$.fragment)},m:function(t,o){(0,a.yef)(n,t,o),e=!0},p:function(t,e){var o={};65536&e&&(o.log=t[16]),2&e&&(o.showTimestamps=t[1]),65536&e&&(o.groupHeader=t[16].groupHeader),n.$set(o)},i:function(t){e||((0,a.Ui)(n.$$.fragment,t),e=!0)},o:function(t){(0,a.etI)(n.$$.fragment,t),e=!1},d:function(t){(0,a.vpE)(n,t)}}}function _e(t){var n,e;return(n=new pn.Z({})).$on("filterText",t[5]),{c:function(){(0,a.YCL)(n.$$.fragment)},m:function(t,o){(0,a.yef)(n,t,o),e=!0},p:a.ZTd,i:function(t){e||((0,a.Ui)(n.$$.fragment,t),e=!0)},o:function(t){(0,a.etI)(n.$$.fragment,t),e=!1},d:function(t){(0,a.vpE)(n,t)}}}function be(t){var n,e,o=t[0]&&_e(t);return{c:function(){o&&o.c(),n=(0,a.cSb)()},m:function(t,r){o&&o.m(t,r),(0,a.$Tr)(t,n,r),e=!0},p:function(t,e){t[0]?o?(o.p(t,e),1&e&&(0,a.Ui)(o,1)):((o=_e(t)).c(),(0,a.Ui)(o,1),o.m(n.parentNode,n)):o&&((0,a.dvw)(),(0,a.etI)(o,1,1,(function(){o=null})),(0,a.gbL)())},i:function(t){e||((0,a.Ui)(o),e=!0)},o:function(t){(0,a.etI)(o),e=!1},d:function(t){o&&o.d(t),t&&(0,a.ogt)(n)}}}function ye(t){var n,e,o,r;function i(n){t[15](n)}var c={items:t[4],itemKey:"_id",itemHeight:30,buffer:100,stickToBottom:!0,scrollbar:!0,$$slots:{footer:[be],item:[me,function(t){return{16:t.item}},function(t){return t.item?65536:0}],empty:[ge]},$$scope:{ctx:t}};return void 0!==t[3]&&(c.handler=t[3]),e=new he({props:c}),a.VnY.push((function(){return(0,a.akz)(e,"handler",i)})),{c:function(){n=(0,a.bGB)("div"),(0,a.YCL)(e.$$.fragment),(0,a.Ljt)(n,"class","vc-plugin-content"),(0,a.VHj)(n,"vc-logs-has-cmd",t[0])},m:function(t,o){(0,a.$Tr)(t,n,o),(0,a.yef)(e,n,null),r=!0},p:function(t,r){var i=r[0],c={};16&i&&(c.items=t[4]),196611&i&&(c.$$scope={dirty:i,ctx:t}),!o&&8&i&&(o=!0,c.handler=t[3],(0,a.hjT)((function(){return o=!1}))),e.$set(c),1&i&&(0,a.VHj)(n,"vc-logs-has-cmd",t[0])},i:function(t){r||((0,a.Ui)(e.$$.fragment,t),r=!0)},o:function(t){(0,a.etI)(e.$$.fragment,t),r=!1},d:function(t){t&&(0,a.ogt)(n),(0,a.vpE)(e)}}}function we(t,n,e){var o,r=a.ZTd;t.$$.on_destroy.push((function(){return r()}));var i,u,s=n.pluginId,l=void 0===s?"default":s,f=n.showCmd,d=void 0!==f&&f,v=n.filterType,p=void 0===v?"all":v,h=n.showTimestamps,g=void 0!==h&&h,m=!1,_="",b=[];(0,c.H3)((function(){yn.use()})),(0,c.ev)((function(){yn.unuse()}));return t.$$set=function(t){"pluginId"in t&&e(7,l=t.pluginId),"showCmd"in t&&e(0,d=t.showCmd),"filterType"in t&&e(8,p=t.filterType),"showTimestamps"in t&&e(1,g=t.showTimestamps)},t.$$.update=function(){29056&t.$$.dirty&&(m||(e(2,i=ct.O.get(l)),r(),r=(0,a.LdU)(i,(function(t){return e(14,o=t)})),e(12,m=!0)),e(4,b=o.logList.filter((function(t){return("all"===p||p===t.type)&&(""===_||(0,at.HX)(t,_))&&!t.groupCollapsed}))))},[d,g,i,u,b,function(t){e(13,_=t.detail.filterText||"")},function(t){var n=t.detail.groupLabel,e=t.detail.groupHeader,o=t.detail.isGroupCollapsed;i.update((function(t){return t.logList.forEach((function(t){t.groupLabel===n&&(t.groupHeader>0?t.groupHeader=e:t.groupCollapsed=o)})),t}))},l,p,function(){u.scrollTo(0)},function(){u.scrollTo(b.length-1)},{fixedHeight:!0},m,_,o,function(t){e(3,u=t)}]}var Ee=function(n){function e(t){var e;return e=n.call(this)||this,(0,a.S1n)((0,r.Z)(e),t,we,ye,a.N8,{pluginId:7,showCmd:0,filterType:8,showTimestamps:1,scrollToTop:9,scrollToBottom:10,options:11}),e}return(0,i.Z)(e,n),(0,t.Z)(e,[{key:"pluginId",get:function(){return this.$$.ctx[7]},set:function(t){this.$$set({pluginId:t}),(0,a.yl1)()}},{key:"showCmd",get:function(){return this.$$.ctx[0]},set:function(t){this.$$set({showCmd:t}),(0,a.yl1)()}},{key:"filterType",get:function(){return this.$$.ctx[8]},set:function(t){this.$$set({filterType:t}),(0,a.yl1)()}},{key:"showTimestamps",get:function(){return this.$$.ctx[1]},set:function(t){this.$$set({showTimestamps:t}),(0,a.yl1)()}},{key:"scrollToTop",get:function(){return this.$$.ctx[9]}},{key:"scrollToBottom",get:function(){return this.$$.ctx[10]}},{key:"options",get:function(){return this.$$.ctx[11]}}]),e}(a.f_C),Le=Ee,Te=__webpack_require__(5629),xe=function(){function t(t){this.model=void 0,this.pluginId=void 0,this.pluginId=t}return t.prototype.destroy=function(){this.model=void 0},t}(),Ce=function(t){function n(){for(var n,e=arguments.length,o=new Array(e),r=0;r<e;r++)o[r]=arguments[r];return(n=t.call.apply(t,[this].concat(o))||this).model=Te.W.getSingleton(Te.W,"VConsoleLogModel"),n}(0,i.Z)(n,t);var e=n.prototype;return e.log=function(){for(var t=arguments.length,n=new Array(t),e=0;e<t;e++)n[e]=arguments[e];this.addLog.apply(this,["log"].concat(n))},e.info=function(){for(var t=arguments.length,n=new Array(t),e=0;e<t;e++)n[e]=arguments[e];this.addLog.apply(this,["info"].concat(n))},e.debug=function(){for(var t=arguments.length,n=new Array(t),e=0;e<t;e++)n[e]=arguments[e];this.addLog.apply(this,["debug"].concat(n))},e.warn=function(){for(var t=arguments.length,n=new Array(t),e=0;e<t;e++)n[e]=arguments[e];this.addLog.apply(this,["warn"].concat(n))},e.error=function(){for(var t=arguments.length,n=new Array(t),e=0;e<t;e++)n[e]=arguments[e];this.addLog.apply(this,["error"].concat(n))},e.clear=function(){this.model&&this.model.clearPluginLog(this.pluginId)},e.addLog=function(t){if(this.model){for(var n=arguments.length,e=new Array(n>1?n-1:0),o=1;o<n;o++)e[o-1]=arguments[o];e.unshift("["+this.pluginId+"]"),this.model.addLog({type:t,origData:e},{noOrig:!0})}},n}(xe),Oe=function(t){function n(n,e){var o;return(o=t.call(this,n,e,Le,{pluginId:n,filterType:"all"})||this).model=Te.W.getSingleton(Te.W,"VConsoleLogModel"),o.isReady=!1,o.isShow=!1,o.isInBottom=!0,o.model.bindPlugin(n),o.exporter=new Ce(n),o}(0,i.Z)(n,t);var e=n.prototype;return e.onReady=function(){var n,e;t.prototype.onReady.call(this),this.model.maxLogNumber=Number(null==(n=this.vConsole.option.log)?void 0:n.maxLogNumber)||1e3,this.compInstance.showTimestamps=!(null==(e=this.vConsole.option.log)||!e.showTimestamps)},e.onRemove=function(){t.prototype.onRemove.call(this),this.model.unbindPlugin(this.id)},e.onAddTopBar=function(t){for(var n=this,e=["All","Log","Info","Warn","Error"],o=[],r=0;r<e.length;r++)o.push({name:e[r],data:{type:e[r].toLowerCase()},actived:0===r,className:"",onClick:function(t,e){if(e.type===n.compInstance.filterType)return!1;n.compInstance.filterType=e.type}});o[0].className="vc-actived",t(o)},e.onAddTool=function(t){var n=this;t([{name:"Clear",global:!1,onClick:function(t){n.model.clearPluginLog(n.id),n.vConsole.triggerEvent("clearLog")}},{name:"Top",global:!1,onClick:function(t){n.compInstance.scrollToTop()}},{name:"Bottom",global:!1,onClick:function(t){n.compInstance.scrollToBottom()}}])},e.onUpdateOption=function(){var t,n,e,o;(null==(t=this.vConsole.option.log)?void 0:t.maxLogNumber)!==this.model.maxLogNumber&&(this.model.maxLogNumber=Number(null==(e=this.vConsole.option.log)?void 0:e.maxLogNumber)||1e3);!(null==(n=this.vConsole.option.log)||!n.showTimestamps)!==this.compInstance.showTimestamps&&(this.compInstance.showTimestamps=!(null==(o=this.vConsole.option.log)||!o.showTimestamps))},n}(it),Ie=function(t){function e(){for(var n,e=arguments.length,o=new Array(e),r=0;r<e;r++)o[r]=arguments[r];return(n=t.call.apply(t,[this].concat(o))||this).onErrorHandler=void 0,n.resourceErrorHandler=void 0,n.rejectionHandler=void 0,n}(0,i.Z)(e,t);var o=e.prototype;return o.onReady=function(){t.prototype.onReady.call(this),this.bindErrors(),this.compInstance.showCmd=!0},o.onRemove=function(){t.prototype.onRemove.call(this),this.unbindErrors()},o.bindErrors=function(){n.FJ(window)&&n.mf(window.addEventListener)&&(this.catchWindowOnError(),this.catchResourceError(),this.catchUnhandledRejection())},o.unbindErrors=function(){n.FJ(window)&&n.mf(window.addEventListener)&&(window.removeEventListener("error",this.onErrorHandler),window.removeEventListener("error",this.resourceErrorHandler),window.removeEventListener("unhandledrejection",this.rejectionHandler))},o.catchWindowOnError=function(){var t=this;this.onErrorHandler=this.onErrorHandler?this.onErrorHandler:function(n){var e=n.message;n.filename&&(e+="\\n\\t"+n.filename.replace(location.origin,""),(n.lineno||n.colno)&&(e+=":"+n.lineno+":"+n.colno)),e+="\\n"+(!!n.error&&!!n.error.stack&&n.error.stack.toString()||""),t.model.addLog({type:"error",origData:[e]},{noOrig:!0})},window.removeEventListener("error",this.onErrorHandler),window.addEventListener("error",this.onErrorHandler)},o.catchResourceError=function(){var t=this;this.resourceErrorHandler=this.resourceErrorHandler?this.resourceErrorHandler:function(n){var e=n.target;if(["link","video","script","img","audio"].indexOf(e.localName)>-1){var o=e.href||e.src||e.currentSrc;t.model.addLog({type:"error",origData:["GET <"+e.localName+"> error: "+o]},{noOrig:!0})}},window.removeEventListener("error",this.resourceErrorHandler),window.addEventListener("error",this.resourceErrorHandler,!0)},o.catchUnhandledRejection=function(){var t=this;this.rejectionHandler=this.rejectionHandler?this.rejectionHandler:function(n){var e=n&&n.reason,o="Uncaught (in promise) ",r=[o,e];e instanceof Error&&(r=[o,{name:e.name,message:e.message,stack:e.stack}]),t.model.addLog({type:"error",origData:r},{noOrig:!0})},window.removeEventListener("unhandledrejection",this.rejectionHandler),window.addEventListener("unhandledrejection",this.rejectionHandler)},e}(Oe),De=function(t){function n(){return t.apply(this,arguments)||this}(0,i.Z)(n,t);var e=n.prototype;return e.onReady=function(){t.prototype.onReady.call(this),this.printSystemInfo()},e.printSystemInfo=function(){var t=navigator.userAgent,n=[],e=t.match(/MicroMessenger\/([\d\.]+)/i),o=e&&e[1]?e[1]:null;"servicewechat.com"===location.host||console.info("[system]","Location:",location.href);var r=t.match(/(ipod).*\s([\d_]+)/i),i=t.match(/(ipad).*\s([\d_]+)/i),a=t.match(/(iphone)\sos\s([\d_]+)/i),c=t.match(/(android)\s([\d\.]+)/i),u=t.match(/(Mac OS X)\s([\d_]+)/i);n=[],c?n.push("Android "+c[2]):a?n.push("iPhone, iOS "+a[2].replace(/_/g,".")):i?n.push("iPad, iOS "+i[2].replace(/_/g,".")):r?n.push("iPod, iOS "+r[2].replace(/_/g,".")):u&&n.push("Mac, MacOS "+u[2].replace(/_/g,".")),o&&n.push("WeChat "+o),console.info("[system]","Client:",n.length?n.join(", "):"Unknown");var s=t.toLowerCase().match(/ nettype\/([^ ]+)/g);s&&s[0]&&(n=[(s=s[0].split("/"))[1]],console.info("[system]","Network:",n.length?n.join(", "):"Unknown")),console.info("[system]","UA:",t),setTimeout((function(){var t=window.performance||window.msPerformance||window.webkitPerformance;if(t&&t.timing){var n=t.timing;n.navigationStart&&console.info("[system]","navigationStart:",n.navigationStart),n.navigationStart&&n.domainLookupStart&&console.info("[system]","navigation:",n.domainLookupStart-n.navigationStart+"ms"),n.domainLookupEnd&&n.domainLookupStart&&console.info("[system]","dns:",n.domainLookupEnd-n.domainLookupStart+"ms"),n.connectEnd&&n.connectStart&&(n.connectEnd&&n.secureConnectionStart?console.info("[system]","tcp (ssl):",n.connectEnd-n.connectStart+"ms ("+(n.connectEnd-n.secureConnectionStart)+"ms)"):console.info("[system]","tcp:",n.connectEnd-n.connectStart+"ms")),n.responseStart&&n.requestStart&&console.info("[system]","request:",n.responseStart-n.requestStart+"ms"),n.responseEnd&&n.responseStart&&console.info("[system]","response:",n.responseEnd-n.responseStart+"ms"),n.domComplete&&n.domLoading&&(n.domContentLoadedEventStart&&n.domLoading?console.info("[system]","domComplete (domLoaded):",n.domComplete-n.domLoading+"ms ("+(n.domContentLoadedEventStart-n.domLoading)+"ms)"):console.info("[system]","domComplete:",n.domComplete-n.domLoading+"ms")),n.loadEventEnd&&n.loadEventStart&&console.info("[system]","loadEvent:",n.loadEventEnd-n.loadEventStart+"ms"),n.navigationStart&&n.loadEventEnd&&console.info("[system]","total (DOM):",n.loadEventEnd-n.navigationStart+"ms ("+(n.domComplete-n.navigationStart)+"ms)")}}),0)},n}(Oe),$e=__webpack_require__(3313),Re=__webpack_require__(643);function ke(t,n){var e="undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(e)return(e=e.call(t)).next.bind(e);if(Array.isArray(t)||(e=function(t,n){if(!t)return;if("string"==typeof t)return Pe(t,n);var e=Object.prototype.toString.call(t).slice(8,-1);"Object"===e&&t.constructor&&(e=t.constructor.name);if("Map"===e||"Set"===e)return Array.from(t);if("Arguments"===e||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e))return Pe(t,n)}(t))||n&&t&&"number"==typeof t.length){e&&(t=e);var o=0;return function(){return o>=t.length?{done:!0}:{done:!1,value:t[o++]}}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}function Pe(t,n){(null==n||n>t.length)&&(n=t.length);for(var e=0,o=new Array(n);e<n;e++)o[e]=t[e];return o}var Me=function(t,e){void 0===e&&(e={}),n.Kn(e)||(e={});var o=t?t.split("?"):[];if(o.shift(),o.length>0)for(var r,i=ke(o=o.join("?").split("&"));!(r=i()).done;){var a=r.value.split("=");try{e[a[0]]=decodeURIComponent(a[1])}catch(t){e[a[0]]=a[1]}}return e},Se=function(t,e){var o="";switch(t){case"":case"text":case"json":if(n.HD(e))try{o=JSON.parse(e),o=n.hZ(o,{maxDepth:10,keyMaxLen:1e4,pretty:!0,standardJSON:!0})}catch(t){o=n.id(String(e),1e4)}else n.Kn(e)||n.kJ(e)?o=n.hZ(e,{maxDepth:10,keyMaxLen:1e4,pretty:!0,standardJSON:!0}):void 0!==e&&(o=Object.prototype.toString.call(e));break;default:void 0!==e&&(o=Object.prototype.toString.call(e))}return o},je=function(t){if(!t)return null;var e=null;if("string"==typeof t)try{e=JSON.parse(t)}catch(n){var o=t.split("&");if(1===o.length)e=t;else{e={};for(var r,i=ke(o);!(r=i()).done;){var a=r.value.split("=");e[a[0]]=void 0===a[1]?"undefined":a[1]}}}else if(n.TW(t)){e={};for(var c,u=ke(t);!(c=u()).done;){var s=c.value,l=s[0],f=s[1];e[l]="string"==typeof f?f:"[object Object]"}}else if(n.PO(t))e=t;else{e="[object "+n.zl(t)+"]"}return e},Be=function(t){(void 0===t&&(t=""),t.startsWith("//"))&&(t=""+new URL(window.location.href).protocol+t);return t.startsWith("http")?new URL(t):new URL(t,window.location.href)},Ae=function(){this.id="",this.name="",this.method="",this.url="",this.status=0,this.statusText="",this.cancelState=0,this.readyState=0,this.header=null,this.responseType="",this.requestType=void 0,this.requestHeader=null,this.response=void 0,this.responseSize=0,this.responseSizeText="",this.startTime=0,this.startTimeText="",this.endTime=0,this.costTime=0,this.getData=null,this.postData=null,this.actived=!1,this.noVConsole=!1,this.id=(0,n.QI)()},Ue=function(t){function n(e){var o;return(o=t.call(this)||this)._response=void 0,new Proxy(e,n.Handler)||(0,r.Z)(o)}return(0,i.Z)(n,t),n}(Ae);Ue.Handler={get:function(t,n){return"response"===n?t._response:Reflect.get(t,n)},set:function(t,n,e){var o;switch(n){case"response":return t._response=Se(t.responseType,e),!0;case"url":var r=(null==(o=e=String(e))?void 0:o.replace(new RegExp("[/]*$"),"").split("/").pop())||"Unknown";Reflect.set(t,"name",r);var i=Me(e,t.getData);Reflect.set(t,"getData",i);break;case"status":var a=String(e)||"Unknown";Reflect.set(t,"statusText",a);break;case"startTime":if(e&&t.endTime){var c=t.endTime-e;Reflect.set(t,"costTime",c)}break;case"endTime":if(e&&t.startTime){var u=e-t.startTime;Reflect.set(t,"costTime",u)}}return Reflect.set(t,n,e)}};var Ge=function(){function t(t,n){var e=this;this.XMLReq=void 0,this.item=void 0,this.onUpdateCallback=void 0,this.XMLReq=t,this.XMLReq.onreadystatechange=function(){e.onReadyStateChange()},this.XMLReq.onabort=function(){e.onAbort()},this.XMLReq.ontimeout=function(){e.onTimeout()},this.item=new Ae,this.item.requestType="xhr",this.onUpdateCallback=n}var e=t.prototype;return e.get=function(t,n){switch(n){case"_noVConsole":return this.item.noVConsole;case"open":return this.getOpen(t);case"send":return this.getSend(t);case"setRequestHeader":return this.getSetRequestHeader(t);default:var e=Reflect.get(t,n);return"function"==typeof e?e.bind(t):e}},e.set=function(t,n,e){switch(n){case"_noVConsole":return void(this.item.noVConsole=!!e);case"onreadystatechange":return this.setOnReadyStateChange(t,n,e);case"onabort":return this.setOnAbort(t,n,e);case"ontimeout":return this.setOnTimeout(t,n,e)}return Reflect.set(t,n,e)},e.onReadyStateChange=function(){this.item.readyState=this.XMLReq.readyState,this.item.responseType=this.XMLReq.responseType,this.item.endTime=Date.now(),this.item.costTime=this.item.endTime-this.item.startTime,this.updateItemByReadyState(),this.item.response=Se(this.item.responseType,this.item.response),this.triggerUpdate()},e.onAbort=function(){this.item.cancelState=1,this.item.statusText="Abort",this.triggerUpdate()},e.onTimeout=function(){this.item.cancelState=3,this.item.statusText="Timeout",this.triggerUpdate()},e.triggerUpdate=function(){this.item.noVConsole||this.onUpdateCallback(this.item)},e.getOpen=function(t){var n=this,e=Reflect.get(t,"open");return function(){for(var o=arguments.length,r=new Array(o),i=0;i<o;i++)r[i]=arguments[i];var a=r[0],c=r[1];return n.item.method=a?a.toUpperCase():"GET",n.item.url=c||"",n.item.name=n.item.url.replace(new RegExp("[/]*$"),"").split("/").pop()||"",n.item.getData=Me(n.item.url,{}),n.triggerUpdate(),e.apply(t,r)}},e.getSend=function(t){var n=this,e=Reflect.get(t,"send");return function(){for(var o=arguments.length,r=new Array(o),i=0;i<o;i++)r[i]=arguments[i];var a=r[0];return n.item.postData=je(a),n.triggerUpdate(),e.apply(t,r)}},e.getSetRequestHeader=function(t){var n=this,e=Reflect.get(t,"setRequestHeader");return function(){n.item.requestHeader||(n.item.requestHeader={});for(var o=arguments.length,r=new Array(o),i=0;i<o;i++)r[i]=arguments[i];return n.item.requestHeader[r[0]]=r[1],n.triggerUpdate(),e.apply(t,r)}},e.setOnReadyStateChange=function(t,n,e){var o=this;return Reflect.set(t,n,(function(){o.onReadyStateChange();for(var n=arguments.length,r=new Array(n),i=0;i<n;i++)r[i]=arguments[i];e.apply(t,r)}))},e.setOnAbort=function(t,n,e){var o=this;return Reflect.set(t,n,(function(){o.onAbort();for(var n=arguments.length,r=new Array(n),i=0;i<n;i++)r[i]=arguments[i];e.apply(t,r)}))},e.setOnTimeout=function(t,n,e){var o=this;return Reflect.set(t,n,(function(){o.onTimeout();for(var n=arguments.length,r=new Array(n),i=0;i<n;i++)r[i]=arguments[i];e.apply(t,r)}))},e.updateItemByReadyState=function(){switch(this.XMLReq.readyState){case 0:case 1:if(this.item.status=0,this.item.statusText="Pending",!this.item.startTime){this.item.startTime=Date.now();var t=(0,n._3)(this.item.startTime);this.item.startTimeText=t.year+"-"+t.month+"-"+t.day+" "+t.hour+":"+t.minute+":"+t.second+"."+t.millisecond}break;case 2:this.item.status=this.XMLReq.status,this.item.statusText="Loading",this.item.header={};for(var e=(this.XMLReq.getAllResponseHeaders()||"").split("\n"),o=0;o<e.length;o++){var r=e[o];if(r){var i=r.split(": "),a=i[0],c=i.slice(1).join(": ");this.item.header[a]=c}}break;case 3:this.item.status=this.XMLReq.status,this.item.statusText="Loading",this.XMLReq.response&&this.XMLReq.response.length&&(this.item.responseSize=this.XMLReq.response.length,this.item.responseSizeText=(0,n.KL)(this.item.responseSize));break;case 4:this.item.status=this.XMLReq.status||this.item.status||0,this.item.statusText=String(this.item.status),this.item.endTime=Date.now(),this.item.costTime=this.item.endTime-(this.item.startTime||this.item.endTime),this.item.response=this.XMLReq.response,this.XMLReq.response&&this.XMLReq.response.length&&(this.item.responseSize=this.XMLReq.response.length,this.item.responseSizeText=(0,n.KL)(this.item.responseSize));break;default:this.item.status=this.XMLReq.status,this.item.statusText="Unknown"}},t}(),Ne=function(){function t(){}return t.create=function(t){return new Proxy(XMLHttpRequest,{construct:function(n){var e=new n;return new Proxy(e,new Ge(e,t))}})},t}();function Ve(t,n){var e="undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(e)return(e=e.call(t)).next.bind(e);if(Array.isArray(t)||(e=function(t,n){if(!t)return;if("string"==typeof t)return We(t,n);var e=Object.prototype.toString.call(t).slice(8,-1);"Object"===e&&t.constructor&&(e=t.constructor.name);if("Map"===e||"Set"===e)return Array.from(t);if("Arguments"===e||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e))return We(t,n)}(t))||n&&t&&"number"==typeof t.length){e&&(t=e);var o=0;return function(){return o>=t.length?{done:!0}:{done:!1,value:t[o++]}}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}function We(t,n){(null==n||n>t.length)&&(n=t.length);for(var e=0,o=new Array(n);e<n;e++)o[e]=t[e];return o}Ne.origXMLHttpRequest=XMLHttpRequest;var Ke=function(){function t(t,n,e){this.resp=void 0,this.item=void 0,this.onUpdateCallback=void 0,this.resp=t,this.item=n,this.onUpdateCallback=e,this.mockReader()}var e=t.prototype;return e.set=function(t,n,e){return Reflect.set(t,n,e)},e.get=function(t,n){var e=this,o=Reflect.get(t,n);switch(n){case"arrayBuffer":case"blob":case"formData":case"json":case"text":return function(){return e.item.responseType=n.toLowerCase(),o.apply(t).then((function(t){return e.item.response=Se(e.item.responseType,t),e.onUpdateCallback(e.item),t}))}}return"function"==typeof o?o.bind(t):o},e.mockReader=function(){var t,e=this;if(this.resp.body&&"function"==typeof this.resp.body.getReader){var o=this.resp.body.getReader;this.resp.body.getReader=function(){var r=o.apply(e.resp.body);if(4===e.item.readyState)return r;var i=r.read,a=r.cancel;return e.item.responseType="arraybuffer",r.read=function(){return i.apply(r).then((function(o){if(t){var r=new Uint8Array(t.length+o.value.length);r.set(t),r.set(o.value,t.length),t=r}else t=new Uint8Array(o.value);return e.item.endTime=Date.now(),e.item.costTime=e.item.endTime-(e.item.startTime||e.item.endTime),e.item.readyState=o.done?4:3,e.item.statusText=o.done?String(e.item.status):"Loading",e.item.responseSize=t.length,e.item.responseSizeText=n.KL(e.item.responseSize),o.done&&(e.item.response=Se(e.item.responseType,t)),e.onUpdateCallback(e.item),o}))},r.cancel=function(){e.item.cancelState=2,e.item.statusText="Cancel",e.item.endTime=Date.now(),e.item.costTime=e.item.endTime-(e.item.startTime||e.item.endTime),e.item.response=Se(e.item.responseType,t),e.onUpdateCallback(e.item);for(var n=arguments.length,o=new Array(n),i=0;i<n;i++)o[i]=arguments[i];return a.apply(r,o)},r}}},t}(),He=function(){function t(t){this.onUpdateCallback=void 0,this.onUpdateCallback=t}var e=t.prototype;return e.apply=function(t,n,e){var o=this,r=e[0],i=e[1],a=new Ae;return this.beforeFetch(a,r,i),t.apply(window,e).then(this.afterFetch(a)).catch((function(t){throw a.endTime=Date.now(),a.costTime=a.endTime-(a.startTime||a.endTime),o.onUpdateCallback(a),t}))},e.beforeFetch=function(t,e,o){var r,i="GET",a=null;if(n.HD(e)?(i=(null==o?void 0:o.method)||"GET",r=Be(e),a=(null==o?void 0:o.headers)||null):(i=e.method||"GET",r=Be(e.url),a=e.headers),t.method=i,t.requestType="fetch",t.requestHeader=a,t.url=r.toString(),t.name=(r.pathname.split("/").pop()||"")+r.search,t.status=0,t.statusText="Pending",t.readyState=1,!t.startTime){t.startTime=Date.now();var c=n._3(t.startTime);t.startTimeText=c.year+"-"+c.month+"-"+c.day+" "+c.hour+":"+c.minute+":"+c.second+"."+c.millisecond}if("[object Headers]"===Object.prototype.toString.call(a)){t.requestHeader={};for(var u,s=Ve(a);!(u=s()).done;){var l=u.value,f=l[0],d=l[1];t.requestHeader[f]=d}}else t.requestHeader=a;if(r.search&&r.searchParams){t.getData={};for(var v,p=Ve(r.searchParams);!(v=p()).done;){var h=v.value,g=h[0],m=h[1];t.getData[g]=m}}null!=o&&o.body&&(t.postData=je(o.body)),this.onUpdateCallback(t)},e.afterFetch=function(t){var e=this;return function(o){t.endTime=Date.now(),t.costTime=t.endTime-(t.startTime||t.endTime),t.status=o.status,t.statusText=String(o.status);var r=!1;t.header={};for(var i,a=Ve(o.headers);!(i=a()).done;){var c=i.value,u=c[0],s=c[1];t.header[u]=s,r=s.toLowerCase().indexOf("chunked")>-1||r}return r?t.readyState=3:(t.readyState=4,e.handleResponseBody(o.clone(),t).then((function(o){t.responseSize="string"==typeof o?o.length:o.byteLength,t.responseSizeText=n.KL(t.responseSize),t.response=Se(t.responseType,o),e.onUpdateCallback(t)}))),e.onUpdateCallback(t),new Proxy(o,new Ke(o,t,e.onUpdateCallback))}},e.handleResponseBody=function(t,n){var e=t.headers.get("content-type");return e&&e.includes("application/json")?(n.responseType="json",t.text()):e&&(e.includes("text/html")||e.includes("text/plain"))?(n.responseType="text",t.text()):(n.responseType="arraybuffer",t.arrayBuffer())},t}(),Fe=function(){function t(){}return t.create=function(t){return new Proxy(fetch,new He(t))},t}();function Ze(t,n){var e="undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(e)return(e=e.call(t)).next.bind(e);if(Array.isArray(t)||(e=function(t,n){if(!t)return;if("string"==typeof t)return qe(t,n);var e=Object.prototype.toString.call(t).slice(8,-1);"Object"===e&&t.constructor&&(e=t.constructor.name);if("Map"===e||"Set"===e)return Array.from(t);if("Arguments"===e||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e))return qe(t,n)}(t))||n&&t&&"number"==typeof t.length){e&&(t=e);var o=0;return function(){return o>=t.length?{done:!0}:{done:!1,value:t[o++]}}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}function qe(t,n){(null==n||n>t.length)&&(n=t.length);for(var e=0,o=new Array(n);e<n;e++)o[e]=t[e];return o}Fe.origFetch=fetch;var Xe=function(t){return t instanceof Blob?t.type:t instanceof FormData?"multipart/form-data":t instanceof URLSearchParams?"application/x-www-form-urlencoded;charset=UTF-8":"text/plain;charset=UTF-8"},ze=function(){function t(t){this.onUpdateCallback=void 0,this.onUpdateCallback=t}return t.prototype.apply=function(t,n,e){var o=e[0],r=e[1],i=new Ae,a=Be(o);if(i.method="POST",i.url=o,i.name=(a.pathname.split("/").pop()||"")+a.search,i.requestType="ping",i.requestHeader={"Content-Type":Xe(r)},i.status=0,i.statusText="Pending",a.search&&a.searchParams){i.getData={};for(var c,u=Ze(a.searchParams);!(c=u()).done;){var s=c.value,l=s[0],f=s[1];i.getData[l]=f}}i.postData=je(r),i.startTime||(i.startTime=Date.now()),this.onUpdateCallback(i);var d=t.apply(n,e);return d?(i.endTime=Date.now(),i.costTime=i.endTime-(i.startTime||i.endTime),i.status=0,i.statusText="Sent",i.readyState=4):(i.status=500,i.statusText="Unknown"),this.onUpdateCallback(i),d},t}(),Ye=function(){function t(){}return t.create=function(t){return new Proxy(navigator.sendBeacon,new ze(t))},t}();Ye.origSendBeacon=navigator.sendBeacon;var Je=(0,$e.fZ)({}),Qe=function(t){function n(){var n;return(n=t.call(this)||this).maxNetworkNumber=1e3,n.ignoreUrlRegExp=void 0,n.itemCounter=0,n.mockXHR(),n.mockFetch(),n.mockSendBeacon(),n}(0,i.Z)(n,t);var e=n.prototype;return e.unMock=function(){window.hasOwnProperty("XMLHttpRequest")&&(window.XMLHttpRequest=Ne.origXMLHttpRequest),window.hasOwnProperty("fetch")&&(window.fetch=Fe.origFetch),window.navigator.sendBeacon&&(window.navigator.sendBeacon=Ye.origSendBeacon)},e.clearLog=function(){Je.set({})},e.updateRequest=function(t,n){var e,o=n.url;if(!o||null==(e=this.ignoreUrlRegExp)||!e.test(o)){var r=(0,$e.U2)(Je),i=!!r[t];if(i){var a=r[t];for(var c in n)a[c]=n[c];n=a}Je.update((function(e){return e[t]=n,e})),i||(M.x.updateTime(),this.limitListLength())}},e.mockXHR=function(){var t=this;window.hasOwnProperty("XMLHttpRequest")&&(window.XMLHttpRequest=Ne.create((function(n){t.updateRequest(n.id,n)})))},e.mockFetch=function(){var t=this;window.hasOwnProperty("fetch")&&(window.fetch=Fe.create((function(n){t.updateRequest(n.id,n)})))},e.mockSendBeacon=function(){var t,n,e=this;null!=(t=window)&&null!=(n=t.navigator)&&n.sendBeacon&&(window.navigator.sendBeacon=Ye.create((function(t){e.updateRequest(t.id,t)})))},e.limitListLength=function(){var t=this;if(this.itemCounter++,this.itemCounter%10==0){this.itemCounter=0;var n=(0,$e.U2)(Je),e=Object.keys(n);e.length>this.maxNetworkNumber-10&&Je.update((function(n){for(var o=e.splice(0,e.length-t.maxNetworkNumber+10),r=0;r<o.length;r++)n[o[r]]=void 0,delete n[o[r]];return n}))}},n}(Re.N),to=__webpack_require__(8747),no={};to.Z&&to.Z.locals&&(no.locals=to.Z.locals);var eo,oo=0,ro={};ro.styleTagTransform=b(),ro.setAttributes=h(),ro.insert=v().bind(null,"head"),ro.domAPI=f(),ro.insertStyleElement=m(),no.use=function(t){return ro.options=t||{},oo++||(eo=s()(to.Z,ro)),no},no.unuse=function(){oo>0&&!--oo&&(eo(),eo=null)};var io=no;function ao(t,n,e){var o=t.slice();return o[11]=n[e][0],o[12]=n[e][1],o}function co(t,n,e){var o=t.slice();return o[11]=n[e][0],o[12]=n[e][1],o}function uo(t,n,e){var o=t.slice();return o[11]=n[e][0],o[12]=n[e][1],o}function so(t,n,e){var o=t.slice();return o[11]=n[e][0],o[12]=n[e][1],o}function lo(t){var n,e,o;return{c:function(){n=(0,a.fLW)("("),e=(0,a.fLW)(t[0]),o=(0,a.fLW)(")")},m:function(t,r){(0,a.$Tr)(t,n,r),(0,a.$Tr)(t,e,r),(0,a.$Tr)(t,o,r)},p:function(t,n){1&n&&(0,a.rTO)(e,t[0])},d:function(t){t&&(0,a.ogt)(n),t&&(0,a.ogt)(e),t&&(0,a.ogt)(o)}}}function fo(t){var n,e,o,r,i,c,u=t[0]>0&&lo(t);return{c:function(){n=(0,a.bGB)("dl"),e=(0,a.bGB)("dd"),o=(0,a.fLW)("Name "),u&&u.c(),(r=(0,a.bGB)("dd")).textContent="Method",(i=(0,a.bGB)("dd")).textContent="Status",(c=(0,a.bGB)("dd")).textContent="Time",(0,a.Ljt)(e,"class","vc-table-col vc-table-col-4"),(0,a.Ljt)(r,"class","vc-table-col"),(0,a.Ljt)(i,"class","vc-table-col"),(0,a.Ljt)(c,"class","vc-table-col"),(0,a.Ljt)(n,"class","vc-table-row")},m:function(t,s){(0,a.$Tr)(t,n,s),(0,a.R3I)(n,e),(0,a.R3I)(e,o),u&&u.m(e,null),(0,a.R3I)(n,r),(0,a.R3I)(n,i),(0,a.R3I)(n,c)},p:function(t,n){t[0]>0?u?u.p(t,n):((u=lo(t)).c(),u.m(e,null)):u&&(u.d(1),u=null)},d:function(t){t&&(0,a.ogt)(n),u&&u.d()}}}function vo(t){var n;return{c:function(){(n=(0,a.bGB)("div")).textContent="Empty",(0,a.Ljt)(n,"slot","empty"),(0,a.Ljt)(n,"class","vc-plugin-empty")},m:function(t,e){(0,a.$Tr)(t,n,e)},p:a.ZTd,d:function(t){t&&(0,a.ogt)(n)}}}function po(t){var n,e,o,r,i,c,u,s;c=new dt({props:{content:t[10].requestHeader}});for(var l=Object.entries(t[10].requestHeader),f=[],d=0;d<l.length;d+=1)f[d]=ho(so(t,l,d));return{c:function(){n=(0,a.bGB)("div"),e=(0,a.bGB)("dl"),o=(0,a.bGB)("dt"),r=(0,a.fLW)("Request Headers\n                "),i=(0,a.bGB)("i"),(0,a.YCL)(c.$$.fragment),u=(0,a.DhX)();for(var t=0;t<f.length;t+=1)f[t].c();(0,a.Ljt)(i,"class","vc-table-row-icon"),(0,a.Ljt)(o,"class","vc-table-col vc-table-col-title"),(0,a.Ljt)(e,"class","vc-table-row vc-left-border")},m:function(t,l){(0,a.$Tr)(t,n,l),(0,a.R3I)(n,e),(0,a.R3I)(e,o),(0,a.R3I)(o,r),(0,a.R3I)(o,i),(0,a.yef)(c,i,null),(0,a.R3I)(n,u);for(var d=0;d<f.length;d+=1)f[d].m(n,null);s=!0},p:function(t,e){var o={};if(1024&e&&(o.content=t[10].requestHeader),c.$set(o),1040&e){var r;for(l=Object.entries(t[10].requestHeader),r=0;r<l.length;r+=1){var i=so(t,l,r);f[r]?f[r].p(i,e):(f[r]=ho(i),f[r].c(),f[r].m(n,null))}for(;r<f.length;r+=1)f[r].d(1);f.length=l.length}},i:function(t){s||((0,a.Ui)(c.$$.fragment,t),s=!0)},o:function(t){(0,a.etI)(c.$$.fragment,t),s=!1},d:function(t){t&&(0,a.ogt)(n),(0,a.vpE)(c),(0,a.RMB)(f,t)}}}function ho(t){var n,e,o,r,i,c,u,s=t[11]+"",l=t[4](t[12])+"";return{c:function(){n=(0,a.bGB)("div"),e=(0,a.bGB)("div"),o=(0,a.fLW)(s),r=(0,a.DhX)(),i=(0,a.bGB)("div"),c=(0,a.fLW)(l),u=(0,a.DhX)(),(0,a.Ljt)(e,"class","vc-table-col vc-table-col-2"),(0,a.Ljt)(i,"class","vc-table-col vc-table-col-4 vc-table-col-value vc-max-height-line"),(0,a.Ljt)(n,"class","vc-table-row vc-left-border vc-small")},m:function(t,s){(0,a.$Tr)(t,n,s),(0,a.R3I)(n,e),(0,a.R3I)(e,o),(0,a.R3I)(n,r),(0,a.R3I)(n,i),(0,a.R3I)(i,c),(0,a.R3I)(n,u)},p:function(t,n){1024&n&&s!==(s=t[11]+"")&&(0,a.rTO)(o,s),1024&n&&l!==(l=t[4](t[12])+"")&&(0,a.rTO)(c,l)},d:function(t){t&&(0,a.ogt)(n)}}}function go(t){var n,e,o,r,i,c,u,s;c=new dt({props:{content:t[10].getData}});for(var l=Object.entries(t[10].getData),f=[],d=0;d<l.length;d+=1)f[d]=mo(uo(t,l,d));return{c:function(){n=(0,a.bGB)("div"),e=(0,a.bGB)("dl"),o=(0,a.bGB)("dt"),r=(0,a.fLW)("Query String Parameters\n                "),i=(0,a.bGB)("i"),(0,a.YCL)(c.$$.fragment),u=(0,a.DhX)();for(var t=0;t<f.length;t+=1)f[t].c();(0,a.Ljt)(i,"class","vc-table-row-icon"),(0,a.Ljt)(o,"class","vc-table-col vc-table-col-title"),(0,a.Ljt)(e,"class","vc-table-row vc-left-border")},m:function(t,l){(0,a.$Tr)(t,n,l),(0,a.R3I)(n,e),(0,a.R3I)(e,o),(0,a.R3I)(o,r),(0,a.R3I)(o,i),(0,a.yef)(c,i,null),(0,a.R3I)(n,u);for(var d=0;d<f.length;d+=1)f[d].m(n,null);s=!0},p:function(t,e){var o={};if(1024&e&&(o.content=t[10].getData),c.$set(o),1040&e){var r;for(l=Object.entries(t[10].getData),r=0;r<l.length;r+=1){var i=uo(t,l,r);f[r]?f[r].p(i,e):(f[r]=mo(i),f[r].c(),f[r].m(n,null))}for(;r<f.length;r+=1)f[r].d(1);f.length=l.length}},i:function(t){s||((0,a.Ui)(c.$$.fragment,t),s=!0)},o:function(t){(0,a.etI)(c.$$.fragment,t),s=!1},d:function(t){t&&(0,a.ogt)(n),(0,a.vpE)(c),(0,a.RMB)(f,t)}}}function mo(t){var n,e,o,r,i,c,u,s=t[11]+"",l=t[4](t[12])+"";return{c:function(){n=(0,a.bGB)("div"),e=(0,a.bGB)("div"),o=(0,a.fLW)(s),r=(0,a.DhX)(),i=(0,a.bGB)("div"),c=(0,a.fLW)(l),u=(0,a.DhX)(),(0,a.Ljt)(e,"class","vc-table-col vc-table-col-2"),(0,a.Ljt)(i,"class","vc-table-col vc-table-col-4 vc-table-col-value vc-max-height-line"),(0,a.Ljt)(n,"class","vc-table-row vc-left-border vc-small")},m:function(t,s){(0,a.$Tr)(t,n,s),(0,a.R3I)(n,e),(0,a.R3I)(e,o),(0,a.R3I)(n,r),(0,a.R3I)(n,i),(0,a.R3I)(i,c),(0,a.R3I)(n,u)},p:function(t,n){1024&n&&s!==(s=t[11]+"")&&(0,a.rTO)(o,s),1024&n&&l!==(l=t[4](t[12])+"")&&(0,a.rTO)(c,l)},d:function(t){t&&(0,a.ogt)(n)}}}function _o(t){var n,e,o,r,i,c,u,s;function l(t,n){return"string"==typeof t[10].postData?yo:bo}c=new dt({props:{content:t[10].postData}});var f=l(t),d=f(t);return{c:function(){n=(0,a.bGB)("div"),e=(0,a.bGB)("dl"),o=(0,a.bGB)("dt"),r=(0,a.fLW)("Request Payload\n                "),i=(0,a.bGB)("i"),(0,a.YCL)(c.$$.fragment),u=(0,a.DhX)(),d.c(),(0,a.Ljt)(i,"class","vc-table-row-icon"),(0,a.Ljt)(o,"class","vc-table-col vc-table-col-title"),(0,a.Ljt)(e,"class","vc-table-row vc-left-border")},m:function(t,l){(0,a.$Tr)(t,n,l),(0,a.R3I)(n,e),(0,a.R3I)(e,o),(0,a.R3I)(o,r),(0,a.R3I)(o,i),(0,a.yef)(c,i,null),(0,a.R3I)(n,u),d.m(n,null),s=!0},p:function(t,e){var o={};1024&e&&(o.content=t[10].postData),c.$set(o),f===(f=l(t))&&d?d.p(t,e):(d.d(1),(d=f(t))&&(d.c(),d.m(n,null)))},i:function(t){s||((0,a.Ui)(c.$$.fragment,t),s=!0)},o:function(t){(0,a.etI)(c.$$.fragment,t),s=!1},d:function(t){t&&(0,a.ogt)(n),(0,a.vpE)(c),d.d()}}}function bo(t){for(var n,e=Object.entries(t[10].postData),o=[],r=0;r<e.length;r+=1)o[r]=wo(co(t,e,r));return{c:function(){for(var t=0;t<o.length;t+=1)o[t].c();n=(0,a.cSb)()},m:function(t,e){for(var r=0;r<o.length;r+=1)o[r].m(t,e);(0,a.$Tr)(t,n,e)},p:function(t,r){if(1040&r){var i;for(e=Object.entries(t[10].postData),i=0;i<e.length;i+=1){var a=co(t,e,i);o[i]?o[i].p(a,r):(o[i]=wo(a),o[i].c(),o[i].m(n.parentNode,n))}for(;i<o.length;i+=1)o[i].d(1);o.length=e.length}},d:function(t){(0,a.RMB)(o,t),t&&(0,a.ogt)(n)}}}function yo(t){var n,e,o,r=t[10].postData+"";return{c:function(){n=(0,a.bGB)("div"),e=(0,a.bGB)("pre"),o=(0,a.fLW)(r),(0,a.Ljt)(e,"class","vc-table-col vc-table-col-value vc-max-height-line"),(0,a.Ljt)(e,"data-scrollable","1"),(0,a.Ljt)(n,"class","vc-table-row vc-left-border vc-small")},m:function(t,r){(0,a.$Tr)(t,n,r),(0,a.R3I)(n,e),(0,a.R3I)(e,o)},p:function(t,n){1024&n&&r!==(r=t[10].postData+"")&&(0,a.rTO)(o,r)},d:function(t){t&&(0,a.ogt)(n)}}}function wo(t){var n,e,o,r,i,c,u,s=t[11]+"",l=t[4](t[12])+"";return{c:function(){n=(0,a.bGB)("div"),e=(0,a.bGB)("div"),o=(0,a.fLW)(s),r=(0,a.DhX)(),i=(0,a.bGB)("div"),c=(0,a.fLW)(l),u=(0,a.DhX)(),(0,a.Ljt)(e,"class","vc-table-col vc-table-col-2"),(0,a.Ljt)(i,"class","vc-table-col vc-table-col-4 vc-table-col-value vc-max-height-line"),(0,a.Ljt)(i,"data-scrollable","1"),(0,a.Ljt)(n,"class","vc-table-row vc-left-border vc-small")},m:function(t,s){(0,a.$Tr)(t,n,s),(0,a.R3I)(n,e),(0,a.R3I)(e,o),(0,a.R3I)(n,r),(0,a.R3I)(n,i),(0,a.R3I)(i,c),(0,a.R3I)(n,u)},p:function(t,n){1024&n&&s!==(s=t[11]+"")&&(0,a.rTO)(o,s),1024&n&&l!==(l=t[4](t[12])+"")&&(0,a.rTO)(c,l)},d:function(t){t&&(0,a.ogt)(n)}}}function Eo(t){var n,e,o,r,i,c,u,s;c=new dt({props:{content:t[10].header}});for(var l=Object.entries(t[10].header),f=[],d=0;d<l.length;d+=1)f[d]=Lo(ao(t,l,d));return{c:function(){n=(0,a.bGB)("div"),e=(0,a.bGB)("dl"),o=(0,a.bGB)("dt"),r=(0,a.fLW)("Response Headers\n                "),i=(0,a.bGB)("i"),(0,a.YCL)(c.$$.fragment),u=(0,a.DhX)();for(var t=0;t<f.length;t+=1)f[t].c();(0,a.Ljt)(i,"class","vc-table-row-icon"),(0,a.Ljt)(o,"class","vc-table-col vc-table-col-title"),(0,a.Ljt)(e,"class","vc-table-row vc-left-border")},m:function(t,l){(0,a.$Tr)(t,n,l),(0,a.R3I)(n,e),(0,a.R3I)(e,o),(0,a.R3I)(o,r),(0,a.R3I)(o,i),(0,a.yef)(c,i,null),(0,a.R3I)(n,u);for(var d=0;d<f.length;d+=1)f[d].m(n,null);s=!0},p:function(t,e){var o={};if(1024&e&&(o.content=t[10].header),c.$set(o),1040&e){var r;for(l=Object.entries(t[10].header),r=0;r<l.length;r+=1){var i=ao(t,l,r);f[r]?f[r].p(i,e):(f[r]=Lo(i),f[r].c(),f[r].m(n,null))}for(;r<f.length;r+=1)f[r].d(1);f.length=l.length}},i:function(t){s||((0,a.Ui)(c.$$.fragment,t),s=!0)},o:function(t){(0,a.etI)(c.$$.fragment,t),s=!1},d:function(t){t&&(0,a.ogt)(n),(0,a.vpE)(c),(0,a.RMB)(f,t)}}}function Lo(t){var n,e,o,r,i,c,u,s=t[11]+"",l=t[4](t[12])+"";return{c:function(){n=(0,a.bGB)("div"),e=(0,a.bGB)("div"),o=(0,a.fLW)(s),r=(0,a.DhX)(),i=(0,a.bGB)("div"),c=(0,a.fLW)(l),u=(0,a.DhX)(),(0,a.Ljt)(e,"class","vc-table-col vc-table-col-2"),(0,a.Ljt)(i,"class","vc-table-col vc-table-col-4 vc-table-col-value vc-max-height-line"),(0,a.Ljt)(n,"class","vc-table-row vc-left-border vc-small")},m:function(t,s){(0,a.$Tr)(t,n,s),(0,a.R3I)(n,e),(0,a.R3I)(e,o),(0,a.R3I)(n,r),(0,a.R3I)(n,i),(0,a.R3I)(i,c),(0,a.R3I)(n,u)},p:function(t,n){1024&n&&s!==(s=t[11]+"")&&(0,a.rTO)(o,s),1024&n&&l!==(l=t[4](t[12])+"")&&(0,a.rTO)(c,l)},d:function(t){t&&(0,a.ogt)(n)}}}function To(t){var n,e,o,r,i,c=t[10].responseSizeText+"";return{c:function(){n=(0,a.bGB)("div"),(e=(0,a.bGB)("div")).textContent="Size",o=(0,a.DhX)(),r=(0,a.bGB)("div"),i=(0,a.fLW)(c),(0,a.Ljt)(e,"class","vc-table-col vc-table-col-2"),(0,a.Ljt)(r,"class","vc-table-col vc-table-col-4 vc-table-col-value vc-max-height-line"),(0,a.Ljt)(n,"class","vc-table-row vc-left-border vc-small")},m:function(t,c){(0,a.$Tr)(t,n,c),(0,a.R3I)(n,e),(0,a.R3I)(n,o),(0,a.R3I)(n,r),(0,a.R3I)(r,i)},p:function(t,n){1024&n&&c!==(c=t[10].responseSizeText+"")&&(0,a.rTO)(i,c)},d:function(t){t&&(0,a.ogt)(n)}}}function xo(t){var n,e,o,r,i,c,u,s,l,f,d,v,p,h,g,m,_,b,y,w,E,L,T,x,C,O,I,D,$,R,k,P,M,S,j,B,A,U,G,N,V,W,K,H,F,Z,q,X,z,Y,J,Q,tt,nt,et,ot,rt,it,at,ct,ut,st,lt,ft,vt,pt,ht,gt,mt=t[10].name+"",_t=t[10].method+"",bt=t[10].statusText+"",yt=t[10].costTime+"",wt=t[10].url+"",Et=t[10].method+"",Lt=t[10].requestType+"",Tt=t[10].status+"",xt=t[10].startTimeText+"",Ct=(t[10].response||"")+"";function Ot(){return t[7](t[10])}b=new dt({props:{handler:t[3],content:t[10]}});var It=null!==t[10].requestHeader&&po(t),Dt=null!==t[10].getData&&go(t),$t=null!==t[10].postData&&_o(t),Rt=null!==t[10].header&&Eo(t);at=new dt({props:{content:t[10].response}});var kt=t[10].responseSize>0&&To(t);return{c:function(){n=(0,a.bGB)("div"),e=(0,a.bGB)("dl"),o=(0,a.bGB)("dd"),r=(0,a.fLW)(mt),i=(0,a.bGB)("dd"),c=(0,a.fLW)(_t),u=(0,a.bGB)("dd"),s=(0,a.fLW)(bt),l=(0,a.bGB)("dd"),f=(0,a.fLW)(yt),d=(0,a.DhX)(),v=(0,a.bGB)("div"),p=(0,a.bGB)("div"),h=(0,a.bGB)("dl"),g=(0,a.bGB)("dt"),m=(0,a.fLW)("General\n                "),_=(0,a.bGB)("i"),(0,a.YCL)(b.$$.fragment),y=(0,a.DhX)(),w=(0,a.bGB)("div"),(E=(0,a.bGB)("div")).textContent="URL",L=(0,a.DhX)(),T=(0,a.bGB)("div"),x=(0,a.fLW)(wt),C=(0,a.DhX)(),O=(0,a.bGB)("div"),(I=(0,a.bGB)("div")).textContent="Method",D=(0,a.DhX)(),$=(0,a.bGB)("div"),R=(0,a.fLW)(Et),k=(0,a.DhX)(),P=(0,a.bGB)("div"),(M=(0,a.bGB)("div")).textContent="Request Type",S=(0,a.DhX)(),j=(0,a.bGB)("div"),B=(0,a.fLW)(Lt),A=(0,a.DhX)(),U=(0,a.bGB)("div"),(G=(0,a.bGB)("div")).textContent="HTTP Status",N=(0,a.DhX)(),V=(0,a.bGB)("div"),W=(0,a.fLW)(Tt),K=(0,a.DhX)(),H=(0,a.bGB)("div"),(F=(0,a.bGB)("div")).textContent="Start Time",Z=(0,a.DhX)(),q=(0,a.bGB)("div"),X=(0,a.fLW)(xt),z=(0,a.DhX)(),It&&It.c(),Y=(0,a.DhX)(),Dt&&Dt.c(),J=(0,a.DhX)(),$t&&$t.c(),Q=(0,a.DhX)(),Rt&&Rt.c(),tt=(0,a.DhX)(),nt=(0,a.bGB)("div"),et=(0,a.bGB)("dl"),ot=(0,a.bGB)("dt"),rt=(0,a.fLW)("Response\n                "),it=(0,a.bGB)("i"),(0,a.YCL)(at.$$.fragment),ct=(0,a.DhX)(),kt&&kt.c(),ut=(0,a.DhX)(),st=(0,a.bGB)("div"),lt=(0,a.bGB)("pre"),ft=(0,a.fLW)(Ct),(0,a.Ljt)(o,"class","vc-table-col vc-table-col-4"),(0,a.Ljt)(i,"class","vc-table-col"),(0,a.Ljt)(u,"class","vc-table-col"),(0,a.Ljt)(l,"class","vc-table-col"),(0,a.Ljt)(e,"class","vc-table-row vc-group-preview"),(0,a.VHj)(e,"vc-table-row-error",t[10].status>=400),(0,a.Ljt)(_,"class","vc-table-row-icon"),(0,a.Ljt)(g,"class","vc-table-col vc-table-col-title"),(0,a.Ljt)(h,"class","vc-table-row vc-left-border"),(0,a.Ljt)(E,"class","vc-table-col vc-table-col-2"),(0,a.Ljt)(T,"class","vc-table-col vc-table-col-4 vc-table-col-value vc-max-height-line"),(0,a.Ljt)(w,"class","vc-table-row vc-left-border vc-small"),(0,a.Ljt)(I,"class","vc-table-col vc-table-col-2"),(0,a.Ljt)($,"class","vc-table-col vc-table-col-4 vc-table-col-value vc-max-height-line"),(0,a.Ljt)(O,"class","vc-table-row vc-left-border vc-small"),(0,a.Ljt)(M,"class","vc-table-col vc-table-col-2"),(0,a.Ljt)(j,"class","vc-table-col vc-table-col-4 vc-table-col-value vc-max-height-line"),(0,a.Ljt)(P,"class","vc-table-row vc-left-border vc-small"),(0,a.Ljt)(G,"class","vc-table-col vc-table-col-2"),(0,a.Ljt)(V,"class","vc-table-col vc-table-col-4 vc-table-col-value vc-max-height-line"),(0,a.Ljt)(U,"class","vc-table-row vc-left-border vc-small"),(0,a.Ljt)(F,"class","vc-table-col vc-table-col-2"),(0,a.Ljt)(q,"class","vc-table-col vc-table-col-4 vc-table-col-value vc-max-height-line"),(0,a.Ljt)(H,"class","vc-table-row vc-left-border vc-small"),(0,a.Ljt)(it,"class","vc-table-row-icon"),(0,a.Ljt)(ot,"class","vc-table-col vc-table-col-title"),(0,a.Ljt)(et,"class","vc-table-row vc-left-border"),(0,a.Ljt)(lt,"class","vc-table-col vc-max-height vc-min-height"),(0,a.Ljt)(lt,"data-scrollable","1"),(0,a.Ljt)(st,"class","vc-table-row vc-left-border vc-small"),(0,a.Ljt)(v,"class","vc-group-detail"),(0,a.Ljt)(n,"slot","item"),(0,a.Ljt)(n,"class","vc-group"),(0,a.Ljt)(n,"id",vt=t[10].id),(0,a.VHj)(n,"vc-actived",t[10].actived)},m:function(t,dt){(0,a.$Tr)(t,n,dt),(0,a.R3I)(n,e),(0,a.R3I)(e,o),(0,a.R3I)(o,r),(0,a.R3I)(e,i),(0,a.R3I)(i,c),(0,a.R3I)(e,u),(0,a.R3I)(u,s),(0,a.R3I)(e,l),(0,a.R3I)(l,f),(0,a.R3I)(n,d),(0,a.R3I)(n,v),(0,a.R3I)(v,p),(0,a.R3I)(p,h),(0,a.R3I)(h,g),(0,a.R3I)(g,m),(0,a.R3I)(g,_),(0,a.yef)(b,_,null),(0,a.R3I)(p,y),(0,a.R3I)(p,w),(0,a.R3I)(w,E),(0,a.R3I)(w,L),(0,a.R3I)(w,T),(0,a.R3I)(T,x),(0,a.R3I)(p,C),(0,a.R3I)(p,O),(0,a.R3I)(O,I),(0,a.R3I)(O,D),(0,a.R3I)(O,$),(0,a.R3I)($,R),(0,a.R3I)(p,k),(0,a.R3I)(p,P),(0,a.R3I)(P,M),(0,a.R3I)(P,S),(0,a.R3I)(P,j),(0,a.R3I)(j,B),(0,a.R3I)(p,A),(0,a.R3I)(p,U),(0,a.R3I)(U,G),(0,a.R3I)(U,N),(0,a.R3I)(U,V),(0,a.R3I)(V,W),(0,a.R3I)(p,K),(0,a.R3I)(p,H),(0,a.R3I)(H,F),(0,a.R3I)(H,Z),(0,a.R3I)(H,q),(0,a.R3I)(q,X),(0,a.R3I)(v,z),It&&It.m(v,null),(0,a.R3I)(v,Y),Dt&&Dt.m(v,null),(0,a.R3I)(v,J),$t&&$t.m(v,null),(0,a.R3I)(v,Q),Rt&&Rt.m(v,null),(0,a.R3I)(v,tt),(0,a.R3I)(v,nt),(0,a.R3I)(nt,et),(0,a.R3I)(et,ot),(0,a.R3I)(ot,rt),(0,a.R3I)(ot,it),(0,a.yef)(at,it,null),(0,a.R3I)(nt,ct),kt&&kt.m(nt,null),(0,a.R3I)(nt,ut),(0,a.R3I)(nt,st),(0,a.R3I)(st,lt),(0,a.R3I)(lt,ft),pt=!0,ht||(gt=(0,a.oLt)(e,"click",Ot),ht=!0)},p:function(o,i){t=o,(!pt||1024&i)&&mt!==(mt=t[10].name+"")&&(0,a.rTO)(r,mt),(!pt||1024&i)&&_t!==(_t=t[10].method+"")&&(0,a.rTO)(c,_t),(!pt||1024&i)&&bt!==(bt=t[10].statusText+"")&&(0,a.rTO)(s,bt),(!pt||1024&i)&&yt!==(yt=t[10].costTime+"")&&(0,a.rTO)(f,yt),1024&i&&(0,a.VHj)(e,"vc-table-row-error",t[10].status>=400);var u={};1024&i&&(u.content=t[10]),b.$set(u),(!pt||1024&i)&&wt!==(wt=t[10].url+"")&&(0,a.rTO)(x,wt),(!pt||1024&i)&&Et!==(Et=t[10].method+"")&&(0,a.rTO)(R,Et),(!pt||1024&i)&&Lt!==(Lt=t[10].requestType+"")&&(0,a.rTO)(B,Lt),(!pt||1024&i)&&Tt!==(Tt=t[10].status+"")&&(0,a.rTO)(W,Tt),(!pt||1024&i)&&xt!==(xt=t[10].startTimeText+"")&&(0,a.rTO)(X,xt),null!==t[10].requestHeader?It?(It.p(t,i),1024&i&&(0,a.Ui)(It,1)):((It=po(t)).c(),(0,a.Ui)(It,1),It.m(v,Y)):It&&((0,a.dvw)(),(0,a.etI)(It,1,1,(function(){It=null})),(0,a.gbL)()),null!==t[10].getData?Dt?(Dt.p(t,i),1024&i&&(0,a.Ui)(Dt,1)):((Dt=go(t)).c(),(0,a.Ui)(Dt,1),Dt.m(v,J)):Dt&&((0,a.dvw)(),(0,a.etI)(Dt,1,1,(function(){Dt=null})),(0,a.gbL)()),null!==t[10].postData?$t?($t.p(t,i),1024&i&&(0,a.Ui)($t,1)):(($t=_o(t)).c(),(0,a.Ui)($t,1),$t.m(v,Q)):$t&&((0,a.dvw)(),(0,a.etI)($t,1,1,(function(){$t=null})),(0,a.gbL)()),null!==t[10].header?Rt?(Rt.p(t,i),1024&i&&(0,a.Ui)(Rt,1)):((Rt=Eo(t)).c(),(0,a.Ui)(Rt,1),Rt.m(v,tt)):Rt&&((0,a.dvw)(),(0,a.etI)(Rt,1,1,(function(){Rt=null})),(0,a.gbL)());var l={};1024&i&&(l.content=t[10].response),at.$set(l),t[10].responseSize>0?kt?kt.p(t,i):((kt=To(t)).c(),kt.m(nt,ut)):kt&&(kt.d(1),kt=null),(!pt||1024&i)&&Ct!==(Ct=(t[10].response||"")+"")&&(0,a.rTO)(ft,Ct),(!pt||1024&i&&vt!==(vt=t[10].id))&&(0,a.Ljt)(n,"id",vt),1024&i&&(0,a.VHj)(n,"vc-actived",t[10].actived)},i:function(t){pt||((0,a.Ui)(b.$$.fragment,t),(0,a.Ui)(It),(0,a.Ui)(Dt),(0,a.Ui)($t),(0,a.Ui)(Rt),(0,a.Ui)(at.$$.fragment,t),pt=!0)},o:function(t){(0,a.etI)(b.$$.fragment,t),(0,a.etI)(It),(0,a.etI)(Dt),(0,a.etI)($t),(0,a.etI)(Rt),(0,a.etI)(at.$$.fragment,t),pt=!1},d:function(t){t&&(0,a.ogt)(n),(0,a.vpE)(b),It&&It.d(),Dt&&Dt.d(),$t&&$t.d(),Rt&&Rt.d(),(0,a.vpE)(at),kt&&kt.d(),ht=!1,gt()}}}function Co(t){var n,e,o,r;return o=new he({props:{items:t[1],itemKey:"id",itemHeight:30,buffer:100,stickToBottom:!0,scrollbar:!0,$$slots:{item:[xo,function(t){return{10:t.item}},function(t){return t.item?1024:0}],empty:[vo],header:[fo]},$$scope:{ctx:t}}}),{c:function(){n=(0,a.bGB)("div"),e=(0,a.bGB)("div"),(0,a.YCL)(o.$$.fragment),(0,a.Ljt)(e,"class","vc-plugin-content"),(0,a.Ljt)(n,"class","vc-table")},m:function(t,i){(0,a.$Tr)(t,n,i),(0,a.R3I)(n,e),(0,a.yef)(o,e,null),r=!0},p:function(t,n){var e=n[0],r={};2&e&&(r.items=t[1]),2098177&e&&(r.$$scope={dirty:e,ctx:t}),o.$set(r)},i:function(t){r||((0,a.Ui)(o.$$.fragment,t),r=!0)},o:function(t){(0,a.etI)(o.$$.fragment,t),r=!1},d:function(t){t&&(0,a.ogt)(n),(0,a.vpE)(o)}}}function Oo(t,e,o){var r;(0,a.FIv)(t,Je,(function(t){return o(6,r=t)}));var i=0,u=function(t){o(0,i=Object.keys(t).length)},s=Je.subscribe(u);u(r);var l=[],f=function(t){(0,a.fxP)(Je,r[t].actived=!r[t].actived,r)};(0,c.H3)((function(){io.use()})),(0,c.ev)((function(){s(),io.unuse()}));return t.$$.update=function(){64&t.$$.dirty&&o(1,l=Object.values(r))},[i,l,f,function(t){var e="curl -X "+t.method;return"string"==typeof t.postData?e+=" -d '"+t.postData+"'":"object"==typeof t.postData&&null!==t.postData&&(e+=" -d '"+n.hZ(t.postData)+"'"),e+" '"+t.url+"'"},function(t){return n.Kn(t)||n.kJ(t)?n.hZ(t,{maxDepth:10,keyMaxLen:1e4,pretty:!0}):t},{fixedHeight:!0},r,function(t){return f(t.id)}]}var Io=function(n){function e(t){var e;return e=n.call(this)||this,(0,a.S1n)((0,r.Z)(e),t,Oo,Co,a.N8,{options:5}),e}return(0,i.Z)(e,n),(0,t.Z)(e,[{key:"options",get:function(){return this.$$.ctx[5]}}]),e}(a.f_C),Do=Io,$o=function(t){function n(){for(var n,e=arguments.length,o=new Array(e),r=0;r<e;r++)o[r]=arguments[r];return(n=t.call.apply(t,[this].concat(o))||this).model=Qe.getSingleton(Qe,"VConsoleNetworkModel"),n}(0,i.Z)(n,t);var e=n.prototype;return e.add=function(t){var n=new Ue(new Ae);for(var e in t)n[e]=t[e];return n.startTime=n.startTime||Date.now(),n.requestType=n.requestType||"custom",this.model.updateRequest(n.id,n),n},e.update=function(t,n){this.model.updateRequest(t,n)},e.clear=function(){this.model.clearLog()},n}(xe),Ro=function(t){function n(n,e,o){var r;return void 0===o&&(o={}),(r=t.call(this,n,e,Do,o)||this).model=Qe.getSingleton(Qe,"VConsoleNetworkModel"),r.exporter=void 0,r.exporter=new $o(n),r}(0,i.Z)(n,t);var e=n.prototype;return e.onReady=function(){t.prototype.onReady.call(this),this.onUpdateOption()},e.onAddTool=function(t){var n=this;t([{name:"Clear",global:!1,onClick:function(t){n.model.clearLog()}}])},e.onRemove=function(){t.prototype.onRemove.call(this),this.model&&this.model.unMock()},e.onUpdateOption=function(){var t,n,e;(null==(t=this.vConsole.option.network)?void 0:t.maxNetworkNumber)!==this.model.maxNetworkNumber&&(this.model.maxNetworkNumber=Number(null==(e=this.vConsole.option.network)?void 0:e.maxNetworkNumber)||1e3);null!=(n=this.vConsole.option.network)&&n.ignoreUrlRegExp&&(this.model.ignoreUrlRegExp=this.vConsole.option.network.ignoreUrlRegExp)},n}(it),ko=__webpack_require__(8679),Po=__webpack_require__.n(ko),Mo=(0,$e.fZ)(),So=(0,$e.fZ)(),jo=__webpack_require__(5670),Bo={};jo.Z&&jo.Z.locals&&(Bo.locals=jo.Z.locals);var Ao,Uo=0,Go={};Go.styleTagTransform=b(),Go.setAttributes=h(),Go.insert=v().bind(null,"head"),Go.domAPI=f(),Go.insertStyleElement=m(),Bo.use=function(t){return Go.options=t||{},Uo++||(Ao=s()(jo.Z,Go)),Bo},Bo.unuse=function(){Uo>0&&!--Uo&&(Ao(),Ao=null)};var No=Bo;function Vo(t,n,e){var o=t.slice();return o[8]=n[e],o}function Wo(t,n,e){var o=t.slice();return o[11]=n[e],o}function Ko(t){var n,e,o,r=t[0].nodeType===Node.ELEMENT_NODE&&Ho(t),i=t[0].nodeType===Node.TEXT_NODE&&er(t);return{c:function(){n=(0,a.bGB)("div"),r&&r.c(),e=(0,a.DhX)(),i&&i.c(),(0,a.Ljt)(n,"class","vcelm-l"),(0,a.VHj)(n,"vc-actived",t[0]._isActived),(0,a.VHj)(n,"vc-toggle",t[0]._isExpand),(0,a.VHj)(n,"vcelm-noc",t[0]._isSingleLine)},m:function(t,c){(0,a.$Tr)(t,n,c),r&&r.m(n,null),(0,a.R3I)(n,e),i&&i.m(n,null),o=!0},p:function(t,o){t[0].nodeType===Node.ELEMENT_NODE?r?(r.p(t,o),1&o&&(0,a.Ui)(r,1)):((r=Ho(t)).c(),(0,a.Ui)(r,1),r.m(n,e)):r&&((0,a.dvw)(),(0,a.etI)(r,1,1,(function(){r=null})),(0,a.gbL)()),t[0].nodeType===Node.TEXT_NODE?i?i.p(t,o):((i=er(t)).c(),i.m(n,null)):i&&(i.d(1),i=null),1&o&&(0,a.VHj)(n,"vc-actived",t[0]._isActived),1&o&&(0,a.VHj)(n,"vc-toggle",t[0]._isExpand),1&o&&(0,a.VHj)(n,"vcelm-noc",t[0]._isSingleLine)},i:function(t){o||((0,a.Ui)(r),o=!0)},o:function(t){(0,a.etI)(r),o=!1},d:function(t){t&&(0,a.ogt)(n),r&&r.d(),i&&i.d()}}}function Ho(t){var n,e,o,r,i,c,u,s,l,f,d=t[0].nodeName+"",v=(t[0].className||t[0].attributes.length)&&Fo(t),p=t[0]._isNullEndTag&&zo(t),h=t[0].childNodes.length>0&&Yo(t),g=!t[0]._isNullEndTag&&nr(t);return{c:function(){n=(0,a.bGB)("span"),e=(0,a.fLW)("<"),o=(0,a.fLW)(d),v&&v.c(),r=(0,a.cSb)(),p&&p.c(),i=(0,a.fLW)(">"),h&&h.c(),c=(0,a.cSb)(),g&&g.c(),u=(0,a.cSb)(),(0,a.Ljt)(n,"class","vcelm-node")},m:function(d,m){(0,a.$Tr)(d,n,m),(0,a.R3I)(n,e),(0,a.R3I)(n,o),v&&v.m(n,null),(0,a.R3I)(n,r),p&&p.m(n,null),(0,a.R3I)(n,i),h&&h.m(d,m),(0,a.$Tr)(d,c,m),g&&g.m(d,m),(0,a.$Tr)(d,u,m),s=!0,l||(f=(0,a.oLt)(n,"click",t[2]),l=!0)},p:function(t,e){(!s||1&e)&&d!==(d=t[0].nodeName+"")&&(0,a.rTO)(o,d),t[0].className||t[0].attributes.length?v?v.p(t,e):((v=Fo(t)).c(),v.m(n,r)):v&&(v.d(1),v=null),t[0]._isNullEndTag?p||((p=zo(t)).c(),p.m(n,i)):p&&(p.d(1),p=null),t[0].childNodes.length>0?h?(h.p(t,e),1&e&&(0,a.Ui)(h,1)):((h=Yo(t)).c(),(0,a.Ui)(h,1),h.m(c.parentNode,c)):h&&((0,a.dvw)(),(0,a.etI)(h,1,1,(function(){h=null})),(0,a.gbL)()),t[0]._isNullEndTag?g&&(g.d(1),g=null):g?g.p(t,e):((g=nr(t)).c(),g.m(u.parentNode,u))},i:function(t){s||((0,a.Ui)(h),s=!0)},o:function(t){(0,a.etI)(h),s=!1},d:function(t){t&&(0,a.ogt)(n),v&&v.d(),p&&p.d(),h&&h.d(t),t&&(0,a.ogt)(c),g&&g.d(t),t&&(0,a.ogt)(u),l=!1,f()}}}function Fo(t){for(var n,e=t[0].attributes,o=[],r=0;r<e.length;r+=1)o[r]=Xo(Wo(t,e,r));return{c:function(){n=(0,a.bGB)("i");for(var t=0;t<o.length;t+=1)o[t].c();(0,a.Ljt)(n,"class","vcelm-k")},m:function(t,e){(0,a.$Tr)(t,n,e);for(var r=0;r<o.length;r+=1)o[r].m(n,null)},p:function(t,r){if(1&r){var i;for(e=t[0].attributes,i=0;i<e.length;i+=1){var a=Wo(t,e,i);o[i]?o[i].p(a,r):(o[i]=Xo(a),o[i].c(),o[i].m(n,null))}for(;i<o.length;i+=1)o[i].d(1);o.length=e.length}},d:function(t){t&&(0,a.ogt)(n),(0,a.RMB)(o,t)}}}function Zo(t){var n,e=t[11].name+"";return{c:function(){n=(0,a.fLW)(e)},m:function(t,e){(0,a.$Tr)(t,n,e)},p:function(t,o){1&o&&e!==(e=t[11].name+"")&&(0,a.rTO)(n,e)},d:function(t){t&&(0,a.ogt)(n)}}}function qo(t){var n,e,o,r,i,c=t[11].name+"",u=t[11].value+"";return{c:function(){n=(0,a.fLW)(c),e=(0,a.fLW)('="'),o=(0,a.bGB)("i"),r=(0,a.fLW)(u),i=(0,a.fLW)('"'),(0,a.Ljt)(o,"class","vcelm-v")},m:function(t,c){(0,a.$Tr)(t,n,c),(0,a.$Tr)(t,e,c),(0,a.$Tr)(t,o,c),(0,a.R3I)(o,r),(0,a.$Tr)(t,i,c)},p:function(t,e){1&e&&c!==(c=t[11].name+"")&&(0,a.rTO)(n,c),1&e&&u!==(u=t[11].value+"")&&(0,a.rTO)(r,u)},d:function(t){t&&(0,a.ogt)(n),t&&(0,a.ogt)(e),t&&(0,a.ogt)(o),t&&(0,a.ogt)(i)}}}function Xo(t){var n,e;function o(t,n){return""!==t[11].value?qo:Zo}var r=o(t),i=r(t);return{c:function(){n=(0,a.fLW)(" \n            "),i.c(),e=(0,a.cSb)()},m:function(t,o){(0,a.$Tr)(t,n,o),i.m(t,o),(0,a.$Tr)(t,e,o)},p:function(t,n){r===(r=o(t))&&i?i.p(t,n):(i.d(1),(i=r(t))&&(i.c(),i.m(e.parentNode,e)))},d:function(t){t&&(0,a.ogt)(n),i.d(t),t&&(0,a.ogt)(e)}}}function zo(t){var n;return{c:function(){n=(0,a.fLW)("/")},m:function(t,e){(0,a.$Tr)(t,n,e)},d:function(t){t&&(0,a.ogt)(n)}}}function Yo(t){var n,e,o,r,i=[Qo,Jo],c=[];function u(t,n){return t[0]._isExpand?1:0}return n=u(t),e=c[n]=i[n](t),{c:function(){e.c(),o=(0,a.cSb)()},m:function(t,e){c[n].m(t,e),(0,a.$Tr)(t,o,e),r=!0},p:function(t,r){var s=n;(n=u(t))===s?c[n].p(t,r):((0,a.dvw)(),(0,a.etI)(c[s],1,1,(function(){c[s]=null})),(0,a.gbL)(),(e=c[n])?e.p(t,r):(e=c[n]=i[n](t)).c(),(0,a.Ui)(e,1),e.m(o.parentNode,o))},i:function(t){r||((0,a.Ui)(e),r=!0)},o:function(t){(0,a.etI)(e),r=!1},d:function(t){c[n].d(t),t&&(0,a.ogt)(o)}}}function Jo(t){for(var n,e,o=t[0].childNodes,r=[],i=0;i<o.length;i+=1)r[i]=tr(Vo(t,o,i));var c=function(t){return(0,a.etI)(r[t],1,1,(function(){r[t]=null}))};return{c:function(){for(var t=0;t<r.length;t+=1)r[t].c();n=(0,a.cSb)()},m:function(t,o){for(var i=0;i<r.length;i+=1)r[i].m(t,o);(0,a.$Tr)(t,n,o),e=!0},p:function(t,e){if(1&e){var i;for(o=t[0].childNodes,i=0;i<o.length;i+=1){var u=Vo(t,o,i);r[i]?(r[i].p(u,e),(0,a.Ui)(r[i],1)):(r[i]=tr(u),r[i].c(),(0,a.Ui)(r[i],1),r[i].m(n.parentNode,n))}for((0,a.dvw)(),i=o.length;i<r.length;i+=1)c(i);(0,a.gbL)()}},i:function(t){if(!e){for(var n=0;n<o.length;n+=1)(0,a.Ui)(r[n]);e=!0}},o:function(t){r=r.filter(Boolean);for(var n=0;n<r.length;n+=1)(0,a.etI)(r[n]);e=!1},d:function(t){(0,a.RMB)(r,t),t&&(0,a.ogt)(n)}}}function Qo(t){var n;return{c:function(){n=(0,a.fLW)("...")},m:function(t,e){(0,a.$Tr)(t,n,e)},p:a.ZTd,i:a.ZTd,o:a.ZTd,d:function(t){t&&(0,a.ogt)(n)}}}function tr(t){var n,e,o;return(n=new ir({props:{node:t[8]}})).$on("toggleNode",t[4]),{c:function(){(0,a.YCL)(n.$$.fragment),e=(0,a.DhX)()},m:function(t,r){(0,a.yef)(n,t,r),(0,a.$Tr)(t,e,r),o=!0},p:function(t,e){var o={};1&e&&(o.node=t[8]),n.$set(o)},i:function(t){o||((0,a.Ui)(n.$$.fragment,t),o=!0)},o:function(t){(0,a.etI)(n.$$.fragment,t),o=!1},d:function(t){(0,a.vpE)(n,t),t&&(0,a.ogt)(e)}}}function nr(t){var n,e,o,r,i=t[0].nodeName+"";return{c:function(){n=(0,a.bGB)("span"),e=(0,a.fLW)("</"),o=(0,a.fLW)(i),r=(0,a.fLW)(">"),(0,a.Ljt)(n,"class","vcelm-node")},m:function(t,i){(0,a.$Tr)(t,n,i),(0,a.R3I)(n,e),(0,a.R3I)(n,o),(0,a.R3I)(n,r)},p:function(t,n){1&n&&i!==(i=t[0].nodeName+"")&&(0,a.rTO)(o,i)},d:function(t){t&&(0,a.ogt)(n)}}}function er(t){var n,e,o=t[1](t[0].textContent)+"";return{c:function(){n=(0,a.bGB)("span"),e=(0,a.fLW)(o),(0,a.Ljt)(n,"class","vcelm-t vcelm-noc")},m:function(t,o){(0,a.$Tr)(t,n,o),(0,a.R3I)(n,e)},p:function(t,n){1&n&&o!==(o=t[1](t[0].textContent)+"")&&(0,a.rTO)(e,o)},d:function(t){t&&(0,a.ogt)(n)}}}function or(t){var n,e,o=t[0]&&Ko(t);return{c:function(){o&&o.c(),n=(0,a.cSb)()},m:function(t,r){o&&o.m(t,r),(0,a.$Tr)(t,n,r),e=!0},p:function(t,e){var r=e[0];t[0]?o?(o.p(t,r),1&r&&(0,a.Ui)(o,1)):((o=Ko(t)).c(),(0,a.Ui)(o,1),o.m(n.parentNode,n)):o&&((0,a.dvw)(),(0,a.etI)(o,1,1,(function(){o=null})),(0,a.gbL)())},i:function(t){e||((0,a.Ui)(o),e=!0)},o:function(t){(0,a.etI)(o),e=!1},d:function(t){o&&o.d(t),t&&(0,a.ogt)(n)}}}function rr(t,n,e){var o;(0,a.FIv)(t,So,(function(t){return e(3,o=t)}));var r=n.node,i=(0,c.x)(),u=["br","hr","img","input","link","meta"];(0,c.H3)((function(){No.use()})),(0,c.ev)((function(){No.unuse()}));return t.$$set=function(t){"node"in t&&e(0,r=t.node)},t.$$.update=function(){9&t.$$.dirty&&r&&(e(0,r._isActived=r===o,r),e(0,r._isNullEndTag=function(t){return u.indexOf(t.nodeName)>-1}(r),r),e(0,r._isSingleLine=0===r.childNodes.length||r._isNullEndTag,r))},[r,function(t){return t.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"")},function(){r._isNullEndTag||(e(0,r._isExpand=!r._isExpand,r),i("toggleNode",{node:r}))},o,function(n){a.cKT.call(this,t,n)}]}var ir=function(n){function e(t){var e;return e=n.call(this)||this,(0,a.S1n)((0,r.Z)(e),t,rr,or,a.N8,{node:0}),e}return(0,i.Z)(e,n),(0,t.Z)(e,[{key:"node",get:function(){return this.$$.ctx[0]},set:function(t){this.$$set({node:t}),(0,a.yl1)()}}]),e}(a.f_C),ar=ir;function cr(t){var n,e,o;return(e=new ar({props:{node:t[0]}})).$on("toggleNode",t[1]),{c:function(){n=(0,a.bGB)("div"),(0,a.YCL)(e.$$.fragment),(0,a.Ljt)(n,"class","vc-plugin-content")},m:function(t,r){(0,a.$Tr)(t,n,r),(0,a.yef)(e,n,null),o=!0},p:function(t,n){var o={};1&n[0]&&(o.node=t[0]),e.$set(o)},i:function(t){o||((0,a.Ui)(e.$$.fragment,t),o=!0)},o:function(t){(0,a.etI)(e.$$.fragment,t),o=!1},d:function(t){t&&(0,a.ogt)(n),(0,a.vpE)(e)}}}function ur(t,n,e){var o;return(0,a.FIv)(t,Mo,(function(t){return e(0,o=t)})),[o,function(n){a.cKT.call(this,t,n)}]}var sr=function(t){function n(n){var e;return e=t.call(this)||this,(0,a.S1n)((0,r.Z)(e),n,ur,cr,a.N8,{}),e}return(0,i.Z)(n,t),n}(a.f_C),lr=sr,fr=function(t){function n(n,e,o){var r;return void 0===o&&(o={}),(r=t.call(this,n,e,lr,o)||this).isInited=!1,r.observer=void 0,r.nodeMap=void 0,r}(0,i.Z)(n,t);var e=n.prototype;return e.onShow=function(){this.isInited||this._init()},e.onRemove=function(){t.prototype.onRemove.call(this),this.isInited&&(this.observer.disconnect(),this.isInited=!1,this.nodeMap=void 0,Mo.set(void 0))},e.onAddTool=function(t){var n=this;t([{name:"Expand",global:!1,onClick:function(t){n._expandActivedNode()}},{name:"Collapse",global:!1,onClick:function(t){n._collapseActivedNode()}}])},e._init=function(){var t=this;this.isInited=!0,this.nodeMap=new WeakMap;var n=this._generateVNode(document.documentElement);n._isExpand=!0,So.set(n),Mo.set(n),this.compInstance.$on("toggleNode",(function(t){So.set(t.detail.node)})),this.observer=new(Po())((function(n){for(var e=0;e<n.length;e++){var o=n[e];t._isInVConsole(o.target)||t._handleMutation(o)}})),this.observer.observe(document.documentElement,{attributes:!0,childList:!0,characterData:!0,subtree:!0})},e._handleMutation=function(t){switch(t.type){case"childList":t.removedNodes.length>0&&this._onChildRemove(t),t.addedNodes.length>0&&this._onChildAdd(t);break;case"attributes":this._onAttributesChange(t);break;case"characterData":this._onCharacterDataChange(t)}},e._onChildRemove=function(t){var n=this.nodeMap.get(t.target);if(n){for(var e=0;e<t.removedNodes.length;e++){var o=this.nodeMap.get(t.removedNodes[e]);if(o){for(var r=0;r<n.childNodes.length;r++)if(n.childNodes[r]===o){n.childNodes.splice(r,1);break}this.nodeMap.delete(t.removedNodes[e])}}this._refreshStore()}},e._onChildAdd=function(t){var n=this.nodeMap.get(t.target);if(n){for(var e=0;e<t.addedNodes.length;e++){var o=t.addedNodes[e],r=this._generateVNode(o);if(r){var i=void 0,a=o;do{if(null===a.nextSibling)break;a.nodeType===Node.ELEMENT_NODE&&(i=this.nodeMap.get(a.nextSibling)||void 0),a=a.nextSibling}while(void 0===i);if(void 0===i)n.childNodes.push(r);else for(var c=0;c<n.childNodes.length;c++)if(n.childNodes[c]===i){n.childNodes.splice(c,0,r);break}}}this._refreshStore()}},e._onAttributesChange=function(t){this._updateVNodeAttributes(t.target),this._refreshStore()},e._onCharacterDataChange=function(t){var n=this.nodeMap.get(t.target);n&&(n.textContent=t.target.textContent,this._refreshStore())},e._generateVNode=function(t){if(!this._isIgnoredNode(t)){var n={nodeType:t.nodeType,nodeName:t.nodeName.toLowerCase(),textContent:"",id:"",className:"",attributes:[],childNodes:[]};if(this.nodeMap.set(t,n),n.nodeType!=t.TEXT_NODE&&n.nodeType!=t.DOCUMENT_TYPE_NODE||(n.textContent=t.textContent),t.childNodes.length>0){n.childNodes=[];for(var e=0;e<t.childNodes.length;e++){var o=this._generateVNode(t.childNodes[e]);o&&n.childNodes.push(o)}}return this._updateVNodeAttributes(t),n}},e._updateVNodeAttributes=function(t){var n=this.nodeMap.get(t);if(n&&t instanceof Element&&(n.id=t.id||"",n.className=t.className||"",t.hasAttributes&&t.hasAttributes())){n.attributes=[];for(var e=0;e<t.attributes.length;e++)n.attributes.push({name:t.attributes[e].name,value:t.attributes[e].value||""})}},e._expandActivedNode=function(){var t=(0,$e.U2)(So);if(t._isExpand)for(var n=0;n<t.childNodes.length;n++)t.childNodes[n]._isExpand=!0;else t._isExpand=!0;this._refreshStore()},e._collapseActivedNode=function(){var t=(0,$e.U2)(So);if(t._isExpand){for(var n=!1,e=0;e<t.childNodes.length;e++)t.childNodes[e]._isExpand&&(n=!0,t.childNodes[e]._isExpand=!1);n||(t._isExpand=!1),this._refreshStore()}},e._isIgnoredNode=function(t){if(t.nodeType===t.TEXT_NODE){if(""===t.textContent.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$|\n+/g,""))return!0}else if(t.nodeType===t.COMMENT_NODE)return!0;return!1},e._isInVConsole=function(t){for(var n=t;void 0!==n;){if("__vconsole"==n.id)return!0;n=n.parentElement||void 0}return!1},e._refreshStore=function(){Mo.update((function(t){return t}))},n}(it);function dr(t,n,e,o,r,i,a){try{var c=t[i](a),u=c.value}catch(t){return void e(t)}c.done?n(u):Promise.resolve(u).then(o,r)}function vr(t){return function(){var n=this,e=arguments;return new Promise((function(o,r){var i=t.apply(n,e);function a(t){dr(i,o,r,a,c,"next",t)}function c(t){dr(i,o,r,a,c,"throw",t)}a(void 0)}))}}var pr=__webpack_require__(8270);function hr(t,n){var e=Object.keys(t);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(t);n&&(o=o.filter((function(n){return Object.getOwnPropertyDescriptor(t,n).enumerable}))),e.push.apply(e,o)}return e}function gr(t){for(var n=1;n<arguments.length;n++){var e=null!=arguments[n]?arguments[n]:{};n%2?hr(Object(e),!0).forEach((function(n){(0,pr.Z)(t,n,e[n])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(e)):hr(Object(e)).forEach((function(n){Object.defineProperty(t,n,Object.getOwnPropertyDescriptor(e,n))}))}return t}var mr=function(t){if(!t||0===t.length)return{};for(var n={},e=t.split(";"),o=0;o<e.length;o++){var r=e[o].indexOf("=");if(!(r<0)){var i=e[o].substring(0,r).replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,""),a=e[o].substring(r+1,e[o].length);try{i=decodeURIComponent(i)}catch(t){}try{a=decodeURIComponent(a)}catch(t){}n[i]=a}}return n},_r=function(t,n,e){"undefined"!=typeof document&&void 0!==document.cookie&&(document.cookie=encodeURIComponent(t)+"="+encodeURIComponent(n)+function(t){void 0===t&&(t={});var n=t,e=n.path,o=n.domain,r=n.expires,i=n.secure,a=n.sameSite,c=["none","lax","strict"].indexOf((a||"").toLowerCase())>-1?a:null;return[null==e?"":";path="+e,null==o?"":";domain="+o,null==r?"":";expires="+r.toUTCString(),void 0===i||!1===i?"":";secure",null===c?"":";SameSite="+c].join("")}(e))},br=function(){return"undefined"==typeof document||void 0===document.cookie?"":document.cookie},yr=function(){function n(){}var e=n.prototype;return e.key=function(t){return t<this.keys.length?this.keys[t]:null},e.setItem=function(t,n,e){_r(t,n,e)},e.getItem=function(t){var n=mr(br());return Object.prototype.hasOwnProperty.call(n,t)?n[t]:null},e.removeItem=function(t,n){for(var e,o,r=["","/"],i=(null==(e=location)||null==(o=e.hostname)?void 0:o.split("."))||[];i.length>1;)r.push(i.join(".")),i.shift();for(var a=0;a<r.length;a++)for(var c,u,s=(null==(c=location)||null==(u=c.pathname)?void 0:u.split("/"))||[],l="";s.length>0;){l+=("/"===l?"":"/")+s.shift();var f=gr(gr({},n),{},{path:l,domain:r[a],expires:new Date(0)});_r(t,"",f)}},e.clear=function(){for(var t=[].concat(this.keys),n=0;n<t.length;n++)this.removeItem(t[n])},(0,t.Z)(n,[{key:"length",get:function(){return this.keys.length}},{key:"keys",get:function(){var t=mr(br());return Object.keys(t).sort()}}]),n}(),wr=function(){function e(){this.keys=[],this.currentSize=0,this.limitSize=0}var o=e.prototype;return o.key=function(t){return t<this.keys.length?this.keys[t]:null},o.prepare=function(){var t=vr(En().mark((function t(){var e=this;return En().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",new Promise((function(t,o){(0,n.qt)("getStorageInfo",{success:function(n){e.keys=n?n.keys.sort():[],e.currentSize=n?n.currentSize:0,e.limitSize=n?n.limitSize:0,t(!0)},fail:function(){o(!1)}})})));case 1:case"end":return t.stop()}}),t)})));return function(){return t.apply(this,arguments)}}(),o.getItem=function(t){return new Promise((function(e,o){(0,n.qt)("getStorage",{key:t,success:function(t){var n=t.data;if("object"==typeof t.data)try{n=JSON.stringify(t.data)}catch(t){}e(n)},fail:function(t){o(t)}})}))},o.setItem=function(t,e){return new Promise((function(o,r){(0,n.qt)("setStorage",{key:t,data:e,success:function(t){o(t)},fail:function(t){r(t)}})}))},o.removeItem=function(t){return new Promise((function(e,o){(0,n.qt)("removeStorage",{key:t,success:function(t){e(t)},fail:function(t){o(t)}})}))},o.clear=function(){return new Promise((function(t,e){(0,n.qt)("clearStorage",{success:function(n){t(n)},fail:function(t){e(t)}})}))},(0,t.Z)(e,[{key:"length",get:function(){return this.keys.length}}]),e}(),Er={updateTime:(0,$e.fZ)(0),activedName:(0,$e.fZ)(null),defaultStorages:(0,$e.fZ)(["cookies","localStorage","sessionStorage"])},Lr=function(e){function o(){var t;return(t=e.call(this)||this).storage=new Map,Er.activedName.subscribe((function(t){var n=(0,$e.U2)(Er.defaultStorages);n.length>0&&-1===n.indexOf(t)&&Er.activedName.set(n[0])})),Er.defaultStorages.subscribe((function(n){-1===n.indexOf((0,$e.U2)(Er.activedName))&&Er.activedName.set(n[0]),t.updateEnabledStorages()})),t}(0,i.Z)(o,e);var r=o.prototype;return r.getItem=function(){var t=vr(En().mark((function t(n){return En().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(this.activedStorage){t.next=2;break}return t.abrupt("return","");case 2:return t.next=4,this.promisify(this.activedStorage.getItem(n));case 4:return t.abrupt("return",t.sent);case 5:case"end":return t.stop()}}),t,this)})));return function(n){return t.apply(this,arguments)}}(),r.setItem=function(){var t=vr(En().mark((function t(n,e){var o;return En().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(this.activedStorage){t.next=2;break}return t.abrupt("return");case 2:return t.next=4,this.promisify(this.activedStorage.setItem(n,e));case 4:return o=t.sent,this.refresh(),t.abrupt("return",o);case 7:case"end":return t.stop()}}),t,this)})));return function(n,e){return t.apply(this,arguments)}}(),r.removeItem=function(){var t=vr(En().mark((function t(n){var e;return En().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(this.activedStorage){t.next=2;break}return t.abrupt("return");case 2:return t.next=4,this.promisify(this.activedStorage.removeItem(n));case 4:return e=t.sent,this.refresh(),t.abrupt("return",e);case 7:case"end":return t.stop()}}),t,this)})));return function(n){return t.apply(this,arguments)}}(),r.clear=function(){var t=vr(En().mark((function t(){var n;return En().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(this.activedStorage){t.next=2;break}return t.abrupt("return");case 2:return t.next=4,this.promisify(this.activedStorage.clear());case 4:return n=t.sent,this.refresh(),t.abrupt("return",n);case 7:case"end":return t.stop()}}),t,this)})));return function(){return t.apply(this,arguments)}}(),r.refresh=function(){Er.updateTime.set(Date.now())},r.getEntries=function(){var t=vr(En().mark((function t(){var n,e,o,r,i;return En().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=this.activedStorage){t.next=3;break}return t.abrupt("return",[]);case 3:if("function"!=typeof n.prepare){t.next=6;break}return t.next=6,n.prepare();case 6:e=[],o=0;case 8:if(!(o<n.length)){t.next=17;break}return r=n.key(o),t.next=12,this.getItem(r);case 12:i=t.sent,e.push([r,i]);case 14:o++,t.next=8;break;case 17:return t.abrupt("return",e);case 18:case"end":return t.stop()}}),t,this)})));return function(){return t.apply(this,arguments)}}(),r.updateEnabledStorages=function(){var t=(0,$e.U2)(Er.defaultStorages);t.indexOf("cookies")>-1?void 0!==document.cookie&&this.storage.set("cookies",new yr):this.deleteStorage("cookies"),t.indexOf("localStorage")>-1?window.localStorage&&this.storage.set("localStorage",window.localStorage):this.deleteStorage("localStorage"),t.indexOf("sessionStorage")>-1?window.sessionStorage&&this.storage.set("sessionStorage",window.sessionStorage):this.deleteStorage("sessionStorage"),t.indexOf("wxStorage")>-1?(0,n.H_)()&&this.storage.set("wxStorage",new wr):this.deleteStorage("wxStorage")},r.promisify=function(t){return"string"==typeof t||null==t?Promise.resolve(t):t},r.deleteStorage=function(t){this.storage.has(t)&&this.storage.delete(t)},(0,t.Z)(o,[{key:"activedStorage",get:function(){return this.storage.get((0,$e.U2)(Er.activedName))}}]),o}(Re.N);function Tr(t,n,e){var o=t.slice();return o[20]=n[e][0],o[21]=n[e][1],o[23]=e,o}function xr(t){var n;return{c:function(){(n=(0,a.bGB)("div")).textContent="Empty",(0,a.Ljt)(n,"class","vc-plugin-empty")},m:function(t,e){(0,a.$Tr)(t,n,e)},p:a.ZTd,d:function(t){t&&(0,a.ogt)(n)}}}function Cr(t){var n,e,o,r,i,c=t[20]+"",u=t[5](t[21])+"";return{c:function(){n=(0,a.bGB)("div"),e=(0,a.fLW)(c),o=(0,a.DhX)(),r=(0,a.bGB)("div"),i=(0,a.fLW)(u),(0,a.Ljt)(n,"class","vc-table-col"),(0,a.Ljt)(r,"class","vc-table-col vc-table-col-2")},m:function(t,c){(0,a.$Tr)(t,n,c),(0,a.R3I)(n,e),(0,a.$Tr)(t,o,c),(0,a.$Tr)(t,r,c),(0,a.R3I)(r,i)},p:function(t,n){1&n&&c!==(c=t[20]+"")&&(0,a.rTO)(e,c),1&n&&u!==(u=t[5](t[21])+"")&&(0,a.rTO)(i,u)},d:function(t){t&&(0,a.ogt)(n),t&&(0,a.ogt)(o),t&&(0,a.ogt)(r)}}}function Or(t){var n,e,o,r,i,c,u;return{c:function(){n=(0,a.bGB)("div"),e=(0,a.bGB)("textarea"),o=(0,a.DhX)(),r=(0,a.bGB)("div"),i=(0,a.bGB)("textarea"),(0,a.Ljt)(e,"class","vc-table-input"),(0,a.Ljt)(n,"class","vc-table-col"),(0,a.Ljt)(i,"class","vc-table-input"),(0,a.Ljt)(r,"class","vc-table-col vc-table-col-2")},m:function(s,l){(0,a.$Tr)(s,n,l),(0,a.R3I)(n,e),(0,a.BmG)(e,t[2]),(0,a.$Tr)(s,o,l),(0,a.$Tr)(s,r,l),(0,a.R3I)(r,i),(0,a.BmG)(i,t[3]),c||(u=[(0,a.oLt)(e,"input",t[11]),(0,a.oLt)(i,"input",t[12])],c=!0)},p:function(t,n){4&n&&(0,a.BmG)(e,t[2]),8&n&&(0,a.BmG)(i,t[3])},d:function(t){t&&(0,a.ogt)(n),t&&(0,a.ogt)(o),t&&(0,a.ogt)(r),c=!1,(0,a.j7q)(u)}}}function Ir(t){var n,e,o,r,i,c;return(n=new ut.Z({props:{name:"delete"}})).$on("click",(function(){return t[14](t[20])})),o=new dt({props:{content:[t[20],t[21]].join("=")}}),(i=new ut.Z({props:{name:"edit"}})).$on("click",(function(){return t[15](t[20],t[21],t[23])})),{c:function(){(0,a.YCL)(n.$$.fragment),e=(0,a.DhX)(),(0,a.YCL)(o.$$.fragment),r=(0,a.DhX)(),(0,a.YCL)(i.$$.fragment)},m:function(t,u){(0,a.yef)(n,t,u),(0,a.$Tr)(t,e,u),(0,a.yef)(o,t,u),(0,a.$Tr)(t,r,u),(0,a.yef)(i,t,u),c=!0},p:function(n,e){t=n;var r={};1&e&&(r.content=[t[20],t[21]].join("=")),o.$set(r)},i:function(t){c||((0,a.Ui)(n.$$.fragment,t),(0,a.Ui)(o.$$.fragment,t),(0,a.Ui)(i.$$.fragment,t),c=!0)},o:function(t){(0,a.etI)(n.$$.fragment,t),(0,a.etI)(o.$$.fragment,t),(0,a.etI)(i.$$.fragment,t),c=!1},d:function(t){(0,a.vpE)(n,t),t&&(0,a.ogt)(e),(0,a.vpE)(o,t),t&&(0,a.ogt)(r),(0,a.vpE)(i,t)}}}function Dr(t){var n,e,o,r;return(n=new ut.Z({props:{name:"cancel"}})).$on("click",t[9]),(o=new ut.Z({props:{name:"done"}})).$on("click",(function(){return t[13](t[20])})),{c:function(){(0,a.YCL)(n.$$.fragment),e=(0,a.DhX)(),(0,a.YCL)(o.$$.fragment)},m:function(t,i){(0,a.yef)(n,t,i),(0,a.$Tr)(t,e,i),(0,a.yef)(o,t,i),r=!0},p:function(n,e){t=n},i:function(t){r||((0,a.Ui)(n.$$.fragment,t),(0,a.Ui)(o.$$.fragment,t),r=!0)},o:function(t){(0,a.etI)(n.$$.fragment,t),(0,a.etI)(o.$$.fragment,t),r=!1},d:function(t){(0,a.vpE)(n,t),t&&(0,a.ogt)(e),(0,a.vpE)(o,t)}}}function $r(t){var n,e,o,r,i,c,u;function s(t,n){return t[1]===t[23]?Or:Cr}var l=s(t),f=l(t),d=[Dr,Ir],v=[];function p(t,n){return t[1]===t[23]?0:1}return r=p(t),i=v[r]=d[r](t),{c:function(){n=(0,a.bGB)("div"),f.c(),e=(0,a.DhX)(),o=(0,a.bGB)("div"),i.c(),c=(0,a.DhX)(),(0,a.Ljt)(o,"class","vc-table-col vc-table-col-1 vc-table-action"),(0,a.Ljt)(n,"class","vc-table-row")},m:function(t,i){(0,a.$Tr)(t,n,i),f.m(n,null),(0,a.R3I)(n,e),(0,a.R3I)(n,o),v[r].m(o,null),(0,a.R3I)(n,c),u=!0},p:function(t,c){l===(l=s(t))&&f?f.p(t,c):(f.d(1),(f=l(t))&&(f.c(),f.m(n,e)));var u=r;(r=p(t))===u?v[r].p(t,c):((0,a.dvw)(),(0,a.etI)(v[u],1,1,(function(){v[u]=null})),(0,a.gbL)(),(i=v[r])?i.p(t,c):(i=v[r]=d[r](t)).c(),(0,a.Ui)(i,1),i.m(o,null))},i:function(t){u||((0,a.Ui)(i),u=!0)},o:function(t){(0,a.etI)(i),u=!1},d:function(t){t&&(0,a.ogt)(n),f.d(),v[r].d()}}}function Rr(t){for(var n,e,o,r,i=t[0],c=[],u=0;u<i.length;u+=1)c[u]=$r(Tr(t,i,u));var s=function(t){return(0,a.etI)(c[t],1,1,(function(){c[t]=null}))},l=null;return i.length||(l=xr()),{c:function(){n=(0,a.bGB)("div"),(e=(0,a.bGB)("div")).innerHTML='<div class="vc-table-col">Key</div> \n    <div class="vc-table-col vc-table-col-2">Value</div> \n    <div class="vc-table-col vc-table-col-1 vc-table-action"></div>',o=(0,a.DhX)();for(var t=0;t<c.length;t+=1)c[t].c();l&&l.c(),(0,a.Ljt)(e,"class","vc-table-row"),(0,a.Ljt)(n,"class","vc-table")},m:function(t,i){(0,a.$Tr)(t,n,i),(0,a.R3I)(n,e),(0,a.R3I)(n,o);for(var u=0;u<c.length;u+=1)c[u].m(n,null);l&&l.m(n,null),r=!0},p:function(t,e){var o=e[0];if(1007&o){var r;for(i=t[0],r=0;r<i.length;r+=1){var u=Tr(t,i,r);c[r]?(c[r].p(u,o),(0,a.Ui)(c[r],1)):(c[r]=$r(u),c[r].c(),(0,a.Ui)(c[r],1),c[r].m(n,null))}for((0,a.dvw)(),r=i.length;r<c.length;r+=1)s(r);(0,a.gbL)(),!i.length&&l?l.p(t,o):i.length?l&&(l.d(1),l=null):((l=xr()).c(),l.m(n,null))}},i:function(t){if(!r){for(var n=0;n<i.length;n+=1)(0,a.Ui)(c[n]);r=!0}},o:function(t){c=c.filter(Boolean);for(var n=0;n<c.length;n+=1)(0,a.etI)(c[n]);r=!1},d:function(t){t&&(0,a.ogt)(n),(0,a.RMB)(c,t),l&&l.d()}}}function kr(t,e,o){var r,i=this&&this.__awaiter||function(t,n,e,o){return new(e||(e=Promise))((function(r,i){function a(t){try{u(o.next(t))}catch(t){i(t)}}function c(t){try{u(o.throw(t))}catch(t){i(t)}}function u(t){var n;t.done?r(t.value):(n=t.value,n instanceof e?n:new e((function(t){t(n)}))).then(a,c)}u((o=o.apply(t,n||[])).next())}))},c=Lr.getSingleton(Lr,"VConsoleStorageModel"),u=Er.updateTime;(0,a.FIv)(t,u,(function(t){return o(10,r=t)}));var s=[],l=-1,f="",d="",v=function(){o(1,l=-1),o(2,f=""),o(3,d="")},p=function(t){return i(void 0,void 0,void 0,En().mark((function n(){return En().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,c.removeItem(t);case 2:case"end":return n.stop()}}),n)})))},h=function(t){return i(void 0,void 0,void 0,En().mark((function n(){return En().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(f===t){n.next=3;break}return n.next=3,c.removeItem(t);case 3:c.setItem(f,d),v();case 5:case"end":return n.stop()}}),n)})))},g=function(t,n,e){return i(void 0,void 0,void 0,En().mark((function r(){return En().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:o(2,f=t),o(3,d=n),o(1,l=e);case 3:case"end":return r.stop()}}),r)})))};return t.$$.update=function(){1024&t.$$.dirty&&r&&i(void 0,void 0,void 0,En().mark((function t(){return En().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return v(),t.t0=o,t.next=4,c.getEntries();case 4:t.t1=s=t.sent,(0,t.t0)(0,t.t1);case 6:case"end":return t.stop()}}),t)})))},[s,l,f,d,u,function(t){return(0,n.id)(t,1024)},p,h,g,function(){v()},r,function(){f=this.value,o(2,f)},function(){d=this.value,o(3,d)},function(t){return h(t)},function(t){return p(t)},function(t,n,e){return g(t,n,e)}]}var Pr=function(t){function n(n){var e;return e=t.call(this)||this,(0,a.S1n)((0,r.Z)(e),n,kr,Rr,a.N8,{}),e}return(0,i.Z)(n,t),n}(a.f_C),Mr=Pr,Sr=function(t){function e(n,e,o){var r;return void 0===o&&(o={}),(r=t.call(this,n,e,Mr,o)||this).model=Lr.getSingleton(Lr,"VConsoleStorageModel"),r.onAddTopBarCallback=void 0,r}(0,i.Z)(e,t);var o=e.prototype;return o.onReady=function(){t.prototype.onReady.call(this),this.onUpdateOption()},o.onShow=function(){this.model.refresh()},o.onAddTopBar=function(t){this.onAddTopBarCallback=t,this.updateTopBar()},o.onAddTool=function(t){var n=this;t([{name:"Add",global:!1,onClick:function(){n.model.setItem("new_"+Date.now(),"new_value")}},{name:"Refresh",global:!1,onClick:function(){n.model.refresh()}},{name:"Clear",global:!1,onClick:function(){n.model.clear()}}])},o.onUpdateOption=function(){var t,e=null==(t=this.vConsole.option.storage)?void 0:t.defaultStorages;(0,n.kJ)(e)&&(e=e.length>0?e:["cookies"])!==(0,$e.U2)(Er.defaultStorages)&&(Er.defaultStorages.set(e),Er.activedName.set(e[0]),this.updateTopBar())},o.updateTopBar=function(){var t=this;if("function"==typeof this.onAddTopBarCallback){for(var n=(0,$e.U2)(Er.defaultStorages),e=[],o=0;o<n.length;o++){var r=n[o];e.push({name:r[0].toUpperCase()+r.substring(1),data:{name:r},actived:r===(0,$e.U2)(Er.activedName),onClick:function(n,e){var o=(0,$e.U2)(Er.activedName);if(e.name===o)return!1;Er.activedName.set(e.name),t.model.refresh()}})}this.onAddTopBarCallback(e)}},e}(it),jr=function(){function e(t){var r=this;if(this.version="3.15.1",this.isInited=!1,this.option={},this.compInstance=void 0,this.pluginList={},this.log=void 0,this.system=void 0,this.network=void 0,e.instance&&e.instance instanceof e)return console.debug("[vConsole] vConsole is already exists."),e.instance;if(e.instance=this,this.isInited=!1,this.option={defaultPlugins:["system","network","element","storage"],log:{},network:{},storage:{}},n.Kn(t))for(var i in t)this.option[i]=t[i];void 0!==this.option.maxLogNumber&&(this.option.log.maxLogNumber=this.option.maxLogNumber,console.debug("[vConsole] Deprecated option: `maxLogNumber`, use `log.maxLogNumber` instead.")),void 0!==this.option.onClearLog&&console.debug("[vConsole] Deprecated option: `onClearLog`."),void 0!==this.option.maxNetworkNumber&&(this.option.network.maxNetworkNumber=this.option.maxNetworkNumber,console.debug("[vConsole] Deprecated option: `maxNetworkNumber`, use `network.maxNetworkNumber` instead.")),this._addBuiltInPlugins();var a=function(){r.isInited||(r._initComponent(),r._autoRun())};if(void 0!==document)"loading"===document.readyState?o.bind(window,"DOMContentLoaded",a):a();else{var c;c=setTimeout((function t(){document&&"complete"==document.readyState?(c&&clearTimeout(c),a()):c=setTimeout(t,1)}),1)}}var r=e.prototype;return r._addBuiltInPlugins=function(){this.addPlugin(new Ie("default","Log"));var t=this.option.defaultPlugins,e={system:{proto:De,name:"System"}};if(e.network={proto:Ro,name:"Network"},e.element={proto:fr,name:"Element"},e.storage={proto:Sr,name:"Storage"},t&&n.kJ(t))for(var o=0;o<t.length;o++){var r=e[t[o]];r?this.addPlugin(new r.proto(t[o],r.name)):console.debug("[vConsole] Unrecognized default plugin ID:",t[o])}},r._initComponent=function(){var t=this;if(!o.one("#__vconsole")){var e,r=1*n.cF("switch_x"),i=1*n.cF("switch_y");"string"==typeof this.option.target?e=document.querySelector(this.option.target):this.option.target instanceof HTMLElement&&(e=this.option.target),e instanceof HTMLElement||(e=document.documentElement),this.compInstance=new ot({target:e,props:{switchButtonPosition:{x:r,y:i}}}),this.compInstance.$on("show",(function(n){n.detail.show?t.show():t.hide()})),this.compInstance.$on("changePanel",(function(n){var e=n.detail.pluginId;t.showPlugin(e)}))}this._updateComponentByOptions()},r._updateComponentByOptions=function(){if(this.compInstance){if(this.compInstance.theme!==this.option.theme){var t=this.option.theme;t="light"!==t&&"dark"!==t?"":t,this.compInstance.theme=t}this.compInstance.disableScrolling!==this.option.disableLogScrolling&&(this.compInstance.disableScrolling=!!this.option.disableLogScrolling)}},r.setSwitchPosition=function(t,n){this.compInstance.switchButtonPosition={x:t,y:n}},r._autoRun=function(){for(var t in this.isInited=!0,this.pluginList)this._initPlugin(this.pluginList[t]);this._showFirstPluginWhenEmpty(),this.triggerEvent("ready")},r._showFirstPluginWhenEmpty=function(){var t=Object.keys(this.pluginList);""===this.compInstance.activedPluginId&&t.length>0&&this.showPlugin(t[0])},r.triggerEvent=function(t,e){var o=this;t="on"+t.charAt(0).toUpperCase()+t.slice(1),n.mf(this.option[t])&&setTimeout((function(){o.option[t].apply(o,e)}),0)},r._initPlugin=function(t){var n=this;t.vConsole=this,this.compInstance.pluginList[t.id]={id:t.id,name:t.name,hasTabPanel:!1,tabOptions:void 0,topbarList:[],toolbarList:[],content:void 0,contentContainer:void 0},this.compInstance.pluginList=this._reorderPluginList(this.compInstance.pluginList),t.trigger("init"),t.trigger("renderTab",(function(e,o){void 0===o&&(o={});var r=n.compInstance.pluginList[t.id];r.hasTabPanel=!0,r.tabOptions=o,e&&(n.compInstance.pluginList[t.id].content=e),n.compInstance.pluginList=n.compInstance.pluginList})),t.trigger("addTopBar",(function(e){if(e){for(var o=[],r=0;r<e.length;r++){var i=e[r];o.push({name:i.name||"Undefined",className:i.className||"",actived:!!i.actived,data:i.data,onClick:i.onClick})}n.compInstance.pluginList[t.id].topbarList=o,n.compInstance.pluginList=n.compInstance.pluginList}})),t.trigger("addTool",(function(e){if(e){for(var o=[],r=0;r<e.length;r++){var i=e[r];o.push({name:i.name||"Undefined",global:!!i.global,data:i.data,onClick:i.onClick})}n.compInstance.pluginList[t.id].toolbarList=o,n.compInstance.pluginList=n.compInstance.pluginList}})),t.isReady=!0,t.trigger("ready")},r._triggerPluginsEvent=function(t){for(var n in this.pluginList)this.pluginList[n].isReady&&this.pluginList[n].trigger(t)},r._triggerPluginEvent=function(t,n){var e=this.pluginList[t];e&&e.isReady&&e.trigger(n)},r._reorderPluginList=function(t){var e=this;if(!n.kJ(this.option.pluginOrder))return t;for(var o=Object.keys(t).sort((function(t,n){var o=e.option.pluginOrder.indexOf(t),r=e.option.pluginOrder.indexOf(n);return o===r?0:-1===o?1:-1===r?-1:o-r})),r={},i=0;i<o.length;i++)r[o[i]]=t[o[i]];return r},r.addPlugin=function(t){return void 0!==this.pluginList[t.id]?(console.debug("[vConsole] Plugin `"+t.id+"` has already been added."),!1):(this.pluginList[t.id]=t,this.isInited&&(this._initPlugin(t),this._showFirstPluginWhenEmpty()),!0)},r.removePlugin=function(t){t=(t+"").toLowerCase();var n=this.pluginList[t];if(void 0===n)return console.debug("[vConsole] Plugin `"+t+"` does not exist."),!1;n.trigger("remove");try{delete this.pluginList[t],delete this.compInstance.pluginList[t]}catch(n){this.pluginList[t]=void 0,this.compInstance.pluginList[t]=void 0}return this.compInstance.pluginList=this.compInstance.pluginList,this.compInstance.activedPluginId==t&&(this.compInstance.activedPluginId="",this._showFirstPluginWhenEmpty()),!0},r.show=function(){this.isInited&&(this.compInstance.show=!0,this._triggerPluginsEvent("showConsole"))},r.hide=function(){this.isInited&&(this.compInstance.show=!1,this._triggerPluginsEvent("hideConsole"))},r.showSwitch=function(){this.isInited&&(this.compInstance.showSwitchButton=!0)},r.hideSwitch=function(){this.isInited&&(this.compInstance.showSwitchButton=!1)},r.showPlugin=function(t){this.isInited&&(this.pluginList[t]||console.debug("[vConsole] Plugin `"+t+"` does not exist."),this.compInstance.activedPluginId&&this._triggerPluginEvent(this.compInstance.activedPluginId,"hide"),this.compInstance.activedPluginId=t,this._triggerPluginEvent(this.compInstance.activedPluginId,"show"))},r.setOption=function(t,e){if("string"==typeof t){for(var o=t.split("."),r=this.option,i=0;i<o.length;i++){if("__proto__"===o[i]||"constructor"===o[i]||"prototype"===o[i])return void console.debug("[vConsole] Cannot set `"+o[i]+"` in `vConsole.setOption()`.");void 0===r[o[i]]&&(r[o[i]]={}),i===o.length-1&&(r[o[i]]=e),r=r[o[i]]}this._triggerPluginsEvent("updateOption"),this._updateComponentByOptions()}else if(n.Kn(t)){for(var a in t)"__proto__"!==a&&"constructor"!==a&&"prototype"!==a?this.option[a]=t[a]:console.debug("[vConsole] Cannot set `"+a+"` in `vConsole.setOption()`.");this._triggerPluginsEvent("updateOption"),this._updateComponentByOptions()}else console.debug("[vConsole] The first parameter of `vConsole.setOption()` must be a string or an object.")},r.destroy=function(){if(this.isInited){this.isInited=!1,e.instance=void 0;for(var t=Object.keys(this.pluginList),n=t.length-1;n>=0;n--)this.removePlugin(t[n]);this.compInstance.$destroy()}},(0,t.Z)(e,null,[{key:"instance",get:function(){return window.__VCONSOLE_INSTANCE},set:function(t){void 0===t||t instanceof e?window.__VCONSOLE_INSTANCE=t:console.debug("[vConsole] Cannot set `VConsole.instance` because the value is not the instance of VConsole.")}}]),e}();jr.VConsolePlugin=void 0,jr.VConsoleLogPlugin=void 0,jr.VConsoleDefaultPlugin=void 0,jr.VConsoleSystemPlugin=void 0,jr.VConsoleNetworkPlugin=void 0,jr.VConsoleElementPlugin=void 0,jr.VConsoleStoragePlugin=void 0,jr.VConsolePlugin=rt,jr.VConsoleLogPlugin=Oe,jr.VConsoleDefaultPlugin=Ie,jr.VConsoleSystemPlugin=De,jr.VConsoleNetworkPlugin=Ro,jr.VConsoleElementPlugin=fr,jr.VConsoleStoragePlugin=Sr;var Br=jr}(),__webpack_exports__=__webpack_exports__.default,__webpack_exports__}()}));
/*!
 * Pake Userscript Loader — 注入式 Userscript 管理器
 * 构建时间：2026-11-28 13:03:16Z
 * 说明：本文件由 esbuild 打包，供 PakePlus custom_js 注入使用。
 */
"use strict";
(() => {
  // src/storage.ts
  var DB_NAME = "pake-userscript-loader";
  var DB_VERSION = 1;
  var DB_STORE = "kv";
  var LS_PREFIX = "__pake_kv__:";
  var GM_PREFIX = "__pake_gm__:";
  var dbPromise = null;
  var idbBroken = false;
  function openDb() {
    if (idbBroken) return Promise.resolve(null);
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve) => {
      let settled = false;
      const done = (db) => {
        if (settled) return;
        settled = true;
        if (!db) idbBroken = true;
        resolve(db);
      };
      const timer = setTimeout(() => done(null), 3e3);
      try {
        if (typeof indexedDB === "undefined" || !indexedDB) {
          clearTimeout(timer);
          done(null);
          return;
        }
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE);
        };
        req.onsuccess = () => {
          clearTimeout(timer);
          done(req.result);
        };
        req.onerror = () => {
          clearTimeout(timer);
          done(null);
        };
        req.onblocked = () => {
          clearTimeout(timer);
          done(null);
        };
      } catch {
        clearTimeout(timer);
        done(null);
      }
    });
    return dbPromise;
  }
  function lsGet(key) {
    try {
      const raw = localStorage.getItem(LS_PREFIX + key);
      return raw == null ? void 0 : JSON.parse(raw);
    } catch {
      return void 0;
    }
  }
  function lsSet(key, value) {
    try {
      localStorage.setItem(LS_PREFIX + key, JSON.stringify(value));
    } catch {
    }
  }
  async function kvGet(key) {
    const db = await openDb();
    if (!db) return lsGet(key);
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(DB_STORE, "readonly");
        const req = tx.objectStore(DB_STORE).get(key);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(lsGet(key));
      } catch {
        resolve(lsGet(key));
      }
    });
  }
  async function kvSet(key, value) {
    const db = await openDb();
    if (!db) {
      lsSet(key, value);
      return;
    }
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(DB_STORE, "readwrite");
        tx.objectStore(DB_STORE).put(value, key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => {
          lsSet(key, value);
          resolve();
        };
        tx.onabort = () => {
          lsSet(key, value);
          resolve();
        };
      } catch {
        lsSet(key, value);
        resolve();
      }
    });
  }
  function gmKey(scriptId, key) {
    return GM_PREFIX + scriptId + ":" + key;
  }
  var memoryStore = /* @__PURE__ */ new Map();
  function gmGet(scriptId, key, fallback) {
    const full = gmKey(scriptId, key);
    if (memoryStore.has(full)) return memoryStore.get(full);
    try {
      const raw = localStorage.getItem(full);
      if (raw == null) return fallback;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" && "v" in parsed ? parsed.v : fallback;
    } catch {
      return fallback;
    }
  }
  function gmSet(scriptId, key, value) {
    const full = gmKey(scriptId, key);
    memoryStore.set(full, value);
    try {
      localStorage.setItem(full, JSON.stringify({ v: value }));
    } catch {
    }
  }
  function gmDelete(scriptId, key) {
    const full = gmKey(scriptId, key);
    memoryStore.delete(full);
    try {
      localStorage.removeItem(full);
    } catch {
    }
  }
  function gmListKeys(scriptId) {
    const prefix = GM_PREFIX + scriptId + ":";
    const out = /* @__PURE__ */ new Set();
    for (const full of memoryStore.keys()) {
      if (full.startsWith(prefix)) out.add(full.slice(prefix.length));
    }
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const full = localStorage.key(i);
        if (full && full.startsWith(prefix)) out.add(full.slice(prefix.length));
      }
    } catch {
    }
    return [...out];
  }
  function gmClearScript(scriptId) {
    const keys = gmListKeys(scriptId);
    for (const k of keys) gmDelete(scriptId, k);
    return keys.length;
  }

  // src/config.ts
  var CONFIG_KEY = "config";
  var DEFAULT_CONFIG = {
    // 留空表示只用内嵌脚本。填了以后才会去请求远程 Manifest。
    manifestUrl: "",
    channel: "stable",
    autoUpdate: false,
    updateIntervalHours: 24,
    enabled: true,
    showFab: true,
    // 默认放左上角：右上角是站点自己的设置/搜索区，最容易被挡住。
    // 用户按住齿轮拖到别处后这里会变成 "x,y"。
    fabPosition: "",
    // 字幕脚本要访问第三方字幕站，多数站点不给 CORS 头。
    // 留空 = 直连；填了模板（含 {url}）后，直连失败会自动改走中继。
    corsProxy: "",
    verifySignature: false,
    // 视频站的广告蒙层基本靠"点一下就跳走"赚钱，默认全挡。
    blockExternalNav: true,
    removeAdOverlay: true,
    notifyBlocked: true,
    allowHosts: ""
  };
  function normalizeConfig(raw) {
    const v = raw && typeof raw === "object" ? raw : {};
    const str = (x, fallback) => typeof x === "string" ? x.trim() : fallback;
    const bool = (x, fallback) => typeof x === "boolean" ? x : fallback;
    const num = (x, fallback, min, max) => {
      const n = Number(x);
      return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
    };
    const pos = (x) => {
      if (typeof x !== "string") return "";
      const m = /^(-?\d{1,5})\s*,\s*(-?\d{1,5})$/.exec(x.trim());
      return m ? `${Number(m[1])},${Number(m[2])}` : "";
    };
    const channel = v.channel === "beta" ? "beta" : "stable";
    return {
      manifestUrl: str(v.manifestUrl, DEFAULT_CONFIG.manifestUrl),
      channel,
      autoUpdate: bool(v.autoUpdate, DEFAULT_CONFIG.autoUpdate),
      updateIntervalHours: num(v.updateIntervalHours, DEFAULT_CONFIG.updateIntervalHours, 1, 720),
      enabled: bool(v.enabled, DEFAULT_CONFIG.enabled),
      showFab: bool(v.showFab, DEFAULT_CONFIG.showFab),
      fabPosition: pos(v.fabPosition),
      corsProxy: str(v.corsProxy, DEFAULT_CONFIG.corsProxy),
      verifySignature: bool(v.verifySignature, DEFAULT_CONFIG.verifySignature),
      blockExternalNav: bool(v.blockExternalNav, DEFAULT_CONFIG.blockExternalNav),
      removeAdOverlay: bool(v.removeAdOverlay, DEFAULT_CONFIG.removeAdOverlay),
      notifyBlocked: bool(v.notifyBlocked, DEFAULT_CONFIG.notifyBlocked),
      allowHosts: str(v.allowHosts, DEFAULT_CONFIG.allowHosts).slice(0, 2e3)
    };
  }
  async function loadConfig() {
    const stored = await kvGet(CONFIG_KEY);
    return normalizeConfig(stored);
  }
  async function saveConfig(config) {
    const normalized = normalizeConfig(config);
    await kvSet(CONFIG_KEY, normalized);
    return normalized;
  }
  function isAcceptableManifestUrl(url) {
    if (!url) return true;
    try {
      const u = new URL(url);
      return u.protocol === "https:" || u.protocol === "http:";
    } catch {
      return false;
    }
  }

  // src/generated-builtins.ts
  var BUILTIN_SCRIPTS = [
    {
      id: "magnet-longpress-speed",
      fileName: "missav-longpress-speed.user.js",
      source: '// ==UserScript==\n// @name         MissAV 长按倍速快进（2×/3×/4×/5×）\n// @namespace    magnet-longpress-speed\n// @version      1.6.0\n// @description  全站通用：任意含 <video> 的网页可长按画面倍速 2×/3×/4×/5×（圆弧盘可放左/右、滑动切档、松手还原），右滑快进 / 左滑倒退 10 秒 ~ 5 分钟。没视频的页面不弹任何 UI。兼容手机 touch / iframe 播放器，带诊断面板。不接触视频流。\n// @author       magnet\n// @match        *://missav.ai/*\n// @match        *://*.missav.ai/*\n// @match        *://missav.ws/*\n// @match        *://*.missav.ws/*\n// @match        *://missav.com/*\n// @match        *://*.missav.com/*\n// @match        *://*/*\n// @allFrames\n// @grant        GM_setValue\n// @grant        GM_getValue\n// @grant        GM_registerMenuCommand\n// @run-at       document-idle\n// ==/UserScript==\n\n/*\n * 独立脚本，只做画面上的手势（长按倍速 / 右滑快进 / 左滑倒退）。可与「网页视频外挂字幕」\n * 脚本同时安装：两者用不同的 class 前缀（mvspeed- / mvsub-）、不同的 GM 存储键、\n * UI 一个在左下一个在右下，互不干扰。不需要跑 magnet 服务端，不发任何网络请求。\n *\n * 安装：Tampermonkey / Violentmonkey → 新建脚本 → 粘贴本文件 → 保存。\n *\n * 用法：\n *   按住视频画面约 0.22 秒 → 半透明圆弧倍速盘从一侧滑入（默认右侧，面板里可改左侧），\n *   当前档位大字高亮；手指不松就一直快进（没有固定时长上限），上下滑动只改档位、\n *   绝不中断加速；在盘里上下滑动到哪个刻度就实时切到哪一档（2× / 3× / 4× / 5×），\n *   在画面区仍是上滑升档 / 下滑降档（每 45px 一档）。松手立刻恢复按下前的速度。\n *   在画面上快速「右滑 / 左滑」（横向位移为主、超过 24px）→ 半透明玻璃快进卡片，\n *   右滑快进、左滑倒退；滑得越远跳得越多，跨度 10 秒 ~ 5 分钟，松手才真正跳转；\n *   滑动时实时显示「⏩ +01:30 / 02:15 → 03:45」或「⏪ −01:30 / 02:15 → 00:45」，\n *   滑回起点再松手则取消。跨度按指数曲线分布，短滑能精细控制，滑满约 75% 屏宽到 5 分钟。\n *   长按倍速与横滑快进互斥：先长按就只倍速调档；方向在触发那一刻锁定，中途滑回不会反向。\n *   可勾「按越久越快」自动逐档升到 5×。\n *   Alt+1 开关手势 · Alt+2/3/4/5 直接切档 · Alt+6 切换加速盘左/右；油猴菜单里也有开关。\n *\n * 1.6.0：全站通用。去掉 siteOk() 的 missav 域名硬闸门，改成「页面里真的出现 <video>\n * 才激活」的延迟启动——通配 @match 在任意网站都会注入，所以顶层无视频页面绝不建面板、\n * 不挂菜单、不挂手势监听、不起 MutationObserver，只留一个 2.5s 的低频探测；视频常是\n * 点播放后才异步插入的，探测到就补齐整套运行时。iframe 沿用 owner 认领避免重复注入。\n * missav 上的行为完全不变，@name 刻意不改（改了油猴会当成新脚本重复安装）。\n *\n * 1.5.1：修复全屏时倍速盘上的锁按钮漏显示——圆盘隐藏靠 translateX(105%)，百分比位移\n * 相对圆盘自身宽度计算，而圆盘宽高只在第一次长按时才赋值，从未长按过时它是 0×0、\n * 位移量为 0，绝对定位的锁按钮就从全屏元素的静态位置（往往在画面上方中间）漏了出来，\n * 长按一次后圆盘有了尺寸才跟着滑出屏幕。现在圆盘隐藏一律加 visibility:hidden 兜底，\n * 与几何无关。另外按需求整体移除「锁速」功能（🔓 按钮 / Alt+L / 面板勾选 / 守护定时器），\n * 松手一律恢复原速。\n *\n * 1.5.0：快进/倒退预览卡片改成与圆弧盘同系的半透明玻璃（浅色渐变 + backdrop blur +\n * 柔和内发光），不再是深色实心卡片；新增左滑倒退（−10 秒 ~ −5 分钟，可单独关闭）；\n * 圆弧倍速盘的左 / 右位置做成配置项（面板下拉、Alt+6、油猴菜单），左侧时圆弧、\n * 刻度线、高亮条、圆点、锁按钮、大字全部镜像。\n *\n * 1.4.0：横滑快进用「按下那一刻的 currentTime + 位移量」作为绝对目标时间，而不是\n * 在当前时间上累加——即使播放器自己也在拖进度条，最终也只跳一次、不会叠加两份。\n *\n * 1.2.0 UI：参考常见短视频播放器的长按快进面板——大圆弧玻璃刻度盘从侧边滑入，\n * 竖排档位各带一条横向刻度线，选中档位用大字「4X 快进 ▶▶」+ 贯穿高亮横条 +\n * 圆点滑块指示，外侧是锁按钮。所有样式内联，跨域 iframe 里也不会掉样式。\n *\n * 真机（手机）适配要点 —— 1.1.0 修复：\n *   1. 同时监听 pointer / touch / mouse 三套事件并归一化。手机上 <video> 经常被原生\n *      播放器或 WebView 接管，只监听 pointerdown 会完全收不到按下。\n *   2. 待判定阶段的手抖容差从 10px 放宽到 24px，避免手指按住时轻微移动就取消长按。\n *   3. 播放器盖在视频上的「整屏点击层」按面积判定为画面，不再因 class 里带\n *      control/btn/panel 就被误当成控件排除。\n *   4. 长按期间定时复查 playbackRate：部分 HLS 内核 / 播放器会把速度重置回 1×。\n *   5. @allFrames + 通配 @match 覆盖任意站点与第三方域的播放器 iframe；脚本只在\n *      含 <video> 的页面 / frame 里真正激活，普通网页连面板、菜单、手势监听都不挂。\n *   6. 面板状态栏实时显示诊断：是否找到 video、尺寸、收到过哪些按下事件、\n *      长按成功次数、最近一次被忽略的原因。真机没反应时打开左下角 ⏩ 面板看一眼\n *      就知道卡在哪一步，点「复制诊断」可把文本发出来。\n *\n * 为什么长按不会挡住播放器：热区层是 pointer-events:none，手势由 video 所在\n * document 的捕获监听按坐标判定，短按、进度条、全屏按钮等照常归播放器。底部\n * 控制栏区域、明确的按钮/滑块不触发手势；横向主导的右滑 / 左滑交给本脚本的\n * 快进 / 倒退预览，若播放器自带滑动 seek 可在面板里分别关掉。两次手势结束后\n * 都会吃掉紧跟着的那一次 click，避免误暂停。\n *\n * 边界：只找页面里的 <video>，长按期间临时调 <video>.playbackRate 并在松手时\n * 还原；横滑松手时只写一次 <video>.currentTime；不抓取、转发或修改任何视频流，\n * 不改播放器逻辑，不注入上游 HTML。\n * 退出路径做全了：pointercancel / touchcancel（只让这一套事件失效，不等于抬手）/\n * 失焦 / 切标签 / 切集换 video；60s 是巡检周期，手指还按着就自动续期。\n *\n * iOS 原生全屏播放下浏览器不允许 DOM 层盖在画面上，此时 HUD 不可见，但横滑快进/倒退\n * 仍然生效；若该原生播放器忽略 playbackRate，倍速无法生效（用网页全屏代替）。\n */\n\n(function () {\n  "use strict";\n\n  // ---------------------------------------------------------------------------\n  // 常量与纯函数（node 里 require 本文件可拿到 PURE 做离线自测）\n  // ---------------------------------------------------------------------------\n\n  const CONFIG_KEY = "mvspeed_config_v1";\n  const FRAME_DIAG_KEY = "mvspeed_frame_diag_v1";\n  const STEPS = [2, 3, 4, 5];\n  const DEFAULTS = {\n    enabled: true,\n    rate: 3,\n    delay: 220,       // 按下多久算长按；短于此一律当作播放器自己的点击\n    ramp: false,      // 可选：按得越久越快，自动逐档升到 5×\n    rampMs: 1800,\n    dragPx: 45,       // 上滑多少像素升一档\n    swipeSeek: true,  // 画面右滑快进\n    swipeBack: true,  // 画面左滑倒退（与右滑分开控制，播放器自带手势时可单独关）\n    dockSide: "right", // 圆弧倍速盘贴视频左缘还是右缘\n  };\n  const MAX_HOLD_MS = 60_000; // 巡检周期：只要还有手指按着就续期，不是长按上限\n  const HOLD_HARD_CAP_MS = 600_000; // 完全丢失抬起事件时的绝对兜底（10 分钟）\n  const CANCEL_GRACE_MS = 1000; // cancel 后等另一套事件接管的宽限期\n  const MOVE_TOLERANCE = 24;  // 待判定阶段允许的手抖（手机触摸必有轻微位移）\n  const SEEK_MIN = 10;          // 右滑刚触发时的最小快进秒数\n  const SEEK_MAX = 300;          // 5 分钟：滑满全程时的最大快进秒数\n  const SEEK_FULL_RATIO = 0.75;  // 滑过视频宽度的 75% 到达 5 分钟\n  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));\n\n  function clampRate(rate) {\n    // 缺值要回落默认 3×；不能让 Number(null)=0 把档位拖到 2×。\n    if (rate === null || rate === undefined || rate === "") return DEFAULTS.rate;\n    const n = Number(rate);\n    if (!Number.isFinite(n)) return DEFAULTS.rate;\n    return STEPS.reduce(\n      (best, step) => (Math.abs(step - n) < Math.abs(best - n) ? step : best),\n      STEPS[0],\n    );\n  }\n\n  function normalizeConfig(raw) {\n    const v = raw && typeof raw === "object" ? raw : {};\n    const num = (x, fallback) => {\n      const n = Number(x);\n      return Number.isFinite(n) && n > 0 ? n : fallback;\n    };\n    return {\n      enabled: v.enabled !== false,\n      rate: clampRate(v.rate),\n      delay: clamp(num(v.delay, DEFAULTS.delay), 80, 900),\n      ramp: v.ramp === true,\n      rampMs: clamp(num(v.rampMs, DEFAULTS.rampMs), 600, 8000),\n      dragPx: clamp(num(v.dragPx, DEFAULTS.dragPx), 20, 140),\n      swipeSeek: v.swipeSeek !== false,\n      swipeBack: v.swipeBack !== false,\n      dockSide: normalizeDockSide(v.dockSide),\n    };\n  }\n\n  /** 加速盘只认 "left" / "right"，其它值（含旧配置缺项）一律回落右侧。 */\n  function normalizeDockSide(side) {\n    return side === "left" ? "left" : "right";\n  }\n\n  /** 按住时上滑升档、下滑降档：每 dragPx 像素一档，始终钳在 2×..5×。 */\n  function rateForDrag(baseRate, startY, currentY, dragPx) {\n    const px = Number(dragPx) > 0 ? Number(dragPx) : DEFAULTS.dragPx;\n    const from = STEPS.indexOf(clampRate(baseRate));\n    const delta = (Number(startY) - Number(currentY)) / px;\n    const moved = Number.isFinite(delta) ? Math.round(delta) : 0;\n    return STEPS[clamp(from + moved, 0, STEPS.length - 1)];\n  }\n\n  /**\n   * 按下点是否落在「画面热区」。\n   * 手机上视频窗口可能很小，底部保留区按 12% / 至少 36px 计算即可；\n   * 太保守会把整个可点区域吃掉，导致长按看起来完全没反应。\n   */\n  function hotZoneHit(rect, x, y, guardBottom) {\n    if (!rect) return false;\n    const w = Number(rect.width) || 0;\n    const h = Number(rect.height) || 0;\n    if (w < 40 || h < 24) return false;\n    const left = Number(rect.left) || 0;\n    const top = Number(rect.top) || 0;\n    const guard = Math.max(36, h * 0.12, Number(guardBottom) || 0);\n    return x >= left && x <= left + w && y >= top && y <= top + h - guard;\n  }\n\n  /** 明确的控件不该触发长按。只匹配控件词，不用 player 这种泛词。 */\n  function isUIElement(info) {\n    if (!info) return false;\n    if (info.isContentEditable) return true;\n    const tag = String(info.tagName || "").toUpperCase();\n    if (/^(BUTTON|INPUT|SELECT|TEXTAREA|A|OPTION|LABEL|SUMMARY|PROGRESS)$/.test(tag)) return true;\n    if (/^(button|slider|menuitem|checkbox|tab|link)$/.test(String(info.role || "").toLowerCase())) return true;\n    const cls = String(info.className || "").toLowerCase();\n    return /(?:^|[\\s_-])(?:control|controls|progress|toolbar|btn|button|menu|slider|seek|setting|panel|popup|modal|vjs-|xg-|plyr|artplayer)/.test(cls);\n  }\n\n  /**\n   * 播放器常把一个覆盖整屏的 div 盖在 video 上处理点击，class 里往往带 control /\n   * panel 这类词。只要它覆盖了视频大部分面积，就应当作「画面」而不是「控件」，\n   * 否则真机上热区永远命中不了。\n   */\n  function isOverlayLayer(target, videoRect, info) {\n    // 整屏的 BUTTON / role=slider 依然是真控件，不能靠面积洗白。\n    if (info) {\n      const tag = String(info.tagName || "").toUpperCase();\n      if (/^(BUTTON|INPUT|SELECT|TEXTAREA|A|OPTION|LABEL|SUMMARY|PROGRESS)$/.test(tag)) return false;\n      if (/^(button|slider|menuitem|checkbox|tab|link)$/.test(String(info.role || "").toLowerCase())) return false;\n    }\n    if (!target || !target.getBoundingClientRect || !videoRect) return false;\n    let r = null;\n    try { r = target.getBoundingClientRect(); } catch (_) { return false; }\n    if (!r || !r.width || !r.height) return false;\n    const vw = Number(videoRect.width) || 1;\n    const vh = Number(videoRect.height) || 1;\n    if (r.width < vw * 0.6 || r.height < vh * 0.6) return false;\n    const cover = (r.width * r.height) / (vw * vh);\n    return cover >= 0.55;\n  }\n\n  /** 把 pointer / touch / mouse 事件统一成 {x,y,id,source,target,raw}。 */\n  function normalizePoint(e, source) {\n    if (!e) return null;\n    let p = null;\n    let id = null;\n    if (source === "touch") {\n      const t = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]);\n      if (!t) return null;\n      p = { x: t.clientX, y: t.clientY };\n      id = t.identifier;\n    } else if (source === "pointer") {\n      p = { x: e.clientX, y: e.clientY };\n      id = e.pointerId;\n    } else {\n      p = { x: e.clientX, y: e.clientY };\n      id = "mouse";\n    }\n    if (!Number.isFinite(Number(p.x)) || !Number.isFinite(Number(p.y))) return null;\n    return {\n      x: Number(p.x), y: Number(p.y),\n      id: id == null ? source : id,\n      source,\n      target: e.target,\n      raw: e,\n    };\n  }\n\n  // ---------------------------------------------------------------------------\n  // 圆弧倍速盘的几何：纯函数，node 里可直接断言；side = "right"(默认) / "left"\n  // ---------------------------------------------------------------------------\n\n  /** 贴着视频可视矩形一侧的一段，宽约 44%、最多 360px，太窄的窗口也不至于挤没。 */\n  function dockGeometry(rect, cap, side) {\n    const w = Number(rect && rect.width) || 0;\n    const h = Number(rect && rect.height) || 0;\n    if (w < 40 || h < 24) return null;\n    const maxW = Number(cap) > 0 ? Number(cap) : 360;\n    const width = clamp(Math.min(w * 0.44, maxW, w - 20), 110, maxW);\n    const s = normalizeDockSide(side);\n    return {\n      left: (Number(rect.left) || 0) + (s === "left" ? 0 : w - width),\n      top: Number(rect.top) || 0,\n      width,\n      height: h,\n      side: s,\n    };\n  }\n\n  /** 圆盘进出方向：右侧从右滑入 / 左侧从左滑入。 */\n  function dockSlide(side, visible) {\n    if (visible) return "translateX(0)";\n    return normalizeDockSide(side) === "left" ? "translateX(-105%)" : "translateX(105%)";\n  }\n\n  /** 大字层贴在圆弧凸起的那一侧；左侧时整体镜像到盘的右半边。 */\n  function dockHudLeft(geom, side) {\n    if (!geom) return 0;\n    return geom.left + geom.width * (normalizeDockSide(side) === "left" ? 0.44 : 0.07);\n  }\n\n  /** 刻度中心 Y：集中在圆弧盘中间 68% 高度，首尾档位落在两端。 */\n  function dockCenters(geom, count) {\n    const n = Number(count) || 0;\n    if (!geom || n < 2) return [];\n    const usable = geom.height * 0.68;\n    const start = geom.top + (geom.height - usable) / 2;\n    const gap = usable / (n - 1);\n    return Array.from({ length: n }, (_, i) => start + i * gap);\n  }\n\n  /** 手指在圆弧盘里上下滑动：取最近的刻度中心，实时决定倍速档。 */\n  function rateFromDockY(y, geom, steps) {\n    const list = Array.isArray(steps) && steps.length ? steps : STEPS;\n    const centers = dockCenters(geom, list.length);\n    if (!centers.length) return list[0];\n    const cy = Number(y);\n    if (!Number.isFinite(cy)) return list[0];\n    let best = list[0];\n    let bestD = Infinity;\n    for (let i = 0; i < centers.length; i++) {\n      const d = Math.abs(cy - centers[i]);\n      if (d < bestD) { bestD = d; best = list[i]; }\n    }\n    return best;\n  }\n\n  /** 圆点在选中横条上的横向位置（%），随档位走；左侧盘镜像。 */\n  function dockKnobLeft(index, count, side) {\n    const i = clamp(Number(index) || 0, 0, Math.max(0, (Number(count) || 4) - 1));\n    const total = Math.max(1, (Number(count) || 4) - 1);\n    const base = 18 + (i / total) * 63;\n    return normalizeDockSide(side) === "left" ? Math.round((100 - base) * 100) / 100 : base;\n  }\n\n  // ---------------------------------------------------------------------------\n  // 横滑快进 / 倒退：位移 → 秒数。用指数曲线而不是线性，短滑能精细到十几秒，\n  // 长滑才快速放大到 5 分钟，避免「稍微一滑就跳几分钟」。\n  // ---------------------------------------------------------------------------\n\n  /** 只有「横向主导 + 向右 + 超过容差」才算快进手势。 */\n  function isSwipeSeekGesture(dx, dy, tolerance) {\n    const x = Number(dx);\n    const y = Math.abs(Number(dy)) || 0;\n    const tol = Number(tolerance) > 0 ? Number(tolerance) : MOVE_TOLERANCE;\n    return Number.isFinite(x) && x > tol && x > y * 1.2;\n  }\n\n  /** 左滑倒退：同样是横向主导，但方向相反；不与右滑判定重叠。 */\n  function isSwipeBackGesture(dx, dy, tolerance) {\n    const x = Number(dx);\n    const y = Math.abs(Number(dy)) || 0;\n    const tol = Number(tolerance) > 0 ? Number(tolerance) : MOVE_TOLERANCE;\n    return Number.isFinite(x) && x < -tol && -x > y * 1.2;\n  }\n\n  /** 返回 0 表示「滑回起点，松手不跳」；否则返回 10..300 的整数秒。 */\n  function seekSeconds(dx, width, tolerance) {\n    const d = Number(dx);\n    const w = Number(width);\n    const tol = Number(tolerance) > 0 ? Number(tolerance) : MOVE_TOLERANCE;\n    if (!Number.isFinite(d) || !Number.isFinite(w) || w <= 0 || d <= tol) return 0;\n    const full = Math.max(60, w * SEEK_FULL_RATIO);\n    const t = clamp((d - tol) / full, 0, 1);\n    return Math.round(SEEK_MIN * Math.pow(SEEK_MAX / SEEK_MIN, t));\n  }\n\n  /** 带方向的位移 → 带方向的秒数：-300..-10 / 0 / 10..300。 */\n  function seekSignedSeconds(dx, width, tolerance) {\n    const d = Number(dx);\n    if (!Number.isFinite(d) || d === 0) return 0;\n    const sign = d < 0 ? -1 : 1;\n    return sign * seekSeconds(Math.abs(d), width, tolerance);\n  }\n\n  /** 秒 → mm:ss 或 h:mm:ss；不用 padStart，兼容老 WebView。 */\n  function formatClock(sec) {\n    const n = Math.max(0, Math.round(Number(sec) || 0));\n    const h = Math.floor(n / 3600);\n    const m = Math.floor((n % 3600) / 60);\n    const s = n % 60;\n    const pad = (x) => (x < 10 ? "0" : "") + x;\n    return (h > 0 ? h + ":" : "") + pad(m) + ":" + pad(s);\n  }\n\n  /** 目标时间 = 按下时刻 + 位移量（负数即倒退），并钳到时长内（直播流 duration 无效时不钳）。 */\n  function seekTargetTime(base, delta, duration) {\n    const b = Number(base) || 0;\n    const d = Number(delta) || 0;\n    const dur = Number(duration);\n    const target = Math.max(0, b + d);\n    return Number.isFinite(dur) && dur > 0\n      ? clamp(target, 0, Math.max(0, dur - 0.25))\n      : target;\n  }\n\n  const PURE = {\n    clampRate, normalizeConfig, normalizeDockSide, rateForDrag, hotZoneHit, isUIElement,\n    isOverlayLayer, normalizePoint, dockGeometry, dockSlide, dockHudLeft, dockCenters,\n    rateFromDockY, dockKnobLeft, STEPS, DEFAULTS, MOVE_TOLERANCE,\n    seekSeconds, seekSignedSeconds, formatClock, seekTargetTime,\n    isSwipeSeekGesture, isSwipeBackGesture,\n    SEEK_MIN, SEEK_MAX, SEEK_FULL_RATIO,\n  };\n\n  if (typeof window === "undefined") {\n    if (typeof module !== "undefined" && module.exports) module.exports = PURE;\n    return;\n  }\n\n  // ---------------------------------------------------------------------------\n  // 全站闸门：通配 @match 会注入任意网页，只有真的出现 <video> 才激活整套 UI。\n  // 不再按域名白名单判断，missav 只是众多站点里的普通一个。\n  // ---------------------------------------------------------------------------\n\n  function inFrame() {\n    try { return window.top !== window; } catch (_) { return true; }\n  }\n\n  const FRAME = inFrame();\n  const FRAME_TAG = "f" + Math.random().toString(36).slice(2, 9);\n  const OWNER_ATTR = "data-mvspeed-owner";\n  const SITE_HOST = (() => {\n    try { return String(location.hostname || ""); } catch (_) { return ""; }\n  })();\n\n  // ---------------------------------------------------------------------------\n  // 本机配置（GM 存储在同脚本的所有 frame 间共享）\n  // ---------------------------------------------------------------------------\n\n  function storeGet(key, fallback) {\n    try {\n      let raw = "";\n      if (typeof GM_getValue === "function") raw = GM_getValue(key, "");\n      else raw = localStorage.getItem(key) || "";\n      return raw ? JSON.parse(raw) : fallback;\n    } catch (_) {\n      return fallback;\n    }\n  }\n\n  function storeSet(key, value) {\n    try {\n      if (typeof GM_setValue === "function") GM_setValue(key, JSON.stringify(value));\n      else localStorage.setItem(key, JSON.stringify(value));\n    } catch (_) { /* 隐私模式 / 配额满：配置只是便利，不影响播放 */ }\n  }\n\n  const S = {\n    cfg: normalizeConfig(storeGet(CONFIG_KEY, {})),\n    video: null,\n    vdoc: null,\n    holding: false,\n    pending: false,\n    // 横滑快进 / 倒退手势：与长按互斥，按下后横向主导时接管。\n    // seekDir 在触发那一刻锁定（右滑 +1 / 左滑 -1），中途滑回起点只减少位移、不会反向。\n    seeking: false,\n    seekDelta: 0,\n    seekDir: 0,\n    seekBaseTime: 0,\n    primarySource: null,\n    // 每套事件是否还有手指按着。移动端一次按压会同时发 pointer + touch，\n    // 浏览器接管滚动时只发 pointercancel —— 那不代表手指抬起，绝不能立刻 endHold。\n    downSources: { pointer: false, touch: false, mouse: false },\n    primaryCancelled: false,\n    graceTimer: 0,\n    holdStartedAt: 0,\n    lastGestureAt: 0,\n    savedTouchStyles: [],\n    ignoreUntil: 0,\n    inputId: null,\n    restoreRate: 1,\n    baseRate: 3,\n    rate: 3,\n    startX: 0,\n    startY: 0,\n    userAdjusted: false,\n    suppressClick: false,\n    suppressTimer: 0,\n    timer: 0,\n    rampTimer: 0,\n    rateGuardTimer: 0,\n    placeTimer: 0,\n    maxTimer: 0,\n    scanTimer: 0,\n    seekConfirmTimer: 0,\n    boundDoc: null,\n    boundList: [],\n    hot: null,\n    hud: null,\n    hudDoc: null,\n    rateEl: null,\n    rateBig: null,\n    rateSmall: null,\n    hintEl: null,\n    stepEls: [],\n    // 右侧圆弧倍速盘\n    dock: null,\n    dockArc: null,\n    dockScale: null,\n    dockStepEls: [],\n    dockBand: null,\n    dockKnob: null,\n    // 右滑快进预览卡片\n    seekHud: null,\n    seekHudBig: null,\n    seekHudSub: null,\n    seekHudBar: null,\n    panel: null,\n    els: {},\n    diag: {\n      pointerdown: 0, touchstart: 0, mousedown: 0, holds: 0, cancels: 0,\n      seeks: 0, backSeeks: 0,\n      lastEvent: "", lastReject: "",\n    },\n  };\n\n  const DOWN_NAME = { pointer: "pointerdown", touch: "touchstart", mouse: "mousedown" };\n  const UP_NAME = { pointer: "pointerup", touch: "touchend", mouse: "mouseup" };\n\n  function bumpDiag(name) {\n    const d = S.diag;\n    d.lastEvent = name;\n    if (name === "pointerdown") d.pointerdown++;\n    else if (name === "touchstart") d.touchstart++;\n    else if (name === "mousedown") d.mousedown++;\n    else if (name === "hold") d.holds++;\n    else if (name === "swipeSeek") d.seeks++;\n    else if (name === "swipeBack") d.backSeeks++;\n    else if (/cancel$/.test(name)) d.cancels++;\n  }\n\n  // —— 手势来源管理：cancel 只让「这一套」事件失效，不等于抬手 ——\n  function clearDownSources() {\n    S.downSources = { pointer: false, touch: false, mouse: false };\n  }\n\n  function anyDownSource() {\n    return !!(S.downSources.pointer || S.downSources.touch || S.downSources.mouse);\n  }\n\n  function firstDownSource() {\n    for (const k of ["pointer", "touch", "mouse"]) if (S.downSources[k]) return k;\n    return null;\n  }\n\n  function noteGesture() {\n    S.lastGestureAt = Date.now();\n  }\n\n  function cancelGrace() {\n    window.clearTimeout(S.graceTimer);\n    S.graceTimer = 0;\n  }\n\n  /** 所有事件源都 cancel 了：给一段宽限，期间任何 move/down/up 都能把手势救回来。 */\n  function scheduleGraceEnd(reason, onExpire) {\n    cancelGrace();\n    S.diag.lastReject = reason;\n    const done = typeof onExpire === "function" ? onExpire : endHold;\n    S.graceTimer = window.setTimeout(() => {\n      if ((S.holding || S.pending || S.seeking) && !anyDownSource()) done();\n    }, CANCEL_GRACE_MS);\n  }\n\n  // —— 竖滑调档时禁止浏览器把这次触摸接管成滚动 / 系统长按菜单 ——\n  const TOUCH_STYLE_PROPS = ["touchAction", "userSelect", "webkitUserSelect", "webkitTouchCallout"];\n\n  function lockTouchBehavior(targets) {\n    restoreTouchBehavior();\n    const seen = [];\n    for (const node of targets) {\n      if (!node || !node.style || seen.indexOf(node) >= 0) continue;\n      seen.push(node);\n      const saved = {};\n      for (const p of TOUCH_STYLE_PROPS) saved[p] = node.style[p];\n      S.savedTouchStyles.push([node, saved]);\n      try {\n        node.style.touchAction = "none";\n        node.style.userSelect = "none";\n        node.style.webkitUserSelect = "none";\n        node.style.webkitTouchCallout = "none";\n      } catch (_) { /* 老内核可能不认某个属性 */ }\n    }\n  }\n\n  function restoreTouchBehavior() {\n    for (const [node, saved] of S.savedTouchStyles) {\n      if (!node || !node.style) continue;\n      for (const p of TOUCH_STYLE_PROPS) {\n        try { node.style[p] = saved[p] == null ? "" : saved[p]; } catch (_) { /* ignore */ }\n      }\n    }\n    S.savedTouchStyles = [];\n  }\n\n  function reject(reason) {\n    S.diag.lastReject = reason;\n    updateStatus();\n  }\n\n  // ---------------------------------------------------------------------------\n  // 找 video：当前 document + 同源 iframe + shadow DOM\n  // ---------------------------------------------------------------------------\n\n  function docClaimedByOther(vdoc) {\n    try {\n      const root = vdoc.documentElement;\n      const owner = root && root.getAttribute && root.getAttribute(OWNER_ATTR);\n      return !!(owner && owner !== FRAME_TAG);\n    } catch (_) { return false; }\n  }\n\n  function claimDoc(vdoc) {\n    try {\n      const root = vdoc.documentElement;\n      if (root && root.setAttribute) root.setAttribute(OWNER_ATTR, FRAME_TAG);\n    } catch (_) { /* ignore */ }\n  }\n\n  /** 有些播放器把 <video> 藏在自定义元素的 shadow root 里。 */\n  function shadowVideos(rootDoc, out, depth) {\n    if ((depth || 0) >= 2 || out.length) return;\n    let all = [];\n    try { all = rootDoc.querySelectorAll("*"); } catch (_) { return; }\n    for (const host of all) {\n      const sr = host.shadowRoot;\n      if (!sr) continue;\n      try {\n        for (const v of sr.querySelectorAll("video")) out.push(v);\n      } catch (_) { /* ignore */ }\n      shadowVideos(sr, out, (depth || 0) + 1);\n      if (out.length) return;\n    }\n  }\n\n  function findVideoDeep(rootDoc, depth) {\n    const own = [];\n    try {\n      for (const v of rootDoc.querySelectorAll("video")) {\n        let r = null;\n        try { r = v.getBoundingClientRect(); } catch (_) { /* ignore */ }\n        if (r && r.width > 40 && r.height > 24) own.push(v);\n      }\n    } catch (_) { /* ignore */ }\n    if (!own.length) {\n      const hidden = [];\n      shadowVideos(rootDoc, hidden, 0);\n      own.push(...hidden);\n    }\n    if (own.length) {\n      own.sort((a, b) => {\n        let ra = { width: 0, height: 0 }, rb = { width: 0, height: 0 };\n        try { ra = a.getBoundingClientRect(); rb = b.getBoundingClientRect(); } catch (_) { /* ignore */ }\n        return rb.width * rb.height - ra.width * ra.height;\n      });\n      return { video: own[0], doc: rootDoc };\n    }\n    // 兜底：页面只有唯一一个 video 时，即使暂时尺寸为 0（还没布局）也认下来。\n    let any = [];\n    try { any = Array.from(rootDoc.querySelectorAll("video")); } catch (_) { /* ignore */ }\n    if (any.length === 1) return { video: any[0], doc: rootDoc };\n\n    if ((depth || 0) >= 3) return null;\n    let frames = [];\n    try { frames = rootDoc.querySelectorAll("iframe"); } catch (_) { /* ignore */ }\n    for (const frame of frames) {\n      let doc = null;\n      try { doc = frame.contentDocument; } catch (_) { /* 跨域，跳过 */ }\n      if (!doc || docClaimedByOther(doc)) continue; // 该 iframe 自己已注入实例\n      const found = findVideoDeep(doc, (depth || 0) + 1);\n      if (found) return found;\n    }\n    return null;\n  }\n\n  function scanVideo() {\n    const found = findVideoDeep(document, 0);\n    if (!found) {\n      endHold(); // video 消失了也别把倍速留在旧元素上\n      S.video = null;\n      S.vdoc = null;\n      updateStatus();\n      return;\n    }\n    if (found.video === S.video && found.doc === S.vdoc) return;\n    endHold(); // 切集 / 换内核：先把上一个 video 的倍速还回去\n    S.video = found.video;\n    S.vdoc = found.doc;\n    bindGesture(found.doc); // 事件挂在 video 所在的 document（可能是 iframe）\n    ensureLayers();\n    updateStatus();\n  }\n\n  // ---------------------------------------------------------------------------\n  // 视频上层：热区边框 + 倍速 HUD（都不接收指针事件）\n  // ---------------------------------------------------------------------------\n\n  function layerHost(vdoc) {\n    let host = vdoc.fullscreenElement || vdoc.webkitFullscreenElement || vdoc.documentElement;\n    if (host && host.tagName === "VIDEO") host = host.parentElement || vdoc.documentElement;\n    return host || vdoc.documentElement;\n  }\n\n  function ensureLayers() {\n    const vdoc = S.vdoc || document;\n    if (S.hud && S.seekHud && S.hudDoc === vdoc) return;\n    for (const el of [S.hot, S.hud, S.dock, S.seekHud]) if (el) el.remove();\n    const host = layerHost(vdoc);\n    const FONT = \'"PingFang SC","Microsoft YaHei",system-ui,sans-serif\';\n\n    // 1) 极淡热区边框：只做视觉提示，绝不拦截播放器点击。\n    const hot = vdoc.createElement("div");\n    hot.className = "mvspeed-hotzone";\n    hot.style.cssText =\n      "position:fixed;pointer-events:none;z-index:2147482900;display:none;box-sizing:border-box;" +\n      "border:1px solid rgba(255,255,255,.10);border-radius:6px;" +\n      "box-shadow:inset 0 0 70px rgba(255,255,255,.04)";\n    host.appendChild(hot);\n\n    // 2) 右侧半透明大圆弧倍速盘。常驻 DOM、靠 translateX 进出，transition 才会播动画。\n    //    全部内联样式：播放器在同源 / 跨域 iframe 里也不会掉样式。\n    //    隐藏态必须叠一层 visibility:hidden：translateX(105%) 是相对自身宽度的位移，\n    //    圆盘还没被 placeLayers 赋过宽高时它是 0×0，位移量归零，里面绝对定位的子元素\n    //    （曾经是锁按钮）就会从宿主元素的静态位置漏出来——全屏时往往正落在画面上方。\n    //    visibility 走 0s 延迟 .3s 的过渡：滑出动画播完才真正隐形，滑入不受影响。\n    const dock = vdoc.createElement("div");\n    dock.className = "mvspeed-dock";\n    dock.style.cssText =\n      "position:fixed;pointer-events:none;z-index:2147483100;display:block;box-sizing:border-box;" +\n      "transition:transform .26s cubic-bezier(.22,.85,.25,1),visibility 0s linear .3s;" +\n      "visibility:hidden;will-change:transform;font-family:" + FONT;\n    dock.style.transform = dockSlide(S.cfg.dockSide, false); // 按配置侧停在屏幕外，长按时再滑入\n    const arc = vdoc.createElement("div");\n    arc.className = "mvspeed-arc";\n    arc.style.cssText =\n      "position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;" +\n      "border-radius:50% 0 0 50% / 50% 0 0 50%;" +\n      "background:linear-gradient(90deg," +\n      "rgba(238,243,250,0) 0%,rgba(235,241,249,.10) 16%," +\n      "rgba(226,235,246,.20) 46%,rgba(206,220,237,.28) 100%);" +\n      "backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);" +\n      "box-shadow:inset 0 0 70px rgba(255,255,255,.07)";\n    dock.appendChild(arc);\n\n    // 竖排刻度：每个档位一行 + 一条横向刻度线（对齐参考图）。\n    const scale = vdoc.createElement("div");\n    scale.className = "mvspeed-scale";\n    scale.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none";\n    const dockStepEls = STEPS.map((n) => {\n      const row = vdoc.createElement("div");\n      row.className = "mvspeed-step";\n      row.style.cssText =\n        "position:absolute;left:12%;right:9%;height:44px;display:flex;align-items:center;gap:14px;";\n      const label = vdoc.createElement("span");\n      label.textContent = n + "X";\n      label.style.cssText =\n        "min-width:66px;font-size:26px;font-weight:600;color:rgba(255,255,255,.46);" +\n        "text-shadow:0 1px 8px rgba(0,0,0,.45);transition:opacity .18s,font-size .18s";\n      row.appendChild(label);\n      const line = vdoc.createElement("i");\n      line.style.cssText =\n        "flex:1;height:1px;border-radius:1px;" +\n        "background:linear-gradient(90deg,rgba(255,255,255,.34),rgba(255,255,255,.04))";\n      row.appendChild(line);\n      scale.appendChild(row);\n      return row;\n    });\n    dock.appendChild(scale);\n\n    // 选中档位的贯穿高亮横条 + 圆点滑块。\n    const band = vdoc.createElement("div");\n    band.className = "mvspeed-band";\n    band.style.cssText =\n      "position:absolute;left:-14%;right:0;height:80px;pointer-events:none;" +\n      "background:linear-gradient(90deg,rgba(255,255,255,.05),rgba(255,255,255,.20) 38%,rgba(255,255,255,.13));" +\n      "border-top:1px solid rgba(255,255,255,.20);border-bottom:1px solid rgba(255,255,255,.12)";\n    const knob = vdoc.createElement("div");\n    knob.className = "mvspeed-knob";\n    knob.style.cssText =\n      "position:absolute;top:50%;width:26px;height:26px;border-radius:50%;" +\n      "transform:translate(-50%,-50%);background:rgba(255,255,255,.32);border:2px solid #86b6ff;" +\n      "box-shadow:0 0 14px rgba(90,150,255,.75);transition:left .18s";\n    band.appendChild(knob);\n    dock.appendChild(band);\n\n    host.appendChild(dock);\n\n    // 3) 当前档位大字，叠在高亮条上：「4X 快进 ▶▶」。\n    const hud = vdoc.createElement("div");\n    hud.className = "mvspeed-hud";\n    hud.style.cssText =\n      "position:fixed;pointer-events:none;z-index:2147483200;display:none;" +\n      "color:#fff;white-space:nowrap;text-shadow:0 2px 14px rgba(0,0,0,.6);font-family:" + FONT;\n    // children[0] 直接是当前倍速大字；「快进 ▶▶」作兄弟节点同行显示。\n    const rateEl = vdoc.createElement("span");\n    rateEl.style.cssText = "display:inline-block;font-size:40px;font-weight:800;letter-spacing:.01em";\n    const rateSmall = vdoc.createElement("span");\n    rateSmall.style.cssText =\n      "display:inline-block;font-size:17px;font-weight:600;opacity:.94;margin-left:10px";\n    hud.appendChild(rateEl);\n    hud.appendChild(rateSmall);\n    const steps = vdoc.createElement("div");\n    steps.style.cssText = "display:none";\n    const stepEls = STEPS.map((n) => {\n      const el = vdoc.createElement("span");\n      el.textContent = n + "×";\n      steps.appendChild(el);\n      return el;\n    });\n    hud.appendChild(steps);\n    const hintEl = vdoc.createElement("div");\n    hintEl.style.cssText =\n      "font-size:11px;color:rgba(255,255,255,.78);margin-top:4px;text-shadow:0 1px 6px rgba(0,0,0,.6)";\n    hud.appendChild(hintEl);\n    host.appendChild(hud);\n\n    // 4) 横滑快进 / 倒退预览：与圆弧盘同系的半透明玻璃卡片（不是深色实心块）。\n    //    浅色渐变 + backdrop blur + 内发光 + 细白边，视频画面能透过来，松手前只预览不 seek。\n    const seekHud = vdoc.createElement("div");\n    seekHud.className = "mvspeed-seek-hud";\n    seekHud.style.cssText =\n      "position:fixed;pointer-events:none;z-index:2147483300;display:none;box-sizing:border-box;" +\n      "transform:translate(-50%,-50%);min-width:220px;max-width:min(86vw,360px);padding:14px 20px 16px;" +\n      "border-radius:18px;text-align:center;color:#fff;font-family:" + FONT +\n      ";background:linear-gradient(135deg," +\n      "rgba(238,243,250,.05) 0%,rgba(235,241,249,.16) 45%,rgba(206,220,237,.27) 100%);" +\n      "backdrop-filter:blur(8px) saturate(1.25);-webkit-backdrop-filter:blur(8px) saturate(1.25);" +\n      "border:1px solid rgba(255,255,255,.24);" +\n      "box-shadow:inset 0 0 46px rgba(255,255,255,.09),0 8px 30px rgba(0,0,0,.28);" +\n      "text-shadow:0 1px 10px rgba(0,0,0,.55)";\n    seekHud.style.display = "none";\n    const seekBig = vdoc.createElement("div");\n    seekBig.style.cssText =\n      "font-size:28px;font-weight:800;letter-spacing:.02em;white-space:nowrap;" +\n      "text-shadow:0 2px 16px rgba(0,0,0,.7),0 0 22px rgba(120,170,255,.4)";\n    seekHud.appendChild(seekBig);\n    const seekSub = vdoc.createElement("div");\n    seekSub.style.cssText =\n      "font-size:12px;color:rgba(255,255,255,.88);margin-top:6px;white-space:nowrap;" +\n      "text-shadow:0 1px 8px rgba(0,0,0,.65)";\n    seekHud.appendChild(seekSub);\n    const seekTrack = vdoc.createElement("div");\n    seekTrack.style.cssText =\n      "margin-top:11px;height:4px;border-radius:3px;overflow:hidden;" +\n      "background:rgba(255,255,255,.20);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)";\n    const seekBar = vdoc.createElement("div");\n    seekBar.style.cssText =\n      "height:100%;width:0;border-radius:3px;" +\n      "background:linear-gradient(90deg,#5b8cff,#a9c9ff);" +\n      "box-shadow:0 0 12px rgba(91,140,255,.75);transition:width .08s";\n    seekTrack.appendChild(seekBar);\n    seekHud.appendChild(seekTrack);\n    host.appendChild(seekHud);\n\n    Object.assign(S, {\n      hot, hud, rateEl, rateBig: rateEl, rateSmall, hintEl, stepEls, hudDoc: vdoc,\n      dock, dockArc: arc, dockScale: scale, dockStepEls,\n      dockBand: band, dockKnob: knob,\n      seekHud, seekHudBig: seekBig, seekHudSub: seekSub, seekHudBar: seekBar,\n    });\n    applyDockSide();\n  }\n\n  /** 左侧盘时把圆弧 / 刻度线 / 高亮条 / 圆点 / 大字整体镜像。 */\n  function applyDockSide() {\n    if (!S.dock || !S.dockArc || !S.dockStepEls || !S.dockBand) return;\n    const left = S.cfg.dockSide === "left";\n    const arc = S.dockArc;\n    arc.style.borderRadius = left\n      ? "0 50% 50% 0 / 0 50% 50% 0"\n      : "50% 0 0 50% / 50% 0 0 50%";\n    arc.style.background = (left ? "linear-gradient(270deg," : "linear-gradient(90deg,") +\n      "rgba(238,243,250,0) 0%,rgba(235,241,249,.10) 16%," +\n      "rgba(226,235,246,.20) 46%,rgba(206,220,237,.28) 100%)";\n    for (const row of S.dockStepEls) {\n      row.style.flexDirection = left ? "row-reverse" : "row";\n      row.style.left = left ? "9%" : "12%";\n      row.style.right = left ? "12%" : "9%";\n      const line = row.children && row.children[1];\n      if (line) {\n        line.style.background = (left ? "linear-gradient(270deg," : "linear-gradient(90deg,") +\n          "rgba(255,255,255,.34),rgba(255,255,255,.04))";\n      }\n    }\n    const band = S.dockBand;\n    band.style.left = left ? "0" : "-14%";\n    band.style.right = left ? "-14%" : "0";\n    band.style.background = (left ? "linear-gradient(270deg," : "linear-gradient(90deg,") +\n      "rgba(255,255,255,.05),rgba(255,255,255,.20) 38%,rgba(255,255,255,.13))";\n    if (S.hud) S.hud.style.textAlign = left ? "right" : "left";\n  }\n\n  /** 换侧时暂时禁掉位移动画：否则收起的圆盘会横穿整个画面从右滑到左。 */\n  function switchDockSide() {\n    if (!S.dock) { applyDockSide(); placeLayers(); return; }\n    S.dock.style.transition = "none";\n    applyDockSide();\n    placeLayers(); // 立刻写入新侧的收起位移\n    try { void S.dock.offsetWidth; } catch (_) { /* 强制一次样式回流 */ }\n    window.setTimeout(() => { if (S.dock) S.dock.style.transition = ""; }, 0);\n  }\n\n  function placeLayers() {\n    if (!S.video || !S.hud || !S.dock) return;\n    const vdoc = S.vdoc || document;\n    const host = layerHost(vdoc);\n    for (const el of [S.hot, S.dock, S.hud, S.seekHud]) {\n      if (el && el.parentNode !== host) host.appendChild(el);\n    }\n    const r = S.video.getBoundingClientRect();\n    const sized = r.width > 2 && r.height > 2;\n    const side = S.cfg.dockSide;\n    const visible = S.holding && sized;\n    const seekVisible = S.seeking && sized;\n    for (const el of [S.hot, S.hud]) el.style.display = visible ? "block" : "none";\n    // 隐藏时除了滑出屏幕，还要 visibility:hidden 兜底（见 ensureLayers 里的注释）：\n    // 滑出位移相对自身宽度，0×0 状态下位移量为 0，纯 transform 挡不住子元素漏显示。\n    // 显示时去掉 visibility 延迟（立刻可见、再滑入）；隐藏时回到 cssText 里的\n    // 「0s 延迟 .3s」，让 .26s 的滑出动画播完才真正隐形。\n    if (visible) {\n      S.dock.style.transition = "transform .26s cubic-bezier(.22,.85,.25,1),visibility 0s";\n      S.dock.style.visibility = "visible";\n    } else {\n      S.dock.style.transition = "";\n      S.dock.style.visibility = "hidden";\n    }\n    S.dock.style.transform = dockSlide(side, visible);\n    if (S.seekHud) {\n      S.seekHud.style.display = seekVisible ? "block" : "none";\n      if (seekVisible) {\n        S.seekHud.style.left = (r.left + r.width / 2) + "px";\n        S.seekHud.style.top = (r.top + r.height * 0.62) + "px";\n      }\n    }\n    if (!visible) return;\n\n    S.hot.style.left = r.left + "px";\n    S.hot.style.top = r.top + "px";\n    S.hot.style.width = r.width + "px";\n    S.hot.style.height = r.height + "px";\n\n    const g = dockGeometry(r, 360, side);\n    if (!g) return;\n    S.dock.style.left = g.left + "px";\n    S.dock.style.top = g.top + "px";\n    S.dock.style.width = g.width + "px";\n    S.dock.style.height = g.height + "px";\n\n    const centers = dockCenters(g, STEPS.length);\n    S.dockStepEls.forEach((row, i) => {\n      row.style.top = (centers[i] - g.top - 22) + "px";\n    });\n    const idx = Math.max(0, STEPS.indexOf(S.rate));\n    const bandTop = centers[idx] - g.top - 40;\n    S.dockBand.style.top = bandTop + "px";\n    S.dockKnob.style.left = dockKnobLeft(idx, STEPS.length, side) + "%";\n    S.hud.style.left = dockHudLeft(g, side) + "px";\n    S.hud.style.top = (centers[idx] - 25) + "px";\n  }\n\n  function formatRate(rate) {\n    const n = Number(rate);\n    return Number.isFinite(n) ? String(Math.round(n * 100) / 100) : "1";\n  }\n\n  function updateHUD() {\n    if (!S.hud) return;\n    const idx = Math.max(0, STEPS.indexOf(S.rate));\n    S.rateBig.textContent = S.rate + "×";\n    S.rateSmall.textContent = "快进 ▶▶";\n    S.hintEl.textContent = "上下滑动切档 · 松手恢复 " + formatRate(S.restoreRate) + "×";\n    S.stepEls.forEach((el, i) => {\n      const on = STEPS[i] === S.rate;\n      el.style.background = on ? "#2f6bff" : "transparent";\n      el.style.color = on ? "#fff" : "#9aa4b2";\n      el.style.borderColor = on ? "#2f6bff" : "#394356";\n    });\n    // 选中档位的小刻度让位给大字，其余保持半透明刻度 + 横线。\n    S.dockStepEls.forEach((row, i) => {\n      const label = row.children && row.children[0];\n      const on = STEPS[i] === S.rate;\n      if (label) {\n        label.style.opacity = on ? "0" : "1";\n        label.style.fontSize = on ? "30px" : "26px";\n      }\n      row.style.opacity = on ? ".6" : "1";\n    });\n    placeLayers();\n  }\n\n  // ---------------------------------------------------------------------------\n  // 横滑快进 / 倒退生命周期：预览 → 松手一次性 seek（方向在触发时锁定）\n  // ---------------------------------------------------------------------------\n\n  function updateSeekHUD() {\n    if (!S.seekHud) return;\n    const delta = S.seekDelta;\n    const back = delta < 0;\n    const dur = Number(S.video && S.video.duration);\n    const hasDur = Number.isFinite(dur) && dur > 0;\n    const target = seekTargetTime(S.seekBaseTime, delta, dur);\n    S.seekHudBig.textContent = delta > 0 ? "⏩ +" + formatClock(delta)\n      : back ? "⏪ −" + formatClock(-delta) : "↩ 松手取消";\n    S.seekHudSub.textContent = delta !== 0\n      ? formatClock(S.seekBaseTime) + "  →  " + formatClock(target) +\n        (hasDur ? " / " + formatClock(dur) : "")\n      : "滑回起点或松手即可取消";\n    S.seekHudBar.style.width = (hasDur ? clamp((target / dur) * 100, 0, 100) : 0) + "%";\n    // 倒退用暖色区分，界面仍是与圆弧盘同系的半透明玻璃。\n    S.seekHudBar.style.background = back\n      ? "linear-gradient(90deg,#ffb45c,#ffd9a3)"\n      : "linear-gradient(90deg,#5b8cff,#a9c9ff)";\n    S.seekHudBar.style.boxShadow = back\n      ? "0 0 12px rgba(255,180,92,.75)"\n      : "0 0 12px rgba(91,140,255,.75)";\n    S.seekHudBig.style.textShadow = back\n      ? "0 2px 16px rgba(0,0,0,.7),0 0 22px rgba(255,180,92,.45)"\n      : "0 2px 16px rgba(0,0,0,.7),0 0 22px rgba(120,170,255,.4)";\n  }\n\n  function startSeek(info, dir) {\n    window.clearTimeout(S.timer);\n    S.timer = 0;\n    S.pending = false;\n    S.seeking = true;\n    S.seekDir = dir === -1 ? -1 : 1;\n    S.seekDelta = 0;\n    // base 在 onDown 就记好了：即使播放器自己也在拖动进度条，最终也是「按下时刻 + 位移量」，\n    // 不会把两份位移叠加到一起。\n    bumpDiag(S.seekDir < 0 ? "swipeBack" : "swipeSeek");\n    updateSeekHUD();\n    updateSeek(info);\n  }\n\n  function updateSeek(info) {\n    if (!S.seeking || !S.video || !S.seekDir) return;\n    let rect = null;\n    try { rect = S.video.getBoundingClientRect(); } catch (_) { /* ignore */ }\n    // 方向在触发时锁定：只接受与锁定方向一致的位移，滑回起点 / 越过起点都归零，\n    // 绝不会在中途翻成另一个方向的手势。\n    const raw = seekSignedSeconds(info.x - S.startX, rect ? rect.width : 0, MOVE_TOLERANCE);\n    const seconds = raw * S.seekDir > 0 ? raw : 0;\n    if (seconds === S.seekDelta) return; // 秒数没变就不重绘，touchmove 频率很高\n    S.seekDelta = seconds;\n    updateSeekHUD();\n    placeLayers();\n    updateStatus();\n  }\n\n  /** 松手才真正跳：只写一次 currentTime，避免边滑边 seek 把 HLS 拖崩。 */\n  function finishSeek() {\n    const delta = S.seekDelta;\n    const base = S.seekBaseTime;\n    const back = delta < 0;\n    const label = back ? "左滑倒退 −" : "右滑快进 +";\n    const name = back ? "左滑倒退" : "右滑快进";\n    let target = -1;\n    if (delta !== 0 && S.video) {\n      try {\n        target = seekTargetTime(base, delta, S.video.duration);\n        S.video.currentTime = target;\n        S.diag.lastReject = label + formatClock(Math.abs(delta)) + " → " + formatClock(target);\n      } catch (_) {\n        target = -1;\n        S.diag.lastReject = name + "失败：播放器内核拒绝写 currentTime";\n      }\n    } else {\n      S.diag.lastReject = (back ? "左滑倒退" : "右滑") + "已取消（滑回起点）";\n    }\n    endHold(); // 统一清理，并按 wasSeeking 吃掉随后合成的 click\n    // 有些播放器在自己的 pointerup / touchend handler 里还会再 seek 一次，\n    // 把刚跳的位置盖掉。短延时复查一次，只在我们写的目标被改动时才写回。\n    if (target >= 0) {\n      window.clearTimeout(S.seekConfirmTimer);\n      const v = S.video;\n      S.seekConfirmTimer = window.setTimeout(() => {\n        if (!v) return;\n        try {\n          if (Math.abs(Number(v.currentTime) - target) > 0.6) v.currentTime = target;\n        } catch (_) { /* ignore */ }\n      }, 140);\n    }\n  }\n\n  function cancelSeek() {\n    const back = S.seekDelta < 0;\n    S.seekDelta = 0;\n    S.diag.lastReject = (back ? "左滑倒退" : "右滑快进") + "已取消（手势被打断）";\n    endHold();\n  }\n\n  // ---------------------------------------------------------------------------\n  // 长按生命周期：进入 / 调档 / 还原\n  // ---------------------------------------------------------------------------\n\n  function clearTimers() {\n    window.clearTimeout(S.timer);\n    window.clearTimeout(S.maxTimer);\n    window.clearInterval(S.rampTimer);\n    window.clearInterval(S.rateGuardTimer);\n    window.clearInterval(S.placeTimer);\n    window.clearTimeout(S.seekConfirmTimer);\n    S.seekConfirmTimer = 0;\n    cancelGrace();\n    S.timer = S.maxTimer = S.rampTimer = S.rateGuardTimer = S.placeTimer = 0;\n  }\n\n  /** 手指不松就一直快进：只要还有一套事件认为按着，巡检到期就续期。 */\n  function armMaxTimer() {\n    window.clearTimeout(S.maxTimer);\n    S.maxTimer = window.setTimeout(() => {\n      if (!S.holding) return;\n      if (anyDownSource() && Date.now() - S.holdStartedAt < HOLD_HARD_CAP_MS) {\n        armMaxTimer();\n        return;\n      }\n      endHold();\n    }, MAX_HOLD_MS);\n  }\n\n  function applyRate(rate) {\n    S.rate = clampRate(rate);\n    if (S.video) {\n      try { S.video.playbackRate = S.rate; } catch (_) { /* 某些内核不允许 */ }\n    }\n    updateHUD();\n  }\n\n  function beginHold() {\n    if (!S.pending || !S.video) {\n      S.pending = false;\n      return;\n    }\n    S.timer = 0;\n    S.pending = false;\n    S.holding = true;\n    S.holdStartedAt = Date.now();\n    bumpDiag("hold");\n    ensureLayers();\n    placeLayers();\n    if (S.video.paused && typeof S.video.play === "function") {\n      // 暂停时长按也当作「快进跳过」；浏览器若拒绝自动播放就静默忽略。\n      try {\n        const p = S.video.play();\n        if (p && typeof p.catch === "function") p.catch(() => {});\n      } catch (_) { /* ignore */ }\n    }\n    applyRate(S.baseRate);\n    if (S.cfg.ramp) {\n      S.rampTimer = window.setInterval(() => {\n        if (!S.holding || S.userAdjusted) return;\n        if (S.rate < STEPS[STEPS.length - 1]) applyRate(S.rate + 1);\n      }, S.cfg.rampMs);\n    }\n    // 有些 HLS 内核 / 播放器会在内部把 playbackRate 重置回 1×，定时复查并写回。\n    S.rateGuardTimer = window.setInterval(() => {\n      if (!S.holding || !S.video) return;\n      try {\n        if (Math.abs(Number(S.video.playbackRate) - S.rate) > 0.01) S.video.playbackRate = S.rate;\n      } catch (_) { /* ignore */ }\n    }, 250);\n    S.placeTimer = window.setInterval(placeLayers, 250);\n    armMaxTimer();\n    updateStatus();\n  }\n\n  /** 手势结束后浏览器常合成一次 click，播放器会把它当成「点了一下」而暂停。 */\n  function suppressNextClick() {\n    S.ignoreUntil = Date.now() + 400;\n    S.suppressClick = true;\n    window.clearTimeout(S.suppressTimer);\n    S.suppressTimer = window.setTimeout(() => { S.suppressClick = false; }, 600);\n  }\n\n  function endHold() {\n    clearTimers();\n    const wasHolding = S.holding;\n    const wasSeeking = S.seeking;\n    S.pending = false;\n    S.holding = false;\n    S.seeking = false;\n    S.seekDelta = 0;\n    S.seekDir = 0;\n    S.inputId = null;\n    S.userAdjusted = false;\n    clearDownSources();\n    S.primaryCancelled = false;\n    restoreTouchBehavior();\n    if (wasHolding && S.video) {\n      try { S.video.playbackRate = S.restoreRate; } catch (_) { /* ignore */ }\n    }\n    if (wasHolding) {\n      // 只在真的结束了一次手势时设冷却：拦住同一次手势随后合成的 click/mousedown。\n      // 不能每次幂等调用（如 scanVideo 初次发现 video）都设，否则启动后第一次按下会被误拦。\n      suppressNextClick();\n    } else if (wasSeeking) {\n      suppressNextClick();\n    }\n    placeLayers();\n    updateStatus();\n  }\n\n  // ---------------------------------------------------------------------------\n  // 手势：三套事件归一化 + 捕获监听 + 坐标判定，绝不接管播放器自己的点击\n  // ---------------------------------------------------------------------------\n\n  function targetInfo(target) {\n    if (!target || !target.tagName) return null;\n    return {\n      tagName: target.tagName,\n      className: typeof target.className === "string" ? target.className : "",\n      role: (target.getAttribute && target.getAttribute("role")) || "",\n      isContentEditable: !!target.isContentEditable,\n    };\n  }\n\n  function isOurUI(target) {\n    return !!(target && target.closest && target.closest(\n      ".mvspeed-panel, .mvspeed-launch, .mvspeed-hud, .mvspeed-hotzone, .mvspeed-dock, .mvspeed-seek-hud",\n    ));\n  }\n\n  function onDown(e, source) {\n    if (!S.cfg.enabled || !S.video) return;\n    const info = normalizePoint(e, source);\n    if (!info) return;\n    noteGesture();\n    cancelGrace();\n    window.clearTimeout(S.seekConfirmTimer);\n    S.seekConfirmTimer = 0;\n    if (S.holding || S.pending) {\n      // 同一次按压里另一套事件也报了 down：登记为候选接管者。\n      // 之后 primary 被 pointercancel 时，就靠它继续维持长按与滑动调档。\n      S.downSources[source] = true;\n      return;\n    }\n    if (Date.now() < S.ignoreUntil && source !== S.primarySource) return;\n    bumpDiag(DOWN_NAME[source] || source + "down");\n    if (info.raw.pointerType === "mouse" && info.raw.button != null && info.raw.button !== 0) return;\n    if (isOurUI(info.target)) return reject("点在自己的面板上");\n    const rect = S.video.getBoundingClientRect();\n    const tInfo = targetInfo(info.target);\n    if (isUIElement(tInfo) && !isOverlayLayer(info.target, rect, tInfo)) {\n      return reject("按在播放器控件上");\n    }\n    if (!hotZoneHit(rect, info.x, info.y)) {\n      return reject("按下点不在画面热区（" + Math.round(info.x) + "," + Math.round(info.y) + "）");\n    }\n    // 真机关键修复：竖滑调档会被浏览器当成滚动 → pointercancel 打断长按。\n    // 手势期间临时禁掉按下的目标 / video / 根元素的 touch-action 与系统长按菜单，松手还原。\n    const vdoc = S.vdoc || document;\n    lockTouchBehavior([S.video, info.target, vdoc && vdoc.documentElement]);\n    S.restoreRate = Number(S.video.playbackRate) || 1;\n    S.baseRate = S.cfg.rate;\n    S.rate = S.baseRate;\n    S.startX = info.x;\n    S.startY = info.y;\n    // 横滑的基准时刻必须在按下时记：松手时用 base + 位移量，而不是当前时间 + 位移量。\n    S.seekBaseTime = Number(S.video.currentTime) || 0;\n    S.seeking = false;\n    S.seekDelta = 0;\n    S.seekDir = 0;\n    S.inputId = info.id;\n    clearDownSources();\n    S.downSources[source] = true;\n    S.primarySource = source;\n    S.primaryCancelled = false;\n    S.holdStartedAt = 0;\n    S.pending = true;\n    S.userAdjusted = false;\n    S.diag.lastReject = "";\n    S.timer = window.setTimeout(beginHold, S.cfg.delay);\n    updateStatus();\n  }\n\n  function onMove(e, source) {\n    if (!S.pending && !S.holding && !S.seeking) return;\n    // primary 被 cancel 后，允许仍按着的另一套事件接管这次手势。\n    if (S.primarySource && !S.downSources[S.primarySource]) {\n      const alt = firstDownSource();\n      if (alt) {\n        S.primarySource = alt;\n        S.primaryCancelled = false;\n        S.diag.lastReject = "cancel 后由 " + alt + " 接管（保持快进）";\n      }\n    }\n    if (!S.downSources[source] && S.primarySource !== source) return;\n    if (S.primarySource && S.downSources[S.primarySource] && source !== S.primarySource) return;\n    noteGesture();\n    cancelGrace();\n    // 待判定 + 快进中都阻止页面滚动 / 下拉刷新 / 系统长按菜单接管手势。\n    // 只对触摸类事件做，桌面鼠标的 pointermove 不碰，免得影响播放器自己的点击。\n    const touchLike = source === "touch" || (source === "pointer" && e.pointerType === "touch");\n    if (touchLike && typeof e.preventDefault === "function") {\n      try { e.preventDefault(); } catch (_) { /* ignore */ }\n    }\n    const info = normalizePoint(e, source);\n    if (!info) return;\n    if (S.seeking) {\n      updateSeek(info);\n      return;\n    }\n    if (S.pending) {\n      const dx = info.x - S.startX;\n      const dy = Math.abs(info.y - S.startY);\n      // 竖向滑动是长按倍速的调档手势，绝不取消；只有横向主导才让位给别的动作。\n      const horizontal = Math.abs(dx) > MOVE_TOLERANCE && Math.abs(dx) > dy * 1.2;\n      if (horizontal) {\n        window.clearTimeout(S.timer);\n        S.timer = 0;\n        S.pending = false;\n        if (dx > 0 && S.cfg.swipeSeek && isSwipeSeekGesture(dx, dy, MOVE_TOLERANCE)) {\n          startSeek(info, 1);\n        } else if (dx < 0 && S.cfg.swipeBack && isSwipeBackGesture(dx, dy, MOVE_TOLERANCE)) {\n          startSeek(info, -1);\n        } else {\n          // 两个方向各自可关：关掉后仍留给播放器自己的拖动 / 后退。\n          S.diag.lastReject = dx > 0 ? "右滑快进已关闭" : dx < 0 ? "左滑倒退已关闭" : "按下后横向拖动（判定为拖进度条）";\n          updateStatus();\n        }\n      }\n      return;\n    }\n    if (S.inputId != null && info.id != null && source !== "touch" && info.id !== S.inputId) return;\n    // 手指滑进圆弧盘就按「离哪个刻度最近」实时选档；在画面区仍是上滑升档。\n    const g = dockGeometry(S.video.getBoundingClientRect(), 360, S.cfg.dockSide);\n    const inDock = !!(g && info.x >= g.left && info.x <= g.left + g.width &&\n      info.y >= g.top && info.y <= g.top + g.height);\n    const next = inDock\n      ? rateFromDockY(info.y, g, STEPS)\n      : rateForDrag(S.baseRate, S.startY, info.y, S.cfg.dragPx);\n    if (next !== S.rate) {\n      S.userAdjusted = true; // 手动调过档就不再自动升档\n      applyRate(next);\n    }\n  }\n\n  function onUp(e, source) {\n    if (!S.pending && !S.holding && !S.seeking) return;\n    bumpDiag(UP_NAME[source] || source + "up");\n    noteGesture();\n    cancelGrace();\n    S.downSources[source] = false;\n    if (S.seeking) finishSeek();\n    else endHold();\n  }\n\n  function onCancel(e, source) {\n    if (!S.pending && !S.holding && !S.seeking) return;\n    bumpDiag(source + "cancel");\n    noteGesture();\n    S.downSources[source] = false;\n    if (S.seeking) {\n      // 和长按同一套兜底：还有别的事件源就继续预览，全没了给 1s 宽限，\n      // 宽限到期仍按当前位移量提交，避免浏览器接管手势时把这次快进/倒退吞掉。\n      if (!anyDownSource()) scheduleGraceEnd(source + "cancel（横滑预览等待收尾）", finishSeek);\n      else S.diag.lastReject = source + "cancel → 由 " + (firstDownSource() || "其它事件") + " 接管";\n      updateStatus();\n      return;\n    }\n    // 真机关键修复：浏览器把竖滑接管成滚动时会先发 pointercancel，但手指根本没抬。\n    // 旧版直接 endHold → 一移动加速就停。现在只让这一套事件失效：\n    // 有其它事件源还按着就交给它继续快进 + 调档；全没了才给 1s 宽限等抬起。\n    if (source === S.primarySource) {\n      const alt = firstDownSource();\n      if (alt) {\n        S.primarySource = alt;\n        S.primaryCancelled = false;\n        S.diag.lastReject = source + "cancel → 由 " + alt + " 接管（继续快进）";\n      } else {\n        S.primaryCancelled = true;\n        scheduleGraceEnd(source + "cancel（已忽略，保持快进等待抬起）");\n      }\n    } else if (!anyDownSource() && S.primaryCancelled) {\n      scheduleGraceEnd(source + "cancel（已忽略，保持快进等待抬起）");\n    } else {\n      S.diag.lastReject = source + "cancel（已忽略，不影响快进）";\n    }\n    updateStatus();\n  }\n\n  function onClickCapture(e) {\n    if (!S.suppressClick) return;\n    S.suppressClick = false;\n    window.clearTimeout(S.suppressTimer);\n    if (e && typeof e.preventDefault === "function") e.preventDefault();\n    if (e && typeof e.stopPropagation === "function") e.stopPropagation();\n  }\n\n  function onContextMenu(e) {\n    // 安卓/iOS 长按视频会弹系统菜单并打断手势，长按期间一律拦掉。\n    if ((S.holding || S.pending) && e && typeof e.preventDefault === "function") {\n      e.preventDefault();\n    }\n  }\n\n  function onKeyDown(e) {\n    if (!e.altKey) return;\n    const tag = String((e.target && e.target.tagName) || "").toLowerCase();\n    if (tag === "input" || tag === "textarea" || tag === "select") return;\n    const m = /^[1-6]$/.test(e.key) ? e.key : (/^Digit([1-6])$/.exec(e.code || "") || [])[1];\n    if (!m) return;\n    e.preventDefault();\n    const n = Number(m);\n    if (n === 1) toggleEnabled();\n    else if (n === 6) toggleDockSide();\n    else setRate(n);\n  }\n\n  const GESTURE_EVENTS = [\n    ["pointerdown", "pointer", "down"],\n    ["pointermove", "pointer", "move"],\n    ["pointerup", "pointer", "up"],\n    ["pointercancel", "pointer", "cancel"],\n    ["touchstart", "touch", "down"],\n    ["touchmove", "touch", "move"],\n    ["touchend", "touch", "up"],\n    ["touchcancel", "touch", "cancel"],\n    ["mousedown", "mouse", "down"],\n    ["mousemove", "mouse", "move"],\n    ["mouseup", "mouse", "up"],\n  ];\n\n  function gestureHandler(source, phase) {\n    return function (e) {\n      if (phase === "down") onDown(e, source);\n      else if (phase === "move") onMove(e, source);\n      else if (phase === "up") onUp(e, source);\n      else onCancel(e, source);\n    };\n  }\n\n  function unbindGesture() {\n    const d = S.boundDoc;\n    if (!d) return;\n    for (const [name, fn, opts] of S.boundList) {\n      try { d.removeEventListener(name, fn, opts); } catch (_) { /* ignore */ }\n    }\n    S.boundList = [];\n    S.boundDoc = null;\n  }\n\n  function bindGesture(vdoc) {\n    if (S.boundDoc === vdoc) return;\n    unbindGesture();\n    const add = (name, fn, opts) => {\n      try { vdoc.addEventListener(name, fn, opts); }\n      catch (_) { try { vdoc.addEventListener(name, fn, true); } catch (_) { /* ignore */ } }\n      S.boundList.push([name, fn, opts]);\n    };\n    for (const [name, source, phase] of GESTURE_EVENTS) {\n      const opts = source === "touch"\n        ? { capture: true, passive: false }\n        : { capture: true };\n      add(name, gestureHandler(source, phase), opts);\n    }\n    add("click", onClickCapture, { capture: true });\n    add("contextmenu", onContextMenu, { capture: true });\n    add("keydown", onKeyDown, { capture: true });\n    S.boundDoc = vdoc;\n  }\n\n  // ---------------------------------------------------------------------------\n  // 配置 / 状态 / 诊断\n  // ---------------------------------------------------------------------------\n\n  function saveConfig(patch) {\n    const oldSide = S.cfg.dockSide;\n    S.cfg = normalizeConfig({ ...S.cfg, ...patch });\n    storeSet(CONFIG_KEY, S.cfg);\n    if (S.cfg.dockSide !== oldSide) switchDockSide();\n    if (!S.cfg.enabled) endHold();\n    syncControls();\n    updateStatus();\n  }\n\n  function toggleEnabled() {\n    saveConfig({ enabled: !S.cfg.enabled });\n  }\n\n  function toggleSwipeSeek() {\n    saveConfig({ swipeSeek: !S.cfg.swipeSeek });\n  }\n\n  function toggleSwipeBack() {\n    saveConfig({ swipeBack: !S.cfg.swipeBack });\n  }\n\n  function toggleDockSide() {\n    saveConfig({ dockSide: S.cfg.dockSide === "left" ? "right" : "left" });\n  }\n\n  function setRate(rate) {\n    saveConfig({ rate: clampRate(rate) });\n  }\n\n  function diagText() {\n    const d = S.diag;\n    let r = null;\n    try { r = S.video && S.video.getBoundingClientRect(); } catch (_) { /* ignore */ }\n    const size = r && r.width > 0 ? Math.round(r.width) + "×" + Math.round(r.height) : "未找到 <video>";\n    const lines = [\n      "视频：" + size +\n        (S.video ? " · " + (FRAME ? "播放器 iframe 内" : "顶层页面") + " · 当前 " + formatRate(S.video.playbackRate) + "×" : " · 若在跨域 iframe，需油猴把脚本注入该 frame") +\n        (SITE_HOST ? " · 站点 " + SITE_HOST : ""),\n      "按下事件：pointer " + d.pointerdown + " / touch " + d.touchstart + " / mouse " + d.mousedown +\n        " · 长按成功 " + d.holds + " 次 · 右滑快进 " + d.seeks + " 次 · 左滑倒退 " + d.backSeeks +\n        " 次 · 已忽略 cancel " + d.cancels + " 次",\n      "状态：" + (S.holding ? "快进中 " + S.rate + "×" : S.seeking\n        ? (S.seekDir < 0 ? "左滑倒退预览 −" : "右滑快进预览 +") + formatClock(Math.abs(S.seekDelta))\n        : S.pending ? "待判定（" + S.cfg.delay + "ms）" : "空闲") +\n        " · 加速盘 " + (S.cfg.dockSide === "left" ? "左侧" : "右侧") +\n        (S.cfg.enabled ? "" : "（已关闭）") +\n        " · 最近事件 " + (d.lastEvent || "无"),\n    ];\n    if (d.lastReject) lines.push("最近忽略：" + d.lastReject);\n    return lines.join("\\n");\n  }\n\n  function updateStatus() {\n    const text = diagText();\n    if (S.els.status) {\n      let extra = "";\n      try {\n        const fd = storeGet(FRAME_DIAG_KEY, null);\n        if (fd && typeof fd === "object" && fd.text && Date.now() - Number(fd.time) < 15000) {\n          extra = "\\n子 frame：" + String(fd.text).split("\\n")[0];\n        }\n      } catch (_) { /* ignore */ }\n      S.els.status.textContent = text + extra;\n    } else if (FRAME) {\n      // iframe 实例不建面板，把诊断写给顶层面板显示。\n      try { storeSet(FRAME_DIAG_KEY, { tag: FRAME_TAG, time: Date.now(), text }); } catch (_) { /* ignore */ }\n    }\n  }\n\n  function syncControls() {\n    const e = S.els;\n    if (e.enabled) e.enabled.checked = !!S.cfg.enabled;\n    if (e.rate) e.rate.value = String(S.cfg.rate);\n    if (e.ramp) e.ramp.checked = !!S.cfg.ramp;\n    if (e.swipeSeek) e.swipeSeek.checked = !!S.cfg.swipeSeek;\n    if (e.swipeBack) e.swipeBack.checked = !!S.cfg.swipeBack;\n    if (e.dockSide) e.dockSide.value = S.cfg.dockSide;\n  }\n\n  // ---------------------------------------------------------------------------\n  // 面板 UI（左下角，避开字幕脚本右下角的「字」按钮）\n  // ---------------------------------------------------------------------------\n\n  const PANEL_CSS = `\n  .mvspeed-launch{position:fixed;left:18px;bottom:18px;z-index:2147483500;width:44px;height:44px;\n    border-radius:50%;border:1px solid #3b4453;background:#1c2230;color:#fff;font-size:18px;\n    cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.45)}\n  .mvspeed-launch:hover{background:#2b364a}\n  .mvspeed-panel{position:fixed;left:18px;bottom:70px;z-index:2147483500;width:min(340px,calc(100vw - 36px));\n    max-height:min(76vh,600px);overflow-y:auto;box-sizing:border-box;padding:12px;border-radius:12px;\n    background:#171c27;color:#e8edf5;border:1px solid #333c4d;box-shadow:0 12px 40px rgba(0,0,0,.6);\n    font:13px/1.5 "PingFang SC","Microsoft YaHei",system-ui,sans-serif}\n  .mvspeed-panel *{box-sizing:border-box}\n  .mvspeed-panel button,.mvspeed-panel select{font-family:inherit}\n  .mvspeed-head{display:flex;align-items:center;justify-content:center;margin-bottom:9px}\n  .mvspeed-title{font-weight:600}\n  .mvspeed-x{background:none;border:0;color:#9aa4b2;font-size:16px;cursor:pointer;padding:2px 6px;\n    margin-left:auto}\n  .mvspeed-status{font-size:11px;color:#aeb9c9;background:#111621;border-radius:6px;padding:7px 8px;\n    margin-bottom:9px;word-break:break-all;min-height:28px;white-space:pre-line;line-height:1.65}\n  .mvspeed-row{display:flex;align-items:center;gap:8px;margin-top:8px;flex-wrap:wrap}\n  .mvspeed-check{font-size:12px;color:#b9c2d0;display:flex;align-items:center;gap:4px}\n  .mvspeed-check input[type=checkbox]{accent-color:#2f6bff}\n  .mvspeed-select{background:#0f1420;border:1px solid #394356;border-radius:6px;color:#e8edf5;\n    padding:5px 8px;font-size:12px}\n  .mvspeed-btn{background:#24304a;border:1px solid #3b4c6b;border-radius:6px;color:#dce6f7;\n    padding:5px 9px;font-size:11px;cursor:pointer}\n  .mvspeed-hint{font-size:11px;color:#7d8899;line-height:1.6;margin:9px 0 0}\n  .mvspeed-sec{border-top:1px solid #2b3444;padding-top:9px;margin-top:9px}\n  `;\n\n  const PANEL_HTML = `\n  <div class="mvspeed-head"><span class="mvspeed-title">⏩ 倍速 · 滑动快进 / 倒退</span><button data-act="close" class="mvspeed-x">✕</button></div>\n  <div class="mvspeed-status" data-el="status"></div>\n  <div class="mvspeed-row">\n    <label class="mvspeed-check"><input type="checkbox" data-el="enabled" data-opt="enabled" /> 启用画面手势（总开关）</label>\n    <select class="mvspeed-select" data-el="rate" data-opt="rate">\n      <option value="2">2×</option><option value="3">3×</option>\n      <option value="4">4×</option><option value="5">5×</option>\n    </select>\n  </div>\n  <div class="mvspeed-row">\n    <label class="mvspeed-check"><input type="checkbox" data-el="ramp" data-opt="ramp" /> 按越久越快（自动升到 5×）</label>\n  </div>\n  <div class="mvspeed-row">\n    <label class="mvspeed-check"><input type="checkbox" data-el="swipeSeek" data-opt="swipeSeek" /> 右滑快进（+10 秒 ~ +5 分钟）</label>\n  </div>\n  <div class="mvspeed-row">\n    <label class="mvspeed-check"><input type="checkbox" data-el="swipeBack" data-opt="swipeBack" /> 左滑倒退（−10 秒 ~ −5 分钟）</label>\n  </div>\n  <div class="mvspeed-row">\n    <span class="mvspeed-check">加速盘位置</span>\n    <select class="mvspeed-select" data-el="dockSide" data-opt="dockSide">\n      <option value="right">右侧（默认）</option><option value="left">左侧</option>\n    </select>\n  </div>\n  <div class="mvspeed-row">\n    <button class="mvspeed-btn" data-act="diag">复制诊断</button>\n    <button class="mvspeed-btn" data-act="test">模拟一次长按</button>\n  </div>\n  <div class="mvspeed-sec">\n    <p class="mvspeed-hint">按住画面约 0.22 秒，半透明圆弧倍速盘从设定侧滑入；手指在盘里上下滑动到哪个刻度就实时切到 2×/3×/4×/5×，在画面区仍是上滑升档、下滑降档（每 45px 一档）。松手恢复按下前的速度。</p>\n    <p class="mvspeed-hint">快捷键：Alt+1 开关手势、Alt+2/3/4/5 直接切档、Alt+6 切换加速盘左 / 右。</p>\n    <p class="mvspeed-hint">在画面上快速右滑快进、左滑倒退：滑得越远跳得越多（10 秒起步，滑满约 75% 屏宽到 5 分钟），半透明玻璃卡片实时显示 ±秒数与目标时间，松手才跳一次；滑回起点可取消，方向在触发时锁定。</p>\n    <p class="mvspeed-hint">长按倍速与横滑互斥：先按住超过 0.22 秒就是倍速调档，之后横滑不会变成快进；先横滑则不会触发倍速。若播放器自带滑动 seek，可分别关掉「右滑快进」「左滑倒退」。</p>\n    <p class="mvspeed-hint">热区不拦截点击，播放器按钮 / 进度条 / 全屏照常可用；底部控制栏区域不参与手势。</p>\n    <p class="mvspeed-hint">真机没反应时看上方状态栏：显示「未找到 &lt;video&gt;」说明播放器在第三方 iframe；显示按下事件为 0 说明事件没进来。点「模拟一次长按」可绕过手势直接验证倍速是否生效。</p>\n    <p class="mvspeed-hint">设置只存在这台设备，不上传、不发任何网络请求；可与外挂字幕脚本同时安装。</p>\n  </div>\n  `;\n\n  function buildPanel() {\n    const style = document.createElement("style");\n    style.textContent = PANEL_CSS;\n    document.head.appendChild(style);\n\n    const launch = document.createElement("button");\n    launch.className = "mvspeed-launch";\n    launch.textContent = "⏩";\n    launch.title = "长按倍速设置（Alt+1 开关）";\n    document.documentElement.appendChild(launch);\n\n    const panel = document.createElement("div");\n    panel.className = "mvspeed-panel";\n    panel.style.display = "none";\n    panel.innerHTML = PANEL_HTML;\n    document.documentElement.appendChild(panel);\n    S.panel = panel;\n    for (const el of panel.querySelectorAll("[data-el]")) S.els[el.dataset.el] = el;\n\n    launch.addEventListener("click", () => togglePanel());\n    panel.addEventListener("click", (e) => {\n      const btn = e.target.closest && e.target.closest("[data-act]");\n      if (!btn) return;\n      const act = btn.dataset.act;\n      if (act === "close") togglePanel(false);\n      else if (act === "diag") copyDiag();\n      else if (act === "test") simulateHold();\n    });\n    panel.addEventListener("change", (e) => {\n      const el = e.target;\n      if (el.dataset && el.dataset.opt) {\n        const key = el.dataset.opt;\n        // 只有「默认倍速」下拉要走 clampRate，加速盘位置下拉是字符串 left/right。\n        const value = el.type === "checkbox" ? el.checked\n          : key === "rate" ? clampRate(el.value) : el.value;\n        saveConfig({ [key]: value });\n      }\n    });\n    syncControls();\n    updateStatus();\n  }\n\n  function copyDiag() {\n    const text = S.els.status ? S.els.status.textContent : diagText();\n    try {\n      if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {\n        navigator.clipboard.writeText(text).catch(() => {});\n      }\n    } catch (_) { /* 权限受限时至少文本可见可长按复制 */ }\n    if (S.els.status) S.els.status.textContent = text + "\\n（已尝试复制，也可长按上方文字手动复制）";\n  }\n\n  /** 面板里的「模拟一次长按」：跳过手势判定，直接验证 playbackRate 能否被改。 */\n  function simulateHold() {\n    if (!S.video) {\n      reject("没有 <video>，无法模拟");\n      return;\n    }\n    endHold();\n    S.restoreRate = Number(S.video.playbackRate) || 1;\n    S.baseRate = S.cfg.rate;\n    S.pending = true;\n    S.holding = false;\n    beginHold();\n    window.setTimeout(() => {\n      if (S.holding) endHold();\n    }, 1600);\n  }\n\n  function togglePanel(force) {\n    if (!S.panel) return;\n    S.panel.style.display = typeof force === "boolean"\n      ? (force ? "block" : "none")\n      : (S.panel.style.display === "none" ? "block" : "none");\n  }\n\n  // ---------------------------------------------------------------------------\n  // 启动\n  // ---------------------------------------------------------------------------\n\n  /** 只在真的找到 <video> 之后才跑的整套运行时：面板、手势、观察器、菜单。 */\n  function startRuntime() {\n    if (!FRAME) buildPanel();\n    scanVideo();\n    const mo = new MutationObserver(() => {\n      window.clearTimeout(S.scanTimer);\n      S.scanTimer = window.setTimeout(scanVideo, 120);\n    });\n    try { mo.observe(document.documentElement, { childList: true, subtree: true }); } catch (_) { /* ignore */ }\n    window.setInterval(scanVideo, 2500);\n    window.setInterval(() => { if (!FRAME) updateStatus(); }, 1200);\n    const reflow = () => placeLayers();\n    window.addEventListener("resize", reflow, { passive: true });\n    document.addEventListener("fullscreenchange", reflow);\n    document.addEventListener("webkitfullscreenchange", reflow);\n    // 兜底退出：窗口失焦 / 切标签页时抬起事件可能永远不来。\n    window.addEventListener("blur", endHold);\n    document.addEventListener("visibilitychange", () => {\n      if (document.hidden) endHold();\n    });\n\n    if (typeof GM_registerMenuCommand === "function") {\n      GM_registerMenuCommand("倍速：开 / 关画面手势", () => toggleEnabled());\n      GM_registerMenuCommand("快进：开 / 关右滑快进", () => toggleSwipeSeek());\n      GM_registerMenuCommand("倒退：开 / 关左滑倒退", () => toggleSwipeBack());\n      GM_registerMenuCommand("倍速：加速盘切换左 / 右", () => toggleDockSide());\n      if (!FRAME) GM_registerMenuCommand("倍速：显示 / 隐藏诊断面板", () => {\n        if (!S.panel) buildPanel();\n        togglePanel();\n      });\n    }\n    updateStatus();\n  }\n\n  /**\n   * 全站注入后的低频探测：普通网页没有 <video>，就只保留这一个 2.5s 定时器，\n   * 不建面板、不注册菜单、不挂监听、不改 DOM（看不见也摸不着）。\n   * 播放器常常是点播放后才异步插入 video，探测到就补齐整套运行时。\n   */\n  function hasVisibleVideo(rootDoc) {\n    let list = [];\n    try { list = rootDoc.querySelectorAll("video"); } catch (_) { return false; }\n    for (const v of list) {\n      let r = null;\n      try { r = v.getBoundingClientRect(); } catch (_) { continue; }\n      if (r && r.width > 40 && r.height > 24) return true;\n    }\n    return false;\n  }\n\n  let ACTIVATED = false;\n  function probeVideo() {\n    if (ACTIVATED) return;\n    // 探测只做一次浅层 querySelector，绝不递归 iframe / 扫 shadow DOM：\n    // 大页面每 2.5s 全量遍历 DOM 会有明显开销。iframe 里的 video 由各自实例负责，\n    // 真正激活后的 scanVideo() 才会做完整的 findVideoDeep。\n    if (!hasVisibleVideo(document)) {\n      window.setTimeout(probeVideo, 2500);\n      return;\n    }\n    ACTIVATED = true;\n    startRuntime();\n  }\n\n  function boot() {\n    if (FRAME) claimDoc(document); // 告诉顶层实例：这个 iframe 由我自己接管\n    probeVideo();\n  }\n\n  boot();\n})();\n'
    },
    {
      id: "magnet-subtitle-userscript",
      fileName: "missav-subtitle.user.js",
      source: `// ==UserScript==
// @name         网页视频外挂字幕（MissAV 适配）
// @namespace    magnet-subtitle-userscript
// @version      1.0.1
// @description  全站通用：给任意网页里的 <video> 叠一层可校时的字幕。在线搜字幕 / 本地导入，支持实时校时、双语样式、记住匹配结果（下次打开自动挂回）。没视频的页面不弹任何 UI。只读取页面标题文本，不接触视频流。
// @author       magnet
// @match        *://*/*
// @allFrames
// @grant        GM_xmlhttpRequest
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_registerMenuCommand
// @connect      api-shoulei-ssl.xunlei.com
// @connect      subtitlecat.com
// @connect      *
// @run-at       document-idle
// ==/UserScript==

/*
 * 安装：Tampermonkey / Violentmonkey → 新建脚本 → 粘贴本文件 → 保存。
 * 首次在线搜索时浏览器会问一次「允许跨域请求」，选允许（脚本只向字幕站发请求，
 * 且用 anonymous 模式，不带任何站点 cookie）。
 *
 * 用法：打开任意含 <video> 的页面 → 右下角「字」按钮 → 关键词自动取自页面标题
 *   （番号站点会直接填番号；其它站点可手动改成想搜的片名）→ 搜索 → 试播。
 *   Alt+Z        显示/隐藏面板        Alt+S   显示/隐藏字幕
 *   Alt+← / Alt+→ 校时 ∓0.5s          字幕文件可直接拖进页面
 *
 * 1.0.1 全站：@match 改成全站通配（所有 http/https 页面）并加 @allFrames，任意网站的播放器都能用。
 * 因为通配会注入所有网页 / iframe，加了「页面里真的出现可见 <video> 才激活」的闸门：
 * 没有视频的页面不建面板、不挂快捷键 / 观察器 / 定时器，只留一个 2.5s 的低频探测。
 * 同源 / 跨域 iframe 用 document 上的 owner 标记协调，同一个播放器只会被一个实例接管。
 * 搜索、解析、校时、样式、缓存等功能代码一行未改；@name 刻意不变，避免油猴重复安装。
 *
 * 边界：脚本只做三件事——读取页面标题里的番号/片名文本、找到页面里的 <video>、把字幕
 * 画在画面上。不抓取、转发或修改任何视频流，不改动播放器逻辑，不注入上游 HTML，
 * 字幕文本一律用 textContent 渲染。在线搜索只请求公开的迅雷字幕 / SubtitleCat 接口。
 *
 * 通配 @match 已覆盖所有站点与新镜像域，不用再手工补域名；@allFrames 让第三方域的
 * 播放器 iframe 也能自己跑起来。同源 iframe 由 owner 标记避免重复接管，无需配置。
 *
 * 脚本完全独立，不需要跑 magnet 服务端，也不读写项目里的任何数据。
 *
 * 本文件不依赖任何外部库；字幕解析、相关性排序与缓存淘汰逻辑与 magnet 项目
 * web/src/lib/onlineSubtitle.ts、web/src/lib/subtitleCache.ts 保持一致。
 */

(function () {
  "use strict";

  // ---------------------------------------------------------------------------
  // 常量
  // ---------------------------------------------------------------------------

  const CACHE_KEY = "mvsub_matches_v1";
  const STYLE_KEY = "mvsub_style_v1";
  const CACHE_MAX_ENTRIES = 30;
  const CACHE_MAX_CHARS = 1_200_000;
  const CACHE_MAX_SINGLE = 300_000;
  const MIN_MATCH = 0.33;
  const THUNDER_SEARCH = "https://api-shoulei-ssl.xunlei.com/oracle/subtitle?name=";
  const SUBCAT_SEARCH = "https://subtitlecat.com/index.php?search=";
  const SUBCAT_BASE = "https://subtitlecat.com/";
  const DOWNLOAD_IDS = ["download_zh-CN", "download_zh", "download_zh-TW"];

  const STYLE_DEFAULTS = {
    zhSize: 30,
    enSize: 23,
    bottom: 10,
    opacity: 0,
    outline: true,
    inverted: false,
  };

  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

  // ---------------------------------------------------------------------------
  // 纯函数层：不碰 DOM / GM，便于 node 里直接跑断言
  // ---------------------------------------------------------------------------

  function stripExt(name) {
    return String(name || "").replace(
      /\\.(mp4|mkv|avi|mov|webm|wmv|flv|ts|m2ts|rmvb?|srt|ass|ssa|vtt)$/i,
      "",
    );
  }

  function normalizeName(name) {
    return stripExt(name)
      .toLowerCase()
      .replace(/[[【(（][^\\]】)）]{0,60}[\\]】)）]/g, " ")
      .replace(
        /\\b(2160p|1080p|720p|480p|4k|uhd|bluray|blu-ray|bdrip|webrip|web-dl|hdtv|remux|x26[45]|h\\.?26[45]|hevc|aac|dts|hdr|10bit)\\b/gi,
        " ",
      )
      .replace(/[._-]+/g, " ")
      .replace(/\\s+/g, " ")
      .trim();
  }

  // 番号（ABC-123 / ABCD-12345 / FC2-PPV-1234567）是最靠谱的搜索词。
  function codeOf(name) {
    const s = String(name || "").toUpperCase();
    const fc2 = s.match(/\\bFC2[-_ ]?PPV[-_ ]?(\\d{5,8})\\b/);
    if (fc2) return "FC2-PPV-" + fc2[1];
    const m = s.match(/(?:^|[^A-Z0-9])([A-Z]{2,8})[-_ ]?(\\d{2,6})(?=$|[^A-Z0-9])/);
    return m ? m[1] + "-" + m[2] : "";
  }

  function episodeOf(name) {
    let m = String(name).match(/\\bS(\\d{1,2})[ ._-]*E(\\d{1,3})\\b/i);
    if (m) return [Number(m[1]), Number(m[2])];
    m = String(name).match(/第\\s*(\\d{1,3})\\s*[集话]/);
    return m ? [null, Number(m[1])] : null;
  }

  // 二元组 Dice + 词重合。番号一致给满分，番号不一致直接出局（防串集）。
  function similarity(a, b) {
    const x = normalizeName(a);
    const y = normalizeName(b);
    if (!x || !y) return 0;
    const cx = codeOf(a);
    const cy = codeOf(b);
    if (cx && cy) return cx === cy ? 0.99 : 0;
    if (cy && !cx) return 0;
    const ex = episodeOf(a);
    const ey = episodeOf(b);
    if (ex && ey && (ex[1] !== ey[1] || (ex[0] !== null && ey[0] !== null && ex[0] !== ey[0]))) return 0;
    if (x === y) return 1;
    const grams = (text) => {
      const v = text.replace(/\\s/g, "");
      const out = new Set();
      for (let i = 0; i < v.length - 1; i++) out.add(v.slice(i, i + 2));
      return out;
    };
    const g1 = grams(x);
    const g2 = grams(y);
    let common = 0;
    g1.forEach((g) => {
      if (g2.has(g)) common++;
    });
    const dice = g1.size + g2.size ? (2 * common) / (g1.size + g2.size) : 0;
    const tx = new Set(x.split(" "));
    const ty = new Set(y.split(" "));
    const tokens = (2 * [...tx].filter((t) => ty.has(t)).length) / (tx.size + ty.size);
    return clamp(
      Math.max(dice * 0.78 + tokens * 0.22, x.includes(y) || y.includes(x) ? 0.79 : 0) +
        (ex && ey ? 0.05 : 0),
      0,
      1,
    );
  }

  function rankHits(hits, keyword) {
    const seen = new Set();
    const ranked = hits
      .map((hit) => ({ ...hit, match: similarity(hit.title, keyword) }))
      .filter((hit) => hit.match >= MIN_MATCH)
      .sort((a, b) => b.match - a.match || b.score - a.score)
      .filter((hit) => {
        const key = hit.source + ":" + hit.title.toLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    // 相关性过滤全军覆没时（字幕站标题写法千奇百怪）保留原始结果，别什么都不给。
    return ranked.length ? ranked : hits;
  }

  function guessKeyword(pageTitle) {
    return codeOf(pageTitle) || normalizeName(pageTitle);
  }

  // 页面标题里往往夹着站点后缀与中文副标题，逐个来源试番号，最后退回整串标题。
  function extractKeyword(titles) {
    const list = (titles || []).filter(Boolean).map((t) => String(t).trim());
    for (const t of list) {
      const code = codeOf(t);
      if (code) return { keyword: code, code };
    }
    for (const t of list) {
      const cleaned = normalizeName(
        t.replace(/\\s*[-|–—]\\s*(missav|miss av|jav)[^|]*$/i, ""),
      );
      if (cleaned) return { keyword: cleaned, code: "" };
    }
    return { keyword: "", code: "" };
  }

  function buildCacheKey(code, host, path) {
    if (code) return "code:" + code;
    return "page:" + host + (path || "/").replace(/\\/+$/, "");
  }

  function decodeBytes(bytes) {
    const view = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    if (view.length > 3e7) throw new Error("字幕文件过大");
    const buf = view.buffer.slice(view.byteOffset, view.byteOffset + view.byteLength);
    if (view[0] === 0xff && view[1] === 0xfe) return new TextDecoder("utf-16le").decode(buf);
    if (view[0] === 0xfe && view[1] === 0xff) return new TextDecoder("utf-16be").decode(buf);
    try {
      return new TextDecoder("utf-8", { fatal: true }).decode(buf);
    } catch (_) {
      try {
        return new TextDecoder("gb18030").decode(buf);
      } catch (_) {
        return new TextDecoder("utf-8").decode(buf);
      }
    }
  }

  function parseClock(raw) {
    const m = String(raw ?? "")
      .trim()
      .match(/^(?:(\\d{1,3}):)?(\\d{1,2}):(\\d{1,2})[,.](\\d{1,3})$/);
    if (!m) return NaN;
    return (
      ((Number(m[1] ?? 0) * 60 + Number(m[2])) * 60 + Number(m[3])) * 1000 +
      Number(m[4].padEnd(3, "0"))
    );
  }

  function decodeEntities(text) {
    const code = (n, radix) => {
      const v = parseInt(n, radix);
      return Number.isFinite(v) && v > 0 && v <= 0x10ffff ? String.fromCodePoint(v) : "";
    };
    return text
      .replace(/&(?:nbsp|#160|#xA0);/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/&quot;/gi, '"')
      .replace(/&#x([0-9a-f]+);/gi, (_, n) => code(n, 16))
      .replace(/&#(\\d+);/g, (_, n) => code(n, 10));
  }

  function cleanTags(text) {
    return decodeEntities(
      text
        .replace(/<\\s*br\\s*\\/?\\s*>/gi, "\\n")
        .replace(/<[^>]*>/g, "")
        .replace(/\\{\\\\[^}]*\\}/g, "")
        .replace(/\\\\N|\\\\n/g, "\\n"),
    )
      .replace(/\\u00a0/g, " ")
      .trim();
  }

  function parseSRT(text) {
    return text
      .replace(/^\\uFEFF/, "")
      .replace(/\\r/g, "")
      .split(/\\n\\s*\\n/)
      .flatMap((block) => {
        const lines = block.trim().split("\\n");
        const i = lines.findIndex((line) => /-->/.test(line));
        if (i < 0) return [];
        const m = lines[i].match(
          /((?:\\d{1,3}:)?\\d{1,2}:\\d{1,2}[,.]\\d{1,3})\\s*-->\\s*((?:\\d{1,3}:)?\\d{1,2}:\\d{1,2}[,.]\\d{1,3})/,
        );
        if (!m) return [];
        const start = parseClock(m[1]);
        const end = parseClock(m[2]);
        if (!(end > start)) return [];
        const body = cleanTags(lines.slice(i + 1).join("\\n"));
        return body ? [{ start, end, text: body }] : [];
      });
  }

  function parseASS(text) {
    const lines = text.replace(/\\r/g, "").split("\\n");
    let inEvents = false;
    let format = null;
    const cues = [];
    for (const line of lines) {
      if (/^\\s*\\[Events\\]/i.test(line)) {
        inEvents = true;
        continue;
      }
      if (/^\\s*\\[.+\\]/.test(line)) {
        inEvents = false;
        continue;
      }
      if (!inEvents) continue;
      if (/^\\s*Format\\s*:/i.test(line)) {
        format = line
          .replace(/^\\s*Format\\s*:/i, "")
          .split(",")
          .map((x) => x.trim().toLowerCase());
      }
      if (!/^\\s*Dialogue\\s*:/i.test(line)) continue;
      const body = line.replace(/^\\s*Dialogue\\s*:/i, "");
      const cols = format || [
        "layer", "start", "end", "style", "name",
        "marginl", "marginr", "marginv", "effect", "text",
      ];
      const parts = body.split(",");
      if (parts.length < cols.length) continue;
      const fixed = parts.slice(0, cols.length - 1).concat([parts.slice(cols.length - 1).join(",")]);
      const start = parseClock(fixed[cols.indexOf("start")]);
      const end = parseClock(fixed[cols.indexOf("end")]);
      const body2 = cleanTags(fixed[cols.indexOf("text")] ?? "");
      if (!(end > start) || !body2) continue;
      cues.push({ start, end, text: body2 });
    }
    return cues;
  }

  // SAMI：一条的结束时间 = 同语言下一条 SYNC 的起点，多语言只取内容最全的那一路。
  function parseSMI(text) {
    const body = text
      .replace(/^\\uFEFF/, "")
      .replace(/<HEAD\\b[\\s\\S]*?<\\/HEAD\\s*>/i, "")
      .replace(/<!--[\\s\\S]*?-->/g, "")
      .replace(/\\r/g, "");
    const syncs = [...body.matchAll(/<\\s*SYNC\\b([^>]*)>/gi)];
    const byLang = new Map();
    for (let i = 0; i < syncs.length; i++) {
      const sync = syncs[i];
      const stamp = sync[1].match(/\\bStart\\s*=\\s*["']?(\\d+)/i);
      if (!stamp) continue;
      const start = Number(stamp[1]);
      const from = (sync.index ?? 0) + sync[0].length;
      const to = i + 1 < syncs.length ? (syncs[i + 1].index ?? body.length) : body.length;
      const segment = body.slice(from, to);
      const ps = [...segment.matchAll(/<\\s*P\\b([^>]*)>/gi)];
      const chunks = ps.length
        ? ps.map((p, j) => ({
            lang: (p[1].match(/\\bClass\\s*[=:]?\\s*["']?([\\w-]+)/i)?.[1] ?? "").toLowerCase(),
            text: cleanTags(
              segment.slice(
                (p.index ?? 0) + p[0].length,
                j + 1 < ps.length ? (ps[j + 1].index ?? segment.length) : segment.length,
              ),
            ),
          }))
        : [{ lang: "", text: cleanTags(segment) }];
      const appeared = new Set(chunks.map((c) => c.lang));
      for (const lang of byLang.keys()) {
        if (!appeared.has(lang)) byLang.get(lang).push({ start, text: "" });
      }
      for (const chunk of chunks) {
        const list = byLang.get(chunk.lang) ?? [];
        list.push({ start, text: chunk.text });
        byLang.set(chunk.lang, list);
      }
    }
    let best = [];
    for (const entries of byLang.values()) {
      const cues = [];
      for (let i = 0; i < entries.length; i++) {
        const entry = entries[i];
        if (!entry.text) continue;
        const end = i + 1 < entries.length ? entries[i + 1].start : entry.start + 4000;
        if (end > entry.start) cues.push({ start: entry.start, end, text: entry.text });
      }
      if (cues.length > best.length) best = cues;
    }
    return best.sort((a, b) => a.start - b.start);
  }

  function detectSubtitleKind(text, format = "") {
    const head = text.replace(/^\\uFEFF/, "").slice(0, 8192);
    if (/<SAMI\\b/i.test(head) || /<\\s*SYNC\\b[^>]*\\bStart\\s*=/i.test(head)) return "smi";
    if (/^\\s*WEBVTT\\b/im.test(head)) return "vtt";
    if (/^\\s*\\[Script Info\\]/im.test(head) || /^\\s*\\[Events\\]/im.test(head) || /^\\s*Dialogue\\s*:/im.test(head)) return "ass";
    const ext = String(format).toLowerCase().replace(/^\\./, "");
    if (ext === "ass" || ext === "ssa") return "ass";
    if (ext === "smi" || ext === "sami") return "smi";
    if (ext === "vtt") return "vtt";
    return "srt";
  }

  function describeContent(text) {
    const head = text.replace(/^\\uFEFF/, "").slice(0, 512);
    if (!head.trim()) return "上游返回了空内容";
    if (/^\\s*(?:<!doctype html|<html\\b)/i.test(head)) return "上游返回的是网页而不是字幕";
    if (head.startsWith("Rar!") || head.startsWith("PK\\u0003\\u0004") || head.charCodeAt(0) === 0x1f) {
      return "上游给的是压缩包，本脚本不拆包，请换一条候选或改用本地导入";
    }
    return "未识别的字幕格式或内容为空";
  }

  function parseSubtitle(text, format) {
    const preferred = detectSubtitleKind(text, format);
    const parsers = { srt: parseSRT, vtt: parseSRT, ass: parseASS, smi: parseSMI };
    const order = [preferred, ...["ass", "smi", "srt"].filter((k) => k !== preferred)];
    let kind = preferred;
    let cues = [];
    for (const candidate of order) {
      cues = parsers[candidate](text);
      if (cues.length) {
        kind = candidate;
        break;
      }
    }
    return { kind, cues: cues.sort((a, b) => a.start - b.start), raw: text };
  }

  // 一行中文一行其它语言是常见排版，按行拆成两块分别给字号。
  function formatLines(text) {
    const zh = [];
    const en = [];
    for (const line of text.split("\\n").map((x) => x.trim()).filter(Boolean)) {
      if (/[\\u3400-\\u9fff]/.test(line)) zh.push(line);
      else en.push(line);
    }
    return [zh.join("\\n"), en.join("\\n")];
  }

  // 允许重叠 cue，最多取 3 条，异常字幕不该把画面盖满。
  function cueAt(cues, ms) {
    let lo = 0;
    let hi = cues.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (cues[mid].start <= ms) lo = mid + 1;
      else hi = mid;
    }
    const hits = [];
    for (let i = lo - 1; i >= 0 && i >= lo - 16; i--) {
      if (cues[i].end >= ms) hits.unshift(cues[i].text);
      if (hits.length >= 3) break;
    }
    return hits.join("\\n");
  }

  function srtStamp(ms) {
    const n = Math.max(0, Math.round(ms));
    const h = Math.floor(n / 3600000);
    const m = Math.floor(n / 60000) % 60;
    const s = Math.floor(n / 1000) % 60;
    return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0") + ":" +
      String(s).padStart(2, "0") + "," + String(n % 1000).padStart(3, "0");
  }

  function assStamp(ms) {
    const n = Math.max(0, Math.round(ms / 10));
    const h = Math.floor(n / 360000);
    const m = Math.floor(n / 6000) % 60;
    const s = Math.floor(n / 100) % 60;
    return h + ":" + String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0") + "." +
      String(n % 100).padStart(2, "0");
  }

  function shiftedSRT(cues, offsetSeconds) {
    return (
      cues
        .map((cue, i) => {
          const start = cue.start + offsetSeconds * 1000;
          const end = cue.end + offsetSeconds * 1000;
          if (end <= 0) return null;
          return (i + 1) + "\\n" + srtStamp(Math.max(0, start)) + " --> " +
            srtStamp(Math.max(0, end)) + "\\n" + cue.text;
        })
        .filter(Boolean)
        .join("\\n\\n") + "\\n"
    );
  }

  function shiftedASS(raw, offsetSeconds) {
    let inEvents = false;
    let cols = null;
    const delta = offsetSeconds * 1000;
    return raw
      .split(/(\\r?\\n)/)
      .map((segment) => {
        if (/^\\r?\\n$/.test(segment)) return segment;
        if (/^\\s*\\[Events\\]\\s*$/i.test(segment)) {
          inEvents = true;
          cols = null;
          return segment;
        }
        if (/^\\s*\\[[^\\]]+\\]\\s*$/i.test(segment)) {
          inEvents = false;
          return segment;
        }
        if (!inEvents) return segment;
        const fmt = segment.match(/^\\s*Format\\s*:(.*)$/i);
        if (fmt) {
          cols = fmt[1].split(",").map((x) => x.trim().toLowerCase());
          return segment;
        }
        const dlg = segment.match(/^(\\s*Dialogue\\s*:)(.*)$/i);
        if (!dlg) return segment;
        const columns = cols || [
          "layer", "start", "end", "style", "name",
          "marginl", "marginr", "marginv", "effect", "text",
        ];
        const startIdx = columns.indexOf("start");
        const endIdx = columns.indexOf("end");
        if (startIdx < 0 || endIdx < 0) return segment;
        const parts = dlg[2].split(",");
        if (parts.length < columns.length) return segment;
        const start = parseClock(parts[startIdx]);
        const end = parseClock(parts[endIdx]);
        if (!Number.isFinite(start) || !Number.isFinite(end)) return segment;
        parts[startIdx] = assStamp(start + delta);
        parts[endIdx] = assStamp(Math.max(0, end + delta));
        return dlg[1] + parts.join(",");
      })
      .join("");
  }

  function exportText(parsed, offset, adjusted) {
    if (!adjusted) return parsed.raw;
    return parsed.kind === "ass"
      ? shiftedASS(parsed.raw, offset)
      : shiftedSRT(parsed.cues, offset);
  }

  function exportName(title, kind, adjusted) {
    const base = stripExt(title).replace(/\\.(srt|ass|ssa|smi|vtt)$/i, "");
    const ext = adjusted ? (kind === "ass" ? "ass" : "srt") : kind;
    return (base || "subtitle") + (adjusted ? ".adjusted." : ".") + ext;
  }

  // 外站地址逐条校验：只走 HTTPS，挡掉私网 / 本机，避免脚本变成任意请求出口。
  function safeSubtitleURL(raw, base) {
    try {
      const u = new URL(raw, base || SUBCAT_BASE);
      if (u.protocol === "http:") u.protocol = "https:";
      if (u.protocol !== "https:") return "";
      const h = u.hostname.toLowerCase();
      if (
        h === "localhost" || h === "::1" || h === "127.0.0.1" ||
        /^10\\./.test(h) || /^192\\.168\\./.test(h) ||
        /^172\\.(1[6-9]|2\\d|3[01])\\./.test(h) ||
        h.endsWith(".local") || h.endsWith(".internal") || h.endsWith(".localhost")
      ) return "";
      return u.toString();
    } catch (_) {
      return "";
    }
  }

  // 按最新使用时间保留，同时受条数与总字符两个上限约束。
  function pruneStore(store, maxEntries, maxChars, maxSingle) {
    const entries = Object.entries(store).sort((a, b) => (b[1].savedAt || 0) - (a[1].savedAt || 0));
    const out = {};
    let used = 0;
    let count = 0;
    for (const [k, value] of entries) {
      if (count >= maxEntries) break;
      const size = JSON.stringify(value).length;
      if (size > maxSingle || used + size > maxChars) continue;
      out[k] = value;
      used += size;
      count++;
    }
    return out;
  }

  const PURE = {
    stripExt, normalizeName, codeOf, episodeOf, similarity, rankHits,
    guessKeyword, extractKeyword, buildCacheKey, decodeBytes, parseClock,
    cleanTags, parseSRT, parseASS, parseSMI, detectSubtitleKind,
    parseSubtitle, describeContent, formatLines, cueAt, shiftedSRT,
    shiftedASS, exportText, exportName, safeSubtitleURL, pruneStore,
  };

  // node 里 require 本文件时只导出纯函数，不启动 UI（供离线自测）。
  if (typeof window === "undefined") {
    if (typeof module !== "undefined" && module.exports) module.exports = PURE;
    return;
  }

  // 全站 + @allFrames：每个 document 一个实例，用 document 上的 owner 标记协调，
  // 同一个 <video> 只被一个实例接管。原来基于 window.top.__MVSUB_BOOTED__ 的去重在
  // 「iframe 脚本先于顶层脚本执行」时会两边各起一份，这里换成和倍速脚本对称的机制。
  function inFrame() {
    try { return window.top !== window; } catch (_) { return true; }
  }
  const FRAME = inFrame();
  const FRAME_TAG = "f" + Math.random().toString(36).slice(2, 9);
  const OWNER_ATTR = "data-mvsub-owner";

  function docClaimedByOther(vdoc) {
    try {
      const root = vdoc.documentElement;
      const owner = root && root.getAttribute && root.getAttribute(OWNER_ATTR);
      return !!(owner && owner !== FRAME_TAG);
    } catch (_) { return false; }
  }

  function claimDoc(vdoc) {
    try {
      const root = vdoc.documentElement;
      if (root && root.setAttribute) root.setAttribute(OWNER_ATTR, FRAME_TAG);
    } catch (_) { /* ignore */ }
  }

  // ---------------------------------------------------------------------------
  // 存储（GM_setValue 优先，退回 localStorage）
  // ---------------------------------------------------------------------------

  function storeGet(key, fallback) {
    try {
      let raw = "";
      if (typeof GM_getValue === "function") raw = GM_getValue(key, "");
      else raw = localStorage.getItem(key) || "";
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function storeSet(key, value) {
    try {
      const text = JSON.stringify(value);
      if (typeof GM_setValue === "function") GM_setValue(key, text);
      else localStorage.setItem(key, text);
    } catch (_) { /* 配额满 / 隐私模式：缓存只是加速，不影响播放 */ }
  }

  function loadMatches() {
    const v = storeGet(CACHE_KEY, {});
    return v && typeof v === "object" && !Array.isArray(v) ? v : {};
  }

  function getMatch(key) {
    if (!key) return null;
    const hit = loadMatches()[key];
    return hit && typeof hit.raw === "string" && typeof hit.title === "string" ? hit : null;
  }

  function saveMatch(key, entry) {
    if (!key || !entry.raw || entry.raw.length > CACHE_MAX_SINGLE) return;
    // 新条目前插：同一毫秒内连写多条时 savedAt 相同，稳定排序才能不误淘汰最新条目。
    const rest = loadMatches();
    delete rest[key];
    const next = { [key]: { ...entry, savedAt: Date.now() }, ...rest };
    storeSet(CACHE_KEY, pruneStore(next, CACHE_MAX_ENTRIES, CACHE_MAX_CHARS, CACHE_MAX_SINGLE));
  }

  function clearMatch(key) {
    if (!key) return;
    const store = loadMatches();
    if (!(key in store)) return;
    delete store[key];
    storeSet(CACHE_KEY, store);
  }

  function loadStyle() {
    const v = storeGet(STYLE_KEY, {});
    return { ...STYLE_DEFAULTS, ...(v && typeof v === "object" ? v : {}) };
  }

  // ---------------------------------------------------------------------------
  // 网络：GM_xmlhttpRequest 绕开 CORS，anonymous 不带任何 cookie
  // ---------------------------------------------------------------------------

  function request(url, responseType) {
    return new Promise((resolve, reject) => {
      if (typeof GM_xmlhttpRequest !== "function") {
        reject(new Error("缺少 GM_xmlhttpRequest 权限，请检查脚本 @grant"));
        return;
      }
      GM_xmlhttpRequest({
        method: "GET",
        url,
        responseType: responseType || "text",
        timeout: 15000,
        anonymous: true,
        onload: (res) => {
          if (res.status >= 200 && res.status < 300) resolve(res.response);
          else reject(new Error("上游返回 HTTP " + res.status));
        },
        onerror: () => reject(new Error("网络请求失败")),
        ontimeout: () => reject(new Error("请求超时")),
      });
    });
  }

  function parseThunder(text) {
    let data;
    try {
      data = JSON.parse(text);
    } catch (_) {
      throw new Error("迅雷接口返回的不是 JSON");
    }
    if (data.code !== 0 || data.result !== "ok") {
      throw new Error("迅雷接口 code=" + data.code + " result=" + data.result);
    }
    const rows = Array.isArray(data.data) ? data.data : [];
    const seen = new Set();
    const hits = [];
    for (const x of rows) {
      const url = safeSubtitleURL(String(x.url || ""));
      if (!url) continue;
      const title = String(x.name || x.extra_name || "迅雷字幕").trim();
      const key = title.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      hits.push({
        id: "xl:" + hits.length,
        title,
        source: "迅雷",
        format: String(x.ext || "").replace(/^\\./, ""),
        score: Number(x.score) || 0,
        mode: "direct",
        url,
      });
    }
    return hits;
  }

  function parseSubcatRows(html) {
    const doc = new DOMParser().parseFromString(html, "text/html");
    const base = new URL(SUBCAT_BASE);
    const seen = new Set();
    const hits = [];
    for (const tr of doc.querySelectorAll("tr")) {
      const td = tr.querySelector("td");
      const a = td && td.querySelector("a[href]");
      if (!a) continue;
      const title = (a.textContent || "").trim();
      const href = a.getAttribute("href") || "";
      if (!title || !href) continue;
      const url = safeSubtitleURL(href, SUBCAT_BASE);
      if (!url || new URL(url).hostname !== base.hostname) continue;
      const key = title.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      hits.push({
        id: "sc:" + hits.length,
        title,
        source: "SubtitleCat",
        format: "srt",
        score: 0,
        mode: "detail",
        url,
      });
      if (hits.length >= 12) break;
    }
    return hits;
  }

  function subcatDownloadURL(html, pageURL) {
    const doc = new DOMParser().parseFromString(html, "text/html");
    const byId = {};
    for (const el of doc.querySelectorAll("[id]")) {
      const href = el.getAttribute("href");
      if (href) byId[el.id] = href;
    }
    for (const id of DOWNLOAD_IDS) {
      if (!byId[id]) continue;
      const url = safeSubtitleURL(byId[id], pageURL);
      if (url) return url;
    }
    return "";
  }

  async function downloadHit(hit) {
    let url = hit.url;
    if (hit.mode === "detail") {
      const html = await request(url, "text");
      url = subcatDownloadURL(html, url);
      if (!url) throw new Error("该条目没有可用的中文字幕下载链接");
    }
    const bytes = await request(url, "arraybuffer");
    // GM 各实现的 response 可能是跨 realm 的 ArrayBuffer，用构造函数转（instanceof 会失效）。
    let view;
    try {
      view = new Uint8Array(bytes);
    } catch (_) {
      view = new Uint8Array(0);
    }
    if (!view.length) throw new Error("上游返回了空内容");
    const text = decodeBytes(view);
    if (text.charCodeAt(0) === 0x1f || text.startsWith("PK\\u0003\\u0004")) {
      throw new Error("上游给的是压缩包，本脚本不拆包，请换一条候选或本地导入");
    }
    return text;
  }

  // ---------------------------------------------------------------------------
  // 运行时状态
  // ---------------------------------------------------------------------------

  const S = {
    video: null,
    videoDoc: document,
    overlay: null,
    zhEl: null,
    enEl: null,
    active: null,     // { title, source, format }
    parsed: null,      // { kind, cues, raw }
    offset: 0,
    enabled: true,
    fromCache: false,
    style: loadStyle(),
    hits: [],
    busy: false,
    key: "",
    keyword: "",
    code: "",
    raf: 0,
    frame: 0,
    lastText: "",
    saveTimer: 0,
    panel: null,
    els: {},
  };

  function setStatus(text, isError) {
    const el = S.els.status;
    if (!el) return;
    el.textContent = text;
    el.style.color = isError ? "var(--mvsub-danger, #ff8a8a)" : "var(--mvsub-subtle, #9aa4b2)";
  }

  function refreshStatus() {
    if (!S.active) {
      setStatus(S.video ? "未加载字幕。搜字幕，或把 .srt / .ass 文件拖进页面。" : "还没找到页面里的 <video>…", false);
      return;
    }
    const bits = [
      (S.fromCache ? "已自动匹配（本机缓存）" : "外挂") + "：" + S.active.title,
      S.parsed.cues.length + " 条",
      S.enabled ? "" : "已隐藏",
      S.offset ? "偏移 " + (S.offset > 0 ? "+" : "") + S.offset.toFixed(1) + "s" : "",
    ].filter(Boolean);
    setStatus(bits.join(" · "), false);
  }

  function queueSave() {
    window.clearTimeout(S.saveTimer);
    S.saveTimer = window.setTimeout(() => {
      if (!S.key || !S.active || !S.parsed) return;
      saveMatch(S.key, {
        title: S.active.title,
        source: S.active.source,
        format: S.active.format,
        raw: S.parsed.raw,
        offset: S.offset,
        enabled: S.enabled,
      });
    }, 500);
  }

  // ---------------------------------------------------------------------------
  // 字幕浮层：跟随 video 的可视矩形，全屏时挂到全屏元素里
  // ---------------------------------------------------------------------------

  // 样式全部内联：浮层可能被移到同源 iframe / 全屏元素的 document 里，
  // 顶层 document 里的 <style> 不会跟过去，靠 class 会变成「一层看不见的字」。
  function ensureOverlay() {
    if (S.overlay) return;
    const ov = document.createElement("div");
    ov.className = "mvsub-overlay";
    ov.style.cssText =
      "position:fixed;pointer-events:none;z-index:2147483000;overflow:hidden;display:none;" +
      'font-family:"PingFang SC","Microsoft YaHei",system-ui,sans-serif;line-height:1.35;text-align:center';
    const cue = document.createElement("div");
    cue.className = "mvsub-cue";
    cue.style.cssText =
      "position:absolute;left:0;right:0;display:flex;flex-direction:column;align-items:center;" +
      "gap:0.15em;padding:0 6%;word-break:break-word";
    const zh = document.createElement("div");
    zh.style.cssText = "display:block;white-space:pre-wrap";
    const zhSpan = document.createElement("span");
    zhSpan.style.cssText =
      "display:inline;color:#fff;font-weight:600;padding:0.06em 0.35em;border-radius:0.2em";
    zh.appendChild(zhSpan);
    const en = document.createElement("div");
    en.style.cssText = "display:block;white-space:pre-wrap";
    const enSpan = document.createElement("span");
    enSpan.style.cssText =
      "display:inline;color:#f2f4f8;font-weight:400;padding:0.06em 0.35em;border-radius:0.2em";
    en.appendChild(enSpan);
    cue.appendChild(zh);
    cue.appendChild(en);
    ov.appendChild(cue);
    document.documentElement.appendChild(ov);
    S.overlay = ov;
    S.cueEl = cue;
    S.zhEl = zhSpan;
    S.enEl = enSpan;
    S.zhLine = zh;
    S.enLine = en;
  }

  function placeOverlay() {
    const ov = S.overlay;
    const v = S.video;
    if (!ov || !v) return;
    const vdoc = S.videoDoc || document;
    let host = vdoc.fullscreenElement || vdoc.webkitFullscreenElement || vdoc.documentElement;
    if (host && host.tagName === "VIDEO") host = host.parentElement || vdoc.documentElement;
    if (ov.parentNode !== host) host.appendChild(ov);
    const r = v.getBoundingClientRect();
    if (!S.parsed || !S.enabled || r.width < 2 || r.height < 2) {
      ov.style.display = "none";
      return;
    }
    ov.style.display = "block";
    ov.style.left = r.left + "px";
    ov.style.top = r.top + "px";
    ov.style.width = r.width + "px";
    ov.style.height = r.height + "px";
    const scale = clamp(r.width / 1000, 0.55, 1.7);
    S.cueEl.style.bottom = S.style.bottom + "%";
    S.zhEl.style.fontSize = Math.round(S.style.zhSize * scale) + "px";
    S.enEl.style.fontSize = Math.round(S.style.enSize * scale) + "px";
    const outline = S.style.outline
      ? "-1px -1px 0 #000,1px -1px 0 #000,-1px 1px 0 #000,1px 1px 0 #000,0 2px 5px #000"
      : "0 2px 5px #000";
    S.zhEl.style.textShadow = outline;
    S.enEl.style.textShadow = outline;
    const bg = "rgba(0,0,0," + (S.style.opacity / 100).toFixed(2) + ")";
    S.zhEl.style.background = bg;
    S.enEl.style.background = bg;
    S.zhLine.style.order = S.style.inverted ? "2" : "1";
    S.enLine.style.order = S.style.inverted ? "1" : "2";
    S.cueEl.style.display = "flex";
    S.cueEl.style.flexDirection = "column";
    S.cueEl.style.alignItems = "center";
    S.cueEl.style.gap = "0.15em";
  }

  function renderCue() {
    if (!S.video || !S.parsed || !S.enabled) {
      if (S.overlay) S.overlay.style.display = "none";
      return;
    }
    const t = S.video.currentTime * 1000 - S.offset * 1000;
    const text = cueAt(S.parsed.cues, t);
    if (text === S.lastText) return;
    S.lastText = text;
    const [zh, en] = formatLines(text);
    S.zhEl.textContent = zh;
    S.enEl.textContent = en;
    S.zhLine.style.display = zh ? "block" : "none";
    S.enLine.style.display = en ? "block" : "none";
  }

  function tick() {
    renderCue();
    if (++S.frame % 5 === 0) placeOverlay();
    S.raf = window.requestAnimationFrame(tick);
  }

  function startTicking() {
    if (S.raf) return;
    S.frame = 0;
    S.raf = window.requestAnimationFrame(tick);
  }

  // ---------------------------------------------------------------------------
  // 找 video：当前 document + 同源 iframe
  // ---------------------------------------------------------------------------

  function videosIn(doc) {
    try {
      return [...doc.querySelectorAll("video")];
    } catch (_) {
      return [];
    }
  }

  function findVideoDeep(rootDoc, depth) {
    const own = videosIn(rootDoc).filter((v) => {
      const r = v.getBoundingClientRect();
      return r.width > 80 && r.height > 40;
    });
    if (own.length) {
      own.sort((a, b) => {
        const ra = a.getBoundingClientRect();
        const rb = b.getBoundingClientRect();
        return rb.width * rb.height - ra.width * ra.height;
      });
      return { video: own[0], doc: rootDoc };
    }
    if ((depth || 0) >= 3) return null;
    for (const frame of rootDoc.querySelectorAll("iframe")) {
      let child;
      try {
        child = frame.contentDocument;
      } catch (_) {
        continue;
      }
      if (!child || docClaimedByOther(child)) continue; // 那个 frame 已由自己的实例接管
      const found = findVideoDeep(child, (depth || 0) + 1);
      if (found) return found;
    }
    return null;
  }

  function pageTitles() {
    const out = [];
    const push = (v) => {
      if (v && !out.includes(v)) out.push(v);
    };
    push(document.title);
    for (const sel of ['meta[property="og:title"]', 'meta[name="title"]', "h1", "[class*=title]"]) {
      let nodes = [];
      try {
        nodes = document.querySelectorAll(sel);
      } catch (_) {
        continue; // 老浏览器不认某个选择器时，别让整段识别崩掉
      }
      for (const el of nodes) {
        push(sel.startsWith("meta") ? el.getAttribute("content") : (el.textContent || "").trim());
      }
    }
    return out.slice(0, 12);
  }

  function scanVideo() {
    const found = findVideoDeep(document, 0);
    if (!found) {
      if (S.video) {
        S.video = null;
        refreshStatus();
      }
      return;
    }
    if (found.video === S.video && found.doc === S.videoDoc) return;
    S.video = found.video;
    S.videoDoc = found.doc;
    ensureOverlay();
    const info = extractKeyword(pageTitles());
    S.keyword = info.keyword;
    S.code = info.code;
    S.key = buildCacheKey(info.code, location.hostname, location.pathname);
    if (S.els.q && !S.els.q.value) S.els.q.value = S.keyword;
    restoreForCurrentVideo();
  }

  // ---------------------------------------------------------------------------
  // 字幕生命周期
  // ---------------------------------------------------------------------------

  function applySubtitle(raw, title, source, format, opts) {
    const parsed = parseSubtitle(raw, format);
    if (!parsed.cues.length) throw new Error(describeContent(raw));
    S.active = { title, source, format };
    S.parsed = parsed;
    S.offset = opts && Number.isFinite(opts.offset) ? opts.offset : 0;
    S.enabled = !opts || opts.enabled !== false;
    S.fromCache = !!(opts && opts.fromCache);
    S.lastText = "";
    ensureOverlay();
    placeOverlay();
    startTicking();
    queueSave();
    refreshStatus();
    syncControls();
    setStatus(
      (S.fromCache ? "已自动匹配上次选中的字幕" : "已加载") +
        "「" + title + "」· " + parsed.cues.length + " 条" +
        (S.offset ? " · 沿用偏移 " + S.offset.toFixed(1) + "s" : ""),
      false,
    );
  }

  function restoreForCurrentVideo() {
    const hit = getMatch(S.key);
    if (!hit) {
      S.active = null;
      S.parsed = null;
      S.offset = 0;
      S.enabled = true;
      S.fromCache = false;
      refreshStatus();
      return;
    }
    try {
      applySubtitle(hit.raw, hit.title, hit.source || "本机缓存", hit.format || "", {
        offset: Number.isFinite(hit.offset) ? hit.offset : 0,
        enabled: hit.enabled !== false,
        fromCache: true,
      });
    } catch (_) {
      clearMatch(S.key); // 缓存坏了就别一直卡着
      refreshStatus();
    }
  }

  async function previewHit(hit) {
    if (S.busy) return;
    S.busy = true;
    setStatus("正在获取并解析：" + hit.title, false);
    try {
      const raw = await downloadHit(hit);
      applySubtitle(raw, hit.title, hit.source, hit.format, {});
    } catch (err) {
      setStatus("预览失败：" + (err && err.message ? err.message : "请求失败") + "，换一条候选试试", true);
    } finally {
      S.busy = false;
    }
  }

  async function loadLocalFile(file) {
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      setStatus("文件太大了（超过 8MB）", true);
      return;
    }
    try {
      const raw = decodeBytes(new Uint8Array(await file.arrayBuffer()));
      applySubtitle(raw, file.name, "本地文件", file.name.split(".").pop(), {});
    } catch (err) {
      setStatus("读取失败：" + (err && err.message ? err.message : "未知错误"), true);
    }
  }

  function clearAll() {
    clearMatch(S.key);
    S.active = null;
    S.parsed = null;
    S.offset = 0;
    S.enabled = true;
    S.fromCache = false;
    S.lastText = "";
    if (S.overlay) S.overlay.style.display = "none";
    setStatus("已清除字幕与本机缓存，下次打开本片不会再自动匹配", false);
    syncControls();
  }

  function saveStyle() {
    storeSet(STYLE_KEY, S.style);
    placeOverlay();
  }

  function exportSubtitle(adjusted) {
    if (!S.active || !S.parsed) {
      setStatus("请先加载一条字幕", true);
      return;
    }
    const text = exportText(S.parsed, S.offset, adjusted);
    const name = exportName(S.active.title, S.parsed.kind, adjusted);
    const url = URL.createObjectURL(new Blob(["\\uFEFF", text], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = name.replace(/[\\\\/:*?"<>|]/g, "_");
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 10000);
    setStatus("已发起下载：" + a.download, false);
  }

  // ---------------------------------------------------------------------------
  // 面板 UI
  // ---------------------------------------------------------------------------

  const PANEL_CSS = \`
  .mvsub-launch{position:fixed;right:18px;bottom:18px;z-index:2147483600;width:44px;height:44px;
    border-radius:50%;border:1px solid #3b4453;background:#1c2230;color:#fff;font-size:17px;
    font-weight:700;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.45);line-height:1}
  .mvsub-launch:hover{background:#2b3446}
  .mvsub-panel{position:fixed;right:18px;bottom:70px;z-index:2147483600;width:min(370px,calc(100vw - 36px));
    max-height:min(76vh,720px);overflow-y:auto;box-sizing:border-box;padding:12px;border-radius:12px;
    background:#171c27;color:#e8edf5;border:1px solid #333c4d;box-shadow:0 12px 40px rgba(0,0,0,.6);
    font:13px/1.5 "PingFang SC","Microsoft YaHei",system-ui,sans-serif}
  .mvsub-panel *{box-sizing:border-box}
  .mvsub-panel button{font-family:inherit}
  .mvsub-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}
  .mvsub-title{font-size:14px;font-weight:700}
  .mvsub-x{border:0;background:transparent;color:#9aa4b2;font-size:16px;cursor:pointer;padding:2px 6px}
  .mvsub-status{font-size:11px;color:#9aa4b2;background:#111621;border-radius:6px;padding:7px 8px;
    margin-bottom:9px;word-break:break-all;min-height:28px}
  .mvsub-sec{border-top:1px solid #2b3444;padding-top:9px;margin-top:9px}
  .mvsub-row{display:flex;align-items:center;gap:6px;margin-top:6px;flex-wrap:wrap}
  .mvsub-input{flex:1;min-width:0;background:#0f1420;border:1px solid #394356;border-radius:6px;
    color:#e8edf5;padding:6px 8px;font-size:12px;outline:none}
  .mvsub-input:focus{border-color:#5b8cff}
  .mvsub-btn{background:#2f6bff;border:1px solid #2f6bff;color:#fff;border-radius:6px;
    padding:6px 10px;font-size:12px;cursor:pointer;white-space:nowrap}
  .mvsub-btn:hover{background:#4b80ff}
  .mvsub-btn-sm{background:#232c3c;border-color:#394356;font-size:11px;padding:5px 8px}
  .mvsub-btn-sm:hover{background:#303b50}
  .mvsub-danger{color:#ff9d9d;border-color:#6b3a3a}
  .mvsub-hint{font-size:11px;color:#7d8899;margin:6px 0 0}
  .mvsub-hits{max-height:190px;overflow-y:auto;margin-top:8px}
  .mvsub-hit{display:flex;align-items:center;gap:6px;padding:6px 4px;border-bottom:1px solid #252e3d}
  .mvsub-hit-title{flex:1;min-width:0;font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .mvsub-tag{font-size:10px;color:#9aa4b2;border:1px solid #394356;border-radius:4px;padding:1px 4px;flex:none}
  .mvsub-field{display:flex;align-items:center;gap:8px;font-size:11px;color:#b9c2d0;margin-top:6px}
  .mvsub-field input[type=range]{flex:1;min-width:0;accent-color:#2f6bff}
  .mvsub-field input[type=checkbox]{accent-color:#2f6bff}
  .mvsub-check{font-size:11px;color:#b9c2d0;display:flex;align-items:center;gap:4px}
  .mvsub-drop{border:1px dashed #46536a;border-radius:6px;padding:8px;text-align:center;
    font-size:11px;color:#9aa4b2;margin-top:6px}
  .mvsub-drop.on{border-color:#2f6bff;color:#cfe0ff;background:#1a2540}
  \`;

  const PANEL_HTML = \`
  <div class="mvsub-head"><span class="mvsub-title">外挂字幕</span><button data-act="close" class="mvsub-x">✕</button></div>
  <div class="mvsub-status" data-el="status"></div>
  <div class="mvsub-row">
    <input class="mvsub-input" data-el="q" placeholder="番号 / 片名" spellcheck="false" />
    <button class="mvsub-btn" data-act="search">搜索</button>
  </div>
  <p class="mvsub-hint">来源：迅雷字幕 + SubtitleCat（只向字幕站发请求，不带站点 cookie）</p>
  <div class="mvsub-hits" data-el="hits"></div>
  <div class="mvsub-sec">
    <div class="mvsub-row">
      <input type="file" data-el="file" accept=".srt,.ass,.ssa,.smi,.vtt,.txt" style="font-size:11px;max-width:100%" />
    </div>
    <div class="mvsub-drop" data-el="drop">也可以把 .srt / .ass 字幕文件直接拖进页面</div>
  </div>
  <div class="mvsub-sec">
    <div class="mvsub-row">
      <button class="mvsub-btn mvsub-btn-sm" data-act="minus">− 0.5s</button>
      <input type="range" data-el="offset" min="-30" max="30" step="0.1" style="flex:1;min-width:70px;accent-color:#2f6bff" />
      <button class="mvsub-btn mvsub-btn-sm" data-act="plus">+ 0.5s</button>
    </div>
    <div class="mvsub-row">
      <span class="mvsub-tag" data-el="offsetLabel">偏移 0.0s</span>
      <button class="mvsub-btn mvsub-btn-sm" data-act="resetOffset">归零</button>
      <button class="mvsub-btn mvsub-btn-sm" data-act="toggle">隐藏 / 显示字幕</button>
    </div>
  </div>
  <div class="mvsub-sec">
    <label class="mvsub-field">中文字号<input type="range" data-el="zhSize" min="14" max="56" step="1" /></label>
    <label class="mvsub-field">其它字号<input type="range" data-el="enSize" min="12" max="44" step="1" /></label>
    <label class="mvsub-field">底部距离<input type="range" data-el="bottom" min="2" max="35" step="1" /></label>
    <label class="mvsub-field">底色浓淡<input type="range" data-el="opacity" min="0" max="80" step="5" /></label>
    <div class="mvsub-row">
      <label class="mvsub-check"><input type="checkbox" data-el="outline" /> 描边</label>
      <label class="mvsub-check"><input type="checkbox" data-el="inverted" /> 双语上下交换</label>
    </div>
  </div>
  <div class="mvsub-sec mvsub-row">
    <button class="mvsub-btn mvsub-btn-sm" data-act="raw">导出原字幕</button>
    <button class="mvsub-btn mvsub-btn-sm" data-act="adjusted">导出校时版</button>
    <button class="mvsub-btn mvsub-btn-sm mvsub-danger" data-act="clear">清除并删缓存</button>
  </div>
  <p class="mvsub-hint">快捷键：Alt+Z 面板 · Alt+S 显隐 · Alt+←/→ 校时。选中的字幕按番号缓存在本机，重开同片自动挂回。</p>
  \`;

  function buildPanel() {
    const style = document.createElement("style");
    style.textContent = PANEL_CSS;
    document.head.appendChild(style);

    const launch = document.createElement("button");
    launch.className = "mvsub-launch";
    launch.textContent = "字";
    launch.title = "外挂字幕（Alt+Z）";
    document.documentElement.appendChild(launch);

    const panel = document.createElement("div");
    panel.className = "mvsub-panel";
    panel.style.display = "none";
    panel.innerHTML = PANEL_HTML;
    document.documentElement.appendChild(panel);
    S.panel = panel;

    for (const el of panel.querySelectorAll("[data-el]")) S.els[el.dataset.el] = el;
    S.els.q.value = S.keyword;
    refreshStatus();

    launch.addEventListener("click", () => togglePanel());
    panel.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-act]");
      if (!btn) return;
      onAction(btn.dataset.act);
    });
    panel.addEventListener("change", (e) => {
      const el = e.target;
      if (el === S.els.file && el.files && el.files[0]) void loadLocalFile(el.files[0]);
      if (el.dataset && el.dataset.el in S.style) {
        S.style[el.dataset.el] = el.type === "checkbox" ? el.checked : Number(el.value);
        saveStyle();
        syncControls();
      }
    });
    panel.addEventListener("input", (e) => {
      const el = e.target;
      if (el === S.els.offset) {
        S.offset = Number(el.value);
        syncControls();
        queueSave();
      } else if (el.dataset && el.dataset.el in S.style && el.type === "range") {
        S.style[el.dataset.el] = Number(el.value);
        saveStyle();
      }
    });
    panel.addEventListener("dragover", (e) => {
      e.preventDefault();
      S.els.drop.classList.add("on");
    });
    panel.addEventListener("dragleave", () => S.els.drop.classList.remove("on"));
    panel.addEventListener("drop", (e) => {
      e.preventDefault();
      S.els.drop.classList.remove("on");
      if (e.dataTransfer.files[0]) void loadLocalFile(e.dataTransfer.files[0]);
    });

    // 拖到页面任意位置也能导入，但只在确实是字幕文件时接管，别破坏站点自己的拖拽。
    document.addEventListener("dragover", (e) => {
      if (e.dataTransfer && [...e.dataTransfer.types].includes("Files") && e.target !== panel && !panel.contains(e.target)) {
        e.preventDefault();
        S.els.drop.classList.add("on");
      }
    });
    document.addEventListener("drop", (e) => {
      const file = e.dataTransfer && e.dataTransfer.files[0];
      if (!file || !/\\.(srt|ass|ssa|smi|vtt|txt)$/i.test(file.name)) return;
      e.preventDefault();
      S.els.drop.classList.remove("on");
      void loadLocalFile(file);
    });

    syncControls();
  }

  function togglePanel(force) {
    if (!S.panel) return;
    const show = typeof force === "boolean" ? force : S.panel.style.display === "none";
    S.panel.style.display = show ? "block" : "none";
    if (show) refreshStatus();
  }

  function onAction(act) {
    switch (act) {
      case "close":
        togglePanel(false);
        break;
      case "search":
        void doSearch();
        break;
      case "minus":
        nudge(-0.5);
        break;
      case "plus":
        nudge(0.5);
        break;
      case "resetOffset":
        S.offset = 0;
        syncControls();
        queueSave();
        break;
      case "toggle":
        S.enabled = !S.enabled;
        S.lastText = "";
        syncControls();
        refreshStatus();
        queueSave();
        break;
      case "raw":
        exportSubtitle(false);
        break;
      case "adjusted":
        exportSubtitle(true);
        break;
      case "clear":
        clearAll();
        break;
      default:
        break;
    }
  }

  function nudge(delta) {
    S.offset = clamp(Math.round((S.offset + delta) * 10) / 10, -3600, 3600);
    S.lastText = "";
    syncControls();
    refreshStatus();
    queueSave();
  }

  function syncControls() {
    const e = S.els;
    if (!e.offset) return;
    e.offset.value = String(clamp(S.offset, -30, 30));
    e.offsetLabel.textContent = "偏移 " + (S.offset > 0 ? "+" : "") + S.offset.toFixed(1) + "s";
    for (const key of ["zhSize", "enSize", "bottom", "opacity"]) e[key].value = String(S.style[key]);
    for (const key of ["outline", "inverted"]) e[key].checked = !!S.style[key];
  }

  async function doSearch() {
    if (S.busy) return;
    const q = (S.els.q.value || "").trim();
    if (!q) {
      setStatus("先填一个番号或片名再搜", true);
      return;
    }
    S.busy = true;
    setStatus("正在搜索「" + q + "」…", false);
    S.els.hits.textContent = "";
    const jobs = [
      request(THUNDER_SEARCH + encodeURIComponent(q), "text")
        .then(parseThunder)
        .catch((err) => { throw new Error("迅雷：" + err.message); }),
      request(SUBCAT_SEARCH + encodeURIComponent(q), "text")
        .then(parseSubcatRows)
        .catch((err) => { throw new Error("SubtitleCat：" + err.message); }),
    ];
    const settled = await Promise.allSettled(jobs);
    const hits = [];
    const errs = [];
    settled.forEach((r) => {
      if (r.status === "fulfilled") hits.push(...r.value);
      else errs.push(r.reason.message);
    });
    S.hits = rankHits(hits, q);
    S.busy = false;
    renderHits();
    if (!S.hits.length) {
      setStatus(errs.length ? "没搜到：" + errs.join("；") : "没搜到字幕，换个关键词或改用本地导入", errs.length > 0);
    } else {
      setStatus("找到 " + S.hits.length + " 条候选，点「试播」即可挂到画面上" +
        (errs.length ? "（部分源失败：" + errs.join("；") + "）" : ""), false);
    }
  }

  function renderHits() {
    const box = S.els.hits;
    box.textContent = "";
    for (const hit of S.hits) {
      const row = document.createElement("div");
      row.className = "mvsub-hit";
      const tag = document.createElement("span");
      tag.className = "mvsub-tag";
      tag.textContent = hit.source;
      const title = document.createElement("span");
      title.className = "mvsub-hit-title";
      title.textContent = hit.title;
      title.title = hit.title;
      const btn = document.createElement("button");
      btn.className = "mvsub-btn mvsub-btn-sm";
      btn.textContent = "试播";
      btn.addEventListener("click", () => void previewHit(hit));
      row.appendChild(tag);
      row.appendChild(title);
      row.appendChild(btn);
      box.appendChild(row);
    }
  }

  // ---------------------------------------------------------------------------
  // 启动
  // ---------------------------------------------------------------------------

  /** 只在真的找到可见 <video> 之后才跑：面板、快捷键、观察器、菜单、定时兜底。 */
  function startRuntime() {
    // 先认一次番号 / 片名，面板里的关键词才不用等 video 出现。
    const info = extractKeyword(pageTitles());
    S.keyword = info.keyword;
    S.code = info.code;
    S.key = buildCacheKey(info.code, location.hostname, location.pathname);

    buildPanel();
    scanVideo();

    // 播放器常常是异步插进来的：变动观察 + 定时兜底。
    const mo = new MutationObserver(() => {
      window.clearTimeout(boot._t);
      boot._t = window.setTimeout(scanVideo, 250);
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
    window.setInterval(scanVideo, 2500);
    window.addEventListener("resize", placeOverlay, { passive: true });
    document.addEventListener("fullscreenchange", placeOverlay);
    document.addEventListener("webkitfullscreenchange", placeOverlay);

    document.addEventListener("keydown", (e) => {
      if (!e.altKey) return;
      const tag = (e.target && e.target.tagName || "").toLowerCase();
      const typing = tag === "input" || tag === "textarea";
      if (e.key === "z" || e.key === "Z") {
        e.preventDefault();
        togglePanel();
      } else if (typing) {
        return;
      } else if (e.key === "s" || e.key === "S") {
        e.preventDefault();
        onAction("toggle");
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        nudge(-0.5);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        nudge(0.5);
      }
    });

    if (typeof GM_registerMenuCommand === "function") {
      GM_registerMenuCommand("字幕：显示 / 隐藏面板", () => togglePanel());
      GM_registerMenuCommand("字幕：清除本机全部缓存", () => {
        storeSet(CACHE_KEY, {});
        setStatus("已清空本机字幕缓存", false);
      });
    }

    // 自动恢复缓存成功时别把「已自动匹配」的提示盖掉。
    if (S.code && !S.active) setStatus("已识别番号 " + S.code + "，点「搜索」找字幕", false);
  }

  /** 浅层检查，避免在大页面上每 2.5s 递归遍历整棵 DOM。 */
  function hasVisibleVideo(rootDoc) {
    let list = [];
    try { list = rootDoc.querySelectorAll("video"); } catch (_) { return false; }
    for (const v of list) {
      let r = null;
      try { r = v.getBoundingClientRect(); } catch (_) { continue; }
      if (r && r.width > 80 && r.height > 40) return true;
    }
    return false;
  }

  let ACTIVATED = false;
  function probeVideo() {
    if (ACTIVATED) return;
    // 没视频的普通网页：只有一个 2.5s 低频定时器，不建面板、不挂快捷键 / 观察器 /
    // 不注册菜单、不改 DOM。视频在 iframe 里时由那个 frame 自己的实例接管。
    if (!hasVisibleVideo(document)) {
      window.setTimeout(probeVideo, 2500);
      return;
    }
    ACTIVATED = true;
    startRuntime();
  }

  function boot() {
    if (FRAME) claimDoc(document); // 告诉顶层实例：这个 iframe 由我自己接管
    probeVideo();
  }

  boot();
})();
`
    }
  ];

  // src/keys.ts
  var MANIFEST_PUBLIC_KEY = "";

  // src/adblock.ts
  var SAFE_PROTOCOLS = /* @__PURE__ */ new Set(["javascript:", "mailto:", "tel:", "blob:", "data:", "about:"]);
  var OVERLAY_AREA_RATIO = 0.28;
  var getConfig = () => ({});
  var onBlock = () => {
  };
  var installed = false;
  var blockedCount = 0;
  var lastBlocked = "";
  var clickSource = null;
  var clickTimer = 0;
  function adBlockStats() {
    return { count: blockedCount, last: lastBlocked };
  }
  function installAdBlock(opts) {
    getConfig = opts.getConfig;
    onBlock = opts.onBlock;
    if (installed) return;
    installed = true;
    installClickGuard();
    installWindowOpenGuard();
    installFormGuard();
    installAnchorClickGuard();
    installLocationGuard();
  }
  function baseDomain(host) {
    const parts = host.toLowerCase().split(".");
    if (parts.length <= 2) return parts.join(".");
    const secondLevel = parts[parts.length - 2];
    if (/^(co|com|net|org|gov|edu|ac)$/.test(secondLevel)) return parts.slice(-3).join(".");
    return parts.slice(-2).join(".");
  }
  function brandLabel(host) {
    const parts = baseDomain(host).split(".");
    return parts[0] || "";
  }
  function allowList() {
    const raw = (getConfig().allowHosts || "").split(/[\s,]+/);
    return raw.map((s) => s.trim().toLowerCase().replace(/^\*?\./, "")).filter(Boolean);
  }
  function hostAllowed(host) {
    const h = host.toLowerCase();
    const current = location.hostname.toLowerCase();
    if (h === current) return true;
    const base = baseDomain(current);
    if (h === base || h.endsWith("." + base)) return true;
    const brand = brandLabel(current);
    if (brand.length >= 4 && brandLabel(h) === brand) return true;
    for (const allowed of allowList()) {
      if (h === allowed || h.endsWith("." + allowed)) return true;
    }
    return false;
  }
  function inspect(rawUrl, base) {
    const raw = String(rawUrl || "").trim();
    if (!raw) return { external: false, url: "" };
    let u;
    try {
      u = new URL(raw, base || location.href);
    } catch {
      return { external: false, url: raw };
    }
    if (SAFE_PROTOCOLS.has(u.protocol)) return { external: false, url: u.href };
    if (u.protocol !== "http:" && u.protocol !== "https:") return { external: false, url: u.href };
    return { external: !hostAllowed(u.hostname), url: u.href };
  }
  function hideAdLayer(start) {
    if (!start || !start.isConnected) return false;
    const viewport = window.innerWidth * window.innerHeight;
    if (!viewport) return false;
    let node = start;
    for (let depth = 0; node && depth < 10; depth++, node = node.parentElement) {
      if (node === document.body || node === document.documentElement) break;
      const rect = node.getBoundingClientRect();
      if (rect.width * rect.height < viewport * OVERLAY_AREA_RATIO) continue;
      const style = getComputedStyle(node);
      if (style.position !== "fixed" && style.position !== "absolute") continue;
      if (node.querySelector("video")) continue;
      node.setAttribute("data-pake-adblock", "hidden");
      node.style.setProperty("display", "none", "important");
      return true;
    }
    return false;
  }
  function report(kind, url, source) {
    blockedCount++;
    lastBlocked = url;
    try {
      onBlock(kind, url);
    } catch {
    }
    if (getConfig().removeAdOverlay) hideAdLayer(source || clickSource);
  }
  function installClickGuard() {
    const handler = (e) => {
      const cfg = getConfig();
      if (!cfg.blockExternalNav) return;
      const path = typeof e.composedPath === "function" ? e.composedPath() : [];
      const origin = path[0] || e.target;
      clickSource = origin;
      window.clearTimeout(clickTimer);
      clickTimer = window.setTimeout(() => {
        clickSource = null;
      }, 0);
      if (!origin || !origin.closest) return;
      const anchor = origin.closest("a[href],area[href]");
      if (!anchor) return;
      const raw = anchor.getAttribute("href") || "";
      if (!raw || raw.startsWith("#")) return;
      const { external, url } = inspect(raw, anchor.href || location.href);
      if (!external) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      report("链接点击", url, anchor);
    };
    window.addEventListener("click", handler, true);
    window.addEventListener("auxclick", handler, true);
  }
  function installWindowOpenGuard() {
    const w = window;
    const rawOpen = w.open;
    if (typeof rawOpen !== "function" || rawOpen.__pakePatched) return;
    const patched = function(url, ...rest) {
      if (url && getConfig().blockExternalNav) {
        const { external, url: abs } = inspect(String(url), location.href);
        if (external) {
          report("window.open", abs);
          return null;
        }
      }
      return rawOpen.apply(w, [url, ...rest]);
    };
    patched.__pakePatched = true;
    w.open = patched;
  }
  function installFormGuard() {
    const proto = HTMLFormElement.prototype;
    const raw = proto.submit;
    if (typeof raw !== "function" || raw.__pakePatched) return;
    const patched = function() {
      if (getConfig().blockExternalNav) {
        const action = this.getAttribute("action") || location.href;
        const { external, url } = inspect(action, location.href);
        if (external) {
          report("表单提交", url, this);
          return;
        }
      }
      return raw.apply(this, arguments);
    };
    patched.__pakePatched = true;
    proto.submit = patched;
  }
  function installAnchorClickGuard() {
    const proto = HTMLAnchorElement.prototype;
    const raw = proto.click;
    if (typeof raw !== "function" || raw.__pakePatched) return;
    const patched = function() {
      if (getConfig().blockExternalNav) {
        const href = this.getAttribute("href") || "";
        if (href) {
          const { external, url } = inspect(href, this.href || location.href);
          if (external) {
            report("程序化点击", url, this);
            return;
          }
        }
      }
      return raw.apply(this, arguments);
    };
    patched.__pakePatched = true;
    proto.click = patched;
  }
  function installLocationGuard() {
    const proto = Location.prototype;
    for (const method of ["assign", "replace"]) {
      const raw = proto[method];
      if (typeof raw !== "function" || raw.__pakePatched) continue;
      const patched = function(url) {
        if (getConfig().blockExternalNav) {
          const { external, url: abs } = inspect(String(url), location.href);
          if (external) {
            report("location." + method, abs, clickSource);
            return;
          }
        }
        return raw.apply(this, arguments);
      };
      patched.__pakePatched = true;
      try {
        proto[method] = patched;
      } catch {
      }
    }
  }

  // src/logger.ts
  var MAX_ENTRIES = 400;
  var LS_KEY = "__pake_loader_logs__";
  var ERR_KEY = "__pake_loader_errors__";
  var MAX_ERRORS = 30;
  var entries = [];
  var loaded = false;
  var listeners = /* @__PURE__ */ new Set();
  function load() {
    if (loaded) return;
    loaded = true;
    try {
      const raw = localStorage.getItem(LS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) entries = parsed.slice(-MAX_ENTRIES);
    } catch {
      entries = [];
    }
  }
  function persist() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(entries));
    } catch {
    }
  }
  function emit() {
    const snapshot2 = entries.slice();
    for (const fn of listeners) {
      try {
        fn(snapshot2);
      } catch {
      }
    }
  }
  function log(level, scope, message) {
    load();
    const entry = { time: Date.now(), level, scope, message: String(message).slice(0, 600) };
    entries.push(entry);
    if (entries.length > MAX_ENTRIES) entries = entries.slice(-MAX_ENTRIES);
    persist();
    emit();
    const prefix = "[PakeLoader]";
    const text = `${prefix} [${scope}] ${message}`;
    if (level === "error") console.error(text);
    else if (level === "warn") console.warn(text);
    else console.log(text);
  }
  function getLogs() {
    load();
    return entries.slice();
  }
  function clearLogs() {
    load();
    entries = [];
    persist();
    emit();
  }
  function subscribeLogs(fn) {
    listeners.add(fn);
    fn(getLogs());
    return () => {
      listeners.delete(fn);
    };
  }
  function describeError(err) {
    if (err instanceof Error) {
      const stack = err.stack ? err.stack.split("\n").slice(0, 3).join(" | ") : "";
      return `${err.name}: ${err.message}${stack ? " @ " + stack : ""}`;
    }
    if (typeof err === "string") return err;
    try {
      return JSON.stringify(err);
    } catch {
      return String(err);
    }
  }
  var errors = [];
  var errorsLoaded = false;
  function loadErrors() {
    if (errorsLoaded) return;
    errorsLoaded = true;
    try {
      const raw = localStorage.getItem(ERR_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) errors = parsed.slice(-MAX_ERRORS);
    } catch {
      errors = [];
    }
  }
  function pushError(kind, message, where) {
    loadErrors();
    errors.push({ time: Date.now(), kind, message: String(message).slice(0, 400), where: where.slice(0, 200) });
    if (errors.length > MAX_ERRORS) errors = errors.slice(-MAX_ERRORS);
    try {
      localStorage.setItem(ERR_KEY, JSON.stringify(errors));
    } catch {
    }
  }
  function getErrorLog() {
    loadErrors();
    return errors.slice();
  }
  function clearErrorLog() {
    loadErrors();
    errors = [];
    try {
      localStorage.removeItem(ERR_KEY);
    } catch {
    }
  }
  var errorHooked = false;
  function installErrorCapture() {
    if (errorHooked) return;
    errorHooked = true;
    window.addEventListener(
      "error",
      (event) => {
        const e = event;
        if (!e.message && !e.error) {
          const target = e.target;
          if (target && target.src) {
            pushError("resource", "加载失败 " + String(target.src).slice(0, 160), target.tagName);
          }
          return;
        }
        pushError("error", e.message || describeError(e.error), `${e.filename || "?"}:${e.lineno || 0}:${e.colno || 0}`);
      },
      true
    );
    window.addEventListener("unhandledrejection", (event) => {
      const reason = event.reason;
      pushError("rejection", describeError(reason), "");
    });
  }
  function exportLogText() {
    const list = getLogs();
    const out = ["== 日志（最近 " + list.length + " 条）=="];
    for (const item of list) {
      out.push(clock(item.time) + " [" + item.level + "][" + item.scope + "] " + item.message);
    }
    const errs = getErrorLog();
    out.push("", "== 未捕获异常（" + errs.length + " 条）==");
    if (!errs.length) out.push("（无）");
    for (const e of errs) {
      out.push(clock(e.time) + " [" + e.kind + "] " + e.message + (e.where ? " @ " + e.where : ""));
    }
    return out.join("\n");
  }
  function clock(ts) {
    const d = new Date(ts);
    const p = (n) => String(n).padStart(2, "0");
    return `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
  }

  // src/relay.ts
  var JINA_PREFIX = "https://r.jina.ai/";
  var ENVELOPE_MARK = "Markdown Content:";
  var BINARY_EXT = /\.(srt|ass|ssa|vtt|sub|zip|rar|7z|gz|png|jpe?g|webp|gif|mp4|m4v|ts)$/i;
  function isBinaryTarget(url) {
    try {
      return BINARY_EXT.test(new URL(url).pathname);
    } catch {
      return false;
    }
  }
  function buildRelayUrl(target) {
    return JINA_PREFIX + target;
  }
  function relayWantsHtml(target) {
    return /subtitlecat\.com/i.test(target);
  }
  function relayHeaders(target, wantHtml = false) {
    return wantHtml || relayWantsHtml(target) ? { "x-respond-with": "html" } : {};
  }
  function unwrapRelay(text) {
    const at = text.indexOf(ENVELOPE_MARK);
    if (at < 0) return text;
    let body = text.slice(at + ENVELOPE_MARK.length);
    if (body.startsWith("\r\n")) body = body.slice(2);
    else if (body.startsWith("\n")) body = body.slice(1);
    return body;
  }
  function relayError(text) {
    const head = text.slice(0, 400);
    if (!/^\s*\{\s*"data"\s*:\s*null/.test(head)) return "";
    try {
      const parsed = JSON.parse(text.slice(0, text.lastIndexOf("}") + 1));
      const message = parsed && (parsed.readableMessage || parsed.message);
      return "中继上游失败 " + String(parsed.code || "") + (message ? " · " + String(message).slice(0, 80) : "");
    } catch {
      return "中继上游失败（无法解析错误体）";
    }
  }

  // src/gm-api.ts
  function safeCall(fn, ...args) {
    if (typeof fn !== "function") return;
    try {
      fn(...args);
    } catch (err) {
      console.warn("[PakeLoader] 脚本回调抛错：", describeError(err));
    }
  }
  function headersToText(headers) {
    const lines = [];
    try {
      if (headers && typeof headers.forEach === "function") {
        headers.forEach((value, key) => lines.push(key + ": " + value));
      } else if (headers && typeof headers.entries === "function") {
        for (const [key, value] of headers.entries()) lines.push(key + ": " + value);
      }
    } catch {
      return "";
    }
    return lines.join("\r\n");
  }
  function buildProxyUrl(proxy, target) {
    if (!proxy) return target;
    if (proxy.includes("{url}")) return proxy.replace(/\{url\}/g, encodeURIComponent(target));
    return proxy + target;
  }
  var lastTrace = [];
  var MAX_REQUEST_LOG = 20;
  var requestLog = [];
  function recordRequest(record) {
    requestLog.push(record);
    if (requestLog.length > MAX_REQUEST_LOG) requestLog.shift();
  }
  function getRequestLog() {
    return requestLog.slice();
  }
  function nativeChannelInfo() {
    const w = window;
    const t = w.__TAURI__;
    const internals = w.__TAURI_INTERNALS__;
    return {
      tauri: !!t,
      globalTauri: !!(t && t.http && typeof t.http.fetch === "function"),
      ipc: !!(internals && typeof internals.invoke === "function"),
      postMessage: !!(w.ipc && typeof w.ipc.postMessage === "function")
    };
  }
  function ipcMetadata() {
    const w = window;
    const m = w.__TAURI_INTERNALS__ && w.__TAURI_INTERNALS__.metadata;
    if (!m) return "无";
    try {
      const text = JSON.stringify(m);
      const keys = Object.keys(m).join(",");
      return "keys=" + keys + " · " + (text.length > 180 ? text.slice(0, 180) + "…" : text);
    } catch {
      return "存在但读不出";
    }
  }
  async function probeIpcHealth() {
    const invoke = ipcInvoke();
    if (!invoke) return { channel: "IPC存活", ok: false, detail: "invoke 不可用" };
    const t0 = performance.now();
    try {
      const version = await invoke("plugin:app|version");
      const ms = Math.round(performance.now() - t0);
      return {
        channel: "IPC存活",
        ok: true,
        detail: "plugin:app|version=" + String(version).slice(0, 40),
        ms
      };
    } catch (err) {
      return { channel: "IPC存活", ok: false, detail: shortError(err).slice(0, 180), ms: Math.round(performance.now() - t0) };
    }
  }
  function ipcInvoke() {
    const w = window;
    const internals = w.__TAURI_INTERNALS__;
    if (internals && typeof internals.invoke === "function") return internals.invoke.bind(internals);
    const core = w.__TAURI__ && w.__TAURI__.core;
    if (core && typeof core.invoke === "function") return core.invoke.bind(core);
    return null;
  }
  function toBytes(value) {
    if (!value) return null;
    if (value instanceof ArrayBuffer) return new Uint8Array(value);
    if (ArrayBuffer.isView(value)) {
      const v = value;
      return new Uint8Array(v.buffer, v.byteOffset, v.byteLength);
    }
    if (Array.isArray(value)) return Uint8Array.from(value);
    return null;
  }
  function briefShape(value) {
    try {
      if (value && typeof value === "object") return "keys=" + (Object.keys(value).join(",") || "(空)");
      return typeof value;
    } catch {
      return "?";
    }
  }
  async function ipcFetch(target, init) {
    const invoke = ipcInvoke();
    if (!invoke) throw new Error("__TAURI_INTERNALS__ 未注入");
    const headers = {};
    new Headers(init.headers || {}).forEach((value, key) => {
      headers[key] = value;
    });
    const method = (init.method || "GET").toUpperCase();
    const bodyText = typeof init.body === "string" && init.body ? init.body : void 0;
    const errors2 = [];
    let res = null;
    if (!res) {
      const clientConfig = { url: target, method, headers };
      if (bodyText) clientConfig.body = Array.from(new TextEncoder().encode(bodyText));
      try {
        res = await invoke("plugin:http|fetch", { clientConfig });
      } catch (err) {
        errors2.push("fetch→" + shortError(err));
      }
    }
    if (!res) {
      const options = { url: target, method, headers, responseType: "arraybuffer" };
      if (bodyText) options.body = bodyText;
      try {
        res = await invoke("plugin:http|request", { options });
      } catch (err) {
        errors2.push("request→" + shortError(err));
      }
    }
    if (!res) throw new Error(errors2.join("；") || "ipc 无响应");
    if (typeof res.status !== "number") throw new Error("返回结构不符（" + briefShape(res) + "）");
    let body = null;
    if (res.rid !== void 0 && res.rid !== null) {
      for (const cmd of ["plugin:http|fetch_read_body", "plugin:http|request_read_body"]) {
        try {
          body = toBytes(await invoke(cmd, { rid: res.rid }));
        } catch (err) {
          errors2.push(cmd.split("|")[1] + "→" + shortError(err));
        }
        if (body) break;
      }
    } else {
      body = toBytes(res.data) || toBytes(res.body);
    }
    if (!body && errors2.length) {
      console.warn("[PakeLoader] IPC 返回体读取失败：" + errors2.join("；"));
    }
    return new Response(body ? body.buffer.slice(body.byteOffset, body.byteOffset + body.byteLength) : null, {
      status: res.status,
      statusText: res.statusText || "",
      headers: res.headers && typeof res.headers === "object" ? res.headers : {}
    });
  }
  function shortError(err) {
    if (err instanceof Error) return (err.name || "Error") + ": " + err.message;
    if (typeof err === "string") return err;
    try {
      return JSON.stringify(err);
    } catch {
      return String(err);
    }
  }
  async function probeOnce(fn) {
    const startedAt = performance.now();
    try {
      const res = await fn();
      let preview = "";
      try {
        const text = await res.clone().text();
        preview = text.replace(/\s+/g, " ").trim().slice(0, 60);
      } catch {
        preview = "(读不到响应体)";
      }
      return {
        ok: res.status >= 200 && res.status < 400,
        channel: "",
        detail: ("HTTP " + res.status + (preview ? " · " + preview : "")).slice(0, 140),
        ms: Math.round(performance.now() - startedAt)
      };
    } catch (err) {
      return {
        ok: false,
        channel: "",
        detail: shortError(err).slice(0, 140),
        ms: Math.round(performance.now() - startedAt)
      };
    }
  }
  async function probeTarget(url, proxy) {
    const info = nativeChannelInfo();
    const out = [];
    const init = { method: "GET", credentials: "omit" };
    if (info.globalTauri) {
      const r = await probeOnce(() => window.__TAURI__.http.fetch(url, init));
      out.push({ ...r, channel: "1 原生JS" });
    } else {
      out.push({ channel: "1 原生JS", ok: false, detail: "__TAURI__.http.fetch 不存在" });
    }
    if (info.ipc) {
      const r = await probeOnce(() => ipcFetch(url, init));
      out.push({ ...r, channel: "2 IPC" });
      out.push(await probeIpcHealth());
    } else {
      out.push({ channel: "2 IPC", ok: false, detail: "__TAURI_INTERNALS__.invoke 不存在" });
      out.push({ channel: "IPC存活", ok: false, detail: "跳过（无 invoke）" });
    }
    const direct = await probeOnce(() => fetch(url, { ...init, mode: "cors" }));
    out.push({ ...direct, channel: "3 直连" });
    if (proxy) {
      const viaProxy = await probeOnce(() => fetch(buildProxyUrl(proxy, url), { ...init, mode: "cors" }));
      out.push({ ...viaProxy, channel: "4 中继" });
    } else {
      out.push({ channel: "4 中继", ok: false, detail: "未配置" });
    }
    if (isBinaryTarget(url)) {
      out.push({ channel: "5 内置中继", ok: false, detail: "跳过（二进制，中继取不动）" });
    } else {
      const t0 = performance.now();
      try {
        const res = await fetch(buildRelayUrl(url), {
          method: "GET",
          headers: relayHeaders(url),
          credentials: "omit"
        });
        const body = unwrapRelay(await res.text());
        const msg = relayError(body);
        out.push({
          channel: "5 内置中继",
          ok: !msg && !!body.trim(),
          detail: (msg || "HTTP " + res.status + " · " + body.trim().slice(0, 50)).slice(0, 140),
          ms: Math.round(performance.now() - t0)
        });
      } catch (err) {
        out.push({ channel: "5 内置中继", ok: false, detail: shortError(err).slice(0, 140), ms: Math.round(performance.now() - t0) });
      }
    }
    return out;
  }
  async function fetchTextAnyChannel(url, proxy) {
    const info = nativeChannelInfo();
    const init = { method: "GET", credentials: "omit" };
    const tries = [];
    if (info.globalTauri) tries.push(["原生JS", () => window.__TAURI__.http.fetch(url, init)]);
    if (info.ipc) tries.push(["IPC", () => ipcFetch(url, init)]);
    tries.push(["直连", () => fetch(url, { ...init, mode: "cors" })]);
    if (proxy) tries.push(["中继", () => fetch(buildProxyUrl(proxy, url), { ...init, mode: "cors" })]);
    if (!isBinaryTarget(url)) {
      tries.push([
        "内置中继",
        async () => {
          const res = await fetch(buildRelayUrl(url), {
            method: "GET",
            headers: relayHeaders(url),
            credentials: "omit"
          });
          const body = unwrapRelay(await res.text());
          const msg = relayError(body);
          if (msg) throw new Error(msg);
          return new Response(body, {
            status: 200,
            headers: { "content-type": relayWantsHtml(url) ? "text/html; charset=utf-8" : "text/plain; charset=utf-8" }
          });
        }
      ]);
    }
    const errors2 = [];
    for (const [channel, run] of tries) {
      try {
        const res = await run();
        if (!res || !res.ok) {
          errors2.push(channel + "→HTTP " + (res ? res.status : "0"));
          continue;
        }
        const text = await res.text();
        if (text.trim()) return { ok: true, text, channel, error: "" };
        errors2.push(channel + "→空正文");
      } catch (err) {
        errors2.push(channel + "→" + shortError(err).slice(0, 80));
      }
    }
    return { ok: false, text: "", channel: "", error: errors2.join("；") || "无可用通道" };
  }
  function createGmApi(ctx) {
    const scriptId = ctx.script.id;
    const { name, namespace, version, description, match, grant, runAt } = ctx.script.meta;
    const styleNodes = [];
    const menuIds = [];
    const api = {
      // ---- 同步存储 ----
      GM_getValue(key, fallback) {
        return gmGet(scriptId, String(key), fallback);
      },
      GM_setValue(key, value) {
        gmSet(scriptId, String(key), value);
        return void 0;
      },
      GM_deleteValue(key) {
        gmDelete(scriptId, String(key));
      },
      GM_listValues() {
        return gmListKeys(scriptId);
      },
      // ---- 现代 Promise 风格 ----
      GM: {
        getValue: async (key, fallback) => gmGet(scriptId, String(key), fallback),
        setValue: async (key, value) => {
          gmSet(scriptId, String(key), value);
        },
        deleteValue: async (key) => {
          gmDelete(scriptId, String(key));
        },
        listValues: async () => gmListKeys(scriptId),
        info: void 0
      },
      // ---- 样式 ----
      GM_addStyle(css) {
        const el = document.createElement("style");
        el.textContent = String(css);
        el.setAttribute("data-pake-script", scriptId);
        (document.head || document.documentElement).appendChild(el);
        styleNodes.push(el);
        return el;
      },
      // ---- 元信息 ----
      GM_info: {
        scriptHandler: "Pake Userscript Loader",
        version: ctx.loaderVersion,
        script: {
          name,
          namespace,
          version,
          description,
          matches: match,
          grant,
          runAt
        },
        scriptMetaStr: ""
      },
      // ---- 菜单 ----
      GM_registerMenuCommand(caption, fn) {
        const id = scriptId + ":" + menuIds.length + ":" + String(caption).slice(0, 24);
        menuIds.push(id);
        ctx.registerMenu({ id, scriptId, caption: String(caption), run: fn });
        return id;
      },
      GM_unregisterMenuCommand(id) {
        const i = menuIds.indexOf(id);
        if (i >= 0) menuIds.splice(i, 1);
        ctx.unregisterMenu(id);
        return void 0;
      },
      // ---- 剪贴板 ----
      GM_setClipboard(text) {
        const value = String(text);
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(value).catch(() => fallbackCopy(value));
            return void 0;
          }
        } catch {
        }
        fallbackCopy(value);
        return void 0;
      },
      // ---- 通知（无原生桥时降级为页面内提示） ----
      GM_notification(details) {
        const text = typeof details === "string" ? details : details && details.text ? details.text : "";
        if (text) ctx.toast(String(text).slice(0, 160));
      },
      // ---- 跨域请求 ----
      GM_xmlhttpRequest(details) {
        return gmRequest(details, ctx);
      }
    };
    api.GM.info = api.GM_info;
    const granted = new Set(grant.map((g) => g.trim().toLowerCase()));
    if (granted.size && !granted.has("none")) {
      const allowed = {};
      for (const [k, v] of Object.entries(api)) {
        const lower = k.toLowerCase();
        if (k === "GM" || granted.has(lower) || granted.has(k)) {
          allowed[k] = v;
        }
      }
      if ([...granted].some((g) => g.startsWith("gm."))) allowed.GM = api.GM;
      allowed.__cleanup = api.__cleanup;
      return allowed;
    }
    return api;
    function cleanup() {
      for (const el of styleNodes) {
        try {
          el.remove();
        } catch {
        }
      }
      styleNodes.length = 0;
      menuIds.length = 0;
      ctx.cleanupStyles();
    }
    api.__cleanup = cleanup;
  }
  function fallbackCopy(value) {
    try {
      const ta = document.createElement("textarea");
      ta.value = value;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    } catch {
    }
  }
  async function gmRequest(details, ctx) {
    const url = String(details && details.url ? details.url : "");
    if (!url) {
      safeCall(details.onerror, {
        status: 0,
        statusText: "缺少 url",
        readyState: 4,
        responseHeaders: "",
        finalUrl: ""
      });
      return;
    }
    const method = (details.method || "GET").toUpperCase();
    const timeout = Number(details.timeout) > 0 ? Number(details.timeout) : 2e4;
    const requestStartedAt = performance.now();
    const controller = new AbortController();
    let timer;
    let finished = false;
    const finish = () => {
      finished = true;
      if (timer !== void 0) clearTimeout(timer);
    };
    timer = window.setTimeout(() => {
      if (finished) return;
      controller.abort();
      finish();
      safeCall(details.ontimeout, {
        status: 0,
        statusText: "timeout",
        readyState: 4,
        responseHeaders: "",
        finalUrl: url
      });
    }, timeout);
    const buildInit = () => {
      const init = {
        method,
        headers: details.headers || {},
        // anonymous: true 时不带站点 cookie，避免把登录态泄露给第三方字幕站。
        credentials: details.anonymous ? "omit" : "include",
        signal: controller.signal
      };
      if (method !== "GET" && method !== "HEAD" && details.data !== void 0) {
        init.body = details.data;
      }
      return init;
    };
    const nativeFetch = () => {
      const tauri = window.__TAURI__;
      const fn = tauri && tauri.http && tauri.http.fetch;
      if (typeof fn !== "function") throw new Error("__TAURI__.http.fetch 不存在");
      return fn(url, buildInit());
    };
    const native = nativeChannelInfo();
    const trace = [];
    let response = null;
    const attempt = async (channel, run) => {
      if (response || finished) return;
      const startedAt = performance.now();
      try {
        const res = await run();
        const ms = Math.round(performance.now() - startedAt);
        if (!res || res.status === 0) {
          trace.push({ channel, ok: false, detail: "空响应", ms });
          return;
        }
        trace.push({ channel, ok: true, detail: "HTTP " + res.status, ms });
        response = res;
      } catch (err) {
        trace.push({
          channel,
          ok: false,
          detail: shortError(err).slice(0, 200),
          ms: Math.round(performance.now() - startedAt)
        });
      }
    };
    const proxy = ctx.corsProxy();
    if (native.globalTauri) await attempt("原生JS", nativeFetch);
    if (native.ipc) await attempt("IPC", () => ipcFetch(url, buildInit()));
    await attempt("直连", () => fetch(url, buildInit()));
    if (proxy) await attempt("中继", () => fetch(buildProxyUrl(proxy, url), buildInit()));
    if (!response && !finished && method === "GET" && !isBinaryTarget(url)) {
      const startedAt = performance.now();
      const wantHtml = details.responseType === "document" || relayWantsHtml(url);
      try {
        const relayRes = await fetch(buildRelayUrl(url), {
          method: "GET",
          headers: relayHeaders(url, wantHtml),
          credentials: "omit",
          signal: controller.signal
        });
        const raw = await relayRes.text();
        const body = unwrapRelay(raw);
        const relayMsg = relayError(body);
        const ms = Math.round(performance.now() - startedAt);
        if (relayMsg || !body.trim()) {
          trace.push({ channel: "内置中继", ok: false, detail: relayMsg || "HTTP " + relayRes.status + " · 空正文", ms });
        } else {
          trace.push({ channel: "内置中继", ok: true, detail: "HTTP " + relayRes.status + " · " + body.length + "B", ms });
          response = new Response(body, {
            status: 200,
            headers: { "content-type": wantHtml ? "text/html; charset=utf-8" : "text/plain; charset=utf-8" }
          });
        }
      } catch (err) {
        trace.push({ channel: "内置中继", ok: false, detail: shortError(err).slice(0, 160), ms: Math.round(performance.now() - startedAt) });
      }
    } else if (!response && !finished && isBinaryTarget(url)) {
      trace.push({ channel: "内置中继", ok: false, detail: "跳过（二进制文件，中继取不动）" });
    }
    lastTrace = trace;
    if (!response) {
      finish();
      recordRequest({
        time: Date.now(),
        url: url.slice(0, 200),
        ok: false,
        status: 0,
        ms: Math.round(performance.now() - requestStartedAt),
        trace: trace.slice(),
        preview: ""
      });
      const summary = trace.map((t) => t.channel + (t.ok ? "✓" : "✗")).join(" ") || "无可用通道";
      const isAbort = /abort/i.test(trace.map((t) => t.detail).join(" "));
      ctx.report(
        "warn",
        "gm",
        `跨域请求失败 ${summary}｜` + trace.map((t) => `${t.channel}: ${t.detail}`).join("；") + `｜${url.slice(0, 100)}`
      );
      ctx.onRequestFail(summary, isBinaryTarget(url) ? "binary" : "text");
      safeCall(details.onerror, {
        status: 0,
        statusText: isAbort ? "aborted" : "network error: " + summary,
        readyState: 4,
        responseHeaders: "",
        finalUrl: url
      });
      return;
    }
    const hit = response;
    const base = {
      status: hit.status,
      statusText: hit.statusText,
      readyState: 4,
      responseHeaders: headersToText(hit.headers),
      finalUrl: hit.url || url
    };
    try {
      const mode = details.responseType || "text";
      if (mode === "arraybuffer") {
        base.response = await hit.arrayBuffer();
      } else if (mode === "blob") {
        base.response = await hit.blob();
      } else if (mode === "json") {
        const text = await hit.text();
        base.responseText = text;
        try {
          base.response = JSON.parse(text);
        } catch {
          base.response = null;
        }
      } else if (mode === "document") {
        const text = await hit.text();
        base.responseText = text;
        base.response = new DOMParser().parseFromString(text, "text/html");
      } else {
        const text = await hit.text();
        base.responseText = text;
        base.response = text;
      }
      finish();
      recordRequest({
        time: Date.now(),
        url: url.slice(0, 200),
        ok: true,
        status: hit.status,
        ms: Math.round(performance.now() - requestStartedAt),
        trace: trace.slice(),
        preview: (base.responseText || "").replace(/\s+/g, " ").trim().slice(0, 160)
      });
      safeCall(details.onload, base);
    } catch (err) {
      finish();
      base.statusText = describeError(err);
      safeCall(details.onerror, base);
    }
  }

  // src/executor.ts
  function newRegistry() {
    return {
      timers: /* @__PURE__ */ new Set(),
      intervals: /* @__PURE__ */ new Set(),
      rafs: /* @__PURE__ */ new Set(),
      observers: /* @__PURE__ */ new Set(),
      listeners: []
    };
  }
  function withTrackedGlobals(registry, fn) {
    const w = window;
    const originals = {
      setTimeout: w.setTimeout,
      clearTimeout: w.clearTimeout,
      setInterval: w.setInterval,
      clearInterval: w.clearInterval,
      requestAnimationFrame: w.requestAnimationFrame,
      cancelAnimationFrame: w.cancelAnimationFrame,
      addEventListener: w.addEventListener,
      removeEventListener: w.removeEventListener,
      MutationObserver: w.MutationObserver
    };
    const wrappedMO = originals.MutationObserver ? class TrackedMutationObserver extends originals.MutationObserver {
      constructor(cb) {
        super(cb);
        registry.observers.add(this);
      }
    } : void 0;
    try {
      w.setTimeout = (handler, timeout, ...rest) => {
        const id = originals.setTimeout.call(window, handler, timeout, ...rest);
        registry.timers.add(id);
        return id;
      };
      w.setInterval = (handler, timeout, ...rest) => {
        const id = originals.setInterval.call(window, handler, timeout, ...rest);
        registry.intervals.add(id);
        return id;
      };
      w.requestAnimationFrame = (cb) => {
        const id = originals.requestAnimationFrame.call(window, cb);
        registry.rafs.add(id);
        return id;
      };
      if (wrappedMO) w.MutationObserver = wrappedMO;
      w.addEventListener = function(type, fn2, opts) {
        if (fn2) registry.listeners.push({ target: this || window, type, fn: fn2, opts });
        return originals.addEventListener.call(this || window, type, fn2, opts);
      };
      return fn();
    } finally {
      w.setTimeout = originals.setTimeout;
      w.setInterval = originals.setInterval;
      w.requestAnimationFrame = originals.requestAnimationFrame;
      w.addEventListener = originals.addEventListener;
      if (originals.MutationObserver) w.MutationObserver = originals.MutationObserver;
    }
  }
  function disposeResources(registry) {
    for (const id of registry.timers) {
      try {
        window.clearTimeout(id);
      } catch {
      }
    }
    for (const id of registry.intervals) {
      try {
        window.clearInterval(id);
      } catch {
      }
    }
    for (const id of registry.rafs) {
      try {
        window.cancelAnimationFrame(id);
      } catch {
      }
    }
    for (const ob of registry.observers) {
      try {
        ob.disconnect();
      } catch {
      }
    }
    for (const { target, type, fn, opts } of registry.listeners) {
      try {
        target.removeEventListener(type, fn, opts);
      } catch {
      }
    }
    registry.timers.clear();
    registry.intervals.clear();
    registry.rafs.clear();
    registry.observers.clear();
    registry.listeners.length = 0;
  }
  function apiToParams(api) {
    const names = [];
    const values = [];
    for (const key of Object.keys(api)) {
      if (key.startsWith("__")) continue;
      if (!/^[A-Za-z_$][\w$]*$/.test(key)) continue;
      names.push(key);
      values.push(api[key]);
    }
    return { names, values };
  }
  function runScript(record, ctx) {
    const registry = newRegistry();
    const api = createGmApi(ctx);
    const { names, values } = apiToParams(api);
    const cleanup = api.__cleanup;
    const dispose = () => {
      try {
        cleanup == null ? void 0 : cleanup();
      } catch {
      }
      disposeResources(registry);
    };
    try {
      const body = record.source + "\n//# sourceURL=pake-userscript://" + record.id + ".user.js";
      const factory = new Function(...names, body);
      withTrackedGlobals(registry, () => factory(...values));
      log("info", record.id, `已执行（v${record.meta.version}）`);
    } catch (err) {
      const message = describeError(err);
      log("error", record.id, "执行失败：" + message);
      record.lastError = message;
      dispose();
      return { id: record.id, record, startedAt: Date.now(), dispose: () => void 0 };
    }
    return {
      id: record.id,
      record,
      startedAt: Date.now(),
      dispose
    };
  }

  // src/matcher.ts
  function escapeRegExp(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  function compileMatchPattern(pattern) {
    const raw = String(pattern || "").trim();
    if (raw === "<all_urls>") {
      return { regex: /^(https?|file|ftp):\/\/[^/]+\/.*$/ };
    }
    const m = /^(\*|https?|file|ftp):\/\/([^/]*)(\/.*)$/.exec(raw);
    if (!m) return null;
    const [, scheme, host, path] = m;
    const schemeRe = scheme === "*" ? "https?" : escapeRegExp(scheme);
    let hostRe;
    if (host === "*") {
      hostRe = "[^/]+";
    } else if (host.startsWith("*.")) {
      hostRe = "(?:[^/]+\\.)?" + escapeRegExp(host.slice(2));
    } else {
      hostRe = escapeRegExp(host);
    }
    const pathRe = path.split("*").map(escapeRegExp).join(".*");
    return { regex: new RegExp("^" + schemeRe + "://" + hostRe + pathRe + "$", "i") };
  }
  function compileGlob(pattern) {
    const raw = String(pattern || "").trim();
    if (!raw) return null;
    if (/^(\*|https?|file|ftp):\/\//.test(raw)) return compileMatchPattern(raw);
    if (/^[\w.*-]+\//.test(raw) && !raw.startsWith("/")) {
      const withScheme = compileMatchPattern("*://" + raw);
      if (withScheme) return withScheme;
    }
    const re = raw.split("*").map(escapeRegExp).join(".*");
    return { regex: new RegExp("^" + re + "$", "i") };
  }
  var patternCache = /* @__PURE__ */ new Map();
  function compile(pattern, kind) {
    var _a;
    const key = kind + "|" + pattern;
    if (patternCache.has(key)) return (_a = patternCache.get(key)) != null ? _a : null;
    const compiled = kind === "match" ? compileMatchPattern(pattern) : compileGlob(pattern);
    patternCache.set(key, compiled);
    return compiled;
  }
  function urlTargets(href) {
    let withHash = String(href || "");
    let withoutHash = withHash;
    try {
      const u = new URL(withHash);
      withoutHash = u.origin + u.pathname + u.search;
    } catch {
      const i = withoutHash.indexOf("#");
      if (i >= 0) withoutHash = withoutHash.slice(0, i);
    }
    return { withHash, withoutHash };
  }
  function testAny(patterns, target, kind) {
    for (const p of patterns) {
      const c = compile(p, kind);
      if (c && c.regex.test(target)) return true;
    }
    return false;
  }
  function matchesUrl(meta, href) {
    const { withHash, withoutHash } = urlTargets(href);
    const hasPositive = meta.match.length > 0 || meta.include.length > 0;
    const positive = testAny(meta.match, withoutHash, "match") || testAny(meta.include, withHash, "glob");
    if (!hasPositive || !positive) return false;
    if (testAny(meta.excludeMatch, withoutHash, "match")) return false;
    if (testAny(meta.exclude, withHash, "glob")) return false;
    return true;
  }

  // src/metadata.ts
  var HEADER_OPEN = /\/\/\s*==UserScript==/;
  var HEADER_CLOSE = /\/\/\s*==\/UserScript==/;
  var MULTI_KEYS = /* @__PURE__ */ new Set([
    "match",
    "include",
    "exclude",
    "exclude-match",
    "grant",
    "require",
    "connect",
    "resource"
  ]);
  function extractHeaderBlock(source) {
    const text = String(source || "");
    const open = HEADER_OPEN.exec(text);
    if (!open) return null;
    const rest = text.slice(open.index);
    const close = HEADER_CLOSE.exec(rest);
    return close ? rest.slice(0, close.index) : rest.slice(0, 8192);
  }
  function emptyMeta() {
    return {
      name: "",
      namespace: "",
      version: "0.0.0",
      description: "",
      author: "",
      match: [],
      include: [],
      exclude: [],
      excludeMatch: [],
      grant: [],
      require: [],
      runAt: "document-end",
      allFrames: false,
      connect: [],
      extra: {}
    };
  }
  function parseMetadata(source, fallbackName = "未命名脚本") {
    var _a;
    const block = extractHeaderBlock(source);
    if (block === null) {
      throw new Error("缺少 ==UserScript== 元数据块");
    }
    const meta = emptyMeta();
    const extra = {};
    for (const rawLine of block.split(/\r?\n/)) {
      const line = rawLine.replace(/^\s*\/\/\s?/, "").trim();
      if (!line || line.startsWith("==")) continue;
      const m = /^@([\w:-]+)(?:\s+(.*))?$/.exec(line);
      if (!m) continue;
      const key = m[1].toLowerCase();
      const value = (m[2] || "").trim();
      switch (key) {
        case "name":
          if (!meta.name) meta.name = value;
          break;
        case "namespace":
          if (!meta.namespace) meta.namespace = value;
          break;
        case "version":
          if (value) meta.version = value;
          break;
        case "description":
          if (!meta.description) meta.description = value;
          break;
        case "author":
          if (!meta.author) meta.author = value;
          break;
        case "match":
          if (value) meta.match.push(value);
          break;
        case "include":
          if (value) meta.include.push(value);
          break;
        case "exclude":
          if (value) meta.exclude.push(value);
          break;
        case "exclude-match":
          if (value) meta.excludeMatch.push(value);
          break;
        case "grant":
          meta.grant.push(value || "none");
          break;
        case "require":
          if (value) meta.require.push(value);
          break;
        case "connect":
          if (value) meta.connect.push(value);
          break;
        case "run-at":
          if (value === "document-start" || value === "document-end" || value === "document-idle") {
            meta.runAt = value;
          }
          break;
        case "allframes":
          meta.allFrames = value !== "false";
          break;
        default:
          if (MULTI_KEYS.has(key)) {
            (extra[_a = "@" + key] || (extra[_a] = [])).push(value);
          } else {
            extra["@" + key] = [value];
          }
      }
    }
    if (!meta.name) meta.name = fallbackName;
    if (!meta.namespace) meta.namespace = meta.name;
    if (!meta.match.length && !meta.include.length) {
      meta.match.push("*://*/*");
    }
    meta.extra = extra;
    return meta;
  }
  function compareVersion(a, b) {
    const parse = (v) => String(v || "0").replace(/^v/i, "").split(/[.+-]/).map((x2) => {
      const n = parseInt(x2, 10);
      return Number.isFinite(n) ? n : 0;
    });
    const x = parse(a);
    const y = parse(b);
    const len = Math.max(x.length, y.length);
    for (let i = 0; i < len; i++) {
      const diff = (x[i] || 0) - (y[i] || 0);
      if (diff !== 0) return diff > 0 ? 1 : -1;
    }
    return 0;
  }
  function scriptIdOf(meta, fallback) {
    const base = meta.namespace || meta.name || fallback;
    const slug = String(base).trim().replace(/[^\w.:-]+/g, "-").replace(/^-+|-+$/g, "");
    return slug || fallback;
  }

  // src/manager-ui.ts
  var HOST_ID = "pake-userscript-loader-host";
  var CSS = `
:host{all:initial}
*{box-sizing:border-box}
.wrap{position:fixed;inset:0;z-index:2147483647;pointer-events:none;
  font:13px/1.5 "PingFang SC","Microsoft YaHei",system-ui,-apple-system,sans-serif;
  color:#e8edf5;-webkit-tap-highlight-color:transparent}
/* 悬浮入口：默认落在左上角（右上角基本被站点的搜索/设置占着）。
   坐标由 left/top 决定，拖动时直接改这两个值。
   touch-action:none 是必须的——否则手指一移动就变成页面滚动，拖不动。 */
.fab{position:fixed;top:12px;left:10px;right:auto;width:42px;height:42px;border-radius:12px;
  border:1px solid rgba(255,255,255,.16);background:rgba(28,34,48,.92);
  color:#dbe4f3;font-size:19px;line-height:1;cursor:grab;pointer-events:auto;
  box-shadow:0 4px 14px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;
  touch-action:none;-webkit-user-select:none;user-select:none;
  -webkit-touch-callout:none;transition:box-shadow .16s,background .16s}
.fab:active{background:rgba(45,56,78,.92)}
.fab.dragging{cursor:grabbing;background:rgba(45,56,78,.96);box-shadow:0 10px 26px rgba(0,0,0,.5)}
/* 面板滑出后齿轮正好压在标题栏上，打开期间直接藏起来 */
.open .fab{display:none}
/* 关闭时必须彻底退出点命中测试：opacity:0 的透明层依然吃点击，
   会把整个页面的内容变成「点不动」。pointer-events + visibility 双保险。 */
.mask{position:absolute;inset:0;background:rgba(0,0,0,.45);pointer-events:none;
  opacity:0;visibility:hidden;transition:opacity .2s,visibility .2s}
.panel{position:absolute;top:0;right:0;bottom:0;width:min(370px,94vw);pointer-events:none;
  background:#151a24;border-left:1px solid #2a3345;display:flex;flex-direction:column;
  transform:translateX(101%);visibility:hidden;
  transition:transform .24s cubic-bezier(.22,.85,.25,1),visibility .24s}
.open .mask{opacity:1;pointer-events:auto;visibility:visible}
.open .panel{pointer-events:auto;visibility:visible;transform:translateX(0)}
.head{display:flex;align-items:center;gap:8px;padding:12px 12px 10px;border-bottom:1px solid #242c3b;flex:none}
.title{font-size:14px;font-weight:700}
.ver{font-size:10px;color:#7f8b9e;border:1px solid #333d4f;border-radius:4px;padding:0 5px}
.close{margin-left:auto;width:34px;height:34px;border:0;border-radius:8px;background:#232c3c;
  color:#b8c2d3;font-size:15px;cursor:pointer}
.body{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:10px 12px 28px}
.card{background:#1b2230;border:1px solid #2a3345;border-radius:10px;padding:10px;margin-bottom:9px}
.row{display:flex;align-items:center;gap:8px}
.row+.row{margin-top:8px}
.name{font-size:13px;font-weight:600;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.meta{font-size:11px;color:#8b96a8;margin-top:3px;word-break:break-word}
.tag{font-size:10px;padding:1px 5px;border-radius:4px;border:1px solid #39445a;color:#9aa6b9;flex:none}
.tag.on{color:#8ee0a8;border-color:#2f6b47;background:rgba(60,160,100,.13)}
.tag.err{color:#ff9d9d;border-color:#6b3a3a;background:rgba(180,70,70,.13)}
.tag.off{color:#8b96a8}
.sw{flex:none;width:46px;height:27px;border-radius:14px;background:#39445a;position:relative;
  cursor:pointer;transition:background .18s}
.sw::after{content:"";position:absolute;top:3px;left:3px;width:21px;height:21px;border-radius:50%;
  background:#fff;transition:transform .18s}
.sw.on{background:#2f6bff}
.sw.on::after{transform:translateX(19px)}
.btn{border:1px solid #39445a;background:#24304a;color:#cfd9ea;border-radius:8px;
  padding:8px 11px;font-size:12px;cursor:pointer;font-family:inherit}
.btn:active{background:#2f3c58}
.btn.primary{background:#2f6bff;border-color:#2f6bff;color:#fff}
.btn.primary:active{background:#4a80ff}
.btn.wide{width:100%;text-align:center}
.btn:disabled{opacity:.5;cursor:default}
.sec{margin:16px 0 8px;font-size:11px;color:#7f8b9e;letter-spacing:.04em;text-transform:uppercase}
.inp,.sel{width:100%;background:#0f1420;border:1px solid #39445a;border-radius:8px;
  color:#e8edf5;padding:9px 10px;font-size:12px;font-family:inherit;outline:none}
.inp:focus{border-color:#2f6bff}
.field{font-size:11px;color:#9aa6b9;margin:9px 0 4px;display:flex;align-items:center;gap:6px}
.hint{font-size:10px;color:#6f7b8d;margin-top:5px;line-height:1.55;word-break:break-word}
details{border-top:1px solid #242c3b;margin-top:9px;padding-top:8px}
summary{font-size:11px;color:#8b96a8;cursor:pointer;list-style:none}
summary::-webkit-details-marker{display:none}
summary::before{content:"▸ ";color:#5c6879}
details[open] summary::before{content:"▾ "}
.kv{font-size:11px;color:#9aa6b9;margin-top:5px;word-break:break-all;line-height:1.6}
.msg{font-size:11px;padding:8px 10px;border-radius:8px;margin-bottom:9px;
  background:rgba(47,107,255,.12);border:1px solid rgba(47,107,255,.32);color:#c3d6ff}
.msg.err{background:rgba(180,70,70,.13);border-color:#6b3a3a;color:#ffb4b4}
.logline{font-size:10px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;
  color:#8f9bad;margin-top:4px;line-height:1.5;word-break:break-word}
.logline b{font-weight:600;color:#a9b6c9}
.logline.error{color:#ff9d9d}
.logline.update{color:#8ee0a8}
.logline.warn{color:#ffd28a}
.menu{border:1px solid #39445a;background:#1f2836;color:#cbd6e6;border-radius:8px;
  padding:9px 10px;font-size:12px;cursor:pointer;width:100%;text-align:left;margin-top:6px;
  font-family:inherit}
.menu:active{background:#28344a}
.diag{font:10px/1.55 ui-monospace,SFMono-Regular,Menlo,monospace;white-space:pre-wrap;
  word-break:break-word;background:#0e131d;border:1px solid #2a3345;border-radius:8px;
  padding:8px;margin-top:8px;max-height:240px;overflow-y:auto;color:#a9b6c9;
  -webkit-user-select:text;user-select:text}
.empty{font-size:11px;color:#6f7b8d;padding:6px 0}
/* 直挂候选：一条一个整宽按钮，拇指好点；标题一行截断，别把面板撑歪 */
.sub-list{margin-top:8px;display:flex;flex-direction:column;gap:6px;max-height:200px;overflow-y:auto}
.sub-hit{display:block;width:100%;text-align:left;background:#121a28;border:1px solid #2a3345;
  border-radius:8px;padding:7px 9px;color:#dbe4f3;font-size:11px;line-height:1.4;cursor:pointer}
.sub-hit:active{background:#1b2436;border-color:#3a4a6a}
.sub-title{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.sub-meta{display:block;font-size:9px;color:#6f7b8d;margin-top:2px}
`;
  function esc(text) {
    return String(text).replace(
      /[&<>"']/g,
      (c) => c === "&" ? "&amp;" : c === "<" ? "&lt;" : c === ">" ? "&gt;" : c === '"' ? "&quot;" : "&#39;"
    );
  }
  function timeText(ts) {
    if (!ts) return "从未";
    const d = new Date(ts);
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getMonth() + 1}/${d.getDate()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }
  function clockText(ts) {
    const d = new Date(ts);
    const pad = (n) => String(n).padStart(2, "0");
    return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  }
  var ManagerUI = class {
    constructor(deps) {
      this.host = null;
      this.root = null;
      this.open = false;
      this.guard = null;
      /** 宿主是否已成功进入浏览器的 top layer（popover）。 */
      this.onTopLayer = false;
      /** 当前观察到的是哪个 body（SPA 可能把它整个换掉）。 */
      this.observedBody = null;
      /** 拖动会话：记录指针按下时相对按钮左上角的偏移，保证跟手不跳。 */
      this.drag = null;
      /** 拖动结束浏览器还会补一个 click，不吞掉就会"松手即弹面板"。 */
      this.suppressClickAt = 0;
      this.onViewportChange = () => this.applyFabPos();
      this.deps = deps;
    }
    mount() {
      if (this.host) {
        this.reattach();
        return;
      }
      const host = document.createElement("div");
      host.id = HOST_ID;
      host.style.cssText = "position:fixed;inset:0;margin:0;padding:0;border:0;background:transparent;overflow:visible;width:100vw;height:100vh;pointer-events:none;z-index:2147483647";
      const root = host.attachShadow({ mode: "open" });
      const style = document.createElement("style");
      style.textContent = CSS;
      const wrap = document.createElement("div");
      wrap.className = "wrap";
      wrap.innerHTML = `
      <div class="mask" data-act="close"></div>
      <aside class="panel">
        <div class="head">
          <span class="title">脚本管理器</span>
          <span class="ver">v${esc(this.deps.loaderVersion)}</span>
          <button class="close" data-act="close">✕</button>
        </div>
        <div class="body" data-el="body"></div>
      </aside>
      <button class="fab" data-act="toggle" title="脚本管理器">⚙</button>
    `;
      root.appendChild(style);
      root.appendChild(wrap);
      (document.body || document.documentElement).appendChild(host);
      this.host = host;
      this.root = root;
      wrap.addEventListener("click", (e) => this.onClick(e));
      wrap.addEventListener("change", (e) => this.onChange(e));
      wrap.addEventListener("input", (e) => this.onInput(e));
      window.addEventListener("resize", this.onViewportChange);
      window.addEventListener("orientationchange", this.onViewportChange);
      this.render();
      this.guardMount();
      host.addEventListener("toggle", (e) => {
        const state2 = e.newState;
        if (state2 !== "closed") return;
        window.setTimeout(() => this.promote(), 0);
      });
      this.promote();
      window.setTimeout(() => this.promote(), 300);
      window.setTimeout(() => this.promote(), 1500);
    }
    /**
     * 把宿主提到浏览器 top layer。
     *
     * z-index 再大也只是「当前层叠上下文里的最大值」——站点只要用更高的值、或者
     * 在祖先上建立层叠上下文，就能压住我们。popover 的 top layer 与 z-index 无关，
     * 天然盖在所有普通元素之上，这才是一劳永逸的做法。
     *
     * 能力检测放在最前面：不支持 popover 的 WebView 绝不能设这个属性，
     * 否则 UA 的 `[popover]:not(:popover-open){display:none}` 会让整个 UI 直接消失。
     */
    promote() {
      const host = this.host;
      if (!host || !host.isConnected) return;
      if (typeof host.showPopover !== "function") return;
      try {
        if (!host.hasAttribute("popover")) host.setAttribute("popover", "manual");
        if (!host.matches(":popover-open")) host.showPopover();
        this.onTopLayer = host.matches(":popover-open");
      } catch {
        this.onTopLayer = false;
        try {
          host.removeAttribute("popover");
        } catch {
        }
      }
    }
    /** 宿主被摘掉时接回去；还在文档里则保证它始终压在最后。 */
    reattach() {
      if (!this.host) return;
      const parent = document.body || document.documentElement;
      if (!this.host.isConnected) {
        parent.appendChild(this.host);
      } else {
        this.keepLast();
      }
      this.promote();
    }
    /**
     * 保持宿主是父节点的最后一个子元素。
     *
     * z-index 相同时，后插入的元素在上层。站点（尤其播放页）会不断往 body 追加浮层，
     * 后追加的就会把齿轮压住——表现同样是「看得见点不动」。挪到末尾即可盖回去。
     * 移动本身会触发一次观察回调，下一轮发现已在末尾就停手，不会自激。
     */
    keepLast() {
      const host = this.host;
      if (!host || !host.isConnected) return;
      const parent = host.parentNode;
      if (parent && parent.lastElementChild !== host) parent.appendChild(host);
    }
    /**
     * 处理落在我们 UI 上的事件。返回 true 表示"这个事件归我"，调用方应立刻
     * stopImmediatePropagation，防止站点的手势层/统计脚本再处理一遍。
     *
     * 注册放在 index.ts 启动的第一行，而不是这里——站点脚本可能在
     * document 刚建好时就注册了捕获监听，晚一步就永远收不到点击。
     */
    handleEvent(e) {
      if (!this.host) return false;
      const path = typeof e.composedPath === "function" ? e.composedPath() : [];
      if (path.indexOf(this.host) < 0) return false;
      if (e.type === "click") {
        if (Date.now() < this.suppressClickAt) return true;
        this.onClick(e);
        return true;
      }
      const first = path[0];
      if (e.type === "pointerdown") {
        const fab = this.fabEl();
        if (fab && (first === fab || fab.contains(first))) {
          this.beginDrag(e, fab);
          return true;
        }
      }
      if (first && /^(INPUT|SELECT|TEXTAREA|OPTION|LABEL)$/.test(first.tagName)) return false;
      return true;
    }
    fabEl() {
      var _a;
      return ((_a = this.root) == null ? void 0 : _a.querySelector(".fab")) || null;
    }
    /** 是否正在拖动。index.ts 的最早捕获层据此决定要不要接管 pointermove / up。 */
    isDragging() {
      return !!this.drag;
    }
    beginDrag(e, fab) {
      if (this.drag) this.handleDragEnd();
      if (typeof e.clientX !== "number" || typeof e.clientY !== "number") return;
      const r = fab.getBoundingClientRect();
      if (!r.width || !r.height) return;
      fab.style.left = Math.round(r.left) + "px";
      fab.style.top = Math.round(r.top) + "px";
      fab.style.right = "auto";
      fab.classList.add("dragging");
      this.drag = {
        pointerId: typeof e.pointerId === "number" ? e.pointerId : -1,
        offsetX: e.clientX - r.left,
        offsetY: e.clientY - r.top,
        startX: e.clientX,
        startY: e.clientY,
        moved: false
      };
    }
    /** 拖动中。返回 true 表示这次移动由我们消费，调用方应挡掉站点。 */
    handleDragMove(e) {
      const d = this.drag;
      if (!d) return false;
      if (d.pointerId >= 0 && typeof e.pointerId === "number" && e.pointerId !== d.pointerId) return false;
      if (typeof e.buttons === "number" && e.buttons === 0) {
        this.handleDragEnd();
        return true;
      }
      const fab = this.fabEl();
      if (!fab) return false;
      if (!d.moved) {
        if (Math.abs(e.clientX - d.startX) < 4 && Math.abs(e.clientY - d.startY) < 4) return true;
        d.moved = true;
      }
      const r = fab.getBoundingClientRect();
      const maxLeft = Math.max(4, window.innerWidth - r.width - 4);
      const maxTop = Math.max(4, window.innerHeight - r.height - 4);
      const left = Math.min(maxLeft, Math.max(4, e.clientX - d.offsetX));
      const top = Math.min(maxTop, Math.max(4, e.clientY - d.offsetY));
      fab.style.left = Math.round(left) + "px";
      fab.style.top = Math.round(top) + "px";
      return true;
    }
    handleDragEnd() {
      const d = this.drag;
      this.drag = null;
      const fab = this.fabEl();
      fab == null ? void 0 : fab.classList.remove("dragging");
      if (!d) return;
      if (!d.moved) return;
      this.suppressClickAt = Date.now() + 500;
      if (!fab) return;
      const r = fab.getBoundingClientRect();
      this.deps.onPatchConfig({ fabPosition: `${Math.round(r.left)},${Math.round(r.top)}` });
    }
    /**
     * 把按钮放到配置记录的位置（空 = 左上角），并夹在视口内。
     * 面板打开时按钮是 display:none，量不到尺寸，用 CSS 的 42 兜底。
     */
    applyFabPos() {
      const fab = this.fabEl();
      if (!fab || this.drag) return;
      const w = fab.offsetWidth || 42;
      const h = fab.offsetHeight || 42;
      let left = 10;
      let top = 12;
      const raw = String(this.deps.getSnapshot().config.fabPosition || "").trim();
      const m = /^(-?\d+)\s*,\s*(-?\d+)$/.exec(raw);
      if (m) {
        left = Number(m[1]);
        top = Number(m[2]);
      }
      left = Math.min(Math.max(4, left), Math.max(4, window.innerWidth - w - 4));
      top = Math.min(Math.max(4, top), Math.max(4, window.innerHeight - h - 4));
      fab.style.left = left + "px";
      fab.style.top = top + "px";
      fab.style.right = "auto";
    }
    /** 复位到左上角。 */
    resetFabPos() {
      this.drag = null;
      this.suppressClickAt = 0;
      const fab = this.fabEl();
      fab == null ? void 0 : fab.classList.remove("dragging");
      if (fab) {
        fab.style.left = "10px";
        fab.style.top = "12px";
        fab.style.right = "auto";
      }
      this.deps.onPatchConfig({ fabPosition: "" });
    }
    /**
     * missav 是 SPA，框架在路由切换时可能重建 body，把宿主元素一起清掉 ——
     * 表现就是「按钮全部消失，且再也点不回来」。这里盯着 html / body 的直接子节点，
     * 发现宿主不在文档里就自己接回去。只监听一层，不 subtree，避免整页 DOM 抖动带来的开销。
     */
    guardMount() {
      if (this.guard) return;
      const mo = new MutationObserver(() => {
        if (this.observedBody !== document.body) {
          mo.disconnect();
          this.observeTargets(mo);
        }
        this.reattach();
      });
      this.observeTargets(mo);
      this.guard = mo;
    }
    observeTargets(mo) {
      mo.observe(document.documentElement, { childList: true });
      this.observedBody = document.body;
      if (this.observedBody) mo.observe(this.observedBody, { childList: true });
    }
    destroy() {
      var _a, _b;
      (_a = this.guard) == null ? void 0 : _a.disconnect();
      this.guard = null;
      window.removeEventListener("resize", this.onViewportChange);
      window.removeEventListener("orientationchange", this.onViewportChange);
      this.drag = null;
      (_b = this.host) == null ? void 0 : _b.remove();
      this.host = null;
      this.root = null;
    }
    /** 面板是否处于打开状态（用于决定要不要显示 toast）。 */
    isOpen() {
      return this.open;
    }
    /**
     * 层级自检：真机上「齿轮点不动」时用它定位到底是被谁盖住了。
     * elementFromPoint 返回的不是宿主，就说明有站点元素压在上面。
     */
    uiDiag() {
      var _a;
      const out = {
        已进top_layer: this.onTopLayer,
        宿主层级: this.host ? getComputedStyle(this.host).zIndex : null,
        宿主仍在文档: !!this.host && this.host.isConnected
      };
      const fab = (_a = this.root) == null ? void 0 : _a.querySelector(".fab");
      if (!fab) {
        out.齿轮 = "未渲染";
        return out;
      }
      const r = fab.getBoundingClientRect();
      let cx;
      let cy;
      if (r.width && r.height) {
        out.齿轮位置 = [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)];
        cx = r.x + r.width / 2;
        cy = r.y + r.height / 2;
      } else {
        const left = parseFloat(fab.style.left) || 10;
        const top = parseFloat(fab.style.top) || 12;
        out.齿轮位置 = `隐藏（面板打开中，记录位置 ${Math.round(left)},${Math.round(top)} 42×42）`;
        cx = left + 21;
        cy = top + 21;
      }
      const el = document.elementFromPoint(cx, cy);
      out["齿轮坐标最上层"] = el ? el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") : "null";
      return out;
    }
    setOpen(open) {
      var _a;
      this.open = open;
      const wrap = (_a = this.root) == null ? void 0 : _a.querySelector(".wrap");
      if (wrap) wrap.classList.toggle("open", open);
      if (open) this.render();
    }
    toggle() {
      this.setOpen(!this.open);
    }
    /** 重绘。打开时才渲染内容，关闭状态下不做无谓的 DOM 操作。 */
    render() {
      var _a, _b;
      const snapshot2 = this.deps.getSnapshot();
      const wrap = (_a = this.root) == null ? void 0 : _a.querySelector(".wrap");
      if (!wrap) return;
      wrap.style.display = "";
      const fab = wrap.querySelector(".fab");
      fab.style.display = snapshot2.config.showFab ? "" : "none";
      this.applyFabPos();
      const body = wrap.querySelector('[data-el="body"]');
      const active = (_b = this.root) == null ? void 0 : _b.activeElement;
      if (active && (active.tagName === "INPUT" || active.tagName === "SELECT")) return;
      const scrollTop = body.scrollTop;
      body.innerHTML = this.bodyHtml(snapshot2);
      body.scrollTop = scrollTop;
    }
    bodyHtml(s) {
      const parts = [];
      if (s.message) {
        parts.push(`<div class="msg${s.messageError ? " err" : ""}">${esc(s.message)}</div>`);
      }
      parts.push(`<div class="sec" style="margin-top:0">脚本 ${s.scripts.length} 个</div>`);
      if (!s.scripts.length) {
        parts.push('<div class="empty">脚本库是空的。检查一下 build 时 scripts/ 目录有没有内容。</div>');
      }
      for (const script of s.scripts) {
        const running = s.running.includes(script.id);
        const originLabel = script.origin === "builtin" ? "内置" : script.origin === "remote" ? "远程" : "本地";
        const stateTag = script.lastError ? '<span class="tag err">执行报错</span>' : running ? '<span class="tag on">运行中</span>' : script.enabled ? '<span class="tag">未匹配</span>' : '<span class="tag off">已禁用</span>';
        parts.push(`
        <div class="card" data-card="${esc(script.id)}">
          <div class="row">
            <div class="name" title="${esc(script.meta.name)}">${esc(script.meta.name)}</div>
            <div class="sw${script.enabled ? " on" : ""}" data-act="toggleScript" data-id="${esc(script.id)}" role="switch" aria-checked="${script.enabled}"></div>
          </div>
          <div class="row" style="gap:6px;flex-wrap:wrap">
            <span class="tag">v${esc(script.meta.version)}</span>
            <span class="tag">${originLabel}</span>
            ${stateTag}
          </div>
          <div class="meta">${esc(script.meta.description || "（无描述）")}</div>
          <details>
            <summary>详情</summary>
            <div class="kv">匹配：${esc(script.meta.match.concat(script.meta.include).join(" · "))}</div>
            <div class="kv">权限：${esc(script.meta.grant.join(" · ") || "无")}</div>
            <div class="kv">执行时机：${esc(script.meta.runAt)}</div>
            <div class="kv">更新时间：${timeText(script.updatedAt)}</div>
            ${script.lastError ? `<div class="kv" style="color:#ff9d9d">最近错误：${esc(script.lastError)}</div>` : ""}
            <div class="row" style="margin-top:8px">
              ${script.previous ? `<button class="btn" data-act="rollback" data-id="${esc(script.id)}">回退到 v${esc(script.previous.version)}</button>` : ""}
              <button class="btn" data-act="clearData" data-id="${esc(script.id)}">清除脚本数据</button>
            </div>
          </details>
        </div>
      `);
      }
      parts.push(`
      <div class="row" style="margin-top:2px">
        <button class="btn" data-act="enableAll" style="flex:1">全部启用</button>
        <button class="btn" data-act="disableAll" style="flex:1">全部禁用</button>
      </div>
    `);
      if (s.menus.length) {
        parts.push('<div class="sec">脚本菜单</div>');
        for (const cmd of s.menus) {
          parts.push(`<button class="menu" data-act="runMenu" data-id="${esc(cmd.id)}">${esc(cmd.caption)}</button>`);
        }
      }
      const c = s.config;
      parts.push(`
      <div class="sec">设置</div>
      <div class="card">
        <div class="row">
          <div style="flex:1">
            <div class="name" style="font-size:12px">启用脚本</div>
            <div class="meta">总开关，关闭后不执行任何脚本</div>
          </div>
          <div class="sw${c.enabled ? " on" : ""}" data-act="cfgBool" data-key="enabled" role="switch"></div>
        </div>
        <div class="row">
          <div style="flex:1">
            <div class="name" style="font-size:12px">显示悬浮入口</div>
            <div class="meta">关掉后只能通过脚本菜单找回</div>
          </div>
          <div class="sw${c.showFab ? " on" : ""}" data-act="cfgBool" data-key="showFab" role="switch"></div>
        </div>
        <div class="row">
          <div style="flex:1">
            <div class="name" style="font-size:12px">悬浮入口位置</div>
            <div class="meta">按住齿轮拖到顺手的地方，位置会记住</div>
          </div>
          <button class="btn" data-act="resetFab">复位</button>
        </div>
      </div>

      <div class="card">
        <div class="row">
          <div style="flex:1">
            <div class="name" style="font-size:12px">拦截跨站跳转</div>
            <div class="meta">广告蒙层点了也不会把页面带走，已拦 ${s.adblock.count} 次</div>
          </div>
          <div class="sw${c.blockExternalNav ? " on" : ""}" data-act="cfgBool" data-key="blockExternalNav" role="switch"></div>
        </div>
        <div class="row">
          <div style="flex:1">
            <div class="name" style="font-size:12px">移除广告蒙层</div>
            <div class="meta">拦截时把触发它的全屏浮层一起藏掉</div>
          </div>
          <div class="sw${c.removeAdOverlay ? " on" : ""}" data-act="cfgBool" data-key="removeAdOverlay" role="switch"></div>
        </div>
        <div class="row">
          <div style="flex:1">
            <div class="name" style="font-size:12px">拦截时提示</div>
            <div class="meta">右下角弹一条「已阻止跳转」</div>
          </div>
          <div class="sw${c.notifyBlocked ? " on" : ""}" data-act="cfgBool" data-key="notifyBlocked" role="switch"></div>
        </div>

        <div class="field">额外放行域名</div>
        <input class="inp" data-el="allowHosts" value="${esc(c.allowHosts)}" placeholder="missav.ws, example.com" spellcheck="false" />
        <div class="hint">按后缀匹配，逗号分隔。当前站点及其子域、同主标签的镜像站已自动放行。</div>
        ${s.adblock.last ? `<div class="hint">最近拦截：${esc(s.adblock.last)}</div>` : ""}
      </div>

      <div class="sec">诊断报告</div>
      <div class="card">
        <div class="row">
          <div style="flex:1">
            <div class="name" style="font-size:12px">出问题时先跑这个</div>
            <div class="meta">环境 / 注入时机 / 原生能力 / 四条通道 / 真实请求 / 未捕获异常，一次拍全</div>
          </div>
          <button class="btn primary" data-act="runDiag" ${s.diagBusy ? "disabled" : ""}>${s.diagBusy ? "测试中…" : "开始"}</button>
        </div>
        ${s.diag.length ? `<div class="diag">${esc(s.diag.join("\n"))}</div>` : s.lastReport ? '<div class="hint">上次的报告还在本地，点「复制全部」可以直接取出来。</div>' : '<div class="hint">跑一次就能看出是哪一层被挡住了。</div>'}
        <div class="row" style="margin-top:8px;display:flex;gap:8px">
          <button class="btn" data-act="copyDiag" style="flex:1" ${s.diag.length || s.lastReport ? "" : "disabled"}>复制全部</button>
          <button class="btn" data-act="clearDiag" style="flex:1">清空</button>
        </div>
      </div>

      <div class="sec">在线字幕（不依赖壳权限）</div>
      <div class="card">
        <div class="hint" style="margin-top:0">
          字幕脚本取不到文件时用这里：搜索走中继，字幕由浏览器原生渲染，不需要站外给 CORS。
        </div>
        <div class="row" style="margin-top:8px;display:flex;gap:8px">
          <input class="inp" data-el="subKeyword" value="${esc(s.sub.keyword)}" placeholder="番号，如 SSIS-123" spellcheck="false" style="flex:1" />
          <button class="btn primary" data-act="subSearch" ${s.sub.busy ? "disabled" : ""}>${s.sub.busy ? "搜索中…" : "搜索"}</button>
        </div>
        ${s.sub.status ? `<div class="hint" style="color:${s.sub.isError ? "#ff9a9a" : "#9fd7b0"}">${esc(s.sub.status)}</div>` : ""}
        ${s.sub.hits.length ? `<div class="sub-list">${s.sub.hits.slice(0, 12).map(
        (hit, i) => `<button class="sub-hit" data-act="subAttach" data-idx="${i}">
                     <span class="sub-title">${esc(hit.title)}</span>
                     <span class="sub-meta">${esc(hit.source)}${hit.format ? " · " + esc(hit.format) : ""}${hit.lang ? " · " + esc(hit.lang) : ""}</span>
                   </button>`
      ).join("")}</div>` : ""}
        <div class="row" style="margin-top:8px;display:flex;gap:8px">
          <button class="btn" data-act="subDetach" style="flex:1">移除直挂</button>
          <button class="btn" data-act="subGuess" style="flex:1">用当前番号</button>
        </div>
        <div class="hint">轨道状态：${esc(s.sub.track)}</div>
      </div>

      <div class="card">
        <div class="field">Manifest 地址</div>
        <input class="inp" data-el="manifestUrl" value="${esc(c.manifestUrl)}" placeholder="https://example.com/missav-lite/update.json" spellcheck="false" />
        <div class="hint">留空则只用内置脚本。填了以后可远程更新脚本，不用重新打包 APK。</div>

        <div class="row" style="margin-top:10px">
          <div style="flex:1">
            <div class="name" style="font-size:12px">自动检查更新</div>
            <div class="meta">每 ${c.updateIntervalHours} 小时一次</div>
          </div>
          <div class="sw${c.autoUpdate ? " on" : ""}" data-act="cfgBool" data-key="autoUpdate" role="switch"></div>
        </div>

        <div class="field">检查间隔</div>
        <select class="sel" data-el="updateIntervalHours">
          ${[6, 12, 24, 48, 168].map((h) => `<option value="${h}"${h === c.updateIntervalHours ? " selected" : ""}>${h >= 168 ? "每周" : h + " 小时"}</option>`).join("")}
        </select>

        <button class="btn primary wide" data-act="checkUpdate" style="margin-top:10px" ${s.busy ? "disabled" : ""}>
          ${s.busy ? "正在检查…" : "立即检查更新"}
        </button>
        <div class="hint">上次检查：${timeText(s.lastCheck)}</div>

        <div class="field">CORS 中继（可选）</div>
        <input class="inp" data-el="corsProxy" value="${esc(c.corsProxy)}" placeholder="https://你的中继/?url={url}" spellcheck="false" />
        <div class="hint">字幕脚本要访问迅雷字幕和 SubtitleCat。如果直连被 CORS 挡住，填一个带 {url} 占位的中继地址，直连失败时会自动改走它。</div>
      </div>

      <div class="row">
        <button class="btn" data-act="reload" style="flex:1">刷新页面以使改动生效</button>
      </div>
      <div class="hint">启用 / 禁用脚本后，已注入的脚本不会自动退出。刷新一次最干净。</div>
    `);
      parts.push('<div class="sec">最近日志</div>');
      if (!s.logs.length) {
        parts.push('<div class="empty">暂无日志</div>');
      } else {
        const recent = s.logs.slice(-40).reverse();
        for (const line of recent) {
          parts.push(
            `<div class="logline ${esc(line.level)}">${clockText(line.time)} <b>${esc(line.scope)}</b> ${esc(line.message)}</div>`
          );
        }
      }
      return parts.join("");
    }
    onClick(e) {
      var _a;
      const path = typeof e.composedPath === "function" ? e.composedPath() : [];
      const origin = path[0] || e.target;
      const target = origin && origin.closest ? origin.closest("[data-act]") : null;
      if (!target) return;
      const act = target.dataset.act || "";
      const id = target.dataset.id || "";
      switch (act) {
        case "close":
          this.setOpen(false);
          break;
        case "toggle":
          this.toggle();
          break;
        case "resetFab":
          this.resetFabPos();
          break;
        case "toggleScript": {
          const snapshot2 = this.deps.getSnapshot();
          const script = snapshot2.scripts.find((s) => s.id === id);
          if (script) this.deps.onToggleScript(id, !script.enabled);
          break;
        }
        case "enableAll":
          this.deps.onToggleAll(true);
          break;
        case "disableAll":
          this.deps.onToggleAll(false);
          break;
        case "checkUpdate":
          this.deps.onCheckUpdate();
          break;
        case "rollback":
          this.deps.onRollback(id);
          break;
        case "clearData":
          this.deps.onClearData(id);
          break;
        case "runMenu":
          this.deps.onRunMenu(id);
          break;
        case "runDiag":
          this.deps.onRunDiag();
          break;
        case "copyDiag":
          this.copyDiag();
          break;
        case "clearDiag":
          this.deps.onClearLogs();
          break;
        case "subSearch": {
          const input = (_a = this.root) == null ? void 0 : _a.querySelector('[data-el="subKeyword"]');
          this.deps.onSubSearch((input ? input.value : "").trim());
          break;
        }
        case "subAttach":
          this.deps.onSubAttach(Number(target.dataset.idx || "0") || 0);
          break;
        case "subDetach":
          this.deps.onSubDetach();
          break;
        case "subGuess":
          this.deps.onSubSearch("");
          break;
        case "reload":
          this.deps.onReload();
          break;
        case "cfgBool": {
          const key = target.dataset.key;
          if (!key) break;
          const snapshot2 = this.deps.getSnapshot();
          const current = Boolean(snapshot2.config[key]);
          this.deps.onPatchConfig({ [key]: !current });
          break;
        }
        default:
          break;
      }
    }
    onChange(e) {
      const el = e.target;
      const key = el.dataset.el;
      if (!key) return;
      if (key === "manifestUrl") {
        this.deps.onPatchConfig({ manifestUrl: el.value.trim() });
      } else if (key === "corsProxy") {
        this.deps.onPatchConfig({ corsProxy: el.value.trim() });
      } else if (key === "allowHosts") {
        this.deps.onPatchConfig({ allowHosts: el.value.trim() });
      } else if (key === "updateIntervalHours") {
        this.deps.onPatchConfig({ updateIntervalHours: Number(el.value) || 24 });
      }
    }
    onInput(e) {
      const el = e.target;
      if (el.dataset.el === "manifestUrl" && el.value.length > 400) {
        el.value = el.value.slice(0, 400);
      }
    }
    /** 把诊断报告塞进剪贴板：真机上没法复制长文本，粘到聊天里是唯一的求助方式。 */
    copyDiag() {
      const snap = this.deps.getSnapshot();
      const text = snap.diag.length ? snap.diag.join("\n") : snap.lastReport;
      if (!text) {
        this.toast("还没有报告，先点「开始」", true);
        return;
      }
      const done = () => this.toast("已复制 " + text.length + " 字符，粘到聊天里即可");
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, () => this.toast("复制失败，请手动选中文本", true));
          return;
        }
      } catch {
      }
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.cssText = "position:fixed;opacity:0;top:0;left:0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
        done();
      } catch {
        this.toast("复制失败，请手动选中文本", true);
      }
    }
    toast(text, isError = false) {
      var _a;
      const wrap = (_a = this.root) == null ? void 0 : _a.querySelector(".wrap");
      if (!wrap) return;
      const el = document.createElement("div");
      el.textContent = text;
      el.style.cssText = "position:absolute;left:50%;bottom:76px;transform:translateX(-50%);max-width:88vw;padding:10px 14px;border-radius:10px;font-size:12px;line-height:1.5;pointer-events:none;background:" + (isError ? "rgba(120,40,40,.94)" : "rgba(28,34,48,.94)") + ";color:#fff;border:1px solid rgba(255,255,255,.16);box-shadow:0 8px 24px rgba(0,0,0,.4);text-align:center;opacity:0;transition:opacity .18s";
      wrap.appendChild(el);
      requestAnimationFrame(() => {
        el.style.opacity = "1";
      });
      setTimeout(() => {
        el.style.opacity = "0";
        setTimeout(() => el.remove(), 220);
      }, 2600);
    }
  };

  // src/subtitle-direct.ts
  var THUNDER_API = "https://api-shoulei-ssl.xunlei.com/oracle/subtitle?name=";
  function guessCode(href) {
    try {
      const path = new URL(href).pathname.replace(/\/+$/, "");
      const last = path.split("/").filter(Boolean).pop() || "";
      const cleaned = decodeURIComponent(last).replace(/\.(html?|php)$/i, "");
      const m = cleaned.match(/^(\d{0,4}[a-z]{2,8})[-_ ](\d{2,6})/i);
      return m ? (m[1] + "-" + m[2]).toUpperCase() : "";
    } catch {
      return "";
    }
  }
  function parseThunder(text) {
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error("接口返回的不是 JSON：" + text.slice(0, 60));
    }
    if (!data || data.code !== 0) throw new Error("接口 code=" + (data && data.code));
    const rows = Array.isArray(data.data) ? data.data : [];
    const seen = /* @__PURE__ */ new Set();
    const hits = [];
    for (const row of rows) {
      const url = String(row.url || "");
      if (!/^https?:\/\//i.test(url)) continue;
      const title = String(row.simple_name || row.name || row.extra_name || "迅雷字幕").trim();
      if (seen.has(title)) continue;
      seen.add(title);
      hits.push({
        title,
        url,
        source: "迅雷",
        format: String(row.ext || "").replace(/^\./, "") || "srt",
        lang: Array.isArray(row.languages) ? row.languages.filter(Boolean).join("/") : ""
      });
    }
    return hits;
  }
  async function searchSubtitles(keyword, proxy) {
    const code = String(keyword || "").trim();
    if (!code) return { ok: false, hits: [], channel: "", error: "先填番号" };
    const res = await fetchTextAnyChannel(THUNDER_API + encodeURIComponent(code), proxy);
    if (!res.ok) return { ok: false, hits: [], channel: "", error: res.error };
    try {
      const hits = parseThunder(res.text);
      return {
        ok: true,
        hits,
        channel: res.channel,
        error: hits.length ? "" : "接口通了，但这个番号下没有字幕（换一个候选番号或本地导入）"
      };
    } catch (err) {
      return { ok: false, hits: [], channel: res.channel, error: err instanceof Error ? err.message : String(err) };
    }
  }
  function findVideo(doc = document, depth = 2) {
    const own = doc.querySelector("video");
    if (own) return own;
    if (depth <= 0) return null;
    for (const frame of Array.from(doc.querySelectorAll("iframe"))) {
      try {
        const inner = frame.contentDocument;
        if (!inner) continue;
        const found = findVideo(inner, depth - 1);
        if (found) return found;
      } catch {
      }
    }
    return null;
  }
  var TRACK_ID = "pake-direct-track";
  function attachTrack(url, label) {
    const video = findVideo();
    if (!video) return { ok: false, message: "页面里没找到 <video>，先在站内点开视频" };
    detachTrack();
    let stripped = false;
    let blocked = false;
    if (video.hasAttribute("crossorigin")) {
      if (video.getAttribute("src")) blocked = true;
      else {
        video.removeAttribute("crossorigin");
        stripped = true;
      }
    }
    const track = document.createElement("track");
    track.id = TRACK_ID;
    track.kind = "subtitles";
    track.label = label.slice(0, 40) || "在线字幕";
    track.srclang = "zh";
    track.src = url;
    track.default = true;
    track.addEventListener("error", () => {
      track.dataset.state = "error";
    });
    track.addEventListener("load", () => {
      track.dataset.state = "loaded";
    });
    video.appendChild(track);
    const list = video.textTracks;
    for (let i = 0; i < list.length; i += 1) {
      const t = list[i];
      if (t && t.label === track.label) {
        try {
          t.mode = "showing";
        } catch {
        }
      }
    }
    const note = stripped ? "（已去掉播放器的 crossorigin）" : blocked ? "（播放器开了 crossorigin，可能加载失败）" : "";
    return { ok: true, message: "已直挂：" + track.label + note };
  }
  function detachTrack() {
    const video = findVideo();
    if (!video) return;
    for (const old of Array.from(video.querySelectorAll("#" + TRACK_ID))) old.remove();
    const list = video.textTracks;
    for (let i = list.length - 1; i >= 0; i -= 1) {
      const t = list[i];
      if (t && (t.label || "").indexOf("在线") === 0) {
        try {
          t.mode = "disabled";
        } catch {
        }
      }
    }
  }
  function trackState() {
    const video = findVideo();
    if (!video) return "无视频";
    const el = video.querySelector("#" + TRACK_ID);
    if (!el) return "未挂载";
    if (el.dataset.state === "error") return "加载失败（该 CDN 可能禁止外链）";
    if (el.dataset.state === "loaded") return "已加载";
    return "加载中";
  }

  // src/diagnostics.ts
  var DIAG_TARGET = "https://api-shoulei-ssl.xunlei.com/oracle/subtitle?name=SSIS-001";
  function safe(fn, fallback) {
    try {
      return fn();
    } catch (err) {
      return fallback + "（" + String(err).slice(0, 60) + "）";
    }
  }
  function storageOk() {
    try {
      const k = "__pake_probe__";
      localStorage.setItem(k, "1");
      localStorage.removeItem(k);
      return "可写";
    } catch {
      return "不可写（无痕/配额满）";
    }
  }
  function evalOk() {
    try {
      new Function("return 1")();
      return "允许";
    } catch (err) {
      return "被 CSP 禁用（" + String(err.name || err) + "）";
    }
  }
  function parseUa(ua) {
    const chrome = /Chrome\/(\d+)/.exec(ua);
    const android = /Android\s([\d.]+)/.exec(ua);
    const model = /;\s([^;)]+)\sBuild\//.exec(ua);
    const parts = [];
    if (android) parts.push("Android " + android[1]);
    else if (/Mac OS X/.test(ua)) parts.push("macOS");
    else if (/Windows/.test(ua)) parts.push("Windows");
    if (model) parts.push(model[1].trim());
    parts.push("Chrome " + (chrome ? chrome[1] : "未知"));
    return parts.join(" · ");
  }
  function environmentReport(input) {
    const lines = [];
    const info = nativeChannelInfo();
    const ua = navigator.userAgent;
    lines.push("== 1. 构建 ==");
    lines.push("Loader v" + input.version + " · 打包于 " + input.buildTime);
    lines.push("", "== 2. 运行环境 ==");
    lines.push(parseUa(ua));
    lines.push("页面 " + location.origin + " · " + (window.top === window ? "顶层" : "iframe") + " · " + location.protocol);
    lines.push("UA " + ua.slice(0, 180));
    lines.push(
      "视口 " + window.innerWidth + "x" + window.innerHeight + " @" + (window.devicePixelRatio || 1) + "x · 屏幕 " + screen.width + "x" + screen.height
    );
    lines.push(
      "语言 " + navigator.language + " · 时区 " + safe(() => Intl.DateTimeFormat().resolvedOptions().timeZone, "未知")
    );
    lines.push("页面标题 " + (document.title || "(空)").slice(0, 60));
    lines.push("", "== 3. 注入时机 ==");
    lines.push("注入时 readyState=" + input.readyStateAtInject + " · performance.now()=" + input.injectAt + "ms");
    lines.push("启动至今 " + Math.round(Date.now() - input.startedAt) + "ms · 运行版本 " + input.version);
    if (input.injectAt > 3e3) {
      lines.push("！注入偏晚（>3s）：脚本会错过页面的早期事件，倍速/字幕可能需要刷新一次才生效");
    }
    lines.push("", "== 4. 原生能力 ==");
    lines.push(
      "__TAURI__ " + (info.tauri ? "有" : "无") + " · __TAURI__.http.fetch " + (info.globalTauri ? "有" : "无") + " · __TAURI_INTERNALS__ " + (info.ipc ? "有" : "无") + " · window.ipc " + (info.postMessage ? "有" : "无")
    );
    lines.push("INTERNALS.metadata " + ipcMetadata());
    lines.push(
      "环境能力 popover=" + ("showPopover" in HTMLElement.prototype ? "支持" : "不支持") + " · eval=" + evalOk() + " · localStorage=" + storageOk() + " · clipboard=" + (navigator.clipboard ? "有" : "无")
    );
    lines.push("", "== 5. 配置 ==");
    const c = input.config;
    lines.push(
      "总开关 " + (c.enabled ? "开" : "关") + " · 悬浮入口 " + (c.showFab ? "显示" : "隐藏") + " · 位置 " + (c.fabPosition || "默认左上") + " · Manifest " + (c.manifestUrl ? "已配" : "未配")
    );
    lines.push(
      "CORS 中继 " + (input.proxy ? input.proxy.slice(0, 90) : "未配置") + " · 拦外站跳转 " + (c.blockExternalNav ? "开" : "关") + " · 去广告蒙层 " + (c.removeAdOverlay ? "开" : "关")
    );
    lines.push("", "== 6. 脚本 ==");
    if (!input.scripts.length) {
      lines.push("（库里没有脚本，注入链路可能没跑起来）");
    }
    for (const s of input.scripts) {
      lines.push(
        s.name + " v" + s.version + " · " + (s.enabled ? "启用" : "停用") + " · " + (s.running ? "已运行" : "未运行") + (s.lastRunAt ? " · 上次 " + new Date(s.lastRunAt).toLocaleTimeString() : "") + (s.lastError ? "\n    ！错误：" + s.lastError.slice(0, 200) : "")
      );
    }
    lines.push("", "== 7. 界面 ==");
    lines.push("UI " + safe(() => JSON.stringify(input.uiInfo()).slice(0, 220), "读取失败"));
    const ad = input.adblock();
    lines.push("广告拦截 已拦 " + ad.count + " 次 · 最近 " + (ad.last ? ad.last.slice(0, 90) : "无"));
    return lines;
  }
  function channelVerdict(traces) {
    const find = (key) => traces.find((t) => t.channel.includes(key));
    const ipcHttp = find("2 IPC");
    const ipcAlive = find("IPC存活");
    const direct = find("3 直连");
    const proxy = find("4 中继");
    const builtin = find("5 内置中继");
    const out = [];
    const ipcAliveDetail = ipcAlive ? ipcAlive.detail : "";
    const builtinOk = !!builtin && builtin.ok;
    if (!ipcHttp || /不存在/.test(ipcHttp.detail)) {
      out.push("判定：远程页面里没有 __TAURI_INTERNALS__ —— IPC 管道根本没铺到这一层。");
      out.push(
        builtinOk ? "下一步：不用配任何东西，「在线字幕」可以直接用（搜索走内置中继）；字幕文件由原生轨道渲染。" : "下一步：在 ⚙ 里配 CORS 中继（改配置即可，不用改代码）。"
      );
    } else if (ipcHttp.ok) {
      out.push("判定：IPC 发请求成功，网络层是通的。问题在脚本解析响应，不在网络。");
      out.push("下一步：把这整段发我，我看「脚本」和「异常」两段。");
    } else if (ipcAlive && ipcAlive.ok) {
      out.push("判定：IPC 活着（core 命令能调），只有 http 命令被挡 —— 是 capability 限制。");
      out.push(
        builtinOk ? "下一步：搜索已经能靠内置中继走通；要彻底修好得改 fork 的 capabilities，放行 http:allow-fetch。" : "下一步：改 fork 的 capabilities，放行 http:allow-fetch 后重新打包；或先用中继。"
      );
    } else if (/not allowed|not_allowed|denied|permission/i.test(ipcAliveDetail)) {
      out.push("判定：IPC 在，但调用被 ACL 拒绝（remote 白名单或命令权限没配）。");
      out.push("下一步：在 capability 里给 remote.urls 加本页 origin，并放行 http:* 。");
    } else if (/not found|not_found|unknown command|doesn't exist/i.test(ipcAliveDetail)) {
      out.push("判定：IPC 通道在，但命令没注册 —— 壳里可能没有这个插件。");
      out.push("下一步：换中继最省事；要根治得自己 fork 编译。");
    } else {
      out.push("判定：IPC 存在但整体不可用（见 IPC存活 那一行原文）。");
      out.push("下一步：先配中继保证功能可用，再按原文定位。");
    }
    if (direct && direct.ok) {
      out.push("补注：直连也通了，说明接口现在会回 CORS 头 —— 中继其实可以去掉。");
    }
    if (proxy && proxy.ok) {
      out.push("补注：中继是通的，功能应该已经恢复；若仍失败就是脚本侧问题。");
    }
    if (proxy && !proxy.ok && !/未配置/.test(proxy.detail)) {
      out.push("补注：中继配置了但不通，检查地址模板是否含 {url} 且 Worker 已部署。");
    }
    if (builtin && !builtin.ok) {
      out.push("补注：内置中继不通（" + builtin.detail.slice(0, 60) + "），这条兜底也用不了。");
    }
    return out;
  }
  async function channelReport(input) {
    const lines = [];
    lines.push("", "== 8. 通道探测 ==");
    lines.push("目标 " + DIAG_TARGET);
    let traces = [];
    try {
      traces = await probeTarget(DIAG_TARGET, input.proxy);
      for (const t of traces) {
        lines.push(
          (t.ok ? " OK  " : " 失败 ") + t.channel + " · " + t.detail + (t.ms !== void 0 ? " · " + t.ms + "ms" : "")
        );
      }
    } catch (err) {
      lines.push("探测过程本身崩了：" + describeError(err));
    }
    if (traces.length) {
      lines.push("");
      for (const line of channelVerdict(traces)) lines.push(line);
    }
    lines.push("", "== 9. 脚本真实请求（最近 " + getRequestLog().length + " 条）==");
    const reqs = getRequestLog();
    if (!reqs.length) lines.push("（还没发过请求：可能是没点搜索，或脚本压根没跑起来）");
    for (const r of reqs.slice(-8)) {
      lines.push(
        new Date(r.time).toLocaleTimeString() + " " + (r.ok ? "OK" : "失败") + " " + r.status + " · " + r.ms + "ms · " + r.url.slice(0, 80)
      );
      lines.push("    通道 " + (r.trace.map((t) => t.channel + (t.ok ? "✓" : "✗") + (t.ms !== void 0 ? "(" + t.ms + "ms)" : "")).join(" ") || "无"));
      if (!r.ok) {
        for (const t of r.trace) if (!t.ok) lines.push("    " + t.channel + ": " + t.detail.slice(0, 160));
      } else if (r.preview) {
        lines.push("    响应 " + r.preview.slice(0, 120));
      }
    }
    lines.push("", "== 10. 未捕获异常（最近 " + getErrorLog().length + " 条）==");
    const errs = getErrorLog();
    if (!errs.length) lines.push("（无）");
    for (const e of errs.slice(-10)) {
      lines.push(
        new Date(e.time).toLocaleTimeString() + " [" + e.kind + "] " + e.message.slice(0, 200) + (e.where ? "\n    @ " + e.where : "")
      );
    }
    return lines;
  }
  async function buildReport(input) {
    const head = environmentReport(input);
    const tail = await channelReport(input);
    return head.concat(tail).join("\n");
  }

  // src/updater.ts
  var LAST_CHECK_KEY = "lastUpdateCheck";
  var DOWNLOAD_HOST_ALLOWLIST = [
    "github.io",
    "githubusercontent.com",
    "cdn.jsdelivr.net",
    "pages.dev",
    "unpkg.com"
  ];
  function emptyResult() {
    return {
      ok: true,
      checkedAt: 0,
      installed: [],
      updated: [],
      upToDate: [],
      errors: [],
      skipped: []
    };
  }
  async function sha256Hex(text) {
    const bytes = new TextEncoder().encode(text);
    if (!globalThis.crypto || !crypto.subtle) {
      throw new Error("当前环境不支持 crypto.subtle，无法校验脚本摘要");
    }
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  function hostAllowed2(target, manifestUrl) {
    let u;
    let base;
    try {
      u = new URL(target);
      base = new URL(manifestUrl);
    } catch {
      return false;
    }
    if (u.protocol !== "https:" && u.protocol !== "http:") return false;
    if (u.hostname === base.hostname) return true;
    return DOWNLOAD_HOST_ALLOWLIST.some((h) => u.hostname === h || u.hostname.endsWith("." + h));
  }
  function validateManifest(raw) {
    const obj = raw;
    if (!obj || typeof obj !== "object") throw new Error("Manifest 不是 JSON 对象");
    if (!Array.isArray(obj.scripts)) throw new Error("Manifest 缺少 scripts 数组");
    const scripts = [];
    for (const item of obj.scripts) {
      if (!item || typeof item !== "object") continue;
      const id = String(item.id || "").trim();
      const version = String(item.version || "").trim();
      const url = String(item.url || "").trim();
      const sha256 = String(item.sha256 || "").trim().toLowerCase();
      if (!id || !version || !url) continue;
      if (!/^[0-9a-f]{64}$/.test(sha256)) {
        throw new Error(`脚本 ${id} 的 sha256 格式不正确`);
      }
      scripts.push({ ...item, id, version, url, sha256 });
    }
    return { ...obj, scripts };
  }
  async function verifySignature(rawText, signatureBase64, publicKeyBase64) {
    if (!globalThis.crypto || !crypto.subtle) throw new Error("当前环境不支持 WebCrypto");
    const b64ToBuffer = (b64) => {
      const bin = atob(b64.trim());
      const out = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
      return out.buffer;
    };
    let key;
    try {
      key = await crypto.subtle.importKey(
        "raw",
        b64ToBuffer(publicKeyBase64),
        { name: "Ed25519" },
        false,
        ["verify"]
      );
    } catch (err) {
      throw new Error("无法导入签名公钥（当前 WebView 可能不支持 Ed25519）：" + describeError(err));
    }
    const ok = await crypto.subtle.verify(
      { name: "Ed25519" },
      key,
      b64ToBuffer(signatureBase64),
      new TextEncoder().encode(rawText)
    );
    if (!ok) throw new Error("Manifest 签名校验失败，拒绝本次更新");
  }
  async function fetchText(url, timeoutMs = 15e3) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, {
        method: "GET",
        cache: "no-store",
        credentials: "omit",
        signal: controller.signal
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      return await res.text();
    } finally {
      clearTimeout(timer);
    }
  }
  async function checkForUpdates(opts) {
    const result = emptyResult();
    result.checkedAt = Date.now();
    const { scripts, config } = opts;
    if (!config.manifestUrl) {
      result.ok = false;
      result.errors.push("未配置 Manifest 地址");
      return { scripts, result };
    }
    let rawText;
    try {
      rawText = await fetchText(config.manifestUrl);
    } catch (err) {
      result.ok = false;
      result.errors.push("拉取 Manifest 失败：" + describeError(err));
      log("warn", "loader", result.errors[0]);
      return { scripts, result };
    }
    if (config.verifySignature) {
      if (!opts.publicKeyBase64) {
        result.ok = false;
        result.errors.push("已开启签名校验，但 APK 内未内置公钥");
        return { scripts, result };
      }
      try {
        const sigUrl = new URL("update.json.sig", config.manifestUrl).toString();
        const sig = (await fetchText(sigUrl)).trim();
        await verifySignature(rawText, sig, opts.publicKeyBase64);
      } catch (err) {
        result.ok = false;
        result.errors.push(describeError(err));
        log("error", "loader", "签名校验未通过：" + describeError(err));
        return { scripts, result };
      }
    }
    let manifest;
    try {
      manifest = validateManifest(JSON.parse(rawText));
    } catch (err) {
      result.ok = false;
      result.errors.push("Manifest 格式错误：" + describeError(err));
      return { scripts, result };
    }
    if (manifest.minLoaderVersion && compareVersion(opts.loaderVersion, manifest.minLoaderVersion) < 0) {
      result.errors.push(`Loader 版本过低（需要 ≥ ${manifest.minLoaderVersion}），请更新 APK`);
    }
    const next = scripts.map((s) => ({ ...s }));
    const byId = new Map(next.map((s) => [s.id, s]));
    for (const entry of manifest.scripts) {
      const local = byId.get(entry.id);
      if (local && compareVersion(entry.version, local.meta.version) <= 0) {
        result.upToDate.push(entry.id);
        continue;
      }
      if (!hostAllowed2(entry.url, config.manifestUrl)) {
        result.errors.push(`${entry.id}：下载地址不在允许的域名内（${entry.url}）`);
        continue;
      }
      try {
        const source = await fetchText(entry.url, 2e4);
        const digest = await sha256Hex(source);
        if (digest !== entry.sha256.toLowerCase()) {
          result.errors.push(`${entry.id}：SHA-256 不匹配，已拒绝安装`);
          log("error", entry.id, "SHA-256 不匹配，保留原版本");
          continue;
        }
        const meta = parseMetadata(source, entry.name || entry.id);
        const now = Date.now();
        if (!local) {
          const record = {
            id: entry.id,
            meta,
            source,
            enabled: entry.enabledByDefault !== false,
            origin: "remote",
            installedAt: now,
            updatedAt: now
          };
          next.push(record);
          byId.set(entry.id, record);
          result.installed.push(entry.id);
          log("update", entry.id, `已安装 v${meta.version}`);
        } else {
          const index = next.findIndex((s) => s.id === entry.id);
          next[index] = {
            ...local,
            meta,
            source,
            updatedAt: now,
            // 用户手动关掉的脚本，更新后依然是关闭状态。
            enabled: local.enabled,
            origin: local.origin === "builtin" ? "builtin" : "remote",
            previous: local.previous && local.meta.version === local.previous.version ? local.previous : { version: local.meta.version, source: local.source, updatedAt: local.updatedAt },
            lastError: void 0
          };
          result.updated.push(entry.id);
          log("update", entry.id, `已更新 ${local.meta.version} → ${meta.version}`);
        }
      } catch (err) {
        result.errors.push(`${entry.id}：${describeError(err)}`);
        log("error", entry.id, "更新失败：" + describeError(err));
      }
    }
    result.ok = result.errors.length === 0;
    return { scripts: next, result };
  }
  function rollbackScript(scripts, id) {
    const index = scripts.findIndex((s) => s.id === id);
    if (index < 0) return { scripts, ok: false };
    const target = scripts[index];
    if (!target.previous) return { scripts, ok: false };
    let meta;
    try {
      meta = parseMetadata(target.previous.source, target.meta.name);
    } catch {
      meta = { ...target.meta, version: target.previous.version };
    }
    const next = scripts.slice();
    next[index] = {
      ...target,
      source: target.previous.source,
      meta,
      updatedAt: Date.now(),
      previous: void 0,
      lastError: void 0
    };
    log("update", id, `已回退到 v${target.previous.version}`);
    return { scripts: next, ok: true };
  }
  async function readLastCheck() {
    try {
      const raw = localStorage.getItem("__pake_" + LAST_CHECK_KEY);
      return raw ? Number(raw) || 0 : 0;
    } catch {
      return 0;
    }
  }
  async function writeLastCheck(time) {
    try {
      localStorage.setItem("__pake_" + LAST_CHECK_KEY, String(time));
    } catch {
    }
  }

  // src/index.ts
  var BUILD_TIME = true ? "2026-11-28 13:03:16Z" : "未注入";
  var INJECT_AT = Math.round(performance.now());
  var READY_STATE_AT_INJECT = document.readyState;
  var LOADER_VERSION = "1.0.7";
  var SCRIPTS_KEY = "scripts";
  var BOOT_FLAG = "__PAKE_USERSCRIPT_LOADER__";
  var state = {
    scripts: [],
    config: { ...DEFAULT_CONFIG },
    running: /* @__PURE__ */ new Map(),
    menus: /* @__PURE__ */ new Map(),
    logs: [],
    lastCheck: 0,
    busy: false,
    message: "",
    messageError: false,
    diag: [],
    diagBusy: false,
    sub: { keyword: "", busy: false, hits: [], status: "", isError: false },
    startedAt: Date.now()
  };
  var ui = null;
  var currentUrl = "";
  var lastAdToastAt = 0;
  var lastFailToastAt = 0;
  function onAdBlocked(kind, url) {
    log("warn", "adblock", `已拦截${kind}：${url}`);
    if (!state.config.notifyBlocked) return;
    const now = Date.now();
    if (now - lastAdToastAt < 1500) return;
    lastAdToastAt = now;
    let host = url;
    try {
      host = new URL(url).hostname;
    } catch {
    }
    ui == null ? void 0 : ui.toast("已阻止跳转：" + host, true);
  }
  function setMessage(text, isError = false) {
    state.message = text;
    state.messageError = isError;
    ui == null ? void 0 : ui.render();
  }
  function snapshot() {
    return {
      scripts: state.scripts,
      config: state.config,
      running: [...state.running.keys()],
      menus: [...state.menus.values()],
      logs: state.logs,
      lastCheck: state.lastCheck,
      busy: state.busy,
      message: state.message,
      messageError: state.messageError,
      adblock: adBlockStats(),
      diag: state.diag,
      diagBusy: state.diagBusy,
      sub: { ...state.sub, track: trackState() },
      // 只在本次还没跑过报告时读盘，避免每次 render 都翻 localStorage。
      lastReport: state.diag.length ? "" : loadLastReport()
    };
  }
  function mergeBuiltins(scripts) {
    const next = scripts.slice();
    const added = [];
    const bumped = [];
    for (const builtin of BUILTIN_SCRIPTS) {
      let meta;
      try {
        meta = parseMetadata(builtin.source, builtin.fileName);
      } catch (err) {
        log("error", "loader", `内置脚本 ${builtin.fileName} 解析失败：${describeError(err)}`);
        continue;
      }
      const id = scriptIdOf(meta, builtin.fileName);
      const index = next.findIndex((s) => s.id === id);
      const now = Date.now();
      if (index < 0) {
        next.push({
          id,
          meta,
          source: builtin.source,
          enabled: true,
          origin: "builtin",
          installedAt: now,
          updatedAt: now
        });
        added.push(id);
        continue;
      }
      const local = next[index];
      if (local.origin === "builtin" && compareVersion(meta.version, local.meta.version) > 0) {
        next[index] = { ...local, meta, source: builtin.source, updatedAt: now };
        bumped.push(id);
      }
    }
    return { scripts: next, added, bumped };
  }
  async function persistScripts() {
    await kvSet(SCRIPTS_KEY, state.scripts);
  }
  async function loadScripts() {
    const stored = await kvGet(SCRIPTS_KEY);
    const base = Array.isArray(stored) ? stored : [];
    const merged = mergeBuiltins(base);
    state.scripts = merged.scripts;
    if (merged.added.length) log("info", "loader", "已安装内置脚本：" + merged.added.join(", "));
    if (merged.bumped.length) log("info", "loader", "内置脚本已更新：" + merged.bumped.join(", "));
    if (merged.added.length || merged.bumped.length) await persistScripts();
  }
  function makeContext(record) {
    return {
      script: record,
      loaderVersion: LOADER_VERSION,
      corsProxy: () => state.config.corsProxy,
      registerMenu: (cmd) => {
        state.menus.set(cmd.id, cmd);
        ui == null ? void 0 : ui.render();
      },
      unregisterMenu: (id) => {
        state.menus.delete(id);
        ui == null ? void 0 : ui.render();
      },
      cleanupStyles: () => void 0,
      toast: (text, isError = false) => ui == null ? void 0 : ui.toast(text, isError),
      report: (level, scope, message) => log(level, scope, message),
      // 脚本里的 onerror 只有一个笼统的「网络请求失败」，这里补一条能看清死在哪层的提示。
      // 连点搜索时别刷屏，6 秒内只提示一次。
      onRequestFail: (summary, kind) => {
        const now = Date.now();
        if (now - lastFailToastAt < 6e3) return;
        lastFailToastAt = now;
        ui == null ? void 0 : ui.toast(
          kind === "binary" ? "字幕文件取不到（跨域）：去 ⚙ →「在线字幕」点一条直挂" : "请求失败：" + summary + "，去设置里点「网络自检」",
          true
        );
      }
    };
  }
  function runMatchingScripts(reason) {
    if (!state.config.enabled) return;
    const href = location.href;
    for (const record of state.scripts) {
      if (!record.enabled) continue;
      if (state.running.has(record.id)) continue;
      if (!matchesUrl(record.meta, href)) continue;
      const running = runScript(record, makeContext(record));
      state.running.set(record.id, running);
      record.lastRunAt = Date.now();
      if (!record.lastError) delete record.lastError;
    }
    if (reason === "route") {
      log("info", "loader", "路由变化，已检查未运行的脚本");
    }
    ui == null ? void 0 : ui.render();
  }
  function stopScript(id) {
    const running = state.running.get(id);
    if (!running) return;
    try {
      running.dispose();
    } catch (err) {
      log("warn", id, "清理资源时出错：" + describeError(err));
    }
    state.running.delete(id);
  }
  function installRouteObserver() {
    currentUrl = location.href;
    let timer;
    const fire = () => {
      if (location.href === currentUrl) return;
      currentUrl = location.href;
      if (timer !== void 0) clearTimeout(timer);
      timer = window.setTimeout(() => runMatchingScripts("route"), 300);
    };
    for (const method of ["pushState", "replaceState"]) {
      const original = history[method];
      if (typeof original !== "function") continue;
      history[method] = function patched(...args) {
        const result = original.apply(this, args);
        fire();
        return result;
      };
    }
    window.addEventListener("popstate", fire);
    window.addEventListener("hashchange", fire);
  }
  async function patchConfig(patch) {
    if (patch.manifestUrl !== void 0 && !isAcceptableManifestUrl(patch.manifestUrl)) {
      setMessage("更新地址必须是 http(s) 链接", true);
      return;
    }
    state.config = await saveConfig({ ...state.config, ...patch });
    setMessage("");
    ui == null ? void 0 : ui.render();
  }
  function toggleScript(id, enabled) {
    const record = state.scripts.find((s) => s.id === id);
    if (!record) return;
    record.enabled = enabled;
    if (!enabled) {
      stopScript(id);
      const count = gmClearScript("");
      void count;
      setMessage(`已禁用「${record.meta.name}」，刷新页面可清除它在页面上留下的界面`, false);
    } else {
      setMessage(`已启用「${record.meta.name}」，刷新页面后生效`, false);
    }
    void persistScripts();
    ui == null ? void 0 : ui.render();
  }
  function toggleAll(enabled) {
    for (const record of state.scripts) {
      record.enabled = enabled;
      if (!enabled) stopScript(record.id);
    }
    void persistScripts();
    setMessage(enabled ? "已全部启用，刷新页面后生效" : "已全部禁用", false);
    ui == null ? void 0 : ui.render();
  }
  async function runUpdateCheck(manual) {
    if (state.busy) return;
    if (!state.config.manifestUrl) {
      if (manual) setMessage("先填一个 Manifest 地址", true);
      return;
    }
    state.busy = true;
    state.message = "正在检查更新…";
    state.messageError = false;
    ui == null ? void 0 : ui.render();
    let result = null;
    try {
      const checked = await checkForUpdates({
        scripts: state.scripts,
        config: state.config,
        loaderVersion: LOADER_VERSION,
        publicKeyBase64: MANIFEST_PUBLIC_KEY || void 0
      });
      state.scripts = checked.scripts;
      result = checked.result;
      await persistScripts();
    } catch (err) {
      state.busy = false;
      setMessage("检查更新失败：" + describeError(err), true);
      return;
    }
    state.busy = false;
    state.lastCheck = result.checkedAt;
    await writeLastCheck(result.checkedAt);
    const changed = result.installed.length + result.updated.length;
    if (result.errors.length) {
      setMessage(result.errors[0] + (result.errors.length > 1 ? ` 等 ${result.errors.length} 个问题` : ""), true);
    } else if (changed) {
      setMessage(
        `脚本已更新（新增 ${result.installed.length} / 更新 ${result.updated.length}），刷新页面后生效`,
        false
      );
    } else {
      setMessage(manual ? "已是最新版本" : "", false);
    }
    ui == null ? void 0 : ui.render();
  }
  function rollback(id) {
    const { scripts, ok } = rollbackScript(state.scripts, id);
    if (!ok) {
      setMessage("这个脚本没有可回退的旧版本", true);
      return;
    }
    state.scripts = scripts;
    stopScript(id);
    void persistScripts();
    setMessage("已回退，刷新页面后生效", false);
    ui == null ? void 0 : ui.render();
  }
  function clearScriptData(id) {
    const count = gmClearScript(id);
    const record = state.scripts.find((s) => s.id === id);
    setMessage(`已清除「${(record == null ? void 0 : record.meta.name) || id}」的 ${count} 项本地数据`, false);
    ui == null ? void 0 : ui.render();
  }
  function runMenu(id) {
    const cmd = state.menus.get(id);
    if (!cmd) return;
    try {
      cmd.run();
      setMessage("已执行：" + cmd.caption, false);
    } catch (err) {
      setMessage("菜单命令执行失败：" + describeError(err), true);
    }
  }
  function installEarlyCapture() {
    const onCapture = (e) => {
      if (!ui) return;
      if (e.type === "pointermove") {
        if (!ui.isDragging()) return;
        ui.handleDragMove(e);
        e.stopImmediatePropagation();
        return;
      }
      if (e.type === "pointerup" || e.type === "pointercancel") {
        if (!ui.isDragging()) return;
        ui.handleDragEnd();
        e.stopImmediatePropagation();
        return;
      }
      if (!ui.handleEvent(e)) return;
      e.stopImmediatePropagation();
    };
    for (const type of ["pointerdown", "touchstart", "click", "pointermove", "pointerup", "pointercancel"]) {
      window.addEventListener(type, onCapture, true);
    }
  }
  function diagInput() {
    return {
      version: LOADER_VERSION,
      buildTime: BUILD_TIME,
      config: state.config,
      scripts: state.scripts.map((s) => ({
        id: s.id,
        name: s.meta.name,
        version: s.meta.version,
        enabled: s.enabled,
        running: state.running.has(s.id),
        lastError: s.lastError,
        lastRunAt: s.lastRunAt
      })),
      startedAt: state.startedAt,
      injectAt: INJECT_AT,
      readyStateAtInject: READY_STATE_AT_INJECT,
      uiInfo: () => ui ? ui.uiDiag() : "未挂载",
      adblock: () => adBlockStats(),
      proxy: state.config.corsProxy
    };
  }
  var LAST_REPORT_KEY = "__pake_loader_last_report__";
  var cachedLastReport = "";
  function saveLastReport(text) {
    cachedLastReport = text;
    try {
      localStorage.setItem(LAST_REPORT_KEY, text.slice(0, 12e4));
    } catch {
    }
  }
  function loadLastReport() {
    if (cachedLastReport) return cachedLastReport;
    try {
      cachedLastReport = localStorage.getItem(LAST_REPORT_KEY) || "";
    } catch {
      cachedLastReport = "";
    }
    return cachedLastReport;
  }
  async function runDiagForUi() {
    if (state.diagBusy) return;
    state.diagBusy = true;
    const input = diagInput();
    const head = environmentReport(input);
    state.diag = head.concat(["", "正在探测通道（约 5 秒）…"]);
    ui == null ? void 0 : ui.render();
    try {
      const tail = await channelReport(input);
      state.diag = head.concat(tail);
      const text = state.diag.join("\n");
      saveLastReport(text);
      state.message = "报告已生成，点「复制全部」发我";
      state.messageError = false;
    } catch (err) {
      state.diag = head.concat(["", "自检失败：" + describeError(err)]);
      state.message = "自检失败：" + describeError(err).slice(0, 120);
      state.messageError = true;
    } finally {
      state.diagBusy = false;
      ui == null ? void 0 : ui.render();
    }
  }
  function whenDomReady(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn, { once: true });
    } else {
      fn();
    }
  }
  async function runSubSearch(keyword) {
    if (state.sub.busy) return;
    const word = String(keyword || guessCode(location.href) || "").trim();
    if (!word) {
      state.sub.status = "地址栏里没看出番号，手动填一个再搜";
      state.sub.isError = true;
      ui == null ? void 0 : ui.render();
      return;
    }
    state.sub.busy = true;
    state.sub.keyword = word;
    state.sub.hits = [];
    state.sub.status = "搜索中…（走中继可能要几秒）";
    state.sub.isError = false;
    ui == null ? void 0 : ui.render();
    try {
      const result = await searchSubtitles(keyword, state.config.corsProxy);
      state.sub.hits = result.hits;
      if (!result.ok) {
        state.sub.status = "搜索失败 · " + result.error;
        state.sub.isError = true;
      } else if (!result.hits.length) {
        state.sub.status = result.error;
        state.sub.isError = true;
      } else {
        state.sub.status = "经「" + result.channel + "」找到 " + result.hits.length + " 条，点一条直接挂上";
        state.sub.isError = false;
      }
      log(result.ok && result.hits.length ? "info" : "warn", "subtitle", "直挂搜索 " + keyword + " · " + state.sub.status);
    } catch (err) {
      state.sub.status = "搜索崩了：" + describeError(err);
      state.sub.isError = true;
    } finally {
      state.sub.busy = false;
      ui == null ? void 0 : ui.render();
    }
  }
  function runSubAttach(index) {
    const hit = state.sub.hits[index];
    if (!hit) return;
    const result = attachTrack(hit.url, "在线 " + hit.title);
    state.sub.status = result.message;
    state.sub.isError = !result.ok;
    log(result.ok ? "info" : "warn", "subtitle", "直挂 " + hit.title + " · " + result.message);
    ui == null ? void 0 : ui.render();
  }
  function runSubDetach() {
    detachTrack();
    state.sub.status = "已移除直挂轨道（重新挂载请再点一条）";
    state.sub.isError = false;
    ui == null ? void 0 : ui.render();
  }
  async function boot() {
    const w = window;
    if (w[BOOT_FLAG]) {
      log("warn", "loader", "检测到重复注入，已跳过");
      return;
    }
    w[BOOT_FLAG] = { version: LOADER_VERSION };
    installEarlyCapture();
    installErrorCapture();
    installAdBlock({ getConfig: () => state.config, onBlock: onAdBlocked });
    log(
      "info",
      "loader",
      `Loader v${LOADER_VERSION} 启动 @ ${location.host} · readyState=${READY_STATE_AT_INJECT} · 注入于 ${INJECT_AT}ms · 构建 ${BUILD_TIME}`
    );
    state.config = await loadConfig();
    state.lastCheck = await readLastCheck();
    await loadScripts();
    subscribeLogs((list) => {
      state.logs = list;
      if (ui == null ? void 0 : ui.isOpen()) ui.render();
    });
    state.logs = [];
    ui = new ManagerUI({
      loaderVersion: LOADER_VERSION,
      getSnapshot: snapshot,
      onToggleScript: toggleScript,
      onToggleAll: toggleAll,
      onPatchConfig: (patch) => void patchConfig(patch),
      onCheckUpdate: () => void runUpdateCheck(true),
      onRollback: rollback,
      onClearData: clearScriptData,
      onRunMenu: runMenu,
      onRunDiag: () => void runDiagForUi(),
      onSubSearch: (keyword) => void runSubSearch(keyword),
      onSubAttach: runSubAttach,
      onSubDetach: runSubDetach,
      onClearLogs: () => {
        clearLogs();
        clearErrorLog();
        state.diag = [];
        cachedLastReport = "";
        try {
          localStorage.removeItem(LAST_REPORT_KEY);
        } catch {
        }
        state.message = "日志与报告已清空";
        state.messageError = false;
        ui == null ? void 0 : ui.render();
      },
      onReload: () => location.reload(),
      onToast: (text, isError) => ui == null ? void 0 : ui.toast(text, isError)
    });
    whenDomReady(() => {
      ui == null ? void 0 : ui.mount();
      runMatchingScripts("boot");
      installRouteObserver();
      const due = state.config.autoUpdate && state.config.manifestUrl && Date.now() - state.lastCheck > state.config.updateIntervalHours * 3600 * 1e3;
      if (due) {
        window.setTimeout(() => void runUpdateCheck(false), 2500);
      }
    });
    const api = w[BOOT_FLAG];
    api.open = () => ui == null ? void 0 : ui.setOpen(true);
    api.close = () => ui == null ? void 0 : ui.setOpen(false);
    api.scripts = () => state.scripts.map((s) => ({
      id: s.id,
      name: s.meta.name,
      version: s.meta.version,
      enabled: s.enabled,
      running: state.running.has(s.id),
      lastError: s.lastError
    }));
    api.logs = () => state.logs.slice(-50);
    api.clearLogs = () => clearLogs();
    api.check = () => runUpdateCheck(true);
    api.version = LOADER_VERSION;
    api.adblock = () => adBlockStats();
    api.report = async () => {
      const text = await buildReport(diagInput());
      saveLastReport(text);
      return text;
    };
    api.diag = () => api.report();
    api.diagLines = async () => (await buildReport(diagInput())).split("\n");
    api.env = () => environmentReport(diagInput()).join("\n");
    api.logsText = () => exportLogText();
    api.buildTime = BUILD_TIME;
    api.subtitles = {
      search: async (keyword) => {
        const word = String(keyword || guessCode(location.href) || "").trim();
        const result = await searchSubtitles(word, state.config.corsProxy);
        state.sub.keyword = word;
        state.sub.hits = result.hits;
        state.sub.status = result.ok ? result.error || "找到 " + result.hits.length + " 条" : "失败 " + result.error;
        state.sub.isError = !result.ok || !result.hits.length;
        ui == null ? void 0 : ui.render();
        return state.sub;
      },
      attach: (index) => runSubAttach(index),
      detach: () => runSubDetach(),
      state: () => ({ ...state.sub, track: trackState() }),
      hits: () => state.sub.hits.slice()
    };
  }
  boot().catch((err) => {
    console.error("[PakeLoader] 启动失败：", err);
  });
})();

const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./skins-2Pxalh94.js","./rolldown-runtime-P3Pd_6ND.js","./soundtrack-CRKJvzzV.js","./three.core-Dw-abHNQ.js","./first-flight-DtGyUDOF.js","./first-flight-BE0FF2JM.css"])))=>i.map(i=>d[i]);
import{t as e}from"./index-CFmBk_aB.js";import{P as t,c as n,f as r,h as i,i as a,l as o,m as s,n as c,o as l,p as u,r as d,s as f,u as p,y as m}from"./soundtrack-CRKJvzzV.js";import{A as h,An as g,B as _,C as v,D as y,Dn as b,Dt as x,F as S,G as C,Hn as w,I as T,It as ee,Jn as te,Jt as E,K as D,L as ne,Mn as re,N as ie,Nt as ae,Pt as oe,Tn as se,V as ce,Vn as le,Vt as O,X as ue,Yn as de,Z as fe,_n as pe,b as me,c as he,d as ge,er as _e,g as ve,gr as k,hr as A,j as ye,l as be,lt as xe,mr as Se,o as Ce,or as we,pr as Te,q as Ee,sr as De,st as Oe,ur as ke,vt as Ae,w as je,yr as Me,yt as j,z as Ne,zn as Pe}from"./three.core-Dw-abHNQ.js";import{a as Fe,f as Ie,g as Le,r as Re}from"./ui-E9XFMgyH.js";import{B as ze,C as Be,D as Ve,E as He,F as Ue,G as We,I as Ge,J as Ke,L as qe,M as Je,N as Ye,O as Xe,P as Ze,Q as Qe,R as $e,T as M,W as et,X as tt,Y as nt,Z as rt,_ as N,b as it,d as at,g as P,h as ot,i as st,j as ct,k as lt,l as ut,o as dt,p as ft,v as pt,y as mt,z as ht}from"./first-flight-DtGyUDOF.js";import{$ as gt,A as _t,C as vt,E as yt,G as bt,H as xt,I as St,J as Ct,L as wt,O as Tt,Q as Et,S as Dt,U as Ot,V as kt,W as At,Y as jt,a as Mt,b as Nt,c as Pt,et as Ft,i as It,it as Lt,j as Rt,n as zt,nt as Bt,o as Vt,q as Ht,r as Ut,rt as Wt,t as Gt,tt as Kt,w as qt,x as Jt,y as Yt,z as Xt}from"./hit-table-BpZgD9lm.js";import"./skins-2Pxalh94.js";var Zt=[[0xcafa4e,3391333,0xffffc0],[0xffb72e,0xcd4820,0xfff1ae],[6331647,4211133,0xbffeff],[0xffae23,0xe95127,0xfff7bd],[3471067,1473500,0xbaffdb],[2938879,1471194,0xd2ffff],[9828460,1088629,0xfff99b],[0xff4677,9179216,0xffdfbd],[0xff572b,0xa91e27,0xffe56a],[0xe5ff4b,6938144,0xffffd0]],Qt=[2.98,1.52,1.82,1.51,1.87,1.65,1.89,.88,1.81,1.94],$t=e=>P(e,0,1),F=e=>1-(1-$t(e))**3,I=e=>$t(e)**2*(3-2*$t(e)),en=e=>Math.abs(Math.sin(62.537*e+1.48)*4937)%1,L=e=>Math.sin(Math.PI*$t(e)),tn=Math.PI,nn=0xfffee9;function rn(e,t,n,r,i=1,a=0,o=6){if(t<0||t>=1)return;let s=Math.min(1,12*t)*(1-t)**.68*i,c=n*(.09+.91*F(t)),[l,u,d]=r;for(let r=0;r<3;r++){let i=a+2.0944*r+t*.43;e.band(i,2.15,c,o,Math.min(c*.78,n*.25*(1-t)),u,s*.27,0,3,22),e.band(i,2.08,c+1,o+1,Math.min(c*.63,n*.091*(1-t)+1),l,s*.79,0,4,19),e.band(i+.24,1.68,c+3,o+3,3.6,d,s*.99,0,1,16),e.band(i-.15,.7,c+8,o+1,2.6,nn,s*.8,0,0,10)}}function an(e,t,n,r,i,a=105,o=!1){let[s,c,l]=r;for(let r=0;r<i;r++){let i=(t-en(r+5)*.18)/(.53+.67*en(5*r+1));if(i<0||i>=1)continue;let u=r*2.4,d=7+4*i*(1-i)*a*(.21+en(r+7)*.98),f=(o?5:1.2)+(o?12:5)*en(91+r),p=n*(.05+(.43+en(r+32)*.8)*i),m=f*(1-i*i),h=e.polar(u+n*4e-4,p,d);o?(e.shard(h,m,m*1.46,u+i*6,r%3?0xad7956:0xe3a34d,5714240,.99,m*(i-.6)),e.shard(e.polar(u,p*.8,d*.53),m*.39,m*1.8,u,l,s,.82,m)):e.shard(h,m,m*(1.37+1.65*Math.abs(.53-i)),u,r%4?l:nn,r%3?s:c,.96,m*1.4*(1.3-i*2.42))}}function on(e,t,n,r){let[i,a,o]=r;rn(e,t/.63,n,r);for(let r=0;r<11;r++){let s=(t-.204*r)/.508;if(s<0||s>1)continue;let c=2.399*r+5.1*s,l=L(s)**.54*(r<4?1:.67),u=(r%3==2?117:81)*(r<5?1:.8),d=n*(.94-r%3*.14),f=r%2?1:-1;for(let[t,r,s,p]of[[1,-5,a,.46],[.78,0,i,.94],[.26,3,o,.98],[.08,5,nn,1]])e.ribbon(i=>{let a=c+i*3.71*f,o=L(i)**.67,s=u*(.24+i*.96)+r+31*Math.sin(2.7*a),l=d*(.66+.34*i);return[e.polar(a,l,s),e.polar(a,l-n*.265*t*o,s+31*t*o)]},s,l*p,36);e.band(c-1.86*f,1.56*f,d*.98,45,4,o,l,103,3)}for(let r=0;r<38;r++){let a=(t-.035*r)/1.06;if(a<=0||a>1)continue;let s=r*2.19+a*7;e.shard(e.polar(s,n*(.48+en(r)*.6),11+a*163),4*L(a),8,s,o,i,1-a*.6,6)}}function sn(e,t,n,r){let i=t-.34,[a,,o]=r;if(i<0){for(let r=0;r<4;r++)e.band(r*tn*.5+t*2,1.46,n*(1-.89*I(t/.35)),6,12,a,.86);e.glow(e.point(0,0,14),138,a,.62*F(t/.31))}else{rn(e,i/.68,n*1.15,r),rn(e,(i-.07)/.65,n*.86,r,.84,2,13);for(let t=0;t<13;t++){let r=t*2.401,s=i-t*.009;if(s<0||s>.62)continue;let c=L(s/.62)**.55,l=(41+87*en(18+t))*c,u=n*(.46+.34*en(9+t))*F(s/.17);e.shard(e.polar(r,u,l*.24),18*c,l*.66,r,a,9058593,.97,21*c),e.shard(e.polar(r,u-7,l*.45),5*c,l*.83,r,nn,o,.85,22*c)}an(e,i,n,r,37,159)}}function cn(e,t,n,r){let[i,a,o]=r;rn(e,t/.71,n,r);let s=F(t/.31);for(let r=0;r<3;r++)for(let c=0;c<14;c++){let l=(t-.041*r-c%5*.023)/1.42;if(l<=0||l>=1)continue;let u=F(l*4.7)*(1-I((l-.57)/.43)),d=(c+r%2*.5)*M/14+t*.29,f=43*u,p=s*n*(.91-r*r*.044),m=(30+r*62)*s+19*l,h=(t,i)=>{let a=Math.sin(t)*i;return e.polar(d+Math.cos(t)*i/n,p-r*a*.34,m+a)};for(let t=0;t<6;t++){let n=(t+.5)*M/6,r=n+M/6,s=h(n,f),c=h(r,f);e.tri(s,c,e.polar(d,p,m),t%3?i:a,.13*u),e.quad(s,c,h(r,f*.91),h(n,f*.91),o,u*.85)}}for(let r=0;r<6;r++)e.band(r*tn/3+1.6*t,.86,n*s*.74,5,8,0xffbc51,L(t/1.64),114,8);an(e,t*.87,n,r,25,126)}function ln(e,t,n,r){rn(e,t/.71,n*1.45,r);for(let n=0;n<4;n++){let i=n*tn/2+.435,a=(t-n*.056)/1.06;if(a<0||a>=1)continue;let o=F(a),s=L(a)**.5,c=e=>{let t=o-.56*(1-e);return[i+t*1.72,22+156*t,29+Math.sin(tn*t)*134]};for(let[t,n,i]of[[1,r[1],.7],[.54,r[0],.96],[.15,r[2],1]])e.ribbon(n=>{let[r,i,a]=c(n),o=t*L(n)*24*$t(i/20);return[e.polar(r,i,a),e.polar(r,i+o,a+o*.57)]},n,s*i);let[l,u,d]=c(1),f=e.polar(l,u,d);e.shard(f,8,12,l,r[2],r[0],s,9),e.glow(f,45,r[0],s*.47);for(let t=0;t<6;t++)e.band(i+t*tn/3+a,.91,63*o,7+24*a,7,r[2],s*.45,0,7,2)}an(e,t,n*1.45,r,36,89)}function un(e,t,n,r){let i=F(t/.52),a=L(t/1.75)**.65;rn(e,t/1.15,n,r);for(let o of[-1,1]){for(let t=0;t<2;t++){let n=(n,r)=>{let a=o*(.87+t*.75-.25*i+n*.37),s=(29+n*(t?156:202))*i;return e.polar(a+r*.21*L(n)**.55,s,49+n*(t?48:129)*i+r*19*L(n))};e.ribbon(e=>[n(e,-1),n(e,1)],r[0],a*.33,29);for(let t of[-1,1,0])e.ribbon(e=>[n(e,t),n(e,t+.079)],t===0?r[0]:r[2],a*.92);for(let t=2;t<10;t++)e.ribbon(e=>[n(t*.1+e*.077,e*2-1),n(t*.1+e*.077+.011,e*2-1)],nn,a*.67,6)}let s=t*3.84+o*tn/2;e.band(s,1.5,n*.985*i,7,9,r[2],a);for(let t=0;t<16;t++)e.band(s+t*.19,.028,n*.97*i,9,t%4==0?21:9,r[0],a,0,0,2,!1);for(let t=0;t<5;t++)e.band(s-t*.12,.116,n*i,8,n*.89*i,r[0],.075*a*(1-t/5),0,0,6,!1)}e.shard(e.point(0,0,78+i*40),29*a,49*a,t*4,r[2],560586,a),e.glow(e.point(0,0,98),158,r[0],a*.55)}function dn(e,t,n,r){let[i,a,o]=r;rn(e,t/.91,n,r),rn(e,(t-.19)/.86,n*.92,r,.78,-1,10);for(let r=0;r<12;r++){let s=(t-.16*en(r))/.99;if(s<=0||s>=1)continue;let c=t*.38+r*tn/6,l=L(s)**.7,u=n*(.14+.77*F(s/.86)),d=(63+124*en(38+r))*l,f=(t,n,r)=>{let i=L(t)**.66;return e.polar(c+t*.744+r,u-23*i+n*n*26*i,6+n*d*i*(.68+t*.58))};for(let[t,n,r,s]of[[0,.54,a,.49],[.54,.88,i,.73],[.88,.989,o,.9],[.989,1.05,nn,1]])e.ribbon(e=>[f(e,t,t*.263),f(e,n,n*.263)],r,s*l,17);for(let t=0;t<4;t++){let n=.21+t*.18;e.ribbon(e=>[f(n+.04*e,e*.93,.26*e),f(n+.013+.04*e,e*.93,.26*e)],o,l*.74,7)}let p=f(.6,1,.25);e.glow(p,49,i,l*.22)}for(let n=0;n<7;n++){let r=(t-.022*n)/.69;if(r<0||r>=1)continue;let a=L(r)*190,s=n*M/7+r;e.ribbon(t=>{let n=18+t*t*80*F(r),i=5+t*a;return[e.polar(s+t*.64,n,i),e.polar(s+t*.64+.57,n+17,i+6)]},n%2?i:o,(1-r)*.86,13)}an(e,t,n*1.21,r,82,192)}function fn(e,t,n,r){rn(e,t/.82,n,r);for(let i=0;i<16;i++){let a=(t-.12*en(i))/1.65;if(a<0||a>=1)continue;let o=i*M/16+t*.44,s=F(a/.31),c=(t,r)=>{let a=(i%2?.88:.58)*n*s,c=(i%2?88:146)*t*t*s+29*L(t)*s;return e.polar(o+r*L(t)*.27+t*.39,a*t,5+c+12*L(t)*r)},l=L(a)**.62;e.ribbon(e=>[c(e,-1),c(e,0)],r[1],.39*l),e.ribbon(e=>[c(e,1),c(e,0)],r[0],.54*l);for(let t of[-1,1])e.ribbon(e=>[c(e,t*.86),c(e,t)],r[2],l*.91);e.shard(c(.94,0),4*l,11*l,o,r[2],nn,l)}for(let i=0;i<29;i++){let a=(t-en(i)*.54)/1.31;if(a<0||a>1)continue;let o=e.polar(i*2.401+a,n*(.31+.57*en(i*9)),12+146*a);e.shard(o,4*L(a),9*L(a),i,nn,r[2],.92),i%3==0&&e.glow(o,34,r[0],L(a)*.72)}}function pn(e,t,n,r){let i=I((t-.058)/.193),a=1-I((t-.74)/.46),o=L((t-.245)/.183),s=i-.107*o,c=F(t/.174),[l,u,d]=r;if(rn(e,t/.72,n*1.28,r,.96,.28),rn(e,(t-.225)/.61,n*.89,r,.83,.7,14),a>0){for(let r of[-1,1]){let i=(t,i)=>{let l=L(t)**.74,u=(.27+.73*l)*(1-t**5),d=n*(.27+.64*l-t*t*.16)-s*n*(.09+.23*l+.34*t*t),f=n*(1.46*t-.78)+s*n*.21*t+i*7*l,p=(.56+c*.44)*(13+48*l+69*t*t+8*o+14*i*u);return e.point(f,r*(d-29*u*i),p*a)};for(let[t,n,r]of[[0,1,4002619],[.045,.94,u],[.09,.69,l],[.094,.19,d],[.59,.66,0xffbf89],[.739,.92,0xfb5273]])e.ribbon(e=>[i(e,t),i(e,n)],r,a,23);for(let t=0;t<5;t++){let n=.233+t*.121,r=i(n,.83),o=i(n+.086,.78),s=i(n+.086,1.45+(t%2?.37:0));e.tri(r,o,s,l,a),e.tri(r,i(n+.034,.86),s,d,a)}for(let i=0;i<3;i++){let a=(t-.016*i)/.47;if(a<=0||a>=1)continue;let o=L(a),s=n*(1.14-.14*i);e.band(r*(.29+a*.71),r*1.74,s,11,14*o,i===1?d:l,o*.75,41,6)}e.glow(i(.93,.3),56,d,a*(.48+.29*o))}if(t>.21&&t<.536){let n=L((t-.21)/.326)**.5;for(let t=0;t<8;t++){let r=t*tn/4+.32,i=(t%2?58:108)*n;e.tri(e.polar(r-.53,9,83),e.polar(r+.53,9,83),e.polar(r,i,106),t%2?l:d,n*.87)}e.glow(e.point(0,0,97),101,d,n*.76)}}an(e,t-.184,n*1.21,r,39,127)}function mn(e,t,n,r,i){if(i)return pn(e,t,n,r);let a=t/.86;if(a>=1)return;let o=F(a/.59),s=Math.min(1,(1-a)*2.4);for(let t of[-1,1]){let i=(r,i)=>{let s=t*(.34+r*2.5),c=8+L(r)*64*F(a/.32)+r*23;return e.polar(s+t*o*.62,n*(.24+.7*o)*(.98-.21*r)-i*21*L(r),c+i*17*L(r))};for(let[t,n,a]of[[0,1,r[1]],[0,.63,r[0]],[.06,.17,r[2]]])e.ribbon(e=>[i(e,t),i(e,n)],a,s,31);for(let t=2;t<10;t++){let n=t*.084;e.tri(i(n,1),i(n+.062,1),i(n+.09,2.1),r[2],s)}}}function hn(e,t,n,r){rn(e,t/.68,n*1.65,r),an(e,t,n*1.57,r,18,105,!0);for(let i=0;i<8;i++){let a=(t-.14*en(i))/1.53;if(a<0||a>=1)continue;let o=i*tn*.25+.35,s=F(a*4.3)*(1-I((a-.5)*2)),c=(i%2?108:64)*s,l=n*(.86-.31*s);e.shard(e.polar(o,l,c*.4),17*s,c*.69,o,r[0],r[1],s,13*s),e.band(o,.64,l+5,6,6,r[2],s,c*1.48,11);for(let t=0;t<4;t++)e.shard(e.polar(o+t*.13,l,(a*1.6+t*.25)%1*162),3*s,9*s,o,nn,r[2],s,3)}}function gn(e,t,n,r){rn(e,t/.78,n,r);for(let i=0;i<11;i++){let a=(t-.074*en(313+i))/.69;if(a<0||a>=1)continue;let o=M*i/11+.21*en(i),s=101+117*en(115+i),c=L(a)**.78,l=(t,r)=>{let l=$t(a-.39*(1-t)),u=(.46*F(l)+l*.54)*n,d=c*L(t)*r*(.78+.43*en(i));return e.polar(o+.42*l,u+d,8+s*L(l)+d*1.21)};for(let[t,n]of[[21,r[1]],[14,r[0]],[5,r[2]]])e.ribbon(e=>[l(e,0),l(e,t)],n,.934*c,13);let u=l(1,0);e.shard(u,10*c,17*c,o,r[2],r[1],.93,13*c),i%2==0&&e.glow(u,47,r[0],c*.48)}rn(e,(t-.65)/.55,n,r,.73,.32);for(let i=0;i<38;i++){let a=i*2.4,o=n*(.18+.83*en(i)),s=(t-.8*en(73+i))/.82;if(s<0||s>1.23)continue;let c=t=>e.polar(a,o*(.69+.31*t),10+244*(1-t*t));if(s<1){let t=c(s),n=(i%4==0?10:6)*F(s*4);e.shard(t,n,n*1.74,a,r[2],r[0],.98,-2),i%3==0&&e.glow(t,33,r[0],.49*L(s));for(let i of[-1,1]){let a=c(Math.max(0,s-.23)),o=[t[0]+n*i,t[1]-n*.47*i,t[2]];e.tri(a,t,o,i===1?r[0]:r[1],.79)}}else{let t=(s-1)/.23;i%4==0&&e.glow(c(1),56,r[0],.58*L(t));for(let n=0;n<3;n++){let i=c(1);i[0]+=Math.cos(a+n*2.1)*t*35,i[1]+=Math.sin(a+n*2.1)*t*35,i[2]+=L(t)*37,e.shard(i,5*(1-t),13*(1-t),a+n*2.1,r[2],r[1],.94,6)}}}for(let r=0;r<6;r++){let i=t/1.7;i>=1||e.band(tn*r/3+i*1.7,1.17,n*.83*F(i*4),48+135*F(i*3),23,0x9980d2,L(i)*.37,16,24)}}var _n=[on,sn,cn,ln,un,dn,fn,mn,hn,gn];function vn(e,t,n,r){let i=t.id,a=Zt[i];e.origin(t.x,t.y,t.angle||0,0,r?1:t.enemy?.87:.58);let o=n-(i===1?.34:0);if(o>=0&&o<.4){let t=1-o/.4;e.glow(e.point(0,0,40),182,a[0],.8*t),e.glow(e.point(0,0,41),72,nn,.71*t)}_n[i](e,n,t.radius,a,t.caught)}var yn=0xfffee6,bn=2166577,xn=e=>Math.abs(Math.sin(e*391.137+578.29)*38579.11)%1,Sn=e=>Math.sin(Math.PI*$t(e)),Cn=(e,t,n,r,i)=>{let a=Math.cos(i),o=Math.sin(i);return Math.min(a?(a>0?n-e:-e)/a:1/0,o?(o>0?r-t:-t)/o:1/0)};function wn(e,t,n,r){let i=Math.cos(n)*r,a=Math.sin(n)*r;return(n,r)=>[e+n*i-r*a,t+r*i+n*a,0]}function Tn(e,t,n,r,i,a){let o=t(0,0),s=n.map(e=>t(...e));for(let t=0;t<s.length;t++)e.tri(o,s[t],s[(t+1)%s.length],t===0?i:t<=2?r:a,.97)}function En(e,t,n,r){let i=t(57,-5),a=t(-42,0),o=t(11,-5),s=t(14,-21),c=t(-16,-17),l=t(22,14),u=t(-10,19);if(e.quad(a,c,s,i,r?n[1]:n[0],.98),e.quad(a,u,l,i,r?n[0]:0xffc987,.98),e.tri(s,t(37,-19),i,n[2],.94),e.tri(o,t(16,0),a,n[2],1),e.tri(o,t(16,0),i,yn,.94),r)for(let r of[-1,1])e.tri(o,t(-10,0),t(9,16*r),n[2],.52);else e.tri(t(-32,0),t(14,14),t(20,2),yn,.86)}function Dn(e,t,n,r){let i=t(-29,-36),a=t(21,-29),o=t(43,-5),s=t(21,19),c=t(-27,21),l=t(-55,-6);e.quad(i,a,o,l,r%2?0xb26840:0xd68443,.99),e.quad(l,o,s,c,5710901,.99),e.tri(o,t(-2,-12),s,9974324,1),e.tri(i,t(16,-27),l,n[0],1),e.tri(i,t(1,-32),t(-43,-17),n[2],.98),e.tri(o,t(-12,-12),t(33,-4),n[2],.84)}function On(e,t,n){let r=(e,n)=>t(51*Math.cos(M*e/6)*n,43*Math.sin(M*e/6)*n);for(let i=0;i<6;i++){let a=r(i,1),o=r(i+1,1);e.tri(a,o,t(0,0),i<3?n[0]:n[1],.51),e.quad(a,o,r(i+1,.89),r(i,.89),i<3?n[2]:n[0],.98),i>2&&e.quad(r(i,.76),r(i+1,.76),r(i+1,.725),r(i,.725),yn,.91)}e.tri(r(3,.75),t(-4,3),r(1,.7),n[2],.76)}function kn(e,t,n,r,i){let a=t(31,0);e.streak(t(2,-13),t(2,13),t(-205,-4),n[0],.73);for(let o of[-1,1]){let s=o*(44+Math.sin(18*i+r)*17);e.quad(t(-8,0),t(-51,s*.73),t(-48,s),t(-21,s*.84),n[2],.88),e.tri(t(-21,s*.84),t(-8,0),t(-48,s),yn,.88),e.tri(t(4,0),t(-25,o*9),t(-53,o*27),n[2],.85),e.tri(a,t(15,o*8),t(38,o*16),bn,1)}e.quad(t(-57,0),t(-26,-16),t(13,0),t(-24,16),bn,1);for(let r=0;r<3;r++){let i=-15-11*r;e.quad(t(i+5,-11+r),t(i-4,-13+r),t(i-6,14-r),t(i+2,10-r),n[0],.99)}e.quad(t(-11,-9),t(18,-15),t(38,0),t(4,15),bn,1);for(let r of[-1,1])e.tri(t(-4,0),t(17,r*16),a,n[0],1),e.tri(t(9,r*7),a,t(22,r*9),yn,1),e.tri(t(-1,r*7),t(-12,r*28),t(-5,r*15),bn,1)}function An(e,t,n){let r=t(-89,0),i=t(56,-30),a=t(96,-19),o=t(69,-1),s=t(-9,12);e.quad(r,i,a,o,n[0],.72),e.tri(o,s,r,n[2],.84),e.tri(r,i,t(17,-17),yn,.96);for(let r=0;r<7;r++){let i=-61+r*20;e.tri(t(i,0),t(i+4,3),t(i+20,-6-r*3),n[1],.87)}e.tri(a,o,t(67,-16),yn,.91)}function jn(e,t,n,r){let i=t(-74,3);e.tri(i,t(5,-21),t(9,21),n[0],.92),e.quad(t(-23,-6),t(8,-25),t(27,-9),t(21,15),r?0xb6e52c:n[0],.96),e.quad(t(8,2),t(27,-9),t(21,16),t(-7,20),n[1],.97),e.tri(t(-39,-6),t(8,-20),t(3,-10),n[2],.96),e.tri(t(7,-15),t(15,-17),t(18,-8),yn,1),e.tri(t(-21,9),t(21,10),t(12,19),n[2],.77),e.tri(t(-48,15),t(-35,11),t(-41,21),yn,.97)}function Mn(e,t,n){for(let r of[-1,1])e.quad(t(43,0),t(-31,43*r),t(-18,19*r),t(5,0),r>0?n[0]:n[1],.98),e.tri(t(43,0),t(30,0),t(-31,43*r),n[2],1),e.tri(t(0,0),t(-65,27*r),t(-18,13*r),n[0],.96)}function Nn(e,t,n,r,i,a,o,s,c){let l=o===7;for(let o of[-1,1]){e.origin(t,n,0,0,c);let u=o*(l?2.36-1.51*F(a*2.35):a*4.9-1.44),d=l?-1.11:2.17,f=(s,c)=>{let f=u+o*d*s+(o<0?Math.PI:0),p=Cn(t,n,r,i,f),m=(.53*Math.min(r,i)+.38*p)*(l?1.02-.34*Sn(a):1.16-.31*Sn(a))+102*(.46-s);return e.polar(f,m-c*Sn(s)**.61)};for(let[t,n,r]of[[94,bn,.86],[82,s[1],.99],[61,s[0],1],[22,s[2],1],[6,yn,1]])e.ribbon(e=>[f(e,0),f(e,t)],n,r,38);if(l)for(let t=0;t<5;t++){let n=.19+t*.144;e.tri(f(n,56),f(n+.135,63),f(n+.17,t===2?152:115),s[0],.99),e.tri(f(n+.135,63),f(n+.17,t===2?152:115),f(n+.12,57),s[2],.99)}}}function Pn(e,t,n,r,i,a,o,s,c){let l=s===5,u=s===6,d=l?1.84:s===4?-1.47:u?.87:0;if(e.origin(t,n,0,0,c),d)for(let s=0;s<5;s++){let c=o*d+s*M/5,f=(a,s)=>{let d=c+(u?.85:l?1.23:-.9)*a,f=Cn(t,n,r,i,d);return e.polar(d,(f*.29+Math.min(r,i)*.46)*(1.01-.21*a)+144*(o-.42)-s*Sn(a)*(l?1:u?.57:.29))};if(e.ribbon(e=>[f(e,-107),f(e,45)],a[1],.43,26),e.ribbon(e=>[f(e,-49),f(e,43)],a[0],.79,26),e.ribbon(e=>[f(e,14),f(e,59)],a[2],.96,23),e.ribbon(e=>[f(e,52),f(e,64)],yn,.91,20),l)for(let t=0;t<12;t++){let n=.29+.041*t,r=f(n,58+xn(t+s)*73);jn(e,wn(r[0],r[1],c+1.7+n,.14+.45*xn(t+43)),a,!1)}}let f=[22,19,16,9,14,18,29,10,18,22][s];for(let l=0;l<f;l++){let u=xn(l+2*s),p=M*(l+.5*u)/f+d*o*.66+(s===0?1.49*o:0),m=$t((o-.18*u)/(.56+.37*xn(l+38)));if(m<=0||m>=1)continue;let h=(.56+.89*xn(l+63))*F(m*3.4),g=Cn(t,n,r,i,p)*(.45+m*.64+u*.11),_=s===1||s===6?m*4+l:s===2?.44*m:s===9?1.4-.4*Math.cos(p):p,v=wn(t+g*Math.cos(p),n+g*Math.sin(p),_,h*(s===3?1.42:1));switch(e.opacity=c*Sn(m)**.45,s){case 0:case 6:En(e,v,a,s===0||l%3==0);break;case 1:Dn(e,v,a,l);break;case 2:On(e,v,a);break;case 3:kn(e,v,a,l,o);break;case 4:An(e,v,a);break;case 5:case 9:jn(e,v,a,s===9);break;case 7:Tn(e,v,[[-73,0],[4,-15],[24,0],[4,12]],a[0],a[2],a[1]);break;case 8:Mn(e,v,a)}}}function Fn(e,t,n,r,i,a=null){if(e.begin(a),!t||!i||i.visible===!1||i.x<-.12||i.x>1.12||i.y<-.12||i.y>1.12){e.finish();return}let o=t.id,s=Zt[o],c=o===7&&!t.caught,l=c?.47:[1.26,1.08,1.03,.98,1.13,1.22,1.31,.75,.91,1.15][o],u=(n-t.at)/l;if(u<0||u>=1){e.finish();return}let d=840*r,f=P(i.x,.23,.77)*d,p=P(i.y,.25,.72)*840;e.span.set(d,840);let m=(c?.46:.76+.24*(t.power||0))*(1-I((u-.46)/.54)),h=F((u+.034)/.16),g=o===0?.39*u:o===5?-.22*u:0;e.origin(f,p,0,0,m*(.91-.36*I(u*2)));let _=.174*(1-I(u/.22));_>.001&&e.quad([0,0,0],[d,0,0],[d,840,0],[0,840,0],s[2],_);let v=[66,77,47,68,52,51,42,69,63,52][o];for(let t=0;t<v;t++){let n=(t+xn(t+30)*.83)*M/v+g,r=Cn(f,p,d,840,n),i=xn(t+70),a=(u*1.74+xn(t+5))%1,o=h*.17+.19*a,c=r*(.17+.32*i+o),l=t%5==0?s[2]:t%2?s[0]:s[1],m=r*1.12+31,_=.011+.035*i;if(t%2==0&&e.streak(e.polar(n-.114,m),e.polar(n+.114,m),e.polar(n,r*.29),t%4?s[1]:bn,.62,0),e.streak(e.polar(n-_,m),e.polar(n+.25*_,m),e.polar(n,c),l,(.45+.54*i)*(.74+.26*Sn(a)),.12),e.streak(e.polar(n-.008,m),e.polar(n+.008,m),e.polar(n,c-24),t%3?s[2]:yn,.96,.17),i>.55&&a>.13){let t=c+a*.41*r;e.tri(e.polar(n+.021,t),e.polar(n+.015,t),e.polar(n+.021,t-.23*r),yn,.9*Sn(a))}}c||((o===0||o===7)&&Nn(e,f,p,d,840,u,o,s,m*h),Pn(e,f,p,d,840,s,u,o,m*h)),e.finish()}var In=e=>Math.abs(Math.sin(e*137.53+19.7)*43457.23)%1,Ln=new Set([`rush`,`rebound`,`dive`,`toss`,`collision`]);function Rn(e,t,n){let r=n.type===`rupture`,i=n.type===`land`;if(!r&&!i&&(n.type!==`hit`||n.victim?.helper||!Ln.has(n.kind)))return;let{x:a,y:o}=n,s=r?n.radius:i?87:n.heavy?76:56,c=e.scars??=[];if(!r&&c.some(e=>t.age-e.at<.25&&N(e,n)<41))return;let l=t.field&&it(t.field,a,o)===`water`;if(e.live&&e.habitat.terrain.tear(a,o,r?s*.91:s,r?25:i?14:10,r),N(t.player,n)>1800)return;let u=[],d=a*.031+o*.021,f=r?11:6;for(let e=0;e<f;e++){let t=(n.angle||0)+(e+In(e+d)*.51)*M/f,i=s*(.78+In(d-e)*.24),c=r?12:6,l=Math.cos(t),p=Math.sin(t),m=(e,t,n)=>[a+l*e-p*t,o+p*e+l*t,n,e/s],h=(r?7.2:3.2)*(.82+.53*In(e+18)),g=[m(0,0,h)];u.push(g);for(let t=1;t<=c;t++){let n=t/c,a=i*(n+(t===c?0:(In(e*101+t)-.5)*.58/c)),o=(In(d+e*91+t)-.5)*Math.min(a*.53,.119*s),l=m(a,o,h*(1-n**1.5)*(.8+In(e*22+t)*.6));if(g.push(l),r&&(t===4||t===8&&e%2)){let n=(e+t)%3?1:-1;u.push([[l[0],l[1],l[2]*.53,l[3]],m(a+9+In(e)*13,o+n*18,l[2]*.38),m(a+36,o+n*13,l[2]*.27),m(a+55,o+n*36,0)])}}}let p={x:a,y:o,r:s,quake:r,wet:l,paths:u,seed:d,at:t.age,life:l?1.12:r?5.1:1.62};c.length>=10&&c.splice(Math.max(0,c.findIndex(e=>!e.quake)),1),c.push(p)}function zn(e,t,n,r,i,a){let o=Math.cos(r),s=Math.sin(r),c=Math.cos(i),l=Math.sin(i),u=(e,r,i)=>{let a=e*c-r*l;return[t[0]+(a*o-i*s)*n,t[1]+(a*s+i*o)*n,t[2]+(r*c+e*l)*n]},d=[],f=[],p=.32+.56*In(a+11);for(let e=0;e<5;e++){let t=e*M/5,n=.8+.39*In(a*13+e),r=Math.cos(t)*n*1.34,i=Math.sin(t)*n;d.push(u(r,p*(.68+.33*r),i)),f.push(u(.85*r,-p,.83*i))}for(let t=0;t<5;t++){let n=(t+1)%5;e.quad(d[t],d[n],f[n],f[t],t<2?6633537:t===3?0xbd7646:8930874,1)}for(let t=2;t<5;t++)e.tri(d[0],d[t-1],d[t],t===2?0xffc476:0xd99657,1),e.tri(f[0],f[t-1],f[t],4400435,1);e.tri(d[2],d[3],u(-.49,p*.54,.17),0xffdd87,.87)}function Bn(e,t,n){let{paths:r,quake:i,wet:a,r:o,x:s,y:c,life:l}=t,u=F((n+.046)/(i?.31:.14)),d=1-I((n/l-.54)/.46),f=1-I((n-.25)/(i?1.25:.36)),p=(.32+.68*f)*d,m=(t,n)=>e.floor?Math.max(0,e.floor(t,n)):0,h=a?477801:3087142,g=a?0xb5ffff:0xf6b65b,_=a?3403007:0xff6025,v=a?0xffffff:0xfff4a7;e.origin(s,c);for(let t of r){let n;for(let r=0;r<t.length;r++){let[a,o,s,c]=t[r];if(c>u+.04)break;let l=t[r-1]||t[r],y=t[r+1]||t[r],b=y[0]-l[0],x=y[1]-l[1],S=p*s*$t((u-c+.08)*8)/(Math.hypot(b,x)||1),C=m(a,o)+2,w=(e,t=0)=>[a-x*S*e,o+b*S*e,C+t],T=w(1.12),ee=w(-1.16),te=w(1.61,1.4),E=f>.02,D=E?w(.43*f,1.6):null,ne=E?w(-.31*f,1.6):null;n&&(e.quad(n.a,n.c,ee,T,h,d*.98),e.quad(n.a,T,te,n.top,g,d*(.41+f*.49)),E&&(e.quad(n.l,n.o,ne,D,_,f),i&&e.tri(n.o,D,n.l,v,f))),n={a:T,c:ee,l:D,o:ne,top:te}}}if(n>1.39)return;let y=i?27:10;for(let r=0;r<y;r++){let l=r*2.4+t.seed,u=(n-In(r+4)*.135)/(i?.61+In(r)*.49:.32+In(r)*.26);if(u<0||u>1.3)continue;let d=$t(u),f=(i?154:53)*(.32+.79*In(r*31)),p=u>1?(u-1)/.3:d,h=f*4*p*(1-p)*(u>1?.12:1),g=o*(.13+In(r+9)*.35+Math.min(1.16,u)*.58),y=(i?5+In(r*11)*12:2+In(r*11)*6)*(1-I((u-1)/.3)),b=s+Math.cos(l)*g,x=c+Math.sin(l)*g,S=[b,x,m(b,x)+h+y],C=l+u*7;if(!a&&h>6){let t=S[2]-h-y+1;e.tri([b-y,x-y*.55,t],[b+y,x,t],[b,x+y,t],4269624,.25)}a?e.shard(S,y,1.36*y,C,a?0xcaffff:0xc48b58,a?2722798:6436154,.97,y*Math.sin(C)):zn(e,S,y,C,u*(3.4+In(r+9)*5.2),r),i&&d<.74&&e.shard([b,x,S[2]-y],y*.42,f*.26,l,v,_,1-d,10)}}function Vn(e,t,n){let r=e.scars;if(!r?.length)return;let i=0;for(let e of r){let a=t.age-e.at;a>=e.life||(r[i++]=e,N(e,t.player)<e.r+1130&&Bn(n,e,a))}r.length=i}var Hn=1583649,Un=[0xb8501b,0xf39220,0xffce42,0xfff292],Wn=[484932,1290327,8842060,0xe1ff9d],Gn=[877934,895933,7075309,0xfffba9],Kn=[8400683,0xdb5943,0xff7c46,0xffeb9b],qn=(e,t,n,r,i)=>e.band(0,M,t,n,t,r,i,0,0,10,!1);function Jn(e,t,n,r,i,a){let o=e.point(0,0,r),s=e.polar(t,n,r+i),c=e.polar(t-.5,n*.57,r+i*.56+3),l=e.polar(t+.5,n*.57,r+i*.56+3);e.tri(o,s,c,a,1),e.tri(o,s,l,3376203,1)}function Yn(e,t,n,r,i,a,o){for(let s=0;s<8;s++){let c=s*M/8,l=(s+1)*M/8,u=s<3?1:s<6?2:0,d=e.point(t,n,r-a),f=e.point(t,n,r+a),p=e.point(t+i*Math.cos(c),n+i*Math.sin(c),r),m=e.point(t+i*Math.cos(l),n+i*Math.sin(l),r);e.tri(d,p,m,o[0],1),e.tri(p,m,f,o[u],1)}e.tri(e.point(t-i*.5,n,r+a*.48),e.point(t-i*.11,n-i*.47,r+a*.6),e.point(t+i*.05,n,r+a+.1),o[3],1)}function Xn(e,t,n,r,i){e.band(0,M,t,n,0,i,1,0,r-n,6,!1)}var Zn=(e,t)=>Math.max(0,(t.readyAt-e.age)/.72)**2*128;function Qn(e,t,n){for(let r of t.pits){if(c(t,r)&&!r.disabled||!n(r))continue;let i=Math.min(1,Math.max(0,(r.arm-t.age)/.78));e.origin(r.x,r.y,0);let a=c(t,r)?Kn:Gn;qn(e,32,3,4663320,.92),qn(e,26,4,1971988,.98);for(let t=0;t<10;t++){let n=t*M/10,r=4+Math.sin(i*Math.PI)*(18+t*2);e.tri(e.polar(n,33,r),e.polar(n+.56,33,r),e.polar(n+.28,14,r+7),t%2?a[2]:a[0],.94),i>0&&Yn(e,55*Math.sin(n),55*Math.cos(n),r+2,4,5,Un)}}for(let r of t.pods){if(!r.active||!n(r))continue;let i=21+Math.sin(t.age*2+r.lane)*2;e.origin(r.x,r.y,-.61+r.lane),qn(e,23,2,Hn,.51);for(let t=0;t<5;t++)Jn(e,t*M/5,26,3,10,t%2?0x9ebf3e:6135349);Yn(e,-8,0,i-3,12,15,Un),Yn(e,6,3,i-1,13,18,Un),Jn(e,1.24,15,i+12,11,0xbdce39),e.glow(e.point(0,0,i),44,0xffd653,.23)}for(let r of t.fruits){if(!n(r))continue;let i=18+Math.sin(t.age*3+r.x)*2+Zn(t,r);e.origin(r.x,r.y,r.x+.4*t.age),qn(e,20,2,Hn,.51),Yn(e,0,0,i,17,16,Wn),Jn(e,1.7,17,i+14,5,0xd7ed5f),Jn(e,4.2,19,i+14,8,9563490),e.glow(e.point(0,0,i),44,9109358,.23)}for(let r of t.beacons){if(!n(r))continue;e.origin(r.x,r.y,0);let i=c(t,r)?Kn:Gn;r.flare||(qn(e,14,2,Hn,.51),Xn(e,4,2,34,Hn),Xn(e,5,18,22,0xe3aa51),Xn(e,10,31,36,9984055),qn(e,10,36,0xffd86d,.94));let a=(r.flare?49:46)+Math.sin(t.age*3)*3;Yn(e,0,0,a,11,14,i);for(let n of[-1,1]){let r=n*Math.PI/2+t.age*2;e.tri(e.point(0,0,a),e.polar(r,20,a+Math.sin(t.age*28)*5+3),e.polar(r+.56,12,a+6),i[3],.82)}e.glow(e.point(0,0,a),47,i[2],.55)}}function $n(e,t,n,r,i=13){t.visible&&(e.textAlign=`center`,e.textBaseline=`middle`,e.font=`900 `+i+`px "Pretendard Variable",sans-serif`,e.lineWidth=3.4,e.lineJoin=`round`,e.strokeStyle=`#0e1c1e`,e.strokeText(n,t.x,t.y),e.fillStyle=r,e.fillText(n,t.x,t.y))}function er(e,t,n,r,i,a,o){let s=(e,t)=>!o?.some(n=>Math.abs(n.x-e.x)<n.w+t&&Math.abs(n.y-e.y)<n.h+12),l=t.player;e.save();let u=_t(t,l);for(let a of t.pits){let o=c(t,a);if(o&&!a.disabled)continue;let l=r(a.x,a.y,39);if(l.visible&&(n&&i(a,51,o?`#ff896a`:`#61e9dd`),a.disabled||n||a.arm>t.age)){let r=(o?`적 `:``)+(a.disabled?`함정 무력화`:a.arm>t.age?`설치 중`:`함정 `+Math.ceil(a.until-t.age)+`초`);(n||s(l,34))&&$n(e,l,r,o?`#ff9670`:`#84ebe2`,12)}}for(let i of t.fruits){let a=r(i.x,i.y,61+Zn(t,i));a.visible&&(n||s(a,10))&&$n(e,a,n?`HP +20%`:`✚`,`#acff92`,n?14:19)}for(let i of t.pods){if(!i.active)continue;let t=r(i.x,i.y,72);t.visible&&(n?$n(e,t,`24G · `+Tt[i.kind].benefit,`#fff097`):u===i&&!l.respawn&&s(t,a?38:26)&&$n(e,t,a?`꼬투리 열기`:`G · 열기`,`#ffe473`,14))}if(n)for(let n of t.beacons){let a=n.side===l.side;if(!a&&N(n,l)>420)continue;let o=r(n.x,n.y,85);if(!o.visible)continue;let s=a?`#a0ffef`:`#ff8264`;i(n,n.radius,a?`#79f8dfbf`:`#ff8b69bf`),$n(e,o,(a?`시야 `:n.flare?`적 정찰 `:`밟아 제거 `)+Math.ceil(n.until-t.age)+`초`,s)}e.restore()}function tr(e,t,n,r){if(e.save(),r)for(let r of t.pits){if(c(t,r)&&!r.disabled)continue;let[i,a]=n(r.x,r.y);e.fillStyle=c(t,r)?`#ff8663`:`#83ffe8`,e.fillRect(i-5,a-1,10,2),e.fillRect(i-1,a-5,2,10)}for(let i of t.beacons){if(c(t,i))continue;let[a,o]=n(i.x,i.y);if(r){let[t,r]=n(i.x+i.radius,i.y);e.fillStyle=`#6cffe330`,e.beginPath(),e.arc(a,o,Math.hypot(t-a,r-o),0,M),e.fill()}e.strokeStyle=`#091624`,e.fillStyle=`#89fff4`,e.lineWidth=1.8,e.beginPath(),e.ellipse(a,o,7,5,0,0,M),e.fill(),e.stroke(),e.fillStyle=`#092629`,e.fillRect(a-1,o-3,2,6)}for(let r of t.pods){if(!r.active)continue;let[t,i]=n(r.x,r.y);e.beginPath(),e.arc(t,i,5,0,M),e.fillStyle=`#ffcb4d`,e.fill(),e.strokeStyle=`#39210b`,e.lineWidth=1.8,e.stroke()}for(let r of t.fruits){let[t,i]=n(r.x,r.y);e.fillStyle=`#16351b`,e.fillRect(t-4,i-8,8,16),e.fillRect(t-8,i-4,16,8),e.fillStyle=`#acff65`,e.fillRect(t-2.5,i-6.5,5,13),e.fillRect(t-6.5,i-2.5,13,5)}e.restore()}var nr=[[.15,1.38],[-.49,1.18],[.77,.92],[-1.12,1.03],[.42,.73],[1.59,.61],[-.13,.96],[-2.33,.65],[2.57,.49]],rr=`#fffad8`;function ir(e,t,n,r,i){e.fillStyle=i,e.beginPath(),e.moveTo(t,0),e.lineTo(t+(n-t)*.43,-r),e.lineTo(n,0),e.lineTo(t+(n-t)*.43,r*.66),e.fill()}function ar(e,t,n,r,i){e.fillStyle=i,e.beginPath(),e.moveTo(-t,0),e.quadraticCurveTo(0,n+r,t,0),e.quadraticCurveTo(0,n-r,-t,0),e.fill()}function or(e,t,n,r){let{kind:i,color:a,size:o,big:s}=t,c=i===`grab`||i===`bite`||i===`swoop`,l=i===`arc`||i===`sweep`||i===`wind`,u=i===`guard`,d=1-n,f=d*d,p=1-f,m=u?`#c4ffff`:`#ffc257`;if(e.save(),e.rotate(r+(u?Math.PI:0)),e.scale(o,o),c||l||u){let t=l?1.24:u?.96:.87;e.save(),e.globalAlpha=f,c||e.rotate(l?1.38+.68*p:Math.PI/2);for(let n of c?[1,-1]:[1]){e.save(),e.scale(1,n),c&&e.rotate(-.41+.36*p),e.translate(c?-.25:0,c?-.39-.18*p:-.48-.34*p);let r=t*(.72+.47*p),i=c?.62:.86;ar(e,r,i,.18*d,a),ar(e,r,i+.082*d,.075*d,rr),e.restore()}e.restore()}for(let t=0;t<(s?9:o>28?6:4);t++){let[n,r]=nr[t];e.save(),e.globalAlpha=Math.min(1,d*1.57),e.rotate(n+(c?.2:0));let i=r*(.22+1.02*p);ir(e,i-(t%2?.54:.38)*d,i,.044*d,t%3==0?a:t%2?m:rr),s&&t<5&&ir(e,i-.17*d,i+.02,.019*d,rr),e.restore()}e.globalAlpha=f,e.scale(.48+.52*d,.45+.55*d),ir(e,-.58,.99,.17,a),ir(e,-.71,1.04,.072,rr),e.rotate(1.16),ir(e,-.65,.64,.11,m),ir(e,-.84,.54,.058,`white`),e.rotate(.84),ir(e,-.34,.49,.066,rr),e.fillStyle=`white`,e.beginPath(),e.arc(0,0,.16*d,0,Math.PI*2),e.fill(),e.restore()}var sr=new Map,cr=e=>(sr.has(e)||sr.set(e,new ve(e)),sr.get(e)),lr=96e3;function ur(e){let t=new D().copy(new ee(2,2)),n=()=>new C(new Float32Array(768),4).setUsage(h),r=n(),i=n();t.setAttribute(`centre`,r),t.setAttribute(`lightTint`,i);let a=new w({transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,blending:5,blendSrc:204,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`
      attribute vec4 centre,lightTint;
      varying vec2 offset;
      varying vec4 tint;
      void main(){
        offset=position.xy;
        tint=lightTint;
        vec4 p=viewMatrix*vec4(centre.xyz,1.);
        p.xy+=offset*centre.w*.86;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec2 offset;
      varying vec4 tint;
      void main(){
        float g=max(0.,1.-length(offset));
        gl_FragColor=vec4(tint.rgb,tint.a*g*g);
        #include <colorspace_fragment>
      }`}),o=new j(t,a);return o.frustumCulled=!1,o.renderOrder=8,e.add(o),e=>{let n=t.instanceCount=Math.min(192,e.length);if(o.visible=n>0,n){for(let t=0;t<n;t++){let[n,a,o,s]=e[t],c=cr(o);r.setXYZW(t,n[0],n[2],n[1],a),i.setXYZW(t,c.r,c.g,c.b,Math.min(1,s))}r.needsUpdate=i.needsUpdate=!0}}}var dr=class{constructor(e,t,n=!1){if(this.limit=n?15e3:lr,this.span=new Se(1344,840),this.floor=t,this.flares=[],this.count=0,!e)return;n||(this.uploadFlares=ur(e));let r=e=>new he(new Float32Array(this.limit*e),e).setUsage(h),i=this.geo=new be;this.p=r(3),this.color=r(4),i.setAttribute(`position`,this.p),i.setAttribute(`wash`,this.color),i.setDrawRange(0,0);let a=new w({transparent:!0,side:2,depthTest:!n,uniforms:{span:{value:this.span}},depthWrite:!1,toneMapped:!1,blending:5,blendSrc:204,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:n?`attribute vec4 wash;varying vec4 col;uniform vec2 span;
      void main(){gl_Position=vec4(2.*position.x/span.x-1.,1.-2.*position.z/span.y,0.,1.);col=wash;}`:`attribute vec4 wash;varying vec4 col;
      void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);col=wash;}`,fragmentShader:`varying vec4 col;
      void main(){gl_FragColor=col;
      #include <colorspace_fragment>
      }`});a.forceSinglePass=!0;let o=this.mesh=new j(i,a);o.frustumCulled=!1,o.renderOrder=n?10:7,e.add(o)}begin(e){this.count=0,this.ctx=e,this.flares.length=0}origin(e,t,n=0,r=0,i=1){this.x=e,this.y=t,this.dir=n,this.cos=Math.cos(n),this.sin=Math.sin(n),this.z=this.floor?Math.max(0,this.floor(e,t)):0,this.lift=r,this.opacity=i}point(e,t,n=0){return[this.x+this.cos*e-this.sin*t,this.y+this.sin*e+this.cos*t,this.z+this.lift+n]}polar(e,t,n=0){return this.point(Math.cos(e)*t,Math.sin(e)*t,n)}glow(e,t,n,r){r>.01&&this.flares.push([e,t,n,r*this.opacity,this.z])}vertex(e,t,n){let r=this.count++;this.p.setXYZ(r,e[0],e[2],e[1]),this.color.setXYZW(r,t.r,t.g,t.b,n)}tri(e,t,n,r,i,a=null){if(i*=this.opacity,i<.005||this.count>this.limit-6)return;if(this.ctx){let o=this.ctx;o.globalAlpha=Math.min(1,i),o.fillStyle=`#`+r.toString(16).padStart(6,`0`),o.beginPath(),o.moveTo(e[0],e[1]-e[2]*.61),o.lineTo(t[0],t[1]-t[2]*.61),o.lineTo(n[0],n[1]-n[2]*.61),a&&o.lineTo(a[0],a[1]-a[2]*.61),o.fill(),this.count+=a?6:3;return}let o=cr(r);this.vertex(e,o,i),this.vertex(t,o,i),this.vertex(n,o,i),a&&(this.vertex(n,o,i),this.vertex(a,o,i),this.vertex(e,o,i))}streak(e,t,n,r,i,a=0){if(this.count>this.limit-3)return;if(this.ctx){let o=this.ctx,s=o.createLinearGradient((e[0]+t[0])/2,(e[1]+t[1])/2,n[0],n[1]),c=`#`+r.toString(16).padStart(6,`0`),l=e=>Math.max(0,Math.min(255,Math.round(255*e*this.opacity))).toString(16).padStart(2,`0`);s.addColorStop(0,c+l(i)),s.addColorStop(1,c+l(a)),o.fillStyle=s,o.globalAlpha=1,o.beginPath(),o.moveTo(e[0],e[1]),o.lineTo(t[0],t[1]),o.lineTo(n[0],n[1]),o.fill(),this.count+=3;return}let o=cr(r);this.vertex(e,o,i*this.opacity),this.vertex(t,o,i*this.opacity),this.vertex(n,o,a*this.opacity)}quad(e,t,n,r,i,a){this.tri(e,t,n,i,a,r)}ribbon(e,t,n,r=20){if(n<.008)return;let[i,a]=e(0);for(let o=1;o<=r;o++){let[s,c]=e(o/r);this.quad(i,a,c,s,t,n),i=s,a=c}}band(e,t,n,r,i,a,o,s=0,c=0,l=20,u=!0){this.ribbon(a=>{let o=e+t*a,l=r+s*a,d=u?Math.sin(a*Math.PI)**.61:1;return[this.polar(o,n,l),this.polar(o,n-i*d,l+c*d)]},a,o,l)}shard(e,t,n,r,i,a,o=1,s=0){if(t<.045||o<.007)return;let[c,l,u]=e,d=Math.cos(r),f=Math.sin(r),p=[c+s*d,l+s*f,u+n],m=[c-s*d*.55,l-s*f*.55,u-n*.68],h=[c+d*t,l+f*t,u+t*.22],g=[c-f*t,l+d*t,u],_=[c+f*t,l-d*t,u];this.tri(p,h,g,i,o),this.tri(p,g,_,a,o),this.tri(p,_,h,i,o*.84),this.tri(g,h,m,a,o),this.tri(h,_,m,a,o),this.tri(g,_,m,a,o)}finish(){if(this.ctx)this.ctx.globalAlpha=1;else if(this.mesh.visible=this.count>0,this.uploadFlares?.(this.flares),this.geo.setDrawRange(0,this.count),this.count)for(let e of[this.p,this.color])e.clearUpdateRanges(),e.addUpdateRange(0,this.count*e.itemSize),e.needsUpdate=!0}lights(e,t,n=1){if(this.flares.length){e.save(),e.globalCompositeOperation=`lighter`;for(let[r,i,a,o,s]of this.flares){let c=t(r[0],r[1],r[2]-s);if(c.visible===!1)continue;let l=i*n;if(l<.01)continue;let u=`#`+a.toString(16).padStart(6,`0`),d=e.createRadialGradient(c.x,c.y,0,c.x,c.y,l);d.addColorStop(0,u),d.addColorStop(.22,u+`90`),d.addColorStop(.66,u+`25`),d.addColorStop(1,u+`00`),e.globalAlpha=Math.min(o,1),e.fillStyle=d,e.fillRect(c.x-l,c.y-l,2*l,2*l)}e.restore()}}},fr=1.58,pr=e=>Math.sin(Math.PI*$t(e));function mr(e){let t=$t(e/fr);return M*5*(t-Math.sin(M*t)*.62/M)}function hr(e){if(e?.m.kind!==`dive`)return 0;let t=e.elapsed/e.duration;return 87*I(t/.38)*(1-I((t-.4)/.215))+11*pr((t-.65)/.32)}function gr(e,t){let n=e.action;if(!n||e.stagger||e.respawn)return null;let r=$t(n.elapsed/n.duration),i=n.m.kind,a=pr((r-.16)/.68),o=pr(r/.32),s=I((r-.21)/.2)*(1-I((r-.46)/.46)),c=I((r-.18)/.29),l=1-I((r-.58)/.42),u=pr((r-.52)/.48),d=pr(r),f=0,p=0,m=0,h=0,g=0;switch(i){case`arc`:f=-.77*o+.81*s-u*.16,t.raise=Math.max(t.raise,o*.72+s*.23),m=-.39*s+.15*u,h=9*a,g=-6*o+8*s;break;case`grab`:case`bite`:t.raise=Math.max(t.raise,.76*o),g=-7*o+(i===`bite`?6:11)*s-7*u,p=.16*o-.12*s+.14*u,m=(e.id===8?.24:-.13)*a,e.id===5&&(t.swim=!0,h=6*s);break;case`rush`:p=-.13*o+(e.id===2?-.095:.076)*a,e.id===5?(t.swim=!0,p=-.27*o+.17*u,m=.24*Math.sin(9*r)*d):(t.low=Math.max(t.low,.53*d),m=.135*Math.sin(12*r)*d,h=3*a),g=-6*o+5*a;break;case`lift`:case`toss`:{let n=I((r-.32)/.19)*l;t.raise=Math.max(t.raise,n),p=-.24*o+(i===`lift`?.44:.32)*n-.09*u,m=(e.id===7?-.19:.12)*n,g=8*s-9*u,h=13*n;break}case`sweep`:case`wind`:f=M*(i===`wind`?2:1)*I((r-.06)/.86),m=.32*d*Math.sin(f+.5),t.raise=.86*a,t.strike=Math.max(t.strike,.83*a),h=(i===`wind`?39:12)*a,p=.13*d,i===`wind`&&(t.fly+=.62*a);break;case`swoop`:p=-.28*s+.24*u,h=15*o-17*a+19*u,m=.56*pr(r/.65)-.29*u,t.fly+=.69*o;break;case`dive`:m=M*I((r-.05)/.52),p=.39*o-.63*pr((r-.35)/.31)+.19*u,t.tail=.89*a,t.fly+=.79*o,h=-17*pr((r-.51)/.265);break;case`venom`:case`spray`:case`mist`:f=Math.PI*I(r/.32)*l,p=-.28*s+.15*o,g=(i===`venom`?12:-14)*s,t.tail=Math.max(t.tail,c*l),m=(i===`mist`?.3:-.12)*a;break;case`rebound`:p=-.17*o+.46*u,f=.21*u,h=28*u,g=7*s-9*u;break;case`evade`:f=-.32*d,m=.3*d,p=-.23*a}return{turn:-f,pitch:p,roll:m,lift:h,shift:g}}var _r=0xffffdf,vr=e=>Math.sin(Math.PI*$t(e)),yr=e=>Math.abs(Math.sin(e*29.67+84.13)*15994.7)%1,br=[-1,1];function xr(e,t,n){let r=(t,r,i)=>e.point(t,r*Math.cos(i*M/7+n),r*Math.sin(i*M/7+n));for(let n=1;n<t.length;n++){let[i,a]=t[n-1],[o,s,c,l]=t[n];for(let t=0;t<7;t++){let n=r(i,a,t),u=r(o,s,t),d=r(o,s,t+1),f=r(i,a,t+1);e.quad(n,u,d,f,u[2]+d[2]>2*(e.lift+e.z)?c:l,1)}}}function Sr(e,t,n){let r=t.u.id,[i,a,o]=Zt[r],s=t.a.m.kind,c=t.d*.033,l=c+n*6,u=(t,n,r,i,o)=>{let s=Math.cos(o)*r,c=Math.sin(o)*r;e.tri(e.point(t,0,0),e.point(n,s,c),e.point(n+6,0,-3),i,.99),e.tri(e.point(n+6,0,-3),e.point(n,s,c),e.point(n+2,0,4),a,.91)};if(r===0){for(let e=0;e<5;e++)u(19,-15,15,i,l+e*M/5);for(let t of br)e.tri(e.point(25,0,0),e.point(-11,t*5,2),e.point(-6,0,8),o,1)}else if(r===2||r===7){if(r===2)xr(e,[[21,.4],[11,9,0xffdf91,9983279],[-3,11,0xd9934d,7750198],[-6,13,o,a],[-15,9,i,a],[-20,.3,a,4337731]],c),e.tri(e.point(17,0,6),e.point(3,3,11),e.point(0,-2,11),_r,1);else{xr(e,[[19,.5],[6,8,0xffc781,6827575],[-13,9,0xc27436,7486002],[-16,.1,o,7091e3]],c);for(let e=0;e<3;e++)for(let t=0;t<5;t++)u(17-e*10,4-e*10,9+e*2,t%2?o:0xffaa5a,l+t*M/5+e*.45)}}else if(r===3||r===6){let t=r===3?0xffb73a:0xe3ac66;xr(e,[[29,0],[-3,6,t,6303807],[-9,7,o,t],[-22,0,t,a]],l);for(let e=0;e<3;e++)u(r===3?2:13,r===3?-15:-20,r===3?10:13,i,l+e*M/3);e.tri(e.point(28,0,0),e.point(-8,-3,7),e.point(-3,3,7),_r,1)}else if(r===4)for(let t of br){let n=e.point(20,0,0),r=e.point(-22,18*t,5);e.tri(n,r,e.point(-9,0,-4),i,.9),e.tri(n,r,e.point(-1,6*t,9),o,1),e.tri(n,e.point(-26,9*t,8),e.point(-7,0,6),_r,.96)}else{let t=s===`mist`?17:s===`spray`?13:r===8?8:10,d=r===8?0xc6f236:i;xr(e,[[t*1.53,.4],[t*.71,t*.83,o,d],[-2,t,d,a],[-t*.61,t*.73,d,a],[-26,0,o,d]],c),e.shard(e.point(4,-3,t*.83),3.9,3,0,_r,o,.96,1);let f=s===`mist`?14:r===5?6:r===9?9:r===1?3:5;for(let r=0;r<f;r++){let i=(n*3.5+r*.37)%1,a=r*2.4+c*.46,s=(.6+i*1.9)*t,l=e.point(-i*56,Math.cos(a)*s,Math.sin(a)*s);e.shard(l,(1-i)*t*.48,t*.44,0,o,d,.98-i*.49,7)}if(r===8)for(let e of br)u(10,-21,12,i,e+l)}}function Cr(e,t,n,r,i=t.volley){let a=n-i.at;if(a<0||a>.195)return;let o=Zt[t.id],s=i.angle,c=mt(t)?41:18,l=a/.195,u=1-I(l);e.origin(i.x,i.y,s,c,r?1:.5);let d=40+F(l)*27;for(let t=0;t<6;t++){let n=M*t/6,r=e.point(d+12,Math.cos(n)*5,Math.sin(n)*5),i=7+14*F(l),a=Math.cos(n)*i,s=Math.sin(n)*i;e.tri(r,e.point(d-21,a,s),e.point(d-9,a*.5,s*.5+4),t%2?o[0]:o[2],u)}e.glow(e.point(d,0,0),43,o[0],.66*u)}function wr(e,t,n,r,i){let a=t.id,o=t.action,s=o.m.kind;if(s===`evade`)return;let[c,l,u]=Zt[a],d=I((n-.15)/.29),f=F((n-.1)/.56),p=o.range,m=o.contact?Math.min(N(t,o.contact),p):p*(.4+d*.51);if(a===0)for(let t of br){let n=s===`arc`?t*(1.4-2.16*d):t*(1.19-.99*d),a=e.polar(n,m,r+12),o=n+.49*t,l=e.polar(o,.57*m,r+17),f=e.polar(o,.94*m,r+27);e.tri(l,f,a,c,.65*i),e.tri(l,e.polar(o,.78*m,r+20),a,u,.96*i),e.tri(a,f,e.polar(n+.1*t,.91*m,r+14),_r,.93*i);for(let a=0;a<3;a++){let o=n+t*(.25+.065*a);e.tri(e.polar(o,m*.78,r+18),e.polar(o-.1*t,m*.73,r+14),e.polar(o-.11*t,m*.6,r+7),u,i)}}else if(a===1||a===2){if(s===`rush`)for(let t=0;t<3;t++){let r=(n*2+t/3)%1;if(a===1)for(let n of br){let a=49-r*150,o=13+r*49;e.tri(e.point(a+38,0,14),e.point(a,n*o,43),e.point(a-45,n*o,5),t===0?u:c,i*vr(r)*.78)}else for(let n of br){let a=78-r*147,o=n*(31+r*36),s=22+t*6,d=e.point(a,0,s+23),f=e.point(a-19,o,s+24),p=e.point(a-29,o*1.3,9),m=e.point(a+6,0,4);e.quad(d,f,p,m,l,i*.28),e.tri(d,f,e.point(a-25,o*1.28,11),u,i*(1-r)),e.tri(d,f,e.point(a-8,0,s+14),c,i)}}else for(let t=0;t<(a===2?5:2);t++){let n=(t-(a===2?2:.5))*(a===2?21:31),r=24+d*79,o=15+d*(a===2?101:129),s=e.point(r+(a===2?53:-55)*d,n,o);e.tri(e.point(36,n,2),e.point(r+11,n-11,13),s,c,.71*i),e.tri(e.point(48,n,5),e.point(r,n-5,33),s,u,.9*i)}}else if(a===3){if(s===`venom`){for(let t=0;t<7;t++){let a=n*13+M*t/7,o=Math.cos(a),s=Math.sin(a);e.tri(e.point(27,o*16,r+s*18),e.point(58,o*29,r+s*29),e.point(8+m,0,r-15),t%2?l:c,.92*i)}e.shard(e.point(11+.58*m,0,r-6),7,12,0,_r,u,i,m*.44)}else for(let t=0;t<6;t++){let r=(n*2.8+t*.64)%1,a=n*8+t*M/6;e.tri(e.polar(a,28,12),e.polar(a+.28,56,61),e.polar(a+.53,76,(1-r)*218+38),t%2?u:c,i*vr(r))}}else if(a===4||s===`sweep`){let t=s===`swoop`?2:a===4?4:2,o=s===`swoop`?1.3:M*(a===4?2:1)*I((n-.06)/.86);for(let n=0;n<t;n++){let a=o+n*M/t,l=(s===`swoop`?95:p*.96)*(.53+.47*f),d=r+16+18*Math.sin(a),m=(t,n)=>e.polar(a-.68*t*t-n*t*(1-t),l*t,r+t*(d-r)+19*vr(t));for(let[t,n]of[[1.33,c],[.41,u]])e.ribbon(e=>[m(e,0),m(e,t)],n,.86*i,11);for(let t=0;t<3;t++){let n=.91-t*.17;e.tri(m(n,.07),m(n-.15,.22),m(n-.09,1.27),u,.98*i)}}}else if(a===5)for(let t of br){let r=s===`rush`,a=(n,i)=>{let a=t*((r?18:32)+(r?n:1-n)*63+8*Math.sin(n*8)),o=9+Math.sin(n*3.4)**2*47+14*f;return e.point(r?46-203*n:31+(m-31)*n,a+t*i*vr(n),o-i*vr(n)*1.32)};for(let[t,n]of[[24,l],[15,c],[4,_r]])e.ribbon(e=>[a(e,0),a(e,t)],n,.89*i,16);for(let r=0;r<7;r++){let o=(n*1.81+r*.27)%1,s=a(o,-19*yr(r));e.shard(s,6*vr(o),11,t*1.8,_r,c,i,9)}}else if(a===6||a===7||a===8){let t=s===`lift`?.24:(.84-.77*d)*(a===8?1.44:1);for(let n of br){let o=n*t,f=r+(s===`lift`?d*96:0),p=(t,r,i)=>e.polar(o+n*r,m*t,i),h=p(.25,.41,r),g=p(1,0,f),_=p(.79,.39,f+21);e.quad(h,_,g,p(.76,.2,f),l,i*.92),e.tri(g,p(.76,.2,f),_,c,i),e.tri(g,p(.91,.22,f+8),_,u,.95*i);for(let t=0;t<(a===7?3:1);t++){let n=.78-t*.14;e.tri(p(n,.3,f+8),p(n-.18,.34,f+2),p(n+.03,.01,f),c,i)}}}else{let t=s===`mist`;for(let a=0;a<(t?19:11);a++){let o=a*2.4,s=(a*.21+n*3)%1,d=(t?51:17)*s,f=e.point(36+s*102,Math.cos(o)*d,r+Math.sin(o)*d);e.shard(f,vr(s)*(t?10:5),10,0,a%3?c:u,l,i,19)}}}function Tr(e,t,n,r,i=t.casting){let a=n-i.at;if(a<0||a>=1.58||t.action||t.stagger||t.respawn||t.guarding)return;let o=t.angle+mr(a),s=vr(a/fr)**.55,c=24+s*(25-6*Math.sin(mr(a)));e.origin(t.x,t.y,o,0,(r?1:.66)*s);for(let t of br){let n=.61*t;for(let[r,i,a]of[[23,2455877,.68],[16,0xc8fa41,.92],[5,_r,1]])e.ribbon(i=>{let a=77+21*s+i*17,o=n-2.5*i,l=c+17*i+t*14,u=r*(1-i)*(.61+vr(i));return[e.polar(o,a,l),e.polar(o,a-u,l+u*.7)]},i,a,19);e.shard(e.polar(n,94,c+t*13),4,9,n,_r,0xf4ff7e,1,9)}}function Er(e,t,n){let r=t.source===n.player||t.victim===n.player;if(!r&&N(t,n.player)>440)return;let i=t.kind===`guard`,a=t.life,o=$t(t.t/a),s=1-I(o),c=F(o);if(o===1)return;let l=Zt[t.id],[u,d,f]=i?[5634815,2592511,_r]:l,p=!!t.victim?.helper,m=(p?.49:t.big?1.22:t.kind===`seed`?.69:.92)*(r?1:.72),h=t.angle+(i?Math.PI:0);e.origin(t.x,t.y,h,t.lift??20,r?1:.57);let g=t.kind===`arc`||t.kind===`wind`||t.kind===`sweep`||t.kind===`blade`,_=t.kind===`bite`||t.kind===`grab`||t.kind===`snare`,v=t.id===5||t.id===9,y=t.critical?1.33:1,b=p?4:i?14:t.big?11:7;for(let n=0;n<b;n++){let r=n%2==0?1:-1,a=(n%5==4?Math.PI:0)+(yr(n+t.id)*1.1+.08)*r,l=m*(18+c*(42+72*yr(n+13))),p=m*(i?53:33)*(n%3?1:-.33)*vr(o+.07),h=e.polar(a,l,p),g=s*m*(v?7:4);(v||i||t.id===1||t.id===2||t.id===7)&&e.shard(h,g,1.53*g,a,f,u,s,g*1.5);let _=e.polar(a,l*(.27+.66*c),p*.43);e.tri(_,h,e.polar(a+.081,l*.82,p+6*s),n%2?f:u,s),e.tri(_,h,e.polar(a-.052,l*.78,p-3*s),n%2?u:d,s)}if(i)for(let t=0;t<7;t++){let n=t*M/7,r=(t,r)=>e.point(32+71*c,(37+c*51-r)*Math.cos(n+t*.83),(37+c*51-r)*Math.sin(n+t*.83));e.ribbon(e=>[r(e,0),r(e,7*s)],t%2?u:f,s,6)}else if(g||_)for(let t of br){let n=(_?42:68)*m,r=_?t*1.52:t*.5;e.band(r-1.16,2.28,n*(.82+.48*c),-12,n*.32*s,u,s,44,n*.13,15),e.band(r-1.06,2.13,n*(.82+.48*c)+2,-8,n*.11*s,_r,s,44,6,15)}else if(!p)for(let t=0;t<3;t++)e.band(o+t*M/3,1.92,(34+c*59)*m,3,12*s,u,s*.78,9,6,11);e.glow(e.point(0,0),y*m*91,u,s*s*.86),e.glow(e.point(0,0),y*m*43,_r,s**3*.84)}var Dr=Math.PI,Or=e=>Math.sin(Dr*$t(e)),kr=e=>mt(e)?51:18,Ar=0xfff8db,jr=new WeakMap;function Mr(e){let t=jr.get(e);return t||jr.set(e,t={casting:null,volley:null}),t}var Nr=e=>jr.get(e)?.casting||null,Pr=e=>jr.get(e)?.volley||null;function Fr(e,t){let n=jr.get(e);n&&jr.set(t,{casting:n.casting,volley:n.volley})}function Ir(e){for(let t of e||[])jr.delete(t)}function Lr(e,t,r){let i=r.unit===t.player;if(r.type===`aid`&&r.unit.side===t.player.side)(e.aids??=[]).push({...r,at:t.age}),r.amount>0&&(i||r.source===t.player)&&e.fx.push({type:`text`,t:0,life:.52,x:r.x,y:r.y,lift:kr(r.unit)+20,offset:-39,caption:`+`+Math.round(r.amount),color:`#a8ff9a`});else{if(r.type===`shoot`&&r.unit&&(Mr(r.unit).volley={at:t.age,angle:r.angle,x:r.x,y:r.y}),Nr(r.unit)&&[`parry`,`shoot`,`attack`,`dodge`,`dig`,`ko`].includes(r.type)&&(Mr(r.unit).casting=null),r.victim?.stagger&&Nr(r.victim)&&(Mr(r.victim).casting=null),r.type===`cast`){let a=r.unit,o=N(r,a)<5?a.angle:r.angle;Mr(a).casting={at:t.age,angle:o},(n(t,a.side)||r.kind!==`snare`&&t.visible(a,d(t)))&&e.bursts.push({x:r.x,y:r.y,radius:r.radius,id:a.id,side:a.side,enemy:!n(t,a.side),angle:o,power:r.power,unit:a,at:t.age}),i&&(e.castStart=t.age,e.castLag=a.id===1?.34:0,e.finale={id:a.id,x:r.x,y:r.y,at:t.age+e.castLag,power:r.power||0,owner:a})}r.type===`hit`&&r.kind===`snare`&&(r.source===t.player&&(e.finale={id:7,x:r.x,y:r.y,at:t.age,power:1,caught:!0,owner:r.source}),e.bursts=e.bursts.filter(e=>!(e.id===7&&e.unit===r.source&&!e.caught)),e.bursts.push({x:r.x,y:r.y,radius:120,id:7,enemy:!n(t,r.source.side),angle:r.angle,unit:r.source,at:t.age,caught:!0}))}}function Rr(e,t,n,r,i){let a=r?.owner===e&&r.slot===3?r.power:0,o=Nr(e),s=o?Math.max(0,n-o.at):1/0;if(e.stagger||e.action||e.respawn||e.burrow||s<0||s>(e.id===0?1.58:.87)&&!a)return null;let c=s;i&&(s=Math.floor(s*24)/24);let l=1-I((s-.13)/.63),u=Or(s/.65),d=Or(s/.84),f=a>0?.35+.65*a:0,p=l**2,m=f*(.87+.13*Math.sin(n*14)),h=-.125*m,g=0,_=0,v=0,y=-4*m;switch(t.idle=0,t.guard=0,t.low=m*.4,t.strike=Math.max(0,l*.26),e.id){case 0:{let e=Number.isFinite(c)?Or(c/fr)**.55:0;t.raise=.88*m+.57*e,t.strike=Math.max(p,e),_=-mr(c),g=22*e+6*e*Math.sin(_),v=.18*e*Math.sin(_*.8),h+=.12*e;break}case 1:t.raise=m+.8*F(s/.23)*(1-I((s-.19)/.16)),g=40*Or(s/.34),h=.42*t.raise-.24*Or((s-.28)/.22),y+=18*F(s/.28)*(1-I((s-.28)/.46)),t.strike=Or((s-.18)/.32);break;case 2:t.raise=1.16*l+.23*m,t.fly=Math.max(t.fly,1.3*u),h=.39*l-.23*m,g=14*d;break;case 3:t.tail=l+.35*m,t.strike=u,t.fly=1.15+.51*Math.sin(n*63),h=-.45*u,g=47*d+15*m,_=.71*u,v=.25*d;break;case 4:t.fly=1.24+Math.sin(n*42)*.4,g=56*d+22*m,h=.28*u,v=.52*d,_=s<.73?Dr*2*I(s/.73):0;break;case 5:t.raise=.85*m,t.swim=!0,t.strike=p,t.walk+=Math.sin(n*22)*.77,h=.22*m-.36*p,g=18*u-4*m,y+=19*p;break;case 6:t.raise=.68+m*.22,t.strike=d,h=.25*d,g=9*u,v=.15*Math.sin(11*n)*l;break;case 7:t.raise=Math.min(1,m+.71*l),t.strike=u,h=.38*m-.15*l,y+=15*u;break;case 8:t.raise=m+.52*l,t.strike=p,h=.45*l-.22*m,g=21*u,v=.12*l;break;case 9:t.tail=m+.67*l,t.strike=l,_=Dr*(m+l),h=-.28*l,g=6*d}return{pitch:h,lift:g,turn:_,roll:v,shift:y}}function zr(e,t,n,r){let i=n.slot===3,a=n.power,o=Zt[t.id],s=kr(t);e.origin(t.x,t.y,n.angle,0,1);let c=e.point(i?0:36,0,s);if(e.glow(c,48+a*(i?88:36),o[0],.18+.27*a),a<.065)return;let l=i?22:6;for(let t=0;t<l;t++){let n=M*t/l+r*(2+a*3),c=(r*(.78+.8*a)+.618*t)%1,u=(1-c)*(i?128:61)+22,d=s+(1-c)*Math.sin(t*1.38)*23+16,f=e.polar(n,u,d);i||(f[0]+=32*e.cos,f[1]+=32*e.sin),e.shard(f,(1.3+a*2.7)*Or(c),4.1,n,Ar,o[0],a+.21,-7)}if(i){for(let t=0;t<4;t++){let n=Dr*.5*t+r*(3+a*4);e.band(n,1.93,59+12*a,5,9+a*18,o[0],.38+.27*a,23+a*43,3),e.band(n,1.93,60+12*a,6,2,o[2],.93,23+a*43,6)}if(a>.95)for(let t=0;t<8;t++)e.shard(e.polar(M*t/8,52,11),2.6,24+16*Math.sin(r*14+t),t,Ar,o[0],.84)}}function Br(e,t,n,r,i,a,o,s,c){if(c<=.01)return;let l=n-t;for(let[n,u,d,f]of[[1.3,s[1],.45,-2],[1,s[0],.89,0],[.31,s[2],1,1],[.09,Ar,.95,2]])e.band(t,l,r,i+f,o*n,u,c*d,a,o*n*.46,21);e.band(t+l*.17,l*.77,r+7,i+3,3.2,s[2],c*.62,a,1.4,17)}function Vr(e,t,n,r,i){let a=t.action,o=Zt[t.id],s=a.m.kind,c=a.range,l=kr(t);e.origin(t.x,t.y,a.angle,0,r?1:i?.75:.53);let u=a.elapsed/a.duration,d=Or((u-.088)/.8)**.61,f=.8+.34*(a.charged||0);if(!d)return;let p=F((u-.21)/.41),m=d*f;if(wr(e,t,u,l,m),s===`evade`)for(let t of[-1,1])e.band(Dr+.31*t,t*.83,44,16,10,0xe0fcff,d*.45,11,4);else if(s===`arc`){let t=-1.73+2.71*p;Br(e,t-1.9,t+.42,c*.92,24,11,32,o,m),Br(e,1.35-t,.21-t,c*.76,42,-27,17,o,m*.88)}else if(s===`grab`||s===`bite`){let n=.09+(1-I((u-.175)/.244))*.89,s=a.grip&&!a.grip.respawn&&!a.grip.burrow?a.grip:null,d=s?Math.min(c,Math.max(36,N(t,s)-8)):c*(.42+.45*p);if(s){e.origin(t.x,t.y,Math.atan2(s.y-t.y,s.x-t.x),0,r?1:i?.75:.53);let n=F((u-.39)/.44);for(let t of[-1,1]){let r=t*(s.helper?13:22);for(let i=0;i<2;i++){let a=26+(d-26)*(1-n);e.ribbon(n=>{let o=a+n*(d+20-a),s=r*(.6+.48*n)+t*Or(n)*(11+i*7),c=l+2+i*10+Or(n)*7,u=(1-n)*Or(n)*(i?5:11);return[e.point(o,s,c),e.point(o,s+t*u,c+u)]},i?Ar:o[0],m*Or((u-.38)/.49),10)}}}for(let r of[-1,1]){let i=r*(n+.03);if(Br(e,i+r*1.02,i,d,l-4,8,29,o,m),t.id!==0)for(let t=0;t<4;t++){let n=i+r*(t*.135+.14);e.tri(e.polar(n,d-14,21),e.polar(n+r*.085,d-11,19),e.polar(n-r*.09,d-35,34),o[2],m)}}e.glow(e.point(d,0,22),41,o[0],.73*m)}else if(s===`rush`||s===`rebound`||s===`swoop`||s===`dive`){let t=s===`rebound`||s===`dive`,n=hr(a);for(let t of[-1,1])for(let r=0;r<3;r++)e.ribbon(i=>{let a=52-i*(125+55*p),o=t*(9+r*13+34*i+11*Math.sin(i*4.71)),s=l+n-9+r*11+Math.sin(i*Dr)*17,c=Or(i)*(r===1?14:7)*m;return[e.point(a,o,s),e.point(a,o+t*c,s-.68*c)]},r===1?o[0]:o[2],m*(r===1?.82:.64),14);s===`dive`?rn(e,(u-.55)/.46,123,o):t?rn(e,(u-.28)/.7,c*.68,o):Br(e,-1.1,1.1,79,11+n,6,14,o,m)}else if(s===`sweep`||s===`wind`){for(let t=0;t<3;t++){let n=t*M/3+u*5;Br(e,n,n+2.4,c*(.46+.53*F(u))*(1-t*.078),11+t*9,31,t===0?25:12,o,m)}rn(e,(u-.26)/.62,c,o,.77)}else if(s===`lift`||s===`toss`){for(let t of[-1,1])for(let[n,r]of[[21,o[0]],[6,o[2]]])e.ribbon(r=>{let i=-1.08+p*1.94+1.42*r,a=Math.cos(i)*123,o=20+Math.sin(i)*99;return[e.point(a,t*22,o),e.point(a-n*Or(r),t*(22+n*.64*Or(r)),o-n*Or(r))]},r,m,25);e.glow(e.point(70,0,l+78*p),76,o[0],m*.6)}else{let t=s===`venom`?c*p:59;for(let r=0;r<9;r++){let i=r*M/9+n,a=32*Math.cos(i),s=32*Math.sin(i);e.tri(e.point(14,a,l+s),e.point(14,a*.61,l+s*.61),e.point(t+21,0,l-9),r%2?o[2]:o[0],m)}}}function Hr(e,t,n,r){let i=$t(t.brace/kt),a=.61+.39*F(i*4),o=57+a*7,s=r?0xff735c:5496821,c=r?0xffda8c:0xe3fcff;e.origin(t.x,t.y,t.angle,kr(t)-9,n?1:.84);let l=Math.acos(-.25),u=1-.32*I(i);for(let t=-3;t<=3;t++){let n=2*t*l/7,r=e.polar(n,o,18),d=(t,r)=>{let i=(t+.5)*Dr/3;return e.polar(n+Math.cos(i)*r*.286,o-2*r,18+Math.sin(i)*22*r*a)};for(let n=0;n<6;n++){let a=d(n,1),o=d(n+1,1);e.tri(r,a,o,s,(.13+.21*(1-i))*u),e.quad(a,o,d(n+1,.9),d(n,.9),t===0||n===1?c:s,u)}}let d=Zt[t.id],f=o+4;for(let t of[-1,1])e.tri(e.polar(0,f,36),e.polar(.18*t,f,18),e.polar(0,f,0),t===1?d[0]:d[2],.84*u),e.band(.21*t,t*1.43,f,8,3,d[0],u*.91,20,5,13);e.glow(e.polar(0,o,20),63,s,.39*u)}function Ur(e,t,n,r){let i=t.u.id,a=Zt[i],o=t.a.m.kind===`seed`?1:1.32,s=19+13*Math.sin(Dr*t.d/t.a.range)+(mt(t.u)?32*(1-I(t.d/198)):0);e.origin(t.x,t.y,t.angle,s,r?1:.8);let c=Math.min(t.d+8,53*o),l=e.point(9,0);e.glow(l,29*o,a[0],.55);for(let t=0;t<2;t++){let r=t*Dr+n*17;e.ribbon(t=>{let n=r+t*(i===4||i===8?7:1.86),a=Math.cos(n)*6*o,s=Math.sin(n)*6*o;return[e.point(-c*t,a,s),e.point(-c*t,a*.47,s+(1-t)*6*o)]},t?a[2]:a[0],.92,9)}Sr(e,t,n)}function Wr(e,t,n,r){let i=jt(t,n);if(i.thrust<.08)return;let a=r?0xff9a36:5895167,o=i.fly?49:7,s=i.fly?36:21,c=i.thrust*.87;e.origin(i.x,i.y,i.angle,i.up,c);for(let t of[-1,1])e.ribbon(n=>{let r=t*(5+n*11),a=Or(n)*(i.fly?5:3),c=n*n*o+(i.fly?3:-2);return[e.point(10-n*s,r,c),e.point(10-n*s,r+t*a,c+a)]},t===1?a:Ar,.91,9);if(i.snap>.05&&i.hit){e.origin(i.hit.hitX,i.hit.hitY,i.hit.angle,i.hit.height,i.snap),e.glow(e.point(0,0,0),i.fly?35:21,0xffda67,.81);for(let t=0;t<4;t++){let n=t*1.57+.5;e.tri(e.point(0,0,0),e.polar(n,17,i.fly?11:7),e.polar(n+.46,6,2),t%2?a:Ar,.95)}}}function Gr(e,t,n,r,i){n.begin(i);let a=t.player,o=t.age,s=i?1020:Math.max(680,1340/e.trackingZoom),c=e=>N(e,a)<s;if(i||Vn(e,t,n),Qn(n,t,c),e.aids?.length){e.aids=e.aids.filter(e=>o-e.at<.51&&!e.unit.respawn);for(let t of e.aids){let e=t.unit,r=(o-t.at)/.51;if(!c(e))continue;let i=Zt[t.source.id];n.origin(e.x,e.y,e.angle,kr(e)-13,(1-I(r))*(e===a?1:.76));let s=37*F(r);for(let e=0;e<5;e++){let a=e*M/5+r*.44,o=38+12*r;if(t.kind===`shield`)n.band(a,1.11,o+9,0,4,i[0],.51,0,s+11,8),n.band(a,1.06,o+10,s+9,3,i[2],.92,0,3,7);else if(t.kind===`heal`){let e=n.polar(a,o,s+8);n.shard(e,3,12,a,i[2],i[0],.93),n.shard(e,7,3,a,i[2],i[0],.93,1)}else{let t=(e-2)*16;n.tri(n.point(27-53*r,t,19),n.point(-18-68*r,t,7),n.point(-68-54*r,t,21),e%2?i[0]:i[2],.78)}}n.glow(n.point(0,0,15),63,i[0],.33)}}e.bursts=e.bursts.filter(e=>o-e.at<(e.caught?1.38:Qt[e.id]));for(let t of e.bursts)c(t)&&vn(n,t,o-t.at,t.unit===a);for(let e of t.units){if(!c(e)||!t.visible(e,a.side)||e.burrow)continue;let r=e.side!==a.side,i=Pr(e),s=Nr(e);i&&o-i.at<.2&&Cr(n,e,o,e===a,i),s&&e.id===0&&Tr(n,e,o,e===a,s),e.guarding&&Hr(n,e,e===a,r),e.action&&Vr(n,e,o,e===a,r)}for(let e of t.shots)c(e)&&Ur(n,e,o,e.u===a);for(let e of t.helpers)(e.kind!==`march`||e.cool>.45)&&c(e)&&Wr(n,e,o,e.side!==a.side);if(e.fx)for(let r of e.fx)r.type===`spark`&&r.id!=null&&c(r)&&Er(n,r,t);r&&!a.respawn&&zr(n,a,r,o),n.finish()}var Kr=new Set([`hit`,`guard`,`ko`,`break`,`crack`,`destroy`,`collapse`]),qr={break:`파손`,guard:`패링`,ko:`다운`,destroy:`창고 파괴`,collapse:`벌집 파괴`},Jr=[`#c7fc72`,`#ffbd3f`,`#8fbaff`,`#ffa227`,`#70e7ff`,`#5ae7f7`,`#b5bcff`,`#ff9162`,`#ff8253`,`#ffb345`];function Yr(e){return e.stagger?Math.sin(e.stagger/e.staggerTime*Math.PI)*(e.staggerKind===`grab`?.26:1):0}function Xr(e){if(!e.tossFrom)return e;let t=P((e.age-e.tossFrom.age)/.246,0,1);if(t===1)return e;let n=t*t*(3-2*t);return{x:e.tossFrom.x*(1-n)+e.x*n,y:e.tossFrom.y*(1-n)+e.y*n,arc:4*t*(1-t)*65,turn:Math.sin(t*Math.PI)*1.03}}function Zr(e,t,n){if(t.type===`pickup`||(t.type===`pod`||t.type===`bounty`)&&t.unit===n.player){if(t.unit===n.player||N(n.player,t)<420){let n=t.type===`pickup`;e.fx.push({type:`text`,x:t.x,y:t.y,lift:n?71:t.type===`bounty`?60:28,offset:34,t:0,life:.8,priority:!0,big:!1,caption:`+`+t.amount+(n?` HP`:`G`),color:n?`#acff8b`:`#ffdb6f`})}return}if(!Kr.has(t.type))return;let r=n.player,i=t.source===r,a=t.victim===r||t.unit===r,o=t.type===`guard`,s=t.type===`destroy`||t.type===`collapse`,c=a||i,l=N(r,t)<480;if(!c&&!l&&t.type!==`destroy`)return;let u=Jt(t.kind)&&!t.firstPulse||t.kind===`helper`,d=!!t.victim?.helper,f=t.kind===`seed`||t.firstPulse,p=t.type===`ko`||t.type===`break`||t.type===`crack`||s,m=!!(t.critical||o||p||t.heavy||!f&&!d&&t.damage>=19),h=c&&!d&&!u,g=t.victim?.bio?t.victim:t.unit,_=t.lift??(t.victim?.ward?77:t.victim?.food?81:g?.bio&&mt(g)?73:24),v=o?`#7ffaff`:a?`#ff7951`:Jr[t.source?.id]||`#ffcc65`,y={x:t.x,y:t.y,t:0,lift:_,color:v,angle:t.angle||0,big:m&&h};if(o&&(y.x-=Math.cos(y.angle)*44,y.y-=Math.sin(y.angle)*44),(t.type===`hit`||o||t.type===`crack`||s)&&(!u||c&&t.kind!==`helper`)){let n=u?13:d?t.displaced&&i?30:17:h?m?54:f?25:38:20,r=o?t.unit?.id:t.source?.id,a=(o||t.type===`hit`)&&c&&!u&&Number.isInteger(r)&&r>=0&&r<10&&(o||t.source.bio);e.fx.push({...y,type:`spark`,kind:o?`guard`:t.kind,size:n,life:m?.228:.162,...a?{id:r,source:t.source,victim:o?t.unit:t.victim,critical:t.critical}:{}})}if((c||s)&&!d){let n=(t.rear?`후방 `:``)+(t.critical?`치명타 `:``),r=(o&&t.unit?.tagTime?``:qr[t.type])||(t.damage?n+`−`+t.damage:``);if(r){let i=p||o||!!n,s=n?t:i?t.type:t.victim,c=e.fx.find(e=>e.key===s&&e.type===`text`&&e.t<.15);if(c&&t.damage&&!i)c.damage+=t.damage,c.caption=`−`+c.damage,c.t=0;else if(!c&&(!u||t.kind!==`helper`||t.damage>=5)){let n=g?.tossFrom&&t.kind===`lift`?g.tossFrom:g||t;e.fx.push({...y,type:`text`,caption:r,key:s,damage:t.damage,x:n.x,y:n.y,life:i?.74:.55,priority:i,offset:i?0:a?-46:49,color:o?`#9efbff`:t.critical?`#ffce53`:a?`#ff8c68`:i?`#ffdc72`:m?`#ffe29b`:`#fffced`})}}}if(!h&&!(s&&l))return;let b=p?.094:o?.086:m?.072:f?.036:.054,x=p?8.4:o?6.6:m?6.2:f?2.1:4.6;!p&&!o&&e.hitAge<.105&&e.hitAge>0||(e.hitStop=Math.max(e.hitStop||0,b),(x>=(e.recoil||0)||e.hitAge>.05)&&(e.recoil=x,e.kick=t.angle??(i?r.angle:r.angle+Math.PI),e.hitAge=0),e.shake=Math.max(e.shake||0,x*.29))}function Qr(e,t){let n=e.hitAge||0;if(e.hitAge=n+t,!e.recoil||n>.235)return e.recoil=0,{x:0,z:0,zoom:1};let r=e.recoil*(1-P(n/.235,0,1))**2,i=r*Math.cos(33*n);return{x:Math.cos(e.kick)*i,z:Math.sin(e.kick)*i,zoom:1+r*.0028}}function $r(e,t,n){for(let t of e)t.small=!t.own&&e.some(e=>e!==t&&Math.abs(t.x-e.x)<104&&Math.abs(t.y-e.y)<46),t.bar=t.own?90:t.small?51:72,t.w=Math.max(t.nameWidth*.5+2,t.bar*.5+(t.small?3:13)),t.h=t.small?12:16;let r=[...e].sort((e,t)=>Number(t.own)-Number(e.own)||t.y-e.y||e.u.index-t.u.index);for(let i of r){let r=1/0,a=i.x>=n*.5?1:-1;for(let o=0;o<=e.length;o++){let s=i.y-o*(i.small?27:34);if(s<26&&o)break;let c=s-4;for(let l of[0,1,-1,2,-2,3,-3]){let u=i.x+l*a*16,d=o*32+Math.abs(l)*16+ +(l<0);if(!(d>=r)){(u<i.w||u>n-i.w)&&(d+=39);for(let e of t)Math.abs(c-e.y)<i.h+e.h+1&&Math.abs(u-e.x)<i.w+e.w+2&&(d+=300);if(!i.own)for(let t of e)t!==i&&Math.abs(u-t.x)<i.w+23&&Math.abs(c-t.center)<i.h+17&&(d+=t.own?99:45);d>=r||(r=d,i.left=u,i.top=s)}}if(r<(o+1)*32)break}t.push({x:i.left,y:i.top-4,w:i.w,h:i.h})}return r}function ei(e,t,n,r,i){let a=n.kind===`blade`,o=n.kind===`mist`||n.kind===`acid`,s=n.kind===`heal`;if(!a&&!o&&!s)return;let c=a?i?`#ffe2a5`:`#d1f6a6`:s?`#beffa4`:`#f6ee83`,l=a?4:s?6:11;e.save(),e.lineCap=`round`;for(let i=0;i<l;i++){let o=i*2.39+(a?4.2*r:.046*r),l=(i*.618+r*(a?1.75:s?1.58:2.84))%1,u=n.radius*(a?.74+.12*Math.sin(i*3.55):.31+.53*Math.abs(Math.cos(i*39)));e.globalAlpha=(a?.66:.71)*Math.sin(l*Math.PI)*Math.min(1,n.time*4),e.strokeStyle=c;let d=(e,r)=>t(n.x+u*Math.cos(e),n.y+u*Math.sin(e),r);if(e.beginPath(),a){let t=d(o,10+25*l);e.moveTo(t.x,t.y);for(let t=1;t<=10;t++){let n=d(o+t*.049,10+25*l-t*.68);e.lineTo(n.x,n.y)}for(let t=10;t>=0;t--){let n=d(o+t*.049,10+25*l-t*.68+5*Math.sin(.314*t));e.lineTo(n.x,n.y)}e.fillStyle=c,e.fill()}else if(s){let t=d(o,7+l*43);e.lineWidth=2,e.moveTo(t.x-4,t.y),e.lineTo(t.x+4,t.y),e.moveTo(t.x,t.y-4),e.lineTo(t.x,t.y+4),e.stroke()}else{let t=d(o,5+(1-l)*69);e.lineWidth=1.75,e.moveTo(t.x,t.y),e.lineTo(t.x+1.7,t.y-8),e.stroke()}}e.restore()}var ti=.68,ni=.21,ri=Math.PI/5;function ii(e,t){return e?{turn:Math.PI/2-ri,zoom:1.29}:{turn:0,zoom:1}}var ai=Math.cos(ri),oi=Math.sin(ri),si=.96/Math.max(Ge.width*ai+Ge.height*oi,Ge.width*oi+Ge.height*ai);function ci(e,t,n){let i=e-Ge.width/2,o=t-Ge.height/2,s={x:.5+si*(i*ai-o*oi),y:.5+si*(i*oi+o*ai)};return a(n)?r(!0,s):s}function li(e,t,n){return a(n)&&(e=1-e,t=1-t),{x:Ge.width/2+((e-.5)*ai+(t-.5)*oi)/si,y:Ge.height/2+((t-.5)*ai-(e-.5)*oi)/si}}var ui=(e,t,n)=>Math.max(0,He(e,t,n)),di=e=>hr(e.action),fi=e=>e.burrow?0:e.height*119+(mt(e)?70+(e.flightRise||0):0)+[56,46,44,36,32,33,32,36,31,31][e.id],pi=31,mi=2*Math.tan(pi*Math.PI/360),hi=new A,gi=class extends oe{constructor(){super(32,1,8,8e3),this.tilt=.76,this.yaw=ri,this.field=Ge,this.frame(Ge.width/2,Ge.height/2,1.6,1)}surface(e,t){return this.floor?Math.max(0,this.floor(e,t)):ui(e,t,this.field)}orbit(e,t,n,r,i,a,o,s){this.lookFloor=t-22,this.fov=s,this.yaw=r,this.tilt=i,this.aspect=o;let c=this.radius=a/(2*Math.tan(s*Math.PI/360)),l=c*Math.cos(i);this.position.set(e+l*Math.sin(r),t+c*Math.sin(i),n+l*Math.cos(r)),this.lookAt(e,t,n),this.updateProjectionMatrix(),this.updateMatrixWorld()}frame(e,t,n,r=1,i=0,a){let o=ri+i,s=Math.min(.92,Math.max(.48,.76-(r-1)*.23)),c=Math.max(700,(n<1?720+120*n:840)/n)/r,l=this.surface(e,t)+22;if(a&&!a.respawn&&(mt(a)||a.height)){let n=di(a),i=this.surface(a.x,a.y),u=i+fi(a)+n,d=(mt(a)?54+(a.flightRise||0):24)+a.height*119+n,f=(a.x-e)*Math.sin(o)+(a.y-t)*Math.cos(o),p=f+d*(ti*Math.sin(o)+ni*Math.cos(o)),m=Math.cos(s),h=Math.sin(s),g=.35,_=.245,v=g/(m+g*mi*h),y=_/(m-_*mi*h),b=u-f*(h-g*mi*m)*v/g,x=i-p*(h+_*mi*m)*y/_;c=Math.max(c,(b-x)/(v+y));let S=P((r-1.29)/1.06,0,1),C=S*S*(3-2*S)*((mt(a)?26:0)+.005*n*n+65*a.height);l=P(l+C,b-v*c,x+y*c)}this.orbit(e,l,t,o,s,c,n,pi)}ground(e,t){let n=hi.set(2*e-1,1-2*t,.5).unproject(this).sub(this.position),r=this.position,i=this.lookFloor??10,a,o;for(let e=0;e<6;e++){let e=(i-r.y)/Math.min(-1e-5,n.y);a=r.x+e*n.x,o=r.z+e*n.z;let t=this.surface(a,o);if(Math.abs(t-i)<.02)return{x:a,y:o};i=t}let s=0,c=Math.min(390,r.y-1);for(let e=0;e<15;e++){let e=(s+c)/2,t=(e-r.y)/Math.min(-1e-5,n.y);a=r.x+t*n.x,o=r.z+t*n.z,e>this.surface(a,o)?c=e:s=e}return{x:a,y:o}}screen(e,t,n=0){return hi.set(e,this.surface(e,t)+n,t).project(this),{x:.5+hi.x*.5,y:.5-hi.y*.5,visible:hi.z<1&&hi.z>=-1}}vector(e,t){let n=Math.sin(this.yaw),r=Math.cos(this.yaw),i=t/Math.sin(this.tilt),a=Math.hypot(e,t)/(Math.hypot(e,i)||1);return{x:(r*e+n*i)*a,y:(-n*e+r*i)*a}}},_i=[`#58ddfc`,`#ff6957`];function vi(e,t,n,r,i=14,a=`#fff2c9`){e.font=`800 `+i+`px "Pretendard Variable",sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineWidth=3.2,e.lineJoin=`round`,e.strokeStyle=`#06131ae8`,e.strokeText(r,t,n),e.fillStyle=a,e.fillText(r,t,n)}function yi(e,t,n,r,i,a,o,s,c){if(e.save(),e.translate(Math.round(t-a*.5),Math.round(n)),e.fillStyle=`#06131bf5`,e.fillRect(-2,-2,a+4,o+5),e.fillStyle=`#3e2024`,e.fillRect(0,0,a,o),c&&(e.fillStyle=`#f9ad4b`,e.fillRect(0,0,a*P(c.chip/c.bio.hp,0,1),o),e.fillStyle=`#0c2a4b`,e.fillRect(0,o+1,a,2),e.fillStyle=`#55a8ff`,e.fillRect(0,o+1,a*c.mana/100,2),Bt(c)&&(e.strokeStyle=`#7ddaff`,e.lineWidth=1.25,e.strokeRect(-2,-2,a+4,o+6))),e.fillStyle=i,e.fillRect(0,0,a*P(r,0,1),o),e.fillStyle=`#fff7`,e.fillRect(0,0,a*P(r,0,1),1.4),a>50){e.fillStyle=`#0615229c`;for(let t=1;t<6;t++)e.fillRect(Math.round(a*t/6),0,1,o)}s&&(e.fillStyle=`#071e25`,e.fillRect(-18,-5,18,18),e.strokeStyle=`#ddb879`,e.lineWidth=1,e.strokeRect(-18,-5,18,18),vi(e,-9,4.5,s,12)),e.restore()}function bi(e,t){let n=this.habitat.cam,r=d(t),i=null,a=1,o=[...t.units.filter(e=>t.visible(e,r)&&(e.side!==r||e===t.player)),...t.wards,...t.food,...t.helpers,...t.zones.filter(e=>e.totem),...t.pods.filter(e=>e.active),...t.fruits];for(let s of o){if(s!==t.player&&!s.pod&&!s.fruit&&(s.side===r||!s.hp))continue;let o=s.bio?fi(s):s.food?164:s.ward?s.outer?107:142:s.totem?83:s.pod?55:s.fruit?42:20,c=n.screen(s.x,s.y,o*.5);if(!c.visible)continue;let l=n.screen(s.x,s.y,o),u=(s.bio?32:s.food?85:s.ward?49:s.totem?31:s.pod||s.fruit?23:19)*innerHeight/700*this.trackingZoom,d=(e.x-c.x*innerWidth)/Math.max(17,u),f=(e.y-c.y*innerHeight)/Math.max(18,u*.8,Math.abs(c.y-l.y)*innerHeight+9),p=d*d+f*f;p<a&&(a=p,i=s)}return i}function xi(e,t,n,r){let i=this.habitat.cam,a=this.t,o=d(t),s=Math.max(.66,Math.min(1.5,this.layer.height/840)),l=this.layer.width/s,f=this.layer.height/s;e.setTransform(s,0,0,s,0,0);let p=(e,t,n=0)=>{let r=i.screen(e,t,n);return{x:r.x*l,y:r.y*f,visible:r.visible&&r.x>-.24&&r.x<1.24&&r.y>-.28&&r.y<1.28}};function m(t,n,r=3){let i=p(t,n,r);e.lineTo(i.x,i.y)}function h(t,n,r=2){n&&(e.fillStyle=n,e.fill()),e.strokeStyle=t,e.lineWidth=r,e.stroke()}function g(t,n,r,i,a=2,o=0,s=M,c=3,l=!1){let u=Math.max(14,Math.ceil(n*.062*s));e.beginPath(),l&&m(t.x,t.y,c);for(let e=0;e<=u;e++){let r=o+s*e/u;m(t.x+Math.cos(r)*n,t.y+Math.sin(r)*n,c)}l&&e.closePath(),h(r,i,a)}function _(t,n,r,i=!1){let a=Pt(t,n),o=Mt(t,a),s=i?`#ff785b`:`#89ffff`,c=i?`#eb42351b`:`#42cdec2f`;if(Vt(a.kind))g(t,o,s,c);else if(It(a.kind)||a.kind===`spray`||a.kind===`mist`){let n=a.kind===`spray`?16:31,i=(e,n)=>m(t.x+e*Math.cos(r)-n*Math.sin(r),t.y+n*Math.cos(r)+e*Math.sin(r));e.beginPath();for(let e of[-1,1])i(e===-1?0:o-44,n*e),e===-1?(i(o-44,-n),i(o-44,-n*1.65),i(o,0),i(o-44,n*1.65)):i(0,n);e.closePath(),h(s,c),(a.kind===`dive`||a.kind===`mist`)&&g({x:t.x+Math.cos(r)*(o-41),y:t.y+Math.sin(r)*(o-41)},104,s,c)}else{let e=a.kind===`arc`?1.25:.69;g(t,o,s,c,2,r-e,2*e,4,!0)}}let v=t.player;this.attackCursor&&g(v,v.bio.shot.reach,`#ffdb80c9`,null,1.6);let y=this.destination;y&&g(y,y.target?48:12+21*(a*2.7%1),y.attackMove?`#ffbc53`:y.target?.pod?`#ffd565`:y.target&&!y.target.fruit?`#ff865b`:`#cef995`,null,2.6);let b=[],x=[];for(let e of[...t.wards,...t.food]){if(e.gone||!e.hp)continue;let t=p(e.x,e.y,e.food?189:e.outer?121:159);t.visible&&b.push({x:t.x,y:t.y-5,w:e.outer?42:64,h:15})}for(let n of t.units){if(!t.visible(n,o))continue;let r=Xr(n),i=(r.arc||0)+(this.habitat.actors[n.index]?.labelRise||0),a=p(r.x,r.y,fi(n)+i);if(!a.visible)continue;let s=v===n,c=n.confused?`혼란`:n.burrow?`잠복`:n.tagTime?n.tag:n.perch?`나무 위`:n.bio.name;e.font=`800 13px "Pretendard Variable",sans-serif`;let l=a.y-22-9*this.trackingZoom,u=p(r.x,r.y,fi(n)*.55+i).y;x.push({x:a.x,y:l,u:n,own:s,name:c,center:u,nameWidth:e.measureText(c).width})}$r(x,b,l);for(let e of x)b.push({x:e.x,y:e.center,w:e.own?98:71,h:46});er(e,t,this.details,p,g,this.touch,b);for(let n of t.zones)if(n.totem){let r=p(n.x,n.y,97);r.visible&&yi(e,r.x,r.y,n.hp/n.max,_i[u(t,n.side)],52,4)}for(let{z:n,enemy:r,margin:i}of Dt(t,this.details)){let t=r?`#ff9270`:n.kind===`heal`?`#91e9a1`:`#73e5fa`,o=Math.atan2(v.y-n.y,v.x-n.x),s=!r&&!this.details&&i<-58,c=!r&&!this.details&&[`pool`,`blade`,`acid`,`mist`].includes(n.kind);this.habitat.real||ei(e,p,n,a,r),e.save(),e.globalAlpha=P(n.time*4,.34,1),r&&e.setLineDash([10,6]),c||(s?g(n,n.radius,t+`ac`,null,1.5,o-.94,1.88):g(n,n.radius,t+`c5`,t+(r?`12`:`09`),r?1.82:1.42)),e.restore();let u=(r?`적 `:`아군 `)+qt[n.kind]+` · `+vt(n,v)+`  `+Math.ceil(n.time)+`초`;e.font=`700 12px "Pretendard Variable",sans-serif`;let d=e.measureText(u).width/2+6;for(let r of s&&!c?[0,.59,-.59]:[0,.7,-.7,1.46,-1.46,2.43,-2.43,Math.PI]){let i=o+r,a=p(n.x+Math.cos(i)*n.radius,n.y+Math.sin(i)*n.radius,5),{x:s,y:c}=a;if(!(!a.visible||s<d||s>l-d||c<88||c>f-122||s>l-225-d&&c>f-256)&&!b.some(e=>Math.abs(e.x-s)<e.w+d&&Math.abs(e.y-c)<e.h+14)){b.push({x:s,y:c,w:d,h:14}),e.fillStyle=`#061319de`,e.beginPath(),e.roundRect(s-d,c-9.5,2*d,19,3),e.fill(),vi(e,s,c+.5,u,12,t);break}}}for(let n of t.wards){if(!n.hp)continue;let r=p(n.x,n.y,n.outer?121:159);if(!r.visible)continue;let i=c(t,n),a=i&&!v.respawn&&N(n,v)<398,o=!!n.wardLink?.hp,s=o?`#b69e77`:_i[u(t,n.side)];if(i&&(this.details||a)){let t=this.details?Math.PI:.58,r=Math.atan2(v.y-n.y,v.x-n.x);e.save(),e.setLineDash([11,8]),g(n,320,`#ff9a75c9`,null,1.7,r-t,t*2),e.restore()}yi(e,r.x,r.y,n.hp/n.max,s,n.outer?80:100,6),n.focus===v||t.volleys.some(e=>e.from===n&&e.target===v)?vi(e,r.x,r.y-13,`나를 조준 중`,14,`#ff8055`):(a||y?.target===n)&&vi(e,r.x,r.y-12,n.outer?`전초 벌집`:o?`안쪽 벌집 · 보호 중`:`안쪽 벌집`,13)}for(let n of t.food)if(!n.gone){let r=p(n.x,n.y,189);if(!r.visible)continue;yi(e,r.x,r.y,n.hp/n.max,_i[u(t,n.side)],115,7),vi(e,r.x,r.y-14,n.wardLink?.hp?`먹이 창고 · 보호 중`:`먹이 창고`,15)}for(let n of this.habitat.real?[]:t.volleys){let r=N(n,n.target)/Math.max(1,N(n.from,n.target)),i=p(n.x,n.y,19+r*(n.from.outer?92:126));i.visible&&(e.beginPath(),e.arc(i.x,i.y,6.5,0,M),h(_i[u(t,n.from.side)],`#fff9da`,3))}for(let n of t.helpers){let r=jt(n,t.age),i=p(r.x,r.y,r.up+21);i.visible&&(n.hp<n.max||this.details||n===y?.target)&&yi(e,i.x,i.y,n.hp/n.max,_i[u(t,n.side)],22,2)}for(let{u:t,own:n}of x){let r=t.action;if(t.side!==o&&r&&r.elapsed<.17&&r.slot<2&&!v.respawn&&N(v,t)<r.range+62&&(Vt(r.m.kind)||Math.cos(Math.atan2(v.y-t.y,v.x-t.x)-r.angle)>.12)&&_(t,r.slot,r.angle,!0),n){let n=Math.cos(t.angle),r=Math.sin(t.angle);e.beginPath(),m(t.x+n*68,t.y+r*68),m(t.x+n*56-r*7,t.y+r*56+n*7),m(t.x+n*59,t.y+r*59),m(t.x+n*56+r*7,t.y+r*56-n*7),e.closePath(),h(`#172116`,`#ffeda2`,1.3)}}if(r&&!v.respawn){if(r.slot===3){let n=r.preview||St(t,v,r.point||v),i=v.bio.gift.kind;g(n,At(i,r.power),`#98e7f5`,`#7de3ff20`,1.85);let a=p(n.x,n.y,3);e.fillStyle=`#dcffff`,e.beginPath(),e.arc(a.x,a.y,4,0,M),e.fill(),N(n,v)>85&&(e.save(),e.setLineDash([6,6]),e.beginPath(),m(v.x,v.y),m(n.x,n.y),h(`#e7fffa9c`,null,1.7),e.restore())}else _(v,r.slot,r.angle)}for(let n of x){let{u:r,own:i,name:a,small:o,bar:s,left:c,top:l}=n,d=i?`#95ed76`:_i[u(t,r.side)];Math.hypot(c-n.x,l-n.y)>20&&(e.beginPath(),e.moveTo(c,l+5),e.lineTo(n.x,n.y+9),e.lineWidth=1,e.strokeStyle=d+`bf`,e.stroke()),yi(e,c+(o?0:6),l,r.hp/r.bio.hp,d,s,o?4:6,o?0:r.level,o?null:r),vi(e,c,l-11,a,i?13:12,r.confused?`#ffda70`:i?`#ffedb6`:`#fff`)}for(let t of this.fx){t.t+=t.first?n:0,t.first=!0;let r=t.t/t.life,i=p(t.x,t.y,t.lift||24);if(!(!i.visible||r>=1)){if(e.save(),e.translate(i.x,i.y),t.type===`spark`){if(this.habitat.real){e.restore();continue}let n=p(t.x+32*Math.cos(t.angle),t.y+32*Math.sin(t.angle),t.lift);or(e,t,r,Math.atan2(n.y-i.y,n.x-i.x))}else{e.globalAlpha=P((1-r)*3,0,1);let n=1+.19*Math.sin(Math.min(1,r*4)*Math.PI);e.scale(n,n),vi(e,t.offset*(1+.39*r),(t.priority?-42:-6)-52*(1-(1-r)**2),t.caption,t.priority?17:t.big?22:17,t.color)}e.restore()}}this.fx=this.fx.filter(e=>e.t<e.life)}var R=10,Si=je.toHalfFloat,Ci=(e,t,n)=>Math.min(n,Math.max(t,e)),wi=(e,t)=>ht(e,t)*.97;function Ti(e,t,n){let r=Ci((Math.abs(n-e.height/2)-640+30*Math.sin(t*.023+n*.001)+17*Math.sin(t*.061+2)+9*Math.sin(t*.17))/120,0,1);return He(t,n,e)+2.2*Math.sin(t*.19+2*Math.sin(n*.012))*(1-r)-34*r}var Ei=class{constructor(e){this.field=e;let t=e.width,n=e.height,r=this.nx=(t+1400)/R+1,i=this.nz=(n+1400)/R+1,a=r*i;this.height=new Float32Array(a),this.shore=new Float32Array(a),this.clear=new Float32Array(a);let o=700/R,s=t/R,c=n/R,l=Object.create(e,{air:{value:{clearance:()=>-1}}});for(let i=0;i<=c;i++)for(let a=0;a<=s;a++){let s=a*R,c=i*R,u=(i+o)*r+a+o;this.height[u]=Ze(s,c,l),this.shore[u]=Je(s,c,e),this.clear[u]=e.paths.clearance(Math.min(s,t-.01),Math.min(c,n-.01))}for(let e=0;e<i;e++)for(let t=0;t<r;t++){let n=Ci(t,o,o+s),i=Ci(e,o,o+c);if(n===t&&i===e)continue;let a=Math.hypot(t-n,e-i)*R,l=e*r+t,u=i*r+n,d=t*R,f=e*R,p=16*Math.sin(d*.011+f*.004)+11*Math.sin(f*.016-d*.007),m=Math.min(1,a/260);this.height[l]=this.height[u]+(46*m+p)*m,this.shore[l]=Math.max(.2,this.shore[u]),this.clear[l]=this.clear[u]-a}this.soften(),this.data=new Uint16Array(a*4);for(let e=0;e<i;e++)for(let t=0;t<r;t++)this.texel(t,e);this.high=new v(this.data,r,i,E,ce),this.high.magFilter=this.high.minFilter=Oe,this.high.needsUpdate=!0,this.paint(),this.scarData=new Uint8Array(a),this.scar=new v(this.scarData,r,i,g,we),this.scar.magFilter=this.scar.minFilter=Oe,this.scar.unpackAlignment=1,this.scar.needsUpdate=!0,this.base=this.height.slice(),this.top=this.height,this.deck=this.high,e.battle===`clash`&&this.span()}span(){let{nx:e,nz:t,field:n}=this,r=this.height.slice();this.top=this.height.slice(),this.over=new Uint8Array(e*t);for(let i=0;i<t;i++){let t=i*R-700;if(Math.abs(t-n.height/2)>780)continue;let a=$e(n,t),o=wi(n,t);for(let s=Math.ceil((a-o-60+700)/R);s*R-700<a+o+60;s++){let c=s*R-700,l=i*e+s,u=Math.max(0,Math.abs(c-a)-o),d=Ti(n,Ci(c,a-o,a+o),t)-u*.8;d<=this.height[l]||(r[l]=d,this.over[l]=1,u<12&&(this.top[l]=d))}}this.deckData=this.data.slice();for(let t=0;t<r.length;t++)this.over[t]&&this.texel(t%e,Math.floor(t/e),r,this.deckData,!0);this.deck=new v(this.deckData,e,t,E,ce),this.deck.magFilter=this.deck.minFilter=Oe,this.deck.needsUpdate=!0}soften(){let{nx:e,nz:t,height:n,clear:r}=this,i=new Float32Array(n.length),a=new Float32Array(n.length),o=[.199,.176,.121,.065,.027,.0115];for(let[r,s,c,l]of[[n,i,1,e],[i,a,e,t]])for(let t=0;t<n.length;t++){let n=c===1?t%e:Math.floor(t/e),i=0;for(let e=-5;e<=5;e++)i+=r[t+c*(Ci(n+e,0,l-1)-n)]*o[Math.abs(e)];s[t]=i}for(let i=0;i<t;i++)for(let t=0;t<e;t++){let o=i*e+t,s=Ci((4-r[o])/40,0,1);if(!s)continue;let c=t*R-700,l=i*R-700,u=Ci((-20-r[o])/60,0,1)*Ci((this.free(c,l)-90)/60,0,1),d=7*Math.sin(c*.049+2.1*Math.sin(l*.021))*Math.sin(l*.043+1.7*Math.sin(c*.017))+5*Math.sin(c*.027-l*.034+1.2)+3*Math.sin(c*.091+l*.037)*Math.sin(l*.083-c*.021);n[o]+=(a[o]-n[o])*s*s*(3-2*s)+d*u}}texel(e,t,n=this.height,r=this.data,i=!1){let{nx:a,nz:o}=this,s=t*a+e,c=e?n[s-1]:n[s],l=e<a-1?n[s+1]:n[s],u=t?n[s-a]:n[s],d=t<o-1?n[s+a]:n[s],f=(c-l)/20,p=(u-d)/20,m=1/Math.hypot(f,1,p);r[s*4]=Si(n[s]),r[s*4+1]=Si(i?1:this.shore[s]),r[s*4+2]=Si(f*m),r[s*4+3]=Si(p*m)}paint(){let{nx:e,nz:t,field:n}=this,r=new Uint8Array(e*t*4),i=n.paths.groups.branch;for(let a=0;a<t;a++)for(let t=0;t<e;t++){let o=a*e+t,s=t*R-700,c=a*R-700,l=this.clear[o],u=13*Math.sin(.018*c+s*.014)+8*Math.sin(s*.027-c*.011)+6*Math.sin(c*.071-s*.058),d=s>=0&&c>=0&&s<n.width&&c<n.height?n.paths.ridge(s,c):0,f=0,p=0;if(d>.01){for(let e of i){let t=Ci(((s-e.a.x)*e.dx+(c-e.a.y)*e.dy)*e.inv,0,1),n=Math.hypot(s-e.a.x-t*e.dx,c-e.a.y-t*e.dy)/e.r,r=Math.max(0,1-n)**2,i=e.dx*e.dx+e.dy*e.dy;f+=r*(e.dx*e.dx-e.dy*e.dy)/i,p+=r*2*e.dx*e.dy/i}let e=Math.hypot(f,p)||1;f/=e,p/=e}r[o*4]=255*Ci((l-34+u)/62,0,1),r[o*4+1]=255*Ci((d-.03)*2.2,0,1),r[o*4+2]=127.5+127*f,r[o*4+3]=127.5+127*p}this.mark=new v(r,e,t),this.mark.magFilter=this.mark.minFilter=Oe,this.mark.needsUpdate=!0}at(e,t,n=this.height){let{nx:r,nz:i}=this,a=Ci((e+700)/R,0,r-1.001),o=Ci((t+700)/R,0,i-1.001),s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,d=c*r+s;return(n[d]*(1-l)+n[d+1]*l)*(1-u)+(n[d+r]*(1-l)+n[d+r+1]*l)*u}hole(e,t){return this.over!==void 0&&this.at(e,t,this.top)<-60}normal(e,t,n,r=9){return n.set(this.at(e-r,t)-this.at(e+r,t),2*r,this.at(e,t-r)-this.at(e,t+r)).normalize()}free(e,t){return qe(this.field,e,t)}refresh(e,t,n,r,i){t=Math.max(0,t-1),n=Math.max(0,n-1),r=Math.min(this.nx-1,r+1),i=Math.min(this.nz-1,i+1);for(let e=n;e<=i;e++)for(let n=t;n<=r;n++){this.texel(n,e);let t=e*this.nx+n;if(this.over&&!this.over[t]){this.top[t]=this.height[t];for(let e=t*4;e<t*4+4;e++)this.deckData[e]=this.data[e]}}this.changed?.(t,n,r,i);let a=e.getContext();for(let[o,s,c,l]of[[this.high,this.data,a.RGBA,a.HALF_FLOAT],[this.scar,this.scarData,a.RED,a.UNSIGNED_BYTE],...this.over?[[this.deck,this.deckData,a.RGBA,a.HALF_FLOAT]]:[]]){let u=e.properties.get(o).__webglTexture;u?(e.state.activeTexture(a.TEXTURE0),e.state.bindTexture(a.TEXTURE_2D,u),e.state.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),e.state.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.state.pixelStorei(a.UNPACK_ALIGNMENT,1),e.state.pixelStorei(a.UNPACK_ROW_LENGTH,this.nx),e.state.pixelStorei(a.UNPACK_SKIP_PIXELS,t),e.state.pixelStorei(a.UNPACK_SKIP_ROWS,n),a.texSubImage2D(a.TEXTURE_2D,0,t,n,r-t+1,i-n+1,c,l,s),e.state.pixelStorei(a.UNPACK_ROW_LENGTH,0),e.state.pixelStorei(a.UNPACK_SKIP_PIXELS,0),e.state.pixelStorei(a.UNPACK_SKIP_ROWS,0),e.state.unbindTexture()):o.needsUpdate=!0}}},Di=(...e)=>({value:new A(...e)}),Oi=(...e)=>({value:new k(...e)}),ki=()=>({value:null}),Ai=.68,ji=.21,z={uSun:{value:new A(-.68,1,-.21).normalize()},uSunCol:Di(3,2.7,2.3),uSH:{value:Array.from({length:9},()=>new A)},uEnv:ki(),uEnvK:Oi(1,5,1,1),uShade:ki(),uShadeM:{value:new Ae},uShadeK:Oi(1/2048,1.6,1.4,0),uMask:ki(),uLeafK:Oi(1/2600,.3,0,0),uWave:ki(),uHigh:ki(),uDeck:ki(),uStem:Oi(0,0,0,0),uAo:ki(),uWorld:Oi(1/301,1/485,1/3e3,1/4840),uTime:{value:0},uWet:{value:0},uWaterK:Di(.02,.011,.009),uWaterC:Di(.02,.05,.045),uFog:Oi(.4,.5,.55,0),uDeep:Oi(.1,.14,.18,0),uWin:{value:Array.from({length:6},()=>new k(0,0,0,0))},uSteps:{value:4},uHid:{value:new Float32Array(6)},uPush:{value:Array.from({length:8},()=>new k(0,-9999,0,0))},uWind:Oi(1,.3,.5,0),uRip:{value:Array.from({length:12},()=>new k(-999,-999,-100,0))},uPool:{value:[new k,new k]},uFlash:{value:Array.from({length:4},()=>new k)},uFlashCol:{value:Array.from({length:4},()=>new A)},uDamp:{value:[new k,new k]}},Mi=`
uniform vec3 cameraPosition;
uniform vec3 uSun, uSunCol, uSH[9], uWaterK, uWaterC, uFlashCol[4];
uniform vec4 uEnvK, uShadeK, uLeafK, uWorld, uFog, uDeep, uWind, uFlash[4], uDamp[2], uStem;
uniform mat4 uShadeM;
uniform float uTime, uWet, uSteps;
uniform sampler2D uHigh, uDeck, uAo, uMask, uWave;
// ground height, depth of the water's edge, slope x and z
vec4 fieldAt(vec2 p) { return textureLod(uHigh, ((p + 700.) * .1 + .5) * uWorld.xy, 0.); }
// the same for what lies, falls or spreads: over the ravine it is the back of the trunk (fieldmap.js)
vec4 deckAt(vec2 p) { return textureLod(uDeck, ((p + 700.) * .1 + .5) * uWorld.xy, 0.); }
// what lies on its bark lies higher, on the ridges of the furrows
float ridgeUp(vec2 p, float h, float up) { return uStem.z > .5 && h > fieldAt(p).x + 20. ? up : 0.; }
// beside that trunk there is nothing to lie on
bool overHole(vec2 p) {
  if (uStem.z < .5 || fieldAt(p).x > -60.) return false;
  float d = p.y - uStem.y, t = clamp((abs(d) - 305.) / 422., 0., 1.);
  float w = .97 * (229. + 12. * sin(.009 * d) + 9. * cos(.023 * d) + 50. * t * t * (3. - 2. * t));
  return abs(p.x - uStem.x - 34. * sin(d * .0038) + 14. * sin(d * .007)) > w;
}
`,Ni=`precision highp float;
precision highp int;
precision highp sampler2D;
uniform mat4 modelMatrix, viewMatrix, projectionMatrix;
${Mi}
`,Pi=`precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DArray;
precision highp sampler2DShadow;
precision highp samplerCube;
uniform mat4 viewMatrix;
${Mi}
uniform samplerCube uEnv;
uniform sampler2DShadow uShade;
layout(location = 0) out vec4 o;
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
// What hides an insect opens by k: that share of the samples of a pixel is given up (alphaToCoverage). Noise only
// settles between two numbers of samples, so nobody sees a screen of dots.
float opened(float k) {
  float a = 1. - k + (ign(gl_FragCoord.xy + 3.7) - .5) / uSteps;
  if (k > .97 || a < .5 / uSteps) discard;
  return uSteps < 1.5 ? 1. : min(a, 1.);
}
vec3 irradiance(vec3 n) {
  return uSH[0] + uSH[1] * n.y + uSH[2] * n.z + uSH[3] * n.x + uSH[4] * n.x * n.y + uSH[5] * n.y * n.z
    + uSH[6] * (3. * n.y * n.y - 1.) + uSH[7] * n.x * n.z + uSH[8] * (n.x * n.x - n.z * n.z);
}
vec2 envAB(float r, float nv) {
  vec4 q = r * vec4(-1., -.0275, -.572, .022) + vec4(1., .0425, 1.04, -.04);
  float a = min(q.x * q.x, exp2(-9.28 * nv)) * q.x + q.y;
  return vec2(-1.04, 1.04) * a + q.zw;
}
vec3 envLight(vec3 d, float r) {
  vec3 e = textureLod(uEnv, d, r * uEnvK.y).rgb;
  return e * e * uEnvK.x;
}
// Direct sun at a point: the shadow plate, then the holes in the canopy far above (round pictures of the sun).
float canopy(vec3 p) {
  float k = textureLod(uMask, (p.xz + p.y * vec2(${Ai}, ${ji})) * uLeafK.x + uLeafK.zw, 0.).b;
  return uLeafK.y + (1. - uLeafK.y) * k;
}
float sunlight(vec3 p, vec3 n) {
  vec3 q = (uShadeM * vec4(p + n * uShadeK.y, 1.)).xyz;
  if (min(q.x, q.y) < .003 || max(q.x, q.y) > .997) return 1.;
  float a = ign(gl_FragCoord.xy) * 6.2832;
  vec2 k = vec2(cos(a), sin(a)) * uShadeK.x * uShadeK.z;
  return .2 * (texture(uShade, vec3(q.xy, q.z)) + texture(uShade, vec3(q.xy + k, q.z))
    + texture(uShade, vec3(q.xy - k, q.z)) + texture(uShade, vec3(q.xy + 1.7 * vec2(-k.y, k.x), q.z))
    + texture(uShade, vec3(q.xy - 1.7 * vec2(-k.y, k.x), q.z)));
}
// albedo a, normal n, towards the eye v, roughness r, reflectance f0, ambient visibility ao, sun s, leaf-like
// see-through share and its colour
vec3 lit(vec3 a, vec3 n, vec3 v, float r, float f0, float ao, float s, vec3 through) {
  float nl = dot(n, uSun), nv = max(dot(n, v), .04), front = max(nl, 0.);
  vec3 h = normalize(uSun + v);
  float nh = max(dot(n, h), 0.), lh = max(dot(uSun, h), .1), a2 = r * r * r * r;
  float d = nh * nh * (a2 - 1.) + 1.0001;
  float spec = a2 / (d * d * lh * lh * (r * r * 4. + 2.));
  vec2 ab = envAB(r, nv);
  vec3 w = reflect(-v, n);
  float so = clamp(pow(nv + ao, exp2(-16. * r - 1.)) - 1. + ao, 0., 1.);
  vec3 c = a * front * uSunCol * s + a * irradiance(n) * uEnvK.z * ao;
  c += through * (uSunCol * s * max(-nl * .9 + .1, 0.) + irradiance(-n) * uEnvK.z * ao * .5);
  c += min(f0 * spec, 3.6) * front * uSunCol * s;
  c += envLight(w, r) * (f0 * ab.x + ab.y) * so * mix(1., .35 + .65 * s, .5 * (1. - r));
  return c;
}
// light of a hit or a glowing thing close by
// what a surface mirrors at a grazing look: (1 - cos)^5
float f5(float c) {
  c = clamp(1. - c, 0., 1.);
  float q = c * c;
  return q * q * c;
}
vec3 spark(vec3 p, vec3 n, vec3 a) {
  vec3 l = vec3(0.);
  for (int i = 0; i < 4; i++) {
    if (uFlash[i].w <= 0.) break;
    vec3 d = uFlash[i].xyz - p;
    float q = dot(d, d);
    l += uFlashCol[i] * uFlash[i].w * max(dot(n, d) / sqrt(q + 1.) * .8 + .2, 0.) / (1. + q * .0011);
  }
  return a * l;
}
// rain over the whole forest or only over one place
float wetAt(vec2 p) {
  float w = uWet;
  for (int i = 0; i < 2; i++) {
    if (uDamp[i].w <= 0.) continue;
    float d = length(p - uDamp[i].xy) / uDamp[i].z;
    w = max(w, uDamp[i].w * smoothstep(1.12, .78, d + (textureLod(uMask, p * .004, 0.).r - .5) * .22));
  }
  return w;
}
// slope of the rings that drops leave on thin water: every cell has its own drop
vec2 rings(vec2 p, float k) {
  vec2 s = vec2(0.);
  for (int j = 0; j < 2; j++) {
    float u = j == 0 ? 74. : 53.;
    vec2 q = p / u + float(j) * 17.3, cell = floor(q);
    vec3 h = fract(sin(vec3(dot(cell, vec2(127.1, 311.7)), dot(cell, vec2(269.5, 183.3)), dot(cell, vec2(419.2, 371.9)))) * 43758.5453);
    float age = fract(uTime * (.8 + .5 * h.z) + h.x);
    vec2 d = (fract(q) - .25 - .5 * h.xy) * u;
    float l = length(d) + .01, w = l - age * 34.;
    s += d / l * cos(w * .55) * exp(-w * w * .03) * (1. - age) * .5 * k * step(h.z, k);
  }
  return s;
}
vec3 bump(vec3 n, vec3 p, vec2 uv, vec2 m, float k) {
  vec3 px = dFdx(p), py = dFdy(p);
  vec2 ux = dFdx(uv), uy = dFdy(uv);
  vec3 a = cross(py, n), b = cross(n, px);
  vec3 t = a * ux.x + b * uy.x, u = a * ux.y + b * uy.y;
  float l = inversesqrt(max(max(dot(t, t), dot(u, u)), 1e-20));
  return normalize(n + (t * m.x + u * m.y) * l * k);
}
// Net of light on whatever lies under water, and the water's own colour on the way to the eye.
float net(vec2 p) {
  float a = textureLod(uWave, p * .0052 + uTime * vec2(.011, .006), 0.).b;
  float b = textureLod(uWave, p.yx * .0061 + uTime * vec2(-.008, .012), 0.).b;
  float m = min(a, b);
  return m * m * 6.4;
}
vec3 sunk(vec3 c, float y, vec3 v) {
  float d = -y * (1. + 1. / max(.3, v.y));
  vec3 t = exp(-uWaterK * d);
  return c * t + uWaterC * (1. - t) * (uSunCol * .3 + irradiance(vec3(0., 1., 0.)) * uEnvK.z);
}
// A bead or film of liquid, colour already weighed by its own cover (w). tint: what it lets through; murk: how
// much light it scatters itself (0 water, .6 sap). The ground is seen through it, so little is painted in the
// middle; the edge is dark, the sun stands on it as a point and gathers on its far side.
vec4 bead(vec3 n, vec3 v, vec3 tint, float murk, float s) {
  float nv = max(dot(n, v), 0.), rim = 1. - nv, fr = .02 + .98 * f5(nv);
  // light that has come through: a small bright patch in clear water, the whole far side in sap
  float back = clamp(dot(-n, uSun) * .5 + .6, 0., 1.);
  float glow = pow(back, 5.) * smoothstep(0., .34, murk) + .45 * pow(back, 24.);
  vec3 h = normalize(uSun + v), sky = irradiance(vec3(0., 1., 0.)) * uEnvK.z;
  // a ball turns the world upside down: towards its edge one looks past it at the far side of the forest
  float side = smoothstep(.12, .8, rim);
  vec3 far = envLight(normalize(-v - n * rim * 2.1), .07) * tint * 1.25 * mix(1., .3, smoothstep(.45, .8, rim) * (1. - smoothstep(.84, 1., rim)));
  vec3 c = far * side + envLight(reflect(-v, n), .04) * fr * 1.4 + uSunCol * s * min(pow(max(dot(n, h), 0.), 500.) * 26., 11.);
  c += tint * (uSunCol * s * glow * 1.1 + sky * (.03 + .4 * glow));
  c += tint * murk * (uSunCol * s * (.3 + .4 * max(dot(n, uSun), 0.)) + sky * .55);
  return vec4(c, clamp(murk * .72 + .06 + .8 * side + fr * .5, 0., 1.));
}
vec4 finish(vec3 c, vec3 p, float a) {
  float d = length(cameraPosition - p);
  c = mix(c, uFog.rgb, uFog.a * smoothstep(700., 2600., d));
  c = mix(c, uDeep.rgb, uDeep.a * smoothstep(-60., -700., p.y));
  return vec4(min(c * uEnvK.w, vec3(48.)), a);
}
// the same for a colour that is already weighed by its cover
vec4 finish(vec4 c, vec3 p, float k) {
  vec4 q = finish(c.rgb / max(c.a, .04), p, 1.);
  return vec4(q.rgb * max(c.a, .04), c.a) * k;
}
`;function B({vs:e,fs:t,uniforms:n={},...r}){return new b({glslVersion:Ne,vertexShader:Ni+e,fragmentShader:Pi+t,uniforms:{...z,...n},...r})}function Fi(e,t={}){let{uniforms:n}=e;e.uniforms={};let r=e.clone();return e.uniforms=r.uniforms=n,Object.assign(r,t)}function Ii({vs:e,fs:t=`void main(){}`,uniforms:n={},...r}){return new b({glslVersion:Ne,vertexShader:Ni+e,fragmentShader:`precision highp float;precision highp sampler2DArray;precision highp sampler2D;
`+t,uniforms:{...z,...n},colorWrite:!1,side:2,...r})}var Li=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DArray;
#ifdef FLAT
uniform sampler2D t;
#define TAKE(p) texelFetch(t, p, level)
#else
uniform sampler2DArray t;
uniform int layer;
#define TAKE(p) texelFetch(t, ivec3(p, layer), level)
#endif
uniform int level;
uniform bool srgb;
uniform ivec2 size;
out uvec4 o;
vec4 px[16];
uvec4 bits;
int at;
void put(uint v, int n) {
  int w = at >> 5, s = at & 31;
  bits[w] |= v << s;
  if (s + n > 32) bits[w + 1] |= v >> (32 - s);
  at += n;
}
const float W[16] = float[16](0., 4., 9., 13., 17., 21., 26., 30., 34., 38., 43., 47., 51., 55., 60., 64.);
const float Q[4] = float[4](0., 21., 43., 64.);
// the line that runs through the points, as far as they reach
void line(vec4 use, out vec4 a, out vec4 b) {
  vec4 m = vec4(0.);
  for (int i = 0; i < 16; i++) m += px[i] * use;
  m /= 16.;
  mat4 c = mat4(0.);
  for (int i = 0; i < 16; i++) { vec4 d = px[i] * use - m; c += outerProduct(d, d); }
  vec4 g = vec4(c[0][0], c[1][1], c[2][2], c[3][3]), d = c[0];
  float most = g.x;
  if (g.y > most) { most = g.y; d = c[1]; }
  if (g.z > most) { most = g.z; d = c[2]; }
  if (g.w > most) d = c[3];
  for (int k = 0; k < 6; k++) {
    d = c * d;
    vec4 e = abs(d);
    float l = max(max(e.x, e.y), max(e.z, e.w));
    if (l < 1e-6) break;
    d /= l;
  }
  float dd = dot(d, d), lo = 0., hi = 0.;
  if (dd > 1e-9) for (int i = 0; i < 16; i++) { float s = dot(px[i] * use - m, d) / dd; lo = min(lo, s); hi = max(hi, s); }
  a = clamp(m + d * lo, 0., 255.);
  b = clamp(m + d * hi, 0., 255.);
}
// the best ends for the steps that were chosen
bool better(float s[16], vec4 use, inout vec4 a, inout vec4 b) {
  float aa = 0., ab = 0., bb = 0.;
  vec4 x = vec4(0.), y = vec4(0.);
  for (int i = 0; i < 16; i++) { float u = s[i], v = 1. - u; aa += v * v; ab += v * u; bb += u * u; x += v * px[i] * use; y += u * px[i] * use; }
  float det = aa * bb - ab * ab;
  if (abs(det) < 1e-4) return false;
  a = clamp((x * bb - y * ab) / det, 0., 255.);
  b = clamp((y * aa - x * ab) / det, 0., 255.);
  return true;
}
vec4 seven(vec4 e, out float p) {
  vec4 v0 = clamp(floor(e * .5 + .5), 0., 127.), v1 = clamp(floor((e - 1.) * .5 + .5), 0., 127.);
  vec4 r0 = v0 * 2. - e, r1 = v1 * 2. + 1. - e;
  p = dot(r1, r1) < dot(r0, r0) ? 1. : 0.;
  return p > .5 ? v1 : v0;
}
float six(out vec4 A, out vec4 B, out vec2 P, out uint lo, out uint hi) {
  vec4 a, b;
  line(vec4(1.), a, b);
  float least = 1e30;
  for (int k = 0; k < 2; k++) {
    vec2 p;
    vec4 qa = seven(a, p.x), qb = seven(b, p.y), ea = qa * 2. + p.x, eb = qb * 2. + p.y, d = eb - ea;
    float s[16], sum = 0., dd = max(dot(d, d), 1e-9);
    uint l = 0u, h = 0u;
    for (int i = 0; i < 16; i++) {
      float x = clamp(dot(px[i] - ea, d) / dd, 0., 1.);
      int g = int(x * 15. + .5), best = 0;
      float e = 1e30;
      for (int w = max(0, g - 1); w <= min(15, g + 1); w++) {
        vec4 r = floor((ea * (64. - W[w]) + eb * W[w] + 32.) / 64.) - px[i];
        float f = dot(r, r);
        if (f < e) { e = f; best = w; }
      }
      s[i] = W[best] / 64.;
      sum += e;
      if (i < 8) l |= uint(best) << (i * 4); else h |= uint(best) << (i * 4 - 32);
    }
    if (sum < least) { least = sum; A = qa; B = qb; P = p; lo = l; hi = h; }
    if (!better(s, vec4(1.), a, b)) break;
  }
  return least;
}
float four(vec4 use, float top, out vec4 A, out vec4 B, out uint idx) {
  vec4 a, b;
  line(use, a, b);
  float least = 1e30;
  for (int k = 0; k < 2; k++) {
    vec4 qa = floor(a * top / 255. + .5), qb = floor(b * top / 255. + .5);
    vec4 ea = top > 200. ? qa : qa * 2. + floor(qa / 64.), eb = top > 200. ? qb : qb * 2. + floor(qb / 64.);
    float s[16], sum = 0.;
    uint l = 0u;
    for (int i = 0; i < 16; i++) {
      int best = 0;
      float e = 1e30;
      for (int w = 0; w < 4; w++) {
        vec4 r = (floor((ea * (64. - Q[w]) + eb * Q[w] + 32.) / 64.) - px[i]) * use;
        float f = dot(r, r);
        if (f < e) { e = f; best = w; }
      }
      s[i] = Q[best] / 64.;
      sum += e;
      l |= uint(best) << (i * 2);
    }
    if (sum < least) { least = sum; A = qa; B = qb; idx = l; }
    if (!better(s, use, a, b)) break;
  }
  return least;
}
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy) * 4;
  for (int i = 0; i < 16; i++) {
    vec4 v = TAKE(min(c + ivec2(i & 3, i >> 2), size - 1));
    if (srgb) v.rgb = mix(1.055 * pow(v.rgb, vec3(1. / 2.4)) - .055, v.rgb * 12.92, lessThanEqual(v.rgb, vec3(.0031308)));
    px[i] = floor(v * 255. + .5);
  }
  vec4 A, B;
  vec2 P;
  uint lo, hi;
  float best = six(A, B, P, lo, hi);
  int way = -1;
  vec4 A5, B5, a5, b5;
  uint i5, j5;
  if (best > 16.) for (int k = 0; k < 4; k++) {
    // k: the channel that stands alone
    vec4 one = vec4(k == 0, k == 1, k == 2, k == 3), x, y, u, v;
    uint i, j;
    float e = four(1. - one, 127., x, y, i) + four(one, 255., u, v, j);
    if (e < best) { best = e; way = k; A5 = x; B5 = y; a5 = u; b5 = v; i5 = i; j5 = j; }
  }
  bits = uvec4(0u);
  at = 0;
  if (way < 0) {
    if ((lo & 8u) != 0u) { vec4 s = A; A = B; B = s; P = P.yx; lo = ~lo; hi = ~hi; }
    put(64u, 7);
    for (int k = 0; k < 4; k++) { put(uint(A[k]), 7); put(uint(B[k]), 7); }
    put(uint(P.x), 1);
    put(uint(P.y), 1);
    put(lo & 7u, 3);
    put(lo >> 4, 28);
    put(hi, 32);
  } else {
    float s0 = dot(a5, vec4(way == 0, way == 1, way == 2, way == 3)), s1 = dot(b5, vec4(way == 0, way == 1, way == 2, way == 3));
    // the lonely channel changes places with alpha
    if (way < 3) { A5[way] = A5.a; B5[way] = B5.a; }
    if ((i5 & 2u) != 0u) { vec4 s = A5; A5 = B5; B5 = s; i5 = ~i5; }
    if ((j5 & 2u) != 0u) { float s = s0; s0 = s1; s1 = s; j5 = ~j5; }
    put(32u, 6);
    put(way < 3 ? uint(way + 1) : 0u, 2);
    for (int k = 0; k < 3; k++) { put(uint(A5[k]), 7); put(uint(B5[k]), 7); }
    put(uint(s0), 8);
    put(uint(s1), 8);
    put(i5 & 1u, 1);
    put(i5 >> 2, 30);
    put(j5 & 1u, 1);
    put(j5 >> 2, 30);
  }
  o = bits;
}`,Ri=new WeakMap;function zi(e){if(Ri.has(e))return Ri.get(e);let t=(t,n)=>{let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(r));return r},n=n=>{let r=e.createProgram();if(e.attachShader(r,t(e.VERTEX_SHADER,`#version 300 es
void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(p,0.,1.);}`)),e.attachShader(r,t(e.FRAGMENT_SHADER,n?Li.replace(`#version 300 es
`,`#version 300 es
#define FLAT
`):Li)),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(e.getProgramInfoLog(r));return{p:r,at:Object.fromEntries([`layer`,`level`,`srgb`,`size`].map(t=>[t,e.getUniformLocation(r,t)]))}},r=e.getExtension(`EXT_texture_compression_bptc`),i={ext:r,flat:r&&n(!0),deep:r&&n(!1),vao:e.createVertexArray()};return Ri.set(e,i),i}function Bi(e,t,{flat:n=!1,w:r,h:i,layers:a=1,levels:o,srgb:s}){let c=zi(e);if(!c.ext||r%4||i%4)return null;let l=n?e.TEXTURE_2D:e.TEXTURE_2D_ARRAY,u=s?c.ext.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.ext.COMPRESSED_RGBA_BPTC_UNORM_EXT,{p:d,at:f}=n?c.flat:c.deep,p=e.createTexture();e.activeTexture(e.TEXTURE0),e.bindTexture(l,t);let m=e.getExtension(`EXT_texture_filter_anisotropic`),h=[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER,e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T,...m?[m.TEXTURE_MAX_ANISOTROPY_EXT]:[]],g=h.map(t=>e.getTexParameter(l,t));e.bindTexture(l,p),n?e.texStorage2D(l,o,u,r,i):e.texStorage3D(l,o,u,r,i,a),h.forEach((t,n)=>e.texParameterf(l,t,g[n]));let _=e.createTexture(),v=e.createFramebuffer(),y=e.createBuffer(),b=r>>2,x=i>>2;e.bindTexture(e.TEXTURE_2D,_),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA32UI,b,x),e.bindFramebuffer(e.FRAMEBUFFER,v),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,_,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,y),e.bufferData(e.PIXEL_PACK_BUFFER,b*x*16,e.STREAM_COPY),e.bindBuffer(e.PIXEL_PACK_BUFFER,null);for(let t of[e.DEPTH_TEST,e.BLEND,e.CULL_FACE,e.SCISSOR_TEST,e.STENCIL_TEST,e.SAMPLE_ALPHA_TO_COVERAGE])e.disable(t);e.colorMask(!0,!0,!0,!0),e.useProgram(d),e.bindVertexArray(c.vao),e.uniform1i(f.srgb,+!!s);for(let t of[e.PACK_ALIGNMENT,e.UNPACK_ALIGNMENT])e.pixelStorei(t,4);for(let t of[e.UNPACK_ROW_LENGTH,e.UNPACK_SKIP_ROWS,e.UNPACK_SKIP_PIXELS,e.UNPACK_SKIP_IMAGES,e.UNPACK_IMAGE_HEIGHT])e.pixelStorei(t,0);for(let s=0;s<o;s++){let o=Math.max(1,r>>s),c=Math.max(1,i>>s),d=o+3>>2,m=c+3>>2;e.uniform1i(f.level,s),e.uniform2i(f.size,o,c),e.viewport(0,0,d,m);for(let r=0;r<a;r++)e.bindTexture(l,t),n||e.uniform1i(f.layer,r),e.drawArrays(e.TRIANGLES,0,3),e.bindBuffer(e.PIXEL_PACK_BUFFER,y),e.readPixels(0,0,d,m,e.RGBA_INTEGER,e.UNSIGNED_INT,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),e.bindBuffer(e.PIXEL_UNPACK_BUFFER,y),e.bindTexture(l,p),n?e.compressedTexSubImage2D(l,s,0,0,o,c,u,d*m*16,0):e.compressedTexSubImage3D(l,s,0,0,r,o,c,1,u,d*m*16,0),e.bindBuffer(e.PIXEL_UNPACK_BUFFER,null)}return e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindVertexArray(null),e.deleteFramebuffer(v),e.deleteTexture(_),e.deleteBuffer(y),p}var Vi=globalThis.fast={last:1,plate:1,mesh:.5,thin:1,close:1,pack:0,...globalThis.fast},Hi=[];function Ui(e,t=Hi.length){if(!Hi.length||Gi.away)return;let n=e.getContext();for(let r of Hi.splice(0,t)){let{image:t}=r,{width:i,height:a}=t;e.initTexture(r);let o=e.properties.get(r);if(Vi.pack&&i>=256&&a>=256){let e=Bi(n,o.__webglTexture,{flat:!0,w:i,h:a,levels:Math.floor(Math.log2(Math.max(i,a)))+1,srgb:r.colorSpace===Pe});e&&(n.deleteTexture(o.__webglTexture),o.__webglTexture=e)}Vi.close&&t.close?.()}e.resetState()}async function Wi(e){for(;Hi.length;)Ui(e,1),await new Promise(requestAnimationFrame)}var Gi={away:!1,turn:0},Ki=new Map,qi=new WeakSet;function Ji(e){if(qi.has(e))return;qi.add(e);let{domElement:t}=e;t.addEventListener(`webglcontextlost`,()=>Gi.away=!0),t.addEventListener(`webglcontextrestored`,async()=>{let e=++Gi.turn;oa=null,await Promise.all([...Ki.values()].map(e=>e().catch(e=>console.warn(e)))),e===Gi.turn&&(Gi.away=!1)})}async function Yi(e){let t=new ie(null),n=async()=>{t.sourceTexture=await e()};Ki.set(t,n);try{await n()}catch(e){throw Ki.delete(t),e}return t}function Xi(e,t){Ki.delete(t),e.getContext().deleteTexture(t.sourceTexture)}async function Zi(e){let n=await m(t(`real/`+e)),r=await fetch(n.url);if(!r.ok)throw Error(`real/`+e+` `+r.status);let i=await r.blob();return n.free(),i}var Qi=new Map;function $i(e,t){if(!Qi.has(e)){let n=t();Qi.set(e,n),n.catch(()=>Qi.delete(e))}return Qi.get(e)}var ea=e=>$i(e,async()=>{let t=await(await Zi(e)).arrayBuffer();await Ie.ready;let n=new Uint32Array(t,4,1)[0],r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,8,n))),i=8+n;return r.meshes=r.meshes.map(e=>{let n=new Uint8Array(e.v*16),r=new Uint8Array(e.i*4);Ie.decodeGltfBuffer(n,e.v,16,new Uint8Array(t,i+e.vb[0],e.vb[1]),`ATTRIBUTES`),Ie.decodeGltfBuffer(r,e.i,4,new Uint8Array(t,i+e.ib[0],e.ib[1]),`TRIANGLES`);let a=new Int16Array(n.buffer),o=new Uint16Array(n.buffer),s=new Int8Array(n.buffer),c=new Int16Array(e.v*4),l=new Int8Array(e.v*4),u=new Uint16Array(e.v*2);for(let t=0;t<e.v;t++){for(let e=0;e<4;e++)c[t*4+e]=a[t*8+e],l[t*4+e]=s[t*16+8+e];u[t*2]=o[t*8+6],u[t*2+1]=o[t*8+7]}let d=new Uint32Array(r.buffer);return{...e,uvBox:e.uv,pos:c,nor:l,uv:u,index:e.v<65536?new Uint16Array(d):d}}),r});function ta(e,t=!1){let n=t?new D:new be;return n.setAttribute(`aPos`,new he(e.pos,4)),n.setAttribute(`aNor`,new he(e.nor,4,!0)),n.setAttribute(`aUv`,new he(e.uv,2,!0)),n.setIndex(new he(e.index,1)),n.boundingSphere=new te(new A(...e.off),e.scale*32767*1.74),n}var na=e=>new Ae().makeScale(e.scale,e.scale,e.scale).setPosition(...e.off),ra=(e,t)=>createImageBitmap(e,{premultiplyAlpha:`none`,colorSpaceConversion:`none`,...t}),ia=(e,t,n=4)=>$i(e,async()=>{let r=async()=>ra(await Zi(e)),i=new _e(await r());return i.flipY=!1,i.colorSpace=t?Pe:``,i.anisotropy=n,i.minFilter=xe,i.needsUpdate=!0,Hi.push(i),Ki.set(i,async()=>{i.image=await r(),i.needsUpdate=!0,Hi.includes(i)||Hi.push(i)}),i.addEventListener(`dispose`,()=>{Qi.delete(e),Ki.delete(i),Hi.includes(i)&&Hi.splice(Hi.indexOf(i),1)}),i}),aa=(e,t,n,{srgb:r=!1,small:i=!1,aniso:a=4,repeat:o=!1,pack:s=!0}={})=>Yi(async()=>{let c=await ra(await Zi(i?t.replace(/webp$/,`s.webp`):t));return la(e,c.width/2,n,{srgb:r,aniso:a,repeat:o,pack:s&&Vi.pack,join:c},null,()=>c.close?.())}),oa;function sa(e,t,n,r,i,a){if(oa?.gl!==e){let t=e.createProgram();for(let[n,r]of[[e.VERTEX_SHADER,`void main(){gl_Position=vec4(float(gl_VertexID%2)*4.-1.,float(gl_VertexID/2)*4.-1.,0.,1.);}`],[e.FRAGMENT_SHADER,`precision highp float;uniform sampler2D a,b;out vec4 o;void main(){ivec2 p=ivec2(gl_FragCoord.xy);o=vec4(texelFetch(a,p,0).rgb,texelFetch(b,p,0).g);}`]]){let i=e.createShader(n);e.shaderSource(i,`#version 300 es
`+r),e.compileShader(i),e.attachShader(t,i),e.deleteShader(i)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))throw Error(`join: `+e.getProgramInfoLog(t));oa={gl:e,p:t,a:e.getUniformLocation(t,`a`),b:e.getUniformLocation(t,`b`),vao:e.createVertexArray()}}let o=[a?e.SRGB8_ALPHA8:e.RGBA8,e.RGBA8].map((t,n)=>{let i=e.createTexture();return e.activeTexture(e.TEXTURE0+n),e.bindTexture(e.TEXTURE_2D,i),e.bindSampler(n,null),e.texStorage2D(e.TEXTURE_2D,1,t,r,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),i}),s=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,s),e.useProgram(oa.p),e.uniform1i(oa.a,0),e.uniform1i(oa.b,1),e.bindVertexArray(oa.vao);for(let t of[e.BLEND,e.DEPTH_TEST,e.STENCIL_TEST,e.SCISSOR_TEST,e.CULL_FACE,e.SAMPLE_ALPHA_TO_COVERAGE])e.disable(t);e.colorMask(!0,!0,!0,!0),e.viewport(0,0,r,r);for(let a=0;a<i;a++){e.pixelStorei(e.UNPACK_SKIP_ROWS,a*r);for(let t=0;t<2;t++)e.pixelStorei(e.UNPACK_SKIP_PIXELS,t*r),e.activeTexture(e.TEXTURE0+t),e.texSubImage2D(e.TEXTURE_2D,0,0,0,r,r,e.RGBA,e.UNSIGNED_BYTE,n);e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,t,0,a),e.drawArrays(e.TRIANGLES,0,3)}e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(s);for(let t of o)e.deleteTexture(t);e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D_ARRAY,t)}var ca=(e,t,{size:n=0,aniso:r=4}={})=>Yi(async()=>{let i=await Promise.all(t.map(async e=>ra(await Zi(e),n?{resizeWidth:n,resizeHeight:n,resizeQuality:`high`}:{})));return la(e,i[0].width,i.length,{aniso:r,repeat:!0},(e,t)=>i[t],()=>i.forEach(e=>e.close?.()))});function la(e,t,n,{srgb:r,aniso:i,repeat:a,pack:o,join:s},c,l){let u=e.getContext(),d=Math.floor(Math.log2(t))+1;if(u.isContextLost())return l(),null;let f=u.createTexture();if(e.state.activeTexture(u.TEXTURE0),e.state.bindTexture(u.TEXTURE_2D_ARRAY,f),u.texStorage3D(u.TEXTURE_2D_ARRAY,d,r?u.SRGB8_ALPHA8:u.RGBA8,t,t,n),e.state.pixelStorei(u.UNPACK_FLIP_Y_WEBGL,!1),e.state.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.state.pixelStorei(u.UNPACK_COLORSPACE_CONVERSION_WEBGL,u.NONE),e.state.pixelStorei(u.UNPACK_ALIGNMENT,4),s)sa(u,f,s,t,n,r);else for(let e=0;e<n;e++)u.texSubImage3D(u.TEXTURE_2D_ARRAY,0,0,0,e,t,t,1,u.RGBA,u.UNSIGNED_BYTE,c(u,e));u.generateMipmap(u.TEXTURE_2D_ARRAY);let p=a?u.REPEAT:u.CLAMP_TO_EDGE;u.texParameteri(u.TEXTURE_2D_ARRAY,u.TEXTURE_WRAP_S,p),u.texParameteri(u.TEXTURE_2D_ARRAY,u.TEXTURE_WRAP_T,p),u.texParameteri(u.TEXTURE_2D_ARRAY,u.TEXTURE_MAG_FILTER,u.LINEAR),u.texParameteri(u.TEXTURE_2D_ARRAY,u.TEXTURE_MIN_FILTER,u.LINEAR_MIPMAP_LINEAR);let m=u.getExtension(`EXT_texture_filter_anisotropic`);if(m&&u.texParameteri(u.TEXTURE_2D_ARRAY,m.TEXTURE_MAX_ANISOTROPY_EXT,i),e.state.unbindTexture(),l(),s&&e.resetState(),o){let i=Bi(u,f,{w:t,h:t,layers:n,levels:d,srgb:r});i&&(u.deleteTexture(f),f=i),e.resetState()}return f}var ua=(e,t)=>$i(`light `+t,async()=>{let[n,r]=await Promise.all([Zi(`env/`+t+`.webp`).then(e=>ra(e)),Zi(`env/env.json`).then(async e=>JSON.parse(await e.text()))]),i=document.createElement(`canvas`);i.width=n.width,i.height=n.height;let a=i.getContext(`2d`,{willReadFrequently:!0});a.drawImage(n,0,0),n.close?.();let o=new me,s=async()=>{e.properties.get(o).__webglTexture=da(e,a)};Ki.set(o,s),await s();let{range:c,sh:l}=r[t];return{cube:o,range:c,back:r[t+`.back`]?.range,sh:l.map(e=>new A(...e))}});function da(e,t){let n=e.getContext();if(n.isContextLost())return null;let r=n.createTexture();e.state.activeTexture(n.TEXTURE0),e.state.bindTexture(n.TEXTURE_CUBE_MAP,r),e.state.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),e.state.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.state.pixelStorei(n.UNPACK_ALIGNMENT,4),n.texStorage2D(n.TEXTURE_CUBE_MAP,6,n.RGBA8,128,128);let i=0;for(let e=0;e<6;e++){let r=128>>e;for(let a=0;a<6;a++){let o=new Uint8Array(t.getImageData(a*r,i,r,r).data.buffer);n.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+a,e,0,0,r,r,n.RGBA,n.UNSIGNED_BYTE,o)}i+=r}return n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),e.state.unbindTexture(),r}var fa=16,pa=[],ma=(e,t,n,r,i,a,o)=>{let s={m:null,mx:(e+n)/2,mz:(t+r)/2,level:o,next:0};s.corner=(n-e)*(a-t)-(r-t)*(i-e)>0?[e,t,i,a,n,r]:[e,t,n,r,i,a],s.a=[e,t],s.b=[n,r],pa.push(s),s.split=Math.abs(e-i)+Math.abs(t-a)>1,s.split&&(s.one=pa.length,ma(i,a,e,t,s.mx,s.mz,o+1),s.two=pa.length,ma(n,r,i,a,s.mx,s.mz,o+1)),s.next=pa.length};ma(0,0,fa,fa,fa,0,0),ma(fa,fa,0,0,0,fa,0);var ha=[];for(let e of pa)e.split&&(ha[e.level]??=[]).push(e);var ga=class{constructor(e,t,n,r){Object.assign(this,{map:e,cx:t,cz:n,most:r}),this.off=new Float32Array(e.nx*e.nz),this.parts=[],this.weigh(0,0,t-1,n-1);for(let e=0;e<n;e++)for(let n=0;n<t;n++)this.parts.push(this.cut(n,e));this.index=new Uint32Array,this.count=0}weigh(e,t,n,r,i=new Set){let{nx:a,nz:o,height:s}=this.map,{off:c}=this,l=!1,u=(e,t)=>(t<o?t:o-1)*a+(e<a?e:a-1);for(let a=ha.length-1;a>=0;a--)for(let o=t;o<=r;o++)for(let d=e;d<=n;d++){let f=d*fa,p=o*fa;for(let m of ha[a]){let a=u(f+m.mx,p+m.mz),h=Math.abs((s[u(f+m.a[0],p+m.a[1])]+s[u(f+m.b[0],p+m.b[1])])/2-s[a]);for(let e of[m.one,m.two]){let t=pa[e];t.split&&(h=Math.max(h,c[u(f+t.mx,p+t.mz)]))}if(!(h<=c[a])){if(h>this.most&&(m.mx===0&&d===e||m.mx===fa&&d===n||m.mz===0&&o===t||m.mz===fa&&o===r)&&(l=!0),c[a]<=this.most&&h>this.most)for(let e of m.mx===0?[-1,0]:m.mx===fa?[0,1]:[0])for(let t of m.mz===0?[-1,0]:m.mz===fa?[0,1]:[0])d+e>=0&&d+e<this.cx&&o+t>=0&&o+t<this.cz&&i.add((o+t)*this.cx+d+e);c[a]=h}}}return l}cut(e,t){let{nx:n,nz:r}=this.map,{off:i,most:a}=this,o=e*fa,s=t*fa,c=[],l=(e,t)=>(t<r?t:r-1)*n+(e<n?e:n-1);for(let e=0;e<pa.length;){let t=pa[e];if(t.split&&i[l(o+t.mx,s+t.mz)]>a){e++;continue}let n=t.corner,r=l(o+n[0],s+n[1]),u=l(o+n[2],s+n[3]),d=l(o+n[4],s+n[5]);r!==u&&u!==d&&r!==d&&c.push(r,u,d),e=t.next}return Uint32Array.from(c)}renew(e,t,n,r){let i=new Set;for(let a=0;a<4;a++){let o=Math.max(0,Math.floor((e-1)/fa)-a),s=Math.max(0,Math.floor((t-1)/fa)-a),c=Math.min(this.cx-1,Math.floor((n+1)/fa)+a),l=Math.min(this.cz-1,Math.floor((r+1)/fa)+a);if(!this.weigh(o,s,c,l,i))break}for(let e of i)this.parts[e]=this.cut(e%this.cx,Math.floor(e/this.cx))}},_a=16,va=160,ya=`
in vec2 aCell;
in vec2 aChunk;
uniform vec2 uGrid;
vec4 texel;
vec3 spot() {
  ivec2 c = ivec2(min(aCell + aChunk * ${_a}., uGrid));
  texel = texelFetch(uHigh, c, 0);
  return vec3(float(c.x) * 10. - 700., texel.x, float(c.y) * 10. - 700.);
}
`,ba=class{constructor(e,t,n){this.map=e;let r=this.g=new D,i=[],a=[];for(let e=0;e<=_a;e++)for(let t=0;t<=_a;t++)i.push(t,e);for(let e=0;e<_a;e++)for(let t=0;t<_a;t++){let n=e*17+t,r=n+1,i=n+_a+1,o=i+1;a.push(n,i,r,r,i,o)}r.setAttribute(`aCell`,new he(new Uint8Array(i),2)),r.setIndex(a),this.cx=Math.ceil((e.nx-1)/_a),this.cz=Math.ceil((e.nz-1)/_a);let o=new Float32Array(this.cx*this.cz*2);this.at=new C(o,2),this.at.setUsage(h),r.setAttribute(`aChunk`,this.at),this.range=[];for(let t=0;t<this.cz;t++)for(let n=0;n<this.cx;n++){let r=1e9,i=-1e9;for(let a=t*_a;a<=Math.min(e.nz-1,t*_a+_a);a++)for(let t=n*_a;t<=Math.min(e.nx-1,n*_a+_a);t++){let n=e.height[a*e.nx+t];r=Math.min(r,n),i=Math.max(i,n)}this.range.push([r,i])}this.uniforms={uGrid:{value:new Se(e.nx-1,e.nz-1)},uTileA:{value:t.a},uTileN:{value:t.n},uMark:{value:e.mark},uScar:{value:e.scar},uUnit:{value:t.units.map(e=>1/e)},uGroundK:{value:new k(...n.ground)},uMossC:{value:new A(...n.moss||[1,1,1])}},this.mat=B({uniforms:this.uniforms,vs:`${ya}
out vec3 vP;
out vec3 vN;
out float vPond;
void main() {
  vP = spot();
  vPond = texel.y;
  vN = vec3(texel.z, sqrt(max(0., 1. - dot(texel.zw, texel.zw))), texel.w);
  gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
}`,fs:xa}),this.cast=Ii({uniforms:this.uniforms,vs:`${ya}void main(){vec3 p=spot();p.y-=1.5;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`}),this.mesh=new j(r,this.mat),this.mesh.frustumCulled=!1,this.plate=new j(r,this.cast),this.plate.frustumCulled=!1,this.sphere=new te,this.fine=new be,this.skin=new j(this.fine,B({uniforms:this.uniforms,vs:Sa,fs:wa})),this.skin.frustumCulled=!1,e.changed=(...e)=>this.net?.renew(...e)}look(e){let t=Vi.mesh>0;if(this.mesh.visible=!t,this.skin.visible=t,!t)return this.cull(e);this.net?.most!==Vi.mesh&&(this.net=new ga(this.map,this.cx,this.cz,Vi.mesh));let{parts:n}=this.net,r=[],i=0;this.each(e,(e,t)=>{let a=n[t*this.cx+e];r.push(a),i+=a.length});let{index:a}=this.fine;(!a||a.array.length<i)&&(this.fine.dispose(),this.fine.setIndex(a=new he(new Uint32Array(Math.ceil(i*1.5)),1).setUsage(h)));let o=0;for(let e of r)a.array.set(e,o),o+=e.length;a.clearUpdateRanges(),a.addUpdateRange(0,i),a.needsUpdate=!0,this.fine.setDrawRange(0,i)}each(e,t){for(let n=0;n<this.cz;n++)for(let r=0;r<this.cx;r++){let[i,a]=this.range[n*this.cx+r];this.sphere.center.set((r+.5)*va-700,(i+a)/2,(n+.5)*va-700),this.sphere.radius=Math.hypot(va*.7072,(a-i)/2+12),e(this.sphere)&&t(r,n)}}cull(e){let t=0,n=this.at.array;for(let r=0;r<this.cz;r++)for(let i=0;i<this.cx;i++){let[a,o]=this.range[r*this.cx+i];this.sphere.center.set((i+.5)*va-700,(a+o)/2,(r+.5)*va-700),this.sphere.radius=Math.hypot(va*.7072,(o-a)/2+12),e(this.sphere)&&(n[t*2]=i,n[t*2+1]=r,t++)}return this.g.instanceCount=t,this.at.clearUpdateRanges(),this.at.addUpdateRange(0,t*2),this.at.needsUpdate=!0,t}},xa=`
in vec3 vP;
in vec3 vN;
in float vPond;
uniform sampler2DArray uTileA, uTileN;
uniform sampler2D uMark, uScar;
uniform float uUnit[6];
uniform vec4 uGroundK;
uniform vec3 uMossC;
struct Tile { vec4 a; vec4 n; };
// 0 soil, 1 trodden earth, 2 moss, 3 bed of the water, 4 bark, 5 litter
Tile tile(int k, vec2 p, vec2 dx, vec2 dy) {
  float u = uUnit[k];
  Tile t;
  t.a = textureGrad(uTileA, vec3(p * u, float(k)), dx * u, dy * u);
  t.n = textureGrad(uTileN, vec3(p * u, float(k)), dx * u, dy * u);
  t.n.xy = t.n.xy * 2. - 1.;
  return t;
}
Tile grain(vec2 p, vec2 dx, vec2 dy, vec2 dir) {
  // the bark follows the road: two fixed directions near the wanted one, blended
  float a = atan(dir.y, dir.x) * .5 / 3.14159265 * 8.;
  float i = floor(a), f = smoothstep(.3, .7, a - i);
  Tile r[2];
  for (int j = 0; j < 2; j++) {
    if ((j == 0 && f > .999) || (j == 1 && f < .001)) { r[j].a = vec4(0.); r[j].n = vec4(0.); continue; }
    float w = (i + float(j)) * 3.14159265 / 8., c = cos(w), s = sin(w);
    mat2 m = mat2(-s, c, c, s);
    r[j] = tile(4, m * p, m * dx, m * dy);
    r[j].n.xy = r[j].n.xy * m;
  }
  r[0].a = mix(r[0].a, r[1].a, f);
  r[0].n = mix(r[0].n, r[1].n, f);
  return r[0];
}
void main() {
  vec3 n = normalize(vN), v = normalize(cameraPosition - vP);
  vec2 p = vP.xz, at = ((p + 700.) * .1 + .5) * uWorld.xy;
  vec4 mark = texture(uMark, at);
  vec3 big = texture(uMask, p * .00057).rgb, mid = texture(uMask, p.yx * .0031 + .37).rgb;
  float scar = texture(uScar, at).r;
  float wave = (big.r - .5) * .9 + (mid.r - .5) * .5;
  bool wet = vPond < .04 && vP.y < 1.;
  // looking at the bed through moving water
  vec2 q = p;
  if (wet) {
    vec2 w = texture(uWave, p * .006 + uTime * vec2(.013, .008)).rg + texture(uWave, p.yx * .0048 - uTime * vec2(.009, .012)).rg - 1.;
    q += w * min(9., -vP.y * .34);
  }
  float w[6];
  float steep = 1. - n.y;
  w[1] = smoothstep(.22, .8, mark.r + wave * .55) * 1.25;
  w[4] = smoothstep(.1, .55, mark.g + wave * .22) * 1.9;
  w[3] = smoothstep(.16, .0, vPond + wave * .05) * 2.4;
  w[2] = uGroundK.x * smoothstep(.36, .74, big.r * .55 + mid.r * .45 + steep * .8 - mark.r * .5) * (1. - scar) * 1.35;
  w[5] = uGroundK.y * smoothstep(.62, .3, big.r * .5 + mid.r * .5 + mark.r * .6 + steep * .3) * 1.2;
  w[0] = .5 + scar * 2.2;
  if (uGroundK.w > 0.) {
    // here the last layer is the rock of the ravine
    w[5] = smoothstep(.34, .6, steep + (mid.r - .5) * .3) * 3.;
    w[2] *= 1. - .75 * smoothstep(.4, .6, steep);
  }
  int a = 0, b = 1;
  for (int i = 1; i < 6; i++) if (w[i] > w[a]) a = i;
  b = a == 0 ? 1 : 0;
  for (int i = 0; i < 6; i++) if (i != a && w[i] > w[b]) b = i;
  vec2 dx = dFdx(p), dy = dFdy(p);
  if (steep > .33 + (mid.g - .5) * .3) {
    // walls: the picture is laid on from the side
    q = abs(n.x) > abs(n.z) ? vec2(vP.z, vP.y) : vec2(vP.x, vP.y);
    dx = dFdx(q); dy = dFdy(q);
  }
  vec2 dir = mark.ba * 2. - 1.;
  Tile s, t;
  if (a == 4) s = grain(q, dx, dy, dir); else s = tile(a, q, dx, dy);
  float d = w[a] - w[b];
  if (d < .55) {
    if (b == 4) t = grain(q, dx, dy, dir); else t = tile(b, q, dx, dy);
    float k = clamp((d * 1.7 + (s.a.a - t.a.a) * .9) * 2.6 + .5, 0., 1.);
    s.a = mix(t.a, s.a, k);
    s.n = mix(t.n, s.n, k);
    if (a == 2) s.a.rgb *= mix(vec3(1.), uMossC, k); else if (b == 2) s.a.rgb *= mix(uMossC, vec3(1.), k);
  } else if (a == 2) s.a.rgb *= uMossC;
  vec3 c = s.a.rgb;
  c *= .74 + .5 * mid.r + .16 * (big.g - .5);
  if (a == 2) c = mix(c, c * vec3(1.35, .95, .7), smoothstep(.45, .8, mid.r * .6 + big.r * .4) * .8);
  c = mix(c, c * vec3(.5, .45, .41), scar * .75);
  float ao = texture(uAo, at).r;
  float cavity = mix(1., s.n.a, .8) * (.55 + .45 * smoothstep(.0, .55, s.a.a));
  float damp = smoothstep(17., 1., vP.y) * smoothstep(.5, .12, vPond);
  float rain = wetAt(p);
  float soak = clamp(max(damp, uGroundK.z) + rain * .85, 0., 1.);
  float r = mix(s.n.b, .97, .25);
  vec3 m = bump(n, vP, q, s.n.xy, .92);
  // water fills the low places first
  float rainy = clamp(uGroundK.z + rain * .85, 0., 1.);
  float pool = smoothstep(.62, .86, rainy * (.5 + .62 * (1. - s.a.a)) + (mid.r - .5) * .34) * smoothstep(.2, .04, steep) * step(.02, rainy);
  c *= mix(vec3(1.), vec3(.52, .5, .48), soak);
  r = mix(r, r * .5 + .12, soak * .8);
  r = mix(r, .06, pool);
  m = normalize(mix(m, n, pool * .93));
  if (rain > .02 && !wet) {
    vec2 z = rings(p, rain);
    m = normalize(m + vec3(-z.x, 0., -z.y) * (.25 + .75 * pool));
  }
  c *= 1. - .35 * pool;
  float sunny = sunlight(vP, n) * canopy(vP);
  if (wet) {
    float k = net(p + q - p);
    sunny *= mix(1., k, smoothstep(0., -16., vP.y) * smoothstep(-190., -30., vP.y));
    r = .9;
  }
  vec3 l = lit(c, m, v, r, wet ? .0 : .032, ao * cavity, sunny, vec3(0.)) + spark(vP, m, c);
  if (wet) l = sunk(l, vP.y, v);
  o = finish(l, vP, 1.);
}`,Sa=`
uniform vec2 uGrid;
out vec3 vQ;
void main() {
  int w = int(uGrid.x) + 1;
  ivec2 c = ivec2(gl_VertexID % w, gl_VertexID / w);
  vQ = vec3(float(c.x) * 10. - 700., texelFetch(uHigh, c, 0).x, float(c.y) * 10. - 700.);
  gl_Position = projectionMatrix * viewMatrix * vec4(vQ, 1.);
}`,Ca=(e,t,n)=>{if(!e.includes(t))throw Error(`ground: `+t);return e.replace(t,n)},wa=[[`in vec3 vP;
in vec3 vN;
in float vPond;`,`in vec3 vQ;
vec3 vP;`],[`vec3 n = normalize(vN), v = normalize(cameraPosition - vP);`,`vec4 fld = fieldAt(vQ.xz);
  vP = vec3(vQ.x, fld.x, vQ.z);
  float vPond = fld.y;
  vec3 n = vec3(fld.z, sqrt(max(0., 1. - dot(fld.zw, fld.zw))), fld.w), v = normalize(cameraPosition - vP);`]].reduce((e,[t,n])=>Ca(e,t,n),xa),Ta=340,Ea=160,Da=`
in vec4 aPos;
in vec4 aNor;
in vec2 aUv;
#ifdef LIVE
in vec4 aOne, aTwo, aThree, aFour, aFive;
#else
in float aId;
uniform highp sampler2D uPlace;
#endif
uniform vec4 uWin[6];
uniform vec4 uPush[8];
vec3 turn(vec4 q, vec3 v) { return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
vec4 one, two, three;
vec3 spot(out vec3 n) {
#ifdef LIVE
  one = aOne;
  two = aTwo;
  three = aThree;
#else
  int k = int(aId);
  ivec2 c = ivec2((k % ${Ta}) * 3, k / ${Ta});
  one = texelFetch(uPlace, c, 0);
  two = texelFetch(uPlace, c + ivec2(1, 0), 0);
  three = texelFetch(uPlace, c + ivec2(2, 0), 0);
#endif
  vec3 l = (modelMatrix * vec4(aPos.xyz, 1.)).xyz;
  l.y *= three.y;
  l *= one.w;
  n = turn(two, normalize(aNor.xyz * vec3(three.y, 1., three.y)));
  vec3 p = one.xyz + turn(two, l);
#ifdef SWAY
  float bend = aNor.w * aNor.w * three.z;
  if (bend > 0.) {
    float g = sin(uTime * 1.7 + one.x * .021 + one.z * .014) + .6 * sin(uTime * 3.04 + one.x * .031 + aNor.w);
    vec2 w = uWind.xz * uWind.x * 7. * g * bend;
    float h = max(p.y - one.y, 1.), far = length(w);
    // it bends over, it does not grow
    w *= min(1., h * .75 / max(far, .01));
    p.xz += w;
    p.y -= min(dot(w, w) / (2. * h), h * .5);
    for (int i = 0; i < 8; i++) {
      vec2 d = p.xz - uPush[i].xz;
      float r = uPush[i].w, m = dot(d, d);
      if (m > r * r || p.y < uPush[i].y - 30. || p.y > uPush[i].y + 120.) continue;
      float s = sqrt(m) / r;
      float f = (1. - s) * (1. - s) * aNor.w * min(1., three.z);
      p.xz += d / max(1., sqrt(m)) * f * r * .8;
      p.y -= f * r * .35;
    }
  }
#endif
  return p;
}
`,Oa=`${Da}
out vec3 vP;
out vec3 vN;
out vec3 vUv;
out vec4 vTint;
out float vOpen;
out float vGround;
out float vPond;
#ifdef LIVE
flat out vec4 vGlow;
flat out vec4 vMore;
#endif
void main() {
  vec3 n, p = spot(n);
#ifdef LIVE
  vGlow = aFour;
  vMore = aFive;
#endif
  vP = p;
  vN = n;
  vUv = vec3(aUv, aPos.w);
  vec3 t = floor(vec3(mod(three.x, 256.), mod(three.x / 256., 256.), three.x / 65536.)) / 255.;
  vTint = vec4(t * t * 4., three.w);
#ifdef LIVE
  vec4 f = deckAt(p.xz);
#else
  vec4 f = fieldAt(p.xz);
#endif
  vGround = p.y - f.x;
  vPond = f.y;
  vec4 e = viewMatrix * vec4(p, 1.);
  vOpen = 0.;
#ifdef SWAY
  for (int i = 0; i < 6; i++) {
    float front = uWin[i].z + e.z;
    if (uWin[i].w <= 0. || front < 12.) continue;
    vec2 d = e.xy / -e.z * uWin[i].z - uWin[i].xy;
    vOpen = max(vOpen, (1. - smoothstep(34., 84., length(d))) * smoothstep(12., 40., front) * uWin[i].w);
  }
#endif
#ifdef LIVE
  vOpen *= 1. - aFive.y;
#endif
  gl_Position = projectionMatrix * e;
}`,ka=`
in vec3 vP;
in vec3 vN;
in vec3 vUv;
in vec4 vTint;
in float vGround;
in float vPond;
#ifdef LIVE
flat in vec4 vGlow;
flat in vec4 vMore;
#endif
uniform sampler2DArray uPropA, uPropN, uTileA;
uniform vec3 uMossC;
uniform float uMossU;
uniform vec3 uDirt;
void main() {
  vec4 a = texture(uPropA, vUv), m = texture(uPropN, vUv);
  vec3 v = normalize(cameraPosition - vP), n0 = normalize(vN);
  vec3 n = bump(n0, vP, vUv.xy, m.xy * 2. - 1., 1.);
  vec3 c = a.rgb * vTint.rgb;
  float r = m.b, ao = a.a;
  vec2 at = ((vP.xz + 700.) * .1 + .5) * uWorld.xy;
  float k = texture(uMask, vP.xz * .0042 + vP.y * .003).r;
  // moss settles on what faces the sky, soil climbs a little up the foot
  float g = vTint.a * smoothstep(.42, .62, n.y * .6 + n0.y * .25 + (k - .5) * .9);
  if (g > .01) {
    vec4 s = texture(uTileA, vec3(vP.xz * uMossU * 1.4, 2.));
    g *= .6 + .8 * s.a;
    // dust gathers round its edge: rubber and glass do not shine there
    r = mix(r, .9, smoothstep(.06, .32, g));
    g = smoothstep(.3, .7, g);
    c = mix(c, s.rgb * uMossC * (.7 + .6 * k), g);
    r = mix(r, .96, g);
    n = normalize(mix(n, n0, g * .4));
  }
  float foot = smoothstep(9., 0., vGround + (k - .5) * 7.);
  c = mix(c, uDirt * (.6 + .8 * a.g), foot * .62);
  float sky = mix(texture(uAo, at).r, 1., smoothstep(0., 60., vGround)) * mix(.42, 1., smoothstep(-2., 17., vGround)) * (.62 + .38 * smoothstep(-.9, .4, n0.y));
  bool wet = vP.y < 0. && vPond < .06;
  float damp = clamp(wetAt(vP.xz) * smoothstep(-.3, .5, n0.y) + smoothstep(15., 2., vP.y) * smoothstep(.4, .1, vPond), 0., 1.);
#ifdef LIVE
  damp = max(damp, vMore.x);
#endif
  c *= mix(vec3(1.), vec3(.55, .53, .51), damp * (1. - g * .6));
  r = mix(r, r * .4 + .06, damp * (1. - g * .8));
  float s = sunlight(vP, n0) * canopy(vP);
  if (wet) { s *= mix(1., net(vP.xz), smoothstep(0., -14., vP.y)); r = .9; }
  vec3 l = lit(c, n, v, r, wet ? 0. : .035, ao * sky, s, vec3(0.)) + spark(vP, n, c);
#ifdef LIVE
  l += (m.a + vGlow.w) * vGlow.rgb * (.25 + c * 2.);
#endif
  if (wet) l = sunk(l, vP.y, v);
  o = finish(l, vP, 1.);
}`,Aa=`
in vec3 vP;
in vec3 vN;
in vec3 vUv;
in vec4 vTint;
in float vOpen;
in float vGround;
in float vPond;
#ifdef LIVE
flat in vec4 vGlow;
flat in vec4 vMore;
#endif
uniform sampler2DArray uPropA, uPropN;
uniform float uThin;
void main() {
  vec4 a = texture(uPropA, vUv);
  float cover = 1.;
#ifdef CUT
  cover = clamp((a.a - .5) / max(fwidth(a.a), .02) + .5, 0., 1.);
  if (cover < .06) discard;
#endif
  if (vOpen > .02) cover *= opened(vOpen);
  vec4 m = texture(uPropN, vUv);
  vec3 v = normalize(cameraPosition - vP), n0 = normalize(vN);
  float side = dot(n0, v) < 0. ? -1. : 1.;
  vec3 n = bump(n0, vP, vUv.xy, m.xy * 2. - 1., .8) * side;
  n0 *= side;
  vec3 c = a.rgb * vTint.rgb;
  // the underside of a leaf is duller
  if (side < 0.) c = mix(c, vec3(dot(c, vec3(.3, .6, .1))), .22) * 1.06;
  vec2 at = ((vP.xz + 700.) * .1 + .5) * uWorld.xy;
  float r = m.b, sky = mix(texture(uAo, at).r, 1., smoothstep(0., 70., vGround)) * mix(.4, 1., smoothstep(-2., 11., vGround));
#ifndef LIVE
  sky *= vTint.a;
#endif
  bool wet = vP.y < -.8 && vPond < .06;
  float damp = clamp(wetAt(vP.xz) + smoothstep(9., 2., vP.y) * smoothstep(.3, .1, vPond), 0., 1.);
  c *= mix(1., .66, damp);
  r = mix(r, r * .38 + .05, damp);
  float s = sunlight(vP, n0) * canopy(vP);
  if (wet) s *= net(vP.xz);
  vec3 l = lit(c, n, v, clamp(r, .16, 1.), wet ? 0. : .035, sky, s, c * vec3(1.5, 1.35, .7) * uThin) + spark(vP, n, c);
  if (wet) l = sunk(l, vP.y, v);
  o = finish(l, vP, cover);
}`,ja=class{constructor(e,t,n,r,i){this.map=r,this.list=[],this.kinds={},this.types=[],this.view=new _,this.plate=new _,this.data={value:null};let a={uPlace:this.data,uPropA:{value:t.a},uPropN:{value:t.n},uTileA:{value:n.a},uMossC:{value:new A(...i.moss||[1,1,1])},uMossU:{value:1/n.units[2]},uDirt:{value:new A(...i.dirt)}},o=(e,t,n)=>B({uniforms:{...a,uThin:{value:e}},defines:t,vs:Oa,fs:Aa,side:2,alphaToCoverage:!0,...n});this.mats={solid:B({uniforms:a,vs:Oa,fs:ka}),leaf:o(.16,{SWAY:1}),fresh:o(.55,{SWAY:1}),cut:o(.5,{SWAY:1,CUT:1})};let s=`void main(){vec3 n,p=spot(n);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;this.casts={solid:Ii({uniforms:a,vs:Da+s}),leaf:Ii({uniforms:a,defines:{SWAY:1},vs:Da+s}),cut:Ii({uniforms:a,defines:{SWAY:1},vs:`${Da}out vec3 vUv;void main(){vec3 n,p=spot(n);vUv=vec3(aUv,aPos.w);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fs:`in vec3 vUv;uniform sampler2DArray uPropA;void main(){if(texture(uPropA,vUv).a<.5)discard;}`})},this.casts.fresh=this.casts.leaf;for(let t of e)this.type(t.kind,t.mat===`leaf`&&![`dry`,`accent`].includes(t.kind)?`fresh`:t.mat,t)}type(e,t,n,r=!0){let i={kind:e,mat:t,m:n,shadow:r,tiles:new Map,count:0};for(let e of[`view`,`plate`]){if(e===`plate`&&!r)continue;let a=ta(n,!0);i[e]={g:a,at:null};let o=new j(a,e===`view`?this.mats[t]:this.casts[t]);o.frustumCulled=!1,o.matrixAutoUpdate=!1,o.matrix.copy(na(n)),o.matrixWorld.copy(o.matrix),o.matrixWorldAutoUpdate=!1,o.visible=!1,o.renderOrder={solid:0,leaf:1,fresh:1,cut:2}[t],i[e].mesh=o,this[e].add(o)}return(this.kinds[e]??=[]).push(this.types.length),this.types.push(i),this.types.length-1}living(e,t){let n=(t===`view`?this.mats:this.casts)[e];return n.living??=Fi(n,{defines:{...n.defines,LIVE:1}}),n.living}put(e,t,n,r,i,a,o=[1,1,1],s=1,c=0,l=1){let u=this.list.length,d=o.map(e=>Math.round(Math.min(1,Math.sqrt(Math.max(0,e)/4))*255));this.list.push([t,n,r,i,a.x,a.y,a.z,a.w,d[0]+256*d[1]+65536*d[2],s,c,l]);let f=this.types[e],p=Math.floor((r+700)/Ea)*64+Math.floor((t+700)/Ea),m=f.tiles.get(p);return m||f.tiles.set(p,m=[]),m.push(u),f.count++,u}finish(){let e=Math.ceil(this.list.length/Ta),t=this.array=new Float32Array(e*Ta*12);this.list.forEach((e,n)=>t.set(e,n*12));let n=this.data.value=new v(t,Ta*3,e,E,T);n.needsUpdate=!0;let r=new Map;for(let e of this.types){for(let t of[`view`,`plate`]){let n=e[t];n&&(n.at=new C(new Float32Array(Math.max(1,e.count)),1),n.at.setUsage(h),n.g.setAttribute(`aId`,n.at))}for(let[t,n]of e.tiles){e.tiles.set(t,Float32Array.from(n));for(let e of n){let n=this.list[e],i=r.get(t)||[1e9,-1e9];i[0]=Math.min(i[0],n[1]-20),i[1]=Math.max(i[1],n[1]+n[3]*1.6),r.set(t,i)}}}this.tiles=[...r].map(([e,[t,n]])=>{let r=(e%64+.5)*Ea-700,i=(Math.floor(e/64)+.5)*Ea-700;return{key:e,sphere:new te(new A(r,(t+n)/2,i),Math.hypot(Ea*.9,(n-t)/2))}}),this.seen={}}hide(e,t){this.array[e*12+3]=t?0:this.list[e][3],this.dirty??=[1e9,-1];let n=Math.floor(e/Ta);this.dirty=[Math.min(this.dirty[0],n),Math.max(this.dirty[1],n)]}flush(e){if(!this.dirty)return;let[t,n]=this.dirty,r=e.getContext(),i=e.properties.get(this.data.value).__webglTexture;if(this.dirty=null,!i)return;e.state.activeTexture(r.TEXTURE0),e.state.bindTexture(r.TEXTURE_2D,i),e.state.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),e.state.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1);let a=Ta*3;r.texSubImage2D(r.TEXTURE_2D,0,0,t,a,n-t+1,r.RGBA,r.FLOAT,this.array.subarray(t*a*4,(n+1)*a*4)),e.state.unbindTexture()}cull(e,t){let n=[],r=0;for(let e=0;e<this.tiles.length;e++)t(this.tiles[e].sphere)&&(n.push(this.tiles[e].key),r=r*31+this.tiles[e].key|0);if(this.seen[e]===r+n.length*7919)return!1;this.seen[e]=r+n.length*7919;for(let t of this.types){let r=t[e];if(!r)continue;let i=0,a=r.at.array;for(let e of n){let n=t.tiles.get(e);n&&(a.set(n,i),i+=n.length)}r.g.instanceCount=i,r.mesh.visible=i>0,i&&(r.at.clearUpdateRanges(),r.at.addUpdateRange(0,i),r.at.needsUpdate=!0)}return!0}},Ma=32;function Na(e,t){let n=new y(e,e,Vi.thin?Te:ke);return t&&(n.compareFunction=515,n.minFilter=n.magFilter=Oe),new Me(e,e,{depthTexture:n,format:g,generateMipmaps:!1,minFilter:x,magFilter:x})}var Pa=new A,Fa=class{constructor(e,t=-260,n=1700){this.size=e,this.low=t,this.high=n,this.still=Na(e,!1),this.live=Na(e,!0),this.stillScene=new le,this.liveScene=new le;for(let e of[this.stillScene,this.liveScene])e.matrixWorldAutoUpdate=!1;this.cam=new ge,this.cam.matrixAutoUpdate=this.cam.matrixWorldAutoUpdate=!1,this.at=null,this.balls=[],this.known=!1,this.spots=null,this.grid=new Uint8Array(Math.ceil(e/Ma)**2),this.half=new Ae().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1)}need(e,t){let n=Math.cos(e.yaw),r=Math.sin(e.yaw),i=e.position,a=1e9,o=-1e9,s=1e9,c=-1e9;for(let l of[0,90])for(let[u,d]of[[-1,-1],[1,-1],[-1,1],[1,1]]){Pa.set(u,d,.5).unproject(e).sub(i);let f=Math.min(3400,Pa.y<-1e-4?(t+l-i.y)/Pa.y:1e9),p=Math.min(f,3400/Math.hypot(Pa.x,Pa.z)),m=i.x+Pa.x*p+(t+l)*Ai,h=i.z+Pa.z*p+(t+l)*ji,g=m*n-h*r,_=m*r+h*n;a=Math.min(a,g),o=Math.max(o,g),s=Math.min(s,_),c=Math.max(c,_)}return{yaw:e.yaw,a0:a,a1:o,b0:s,b1:c}}covers(e){let t=this.at;return t&&Math.abs(t.yaw-e.yaw)<.12&&t.a0<=e.a0&&t.a1>=e.a1&&t.b0<=e.b0&&t.b1>=e.b1&&t.a1-t.a0<(e.a1-e.a0)*1.7&&t.b1-t.b0<(e.b1-e.b0)*1.7}aim(e,t=110){let n=this.at={yaw:e.yaw,a0:e.a0-t,a1:e.a1+t,b0:e.b0-t,b1:e.b1+t},r=Math.cos(n.yaw),i=Math.sin(n.yaw),a=2/(n.a1-n.a0),o=2/(n.b1-n.b0),s=1/(this.high-this.low),c=this.cam.projectionMatrix;c.set(a*r,a*(Ai*r-ji*i),-a*i,-a*.5*(n.a0+n.a1),o*i,o*(Ai*i+ji*r),o*r,-o*.5*(n.b0+n.b1),0,-2*s,0,(this.high+this.low)*s,0,0,0,1),this.cam.projectionMatrixInverse.copy(c).invert(),z.uShadeM.value.multiplyMatrices(this.half,c),this.m=z.uShadeM.value.clone(),this.unit=Math.max(n.a1-n.a0,n.b1-n.b0)/this.size}test=e=>{let t=this.at,{x:n,y:r,z:i}=e.center,a=e.radius*1.3,o=n+r*Ai,s=i+r*ji,c=Math.cos(t.yaw),l=Math.sin(t.yaw),u=o*c-s*l,d=o*l+s*c;return u>t.a0-a&&u<t.a1+a&&d>t.b0-a&&d<t.b1+a};touch(e,t,n,r){this.balls.push(e,t,n,r)}squares(){let e=this.at,{grid:t,size:n,balls:r}=this,i=Math.ceil(n/Ma),a=Math.cos(e.yaw),o=Math.sin(e.yaw),s=n/(e.a1-e.a0),c=n/(e.b1-e.b0),l=Math.hypot(1,Ai*a-ji*o)*s,u=Math.hypot(1,Ai*o+ji*a)*c;t.fill(0);for(let n=0;n<r.length;n+=4){let d=r[n]+r[n+1]*Ai,f=r[n+2]+r[n+1]*ji,p=(d*a-f*o-e.a0)*s,m=(d*o+f*a-e.b0)*c,h=r[n+3]*l+2,g=r[n+3]*u+2,_=Math.max(0,Math.floor((p-h)/Ma)),v=Math.min(i-1,Math.floor((p+h)/Ma)),y=Math.max(0,Math.floor((m-g)/Ma)),b=Math.min(i-1,Math.floor((m+g)/Ma));for(let e=y;e<=b;e++)for(let n=_;n<=v;n++)t[e*i+n]=1}let d=[];for(let e=0;e<i;e++)for(let r=0;r<i;r++){if(!t[e*i+r])continue;let a=1,o=1;for(;r+a<i&&t[e*i+r+a];)a++;e:for(;e+o<i;o++)for(let n=0;n<a;n++)if(!t[(e+o)*i+r+n])break e;for(let n=0;n<o;n++)t.fill(0,(e+n)*i+r,(e+n)*i+r+a);d.push(r*Ma,e*Ma,Math.min(n,(r+a)*Ma),Math.min(n,(e+o)*Ma))}return d}drawStill(e){this.spots=null,e.setRenderTarget(this.still),e.clear(!1,!0,!1),e.render(this.stillScene,this.cam)}drawLive(e){let t=e.getContext();e.setRenderTarget(this.live);let n=e.properties.get(this.still).__webglFramebuffer,r=e.properties.get(this.live).__webglFramebuffer;e.state.bindFramebuffer(t.READ_FRAMEBUFFER,n),e.state.bindFramebuffer(t.DRAW_FRAMEBUFFER,r);let i=Vi.plate?this.spots:null;if(i)for(let e=0;e<i.length;e+=4)t.blitFramebuffer(i[e],i[e+1],i[e+2],i[e+3],i[e],i[e+1],i[e+2],i[e+3],t.DEPTH_BUFFER_BIT,t.NEAREST);else t.blitFramebuffer(0,0,this.size,this.size,0,0,this.size,this.size,t.DEPTH_BUFFER_BIT,t.NEAREST);this.spots=this.known?this.squares():null,this.known=!1,this.balls.length=0,e.state.bindFramebuffer(t.READ_FRAMEBUFFER,null),e.state.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),e.setRenderTarget(null),e.setRenderTarget(this.live);let a=e.autoClear;e.autoClear=!1,this.liveScene.children.some(e=>e.visible)&&e.render(this.liveScene,this.cam),e.autoClear=a}bind(){z.uShade.value=this.live.depthTexture,z.uShadeM.value.copy(this.m),z.uShadeK.value.set(1/this.size,1.1+this.unit*.9,1.25,0)}dispose(){for(let e of[this.still,this.live])e.depthTexture.dispose(),e.dispose()}},Ia=4,La=class{constructor(e){this.map=e,this.spots=[],this.w=Math.round((e.nx-1)*10/Ia),this.h=Math.round((e.nz-1)*10/Ia),this.target=new Me(this.w,this.h,{format:g,depthBuffer:!1,generateMipmaps:!1,minFilter:Oe,magFilter:Oe})}spot(e,t,n,r,i,a){this.spots.push(e,t,n,r,i,a)}relief(){let{nx:e,nz:t,height:n}=this.map,r=n,i=new Float32Array(e*t);for(let n=0;n<2;n++){for(let n=0;n<t;n++){let t=0;for(let i=-5;i<=5;i++)t+=r[n*e+Math.min(e-1,Math.max(0,i))];for(let a=0;a<e;a++)i[n*e+a]=t/11,t+=r[n*e+Math.min(e-1,a+5+1)]-r[n*e+Math.max(0,a-5)]}let n=new Float32Array(e*t);for(let r=0;r<e;r++){let a=0;for(let n=-5;n<=5;n++)a+=i[Math.min(t-1,Math.max(0,n))*e+r];for(let o=0;o<t;o++)n[o*e+r]=a/11,a+=i[Math.min(t-1,o+5+1)*e+r]-i[Math.max(0,o-5)*e+r]}r=n}let a=new Uint8Array(e*t);for(let e=0;e<a.length;e++){let t=r[e]-n[e];a[e]=255*Math.min(1,Math.max(.3,t>0?1-t/46:1-t/400))}let o=new v(a,e,t,g);return o.unpackAlignment=1,o.magFilter=o.minFilter=Oe,o.needsUpdate=!0,o}bake(e){let t=new le,n=new ge,r=this.relief(),i=new Se((this.map.nx-1)*10,(this.map.nz-1)*10),a=new j(new ee(2,2),new b({glslVersion:Ne,depthTest:!1,depthWrite:!1,uniforms:{t:{value:r},n:{value:new Se(this.map.nx,this.map.nz)}},vertexShader:`in vec3 position;in vec2 uv;out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`precision highp float;in vec2 u;out vec4 o;uniform sampler2D t;uniform vec2 n;void main(){o=vec4(texture(t,(u*(n-1.)+.5)/n).r);}`}));a.frustumCulled=!1;let o=new D;o.setAttribute(`position`,new S([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),o.setIndex([0,1,2,0,2,3]);let s=new Ee(new Float32Array(this.spots),6);o.setAttribute(`s`,new fe(s,4,0)),o.setAttribute(`k`,new fe(s,2,4)),o.instanceCount=this.spots.length/6;let c=new j(o,new b({glslVersion:Ne,depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendSrc:200,blendDst:202,uniforms:{size:{value:i}},vertexShader:`in vec3 position;in vec4 s;in vec2 k;out vec3 v;uniform vec2 size;
        void main(){vec2 p=position.xy;v=vec3(p,k.y);float c=cos(k.x),n=sin(k.x);p*=s.zw;p=vec2(c*p.x+n*p.y,-n*p.x+c*p.y)+s.xy+700.;gl_Position=vec4(p/size*2.-1.,0.,1.);}`,fragmentShader:`precision highp float;in vec3 v;out vec4 o;void main(){float d=max(0.,1.-dot(v.xy,v.xy));o=vec4(1.-v.z*d*d*(3.-2.*d));}`}));c.frustumCulled=!1,a.renderOrder=0,c.renderOrder=1,t.add(a,c);let l=e.getRenderTarget();e.setRenderTarget(this.target),e.render(t,n),e.setRenderTarget(l),r.dispose();for(let e of[a,c])e.geometry.dispose(),e.material.dispose();return this.target.texture}},Ra=class{constructor(e,t){let{field:n,nx:r}=e,i=n.battle===`clash`?625:515,a=n.height/2-i,o=Math.ceil(i*2/10),s=n.width/10,c=(e,t)=>(Math.round((a+700)/10)+t)*r+70+e,l=new Map,u=[],d=[],f=[],p=(e,t)=>{let r=t*4096+e;if(!l.has(r)){l.set(r,u.length/2);let i=e*10,o=a+t*10;u.push(i,o),d.push([-14,6,26,46,66].filter(e=>n.paths.near(`river`,i,o,e)).length/5)}return l.get(r)};for(let t=0;t<o;t++)for(let n=0;n<s;n++){if(Math.min(e.shore[c(n,t)],e.shore[c(n+1,t)],e.shore[c(n,t+1)],e.shore[c(n+1,t+1)])>.05)continue;let r=p(n,t),i=p(n+1,t),a=p(n,t+1),o=p(n+1,t+1);f.push(r,a,i,i,a,o)}let m=new be;m.setAttribute(`aAt`,new S(u,2)),m.setAttribute(`aRun`,new S(d,1)),m.setIndex(f),this.mat=B({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:5,blendSrc:201,blendDst:205,uniforms:{uRun:{value:t.run??1},uMurk:{value:new A(...t.waterC)}},vs:`in vec2 aAt;in float aRun;out vec3 vP;out float vRun;
void main(){vP=vec3(aAt.x,.5*sin(aAt.x*.037+uTime*2.)+.35*sin(aAt.y*.067-uTime*1.8),aAt.y);vRun=aRun;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,fs:za}),this.mesh=new j(m,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}},za=`
in vec3 vP;
in float vRun;
uniform float uRun;
uniform vec4 uRip[12];
// Slopes of the small waves in still water (run 0) or in a current. Nothing shorter than the width of a leg: at this
// size water is smooth. The two are blended by their slopes. A path that grows with the time must be the same for
// every pixel, or it tears where the current begins
vec2 waves(vec2 p, mat2 g, float run, float calm) {
  float t = uTime;
  vec2 flow = vec2(-1., -.217) * run * t, q = vec2(.0048, .0034);
  vec2 a = textureGrad(uWave, p * .0013 + vec2(.009, .005) * t + flow * .06, g[0] * .0013, g[1] * .0013).rg - .5;
  vec2 b = textureGrad(uWave, p.yx * .0027 + vec2(-.012, .009) * t + flow.yx * .1, g[0].yx * .0027, g[1].yx * .0027).rg - .5;
  vec2 c = textureGrad(uWave, p * q + vec2(.017, -.019) * t + flow * .19, g[0] * q, g[1] * q).rg - .5;
  return (a * .19 + b * .1 + c * (.012 + .055 * run)) * (.35 + .65 * calm) * (.6 + .55 * run);
}
void main() {
  vec2 p = vP.xz;
  mat2 g = mat2(dFdx(p), dFdy(p));
  vec4 f = fieldAt(p);
  float depth = vP.y - f.x;
  if (depth < 0. || f.y > .06) discard;
  float t = uTime, calm = smoothstep(0., 15., depth);
  vec2 s = vec2(0.);
  if (vRun < .999) s = waves(p, g, 0., calm) * (1. - vRun);
  if (vRun > .001) s += waves(p, g, uRun, calm) * vRun;
  float ring = 0.;
  for (int i = 0; i < 12; i++) {
    float age = t - uRip[i].z;
    if (age > 1.7 || age < 0.) continue;
    vec2 d = p - uRip[i].xy;
    float l = length(d) + .01, w = l - age * 104.;
    float k = exp(-w * w * .0032) * (1. - age / 1.7) * uRip[i].w;
    s += d / l * cos(w * .19) * k * .42;
    ring += k;
  }
  // rain: every cell of the surface gets its own drop, its ring grows and dies
  float rain = wetAt(p);
  if (rain > .02) s += rings(p, rain);
  vec3 v = normalize(cameraPosition - vP);
  vec3 n = normalize(vec3(-s.x, 1., -s.y));
  float nv = max(dot(n, v), 0.);
  float fres = .02 + .98 * f5(nv);
  vec3 r = reflect(-v, n);
  r.y = abs(r.y);
  float light = sunlight(vP + vec3(0., 2., 0.), vec3(0., 1., 0.)) * canopy(vP);
  vec3 sky = envLight(r, .06);
  // the sun is mirrored small and sharp, in pieces, wherever a wave stands right. What one pixel cannot hold apart
  // is spread and dimmed
  vec3 h = normalize(uSun + v);
  float nh = max(dot(n, h), 0.);
  vec2 fw = fwidth(s);
  float e2 = 4e-5 + .3 * dot(fw, fw);
  float glint = exp((nh * nh - 1.) / (2. * e2)) * .0018 / e2 + pow(nh, 260.) * .05;
  vec3 col = sky * fres * 1.25 + uSunCol * glint * light * .5;
  // the line where water climbs the shore
  float edge = smoothstep(2.6, .4, depth);
  float froth = max(ring * .1, 0.);
  vec3 white = (uSunCol * light * .8 + irradiance(vec3(0., 1., 0.)) * uEnvK.z) * .55;
  col += white * froth;
  float al = clamp(fres * .85 + froth * .8, 0., 1.);
  float fade = smoothstep(0., .7, depth);
  col += sky * edge * .03;
  o = finish(col, vP, al * fade);
  o.rgb *= fade;
}`;function Ba(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296}var Va=new A(0,1,0),Ha=new A,Ua=new O,Wa=new O,Ga=new ye,Ka=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function qa(e,t,n=8,r=.36,i=.075){let a=Ba(t),o=[],s=[],c=[],l=[],u=[];for(let t=0;t<n;t++){let t=e[Math.floor(a()*e.length)],n=a()*6.283,d=.55+.45*a(),f=.12+.55*a(),p=.07*(a()-.5),m=.07*(a()-.5),h=i*(.7+.6*a()),g=n+(a()-.5)*1.2,_=o.length/3;for(let e=0;e<=5;e++){let i=e/5,a=r*f*i*i*2.2,v=d*(i-.32*f*i*i*i),y=h*(e===5?.04:(.62+.9*i)*(1-i*i*.72)),b=p+Math.cos(n)*a,x=m+Math.sin(n)*a,S=-Math.sin(g),C=Math.cos(g);for(let e of[-1,1]){o.push(b+S*y*e*.5,v-.02,x+C*y*e*.5);let r=new A(Math.cos(n),.62+.5*i,Math.sin(n)).normalize();s.push(r.x+S*e*.35,r.y,r.z+C*e*.35),c.push(t.x+t.w*(1-i)*.985+t.w*.007,t.y+t.h*(.5+e*.44)),u.push(i)}if(e<5){let t=_+e*2;l.push(t,t+1,t+2,t+1,t+3,t+2)}}}return Ja(o,s,c,l,u,e[0].layer)}function Ja(e,t,n,r,i,a){let o=e.length/3,s=[1e9,1e9,1e9],c=[-1e9,-1e9,-1e9];e.forEach((e,t)=>{s[t%3]=Math.min(s[t%3],e),c[t%3]=Math.max(c[t%3],e)});let l=s.map((e,t)=>(e+c[t])/2),u=Math.max(...s.map((e,t)=>(c[t]-e)/2))/32767,d=new Int16Array(o*4),f=new Int8Array(o*4),p=new Uint16Array(o*2);for(let r=0;r<o;r++){for(let t=0;t<3;t++)d[r*4+t]=Math.round((e[r*3+t]-l[t])/u);d[r*4+3]=Array.isArray(a)?a[r]:a;let o=Math.hypot(t[r*3],t[r*3+1],t[r*3+2])||1;for(let e=0;e<3;e++)f[r*4+e]=Math.round(t[r*3+e]/o*127);f[r*4+3]=Math.round((i?i[r]:0)*127),p[r*2]=Math.round(Math.min(1,Math.max(0,n[r*2]))*65535),p[r*2+1]=Math.round(Math.min(1,Math.max(0,n[r*2+1]))*65535)}return{v:o,off:l,scale:u,pos:d,nor:f,uv:p,index:o<65536?new Uint16Array(r):new Uint32Array(r),h:1,y:0}}var Ya={oak:{leaves:46,leafTint:[[1,1,1],[.82,.76,.7],[.62,.55,.5],[1.15,1.02,.84],[.74,.62,.5]],accent:.035,twig:1/52e3,chip:1/6e4,pebble:1/5200,rock:1/105e3,fern:1/82e3,small:1/15500,grass:1/6600,grassTint:[[.82,.88,.6],[.62,.76,.46],[.98,.94,.62]],moss:.95},bamboo:{leaves:40,leafTint:[[1,1,1],[.8,.78,.74],[.62,.58,.56],[1.12,1.04,.9]],accent:.05,twig:1/62e3,chip:1/9e4,pebble:1/6e3,rock:1/78e3,fern:1/74e3,small:1/19e3,grass:1/9e3,grassTint:[[.62,.8,.62],[.5,.7,.5]],moss:1.25},rain:{leaves:62,leafTint:[[1,1,1],[.76,.7,.66],[.55,.48,.44],[1.1,.98,.8]],accent:.06,twig:1/6e4,chip:1/7e4,pebble:1/9500,rock:1/12e4,fern:1/6e4,small:1/33e3,grass:1/15e3,grassTint:[[.6,.78,.5],[.48,.66,.4]],moss:1.1}};function Xa(e){let{field:t,map:n,scatter:r,hollow:i,head:a}=e,o=Ya[t.biome],s=Ba(32375),c=t.width,l=t.height,u=-670,d=-670,f=c+700-30,p=l+700-30,m=(f-u)*(p-d),h=e=>{let t=r.kinds[e];return t[Math.floor(s()*t.length)]},g=(e,t,r,i=1,a=0,o=0)=>(n.normal(e,t,Ha).lerp(Va,1-i).normalize(),Wa.setFromUnitVectors(Va,Ha),Ua.setFromEuler(Ga.set(a,r,o,`YXZ`)).premultiply(Wa),Ua),_=(e,n)=>t.battle===`clash`&&Math.abs(n-l/2)<640&&Math.abs(e-$e(t,n))<ht(t,n)+30,v=(e,t)=>({d:n.at(e,t,n.clear),w:n.at(e,t,n.shore),y:n.at(e,t),f:n.free(e,t)}),y=(e,t)=>{for(let n=0;n<e;n++){let e=u+s()*(f-u),n=d+s()*(p-d);t(e,n,v(e,n))}},b=e=>{let t=e[Math.floor(s()*e.length)],n=.86+.28*s();return t.map(e=>e*n)};e.clumps=[];let x=(e,t,a,o,c=1)=>{let l=h(`rock`),u=n.at(e,t);r.put(l,e,u+a*(.14+.1*s()),t,a,g(e,t,s()*6.283,.5,(s()-.5)*.3,(s()-.5)*.3),[c,c,c].map(e=>e*(.86+.26*s())),.72+.26*s(),0,o),i.spot(e,t,a*1.5,a*1.5,0,.72),i.spot(e,t,a*1.06,a*1.06,0,.6)};for(let[e,n]of t.rocks){x(e,n,60,o.moss);for(let t=0;t<6;t++){let r=t*2.4+s(),i=50+s()*34;x(e+i*Math.cos(r),n+i*Math.sin(r),10+19*s()*s(),o.moss*s())}}y(m*o.rock,(e,t,n)=>{if(n.d>-34||n.w<.16||n.f<60||_(e,t)||n.y<-40)return;let r=17+46*s()*s();if(!(n.d>-20-r)){x(e,t,r,o.moss);for(let n=0;n<3;n++)x(e+(s()-.5)*r*3.2,t+(s()-.5)*r*3.2,r*(.16+.2*s()),o.moss*.6)}}),y(m*o.pebble*2.4,(e,t,n)=>{if(_(e,t)||n.f<8||n.y<-60)return;let a=Ka(.42,.04,Math.abs(n.w-.02)),o=Ka(-8,30,n.d)*.3;if(s()>a*.95+o+.12)return;let c=(2.2+13*s()**3.2)*(1+a*.7)*(n.d>45?.55:1),l=h(`pebble`);r.put(l,e,n.y+c*.12,t,c,g(e,t,s()*6.283,1,(s()-.5)*.9,(s()-.5)*.9),[,,,].fill(.7+.5*s()),.7,0,.25*s()),c>6&&i.spot(e,t,c*1.6,c*1.6,0,.5)}),y(m*o.twig,(e,t,n)=>{if(n.w<.1||n.f<40||_(e,t)||n.d>20||n.y<-40)return;let a=70+120*s(),o=s()*6.283;r.put(h(`twig`),e,n.y+a*.05,t,a,g(e,t,o,1,0,(s()-.5)*.1),[,,,].fill(.8+.4*s()),1,0,.35*s()),i.spot(e,t,a*.95,a*.16,o,.4)}),y(m*o.chip,(e,t,n)=>{if(n.w<.1||n.f<40||_(e,t)||n.d>8||n.y<-40)return;let a=34+52*s(),o=s()*6.283;r.put(h(`chip`),e,n.y+a*.08,t,a,g(e,t,o,1,(s()-.5)*.3,(s()-.5)*.2),[,,,].fill(.75+.45*s()),1,0,.5*s()),i.spot(e,t,a,a*.42,o,.5)});let S=(e,t,a,o,c,l)=>{r.put(h(e),t,n.at(t,a)-o*.02,a,o,g(t,a,s()*6.283,.35),l,1,c,.86+.14*s()),i.spot(t,a,o*.75,o*.75,0,.42)};y(m*o.fern,(e,t,n)=>{n.d>-52||n.w<.2||n.f<130||n.y<-40||S(`fern`,e,t,84+74*s(),1.2,[,,,].fill(.8+.4*s()))});let C=[`sorrel`,`weed`,`herb`].filter(e=>r.kinds[e]);y(m*o.small,(e,r,i)=>{if(i.d>-14||i.w<.12||i.f<60||i.y<-40||_(e,r))return;let a=C[Math.floor(s()*C.length)],o={sorrel:26,weed:50,herb:40}[a]*(.7+.8*s())*(t.biome===`rain`?1.5:1);if(S(a,e,r,o,.9,[,,,].fill(.82+.36*s())),a===`sorrel`)for(let t=0;t<3;t++){let t=e+(s()-.5)*90,i=r+(s()-.5)*90;n.at(t,i,n.clear)<-14&&S(a,t,i,o*(.6+.5*s()),.9,[,,,].fill(.82+.36*s()))}});for(let e of[0,1,2])r.type(`tuft`,`fresh`,qa(a.blades,11+e*7));let w=(t,i,a,c=1.1)=>{let l=n.at(t,i);if(l<.5&&n.at(t,i,n.shore)<.04)return;let u=r.put(h(`tuft`),t,l,i,a,g(t,i,s()*6.283,.4),b(o.grassTint),.9+.3*s(),c,.9);e.clumps.push([t,i,u])};y(m*o.grass,(e,t,n)=>{if(n.d>26||n.w<.1||n.f<40||n.y<-40||_(e,t)||n.d>-6&&s()<.5)return;let r=(22+46*s()*s())*(n.d>-6?.62:1);for(let n=0;n<3;n++)w(e+(s()-.5)*34,t+(s()-.5)*34,r*(.7+.5*s()));i.spot(e,t,26,26,0,.3)});for(let[e,n]of t.foliage){for(let t=0;t<74;t++){let t=s()*6.283,r=Math.sqrt(s());w(e+Math.cos(t)*102*r,n+Math.sin(t)*88*r,44+34*s()+22*(1-r),1.3)}for(let t=0;t<5;t++){let r=t*1.3+s();S(s()<.6?`fern`:C[0],e+Math.cos(r)*58,n+Math.sin(r)*50,40+22*s(),1.1,[,,,].fill(.9+.3*s()))}i.spot(e,n,125,110,0,.5)}let T=o.leaves;for(let e=d;e<p;e+=T)for(let t=u;t<f;t+=T){let a=t+(s()-.5)*T*1.7,c=e+(s()-.5)*T*1.7,l=v(a,c),u=.5+.5*Math.sin(a*.0127+1.3*Math.sin(c*.0091))*Math.cos(c*.0113+Math.sin(a*.0071)),d=Ka(34,-26,l.d)*(.5+.5*u)+Ka(70,20,l.d)*.1+.02;l.w<.1&&(d=l.w<-.1?.02:.05),n.normal(a,c,Ha);let f=Ka(.62,.93,Ha.y);if(d*=.3+.7*f,l.f<10||_(a,c)||l.y<-80||s()>d)continue;let p=s()<o.accent&&r.kinds.accent,m=h(p?`accent`:`dry`),y=.72+.5*s(),x=s()*6.283,S=l.d>26,C=l.w<0&&l.y<0?.6:l.y+(S?2.9:2.6+5*s()*s()),w=l.w<0&&l.y<0,ee=w?Ua.setFromAxisAngle(Va,x):g(a,c,x,.72+.28*f,(s()-.5)*(S?.12:.5),(s()-.5)*(S?.12:.44));r.put(m,a,C,c,y,ee,p?[,,,].fill(.8+.4*s()):b(o.leafTint),S||w?.45:1,0,.8+.2*s()),w||i.spot(a,c,58*y,30*y,x,.34)}}var Za=`
in vec3 aP;in vec3 aN;in vec4 aT;uniform vec4 uWin[6];uniform float uHid[6];
out vec3 vP;out vec3 vN;out vec4 vT;out float vOpen;
void main(){
  vP=aP;vN=aN;vT=aT;
  vec4 e=viewMatrix*vec4(aP,1.);
#ifdef SHUT
  vOpen=0.;
#else
  vOpen=aT.z<0.?smoothstep(240.,140.,-e.z):smoothstep(560.,380.,-e.z);
  for(int i=0;i<6;i++){
    float front=uWin[i].z+e.z;
    if(uWin[i].w<=0.||front<12.)continue;
    vec2 d=e.xy/-e.z*uWin[i].z-uWin[i].xy;
    // the trunk that they walk on opens only for one behind its back
    vOpen=max(vOpen,(1.-smoothstep(52.,118.,length(d)))*smoothstep(12.,46.,front)*(aT.z<0.?uHid[i]:1.));
  }
#endif
  gl_Position=projectionMatrix*e;
}`,Qa=`
in vec3 vP;in vec3 vN;in vec4 vT;in float vOpen;
uniform sampler2DArray uTileA,uTileN;uniform vec4 uUnit;uniform vec3 uMossC;uniform float uMossK;
float hash(float n){return fract(sin(n)*43758.5453);}
void main(){
  float open=1.;
#ifndef SHUT
  if(vOpen>.02)open=opened(vOpen);
#endif
  vec3 v=normalize(cameraPosition-vP),n0=normalize(vN);
  vec3 c,n;float r,ao,moss=0.;
  float k=texture(uMask,vP.xz*.0016+vP.y*.0021).r,k2=texture(uMask,vT.xy*.0031).r;
#ifdef CULM
  // the smooth green tube of a giant bamboo: fine fibres, a pale ring under every joint, old scars
  // joints: 105 units apart at the foot, a sixth more each time
  float k0=floor(log(max(1.+vT.w*.16/105.,.2))/log(1.16)+.5);
  float seg=vT.w-105.*(pow(1.16,k0)-1.)/.16;
  vec2 u=vec2(vT.x*.013,vT.y*.0007);
  float f=texture(uMask,u).r,g=texture(uMask,u*vec2(4.3,3.)+.3).r;
  c=mix(vec3(.05,.092,.03),vec3(.1,.14,.05),f)*(.6+.75*g);
  c=mix(c,vec3(.16,.15,.075),smoothstep(.5,.95,k2)*.5);
  c=mix(c,vec3(.1,.115,.085),smoothstep(.45,.8,k)*.5);
  float ring=exp(-pow(abs(seg+7.)/7.,2.));
  c=mix(c,vec3(.36,.4,.33),ring*.75*(.5+f));
  float scar=exp(-pow(abs(seg)/2.2,2.));
  c=mix(c,vec3(.10,.075,.045),scar*.9);
  n=normalize(n0+vec3(0.,-seg*.055*exp(-seg*seg/90.),0.)+.05*(f-.5));
  r=mix(.34,.62,f*.6+ring*.5);ao=1.;
#else
  vec2 uv=vT.xy/uUnit.x;
  if(vT.z>1.5){
    // inside a hollow log: dark wood, worn along the grain
    float g=texture(uMask,vT.xy*vec2(.021,.0016)).r;
    c=mix(vec3(.05,.03,.016),vec3(.115,.078,.044),g*.8+.3*(k2-.5));
    n=normalize(n0+.3*(g-.5)*vec3(0.,1.,0.));r=.86;ao=.5;
  }else if(vT.z>.5){
    // a broken end: fat and lean years, the heart darker, cracks where it has dried, bleached and stained by the weather
    float q=vT.w,far=length(vT.xy)+.01,seed=floor((vT.z-1.)*64.+.5);
    vec2 u=vT.xy+seed*vec2(61.,37.);
    float y=q+.13*(texture(uMask,u*.0043).g-.5),fine=texture(uMask,u*.031).r,stain=texture(uMask,u*.0117).b;
    float turn=y*40.+26.*texture(uMask,vec2(y*.17+seed*.13,.37)).r,keep=smoothstep(3.,1.2,fwidth(turn));
    float year=pow(max(0.,.5+.5*sin(turn)),1.8)*(.3+.9*texture(uMask,vec2(y*.61,.21+seed*.17)).g);
    c=mix(vec3(.265,.205,.14),vec3(.105,.068,.04),mix(.3,year,keep)*.8);
    c=mix(c,c*vec3(.6,.47,.38),smoothstep(.55,.1,y));
    c*=(.6+.66*fine)*mix(1.,.6,smoothstep(.5,.85,stain));
    // two or three of five places have a crack, each of its own length and width. No star: only some begin at the heart
    float w=(atan(vT.y,vT.x)*.15915494+.5)*5.+.5*(texture(uMask,u*.014).g-.5),cell=mod(floor(w),5.),h=hash(cell+seed*7.3),h2=hash(cell*3.1+seed+.5);
    float gap=abs(fract(w)-.3-.4*h2)*1.2566*far,from=h>.8?0.:.1+.4*h2,to=min(1.,from+.25+.6*h);
    // one thinner than a pixel gets paler, not dotted
    float open0=.3+1.2*h2*smoothstep(to,from,q),px=.8*length(fwidth(vT.xy));
    float crack=step(.5,h)*smoothstep(1.,.3,gap/max(open0,px))*min(1.,1.2*open0/px)*smoothstep(from,from+.06,q)*smoothstep(to,to-.12,q);
    c*=1.-.8*crack;
    c=mix(c,vec3(.045,.032,.021),smoothstep(.945,.975,q));
    n=normalize(n0+vec3(vT.x,0.,vT.y)/far*(cos(turn)*.12*keep-.3*crack)+.22*(vec3(k,k2,fine)-.5));
    r=.88;ao=.9-.5*crack;
    moss=uMossK*smoothstep(.62,.86,k*.55+stain*.35+.3*smoothstep(.5,1.,q));
  }else{
    vec4 a=texture(uTileA,vec3(uv,4.)),m=texture(uTileN,vec3(uv,4.));
    c=a.rgb*uUnit.z;r=m.b;ao=m.a;n=bump(n0,vP,uv,m.xy*2.-1.,1.5);
    float high=a.a;
    // the trunk they fight on has lain dry for years: paler than living bark, so that black beetles stand out
    // Its flanks keep the damp and are darker: bare bark there would glare white where it faces the sun
    if(vT.z<0.)c=mix(c,vec3(dot(c,vec3(.36)))*vec3(1.06,1.,.9),.45)*uUnit.w*mix(.42,1.,smoothstep(.35,.9,n0.y));
    float thick=n0.y*.42+k*.62+k2*.3-high*.22;
    // no feet come to its shoulders, moss closes over them
    if(vT.z<0.)thick+=.26*smoothstep(.8,1.,vT.w)*smoothstep(.2,.5,n0.y);
    moss=uMossK*vT.w*smoothstep(.34,.72,thick);
    // foot of the tree and the shaded side carry more
    moss=max(moss,uMossK*smoothstep(150.,10.,vP.y-fieldAt(vP.xz).x)*smoothstep(.25,.7,k+k2*.4));
  }
  if(moss>.01){
    // laid on from above, or from the side where the wood is steep
    vec3 dx=dFdx(vP)*uUnit.y,dy=dFdy(vP)*uUnit.y,q=vP*uUnit.y;
    bool top=abs(n0.y)+(k2-.5)*.3>.6,across=abs(n0.x)>abs(n0.z);
    vec4 s=top?textureGrad(uTileA,vec3(q.xz,2.),dx.xz,dy.xz):across?textureGrad(uTileA,vec3(q.zy,2.),dx.zy,dy.zy):textureGrad(uTileA,vec3(q.xy,2.),dx.xy,dy.xy);
    float t=smoothstep(.25,.75,moss*(.55+.9*s.a));
    c=mix(c,s.rgb*uMossC*(.7+.6*k),t);r=mix(r,.96,t);n=normalize(mix(n,n0,t*.4));ao=mix(ao,.8+.2*s.a,t);moss=t;
  }
#endif
  vec2 at=((vP.xz+700.)*.1+.5)*uWorld.xy;
  float up=vP.y-fieldAt(vP.xz).x;
  ao*=mix(texture(uAo,at).r,1.,smoothstep(0.,70.,up))*mix(.35,1.,smoothstep(-4.,34.,up))*(.55+.45*smoothstep(-.8,.5,n0.y));
#ifdef INSIDE
  ao*=mix(1.,.3,vT.z>1.5?1.:0.);
#endif
  float damp=wetAt(vP.xz)*smoothstep(-.4,.4,n0.y);
  c*=mix(1.,.58,damp*(1.-moss*.5));r=mix(r,r*.42+.05,damp*(1.-moss*.7));
  float s=sunlight(vP,n0)*canopy(vP);
  o=finish(lit(c,n,v,r,.035,ao,s,vec3(0.))+spark(vP,n,c),vP,open);
}`,$a=`in vec3 aP;void main(){gl_Position=projectionMatrix*viewMatrix*vec4(aP,1.);}`,eo=class{constructor(){this.p=[],this.t=[],this.i=[]}get n(){return this.p.length/3}point(e,t,n,r,i,a=0,o=0){return this.p.push(e,t,n),this.t.push(r,i,a,o),this.n-1}sheet(e,t,n,r=!1){for(let i=0;i<t-1;i++)for(let t=0;t<n-1;t++){let a=e+i*n+t,o=a+n;r?this.i.push(a,a+1,o,a+1,o+1,o):this.i.push(a,o,a+1,a+1,o,o+1)}}done(e=[]){let t=new be;t.setAttribute(`position`,new S(this.p,3)),t.setIndex(this.i),t.computeVertexNormals();let n=t.attributes.normal;for(let[t,r]of e){let e=n.getX(t)+n.getX(r),i=n.getY(t)+n.getY(r),a=n.getZ(t)+n.getZ(r),o=Math.hypot(e,i,a)||1;n.setXYZ(t,e/o,i/o,a/o),n.setXYZ(r,e/o,i/o,a/o)}return t.setAttribute(`aP`,t.attributes.position),t.setAttribute(`aN`,n),t.setAttribute(`aT`,new S(this.t,4)),t.computeBoundingSphere(),t.computeBoundingBox(),t}},to=new A;function no({geometry:{boundingBox:e},back:t},n){let r=z.uWin.value;if(t)return z.uHid.value.some((e,t)=>e>0&&r[t].w>0)||t(to.setFromMatrixPosition(n.matrixWorld))<420;let i=1/0,a=1/0,o=-1/0,s=1/0,c=-1/0;for(let t=0;t<8;t++)to.set(t&1?e.max.x:e.min.x,t&2?e.max.y:e.min.y,t&4?e.max.z:e.min.z).applyMatrix4(n.matrixWorldInverse),i=Math.min(i,-to.z),a=Math.min(a,to.x/-to.z),o=Math.max(o,to.x/-to.z),s=Math.min(s,to.y/-to.z),c=Math.max(c,to.y/-to.z);if(i<562)return!0;for(let e of r)if(e.w>0&&e.z-i>10&&e.x>a*e.z-120&&e.x<o*e.z+120&&e.y>s*e.z-120&&e.y<c*e.z+120)return!0;return!1}function ro(e,t,n=null){for(let r of e)r.kinds&&(r.material=r.kinds[Number(n??no(r,t))])}function io(e,[t,n,r,i],a){let o=new eo,s=Ba(Math.round(t*7+n)),{map:c}=e,l=a===`bamboo`,u=a===`rain`,d=Math.min(0,c.at(t,n)),f=Math.min(i,1240)-d,p=l?33:97,m=l?Math.round(f/20):52,h=u?6:8,g=s()*6.283,_=Array.from({length:h},(e,t)=>({a:t/h*6.283+(s()-.5)*.5,k:.7+.6*s(),w:u?.1+.04*s():.2+.12*s()})),v=[],y=c.at(t,n)-30;for(let e=0;e<16;e++){let i=e*.3927,a=r*(l?1:e%2?1.2:1.9);y=Math.min(y,c.at(t+a*Math.cos(i),n+a*Math.sin(i))-30)}y=Math.max(y,c.at(t,n)-190);let b=y+70+40*s(),x=Array.from({length:14},(e,t)=>b+105*(1.16**t-1)/.16);for(let i=0;i<m;i++){let a=i/(m-1),s=y+(f+30)*(l?a:a**1.7),c=s-y-30,d=1e3;for(let e of x)Math.abs(s-e)<Math.abs(d)&&(d=s-e);for(let i=0;i<p;i++){let f=i/(p-1)*6.28319,m=r;if(l)m*=1+.035*Math.exp(-((d/9)**2))-.03*a;else{let e=Math.exp(-Math.max(0,c)/(u?150:74)),t=0;for(let e of _){let n=Math.atan2(Math.sin(f-e.a),Math.cos(f-e.a));t=Math.max(t,e.k*Math.exp(-((n/e.w)**2)))}m*=1-.12*a+e*(u?.22+1.75*t:.2+.95*t),m*=1+.022*Math.sin(f*11+s*.006)+.03*Math.sin(f*5+s*.011+g)}o.point(t+Math.cos(f)*m+c*.02*Math.cos(g),s,n+Math.sin(f)*m+c*.02*Math.sin(g),f/6.28319*Math.round(6.283*r/e.tiles.units[4]||1)*e.tiles.units[4],s,0,l?s-b:1)}v.push([i*p,i*p+p-1])}o.sheet(0,m,p),e.hollow.spot(t,n,r*2.1,r*2.1,0,.8),e.hollow.spot(t,n,r*1.35,r*1.35,0,.7);let S=o.done(v),C=new be,w=((780-d+30)/(f+30))**(l?1:1/1.7);return C.setIndex(S.index),C.setAttribute(`aP`,S.attributes.aP),C.boundingSphere=S.boundingSphere,C.setDrawRange(0,Math.min(m-1,Math.round(w*(m-1)))*(p-1)*6),Object.assign(S,{low:C})}function ao(e){let{field:t,map:n}=e,r=new eo,i=t.height/2,a=i-780;for(let e=0;e<92;e++){let n=a+e/91*1560,o=$e(t,n),s=wi(t,n),c=Math.abs(n-i)-640,l=He(o+s,n,t),u=He(o-s,n,t);for(let e=0;e<57;e++){let i,a,d=1;if(e<37){let r=e/36*2-1,c=Math.sin(r*Math.PI/2);i=o+s*c,a=Ti(t,i,n),d=.25+.75*Math.min(1,Math.max(0,(Math.abs(c)-.36)/.4))}else{let t=Math.min(1,Math.max(0,c/140)),n=(e-37+1)/20*Math.PI;i=o+s*Math.cos(n)*(1+.1*Math.sin(n)),a=l+(u-l)*(n/Math.PI)-190*Math.sin(n)**.8-34*t}r.point(i,a,n,e*15.4,n,-.3,d)}}return r.sheet(0,92,57),r.done(Array.from({length:92},(e,t)=>[t*57,t*57+57-1]))}function oo(e,[t,n]){let r=new eo,{map:i}=e,a=i.at(t,n),o=Ba(Math.round(t)),s=(e,t)=>1+.045*Math.sin(e*3+t*.021+1)+.03*Math.sin(e*7+t*.034),c=Array.from({length:33},()=>(o()-.5)*22),l=(e,i,o,l)=>{let u=-.32+i/32*(Math.PI+.64),d=e/12*2-1,f=d*121+(Math.abs(d)===1?d*c[i]:0),p=o*s(u,f);return r.point(t+f,a+Math.sin(u)*p*1.04-2,n+Math.cos(u)*p,u*90,f,l,1)},u=r.n;for(let e=0;e<13;e++)for(let t=0;t<33;t++)l(e,t,98,0);r.sheet(u,13,33),u=r.n;for(let e=0;e<13;e++)for(let t=0;t<33;t++)l(e,t,80,2);r.sheet(u,13,33,!0);for(let e of[0,12]){u=r.n;for(let t of[80,98])for(let n=0;n<33;n++){let i=l(e,n,t,1),a=-.32+n/32*(Math.PI+.64);r.t.splice(i*4,4,Math.cos(a)*t,Math.sin(a)*t,1+(e?3:7)/64,t===80?.75:1)}r.sheet(u,2,33,e>0)}return e.hollow.spot(t,n,150,104,0,.6),r.done()}function so(e,t,n,r){let i=new eo,a=Ba(4021+r*97),{map:o,scatter:s,field:c}=e,l=c.biome,u=l===`bamboo`,d=(u?33:31)+5*a(),f=o.at(t,n),p=a()*6.283,m=f-24;for(let e=0;e<8;e++)m=Math.min(m,o.at(t+d*1.5*Math.cos(e*.785),n+d*1.5*Math.sin(e*.785))-14);let h=Array.from({length:28},()=>(a()-.55)*(u?3:13));h.push(h[0]);let g=[0,.06,.13,.22,.34,.48,.62,.76,.9,1],_=[],v=(e,t)=>{if(u)return d*(1+.05*Math.exp(-(((t-62)/7)**2)));let n=Math.exp(-Math.max(0,t)/26),r=.5+.5*Math.sin(e*5+p+Math.sin(e*2));return d*(1-t/113*.1+n*(.16+.95*r**3)+.05*Math.sin(e*9+t*.03)+.05*Math.sin(e*3+p))},y=f+62;g.forEach((r,a)=>{for(let a=0;a<29;a++){let o=a/28*6.28319,s=m+(f+113-m)*r+(r===1?h[a]:0),c=v(o,s-f);i.point(t+Math.cos(o)*c,s,n+Math.sin(o)*c,o/6.28319*e.tiles.units[4]*.5,s,0,u?s-y:1)}_.push([a*29,a*29+29-1])}),i.sheet(0,g.length,29);let b=i.n,x=u?[1,.86,.85,.5,0]:[1,.93,.8,.5,0],S=1+r%28/64;x.forEach((e,r)=>{for(let a=0;a<29;a++){let o=a/28*6.28319,s=v(o,113)*e,c=f+113+(r===0?h[a]:u?r<2?0:-5:h[a]*[0,.55,.16,.05,0][r]-[0,1,3,4,4][r]);i.point(t+Math.cos(o)*s,c,n+Math.sin(o)*s,Math.cos(o)*s,Math.sin(o)*s,S,e)}}),i.sheet(b,x.length,29),e.hollow.spot(t,n,d*2.2,d*2.2,0,.7),e.hollow.spot(t,n,d*1.4,d*1.4,0,.6);let C=new O,w=new ye,T=s.kinds[{oak:`oakleaf`,bamboo:`bambooleaf`,rain:`broad`}[l]],ee=(e,r,i,o,c,l,u,d)=>{C.setFromEuler(w.set(.7*(a()-.5),-l,u,`YXZ`));let p=d*(.75+.5*a());s.put(e,t+Math.cos(r)*i,f+o,n+Math.sin(r)*i,c,C,[p*.86,p,p*.74],1,.7,.95)};if(u)for(let e=0;e<2;e++){let r=p+e*(2+1.4*a()),o=58+30*a(),s=.5*(a()-.5),c=e=>[r+s*e*e,d*.95+o*(e-.14*e*e),62+o*(.8*e-.62*e*e)],l=i.n;for(let e=0;e<7;e++){let[r,a,o]=c(e/6),s=2.1-e/6*1.5;for(let e=0;e<6;e++){let c=e*1.2566,l=s*Math.cos(c);i.point(t+Math.cos(r)*a-Math.sin(r)*l,f+o+s*Math.sin(c),n+Math.sin(r)*a+Math.cos(r)*l,e*6,a,0,40)}_.push([l+e*6,l+e*6+5])}i.sheet(l,7,6);for(let t=0;t<7;t++){let n=Math.min(1,.34+.12*t),[r,i,o]=c(n),s=t===6?0:t%2?1:-1;ee(T[(e*7+t)%T.length],r,i,o,.62*(.7+.55*a()),r+s*(.95-.5*n)+.25*(a()-.5),-.1-.5*a(),.72)}}else{let e=l===`rain`?3:4;for(let t=0;t<3;t++){let n=p+t*2.1+1.1*(a()-.5),i=26+26*((t+r)%3)+14*a(),o=(l===`rain`?.52:.6)*(.72+.5*a()),s=.5*a()-.2;for(let r=0;r<e;r++){let c=n+(r-(e-1)/2)*.5+.3*(a()-.5),l=i+7*r;ee(T[(t*e+r)%T.length],c,v(c,l)*.94,l,o*(.72+.5*a()),c,(r%2?.34:.04)-s+.3*(a()-.5),.46)}}}if(!u)for(let e=0;e<3;e++){let r=p+1+e*2.1,i=s.kinds.fern;C.setFromEuler(w.set(0,a()*6,0)),s.put(i[e%i.length],t+Math.cos(r)*d*1.25,o.at(t+Math.cos(r)*d*1.25,n+Math.sin(r)*d*1.25)-2,n+Math.sin(r)*d*1.25,40+16*a(),C,[1,1,1],1,1,.9)}return i.done(_)}function co(e){let{field:t,tiles:n,look:r}=e,i=t.biome,a=[],o={uTileA:{value:n.a},uTileN:{value:n.n},uUnit:{value:new k(n.units[4],1.4/n.units[2],{oak:1.7,bamboo:1.25,rain:1}[i],1.9)},uMossC:{value:new A(...r.moss)},uMossK:{value:i===`oak`?.8:1}},s=e=>[B({uniforms:o,vs:Za,fs:Qa,defines:{...e,SHUT:1}}),B({uniforms:o,vs:Za,fs:Qa,defines:e,alphaToCoverage:!0})],c=s({}),l=Ii({vs:$a}),u=(t,n=c,r=null)=>{for(let[i,o]of[[e.scene,n],[e.shade.stillScene,l]]){let e=new j(o===l&&t.low||t,o===n?n[1]:o);o===n&&Object.assign(e,{kinds:n,back:r}),e.matrixAutoUpdate=e.matrixWorldAutoUpdate=!1,i.add(e),a.push(e)}},d=i===`bamboo`?s({CULM:1}):c;for(let n of t.site.trees)u(io(e,n,i),d);for(let[n,r]of t.trees.entries())u(so(e,r[0],r[1],n),d);for(let n of t.tunnels||[])u(oo(e,n));let f=t.height/2;return t.battle===`clash`&&u(ao(e),c,e=>{let n=Math.min(f+780,Math.max(f-780,e.z)),r=$e(t,n);return Math.hypot(e.x-r,e.y-Ti(t,r,n),e.z-n)-wi(t,n)}),a}var lo=[[.05,.02],[.03,.42],[.004,.78],[0,.9],[.008,.97],[.022,1],[.1,1],[.18,1],[.26,1],[.34,1],[.42,1],[.5,1],[.56,.998],[.6,.985],[.635,.945],[.665,.87],[.695,.765],[.725,.645],[.755,.535],[.785,.455],[.82,.395],[.86,.36],[.91,.342],[.953,.337],[.956,.385],[.964,.405],[.976,.405],[.984,.38],[.992,.345],[.995,.29,1],[.985,.25,1],[.95,.24,1],[.88,.24,1]],uo=(e,t,n)=>{let r=new j(e,t);return r.matrixAutoUpdate=r.matrixWorldAutoUpdate=!1,r.renderOrder=n,r},fo=`in vec3 aP,aN;in vec4 aT;out vec3 vP;out vec3 vN;out vec4 vT;
void main(){vP=aP;vN=aN;vT=aT;gl_Position=projectionMatrix*viewMatrix*vec4(aP,1.);}`,po=`in vec3 vP;in vec3 vN;in vec4 vT;
uniform vec3 uAxis,uDirt,uMossC;uniform vec4 uSize;uniform sampler2DArray uTileA;
// what one and the same way through green glass takes out of the light
const vec3 thick=vec3(1.3,.6,1.62);
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float line(float d){return clamp(.5-d/max(fwidth(d),.4),0.,1.);}
// one row: a cell per letter, five strokes that are there or not
float writing(vec2 p,vec2 size,float row,float wide){
  float at=floor(p.x/size.x),px=.5*length(fwidth(p));
  vec2 q=vec2((fract(p.x/size.x)-.5)*size.x,p.y);
  if(abs(q.y)>size.y*.62||abs(p.x)>wide||hash(vec2(at,row))<.14)return 0.;
  vec2 b=size*vec2(.31,.42);float t=size.x*.085,d=1e3;
  if(hash(vec2(at,row+1.))>.12)d=min(d,max(abs(q.x+b.x)-t,abs(q.y)-b.y));
  if(hash(vec2(at,row+2.))>.5)d=min(d,max(abs(q.x-b.x)-t,abs(q.y)-b.y));
  for(int i=-1;i<=1;i++)if(hash(vec2(at,row+4.+float(i)))>.42)d=min(d,max(abs(q.y-b.y*float(i))-t*.8,abs(q.x)-b.x));
  return clamp(.5-d/max(px,.3),0.,1.)*min(1.,2.4*t/px);
}
void main(){
  vec3 v=normalize(cameraPosition-vP),n=normalize(vN);
  // at its edge the smoothed normal may look away: bring it back into view, or single dots glitter there
  n=normalize(n-v*min(0.,dot(n,v)-.03));
  vec2 q=vec2(vT.x*uSize.x,vT.y*uSize.y*vT.w);
  vec3 m=texture(uMask,q*.0037).rgb,m2=texture(uMask,q*.0171+.3).rgb;
  // blown glass is a little uneven
  vec2 w=texture(uWave,q*.0013).rg-.5;
  n=normalize(n+.09*(w.x*uAxis+w.y*normalize(cross(uAxis,n)+1e-4)));
  float nv=max(dot(n,v),.09),s=sunlight(vP,normalize(vN))*canopy(vP);
  vec3 h=normalize(uSun+v);
  vec3 through=exp(-thick*(1.+.7*smoothstep(.7,.97,vT.x))/max(nv,.17));
  // the outermost line of pixels, where the mirror is strongest, would be a row of dots
  float n1=dot(normalize(vN),v),edge=smoothstep(1.2,3.,n1/max(fwidth(n1),1e-4)),fr=.04+.96*f5(max(nv,.22))*edge;
  // the far wall: where the look leaves the round again, seen from inside
  vec3 d=-v-uAxis*dot(-v,uAxis);d/=max(length(d),.05);
  vec3 f=normalize(2.*dot(n,d)*d-n);
  if(dot(f,v)<0.)f=-f;
  float fv=max(dot(f,v),0.);
  vec3 add=envLight(reflect(-v,n),.05)*fr*1.15+uSunCol*s*(min(pow(max(dot(n,h),0.),900.)*30.,9.)+.05*pow(max(dot(n,h),0.),40.));
  vec3 inner=envLight(reflect(-v,f),.14)*(.06+.94*f5(fv))*1.7+uSunCol*s*min(pow(max(dot(f,h),0.),260.)*9.,5.);
  // light caught inside: the side away from the sun is brighter
  inner+=vec3(.24,.42,.12)*(uSunCol*s*.2*pow(clamp(dot(-n,uSun)*.5+.55,0.,1.),3.)+irradiance(vec3(0.,1.,0.))*uEnvK.z*.05);
  add=(add+inner*through*(1.-fr))*(.12+.88*edge);
  through*=1.-fr;
  if(vT.z>.5){through*=.4;add*=.35;}
  float up=vN.y,soil=vP.y-fieldAt(vP.xz).x;
  // the label: paper that has been wet, torn at the edges, a corner gone, its print pale
  vec2 e=vec2((vT.x-.2)/.2,vT.y/1.08);
  float far=min(min(e.x,1.-e.x)*.2*uSize.x,(1.-abs(e.y))*1.08*uSize.y),torn=far+(m2.r-.5)*13.-max(0.,e.x+e.y*.62-1.12+(m.r-.5)*.5)*210.-max(0.,-e.y*.7-e.x-.28+(m.g-.5)*.4)*160.;
  float paper=smoothstep(.2,1.6,torn);
  if(paper>.01){
    float stain=smoothstep(.42,.8,m.b*.75+m2.g*.35),fibre=texture(uMask,q*.09).r;
    vec3 c=mix(vec3(.43,.36,.25),vec3(.2,.13,.07),stain*.75+.3*smoothstep(7.,0.,torn))*(.72+.5*fibre);
    // a frame, a name and three lines below it: strokes like letters, they say nothing
    vec2 g=vec2(e.y*1.08*uSize.y,e.x*.2*uSize.x);
    float ink=line(abs(far-9.)-1.1);
    ink=max(ink,line(abs(far-13.)-.5));
    ink=max(ink,writing(g-vec2(0.,94.),vec2(17.,24.),7.,68.));
    for(int i=0;i<3;i++)ink=max(ink,writing(g-vec2(0.,64.-15.*float(i)),vec2(8.,9.),19.+float(i),62.-13.*float(i)));
    c=mix(c,vec3(.05,.035,.03),ink*.8*(1.-stain*.45)*smoothstep(.12,.5,m2.b*.6+m.r*.5));
    vec3 l=lit(c,normalize(vN+.1*(fibre-.5)),v,.9,.03,1.,s,vec3(0.));
    add=mix(add,l,paper);through*=1.-paper;
  }
  // dust and the marks of dried drops on top, mud where rain threw it up, moss where it stays damp
  float film=smoothstep(.1,.95,up)*(.05+.4*smoothstep(.34,.78,m.r*.6+m2.g*.5))+.12*smoothstep(.62,.7,m2.b)*smoothstep(-.1,.6,up);
  float mud=smoothstep(58.,4.,soil+(m2.r-.5)*46.+(m.g-.5)*50.);
  film=clamp(max(film*(1.-.62*paper),mud*.92),0.,1.);
  vec3 c=mix(vec3(.3,.23,.16),uDirt*1.5,mud)*(.7+.6*m2.g);
  float moss=smoothstep(.5,.64,m.g*.62+m.b*.3+.16*up-.1*nv)*smoothstep(-.15,.5,up)*(1.-smoothstep(.6,.75,vT.x));
  if(moss>.01){
    vec4 t=texture(uTileA,vec3(vP.xz*.0047,2.));
    moss=smoothstep(.3,.7,moss*(.5+.9*t.a));
    c=mix(c,t.rgb*uMossC*.95,moss);film=max(film,moss);
  }
  film*=.25+.75*edge;
  add=mix(add,lit(c,normalize(vN),v,.95,.03,1.,s,vec3(0.)),film);through*=1.-film;
#ifdef TINT
  o=vec4(through,1.);
#else
  o=vec4(finish(vec4(add,1.-dot(through,vec3(.33))),vP,1.).rgb,0.);
#endif
}`;function mo(e){let{map:t,look:n,field:r}=e,i=r.site,a=new A(Math.cos(i.angle),-.035,Math.sin(i.angle)).normalize(),o=-1e9;for(let e of[-.8,-.4,0,.4,.8])o=Math.max(o,t.at(i.x+a.x*372*e,i.z+a.z*372*e)-16);let s=new A(i.x,o+70.4,i.z),c=new A(Math.sin(ri)*.62,.8,Math.cos(ri)*.62).projectOnPlane(a).normalize(),l=new A().crossVectors(a,c),u=[],d=[],f=[],p=[],m=new A,h=new A;lo.forEach(([e,t,n=0],r)=>{let i=lo[Math.max(0,r-1)],o=lo[Math.min(lo.length-1,r+1)],p=(o[0]-i[0])*2*372,g=(o[1]-i[1])*88,_=Math.hypot(p,g)||1;for(let r=0;r<=56;r++){let i=r/56*2*Math.PI-Math.PI;m.copy(c).multiplyScalar(Math.cos(i)).addScaledVector(l,Math.sin(i)),h.copy(m).multiplyScalar(p/_).addScaledVector(a,-g/_).normalize(),u.push(s.x+a.x*(2*e-1)*372+m.x*t*88,s.y+a.y*(2*e-1)*372+m.y*t*88,s.z+a.z*(2*e-1)*372+m.z*t*88),d.push(h.x,h.y,h.z),f.push(e,i,n,t)}});for(let e=0;e<lo.length-1;e++)for(let t=0;t<56;t++){let n=e*57+t;p.push(n,n+1,n+57,n+1,n+57+1,n+57)}let g=new be;g.setAttribute(`aP`,new S(u,3)),g.setAttribute(`aN`,new S(d,3)),g.setAttribute(`aT`,new S(f,4)),g.setIndex(p),g.boundingSphere=new te(s.clone(),402);let _={uAxis:{value:a},uSize:{value:new k(744,88,0,0)},uDirt:{value:new A(...n.dirt)},uMossC:{value:new A(...n.moss)},uTileA:{value:e.tiles.a}},v=(e,t,n)=>B({vs:fo,fs:po,uniforms:_,transparent:!0,depthWrite:!0,blending:5,blendSrc:e,blendDst:t,...n});e.scene.add(uo(g,v(200,202,{defines:{TINT:1}}),3),uo(g,v(201,201),3.1),ho(e,s,a,372,88)),e.shade.stillScene.add(uo(g,Ii({vs:`in vec3 aP;void main(){gl_Position=projectionMatrix*viewMatrix*vec4(aP,1.);}`}),0))}function ho(e,t,n,r,i){let{map:a}=e,o=[],s=[],c=new A(-.68,1,-.21).normalize(),l=new A().crossVectors(n,c).normalize(),u=e=>{let t=Math.max(1,lo.findIndex(([t,,n],r)=>r>4&&(t>=e||n))),n=lo[t-1],r=lo[t];return n[1]+(r[1]-n[1])*Math.min(1,Math.max(0,(e-n[0])/(r[0]-n[0]||1)))};for(let e=0;e<60;e++)for(let d=0;d<15;d++){let f=.03+e/59*.95,p=d/14*2-1,m=t.x+n.x*(2*f-1)*r+l.x*p*u(f)*i,h=t.y+n.y*(2*f-1)*r+l.y*p*u(f)*i,g=t.z+n.z*(2*f-1)*r+l.z*p*u(f)*i,_=60;for(let e=0;e<6;e++)_+=(h-c.y*_-a.at(m-c.x*_,g-c.z*_))/c.y;if(o.push(m-c.x*_,g-c.z*_,f,p),d&&e){let t=e*15+d;s.push(t-15-1,t-15,t-1,t-15,t,t-1)}}let d=new be;return d.setAttribute(`aQ`,new S(o,4)),d.setIndex(s),d.boundingSphere=new te(t.clone(),r+300),uo(d,B({vs:`in vec4 aQ;out vec3 vP;out vec2 vQ;
void main(){vP=vec3(aQ.x,fieldAt(aQ.xy).x+1.2,aQ.y);vQ=aQ.zw;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,fs:`in vec3 vP;in vec2 vQ;
void main(){
  float c=sqrt(max(0.,1.-vQ.y*vQ.y));
  vec3 t=exp(-vec3(1.3,.6,1.62)*(1.+.7*smoothstep(.7,.97,vQ.x))/max(c,.17));
  // folds of the glass draw lines of light; the thick edge is a lens
  float a=texture(uWave,vP.xz*.0061).b,b=texture(uWave,vP.zx*.0083+.4).b,k=min(a,b);
  float net1=.45+2.6*k*k+1.5*exp(-pow(abs(abs(vQ.y)-.72)*14.,2.))*(.4+a);
  // paper lets nothing through
  float label=smoothstep(.19,.21,vQ.x)*smoothstep(.41,.39,vQ.x);
  t*=net1*(1.-.8*label)*smoothstep(1.,.93,abs(vQ.y))*smoothstep(0.,.03,vQ.x)*smoothstep(1.,.95,vQ.x);
  vec3 sky=irradiance(vec3(0.,1.,0.))*uEnvK.z*.75;
  o=vec4(t*uSunCol*uSun.y*canopy(vP)/sky,0.);
}`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,blending:5,blendSrc:208,blendDst:201}),2.9)}var go=20,_o=[`aOne`,`aTwo`,`aThree`,`aFour`,`aFive`],vo=new O,yo=[0,0,0],bo=8421504,xo=class{constructor(e,t){let{liveScene:n}=t;this.shade=t,this.scatter=e,this.view=new _,this.plate=new _,n.add(this.plate),this.sets=new Map}set(e){let t=this.sets.get(e);if(t)return t;let{m:n,mat:r}=this.scatter.types[e];t={n:0,shade:0,room:0,data:null,meshes:[],r:0};for(let e=0;e<n.v;e++)t.r=Math.max(t.r,Math.hypot(n.pos[e*4]*n.scale+n.off[0],n.pos[e*4+1]*n.scale+n.off[1],n.pos[e*4+2]*n.scale+n.off[2]));for(let e of[`view`,`plate`]){let i=new j(ta(n,!0),this.scatter.living(r,e));i.frustumCulled=!1,i.matrixAutoUpdate=i.matrixWorldAutoUpdate=!1,i.matrix.copy(na(n)),i.matrixWorld.copy(i.matrix),i.renderOrder={solid:0,leaf:1,fresh:1,cut:2}[r],this[e].add(i),t.meshes.push(i)}return this.sets.set(e,t),this.grow(t,16),t}grow(e,t){let n=new Float32Array(t*go);e.data&&n.set(e.data),e.data=n,e.room=t,e.buffer=new Ee(n,go).setUsage(h);for(let t of e.meshes){let n=t.geometry.clone();_o.forEach((t,r)=>n.setAttribute(t,new fe(e.buffer,4,r*4))),t.geometry.dispose(),t.geometry=n}}begin(){for(let e of this.sets.values())e.n=0}put(e,t,n,r,i,a=vo,{tint:o,stretch:s=1,sway:c=0,moss:l=0,glow:u=yo,self:d=0,wet:f=0,whole:p=0}={}){let m=this.set(e);m.n>=m.room&&this.grow(m,m.room*2);let h=m.data,g=m.n++*go;this.shade.touch(t,n,r,m.r*i*Math.max(1,s)+(c?25:0)),h[g]=t,h[g+1]=n,h[g+2]=r,h[g+3]=i,h[g+4]=a.x,h[g+5]=a.y,h[g+6]=a.z,h[g+7]=a.w,h[g+8]=o?o.reduce((e,t,n)=>e+Math.round(Math.min(1,Math.sqrt(Math.max(0,t)/4))*255)*256**n,0):bo,h[g+9]=s,h[g+10]=c,h[g+11]=l,h[g+12]=u[0],h[g+13]=u[1],h[g+14]=u[2],h[g+15]=d,h[g+16]=f,h[g+17]=p}kind(e,t=0){let n=this.scatter.kinds[e];return n?n[t%n.length]:-1}finish(){for(let e of this.sets.values()){for(let t of e.meshes)t.visible=e.n>0,t.geometry.instanceCount=e.n;e.n&&(e.buffer.clearUpdateRanges(),e.buffer.addUpdateRange(0,e.n*go),e.buffer.needsUpdate=!0)}}};function So(e){let t=new ee(3600,1900,1,1).rotateX(-Math.PI/2),n=(e,t)=>B({transparent:!0,depthWrite:!1,uniforms:{uK:{value:new A(t,e*.013,0)}},vs:`in vec3 position;out vec3 vP;void main(){vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,fs:`in vec3 vP;uniform vec3 uK;
void main(){
  vec2 p=vP.xz*.00052+uK.y;
  float a=texture(uMask,p+uTime*vec2(.0021,.0008)).r,b=texture(uMask,p*2.3-uTime*vec2(.0013,.0024)+a*.13).r;
  float n=smoothstep(.36,.78,a*.62+b*.45);
  float room=smoothstep(8.,150.,vP.y-fieldAt(vP.xz).x)*smoothstep(1750.,900.,abs(vP.x-1500.))*smoothstep(930.,560.,abs(vP.z-2420.));
  vec3 c=uDeep.rgb*1.5+irradiance(vec3(0.,1.,0.))*uEnvK.z*.11+uSunCol*.012;
  o=vec4(c*uEnvK.w,n*room*uK.x);
}`});return[-430,-300,-190].map((r,i)=>{let a=new j(t,n(r,[.8,.62,.4][i]));return a.position.set(e.width/2,r,e.height/2),a.updateMatrix(),a.updateMatrixWorld(),a.matrixAutoUpdate=a.matrixWorldAutoUpdate=!1,a.renderOrder=3+i*.1,a})}var Co=new ye,wo=new O,To=new O,Eo=new A(0,1,0),Do=new A,Oo=(e,t,n)=>wo.setFromEuler(Co.set(e,t,n,`YXZ`)),ko=6.28319,Ao=[[.05,1.5,1.9],[2.6,.42,.06]],jo={oak:[[`acorn`,.42,15],[`chestnut`,.2,14],[`walnut`,.14,17],[`nut`,.12,12],[`berry`,.12,13]],bamboo:[[`chestnut`,.3,14],[`walnut`,.2,17],[`nut`,.2,12],[`berry`,.3,13]],rain:[[`berry`,.4,14],[`walnut`,.24,18],[`nut`,.2,13],[`chestnut`,.16,15]]};function Mo(e){let{field:t,map:n,scatter:r,hollow:i}=e,a=Ba(911),o=t.biome===`oak`?.9:1.2,s=(e,t,s,c=.6,l=.1)=>{let u=r.kinds.rock[Math.floor(a()*r.kinds.rock.length)],d=.8+.3*a();n.normal(e,t,Do).lerp(Eo,.5).normalize(),To.setFromUnitVectors(Eo,Do),r.put(u,e,n.at(e,t)+s*l,t,s,Oo((a()-.5)*.3,a()*ko,(a()-.5)*.3).premultiply(To),[d,d,d],c,0,o),i.spot(e,t,s*1.5,s*1.5,0,.7)};for(let e of Xe(t)){let i=e.outer&&t.battle!==`raid`?.8:1;s(e.x,e.y,44*i,.42,.04);for(let t=0;t<6;t++){let n=t*1.047+a(),r=(40+12*a())*i;s(e.x+Math.cos(n)*r,e.y+Math.sin(n)*r,(12+10*a())*i,.7)}let o=r.kinds.twig[Math.floor(a()*r.kinds.twig.length)];r.put(o,e.x,n.at(e.x,e.y)+30*i,e.y,150*i,Oo(0,a()*ko,.5),[.9,.9,.9],1,0,.3)}for(let e of Ue(t)){i.spot(e.x,e.y,150,150,0,.6),i.spot(e.x,e.y,100,100,0,.6);for(let t=0;t<9;t++){let n=t*.698+a()*.4,r=98+14*a();s(e.x+Math.cos(n)*r,e.y+Math.sin(n)*r,9+12*a(),.7)}}let c=t.site,l={shoe:330,can:196,flask:372}[c.object],u=c.object===`flask`?88:104;if(!l)return;i.spot(c.x,c.z,l*1.15,u*1.5,c.angle,.8),i.spot(c.x,c.z,l,u,c.angle,.6);let d={shoe:`boot`,can:`can`}[c.object],f=r.kinds[d]?.[0];if(f===void 0)return;let p=Math.cos(c.angle),m=Math.sin(c.angle),h=-1e9;for(let e of[-.8,-.4,0,.4,.8])h=Math.max(h,n.at(c.x+p*l*e,c.z+m*l*e)-16);wo.setFromAxisAngle(Eo,-c.angle).multiply(To.setFromAxisAngle(Do.set(0,0,1),-Math.PI/2+.035)).multiply(To.setFromAxisAngle(Eo,d===`boot`?1.4:.7)),r.put(f,c.x,h+u*.8,c.z,l,wo,[1,1,1],1,0,.5)}var No=class{constructor(e){this.world=e,this.heaps=Ue(e.field).map((e,t)=>this.heap(e,71+t*13)),this.room=new WeakMap}heap(e,t){let n=Ba(t),{map:r,field:i}=this.world,a=jo[i.biome],o=[];for(let t=0;t<54;t++){let i=n(),s=a[0];for(let e of a)if(s=e,(i-=e[1])<0)break;let c=t<24,l=t*2.4+n(),u=s[2]*(.82+.3*n()),d,f,p;if(c){let n=Math.sqrt(t/24)*40;d=e.x+Math.cos(l)*n,p=e.y+Math.sin(l)*n,f=74+(1-(n/44)**2)*30}else{let t=74+34*n()**1.5;d=e.x+Math.cos(l)*t,p=e.y+Math.sin(l)*t,f=null}o.push({kind:s[0],x:d,y:f,z:p,s:u,top:c,q:new O().setFromEuler(new ye(n()*6,n()*6,n()*6))}),c?o.at(-1).y+=r.at(e.x,e.y):o.at(-1).y=r.at(d,p)+u*.55}return o}draw(e,t,n,r){let{live:i,field:a}=this.world,o=(e,t)=>r.bed(e,t),s=ri+(this.home?Math.PI:0);e.food.forEach((e,r)=>{if(!n(e.x,80,e.y,190))return;let a=o(e.x,e.y),s=i.kind(`stump`),c=e.hp>0,l=Math.sin(t*44)*e.flash*.16;if(s>=0&&i.put(s,e.x,a-15,e.y,.94,Oo(l,.7+r*2,l*.7),{moss:.5,stretch:c?1:.42,tint:[1.35,1.25,1.1]}),!e.gone)for(let e of this.heaps[r])i.put(i.kind(e.kind),e.x,c||!e.top?e.y:e.y-42,e.z,e.s,e.q)}),e.wards.forEach((r,c)=>{if(!(r.hp>0)||!n(r.x,70,r.y,110))return;let l=r.outer&&a.battle!==`raid`?.76:1,d=Math.sin(t*49)*r.flash*.3,f=u(e,r.side);i.put(i.kind(`nest`),r.x,o(r.x,r.y)+6*l,r.y,128*l,Oo(d,s+Math.sin(c*7)*.3,d*.6),{glow:Ao[f],moss:.1})});for(let r of e.zones){if(!r.totem||!n(r.x,40,r.y,90))continue;let e=Math.min(1,r.time*3),a=Math.sin(t*40)*(r.flash||0)*.2;i.put(i.kind(`mound`),r.x,o(r.x,r.y)-6,r.y,82*(.4+.6*e),Oo(a,r.x,a),{stretch:.12+.5*e})}let c=1-Math.exp(-6*Math.min(.1,Math.max(0,t-(this.then??t))));this.then=t;for(let t of e.beacons){if(t.flare)continue;let r=e.units.some(e=>!e.respawn&&!mt(e)&&(e.x-t.x)**2+(e.y-t.y)**2<3600),a=this.room.get(t)??.3,s=a+((r?.3:1)-a)*c;if(this.room.set(t,s),!n(t.x,30,t.y,60))continue;let l=Ao[u(e,t.side)],d=o(t.x,t.y),f=Math.min(1,Math.max(.05,18.5-(t.until-e.age))*1.6)*s,p=.6+.2*Math.sin(e.age*2.4+t.x);for(let e=0;e<5;e++){let n=e*2.4+t.x,r=e?10+3*e:0,a=[27,19,15,12,9][e]*f;i.put(i.kind(`amanita`),t.x+Math.cos(n)*r,d+a*.92,t.y+Math.sin(n)*r,a,Oo(.16*Math.sin(n),n,.2*Math.cos(n*2)),{tint:[.46,.64,.64],glow:l.map(e=>e*p*.27)})}}for(let t of e.pods){if(!t.active||!n(t.x,30,t.y,50))continue;let r=o(t.x,t.y),a=.05*Math.sin(e.age*1.7+t.lane*2);i.put(i.kind(`pod`),t.x-Math.sin(a)*25,r+25-2,t.y,25,Oo(.6*a,0,Math.PI/2-.12+a),{tint:[1.15,1.08,1],glow:[1.1,.6,.08],self:.16+.05*Math.sin(e.age*2.4+t.lane*2)})}for(let t of e.fruits){if(!n(t.x,60,t.y,120))continue;let r=Math.max(0,(t.readyAt-e.age)/.72),a=e.age-t.readyAt,s=a>0&&a<.5?13*Math.abs(Math.sin(a*11))*(1-a*2):0,c=o(t.x,t.y)+9.5+r**2*230+s;i.put(i.kind(`daerae`),t.x,c,t.y,17,Oo(r*5+.3,t.x,r*3+1.1),{tint:[1.15,1.2,1.1],glow:[.12,.5,.03],self:.16})}this.pits(e,r)}pits(e,t){this.holes??=new Map;for(let[r,i]of this.holes)e.pits.includes(r)&&(n(e,r.side)||r.disabled)||(t.heal(i),this.holes.delete(r));for(let r of e.pits)this.holes.has(r)||!n(e,r.side)&&!r.disabled||this.holes.set(r,t.dig(r.x,r.y,52,e=>[e<.74?5*(1-e/.74):-2.6*Math.sin((e-.74)/.26*Math.PI),.2*(1-e)]))}clear(e){for(let t of this.holes?.values()||[])e.heal(t);this.holes?.clear()}},Po={oak:{sun:[4.5,3.75,2.85],sky:1.55,shine:.72,expose:.98,canopy:[1/2900,.26],waterK:[.021,.0105,.0125],waterC:[.021,.034,.02],fog:[.42,.5,.46,.16],deep:[.1,.12,.11,0],ground:[.95,.9,.05,0],moss:[.6,.52,.5],dirt:[.09,.062,.04]},bamboo:{sun:[1.75,2.05,2.7],sky:.62,shine:.7,expose:1.12,canopy:[4e-4,.3],waterK:[.026,.011,.0085],waterC:[.008,.024,.027],fog:[.15,.2,.26,.42],deep:[.105,.145,.19,1],empty:[.105,.145,.19],ground:[1.1,.7,.22,1],moss:[.5,.56,.46],dirt:[.05,.042,.034]},rain:{sun:[3.3,2.95,2.3],sky:1.1,shine:.95,expose:.95,canopy:[1/2300,.32],waterK:[.012,.022,.05],waterC:[.045,.026,.009],fog:[.36,.46,.42,.34],deep:[.1,.12,.1,0],ground:[.9,.85,.42,0],moss:[.55,.62,.45],dirt:[.08,.042,.026]}},Fo=new ne,Io=new Ae,Lo=class{constructor(e){this.field=e,this.look=Po[e.biome],this.scene=new le,this.scene.matrixWorldAutoUpdate=!1,this.map=new Ei(e)}async init(e,{plate:t=2048,small:n=!1}={}){let r=this.field.biome,i=this.head=await ea(`map/`+r+`.rm`),[a,o,s,c,l,u,d]=await Promise.all([aa(e,`map/${r}.props_a.webp`,i.layers,{srgb:!0,small:n}),aa(e,`map/${r}.props_n.webp`,i.layers,{small:n}),aa(e,`map/${r}.tiles_a.webp`,i.tiles.length,{srgb:!0,small:n,repeat:!0}),aa(e,`map/${r}.tiles_n.webp`,i.tiles.length,{small:n,repeat:!0,pack:!1}),ia(`map/masks.webp`,!1,1),ia(`map/water.webp`,!1,2),ua(e,r)]);for(let e of[l,u])e.wrapS=e.wrapT=re;this.masks=l,this.wave=u,this.env=d,this.tiles={a:s,n:c,units:i.tiles.map(e=>e.unit)},this.props={a,n:o},this.hollow=new La(this.map),this.ground=new ba(this.map,this.tiles,this.look),this.scatter=new ja(i.meshes,this.props,this.tiles,this.map,this.look);let f=this.field.battle===`clash`?-1250:-260;this.shade=new Fa(t,f),Xa(this),this.timber=co(this),Mo(this),this.field.site.object===`flask`&&mo(this),this.scatter.finish(),this.live=new xo(this.scatter,this.shade),this.ao=this.hollow.bake(e),this.turn=Gi.turn,this.water=new Ra(this.map,this.look),this.scene.add(this.ground.mesh,this.ground.skin,this.scatter.view,this.water.mesh,this.live.view),this.field.battle===`clash`&&this.scene.add(...So(this.field)),this.shade.stillScene.add(this.ground.plate,this.scatter.plate)}light(){let e=this.look;z.uSunCol.value.set(...e.sun),z.uEnv.value=this.env.cube,z.uEnvK.value.set(this.env.range*e.shine,5,e.sky,e.expose),this.env.sh.forEach((e,t)=>z.uSH.value[t].copy(e)),z.uMask.value=this.masks,z.uWave.value=this.wave,z.uHigh.value=this.map.high,z.uDeck.value=this.map.deck,z.uStem.value.set(this.field.width/2,this.field.height/2,+!!this.map.over,0),z.uAo.value=this.ao,z.uWorld.value.set(1/this.map.nx,1/this.map.nz,0,0),z.uLeafK.value.set(e.canopy[0],e.canopy[1],z.uTime.value*6e-4,.002*Math.sin(z.uTime.value*.31)),z.uWaterK.value.set(...e.waterK),z.uWaterC.value.set(...e.waterC),z.uFog.value.set(...e.fog),z.uDeep.value.set(...e.deep)}ready(e,t,n,r=this.shade.need(t,n)){Fo.setFromProjectionMatrix(Io.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let i=e=>Fo.intersectsSphere(e);this.turn!==Gi.turn&&(this.turn=Gi.turn,this.ao=this.hollow.bake(e),this.stale=!0),(this.stale||!this.shade.covers(r))&&(this.shade.aim(r),this.ground.cull(this.shade.test),this.scatter.cull(`plate`,this.shade.test),this.light(),this.shade.drawStill(e),this.stale=!1),this.ground.look(i),ro(this.timber,t),this.scatter.cull(`view`,i),this.scatter.flush(e),this.shade.drawLive(e),this.light(),this.shade.bind()}},Ro=`in vec3 position;in vec2 uv;out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,zo=(e,t,n)=>new b({glslVersion:Ne,depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:Ro,fragmentShader:`precision highp float;in vec2 u;layout(location=0) out vec4 o;
`+t,...n});function Bo(e){let t=e.extensions.has(`EXT_color_buffer_float`),n=t||e.extensions.has(`EXT_color_buffer_half_float`),r=n?{type:ce,format:E}:{type:we,format:E},i=e.getContext(),a=e=>Math.max(0,...i.getInternalformatParameter(i.RENDERBUFFER,e,i.SAMPLES)??[]);return{wide:r,small:t?{type:De,format:pe}:r,pair:n?{type:ce,format:se}:null,samples:{wide:a(n?i.RGBA16F:i.RGBA8),small:a(t?i.R11F_G11F_B10F:n?i.RGBA16F:i.RGBA8)}}}var Vo=class{constructor(){this.scene=new le,this.cam=new ge,this.quad=new j(new ee(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.w=this.h=0,this.down=zo({t:{value:null},p:{value:new Se},first:{value:0}},`uniform sampler2D t;uniform vec2 p;uniform float first;
      vec3 g(vec2 d){vec3 c=texture(t,u+d*p).rgb;if(!(c.r+c.g+c.b<1e5))c=vec3(0.);return first>.5?c/(1.+max(c.r,max(c.g,c.b))*.16):c;}
      void main(){vec3 c=g(vec2(0.))*4.+g(vec2(-1.,-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.,1.))
        +2.*(g(vec2(0.,-1.))+g(vec2(0.,1.))+g(vec2(-1.,0.))+g(vec2(1.,0.)));o=vec4(c/16.,1.);}`),this.up=zo({t:{value:null},p:{value:new Se},k:{value:1}},`uniform sampler2D t;uniform vec2 p;uniform float k;
      void main(){vec3 c=texture(t,u+p*vec2(-1.,-1.)).rgb+texture(t,u+p*vec2(1.,-1.)).rgb+texture(t,u+p*vec2(-1.,1.)).rgb+texture(t,u+p*vec2(1.,1.)).rgb;o=vec4(c*.25*k,1.);}`,{transparent:!0,blending:5,blendSrc:201,blendDst:201}),this.film=zo({t:{value:null},b:{value:null},s:{value:null},k:{value:new k(.05,.3,0,0)},grade:{value:new k(1.06,1.05,0,0)},tone:{value:new A(1,1,1)},time:{value:0},size:{value:new Se(1,1)},w:{value:null},bend:{value:0}},`uniform sampler2D t,b,s,w;uniform float bend;uniform vec4 k,grade;uniform vec3 tone;uniform float time;uniform vec2 size;
      // Filmic curve after Hill's fit of the ACES reference transform
      vec3 aces(vec3 c){
        c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;
        c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);
        return mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c;}
      void main(){
        vec2 u0=u,u=u0;
        if(bend>0.)u=clamp(u0-texture(w,u0).xy*bend,vec2(.001),vec2(.999));
        vec3 c=texture(t,u).rgb;
        float far=smoothstep(.2,.52,abs(u.y-.47))*k.z;
        if(far>.01)c=mix(c,texture(s,u).rgb,far);
        c+=texture(b,u).rgb*k.x;
        vec2 q=(u-.5)*vec2(1.12,1.);
        c*=1.-k.y*smoothstep(.18,.82,dot(q,q)*1.75);
        c*=tone;
        float l=dot(c,vec3(.2126,.7152,.0722));
        c=max(vec3(0.),mix(vec3(l),c,grade.x));
        c=clamp(aces(c),0.,1.);
        c=mix(c,c*c*(3.-2.*c),grade.y-1.);
        c=mix(1.055*pow(c,vec3(1./2.4))-.055,c*12.92,lessThan(c,vec3(.0031308)));
        float n=fract(52.9829189*fract(dot(gl_FragCoord.xy+fract(time)*61.,vec2(.06711056,.00583715))));
        o=vec4(c+(n-.5)*.011,1.);
      }`)}size(e,t,n,r){let i=r>2&&!Vi.small;if(this.w===t&&this.h===n&&this.samples===r&&this.wide===i)return;this.free(),Object.assign(this,{w:t,h:n,samples:r,wide:i});let a=Bo(e),o=(e,t,n)=>new Me(e,t,{...a.small,depthBuffer:!1,generateMipmaps:!1,minFilter:Oe,magFilter:Oe,...n});this.main=o(t,n,{depthBuffer:!0,samples:Math.min(r,a.samples[i?`wide`:`small`]),...i&&a.wide}),this.main.resolveDepthBuffer=!1,this.warp=o(Math.max(2,t>>1),Math.max(2,n>>1),a.pair??a.wide),this.canBend=!!a.pair,this.steps=[];for(let e=1;e<=5;e++)this.steps.push(o(Math.max(2,t>>e),Math.max(2,n>>e)))}free(){this.main?.dispose(),this.warp?.dispose(),this.steps?.forEach(e=>e.dispose())}run(e,t,n){this.quad.material=t,e.setRenderTarget(n),e.render(this.scene,this.cam)}develop(e,t,n=null,r=null,i=null,a=this.main.texture){let o=e.autoClear;e.autoClear=!1,e.toneMapping=0,this.canBend||(r=null),this.film.uniforms.bend.value=r?.012:0,r&&(this.film.uniforms.w.value=this.warp.texture,e.setRenderTarget(this.warp),e.setClearColor(0,0),e.clear(!0,!1,!1),e.render(r,i));let s=a,c=this.w,l=this.h;for(let[t,n]of this.steps.entries())this.down.uniforms.t.value=s,this.down.uniforms.p.value.set(1/c,1/l),this.down.uniforms.first.value=+!t,this.run(e,this.down,n),s=n.texture,c=n.width,l=n.height;for(let t=this.steps.length-1;t>1;t--){let n=this.steps[t];this.up.uniforms.t.value=n.texture,this.up.uniforms.p.value.set(.7/n.width,.7/n.height),this.up.uniforms.k.value=.8,this.run(e,this.up,this.steps[t-1])}let u=this.film.uniforms;u.t.value=a,u.b.value=this.steps[1].texture,u.s.value=this.steps[0].texture,u.time.value=t,this.run(e,this.film,n),e.autoClear=o}},Ho=9,Uo=class{constructor(e=8){this.max=e;let t=this.g=new D,n=[],r=[];for(let e=0;e<=Ho;e++)for(let t=0;t<=Ho;t++)n.push(t/Ho*2-1,e/Ho*2-1);for(let e=0;e<Ho;e++)for(let t=0;t<Ho;t++){let n=e*10+t,i=n+Ho+1;r.push(n,i,n+1,n+1,i,i+1)}t.setAttribute(`aAt`,new S(n,2)),t.setIndex(r),this.feet={value:Array.from({length:e*6},()=>new A(0,0,0))},this.a=new C(new Float32Array(e*4),4),this.b=new C(new Float32Array(e*4),4),t.setAttribute(`aBody`,this.a.setUsage(h)),t.setAttribute(`aSize`,this.b.setUsage(h)),t.instanceCount=0,this.mesh=new j(t,B({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,blending:5,blendSrc:200,blendDst:202,uniforms:{uFeet:this.feet},vs:`in vec2 aAt;in vec4 aBody,aSize;out vec2 vL;out vec2 vW;flat out int vI;flat out vec4 vS;
void main(){
  vec2 l=aAt*(aSize.xy*1.9+26.);
  vL=l;vI=gl_InstanceID;vS=aSize;
  vec2 p=aBody.xy+vec2(l.x*aBody.z-l.y*aBody.w,l.x*aBody.w+l.y*aBody.z);
  vW=p;
  vec4 f=deckAt(p);
  gl_Position=projectionMatrix*viewMatrix*vec4(p.x,max(f.x,f.y<.03?-.4:-9999.)+.7+ridgeUp(p,f.x,2.6),p.y,1.);
}`,fs:`in vec2 vL;in vec2 vW;flat in int vI;flat in vec4 vS;uniform vec3 uFeet[${e*6}];
void main(){
  if(overHole(vW))discard;
  vec2 q=vL/vS.xy;
  float k=vS.z*exp(-dot(q,q)*1.35);
  float t=1.;
  for(int i=0;i<6;i++){vec3 f=uFeet[vI*6+i];if(f.z<=0.)continue;vec2 d=vW-f.xy;t*=1.-f.z*exp(-dot(d,d)/(vS.w*vS.w));}
  o=vec4(vec3((1.-k)*t),1.);
}`})),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.renderOrder=.6,this.n=0}begin(){this.n=0}add(e,t,n,r,i,a,o=5,s){if(this.n>=this.max)return;let c=this.n++;this.a.setXYZW(c,e,t,Math.cos(n),Math.sin(n)),this.b.setXYZW(c,r,i,a,o);for(let e=0;e<6;e++){let t=s?.[e],n=this.feet.value[c*6+e];t?n.set(t.x,t.z,t.k):n.z=0}}finish(){this.g.instanceCount=this.n,this.mesh.visible=this.n>0,this.a.needsUpdate=this.b.needsUpdate=!0}},Wo=`
uniform vec4 uBeat;uniform vec4 uHinge;uniform float uMoments;
vec3 beaten(vec3 p,float back,inout vec3 n,out float light){
  float k=(float(gl_InstanceID)+.5)/uMoments,side=sign(p.z);
  float t=uBeat.x+(k-.5)*uBeat.z+back*uBeat.w,a=sin(t)*uBeat.y;
  // the outer wing lags behind and twists: it bends as a real membrane does
  vec3 h=vec3(uHinge.x,uHinge.y,uHinge.z*side),q=p-h;
  float out1=clamp(length(q.xz)/60.,0.,1.3);
  float bend=a-cos(t)*uBeat.y*.35*out1,c=cos(bend),s=sin(bend)*side;
  q=vec3(q.x,q.y*c+abs(q.z)*sin(bend),q.z*c-q.y*s);
  float tw=cos(t)*.5*min(1.,uBeat.y*1.6)*step(.05,uBeat.y);
  q.y+=q.x*sin(tw)*.55;
  n=vec3(n.x-n.y*sin(tw)*.5,n.y*c+n.z*s,n.z*c-n.y*s);
  light=1./uMoments*(uMoments>1.5?.62+.76*abs(sin(t)):1.);
  return h+q;
}`,Go=`
in vec4 aPos;in vec4 aNor;in vec2 aUv;
uniform vec4 uBone[120];uniform vec4 uBox;uniform vec4 uUvBox;uniform vec4 uLag;uniform float uWear[40];
out vec3 vP;out vec3 vN;out vec3 vL;out vec2 vU;out float vAo;out float vW;flat out int vS;
void main(){
  int e=int(aPos.w),b=e&63,j=b*3;
  vS=(e>>6)&7;vAo=float(e>>9)/63.;vW=uWear[b];
  vL=aPos.xyz*uBox.w+uBox.xyz;
  vec3 p=vL;
  float f=max(aNor.w,0.),q=f*f;
  if(f>0.){
    float w=dot(vL,vec3(.13,.07,.05));
    p+=uLag.xyz*q+normalize(aNor.xyz)*(sin(w*1.7-uTime*5.2)+.5*sin(w*3.1+uTime*7.7))*q*uLag.w;
  }
  vU=uUvBox.xy+aUv*uUvBox.z;
  vP=vec3(dot(uBone[j],vec4(p,1.)),dot(uBone[j+1],vec4(p,1.)),dot(uBone[j+2],vec4(p,1.)));
  vN=vec3(dot(uBone[j].xyz,aNor.xyz),dot(uBone[j+1].xyz,aNor.xyz),dot(uBone[j+2].xyz,aNor.xyz));
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}`,Ko=`
in vec4 aPos;in vec4 aNor;in vec2 aUv;
uniform vec4 uBone[120];uniform vec4 uBox;uniform vec4 uUvBox;
out vec3 vP;out vec3 vN;out vec3 vL;out vec2 vU;out float vAo;out float vW;flat out int vS;out float vK;
${Wo}
void main(){
  int e=int(aPos.w),j=(e&63)*3;
  vS=(e>>6)&7;vAo=1.;vW=0.;
  vL=aPos.xyz*uBox.w+uBox.xyz;
  vec3 n=normalize(aNor.xyz),p=beaten(vL,step(.5,aNor.w),n,vK);
  vU=uUvBox.xy+aUv*uUvBox.z;
  vP=vec3(dot(uBone[j],vec4(p,1.)),dot(uBone[j+1],vec4(p,1.)),dot(uBone[j+2],vec4(p,1.)));
  vN=vec3(dot(uBone[j].xyz,n),dot(uBone[j+1].xyz,n),dot(uBone[j+2].xyz,n));
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}`,qo=`
in vec3 vP;in vec3 vN;in vec3 vL;in vec2 vU;in float vAo;in float vW;flat in int vS;
uniform sampler2DArray uMatA,uMatB;uniform sampler2D uPrint;uniform vec4 uPrintBox;
uniform vec4 uK0[8],uK1[8],uK2[8],uK3[8];uniform float uHit;
#ifdef WING
in float vK;
#endif
void main(){
  vec4 k0=uK0[vS],k1=uK1[vS],k2=uK2[vS],k3=uK3[vS];
  vec3 v=normalize(cameraPosition-vP),g=normalize(vN);
  if(!gl_FrontFacing)g=-g;
  vec3 at=vec3(vU*k0.w,float(vS));
  vec4 A=texture(uMatA,at),B=texture(uMatB,at);
  vec3 n=bump(g,vP,vU,(B.xy*2.-1.)*k3.y,1.),scan=mix(vec3(1.),A.rgb*A.rgb/.39,k3.z),a=k0.rgb*scan;
  vec4 print=vec4(0.);
  if(k3.w>0.){vec2 q=(vU-uPrintBox.xy)*uPrintBox.zw;print=texture(uPrint,q);print.a*=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.);a=mix(a,print.rgb*scan,print.a);}
  float r=clamp(B.z*k1.y,.05,1.),metal=k1.x*B.w*(1.-print.a*step(k3.w,1.)),hold=mix(1.,A.a,.8),ao=vAo*vAo*(3.-2.*vAo)*hold;
  a*=mix(1.,hold,.5);
  float s=sunlight(vP,g)*canopy(vP),nv=max(dot(n,v),.04);
  vec3 h=normalize(uSun+v),sky=irradiance(n)*uEnvK.z;
  vec3 c=lit(a*(1.-metal)*(1.-k3.x*.8),n,v,r,.04,ao,s,a*k2.w);
  if(metal>0.){
    vec2 ab=envAB(r,nv);float nh=max(dot(n,h),0.),lh=max(dot(uSun,h),.1),a2=r*r*r*r,d=nh*nh*(a2-1.)+1.0001;
    vec3 f=a+(1.-a)*f5(nv);
    c+=metal*(envLight(reflect(-v,n),r)*(a*ab.x+ab.y)*ao+f*uSunCol*s*max(dot(n,uSun),0.)*min(a2/(d*d*lh*lh*(r*r*4.+2.)),9.));
  }
  if(k3.x>0.){
    // cut stone: one looks into it, the light of the far side comes through its colour
    vec3 q=refract(-v,n,.65);float in1=pow(clamp(dot(-n,uSun)*.5+.55,0.,1.),3.);
    vec3 deep=envLight(normalize(q+vec3(0.,.25,0.)),.12)*1.5+uSunCol*s*(in1*.9+.12)+sky*.35;
    c+=k3.x*a*deep*mix(1.,ao,.6)+k3.x*envLight(reflect(-v,n),.05)*(.05+.95*f5(nv))*ao;
    c+=k3.x*uSunCol*s*min(pow(max(dot(n,h),0.),420.)*14.,9.);
  }
  if(k1.z>0.){
    vec3 w=normalize(mix(g,n,.35));float nw=max(dot(w,v),.05),fr=k1.z*(.045+.955*f5(nw)),nh=max(dot(w,h),0.),d=nh*nh*(.0013-1.)+1.0001;
    c+=envLight(reflect(-v,w),.16)*fr*ao+uSunCol*s*max(dot(w,uSun),0.)*min(k1.z*.045*.0013/(d*d*.32),9.);
  }
  if(k1.w>0.){float e=1.-nv;c+=k1.w*mix(a,vec3(dot(a,vec3(.33))),.3)*(e*e*e*1.6+e*.25)*(sky*ao+uSunCol*s*(.35+.65*max(dot(g,uSun),0.)));}
  c+=k2.rgb*(.8+.2*sin(uTime*2.2+vL.x*.17+vL.z*.11))*(.35+.65*A.r*A.r/.39)+spark(vP,n,a+.04)+uHit*(a*1.6+vec3(.5,.28,.12))*(.35+.65*pow(clamp(1.-dot(g,v),0.,1.),2.));
  // worn thin where the blows fell
  if(vW>.08)c*=1.-.45*vW*smoothstep(.35,.7,texture(uMask,vL.xz*.021+vL.y*.013).r);
  float rain=wetAt(vP.xz);if(rain>.01){float nq=max(dot(g,v),.05);c=mix(c,c*.72,rain*k1.w)+envLight(reflect(-v,g),.05)*rain*.6*(.02+.98*f5(nq));}
  if(vP.y<0.&&fieldAt(vP.xz).y<.04)c=sunk(c,vP.y,v);
  o=finish(c,vP,1.);
#ifdef WING
  o*=min(1.,vK*1.25);
#endif
}`,Jo=`in float vK;float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){if(min(1.,vK*1.25)<ign(gl_FragCoord.xy))discard;}`,Yo=e=>e.map(e=>new k(...e)),Xo=(e=0,t=0,n=0)=>new A(e,t,n),Zo=new O,Qo=Xo(),$o=Xo(),es=Xo(),ts,ns=class{constructor(e){this.r=e,this.kept=new Map}costume(e,t,n,r){let i=[e,t,n,r].join(`/`),a=this.kept.get(i);if(!a){let o=(async()=>{let a=await ea(`wear/${e}-${t}.${n}.rm`),o=a.slots.map(e=>`wear/mat/`+e.tex),s=r?0:256,[c,l,u]=await Promise.all([ca(this.r,o.map(e=>e+`.a.webp`),{size:s,aniso:r?8:4}),ca(this.r,o.map(e=>e+`.n.webp`),{size:s,aniso:r?8:4}),a.print?ia(`wear/${e}-${t}.webp`,!0,8):null]);return{head:a,a:c,b:l,print:u,name:i,parts:a.meshes.map(e=>({m:e,g:ta(e,e.mat===`wing`)}))}})();a={wait:o,used:0},this.kept.set(i,a),o.catch(()=>this.kept.delete(i))}return a.used=performance.now(),a.wait}async dress(e,t,{fine:n=!1}={}){if(e.wants=t||null,!t)return e.put(null);if(e.worn?.key===t&&(e.worn.fine||!n))return;let r=await Promise.all((n?[0,1]:[1]).map(r=>this.costume(e.id,t,r,n))).catch(()=>null);e.wants!==t||e.gone||(e.put(r&&{key:t,fine:n,list:r}),this.tidy())}tidy(){let e=[...this.kept].filter(([,e])=>performance.now()-e.used>6e4).sort((e,t)=>e[1].used-t[1].used);for(let[t,n]of e.slice(0,Math.max(0,this.kept.size-12)))n.wait.then(e=>{if(!e.users){this.kept.delete(t);for(let t of[e.a,e.b])Xi(this.r,t);for(let{g:t}of e.parts)t.dispose()}})}};function rs(e,{list:t}){let{head:n}=t[0],r=[];for(let e of t)e.users=(e.users||0)+1;for(let t of n.joints){let n=new _,i=e.by[t.parent];n.name=t.name,n.at=Xo(...t.at),n.position.copy(n.at).sub(i.at),n.kind=t,n.index=e.joint.length,i.add(n),e.joint.push(n),r.push(n)}let i={value:new k(0,0,0,.5)};return{dress:t.map(({parts:t,a:n,b:r,print:a,head:o})=>{let s=o.slots,c=o.print||[0,0,1,1];!a&&!ts&&((ts=new v(new Uint8Array(4),1,1)).needsUpdate=!0);let l={...e.uniforms,uLag:i,uMatA:{value:n},uMatB:{value:r},uPrint:{value:a||ts},uPrintBox:{value:new k(c[0],c[1],1/c[2],1/c[3])},uK0:{value:Yo(is(s.map(e=>[...e.tint,1/e.tile])))},uK1:{value:Yo(is(s.map(e=>[e.metal,e.rough,e.coat,e.sheen])))},uK2:{value:Yo(is(s.map(e=>[...e.glow,e.thin])))},uK3:{value:Yo(is(s.map(e=>[e.gem,e.bump,e.mix,e.print||0])))}},u=[],d=[];for(let{m:n,g:r}of t){let t=n.mat===`wing`,i={...l,uBox:{value:new k(...n.off,n.scale)},uUvBox:{value:new k(...n.uvBox||[0,0,1],0)}};if(t){let t=e.by.wing_pair_R.at;i.uHinge={value:new k(t.x,t.y,t.z,0)}}let a=(e,n)=>{let i=new j(r,e);i.frustumCulled=!1,i.matrixAutoUpdate=!1,i.renderOrder=t?7:1,i.kind=t?`wing`:`wear`,n.push(i)};a(B({vs:t?Ko:Go,fs:qo,uniforms:i,...t&&{defines:{WING:1},side:2,transparent:!0,blending:5,blendSrc:201,blendDst:205}}),u),a(Ii({vs:t?Ko:Go,...t&&{fs:Jo},uniforms:i}),d)}return{view:u,plate:d}}),joints:r,lag:i,hide:n.hide||[]}}var is=e=>[...e,...Array.from({length:8-e.length},()=>[0,0,0,0])];function as(e,t,n,r){let{lag:i,joints:a}=t,o=n.time||0;e.root.getWorldQuaternion(Zo).invert();let s=e.kind.size*e.root.scale.x;Qo.copy(e.root.position),t.last??=Qo.clone(),$o.copy(Qo).sub(t.last).divideScalar(Math.max(r,1/240)*s),t.last.copy(Qo),($o.lengthSq()>4e6||!r)&&$o.set(0,0,0);let c=$o.length();$o.applyQuaternion(Zo),t.v??=Xo(),t.v.lerp($o,1-Math.exp(-r*7));let l=i.value,u=es.copy(t.v).multiplyScalar(-.055);u.clampLength(0,26),l.set(u.x,u.y*.5+Math.min(9,c*.012),u.z,.45+Math.min(2.2,c*.006)+(n.air?1.4:0));for(let e of a){let i=e.kind;if(i.kind===`spin`)e.turn=(e.turn||0)+r*(i.speed+(i.haste||0)*Math.max(n.strike||0,n.moving||0)),e.quaternion.setFromAxisAngle(es.set(...i.axis).normalize(),e.turn);else if(i.kind===`lift`)e.rotation.z+=((n.fly||0)*i.angle-e.rotation.z)*(1-Math.exp(-r*18));else{e.x??=0,e.z??=0,e.vx??=0,e.vz??=0;let n=i.stiff??60,a=i.damp??3.4,s=i.pull??.0032,c=-t.v.x*s*n-n*e.z-a*e.vz+Math.sin(o*2.1+e.index)*(i.air??.6),l=t.v.z*s*n-n*e.x-a*e.vx+Math.cos(o*1.7+e.index*2)*(i.air??.6);e.vz+=c*r,e.vx+=l*r,e.z=Math.max(-1.1,Math.min(1.1,e.z+e.vz*r)),e.x=Math.max(-1.1,Math.min(1.1,e.x+e.vx*r)),e.rotation.set(e.x,0,e.z)}}}var V=(e=0,t=0,n=0)=>new A(e,t,n),os=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},ss=[`mantis`,`hercules`,`actaeon`,`hornet`,`dragonfly`,`waterbug`,`callipogon`,`dorcus`,`ant`,`bombardier`],cs=[31,31,31,28,27,31,30,31,28,29],ls=[{size:.037,coat:.16,wax:.42,rough:1,thin:.34,gain:1.12,up:0,sky:.8},{size:.037,coat:.3,wax:.3,rough:1,thin:0,gain:1.02,up:0,sky:.5},{size:.0305,coat:.3,wax:.36,rough:1.12,thin:0,gain:1.15,up:0,sky:.36},{size:.029,coat:.3,wax:.3,rough:1,thin:.12,gain:1.08,up:0,fly:3,land:-17,home:[[31,25],[-16,38],[-44,24]]},{size:.032,coat:.24,wax:.3,rough:1,thin:.1,gain:1.12,up:0,fly:15,land:-5,home:[[57,15],[44,27],[18,25]]},{size:.029,coat:.12,wax:.46,rough:1.18,thin:.05,gain:1,up:1,sky:.45,alive:[.52,.38,.25]},{size:.03,coat:.3,wax:.3,rough:1,thin:0,gain:1.15,up:0},{size:.032,coat:.46,wax:.24,rough:1,thin:0,gain:1.15,up:0,sky:.34},{size:.029,coat:.34,wax:.26,rough:1,thin:.2,gain:1.1,up:0},{size:.028,coat:.1,wax:.3,rough:1.15,thin:0,gain:1.1,up:1,sky:.22,alive:[1,.74,.4]}],us={0:[`mantis`,.96],1:[`beetle`,1.5],2:[`beetle`,1.5],5:[`beetle`,1.02],6:[`beetle`,1.32],7:[`beetle`,1.5],9:[`beetle`,1.6]},ds=[`fore`,`mid`,`hind`],fs=e=>[`R`,`L`].map(t=>e.replace(`*`,t)),ps=[fs(`fore_*_coxa`),[`thoracic_horn`],[`head_horn`],[`sting`],fs(`fore_*_coxa`),fs(`fore_*_coxa`),fs(`mandible_*`),fs(`mandible_*`),fs(`mandible_*`),[`pygidium`]],ms=[fs(`tegmen_*`),fs(`elytron_*`),fs(`elytron_*`),fs(`wing_pair_*`),fs(`wing_pair_*`),fs(`hemelytron_*`),fs(`elytron_*`),fs(`elytron_*`),[`gaster`],fs(`elytron_*`)],hs=e=>(e===2?[`mid`,`fore`,`hind`]:[`mid`,`hind`,...[0,4,5].includes(e)?[]:[`fore`]]).flatMap(e=>fs(e+`_*_coxa`)),gs=e=>[ps[e],ms[e],hs(e)];function _s(e){e.split=!0;let t=e.pos.length/4,n=Int32Array.from({length:t},(e,t)=>t),r=e=>{for(;n[e]!==e;)e=n[e]=n[n[e]];return e},i=new Map;for(let a=0;a<t;a++){let t=e.pos[a*4]+`,`+e.pos[a*4+1]+`,`+e.pos[a*4+2];i.has(t)?n[r(a)]=r(i.get(t)):i.set(t,a)}for(let t=0;t<e.index.length;t+=3)n[r(e.index[t])]=r(e.index[t+1]),n[r(e.index[t+1])]=r(e.index[t+2]);let a=new Map;for(let n=0;n<t;n++){let t=r(n),i=a.get(t)||[0,0,0];i[0]+=e.pos[n*4],i[1]++,i[2]=e.pos[n*4+2],a.set(t,i)}for(let e of[1,-1])[...a].filter(([,t])=>t[1]>40&&Math.sign(t[2])===e).sort((e,t)=>t[1][0]/t[1][1]-e[1][0]/e[1][1]).forEach(([e],t)=>t&&a.get(e).push(1));for(let n=0;n<t;n++)e.nor[n*4+3]=a.get(r(n))[3]?127:0}var vs=e=>e.low??=(()=>{let t=e.nodes.map(()=>1e9);for(let{pos:n,scale:r,off:i,mat:a}of e.meshes)if(a!==`hair`)for(let e=0;e<n.length;e+=4)t[n[e+3]]=Math.min(t[n[e+3]],n[e+1]*r+i[1]);return t})();async function ys(e,t=1){let n=ss[e],r=Math.min(t,1),[i,a,o,s,c]=await Promise.all([ea(`bug/`+n+`.`+t+`.rm`),ia(`bug/`+n+`.`+r+`a.webp`,!0,4),ia(`bug/`+n+`.`+r+`n.webp`,!1,4),e===3||e===4?ia(`bug/`+n+`.w.webp`,!0,4):us[e]?ia(`bug/hind.w.webp`,!0,4):null,us[e]?ea(`bug/hind.rm`):null]);for(let e of i.meshes)e.mat===`wing`&&!e.split&&_s(e);return i.parts??=i.meshes.map(e=>({m:e,g:ta(e)})),c&&(i.hind??=bs(i,c,...us[e])),{id:e,level:t,head:i,a,b:o,w:s}}function bs(e,t,n,r){let i=e.nodes.findIndex(e=>/^(tegmen|elytron|hemelytron)_R$/.test(e.name)),a=[1e9,1e9,1e9],o=[-1e9,-1e9,-1e9];for(let{pos:t,scale:n,off:r,mat:s}of e.meshes)if(s!==`hair`){for(let e=0;e<t.length;e+=4)if(t[e+3]===i)for(let i=0;i<3;i++){let s=t[e+i]*n+r[i];a[i]=Math.min(a[i],s),o[i]=Math.max(o[i],s)}}let s=o[0]-a[0],c=t.meshes.find(e=>e.name===n);return{m:c,g:ta(c),span:s*r,root:V(o[0]-s*.1,e.nodes[i].t[1]-s*.02,o[2]*.5)}}var xs=`
in vec4 aPos;in vec4 aNor;in vec2 aUv;
uniform vec4 uBone[120];uniform vec4 uBox;uniform vec4 uCut;uniform float uWear[40];
out vec3 vP;out vec3 vN;out vec2 vU;out vec3 vL;out float vW;
#ifdef SKIN
uniform ivec2 uLimb;flat out float vLimb;
#endif
vec3 place(vec4 q,int j){return vec3(dot(uBone[j],q),dot(uBone[j+1],q),dot(uBone[j+2],q));}
void main(){
  int b=int(aPos.w),j=b*3;
  vL=aPos.xyz*uBox.w+uBox.xyz;
  vP=place(vec4(vL,1.),j);
  vN=place(vec4(aNor.xyz,0.),j);
  vU=aUv;vW=uWear[b];
#ifdef SKIN
  vLimb=float((uLimb[b>>5]>>(b&31))&1);
#endif
  // the horn that broke off is cut away where it grows out of the head
  float cut=uCut.w==0.?1.:(float(b)==abs(uCut.w)-1.?(vL.x*uCut.x+vL.y*uCut.y-uCut.z)*sign(uCut.w):1.);
  gl_Position=cut<0.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(vP,1.);
}`,Ss=`
in vec3 vP;in vec3 vN;in vec2 vU;in vec3 vL;in float vW;
uniform sampler2D uA,uB;uniform vec4 uCoat,uTone;uniform float uHit,uTick;uniform vec3 uTint,uAlive;
float hash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float vor(vec3 p,out float id){
  vec3 c=floor(p),f=p-c;float a=9.,b=9.;id=0.;
  for(int i=0;i<27;i++){vec3 g=vec3(i%3,(i/3)%3,i/9)-1.;vec3 q=g+vec3(hash(c+g),hash(c+g+7.1),hash(c+g+3.7))-f;float d=dot(q,q);if(d<a){b=a;a=d;id=hash(c+g+1.9);}else if(d<b)b=d;}
  return sqrt(b)-sqrt(a);}
#ifdef SKIN

uniform vec3 uPaint[9],uMark,uRim;uniform vec4 uSplit,uMeans,uPattern,uGlowAt,uGlow,uEye,uEyeAt,uFinish;
flat in float vLimb;
float band(float x,float w){float d=abs(fract(x+.5)-.5),q=max(fwidth(x)*.8,.004);return 1.-smoothstep(w*.5-q,w*.5+q,d);}
float mist(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
float dots(vec3 p,float r,float keep){vec3 i=floor(p),f=fract(p)-.5,o=(vec3(hash(i),hash(i+7.7),hash(i+3.3))-.5)*.4;float d=length(f-o),q=max(fwidth(d),.01);return (1.-smoothstep(r-q,r+q,d))*step(1.-keep,hash(i+11.));}
float drawn(vec3 p,float face){
  float t=uPattern.x,w=uPattern.z,id;
  if(t<.5)return 0.;
  // no hand and no gene draws with a ruler
  p+=(vec3(mist(p*2.3),mist(p*2.3+9.),mist(p*2.3+17.))-.5)*.16;
  if(t<1.5)return band(p.x,w);
  if(t<2.5)return dots(p,w*.5,.55);
  if(t<3.5)return clamp(.62*(band(p.x,w)+band(p.z,w))+.5*band(p.x*2.+.25,.08),0.,1.);
  if(t<4.5){float c=vor(p,id);return max(1.-smoothstep(w*.35,w*.9,c),(1.-smoothstep(0.,w*4.,c))*.35);}
  if(t<5.5)return band(p.x*.8+p.y*.55+p.z*.8,w);
  if(t<6.5)return max(band(p.y*1.4,w),band(p.x+floor(p.y*1.4+.5)*.5,w*.7)*.85);
  if(t<7.5)return 1.-smoothstep(w-.2,w+.2,face);
  if(t<8.5)return dots(p,.07+w*.12,.42)+dots(p*1.7+5.,.05,.25);
  if(t<9.5)return max(band(p.x+p.z*.7,w),band(p.z-p.x*.45+.3,w*.8))*.9;
  if(t<10.5)return smoothstep(.5-w*.25,.5+w*.25,mist(p)*.65+mist(p*2.3+4.)*.35);
  if(t<11.5)return band(p.x+p.y*.8,w)*step(.45,hash(vec3(floor(p.x+p.y*.8+.5),2.,3.)));
  if(t<12.5){float x=p.x+abs(fract(p.z*1.7)-.5)*.9;return band(x,w)*step(.4,hash(vec3(floor(x+.5),5.,1.)));}
  float c=vor(p,id);return max(max(1.-smoothstep(w*.35,w*.9,c),(1.-smoothstep(0.,w*4.,c))*.3),dots(p*1.3+2.,.06,.3));
}
void wear_skin(vec3 A,vec3 g,vec3 v,inout vec3 a,inout float r,inout float metal,inout vec3 glow){
  vec3 q=pow(max(A,vec3(1e-4)),vec3(.4545));
  float L=dot(q,vec3(.3,.59,.11)),l=dot(A,vec3(.3,.59,.11));
  float dark=max(vLimb*uSplit.z,1.-smoothstep(uSplit.x-.05,uSplit.x+.05,L));
  float accent=smoothstep(uSplit.y-.05,uSplit.y+.05,uSplit.w>0.?q.r-q.b*uSplit.w:uSplit.w<0.?q.r+q.g*uSplit.w:L);
  float k=clamp(l/mix(mix(uMeans.x,uMeans.y,dark),uMeans.z,accent),.12,3.);
  vec3 lo=mix(mix(uPaint[0],uPaint[3],dark),uPaint[6],accent),mid=mix(mix(uPaint[1],uPaint[4],dark),uPaint[7],accent),hi=mix(mix(uPaint[2],uPaint[5],dark),uPaint[8],accent);
  vec3 c=k<1.?mix(lo*(.3+.7*smoothstep(0.,.5,k)),mid,smoothstep(.15,1.,k)):mix(mid,hi,clamp((k-1.)*.3,0.,.7));
  float face=max(dot(g,v),0.),rim=1.-smoothstep(.1,.62,face);
  float eye=1.-smoothstep(.86,1.,distance(vec3(vL.xy,abs(vL.z)),uEyeAt.xyz)/uEyeAt.w);
  if(uMeans.w>0.)eye*=1.-smoothstep(uMeans.w-.06,uMeans.w+.06,L);
  float where=(uPattern.x>6.5&&uPattern.x<7.5?1.:uGlow.w>=2.?1.:1.-dark*(1.-accent))*(1.-eye);
  float m=clamp(drawn(vL*uPattern.y,face)*uPattern.w*where,0.,1.);
  c=mix(c,uMark*clamp(.45+.6*k,.4,1.3),m);
  // finish: metal, pearl, dull, paper
  metal=uFinish.x*(1.-.7*m*step(uFinish.w,.5));
  r=mix(mix(r,.2+.35*r,uFinish.x),.62+.38*r,uFinish.z);
  c=mix(c,c*(.5+1.1*(.5+.5*cos(6.283*(face*1.15+mist(vL*.05)*.5+vec3(0.,.33,.67)))))+uRim*rim*.25,uFinish.y*.75);
  c=mix(c,mix(c,uEye.rgb,.9),eye*uEye.a);
  float pulse=.8+.2*sin(uTime*2.6);
  glow+=uGlow.rgb*fract(uGlow.w)*pulse*(uGlowAt.x*accent*.5+uGlowAt.y*m*2.6+uGlowAt.z*eye*2.+uGlowAt.w*rim*.5*(1.-dark));
  a=c;
}

#endif
void main(){
  vec4 A=texture(uA,vU),B=texture(uB,vU);
  vec3 v=normalize(cameraPosition-vP),g=normalize(vN);
  if(!gl_FrontFacing)g=-g;
  vec2 m=(B.xy*2.-1.)*uTone.x;
  vec3 n=bump(g,vP,vU,m,1.);
  vec3 a=A.rgb*uTone.y;
  float r=clamp(B.z*uTone.z,.07,1.),metal=0.;
  vec3 glow=vec3(0.);
#ifdef SKIN
  wear_skin(A.rgb,g,v,a,r,metal,glow);
#else
  a*=uAlive;
#endif
  a*=uTint;
  float wear=vW;
  if(wear>.08){
    float id,e=vor(vL*.34+hash(floor(vL*.09))*.3,id);
    float line=smoothstep(.085*wear+.012,.0,e)*step(id,wear*1.25);
    a=mix(a,a*.12+vec3(.03,.026,.012),line);
    r=mix(r,.22,line*.7);
    glow+=vec3(1.,.2,.05)*line*smoothstep(.6,.72,wear)*uTick*.9;
    a*=1.-.2*wear*step(.6,hash(floor(vL*1.3)));
  }
  float under=.5+.5*g.y;
  float ao=mix(.34,1.,smoothstep(.05,.62,under));
  float s=sunlight(vP,g)*canopy(vP);
  float f0=.045*mix(1.,uCoat.w,smoothstep(.3,.9,g.y)*.7);
  vec3 dif=a*(1.-metal);
  vec3 c=lit(dif,n,v,r,f0,ao,s,a*uCoat.z);
  if(metal>0.){
    float nv=max(dot(n,v),.04);vec2 ab=envAB(r,nv);vec3 h=normalize(uSun+v);float nh=max(dot(n,h),0.),a2=r*r*r*r,d=nh*nh*(a2-1.)+1.0001;
    c+=a*metal*((envLight(reflect(-v,n),r)*2.4+irradiance(n)*.5)*(ab.x+ab.y)*ao+uSunCol*s*max(dot(n,uSun),0.)*min(a2/(d*d*(r*r*4.+2.)*.3),10.));
  }
  // the thin layer of wax over the cuticle: a second, smoother shine that follows the large shape
  vec3 w=normalize(mix(g,n,.45));
  float nv=max(dot(w,v),.05),fr=uCoat.x*(.045+.955*f5(nv));
  vec3 h=normalize(uSun+v);float nh=max(dot(w,h),0.),q=uCoat.y*uCoat.y;float q2=q*q,d=nh*nh*(q2-1.)+1.0001;
  c+=envLight(reflect(-v,w),uCoat.y)*fr*ao*uCoat.w+uSunCol*s*max(dot(w,uSun),0.)*min(uCoat.x*.045*q2/(d*d*(q*4.+.6)*.28),9.);
  c+=glow+spark(vP,n,a+.05)+uHit*(a*1.6+vec3(.5,.28,.12))*(.35+.65*pow(clamp(1.-dot(g,v),0.,1.),2.));
  float rain=wetAt(vP.xz);if(rain>.01){float nq=max(dot(g,v),.05);c+=envLight(reflect(-v,g),.05)*rain*.7*(.02+.98*f5(nq))+uSunCol*s*pow(max(dot(g,normalize(uSun+v)),0.),300.)*rain*1.5;}
  if(vP.y<0.&&fieldAt(vP.xz).y<.04)c=sunk(c,vP.y,v);
  o=finish(c,vP,1.);
}`,Cs=`
in vec4 aPos;in vec4 aNor;in vec2 aUv;
uniform vec4 uBone[120];uniform vec4 uBox;
out vec3 vP;out vec3 vN;out vec2 vU;out float vK;
${Wo}
#ifdef HIND
uniform vec4 uOpen;
#endif
void main(){
  int j=int(aPos.w)*3;
  vec3 n=vec3(0.,1.,0.),p=aPos.xyz*uBox.w+uBox.xyz;
#ifdef HIND
  // from its place along the back it swings out and grows to its full length
  float side=sign(p.z),f=uOpen.x,a=(1.-f)*1.45-uOpen.z*f,l=abs(p.z)*mix(.42,1.,f);
  p=vec3(uHinge.xy,uHinge.z*side)+uOpen.y*vec3(p.x*cos(a)-l*sin(a),p.y*f+l*.24*f,(l*cos(a)+p.x*sin(a))*side);
#endif
  p=beaten(p,step(.5,aNor.w),n,vK);
  n=normalize(n);
  vP=vec3(dot(uBone[j],vec4(p,1.)),dot(uBone[j+1],vec4(p,1.)),dot(uBone[j+2],vec4(p,1.)));
  vN=vec3(dot(uBone[j].xyz,n),dot(uBone[j+1].xyz,n),dot(uBone[j+2].xyz,n));
  vU=aUv;
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}`,ws=`
in vec3 vP;in vec3 vN;in vec2 vU;in float vK;
uniform sampler2D uW;uniform vec3 uTint;uniform vec4 uWingDye;uniform float uFilm,uMoments,uShimmer;
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float soft(vec2 p){vec2 i=floor(p),f=p-i;f*=f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
void main(){
  vec4 w=texture(uW,vU,uMoments>1.5?2.2:0.);
  if(w.a<.02)discard;
  w.rgb=mix(w.rgb,uWingDye.rgb*(.35+.65*dot(w.rgb,vec3(.33))),uWingDye.w);
  vec3 v=normalize(cameraPosition-vP),n=normalize(vN);
  if(dot(n,v)<0.)n=-n;
  float s=sunlight(vP,n)*canopy(vP);
  // no flat pane: pleated between the long veins, and every cell leans a little on its own
  vec2 q=vU*vec2(58.,64.);
  vec3 k=uMoments>1.5?n:bump(n,vP,vU,vec2(soft(q)-.5,soft(q*vec2(.12,.55)+7.)-.5+(soft(q+31.)-.5)*.6)*.54,1.);
  float nv=max(dot(k,v),.03);
  // thin film: soft interference colours on the clear cells
  float film=1.-smoothstep(.25,.6,w.a);
  vec3 tint=.5+.5*cos(6.283*(uFilm*nv*2.4+vU.x*3.+vec3(0.,.33,.67)));
  // veins are solid, the cells between them hardly hold any light back
  float solid=smoothstep(.5,.85,w.a);
  vec3 c=w.rgb*uTint*(uSunCol*s*(.45*abs(dot(n,uSun))+.22)+irradiance(n)*uEnvK.z)*mix(.5,1.,solid);
  float fr=.04+.96*f5(nv);
  vec3 h=normalize(uSun+v);float nh=max(dot(k,h),0.);
  // beating it is a blur, and the blur shines all over
  vec4 b=uMoments>1.5?vec4(1.6,1.,0.,1.):vec4(1.3,0.,1.,mix(1.,.3,solid));
  float glint=b.y*(pow(nh,240.)*2.2+pow(nh,36.)*.1)+b.z*(pow(nh,420.)*.85+pow(nh,60.)*.03);
  vec3 shine=(envLight(reflect(-v,k),.14)*fr*b.x+uSunCol*s*glint)*mix(vec3(1.),tint*1.6,film*uShimmer)*b.w;
  float a=clamp(w.a*mix(.62,1.05,solid)*vK,0.,1.);
#ifdef HIND
  // brown skin, less glassy than the wing of a dragonfly
  a=min(1.,a*1.7);shine*=1.1;c*=.85;
#else
  // one sees that it flies
  if(uMoments>1.5){a=min(1.,a*2.1);shine*=1.5;}
#endif
  o=finish(c*a+shine*vK,vP,a);
}`,Ts=`
in vec3 vP;in vec3 vN;in vec2 vU;in vec3 vL;in float vW;
uniform vec3 uHair;
void main(){
  vec3 v=normalize(cameraPosition-vP),t=normalize(vN);
  float s=sunlight(vP,vec3(0.,1.,0.))*canopy(vP);
  float d=sqrt(max(0.,1.-dot(t,uSun)*dot(t,uSun))),h=dot(t,normalize(uSun+v));
  vec3 c=uHair*(uSunCol*s*d*.55+irradiance(normalize(v+vec3(0.,1.,0.)))*uEnvK.z)+uSunCol*s*pow(max(0.,1.-h*h),24.)*.16;
  o=finish(c,vP,1.);
}`,Es={1:[.62,.36,.1],2:[.5,.3,.14]},Ds=`in vec3 vP;void main(){}`,Os=`
in vec2 vU;in float vK;uniform sampler2D uW;
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){float a=texture(uW,vU).a;if(a*(vK>.9?1.:vK*2.4)<ign(gl_FragCoord.xy))discard;}`;new Ae;var ks=new Ae,As=V(),js=V(),Ms=V(),Ns=V(),Ps=V(),Fs=V(),Is=new O,Ls=new O,Rs=new O,zs=new O,Bs=new Ae,Vs=V(1,0,0),Hs=V(0,1,0),Us=V(0,0,1);function Ws(e,t,n){return Ns.crossVectors(e,t),Bs.makeBasis(e,t,Ns),n.setFromRotationMatrix(Bs)}var Gs=[{split:[.17,.07,.35,-1],means:[.09,.03,.08],eye:[24.5,37,6.6,3.4]},{split:[.42,.9,1,0],means:[.5,.012,.5],eye:[4.2,11.2,4.6,1.4]},{split:[.02,.15,1,1.3],means:[.014,.012,.05],eye:[36,20,7.2,2.3]},{split:[.34,.86,.4,0],means:[.36,.04,.6,.42],eye:[45,48,11,8.5]},{split:[.3,.42,1,1.5],means:[.3,.03,.4],eye:[47,31,5.4,5.2]},{split:[.12,.66,.5,0],means:[.12,.05,.4],eye:[48,13,6.4,3]},{split:[.16,.62,.8,0],means:[.07,.012,.5],eye:[23.5,14,7.4,2.6]},{split:[.02,.2,1,1.4],means:[.014,.012,.08],eye:[11,22,14.6,3]},{split:[.2,.62,.9,0],means:[.12,.09,.35,.3],eye:[40,38.5,4.6,2.6]},{split:[.3,.62,.6,0],means:[.3,.012,.5,.35],eye:[36,15,6.2,3.6]}],Ks=e=>new ve(e).toArray(),qs={gloss:[0,0,0],metal:[.75,0,0],pearl:[.1,1,0],matte:[0,0,.7],paper:[0,0,1]};function Js(e,t){let{split:n,means:r,eye:i}=Gs[e.id],a=[0,0];e.joint.forEach((e,t)=>{/coxa|femur|tibia|tarsus|antenna/.test(e.name)&&(a[t>>5]|=1<<(t&31))});let[o,s,c,l]=t.pattern,u=e=>({value:new k(...e)});return{uPaint:{value:[...t.coat,...t.joint,...t.trim].map(e=>new A(...Ks(e)).multiplyScalar(t.deep))},uMark:{value:new A(...Ks(t.mark))},uRim:{value:new A(...Ks(t.rimColor))},uSplit:u(n),uMeans:u([r[0],r[1],r[2],r[3]??0]),uPattern:u([ut[o]??0,e.kind.size*cs[e.id]/s,c,l]),uGlowAt:u(t.glowAt),uGlow:u([...Ks(t.glow),Math.min(.999,t.power)+(t.where>1?2:0)]),uEye:u([...Ks(t.eye?.[0]??0xffffff),t.eye?.[1]??0]),uEyeAt:u(i),uFinish:u([...qs[t.finish]||qs.gloss,0]),uLimb:{value:a}}}function Ys(e,t,n=65535){let r=new Map,i=[],a=t=>{for(let{m:r}of e)if(r.mat!==`hair`)for(let e=0;e<r.v;e++)t(r.mat===`wing`,r.pos[e*4+3]&n,r.pos[e*4]*r.scale+r.off[0],r.pos[e*4+1]*r.scale+r.off[1],r.pos[e*4+2]*r.scale+r.off[2])};a((e,n,i,a,o)=>{let s=e?`w`+Math.sign(o)+n:n,c=r.get(s);if(!c){let l=e&&t.by.wing_pair_R.at;r.set(s,c=l?{j:n,wing:e,r:0,lo:[l.x,l.y,l.z*Math.sign(o)],hi:[l.x,l.y,l.z*Math.sign(o)]}:{j:n,r:0,lo:[i,a,o],hi:[i,a,o]})}e||[i,a,o].forEach((e,t)=>(c.lo[t]=Math.min(c.lo[t],e),c.hi[t]=Math.max(c.hi[t],e)))}),a((e,t,n,i,a)=>{let o=r.get(e?`w`+Math.sign(a)+t:t);o.r=Math.max(o.r,Math.hypot(...[n,i,a].map((e,t)=>e-(o.lo[t]+o.hi[t])/2))*(e?1.2:1))});for(let{j:e,r:t,lo:n,hi:a}of r.values())i.push([e,...n.map((e,t)=>(e+a[t])/2),t]);return i}var Xs=class{constructor(e,t=e){let{id:n,head:r}=e;this.real=!0,this.id=n,this.kind=ls[n],this.kit=e,this.kits=[e,t],this.root=new _,this.body=new _,this.model=new _,this.model.scale.setScalar(this.kind.size),this.root.scale.setScalar(cs[n]),this.root.add(this.body),this.body.add(this.model),this.joint=r.nodes.map(e=>{let t=new _;return t.name=e.name,t.at=V(...e.t),t}),this.by={},r.nodes.forEach((e,t)=>{let n=this.joint[t],r=this.joint[e.p];n.position.copy(n.at),r&&n.position.sub(r.at),(r||this.model).add(n),this.by[e.name]=n,n.index=t}),this.flash={value:0},this.tick={value:0},this.celFrame={value:0},this.bone=new Float32Array(480),this.wear=new Float32Array(40),this.uniforms={uBone:{value:this.bone},uWear:{value:this.wear},uHit:this.flash,uTick:this.tick,uCut:{value:new k(0,0,0,0)},uTint:{value:new A(1,1,1)},uWingDye:{value:new k},uBeat:{value:new k},uMoments:{value:1},uFilm:{value:n===4?1.1:.7},uShimmer:{value:n===4?.28:.2}},this.view=new _,this.plate=new _,this.round=Ys(e.head.parts,this);let i=e.head.hind;i&&(this.uniforms.uOpen={value:new k(0,i.span,.12,0)},this.spread=[1,-1].map(e=>[0,i.root.x,i.root.y,i.root.z*e,i.span*1.1])),this.cloth=[],this.skins=this.kits.map(e=>this.dress(e)),this.level=-1,this.detail(1),this.register(),this.feet=this.makeLegs(r.legs),this.labelRise=0,this.reset()}shades(e){let t=this.worn?.lag.value;this.hold(e,this.round,0),this.uniforms.uOpen?.value.x>0&&this.hold(e,this.spread,0),t&&this.hold(e,this.cloth,Math.hypot(t.x,t.y,t.z)+1.5*t.w)}hold(e,t,n){let r=this.bone;for(let[i,a,o,s,c]of t){let t=i*12,l=Math.max(Math.hypot(r[t],r[t+4],r[t+8]),Math.hypot(r[t+1],r[t+5],r[t+9]),Math.hypot(r[t+2],r[t+6],r[t+10]));l>.001&&e.touch(r[t]*a+r[t+1]*o+r[t+2]*s+r[t+3],r[t+4]*a+r[t+5]*o+r[t+6]*s+r[t+7],r[t+8]*a+r[t+9]*o+r[t+10]*s+r[t+11],(c+n)*l)}}dress(e){let t=[],n=[],r=e.head.hind;for(let{m:i,g:a}of r?[...e.head.parts,r]:e.head.parts){let o={value:new k(...i.off,i.scale)},s={...this.uniforms,uBox:o},c=i.mat===`wing`,l=i.mat===`hair`,u=this.kind,d;if(c){let t=r?r.root:this.by.wing_pair_R.at;s.uW={value:e.w},s.uHinge={value:new k(t.x,t.y,t.z,0)},d=B({vs:Cs,fs:ws,defines:r?{HIND:1}:{},uniforms:s,side:2,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205})}else l?(s.uHair={value:new A(...Es[this.id]||[.4,.26,.12])},d=B({vs:xs,fs:Ts,uniforms:s,side:2})):(s.uA={value:e.a},s.uB={value:e.b},s.uCoat={value:new k(u.coat,u.wax,u.thin,u.sky??.7)},s.uTone={value:new k(1,u.gain,u.rough,0)},s.uAlive={value:new A(...u.alive||[1,1,1])},d=B({vs:xs,fs:Ss,uniforms:s}));let f=a;c&&(f=new D,f.index=a.index,Object.assign(f.attributes,a.attributes),f.instanceCount=1,f.boundingSphere=a.boundingSphere);let p=new j(f,d);if(p.frustumCulled=!1,p.matrixAutoUpdate=!1,p.renderOrder=c?7:1,p.kind=i.mat,t.push(p),l)continue;let m=new j(f,Ii(c?{vs:Cs,fs:Os,defines:d.defines,uniforms:s}:{vs:xs,fs:Ds,uniforms:s}));m.frustumCulled=!1,m.matrixAutoUpdate=!1,m.kind=i.mat,n.push(m)}return{view:t,plate:n}}detail(e){if(e===this.level)return;this.level=e;let t=this.skins[e];this.view.clear(),this.plate.clear(),this.view.add(...t.view),this.plate.add(...t.plate),this.wearing()}put(e){if(this.worn){for(let e of this.worn.dress)for(let t of[...e.view,...e.plate])t.removeFromParent(),t.material.dispose();for(let e of this.worn.joints)e.removeFromParent();for(let e of this.worn.list)e.users--;this.joint.length=this.wears.length}this.worn=e&&{...e,...rs(this,e)},this.cloth=e?e.list.flatMap(e=>Ys(e.parts,this,63)):[];for(let e of this.skins)for(let t of[...e.view,...e.plate])t.visible=!this.worn?.hide.includes(t.kind);this.wide=null,this.moments=0,this.wearing()}wearing(){let e=this.worn;if(!e)return;for(let t of e.dress)for(let e of[...t.view,...t.plate])e.removeFromParent();let t=e.dress[Math.min(this.level,e.dress.length-1)];this.view.add(...t.view),this.plate.add(...t.plate)}register(){this.nodes=new Map,gs(this.id).forEach((e,t)=>e.forEach((e,n)=>{let r=this.by[e],i=(e,r)=>r&&this.nodes.set(`${t}/${n}/${e}`,{object:r,stress:{value:0}});if(i(`base`,r),e.endsWith(`_coxa`))for(let t of[`femur`,`tibia`,`tarsus`])i(t,this.by[e.replace(`coxa`,t)])})),this.wears=this.joint.map(e=>{for(let t=e;t&&t!==this.model;t=t.parent)for(let[n,r]of this.nodes)if(r.object===t&&(n.endsWith(`base`)||t===e))return r.stress;return null})}makeLegs(e){let t=[],n=vs(this.kit.head);return ds.forEach((r,i)=>{let a=e[r];if(a)for(let[e,o]of[`R`,`L`].entries()){let s=e?-1:1,c=e=>V(a[e][0],a[e][1],a[e][2]*s),l=this.by[`${r}_${o}_coxa`],u=this.by[`${r}_${o}_femur`],d=this.by[`${r}_${o}_tibia`],f=this.by[`${r}_${o}_tarsus`];if(!l||!u)continue;let p=c(`hip`),m=c(`knee`),h=c(`ankle`),g=c(`tip`),_=m.clone().sub(p),v=h.clone().sub(m),y=V().crossVectors(_,v).normalize(),b=this.kind.home?.[i];t.push({i,s,row:r,coxa:l,femur:u,tibia:d,tarsus:f,parent:l.parent,hip:p,knee:m,ankle:h,tip:g,a:_.length(),b:v.length(),n:y,fq:Ws(_.clone().normalize(),y,new O).invert(),tq:Ws(v.clone().normalize(),y,new O).invert(),pole:m.clone().sub(p),foot:V(h.x-g.x,h.y-Math.min(g.y,f?n[f.index]:g.y),h.z-g.z),home:b?V(b[0],0,b[1]*s):V(g.x,0,g.z),claw:(this.id===0||this.id===5)&&i===0,phase:(i+e)%2?.5:0,now:V(),from:V(),to:V(),t:1,lift:0})}}),t}reset(){this.flash.value=0,this.tick.value=0;for(let{object:e,stress:t}of this.nodes.values())e.visible=!0,t.value=0;this.uniforms.uCut.value.set(0,0,0,0),this.body.rotation.set(0,0,0),this.body.position.set(0,0,0),this.planted=!1,this.stride=0,this.lastTurn=null,this.pose({time:0})}keep(e,t,n){let r=this.nodes.get(e+`/`+t+`/base`);if(r){if(this.id===2&&e===0){let e=r.object.index+1;this.uniforms.uCut.value.set(.86,.5,42.5,n?0:-e),r.lost=!n}else r.object.visible=n}}lose(e,t){this.keep(e,t,!1)}dressAs(e,t){if(this.skinKey===e)return;this.skinKey=e;let n=at(this.id,e,t),r=n?.wing;n?.bare&&(n=null);let i=this.skins.flatMap(e=>e.view).filter(e=>e.kind!==`wing`&&e.kind!==`hair`);this.uniforms.uWingDye.value.set(...r?[...Ks(r[0]),r[1]*.8]:[0,0,0,0]);for(let e of i)e.plain??=e.material,n?(e.worn||(e.worn=Fi(e.plain,{defines:{SKIN:1}}),e.worn.uniforms={...e.plain.uniforms}),Object.assign(e.worn.uniforms,Js(this,n)),e.material=e.worn):e.material=e.plain}dispose(){this.gone=!0,this.put(null);for(let e of this.skins)for(let t of[...e.view,...e.plate])for(let e of new Set([t.material,t.plain,t.worn]))e?.dispose()}pose(e){let{id:t,by:n,kind:r}=this,i=e.time||0,a=e.moving||0,o=e.idle||0,s=e.strike||0,c=e.raise||0,l=e.low||0,u=e.hit||0,d=e.guard||0,f=e.tail||0,p=e.fly||0,m=Math.sin(i*2.6+t),h=Math.sin(i*.9+t*2),g=t===3||t===4,_=g&&this.nodes.get(`1/0/base`).object.visible&&this.nodes.get(`1/1/base`).object.visible,v=e.air??+!!_;this.model.position.y=((g?r.land+(r.fly-r.land)*v:r.up)-l*5)*r.size;let y=(e,t,r,i)=>n[e]?.rotation.set(t,r,i),b=o*Math.sin(2.95*i+t)*Math.max(0,Math.cos(i*1.36+t)),x=[[`R`,1],[`L`,-1]],S=1;if(t===0){let e=.4+.07*h*o+c*.34-s*.6-d*.06-l*.24;y(`pronotum`,0,0,e),y(`head`,0,0,-e*.62+.05*m*o+s*.18-u*.2+b*.12),y(`body`,0,0,.012*m);for(let[e,t]of x)y(`tegmen_`+e,-t*(p*.55+u*.08),t*p*.95,-p*.5),y(`antenna_`+e,t*.15*Math.sin(i*2.3+t),t*(.18*Math.sin(i*1.7+t)-.1),.16*Math.sin(i*2.9+t*2)+s*.3)}else if([1,2,6,7,9].includes(t)){let e=[0,.3,.2,0,0,0,.17,.2,0,.17][t];y(`pronotum`,0,0,c*e-s*e*.35-l*.12-d*.06+.012*m*o);let r=t===1?c*.36-s*.2:c*.2+s*.06;y(t===2?`head_horn`:`head`,0,0,r-u*.12-d*.12-l*.08+o*(.045*Math.sin(i*1.9+t)+b*.05));let a=p*.95+u*.05;for(let[e,n]of x){y(`elytron_`+e,-n*a*.55,n*a*.8,-a*.62);let r=Math.sin(i*4.1+n*1.2+t),u=t===6;y(`antenna_`+e,0,-n*(u?.1+.07*r+s*.35:.12*r*(.4+o)),(u?.05*r:.16*r)+s*.12),y(`antenna_`+e+`_tip`,0,-n*(u?.06*Math.sin(i*3.1+n):.14*Math.sin(i*5.2+n*2)),.1*Math.sin(i*4.4+n));let d=t===7?.2:.16;y(`mandible_`+e,0,-n*(d*(.35+c*.7+l*.9+o*.45*Math.max(0,Math.sin(i*1.1+2))**3)*(1-s)-.1*s),0)}n.pygidium&&y(`pygidium`,0,0,-f*.75-.05*m-.1*u)}else if(t===8){y(`head`,0,0,.05*m*o+c*.16-s*.1-d*.1-u*.14),y(`petiole`,0,0,-.06*s-c*.12),y(`gaster`,0,0,.05*m-.2*s+.06*u+c*-.2);let e=n.gaster;e&&e.scale.set(1,1+.018*m,1+.018*m);for(let[e,t]of x)y(`mandible_`+e,0,-t*(1.42+.07*h*o)*(1-Math.min(1,s*1.6)),0),y(`antenna_`+e,0,-t*(.16*Math.sin(i*3.3+t*1.4)-s*.7),.13*Math.sin(i*4.2+t)+s*.3),y(`antenna_`+e+`_tip`,0,-t*.24*Math.sin(i*5.3+t*2),.2*Math.sin(i*4.6+t))}else if(t===5){y(`pronotum`,0,0,c*.07-l*.05+.006*m),y(`head`,0,0,c*.08+s*.1-u*.06);for(let[e,t]of x)y(`hemelytron_`+e,-t*(p*.5+u*.05),t*p*.6,-p*.5)}else{let r=t===3;if(y(`head`,0,0,.03*m+.12*c-.09*d-.1*s-.12*u),r){let e=n.gaster;e.rotation.z=(v?.12:-.28)+.03*m+.95*f+.08*u;let t=1+.03*Math.sin(i*7.4);e.scale.set(t,2-t,2-t),n.sting&&n.sting.position.copy(n.sting.at).sub(e.at).addScaledVector(Vs,(1-Math.min(1,f*1.4))*4.5);for(let[e,t]of x)y(`mandible_`+e,0,-t*(.25*c+.32*l+.12*Math.max(0,Math.sin(i*1.7))*o)*(1-s),0),y(`antenna_`+e,0,-t*.1*Math.sin(i*3.1+t),.1*Math.sin(i*3.7+t*2)+.2*s),y(`antenna_`+e+`_tip`,0,-t*.16*Math.sin(i*4.4+t),.12*Math.sin(i*5+t))}else y(`abdomen`,0,0,-.03+.03*m-(.12*p+.05*s)*v+.05*Math.sin(i*1.3));let a=this.uniforms.uBeat.value;if(v>.01){S=this.level?13:19;let t=r?.95+.12*p:.62+.2*p;a.set(i*(r?97:47),t*v,(r?2.9:1.7)*(e.shutter??1),r?.12:1.9);for(let[e,t]of x)y(`wing_pair_`+e,0,-t*(r?.1:.02)+t*.1*s,0)}else{a.set(i*2,.03,0,0);for(let[e,t]of x)y(`wing_pair_`+e,t*(r?.12:0),-t*(r?1.02:.05),r?.1:0)}}let C=this.uniforms;if(C.uOpen){let t=C.uOpen.value.x=os((p-.12)/.5);if(t&&(S=this.level?13:19,C.uBeat.value.set(i*71,.12+.62*t,6.283*(e.shutter??1),0)),this.wide!==t>0){this.wide=t>0;for(let e of this.skins)for(let t of[...e.view,...e.plate])t.kind===`wing`&&(t.visible=this.wide)}}if(this.moments!==S){this.moments=S,this.uniforms.uMoments.value=S;for(let e of[...this.skins,...this.worn?.dress||[]])for(let t of[...e.view,...e.plate])t.kind===`wing`&&(t.geometry.instanceCount=S,e.view.includes(t)&&t.material.defines?.WING&&(t.material.depthWrite=S===1))}this.worn&&as(this,this.worn,e,e.dt||0),this.root.updateMatrixWorld(!0),this.walk(e,i,{moving:a,idle:o,strike:s,raise:c,low:l,hit:u,guard:d,fly:p,air:g?v:0}),this.settle()}reach(e,t,n){let r=e.parent.at,i=As.copy(e.hip).sub(r),a=js.copy(t).sub(i),o=a.length(),s=(e.a+e.b)*.992,c=Math.abs(e.a-e.b)*1.03+.4,l=a.divideScalar(o||1);o=Math.min(s,Math.max(c,o));let u=Ms.copy(e.pole).addScaledVector(Hs,4);u.addScaledVector(l,-u.dot(l)).normalize();let d=(e.a*e.a+o*o-e.b*e.b)/(2*o),f=Math.sqrt(Math.max(0,e.a*e.a-d*d)),p=Ps.copy(l).multiplyScalar(d).addScaledVector(u,f),m=Fs.copy(l).multiplyScalar(o).sub(p);p.divideScalar(e.a),m.divideScalar(e.b);let h=V().crossVectors(p,m);h.lengthSq()<1e-8&&h.copy(e.n),h.normalize(),h.dot(e.n)<0&&h.negate(),Ws(p,h,Is).multiply(e.fq),Ws(m,h,Ls).multiply(e.tq),e.coxa.quaternion.identity(),e.femur.quaternion.copy(Is),e.tibia.quaternion.copy(Rs.copy(Is).invert().multiply(Ls)),e.tarsus&&e.tarsus.quaternion.copy(Rs.copy(Ls).invert().multiply(n))}walk(e,t,n){let{root:r,kind:i,id:a}=this,o=e.floor,s=e.grip??+!n.air,c=i.size*cs[a]*(r.scale.x/cs[a]),l=r.position,u=r.rotation.y,d=this.lastTurn===null||!this.planted?1/0:Math.hypot(l.x-this.lastX,l.z-this.lastZ),f=l.x-(this.lastX??l.x),p=l.z-(this.lastZ??l.z),m=this.lastTurn===null?0:u-this.lastTurn;m=Math.atan2(Math.sin(m),Math.cos(m));let h=d>70||s<.05;this.lastX=l.x,this.lastZ=l.z,this.lastTurn=u;let g=h?0:Math.min(1,Math.hypot(f,p)/6),_=e.cycles??0;this.stride+=Math.min(.24,Math.abs(_)+Math.abs(m)*.42);let v=.5*(e.stride??40)*.54,y=Math.hypot(f,p),b=y>.02?Math.min(1,n.moving*1.2)*v:0,x=y>.02?f/y:0,S=y>.02?p/y:0,C=Math.cos(u),w=Math.sin(u),T=0;for(let r of this.feet){if(r.claw){this.claw(r,n,t);continue}ks.copy(r.parent.matrixWorld).invert();let i=Math.sin(t*5.2+r.i*1.4+r.s),d=As.copy(r.ankle).sub(r.parent.at);if(n.air)d.x-=5*n.moving+2*i*.4,d.y+=i*.7,r.i===0&&d.add(js.set(10*n.strike,8*n.strike,-r.s*3*n.strike));else{let n=Math.sin(t*9+r.i*2.1+r.s*1.3);if(d.x+=5*n-.1*d.x,d.z*=.84+.1*n,d.y+=5+3*n,e.swim){let e=Math.sin(t*8.5+r.i*.9);d.copy(r.ankle).sub(r.parent.at),d.x+=(r.i?13:4)*e,d.y+=4+2*Math.cos(t*8.5+r.i*.9)}}let f=zs.identity();if(s<.05){r.t=1,r.set=!1,this.reach(r,d.clone(),f);continue}let p=r.home.x*c,m=r.home.z*c,_=l.x+p*C+m*w,y=l.z-p*w+m*C;(h||!r.set)&&(r.now.set(_,0,y),r.set=!0,r.t=1);let ee=Math.hypot(_-r.now.x,y-r.now.z),te=(this.stride+r.phase+(2-r.i)*.06)%1,E=te>.54;if(r.t>=1&&(E&&!r.up&&ee>1.2||ee>v*2.3)&&(r.t=0,r.from.copy(r.now),r.late=!E),r.up=E,r.t<1){r.t=r.late||!E?Math.min(1,r.t+(e.dt||.016)*9):Math.max(r.t,(te-.54)/.46),!E&&!r.late&&(r.t=1);let t=os(r.t);r.to.set(_+x*b,0,y+S*b),r.now.lerpVectors(r.from,r.to,t),r.lift=Math.sin(Math.PI*Math.min(1,r.t))*(5.5+3.4*g)}else r.lift*=.6;let D=o?o(r.now.x,r.now.z):l.y;r.parent.matrixWorld.decompose(js,Ls,Ns),Rs.setFromAxisAngle(Hs,u),o&&r.t>=1&&(r.slope??=V(0,1,0),r.slope.lerp(js.set(D-o(r.now.x+7,r.now.z),7,D-o(r.now.x,r.now.z+7)).normalize(),.5).normalize()),r.slope&&Rs.premultiply(Is.setFromUnitVectors(Hs,r.slope));let ne=Ms.set(r.now.x,D+r.lift*c,r.now.z);f.copy(Ls).invert().multiply(Rs),r.lift>.4&&f.multiply(Rs.setFromAxisAngle(Us,r.lift*.035));let re=Ns.copy(r.foot).applyQuaternion(f),ie=ne.applyMatrix4(ks).add(re);s<1&&ie.lerp(d,1-s),r.i===0&&n.strike>.02&&a!==8&&(ie.y+=3*n.strike),this.reach(r,ie.clone(),f.clone()),T+=r.lift}this.planted=s>=.05,this.bob=T}claw(e,t,n){let r=e.s,i=Math.sin(n*2.1+r),a=(e,t,n)=>e.quaternion.setFromAxisAngle(t,n);if(this.id===0){let{strike:n,raise:o,guard:s,idle:c}=t,l=Math.min(1,n*1.35),u=Math.max(0,n*1.8-.9);a(e.coxa,Us,.12+.05*i*c+o*.55+l*.95+s*.3),e.coxa.quaternion.multiply(Is.setFromAxisAngle(Vs,-r*(.06+.12*o+.05*s))),a(e.femur,e.n,-r*0),e.femur.quaternion.setFromAxisAngle(e.n,(e.n.z>0?1:-1)*(-.05+o*.3-l*.55+s*.12)),e.tibia.quaternion.setFromAxisAngle(e.n,(e.n.z>0?1:-1)*(-.35*(1-l)+o*.55+l*1.25-u*1.5-s*.25));return}let{strike:o,raise:s,guard:c,idle:l}=t,u=s*.5+c*.12+.05*i*l+(o<.5?o*.9:(1-o)*.9),d=Math.max(0,o*2-1);a(e.coxa,Hs,r*(.05-u*.42+d*.12)),e.femur.quaternion.setFromAxisAngle(Hs,r*(-u*.3+d*.2)),e.tibia.quaternion.setFromAxisAngle(Hs,r*(-u*1.1+d*.1))}settle(){this.root.updateMatrixWorld(!0);let e=this.bone;this.joint.forEach((t,n)=>{let r=n*12;if(t.shown=t.visible&&(t.parent.shown??!0),!t.shown){e.fill(0,r,r+12);return}let i=t.matrixWorld.elements,{x:a,y:o,z:s}=t.at;for(let t=0;t<3;t++)e[r+t*4]=i[t],e[r+t*4+1]=i[4+t],e[r+t*4+2]=i[8+t],e[r+t*4+3]=i[12+t]-i[t]*a-i[4+t]*o-i[8+t]*s;this.wear[n]=this.wears[n]?.value??0})}},Zs=new O,Qs=new Ae,$s=new Ae,ec=new Ae,tc=new A,nc=(e=1)=>(Math.random()-.5)*2*e,rc=class{constructor(e,t){this.live=e,this.floor=t,this.list=[],this.parts=[],this.view=new _,this.plate=new _}chip(e,t,n,r,i,a,o,s,{life:c=3.4,tint:l,stretch:u,spin:d=9,moss:f=0,drag:p=0,fall:m=620}={}){this.list.length>420&&this.list.shift();let h=this.live.kind(e,Math.floor(Math.random()*9));if(h<0)return;let g={type:h,s:i,p:new A(t,n,r),v:new A(a,o,s),q:new O().random(),w:new A(nc(d),nc(d),nc(d)),age:0,life:c,look:{tint:l,stretch:u,moss:f,whole:1},r:i*(e===`dry`?10:e===`tuft`?.2:.4),drag:p,fall:m};return this.list.push(g),g}burst(e,t,n,r,i,a,{rise:o=1,spread:s=20,...c}={}){for(let l=0;l<i;l++){let[i,u,d,f]=e[l%e.length],p=Math.random()*6.283,m=a*(.35+.65*Math.random());this.chip(i,t+Math.cos(p)*s*Math.random(),n+Math.random()*s*.7,r+Math.sin(p)*s*Math.random(),u+(d-u)*Math.random(),Math.cos(p)*m,m*o*(.5+.9*Math.random()),Math.sin(p)*m,{...c,tint:f})}}limb(e,t,n){let r=e.nodes.get(t+`/`+n+`/base`)?.object;if(!r||!e.root.visible)return;let i=new Set;r.traverse(e=>e.index!==void 0&&i.add(e.index));let a=new Float32Array(e.bone.length);for(let t of i)a.set(e.bone.subarray(t*12,t*12+12),t*12);let o=new A,s=0,c=[],l=[],u=new Float32Array(a);for(let t of e.skins[e.level].view){if(t.kind===`hair`)continue;let n=e.kits[e.level].head.parts.find(e=>e.g.index===t.geometry.index),r=(n?.m.part||[]).filter(([e])=>i.has(e));if(!r.length)continue;let d=n.m.index,f=new d.constructor(r.reduce((e,t)=>e+t[2],0)),p=0;for(let[e,t,i]of r){f.set(d.subarray(t,t+i),p),p+=i;for(let r=t;r<t+i;r+=9){let t=d[r]*4,i=e*12;tc.set(n.m.pos[t],n.m.pos[t+1],n.m.pos[t+2]).multiplyScalar(n.m.scale),tc.x+=n.m.off[0],tc.y+=n.m.off[1],tc.z+=n.m.off[2],o.x+=a[i]*tc.x+a[i+1]*tc.y+a[i+2]*tc.z+a[i+3],o.y+=a[i+4]*tc.x+a[i+5]*tc.y+a[i+6]*tc.z+a[i+7],o.z+=a[i+8]*tc.x+a[i+9]*tc.y+a[i+10]*tc.z+a[i+11],s++}}let m=t.geometry.clone();m.setIndex(new he(f,1)),t.kind===`wing`&&(m.instanceCount=1);let h={...t.material.uniforms,uBone:{value:u},uCut:{value:new k},uMoments:{value:1},uBeat:{value:new k(0,.02,0,0)},uHit:{value:0}},g=Fi(t.material,{uniforms:h}),_=new j(m,g);if(_.frustumCulled=_.matrixAutoUpdate=!1,_.renderOrder=t.renderOrder,c.push(_),t.kind!==`wing`){let e=new j(m,Ii({vs:xs,fs:Ds,uniforms:h}));e.frustumCulled=e.matrixAutoUpdate=!1,l.push(e)}}if(!s)return;o.divideScalar(s),this.view.add(...c),this.plate.add(...l);let d=o.clone().sub(e.root.position).setY(0).normalize();for(this.parts.push({views:c,plates:l,bone:a,own:u,centre:o,joints:[...i],p:o.clone(),q:new O,v:new A(d.x*90+nc(80),170+Math.random()*110,d.z*90+nc(80)),w:new A(nc(9),nc(7),nc(9)),age:0,life:4.2,r:3+.12*cs[e.id]});this.parts.length>10;)this.drop(this.parts.shift())}drop(e){for(let t of[...e.views,...e.plates])t.removeFromParent(),t.geometry.dispose(),t.material.dispose()}move(e,t){if(e.age+=t,e.still)return;e.v.y-=(e.fall??620)*t,e.drag&&e.v.multiplyScalar(Math.exp(-e.drag*t)),e.p.addScaledVector(e.v,t);let n=e.w.length();n>.01&&e.q.premultiply(Zs.setFromAxisAngle(tc.copy(e.w).divideScalar(n),n*t)).normalize();let r=this.floor(e.p.x,e.p.z),i=(r<-60?r:Math.max(r,-14))+e.r;e.p.y<i&&(e.p.y=i,e.v.y<0&&(e.v.y*=-.34,e.v.x*=.62,e.v.z*=.62,e.w.multiplyScalar(.55),Math.abs(e.v.y)<22&&(e.v.y=0,e.v.lengthSq()<90&&(e.still=!0))))}draw(e){e=Math.min(e,.05),this.list=this.list.filter(t=>{if(this.move(t,e),t.age>t.life)return!1;let n=Math.min(1,(t.life-t.age)*2.5);return this.live.put(t.type,t.p.x,t.p.y-(1-n)*t.r*2,t.p.z,t.s*(.4+.6*n),t.q,t.look),!0}),this.parts=this.parts.filter(t=>{if(this.move(t,e),t.age>t.life)return this.drop(t),!1;let n=Math.min(1,(t.life-t.age)*2);Qs.compose(t.p,t.q,tc.setScalar(n)).multiply($s.makeTranslation(-t.centre.x,-t.centre.y,-t.centre.z));for(let e of t.joints){let n=e*12,r=t.bone;ec.set(r[n],r[n+1],r[n+2],r[n+3],r[n+4],r[n+5],r[n+6],r[n+7],r[n+8],r[n+9],r[n+10],r[n+11],0,0,0,1).premultiply(Qs);let i=ec.elements;for(let e=0;e<3;e++)for(let r=0;r<4;r++)t.own[n+e*4+r]=i[r*4+e]}return!0})}clear(){this.list.length=0;for(let e of this.parts)this.drop(e);this.parts.length=0}},ic=40,ac=5,oc=12,sc=(...e)=>new A(...e),cc=`
in vec4 aPos;in vec4 aNor;in vec2 aUv;in vec4 iA,iB,iC;
uniform vec4 uBox;uniform highp sampler2D uFrames;
vec4 row(int j,int r){return mix(texelFetch(uFrames,ivec2(j*3+r,int(iC.x)),0),texelFetch(uFrames,ivec2(j*3+r,int(iC.y)),0),iC.z);}
vec3 carry(vec3 p){
  float c=cos(iB.x),s=sin(iB.x);p=vec3(p.x*c-p.y*s,p.x*s+p.y*c,p.z);
  c=cos(iA.w);s=sin(iA.w);return vec3(p.x*c-p.z*s,p.y,p.x*s+p.z*c);
}
`,lc=`${cc}
out vec3 vP;out vec3 vN;out vec2 vU;flat out vec2 vK;
void main(){
  int j=int(aPos.w);
  vec4 q=vec4(aPos.xyz*uBox.w+uBox.xyz,1.),a=row(j,0),b=row(j,1),c=row(j,2);
  vP=carry(vec3(dot(a,q),dot(b,q),dot(c,q))*iB.y)+iA.xyz;
  vN=carry(vec3(dot(a.xyz,aNor.xyz),dot(b.xyz,aNor.xyz),dot(c.xyz,aNor.xyz)));
  vU=aUv;vK=vec2(iB.z,iC.w);
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}`,uc=`
in vec3 vP;in vec3 vN;in vec2 vU;flat in vec2 vK;
uniform sampler2D uA,uB;uniform vec4 uCoat;uniform vec3 uDye[3],uRim[3];
void main(){
  vec4 A=texture(uA,vU),B=texture(uB,vU);
  vec3 v=normalize(cameraPosition-vP),g=normalize(vN);
  if(!gl_FrontFacing)g=-g;
  vec3 n=bump(g,vP,vU,B.xy*2.-1.,1.);
  int k=int(vK.x+.5);
  vec3 a=A.rgb*uCoat.y;
  // the two colonies differ as two species do: a dark one and a rust red one
  float l=dot(a,vec3(.3,.6,.1));
  if(k<2)a=mix(a,uDye[k]*(.25+2.6*l),.72);
  float ao=mix(.4,1.,smoothstep(.05,.62,.5+.5*g.y)),s=sunlight(vP,g)*canopy(vP),r=clamp(B.z,.1,1.);
  vec3 c=lit(a,n,v,r,.05,ao,s,a*.12);
  float nv=max(dot(g,v),.04),fr=uCoat.x*(.04+.96*f5(nv));
  vec3 h=normalize(uSun+v);float nh=max(dot(g,h),0.);
  c+=envLight(reflect(-v,g),.3)*fr*ao*.6+uSunCol*s*pow(nh,90.)*uCoat.x*.5*max(dot(g,uSun),0.);
  c+=uRim[k]*pow(max(0.,1.-nv),3.)*(.35+.65*ao);
  c+=spark(vP,n,a+.05)+vK.y*(a*1.6+vec3(.5,.28,.12))*(.4+.6*pow(max(0.,1.-nv),2.));
  o=finish(c,vP,1.);
}`,dc=`${cc}
uniform vec4 uHinge;
out vec3 vP;out vec3 vN;out vec2 vU;out float vK;
void main(){
  int j=int(aPos.w);
  vec3 p=aPos.xyz*uBox.w+uBox.xyz;
  float k=(float(gl_InstanceID%${ac})+.5)/${ac}.,side=sign(p.z),t=iB.w+k*6.283+step(.5,aNor.w)*.12,wide=.98,a=sin(t)*wide;
  vec3 h=vec3(uHinge.x,uHinge.y,uHinge.z*side),q=p-h;
  float bend=a-cos(t)*wide*.35*clamp(length(q.xz)/60.,0.,1.3),c=cos(bend),s=sin(bend)*side;
  q=vec3(q.x,q.y*c+abs(q.z)*sin(bend),q.z*c-q.y*s);
  q.y+=q.x*sin(cos(t)*.5)*.55;
  vec4 m=vec4(h+q,1.),A=row(j,0),B=row(j,1),C=row(j,2);
  vec3 n=normalize(vec3(-sin(cos(t)*.5)*.5,c,-sin(bend)*side));
  vP=carry(vec3(dot(A,m),dot(B,m),dot(C,m))*iB.y)+iA.xyz;
  vN=carry(vec3(dot(A.xyz,n),dot(B.xyz,n),dot(C.xyz,n)));
  vU=aUv;vK=1./${ac}.*(.62+.76*abs(sin(t)));
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}`,fc=`
in vec3 vP;in vec3 vN;in vec2 vU;in float vK;uniform sampler2D uW;
void main(){
  vec4 w=texture(uW,vU,2.);if(w.a<.02)discard;
  vec3 v=normalize(cameraPosition-vP),n=normalize(vN);if(dot(n,v)<0.)n=-n;
  float s=sunlight(vP,n)*canopy(vP),nv=max(dot(n,v),.03);
  vec3 c=w.rgb*(uSunCol*s*(.45*abs(dot(n,uSun))+.22)+irradiance(n)*uEnvK.z);
  float a=clamp(w.a*vK*1.05,0.,1.);
  o=finish(c*a+envLight(reflect(-v,n),.14)*(.04+.96*f5(nv))*1.5*vK,vP,a);
}`,pc=class{constructor(e,t,n){this.size=n,this.frames=t,this.count=0,this.data=new Float32Array(768),this.buffer=new Ee(this.data,oc).setUsage(h),this.slow=new Ee(this.data,oc,ac).setUsage(h),this.view=[],this.plate=[];let r=new v(t.data,120,t.rows,E,T);r.needsUpdate=!0;let i=Object.fromEntries(e.head.nodes.map(e=>[e.name,e.t]));for(let{m:t,g:a}of e.head.parts){let o=t.mat===`wing`,s=new D;s.index=a.index,Object.assign(s.attributes,a.attributes),[`iA`,`iB`,`iC`].forEach((e,t)=>s.setAttribute(e,new fe(o?this.slow:this.buffer,4,t*4)));let c={uBox:{value:new k(...t.off,t.scale)},uFrames:{value:r}},l=B(o?{vs:dc,fs:fc,uniforms:{...c,uW:{value:e.w},uHinge:{value:new k(...i.wing_pair_R,0)}},side:2,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205}:{vs:lc,fs:uc,uniforms:{...c,uA:{value:e.a},uB:{value:e.b},uCoat:{value:new k(.3,1.1,0,0)},uDye:{value:[...n.dye.map(e=>sc(...e)),sc()]},uRim:{value:[sc(.02,.2,.26),sc(.34,.06,.01),sc()]}}}),u=this.mesh(s,l);u.renderOrder=o?7:1,u.wing=o,this.view.push(u),o||this.plate.push(this.mesh(s,Ii({vs:lc,fs:`in vec3 vP;void main(){}`,uniforms:c})))}}mesh(e,t){let n=new j(e,t);return n.frustumCulled=!1,n.matrixAutoUpdate=n.matrixWorldAutoUpdate=!1,n}},mc=(e,t,n)=>e+(t-e)*n,hc=class e{static async load(){let[t,n]=await Promise.all([ys(8,2),ys(3,2)]);return new e(t,n)}constructor(t,n){this.shade=null,this.kinds={ant:new pc(t,e.film(t,!1),{k:.46,dye:[[.035,.05,.062],[.34,.085,.022]]}),hornet:new pc(n,e.film(n,!0),{k:.5,dye:[[.12,.13,.1],[.52,.17,.03]]})},this.view=new _,this.plate=new _;for(let e of Object.values(this.kinds))this.view.add(...e.view),this.plate.add(...e.plate)}static film(e,t){let n=new Xs(e),r=new Float32Array(9120),i=e=>{let t=e*ic*12;r.set(n.bone,t);for(let e=0;e<ic;e++)r[t+e*12+3]-=n.root.position.x};n.root.position.set(0,0,0);for(let e=0;e<48;e++)t||(n.root.position.x+=3),n.pose({time:2+e%12*(t?.2:.02),moving:1,fly:.6,cycles:1/12,stride:36,dt:.06,floor:()=>0}),e>=36&&i(e-36);for(let e=0;e<7;e++){let r=e/6,a=Math.min(1,r*2)*(1-Math.max(0,r*2-1)),o=Math.max(0,r*2-1);n.pose({time:2,moving:0,fly:.7,low:a*.7,raise:t?0:a,strike:o,tail:t?o:0,cycles:0,stride:36,dt:.06,floor:()=>0}),i(12+e)}return n.dispose(),{data:r,rows:19}}begin(){for(let e of Object.values(this.kinds))e.count=0}put(e,t,n,r,i,{pitch:a=0,scale:o=1,step:s=0,act:c=0,side:l=0,flash:u=0,beat:d=0}={}){let f=this.kinds[e];if(f.count*oc+oc>f.data.length)return;let p,m,h;if(c>.02){let e=12+Math.min(1,c)*6;p=Math.floor(e),m=Math.min(18,p+1),h=e-p}else{let e=(s%1+1)%1*12;p=Math.floor(e)%12,m=(p+1)%12,h=e-Math.floor(e)}this.shade?.touch(t,n,r,64*o),f.data.set([t,n,r,i,a,o*f.size.k,l,d,p,m,h,u],f.count++*oc)}helper(e,t,n,r){let i=t.scale||0;if(i<.02)return;let a=t.thrust>.02?mc(.5,1,t.thrust):t.load*.5;t.fly?this.put(`hornet`,t.x,n+t.up,t.y,t.angle,{pitch:t.tilt+.16*t.load-.1,scale:i,step:t.time*.5+e.offset*.1,act:a,side:r,flash:+(e.flash>0),beat:t.time*97+e.offset}):this.put(`ant`,t.x,n+Math.max(0,t.up-9*i),t.y,t.angle,{pitch:t.tilt,scale:i,step:e.step/22,act:a,side:r,flash:+(e.flash>0)})}finish(){for(let e of Object.values(this.kinds)){let t=e.count;for(let n of[...e.view,...e.plate])n.visible=t>0,n.geometry.instanceCount=n.wing?t*ac:t;if(t)for(let n of[e.buffer,e.slow])n.clearUpdateRanges(),n.addUpdateRange(0,t*oc),n.needsUpdate=!0}}},gc=20,_c={dust:0,drop:1,spark:2,crumb:3,spray:4,glow:5,flame:6},vc=class{constructor(e=3600){this.max=e,this.data=new Float32Array(e*gc);let t=this.g=new D;t.setAttribute(`aQ`,new S([-1,-1,1,-1,1,1,-1,1],2)),t.setIndex([0,1,2,0,2,3]),this.buffer=new Ee(this.data,gc).setUsage(h),[`aA`,`aB`,`aC`,`aD`,`aE`].forEach((e,n)=>t.setAttribute(e,new fe(this.buffer,4,n*4))),t.instanceCount=0,this.mesh=new j(t,B({transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,vs:yc,fs:bc})),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=this.mesh.matrixWorldAutoUpdate=!1,this.mesh.renderOrder=8,this.head=0,this.used=0,this.last=0,this.from=1e9,this.to=-1,this.wrap=!1}add(e,t,n,r,i,a,o,s,{life:c=1,s0:l=4,s1:u=l,drag:d=.1,fall:f=0,color:p=[1,1,1],alpha:m=1,stretch:h=0,spin:g=0,delay:_=0}={}){this.last<t&&(this.head=this.used=0);let v=this.head,y=this.data,b=v*gc;y[b++]=n,y[b++]=r,y[b++]=i,y[b++]=t+_,y[b++]=a,y[b++]=o,y[b++]=s,y[b++]=c,y[b++]=l,y[b++]=u,y[b++]=Math.max(.08,d),y[b++]=f,y[b++]=p[0],y[b++]=p[1],y[b++]=p[2],y[b++]=m,y[b++]=_c[e],y[b++]=Math.random(),y[b++]=h,y[b]=g,this.from=Math.min(this.from,v),this.to=Math.max(this.to,v),this.last=Math.max(this.last,t+_+c),this.head=(v+1)%this.max,this.used=Math.max(this.used,v+1)}flush(e){let t=this.last>e;this.mesh.visible=t&&this.used>0,this.g.instanceCount=t?this.used:0,this.to<0||(this.buffer.clearUpdateRanges(),this.buffer.addUpdateRange(this.from*gc,(this.to-this.from+1)*gc),this.buffer.needsUpdate=!0,this.from=1e9,this.to=-1)}clear(){this.last=0,this.used=this.head=0,this.g.instanceCount=0,this.mesh.visible=!1}},yc=`
precision highp sampler2DShadow;
uniform sampler2DShadow uShade;
in vec2 aQ;in vec4 aA,aB,aC,aD,aE;
out vec2 vQ;out vec3 vP;out vec4 vC;flat out vec4 vK;out float vL;flat out vec3 vX;flat out vec3 vY;
void main(){
  float t=uTime-aA.w,k=t/aB.w;
  vQ=aQ;vP=aA.xyz;vC=aD;vK=vec4(aE.x,aE.y,k,0.);vL=1.;vX=vec3(1.,0.,0.);vY=vec3(0.,1.,0.);
  gl_Position=vec4(2.,2.,2.,1.);
  if(t<0.||k>=1.)return;
  int kind=int(aE.x+.5);
  float dr=aC.z,ex=exp(-dr*t);
  vec3 p=aA.xyz+aB.xyz*(1.-ex)/dr,v=aB.xyz*ex;
  p.y-=aC.w*(t-(1.-ex)/dr)/dr;v.y-=aC.w*(1.-ex)/dr;
  float s=mix(aC.x,aC.y,1.-(1.-k)*(1.-k));
  vec4 f=deckAt(p.xz);
  float h=max(f.x,f.y<.03?0.:-9999.);
  if(kind==0||kind==4||kind==6){
    // smoke rolls over the ground and drifts off with the air
    p.xz+=uWind.xz*uWind.x*9.*t*t/(t+1.);
    p.y=max(p.y,h+s*.3);
  }else if(kind!=5&&p.y<h+.4)return;
  vec3 rx=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),ry=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
  float a=aE.y*6.283+aE.w*t,c=cos(a),n=sin(a);
  vec3 x=rx*c+ry*n,y=ry*c-rx*n;
  float lx=s,ly=s;
  if(kind==0||kind==4||kind==6){
    // what is thrown out fast is drawn out into streaks, and takes its time to become a cloud
    vec2 d=vec2(dot(aB.xyz,rx),dot(aB.xyz,ry));
    float l=length(d);
    if(l>20.){
      d/=l;x=rx*d.x+ry*d.y;y=ry*d.x-rx*d.y;
      // (a front comes on with its broad side)
      if(aE.z>0.)ly=s*(1.+aE.z);else{lx=s*(1.+min(1.2,l*(.0005+.0055*ex)));ly=s*.92;}
    }
  }else if(aE.z>0.){
    vec2 d=vec2(dot(v,rx),dot(v,ry));
    float l=length(d);
    if(l>.01){d/=l;x=rx*d.x+ry*d.y;y=ry*d.x-rx*d.y;lx=s*(1.+aE.z*l*.01);}
    // a spark draws its light behind it, and never from farther back than where it was struck
    if(kind==2){lx=min(lx,s+.5*distance(p,aA.xyz));p-=x*(lx-s);}
  }
  vX=x;vY=y;
  p+=x*aQ.x*lx+y*aQ.y*ly;
  vP=p;
  vec3 q=(uShadeM*vec4(p+vec3(0.,3.,0.),1.)).xyz;
  if(min(q.x,q.y)>.003&&max(q.x,q.y)<.997)vL=texture(uShade,q);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,bc=`
in vec2 vQ;in vec3 vP;in vec4 vC;flat in vec4 vK;in float vL;flat in vec3 vX;flat in vec3 vY;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){
  int kind=int(vK.x+.5);
  float d=dot(vQ,vQ),k=vK.z;
  if(d>1.)discard;
  vec3 v=normalize(cameraPosition-vP);
  float sun=vL*canopy(vP);
  if(kind==0){
    // dust: three sizes of noise tear the cloud open, more and more with age; lit as a soft body
    vec2 c0=vK.y*vec2(7.3,3.1);
    float n1=texture(uMask,vQ*.075+c0+k*.03).r,n2=texture(uMask,vQ*.21-c0.yx+k*vec2(.05,-.07)).r,n3=texture(uMask,vQ*.17+c0*1.7-k*.05).g;
    float n=n1*.5+n2*.34+n3*.16,body=(1.-sqrt(d))*1.12+(n-.5)*2.1-k*.36;
    float a=smoothstep(.02,.74,body)*vC.a*smoothstep(0.,.05,k)*(1.-smoothstep(.4,1.,k));
    a*=smoothstep(-3.,16.,vP.y-deckAt(vP.xz).x);
    if(a<.004)discard;
    vec3 N=normalize(vX*(vQ.x+(n2-.5)*1.6)+vY*(vQ.y+(n1-.5)*1.6)+v*.75);
    float w=.5+.5*dot(N,uSun),back=pow(max(dot(-v,uSun),0.),3.)*(1.-a);
    // light goes round many grains before it leaves: colours of the forest mix to a grey
    vec3 amb=irradiance(normalize(N+vec3(0.,.8,0.)))*uEnvK.z;
    amb=mix(amb,vec3(dot(amb,vec3(.3,.5,.2))),.92);
    vec3 c=vC.rgb*(uSunCol*sun*(.14+.42*w*w+back*.8)*(.55+.9*n)+amb*(.55+.6*n));
    c+=spark(vP,N,vC.rgb);
    o=finish(c,vP,1.);o=vec4(o.rgb*a,a);
    return;
  }
  if(kind==1){
    vec3 N=normalize(vX*vQ.x+vY*vQ.y+v*sqrt(1.-d));
    float hi=max(vC.r,max(vC.g,vC.b)),lo=min(vC.r,min(vC.g,vC.b));
    vec4 c=bead(N,v,vC.rgb,.02+.5*(hi-lo)/hi,sun);
    c.rgb+=spark(vP,N,vC.rgb*.5);
    o=finish(c,vP,vC.a*(1.-smoothstep(.8,1.,d)));
    return;
  }
  if(kind==2){
    // a glowing splinter: white hot at its head, hair thin and red behind, few of them bright (never thinner than a pixel),
    // in a faint glow of its own
    float u=.5+.5*vQ.x,w=max(mix(.05,.2,u),1.1*fwidth(vQ.y)),y=1.-vQ.y*vQ.y;
    float a=(exp(-vQ.y*vQ.y*4./(w*w))*u*u*u*u+.05*y*y*u*u*u)*smoothstep(1.,.9,vQ.x)*vC.a*(1.-k)*(1.-k)*(.2+1.8*vK.y*vK.y);
    float hi=max(vC.r,max(vC.g,vC.b));
    o=vec4(mix(vC.rgb*vC.rgb/hi*.6,vC.rgb,u*u*u)*a*uEnvK.w,0.);
    return;
  }
  if(kind==3){
    // a grain of soil: what six cuts leave of it, each cut a face
    float e=0.;vec2 way=vec2(0.);
    for(int i=0;i<6;i++){
      float j=float(i),w=j*1.047+1.3*hash(vec2(vK.y*9.1,j)),q=dot(vQ,vec2(cos(w),sin(w)))/(.36+.42*hash(vec2(j,vK.y*5.7)));
      if(q>e){e=q;way=vec2(cos(w),sin(w));}
    }
    if(e>1.)discard;
    vec3 N=normalize((vX*way.x+vY*way.y)*smoothstep(.15,.6,e)*1.3+v);
    vec3 c=vC.rgb*(.75+.5*hash(way+vK.y))*(uSunCol*sun*max(dot(N,uSun),0.)+irradiance(N)*uEnvK.z)+spark(vP,N,vC.rgb);
    float a=vC.a*(1.-smoothstep(.8,1.,k));
    o=finish(c,vP,1.);o=vec4(o.rgb*a,a);
    return;
  }
  if(kind==4){
    // a cloud of the finest droplets: white against the light, almost nothing with it
    vec2 c0=vK.y*vec2(5.3,8.1);
    float n1=texture(uMask,vQ*.09+c0-k*.05).r,n2=texture(uMask,vQ*.26+c0.yx+k*vec2(.08,.05)).r,n3=texture(uMask,vQ*.34-c0+k*.1).g;
    float body=(1.-d)*(1.-d)*.62+(n1*.42+n2*.36+n3*.22-.5)*2.7-k*.3;
    float a=smoothstep(.0,1.05,body)*vC.a*.62*smoothstep(0.,.06,k)*(1.-smoothstep(.3,1.,k))*smoothstep(-3.,16.,vP.y-deckAt(vP.xz).x);
    if(a<.004)discard;
    float back=pow(max(dot(-v,uSun),0.),2.);
    vec3 c=vC.rgb*(uSunCol*sun*(.34+1.7*back+.25*n2)+irradiance(vec3(0.,1.,0.))*uEnvK.z*.95);
    c+=spark(vP,v,vC.rgb*.7);
    o=finish(c,vP,1.);o=vec4(o.rgb*a,a*.85);
    return;
  }
  if(kind==6){
    // burning gas: the cold air eats it from the rim inwards, and only its middle stays hot
    vec2 c0=vK.y*vec2(4.7,9.1);
    float n1=texture(uMask,vQ*vec2(.06,.1)+c0-vec2(k*.12,0.)).r,n2=texture(uMask,vQ*vec2(.15,.26)+c0.yx-vec2(k*.2,0.)).r;
    float body=(1.-sqrt(d))*1.2+(n1*.58+n2*.42-.5)*2.6-k*.75;
    float a=smoothstep(0.,.42,body)*vC.a*(1.-k)*smoothstep(0.,.08,k);
    if(a<.004)discard;
    float heat=smoothstep(.25,1.05,body)*(1.-k);
    vec3 c=mix(vC.rgb,vC.rgb*.5+vec3(.42)*max(vC.r,max(vC.g,vC.b)),heat*heat*heat);
    o=vec4(c*a*uEnvK.w,a*.3);
    return;
  }
  float a=vC.a*sin(3.1416*min(1.,k*1.02));
  float core=exp(-d*26.),halo=pow(max(0.,1.-d),3.)*.16;
  o=vec4(vC.rgb*(core*2.+halo)*a*uEnvK.w,core*a*.5);
}`,xc=(e,t,n)=>{let r=new j(e,t);return r.frustumCulled=!1,r.matrixAutoUpdate=r.matrixWorldAutoUpdate=!1,r.renderOrder=n,r},Sc={transparent:!0,blending:5,blendSrc:201,blendDst:205},Cc=class{constructor(e=160){this.max=e,this.n=0;let t=new de(1,22,14),n=this.g=new D;n.setAttribute(`aP`,t.attributes.position),n.setIndex(t.index),this.data=new Float32Array(e*12),this.buffer=new Ee(this.data,12).setUsage(h),[`aA`,`aB`,`aC`].forEach((e,t)=>n.setAttribute(e,new fe(this.buffer,4,t*4))),this.mesh=xc(n,B({...Sc,vs:`in vec3 aP;in vec4 aA,aB,aC;out vec3 vP;out vec3 vN;flat out vec4 vC;
void main(){
  // aB: way it flies and how much it is drawn out; it trembles as falling drops do
  vec3 n=normalize(aP),d=aB.xyz;float l=length(d);
  float s=aB.w,w=.045*sin(n.y*5.+uTime*23.+aA.x)+.035*sin(n.x*6.-uTime*31.+aA.z);
  vec3 p=n*(1.+w);
  if(l>.001){d/=l;float a=dot(p,d);p+=d*a*(s-1.);p-=(p-d*dot(p,d))*(1.-1./sqrt(max(.2,s)));n=normalize(n-d*dot(n,d)*(1.-1./max(.3,s*s)));}
  vP=aA.xyz+p*aA.w;vN=n;vC=aC;
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}`,fs:`in vec3 vP;in vec3 vN;flat in vec4 vC;
void main(){
  vec3 v=normalize(cameraPosition-vP),n=normalize(vN);
  vec4 c=bead(n,v,vC.rgb,vC.a,sunlight(vP,n)*canopy(vP));
  c.rgb+=spark(vP,n,vC.rgb*(.2+vC.a));
  o=finish(c,vP,1.);
}`}),6)}begin(){this.n=0}put(e,t,n,r,[i,a,o]=[.86,.95,.97],{vx:s=0,vy:c=0,vz:l=0,stretch:u=1,murk:d=0}={}){this.n>=this.max||this.data.set([e,t,n,r,s,c,l,u,i,a,o,d],this.n++*12)}finish(){this.g.instanceCount=this.n,this.mesh.visible=this.n>0,this.n&&(this.buffer.clearUpdateRanges(),this.buffer.addUpdateRange(0,this.n*12),this.buffer.needsUpdate=!0)}},wc=class{constructor(e=72){this.max=e,this.head=0,this.last=0;let t=[],n=[];for(let e=0;e<8;e++)for(let n=0;n<=60;n++)t.push(n/60,e/7);for(let e=0;e<7;e++)for(let t=0;t<60;t++){let r=e*61+t,i=r+60+1;n.push(r,r+1,i,r+1,i+1,i)}let r=this.g=new D;r.setAttribute(`aQ`,new S(t,2)),r.setIndex(n),this.data=new Float32Array(e*12).fill(-99),this.buffer=new Ee(this.data,12).setUsage(h),[`aA`,`aB`,`aC`].forEach((e,t)=>r.setAttribute(e,new fe(this.buffer,4,t*4))),r.instanceCount=e,this.mesh=xc(r,B({...Sc,side:2,depthWrite:!1,vs:`in vec2 aQ;in vec4 aA,aB,aC;out vec3 vP;out vec3 vN;flat out vec4 vC;out vec3 vQ;flat out vec3 vS;
vec3 wall(float a,float s,float k){
  // the foot runs outwards with the root of time, the wall climbs and falls back
  float size=aB.x,R=size*(.2+.8*sqrt(k)),q=1.-k,H=size*aB.w*3.*k*q*sqrt(q);
  float z=aB.z*40.,lump=1.+.16*sin(a*3.+z)+.1*sin(a*5.-z*1.7);
  float r=R*(1.+.42*s*s*(.35+k)+.035*sin(a*7.+z)*s);
  return vec3(cos(a)*r,H*lump*s,sin(a)*r);
}
void main(){
  float k=(uTime-aA.w)/aB.y;
  gl_Position=vec4(2.,2.,2.,1.);vP=aA.xyz;vN=vec3(0.,1.,0.);vC=aC;vQ=vec3(aQ,k);vS=aB.xzw;
  if(k<=0.||k>=1.)return;
  float a=aQ.x*6.28318;
  vec3 p=wall(a,aQ.y,k),e=wall(a+.04,aQ.y,k)-p,f=wall(a,aQ.y+.04,k)-p;
  vN=normalize(cross(f,e)+vec3(0.,.0001,0.));
  vec4 g=deckAt(aA.xz+p.xz);
  p.y+=max(max(g.x,deckAt(aA.xz).x-50.),g.y<.03?0.:-9999.);
  vP=vec3(aA.x+p.x,p.y+aA.y,aA.z+p.z);
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}`,fs:`in vec3 vP;in vec3 vN;flat in vec4 vC;in vec3 vQ;flat in vec3 vS;
float hash(float p){return fract(sin(p*127.1+vS.y*311.7)*43758.5453);}
float melt(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
void main(){
  // the wall laid out flat, in units of the ground: x along it from the middle of a finger, y up
  float k=vQ.z,late=1.-k,size=vS.x,n=floor(8.+vS.y*5.+size*.05),u=vQ.x*n,id=floor(u);
  float H=size*vS.z*3.*k*late*sqrt(late),L=6.2832*size*(.2+.8*sqrt(k))*(1.+.2*k)/n;
  float x=(fract(u)-.5+.24*(hash(id+.5)-.5))*L,y=vQ.y*H;
  float t=min(size*.034+.5,H*.14+.15),tall=H*mix(.58,.9,hash(id));
  float wob=(texture(uMask,vec2(vQ.x*3.,vS.y+k*.4)).r-.5)*.2;
  // its rim is drawn up into fingers, each with a pearl at its tip
  float wall=y-H*(.44+wob+.2*exp(-x*x/(.05*L*L))),stem=max(abs(x)-t*mix(1.3,.62,clamp(y/tall,0.,1.)),y-tall);
  float d=melt(melt(wall,stem,t*1.8),length(vec2(x,y-tall))-t*1.5,t*.8);
  float cover=clamp(.5-d/max(fwidth(d),.03*t),0.,1.);if(cover<.01)discard;
  vec3 v=normalize(cameraPosition-vP),g=normalize(vN);if(dot(g,v)<0.)g=-g;
  // the rim and the fingers are round and thick, between them hangs a film
  vec3 px=dFdx(vP),py=dFdy(vP),r1=cross(py,g),r2=cross(g,px);
  vec3 out1=(dFdx(d)*r1+dFdy(d)*r2)/max(abs(dot(px,r1)),1e-6)*sign(dot(px,r1));
  float in1=-d/t,rib=exp(-x*x/(.014*L*L))*smoothstep(.1,.45,vQ.y),thick=clamp(smoothstep(2.6,1.3,in1)+.55*rib,0.,1.);
  vec3 b=normalize(g+out1/max(length(out1),1.)*clamp(1.-in1,-.7,1.)*1.5*smoothstep(3.,1.6,in1));
  vec2 q=vec2(vQ.x*n*.32,vQ.y*.5-k*.9)+vS.y*7.;
  vec2 z=texture(uWave,q).rg+texture(uWave,q.yx*2.1+.3).rg-1.;
  g=normalize(g+vec3(z.x,z.y*.4,z.y)*.6);b=normalize(b+vec3(z.x,z.y*.4,z.y)*.22);
  float s=sunlight(vP,g)*canopy(vP),nv=max(dot(g,v),0.),fr=.03+.97*f5(nv);
  vec3 sky=irradiance(vec3(0.,1.,0.))*uEnvK.z,h=normalize(uSun+v);
  vec3 film=envLight(reflect(-v,g),.05)*fr*1.5+uSunCol*s*pow(max(dot(g,h),0.),240.)*9.;
  film+=vC.rgb*(uSunCol*s*(.05+.3*pow(clamp(dot(-g,uSun)*.5+.6,0.,1.),3.))+sky*.12)*(.35+vC.a);
  vec4 c=mix(vec4(film,clamp(.05+vC.a*.42+fr*.7,0.,1.)),bead(b,v,vC.rgb,vC.a,s),thick);
  // small bubbles near its foot are white with light
  float milk=smoothstep(.56,.8,texture(uMask,q*2.3).g)*smoothstep(.75,.1,vQ.y)*.5;
  c=mix(c,vec4(vC.rgb*(uSunCol*s*.5+sky*.7)*.85,.8),milk);
  c.rgb+=spark(vP,b,vC.rgb*.4);
  float gone=smoothstep(k*1.5-.85,k*1.5-.6,texture(uMask,q*.6+3.).r);
  o=finish(c,vP,cover*gone*smoothstep(0.,.05,k)*(1.-smoothstep(.8,1.,k)));
}`}),7)}add(e,t,n,r,{life:i=.55,tall:a=1,color:o=[.86,.95,.97],murk:s=0,lift:c=0,delay:l=0}={}){let u=this.head*12;this.data.set([t,c,n,e+l,r,i,Math.random(),a,...o,s],u),this.head=(this.head+1)%this.max,this.last=Math.max(this.last,e+l+i),this.dirty=!0}flush(e){this.mesh.visible=this.last>e,this.dirty&&(this.dirty=!1,this.buffer.needsUpdate=!0)}clear(){this.last=0,this.data.fill(-99),this.dirty=!0,this.mesh.visible=!1}},Tc=(e,t,n)=>{let r=new j(e,t);return r.frustumCulled=!1,r.matrixAutoUpdate=r.matrixWorldAutoUpdate=!1,r.renderOrder=n,r},Ec={transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205},Dc={vapour:0,water:1,light:2,dirt:3},Oc=class{constructor(e=9e3){this.max=e,this.data=new Float32Array(e*12);let t=this.g=new be;this.buffer=new ue(this.data,12).setUsage(h),[[`aP`,3,0],[`aS`,1,3],[`aU`,2,4],[`aR`,2,6],[`aC`,4,8]].forEach(([e,n,r])=>t.setAttribute(e,new fe(this.buffer,n,r))),this.n=0,this.mesh=Tc(t,B({...Ec,side:2,vs:`in vec3 aP;in float aS;in vec2 aU,aR;in vec4 aC;out vec3 vP;out vec2 vU;flat out float vS;out vec4 vC;flat out vec2 vR;
void main(){vP=aP;vU=aU;vS=aS;vC=aC;vR=aR;gl_Position=projectionMatrix*viewMatrix*vec4(aP,1.);}`,fs:`in vec3 vP;in vec2 vU;flat in float vS;in vec4 vC;flat in vec2 vR;
void main(){
  int k=int(vS+.5);
  float e=clamp(1.-abs(vU.y*2.-1.),0.,1.),ends=smoothstep(0.,.16,vU.x)*smoothstep(1.,.7,vU.x);
  vec3 v=normalize(cameraPosition-vP);
  float sun=sunlight(vP,vec3(0.,1.,0.))*canopy(vP);
  vec3 sky=irradiance(vec3(0.,1.,0.))*uEnvK.z;
  if(k==2){float a=vC.a*e*e*ends*(.6+.8*texture(uMask,vec2(vU.x*.7*vR.y-uTime*1.3+vR.x,.3)).r);o=vec4(vC.rgb*a*uEnvK.w,0.);return;}
  // streaks that run along the way
  float n=texture(uMask,vec2(vU.x*.5*vR.y-uTime*.7+vR.x,vU.y*.36+vR.x*3.)).r,m=texture(uMask,vec2(vU.x*1.3*vR.y-uTime*1.9,vU.y*.9+vR.x)).r;
  if(k==1){
    vec3 N=cross(dFdx(vP),dFdy(vP));N=normalize(N+v*1e-6*(1.+length(N)));if(dot(N,v)<0.)N=-N;
    vec2 w=texture(uWave,vec2(vU.x*vR.y*.6-uTime*1.1,vU.y*.5+vR.x)).rg-.5;
    N=normalize(N+vec3(w.x,w.y*.5,w.y)*1.5);
    float nv=max(dot(N,v),0.),fr=.02+.98*f5(nv);
    // a skin of water shows what is behind it; one sees it by what it mirrors, by the light it gathers, and by its foam
    vec3 H=normalize(uSun+v),r=refract(-v,N,.752);
    float body=smoothstep(0.,.3,e)*ends*smoothstep(.12,.5,e*.8+n*.55),lace=smoothstep(.44,.8,m*.75+n*.45),edge=smoothstep(.42,.04,e)*smoothstep(.0,.05,e);
    float foam=clamp(edge*(.35+lace)+lace*.45*smoothstep(.2,1.,vU.x),0.,1.);
    vec3 c=vC.rgb*(uSunCol*sun*(.05+.9*pow(max(dot(r,uSun),0.),5.))+sky*.14)+envLight(reflect(-v,N),.05)*fr*1.5+uSunCol*sun*pow(max(dot(N,H),0.),420.)*14.;
    c=mix(c,uSunCol*sun*.5+sky*.75,foam);
    float a=vC.a*clamp(.2+fr*.8+foam*.75,0.,1.)*body;
    o=finish(c,vP,1.);o=vec4(o.rgb*a,a);return;
  }
  // where a standing sheet turns its side to the eye it has no edge
  vec3 G=cross(dFdx(vP),dFdy(vP));
  float a=vC.a*pow(e,k==3?.8:1.25)*ends*smoothstep(.22,.8,n*.75+m*.5)*smoothstep(.02,.42,abs(dot(G,v))/(length(G)+1e-9));
  if(a<.004)discard;
  float back=.55+1.2*pow(max(dot(-v,uSun),0.),2.);
  vec3 c=vC.rgb*(uSunCol*sun*back+sky*.9);
  o=finish(c,vP,1.);o=vec4(o.rgb*a,a*(k==3?.95:.7));
}`}),9)}begin(){this.n=0}vertex(e,t,n,r,i,a,o,s){this.data.set([e[0],e[1],e[2],t,n,r,i,a,o[0],o[1],o[2],s],this.n++*12)}ribbon(e,{style:t=`vapour`,color:n=[1,1,1],alpha:r=1,steps:i=18,seed:a=0,len:o=1,fade:s}={}){if(this.n+i*6>this.max||r<.01)return;let c=Dc[t],[l,u]=e(0),d=s?r*s(0):r;for(let t=1;t<=i;t++){let f=t/i,[p,m]=e(f),h=s?r*s(f):r,g=(t-1)/i;this.vertex(l,c,g,0,a,o,n,d),this.vertex(u,c,g,1,a,o,n,d),this.vertex(p,c,f,0,a,o,n,h),this.vertex(u,c,g,1,a,o,n,d),this.vertex(m,c,f,1,a,o,n,h),this.vertex(p,c,f,0,a,o,n,h),l=p,u=m,d=h}}finish(){this.g.setDrawRange(0,this.n),this.mesh.visible=this.n>0,this.n&&(this.buffer.clearUpdateRanges(),this.buffer.addUpdateRange(0,this.n*12),this.buffer.needsUpdate=!0)}},kc={sap:0,eyes:1,dark:2,amber:3,film:4,ring:5,crack:6,pool:7,pit:8},Ac=class{constructor(e=26){this.max=e,this.n=0;let t=[],n=[];for(let e=0;e<15;e++)for(let n=0;n<=48;n++)t.push(n/48,e/14);for(let e=0;e<14;e++)for(let t=0;t<48;t++){let r=e*49+t,i=r+48+1;n.push(r,r+1,i,r+1,i+1,i)}let r=this.g=new D;r.setAttribute(`aQ`,new S(t,2)),r.setIndex(n),this.data=new Float32Array(e*12),this.buffer=new Ee(this.data,12).setUsage(h),[`aA`,`aB`,`aC`].forEach((e,t)=>r.setAttribute(e,new fe(this.buffer,4,t*4))),this.mesh=Tc(r,B({...Ec,side:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8,vs:`in vec2 aQ;in vec4 aA,aB,aC;out vec3 vP;out vec3 vQ;flat out vec4 vA;flat out vec4 vB;flat out vec4 vC;flat out float vH;out vec2 vG;
void main(){
  float a=aQ.x*6.28318;vec2 d=vec2(cos(a),sin(a))*aQ.y;
  vec2 p=aA.xy+d*aA.z;vec4 f=deckAt(p);vH=deckAt(aA.xy).x;
  vQ=vec3(d,aQ.y);vA=aA;vB=aB;vC=aC;vG=f.zw;
  vP=vec3(p.x,max(f.x,f.y<.03?0.:-9999.)+1.4+ridgeUp(p,f.x,4.4),p.y);
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}`,fs:`in vec3 vP;in vec3 vQ;flat in vec4 vA;flat in vec4 vB;flat in vec4 vC;flat in float vH;in vec2 vG;
// aB: kind, age, share of life 0..1, seed
// what is wet does not climb a bank: its shore bends round everything that stands higher than its middle
float climb(float free,float step){return max(0.,vP.y-max(vH,0.)-free)/step+1.4*smoothstep(.8,1.7,length(vG));}
float hex(vec2 p,out vec2 id){
  const vec2 s=vec2(1.,1.7320508);
  vec4 c=floor(vec4(p,p-vec2(.5,1.))/s.xyxy)+.5,h=vec4(p-c.xy*s,p-(c.zw+.5)*s);
  vec2 q=dot(h.xy,h.xy)<dot(h.zw,h.zw)?h.xy:h.zw;id=dot(h.xy,h.xy)<dot(h.zw,h.zw)?c.xy:c.zw+.5;
  q=abs(q);return .5-max(dot(q,s*.5),q.x);
}
vec2 dot2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}
// how far to the next cleft, which way it lies, and a number for the plate
vec4 plates(vec2 p){
  vec2 c=floor(p),f=fract(p),near=vec2(0.),cell=vec2(0.),way=vec2(1.,0.);float d=9.,e=9.;
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(i,j),r=g+dot2(c+g)-f;float q=dot(r,r);if(q<d){d=q;near=r;cell=g;}}
  for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){vec2 g=cell+vec2(i,j),r=g+dot2(c+g)-f,k=r-near;float q=dot(k,k);if(q>1e-5){k/=sqrt(q);q=dot(.5*(near+r),k);if(q<e){e=q;way=k;}}}
  return vec4(e,way,dot2(c+cell+41.).x);
}
void main(){
  if(overHole(vP.xz))discard;
  int k=int(vB.x+.5);
  float r=vQ.z,t=vB.y,l=vB.z;
  vec3 v=normalize(cameraPosition-vP),n=normalize(vec3(vG.x,1.,vG.y));
  float sun=sunlight(vP,n)*canopy(vP);
  vec2 p=vP.xz;
  float m=texture(uMask,p*.0035+vB.w).r,m2=texture(uMask,p*.011-vB.w).r;
  if(k==0){
    // sap that wells up: clear and red gold, deep in the middle, a high gloss over slow folds
    float e=r+(m-.5)*.42+(m2-.5)*.1+climb(8.,24.),cover=smoothstep(.93,.89,e),deep=smoothstep(.93,.25,e);
    vec2 w=texture(uWave,p*.0014+t*vec2(.01,-.007)).rg+texture(uWave,p.yx*.0031-t*vec2(.009,.012)).rg-1.;
    // it stands proud of the ground, so its edge is round
    vec2 out1=vQ.xy/max(r,.05)*smoothstep(.78,.93,e)*1.1;
    vec3 N=normalize(n+vec3(w.x*.13+out1.x,0.,w.y*.13+out1.y)),h=normalize(uSun+v);
    float nv=max(dot(N,v),.03),fr=.04+.96*f5(nv);
    vec3 thin=vC.rgb,thick=vC.rgb*vec3(.36,.2,.12),tint=mix(thin,thick,clamp(deep*(.62+.6*m2)+(w.x+w.y)*.16,0.,1.));
    vec3 sky=irradiance(vec3(0.,1.,0.))*uEnvK.z;
    float glow=pow(clamp(dot(-N,uSun)*.5+.62,0.,1.),4.);
    // light gathered by the folds
    float net1=min(texture(uWave,p*.0036+t*.012).b,texture(uWave,p.yx*.0047-t*.015).b);
    vec3 c=tint*(uSunCol*sun*(.3+.9*glow+net1*net1*.8)+sky*.42);
    float a=mix(.6,.96,deep);
    vec3 top=envLight(reflect(-v,N),.05)*fr*mix(vec3(1.),vC.rgb,.35)*1.05+uSunCol*sun*(pow(max(dot(N,h),0.),420.)*18.+pow(max(dot(N,h),0.),60.)*.12);
    o=finish(vec4(c*a+top,a),vP,cover*vC.a);return;
  }
  if(k==1){
    // A look that goes over the ground: a soft front of light, and behind it glints here and there, as thousands
    // of small lenses throw them, with a breath of the colours that thin layers make.
    float wave=fract(t*.38),front=exp(-pow(abs(r-wave)*7.,2.))*(1.-wave*.6)*(.55+.9*m);
    vec3 c=mix(vec3(1.,.93,.8),vC.rgb,.45)*front*.42;
    for(int i=0;i<3;i++){
      float u=i==0?46.:i==1?31.:67.;
      vec2 q=p/u+float(i)*17.3+vec2(m2,m)*.6,cell=floor(q);
      vec3 h=fract(sin(vec3(dot(cell,vec2(127.1,311.7)),dot(cell,vec2(269.5,183.3)),dot(cell,vec2(419.2,371.9))))*43758.5453);
      vec2 d=fract(q)-.3-.4*h.xy;
      float size=mix(.05,.17,h.z*h.z),l=length(d),spot=exp(-l*l/(size*size))+.25*exp(-l*l/(size*size*7.));
      float tw=pow(max(0.,.5+.5*sin(t*(2.+2.*h.x)+h.y*40.)),5.)*step(.45,h.x);
      vec3 film=.5+.5*cos(6.283*(h.z+r*.6+t*.05+vec3(0.,.33,.62)));
      c+=mix(vec3(1.,.95,.84),vC.rgb*(film*1.5+.25),.5)*spot*tw*(front*2.2+.42);
    }
    o=vec4(c*vC.a*smoothstep(1.,.86,r)*uEnvK.w*1.5,0.);return;
  }
  if(k==2){float a=vC.a*smoothstep(1.,.35,r);o=vec4(vec3(0.),a);return;}
  if(k==3){
    // sunlight gathered by the resin above
    float c1=texture(uWave,p*.0042+t*vec2(.012,.008)).b,c2=texture(uWave,p.yx*.0051-t*vec2(.01,.014)).b,q=min(c1,c2);
    float a=vC.a*(q*q*5.+.18)*smoothstep(1.,.9,r)*(.55+.45*sun);
    float ring=exp(-pow(abs(r-.965)*42.,2.));
    o=vec4(vC.rgb*(a+ring*vC.a*1.1)*uEnvK.w,ring*.25*vC.a);return;
  }
  if(k==4){
    // acid on the ground: a thin film with the rings of the drops, and froth where it eats
    float e=r+(m-.5)*.34+climb(12.,34.),cover=smoothstep(1.,.82,e)*smoothstep(.2,.42,m*.6+m2*.4);
    vec2 w=(texture(uWave,p*.0061+t*.02).rg-.5)*.3+rings(p,1.)*.9;
    vec3 N=normalize(n+vec3(-w.x,0.,-w.y)),h=normalize(uSun+v),sky=irradiance(vec3(0.,1.,0.))*uEnvK.z;
    float nv=max(dot(N,v),.03),fr=.03+.97*f5(nv);
    float cell=texture(uMask,p*.0213+t*.004).r,fizz=smoothstep(.62,.82,cell*.7+m2*.35)*(.7+.3*sin(t*5.+m*30.));
    vec3 c=vC.rgb*(uSunCol*sun*.17+sky*.3)*.5+min(envLight(reflect(-v,N),.06)*fr*1.9,.6)+uSunCol*sun*pow(max(dot(N,h),0.),900.)*7.;
    c+=mix(vC.rgb,vec3(1.),.7)*(uSunCol*sun*.4+sky*.8)*fizz*.4;
    o=finish(vec4(c,clamp(.4+fr*.6+fizz*.3,0.,1.)),vP,cover*vC.a);return;
  }
  if(k==5){float a=vC.a*exp(-pow(abs(r-.94)*34.,2.))*(.55+.6*m2);o=vec4(vC.rgb*a*uEnvK.w,a*.1);return;}
  if(k==7){
    // water that has not yet run off: clear at its shore, darker where it stands deeper; small waves, the rings
    // of the drops that still fall, a broken line of froth
    float e=r+(m-.5)*.2+(m2-.5)*.07+climb(4.,15.),cover=smoothstep(.985,.955,e),deep=smoothstep(.98,.5,e);
    vec2 w=(texture(uWave,p*.0031+t*vec2(.03,.02)).rg+texture(uWave,p.yx*.0069-t*vec2(.04,.03)).rg-1.)*.42;
    vec2 q=rings(p,1.);
    float swell=sin(r*26.-t*9.)*exp(-t*1.2)*smoothstep(0.,.2,r);w+=vQ.xy/max(r,.05)*swell*.7;
    vec3 N=normalize(vec3(-w.x-q.x,1.,-w.y-q.y)+vec3(n.x,0.,n.z)*.5);
    float nv=max(dot(N,v),.03),fr=.02+.98*f5(nv);vec3 h=normalize(uSun+v),sky=irradiance(vec3(0.,1.,0.))*uEnvK.z;
    vec3 c=envLight(reflect(-v,N),.05)*fr*1.8+uSunCol*sun*(pow(max(dot(N,h),0.),1500.)*26.+pow(max(dot(N,h),0.),90.)*.1);
    // light that the waves gather on the ground below
    float net1=min(texture(uWave,p*.0042+t*vec2(.02,.013)).b,texture(uWave,p.yx*.0051-t*vec2(.017,.02)).b);
    c+=vC.rgb*uSunCol*sun*net1*net1*1.1*deep;
    c+=uWaterC*(uSunCol*.35*sun+sky)*deep*.8;
    float lace=smoothstep(.46,.76,texture(uMask,p*.0171+t*.004).r*.6+texture(uMask,p*.0066-t*.004).r*.5);
    float froth=smoothstep(.1,.0,abs(e-.92))*lace*.6+smoothstep(.5,1.1,swell+m2*.5)*exp(-t*1.6)*(.12+.5*lace);
    c+=(uSunCol*sun*.6+sky)*froth*.6;
    float a=clamp(mix(.1,.46,deep)+fr*.8+froth*.55,0.,1.);
    o=finish(vec4(c,a),vP,cover*vC.a);return;
  }
  if(k==8){
    // the funnel of an ant lion: the eye looks down into a cone of sifted soil, deeper than the ground is really cut
    const float R=.8,D=.66;
    float px=length(fwidth(vQ.xy));
    float g1=texture(uMask,p*.031+vB.w).r,g2=texture(uMask,p*.083-vB.w).r,e=r+(m-.5)*.16+(m2-.5)*.05,grit=.72+.34*g1+.32*g2;
    vec2 q=vQ.xy*e/max(r,.02);
    vec3 N=n;float ao=1.,lamp=1.,a=1.;
    vec3 c=vC.rgb*grit;
    if(e<R){
      vec2 go=-v.xz/max(v.y,.3);
      float lo=0.,hi=D;
      for(int i=0;i<9;i++){float y=.5*(lo+hi);if(D*(1.-length(q+go*y)/R)>y)lo=y;else hi=y;}
      vec2 w=q+go*hi;float b=length(w);vec2 way=w/max(b,.02);
      // sand that slid lies in tongues, the bottom is round
      float steep=D/R*smoothstep(.0,.16,b)*smoothstep(R+.03,R-.16,b)*(1.+.5*(m2-.5));
      N=normalize(vec3(-way.x*steep+(g1-.5)*.5,1.,-way.y*steep+(g2-.5)*.5));
      ao=mix(.24,.95,smoothstep(.02,R,b));
      vec2 up=uSun.xz/max(uSun.y,.2);
      for(int i=1;i<7;i++){float h=hi*float(i)/6.,wall=D*max(0.,1.-length(w+up*h)/R);lamp=min(lamp,smoothstep(-.05,.02,wall-(hi-h)));}
      c*=mix(.62,1.,smoothstep(.0,.5,b));
      // the tips of the jaws that wait below
      float jaw=min(abs(length(w-vec2(.07,.03))-.085)+step(w.y,.0),abs(length(w-vec2(-.07,.03))-.085)+step(w.y,.0));
      c=mix(c,vec3(.03,.012,.006),smoothstep(.02+px,max(.012,.02-px),jaw)*min(1.,.03/px)*(1.-l));
    }else{
      // the crumbs it threw out lie round the edge
      float bank=smoothstep(1.,.84,e+(g2-.5)*.16);
      N=normalize(n+vec3(vQ.x,0.,vQ.y)*.55*bank+vec3(g1-.5,0.,g2-.5)*.7);
      a=bank*(.35+.65*smoothstep(.35,.65,g2+bank*.4));
    }
    c*=uSunCol*sun*lamp*max(dot(N,uSun),0.)+irradiance(N)*uEnvK.z*ao;
    a*=vC.a;o=finish(c,vP,1.);o=vec4(o.rgb*a,a);return;
  }
  // ground torn open: plates of dry soil of every size, wide clefts where the blow fell, hair cracks at the rim
  vec2 q=vQ.xy*2.7+(vec2(m,texture(uMask,p*.0035+vec2(.37,.81)-vB.w).r)-.5)*1.3+(vec2(m2,texture(uMask,p*.011+.53+vB.w).r)-.5)*.3+vB.w*31.;
  vec4 c1=plates(q),c2=plates(q*2.4+7.);
  float far=r+(m-.5)*.6,w1=.1*smoothstep(1.,.1,far)*(1.-l*.6),w2=.11*smoothstep(.7,.05,far)*(1.-l*.8)*step(.4,c1.w);
  float f1=fwidth(c1.x)+1e-4,f2=fwidth(c2.x)+1e-4,edge=smoothstep(1.,.9,r);
  float o1=clamp((w1-c1.x)/max(f1,w1*.4),0.,1.)*min(1.,w1/f1),o2=clamp((w2-c2.x)/max(f2,w2*.5),0.,1.)*min(1.,w2/f2)*.85;
  float open=max(o1,o2)*edge;
  // the wall of a plate that looks to the sun is lit, its neighbour lies in shadow
  vec2 to=normalize(uSun.xz);
  float wall=clamp((w1*2.1-c1.x)/max(w1*1.1,f1),0.,1.)*min(1.,w1/f1)*edge*(1.-open),face=dot(c1.yz,to);
  float plate=.24*smoothstep(.85,.1,far)*edge;
  float a=clamp(open*.94+wall*.42+plate,0.,1.)*vC.a;
  vec3 soil=vC.rgb*(uSunCol*sun+irradiance(n)*uEnvK.z)*(.74+.6*c1.w+wall*face*.9);
  vec3 c=mix(soil,soil*.05,open);
  o=finish(c,vP,1.);o=vec4(o.rgb*a,a);
}`}),.8)}begin(){this.n=0}put(e,t,n,r,i,a,{age:o=0,share:s=0,seed:c=0}={}){this.n>=this.max||a<.01||this.data.set([t,n,r,0,kc[e],o,s,c,...i,a],this.n++*12)}finish(){this.g.instanceCount=this.n,this.mesh.visible=this.n>0,this.n&&(this.buffer.clearUpdateRanges(),this.buffer.addUpdateRange(0,this.n*12),this.buffer.needsUpdate=!0)}},jc=class{constructor(e=4){this.max=e,this.n=0;let t=new de(1,56,18,0,Math.PI*2,0,Math.PI/2),n=this.g=new D;n.setAttribute(`aP`,t.attributes.position),n.setIndex(t.index),this.a=new C(new Float32Array(e*4),4).setUsage(h),this.b=new C(new Float32Array(e*4),4).setUsage(h),n.setAttribute(`aA`,this.a),n.setAttribute(`aB`,this.b),this.mesh=Tc(n,B({...Ec,side:2,vs:`in vec3 aP;in vec4 aA,aB;out vec3 vP;out vec3 vN;out vec3 vL;flat out vec4 vB;
void main(){vL=aP;vB=aB;vN=normalize(vec3(aP.x,aP.y*1.5,aP.z));vP=aA.xyz+aP*vec3(aA.w,aA.w*aB.x,aA.w);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,fs:`in vec3 vP;in vec3 vN;in vec3 vL;flat in vec4 vB;
void main(){
  // vB: height, strength, age, blow
  vec3 v=normalize(cameraPosition-vP),n=normalize(vN);float inner=dot(n,v)<0.?1.:0.;if(inner>.5)n=-n;
  vec2 u=vL.xz*(1.35-.45*vL.y)+vL.yy*.3;
  float a1=texture(uMask,u*.13+vB.z*.012).r,a2=texture(uMask,u*.37-vB.z*.02).r,f=a1*.65+a2*.35;
  vec2 w=texture(uWave,u*.17+vB.z*.012).rg+texture(uWave,u.yx*.41-vB.z*.016).rg*.5-.75;
  n=normalize(n+vec3(w.x,0.,w.y)*.34);
  float nv=max(abs(dot(n,v)),.02),fr=pow(clamp(1.-nv,0.,1.),2.6),sun=canopy(vP);
  // flow lines and small bubbles, as in old amber
  float flow=smoothstep(.02,.0,abs(f-.5))*.5+smoothstep(.02,.0,abs(f-.62))*.35;
  float bubble=smoothstep(.8,.9,texture(uMask,u*1.9+.3).g);
  vec3 amber=mix(vec3(1.,.42,.06),vec3(1.,.66,.2),f),h=normalize(uSun+v);
  vec3 c=amber*(uSunCol*sun*(.18+.5*pow(max(dot(-v,uSun),0.),2.))+irradiance(-v)*uEnvK.z*.5)*(.5+fr*2.);
  c+=envLight(reflect(-v,n),.06)*(.04+.96*f5(nv))*1.4+uSunCol*sun*pow(max(dot(n,h),0.),340.)*7.;
  c+=amber*flow*.5+amber*vB.w*2.;
  float foot=smoothstep(.0,.12,vL.y),a=clamp(.07+fr*.75+flow*.16+bubble*.1+vB.w*.2,0.,.9)*vB.y*mix(1.,.45,inner);
  a*=mix(.6,1.,foot);
  o=finish(c,vP,1.);o=vec4(o.rgb*a,a*.8);
}`}),6.5)}begin(){this.n=0}put(e,t,n,r,i,a,o,s=0){this.n>=this.max||(this.a.setXYZW(this.n,e,t,n,r),this.b.setXYZW(this.n++,i,a,o,s))}finish(){this.g.instanceCount=this.n,this.mesh.visible=this.n>0,this.a.needsUpdate=this.b.needsUpdate=!0}},Mc=class{constructor(e=48){this.max=e,this.n=0;let t=this.g=new D;t.setAttribute(`aQ`,new S([-1,-1,1,-1,1,1,-1,1],2)),t.setIndex([0,1,2,0,2,3]),this.a=new C(new Float32Array(e*4),4).setUsage(h),this.b=new C(new Float32Array(e*4),4).setUsage(h),t.setAttribute(`aA`,this.a),t.setAttribute(`aB`,this.b),this.scene=new le,this.scene.matrixWorldAutoUpdate=!1,this.mesh=Tc(t,B({transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:201,vs:`in vec2 aQ;in vec4 aA,aB;out vec2 vQ;flat out vec4 vB;
void main(){
  vQ=aQ;vB=aB;
  vec3 x=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),y=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
  // flat: a wave that runs over the ground
  if(aB.x>.5&&aB.x<1.5){x=vec3(1.,0.,0.);y=vec3(0.,0.,1.);}
  gl_Position=projectionMatrix*viewMatrix*vec4(aA.xyz+(x*aQ.x+y*aQ.y)*aA.w,1.);
  // never so strong that the picture folds over itself in a narrow ring
  float size=projectionMatrix[1][1]*aA.w/max(1.,(projectionMatrix*viewMatrix*vec4(aA.xyz,1.)).w);
  if(aB.x<1.5)vB.y=min(vB.y,.6*size*(aB.x>.5?abs(normalize(cameraPosition-aA.xyz).y):1.));
}`,fs:`in vec2 vQ;flat in vec4 vB;
void main(){
  float r=length(vQ);if(r>1.)discard;
  vec2 d=vQ/max(r,.01),s;
  if(vB.x<1.5){float w=(r-.84)*13.;s=d*exp(-w*w)*w*vB.y*2.2;}
  else{vec2 q=vQ*.22+vB.z;s=(texture(uWave,q+uTime*vec2(.05,-.34)).rg+texture(uWave,q.yx*1.7+uTime*vec2(-.07,.41)).rg-1.)*vB.y*smoothstep(1.,.35,r);}
  s=vec2(dot(vec2(dFdx(vQ.x),dFdx(vQ.y)),s),dot(vec2(dFdy(vQ.x),dFdy(vQ.y)),s))/max(length(dFdx(vQ))+length(dFdy(vQ)),1e-5)*2.;
  o=vec4(s,0.,1.);
}`}),0),this.scene.add(this.mesh)}begin(){this.n=0}put(e,t,n,r,i,a,o=0){this.n>=this.max||a<.01||(this.a.setXYZW(this.n,t,n,r,i),this.b.setXYZW(this.n++,e,a,o,0))}finish(){return this.g.instanceCount=this.n,this.a.needsUpdate=this.b.needsUpdate=!0,this.n>0}},{cos:Nc,sin:Pc,hypot:Fc,PI:Ic}=Math,Lc=2*Ic,H=(e,t)=>e+(t-e)*Math.random(),Rc=e=>Math.min(1,Math.max(0,e)),zc=e=>1-(1-Rc(e))**3,Bc={"blue-flame":{light:[.22,.6,1],spark:[.7,2.6,6.4],core:[.5,1.9,5.2],mist:[.62,.84,1],smoke:[.4,.46,.56],drop:[.5,.84,1],burn:[.1,.62,3.4]}},Vc=new WeakMap,Hc=(e,t)=>Vc.get(e)??(Vc.set(e,t=t()),t);function Uc(e,t,...n){let r=Hc(e,()=>({t:-1})),i=n.some(e=>r.t<e&&t>=e);return r.t=t,i}function Wc(e,t,n,r,i,a,o){for(let s=e.some(a);s>0;s--){let a=i+H(-.7,.7),s=o*H(.3,1);e.h.debris.chip(`pebble`,t+H(-8,8),n+H(-6,8),r+H(-8,8),H(1.3,4.2),Nc(a)*s,H(60,250),Pc(a)*s,{life:H(.9,1.7),tint:[.5,4.4,2.4].map(e=>e*H(.7,1.4)),stretch:H(.35,.8),spin:18})}e.sparks(t,n,r,a*1.3,{dir:i,cone:.7,speed:o*1.2,color:[.9,4.2,2.2],size:1.2,life:.32})}function Gc(e,t,n,{life:r=.09,width:i=1.1,color:a=[2.2,5.2,7.5],kink:o=.16,delay:s=0}={}){let c=Fc(n[0]-t[0],n[1]-t[1],n[2]-t[2]),l=Array.from({length:10},(e,r)=>{let i=r/9,a=r&&r<9?c*o:0;return t.map((e,t)=>e+(n[t]-e)*i+H(-a,a))}),u=e=>{let t=Math.min(8.9999,e*9),n=Math.floor(t);return l[n].map((e,r)=>e+(l[n+1][r]-e)*(t-n))};e.later(r,t=>{let[n,r,o]=u(.5),s=(1-t)*(.6+.4*Pc(t*60));for(let[t,r]of[[i,1],[i*4.5,.2]])e.veil.ribbon(e=>{let[n,r,i]=u(e);return[[n,r-t,i],[n,r+t,i]]},{style:`light`,color:a,alpha:s*r,steps:18,seed:n*.01});e.light(n,r,o,[.45,.8,1],2.4*s)},s)}var Kc=[[4.2,.4,1.1],[4.4,2.1,.35],[.35,1.7,4.4],[.6,3.4,.6],[2.2,.5,4.2]];function qc(e,t,n,r,i=1){let a=Kc[Math.floor(Math.random()*Kc.length)];for(let o=e.some(86);o>0;o--){let o=H(0,Lc),s=H(-1,1),c=Math.sqrt(1-s*s),l=340*i*H(.12,1)**.45;e.motes.add(`spark`,e.now,t,n,r,Nc(o)*c*l,s*l+40,Pc(o)*c*l,{life:H(.5,1.25),s0:2.5,s1:.6,drag:3.4,fall:150,color:Math.random()<.14?[3.4,2.9,2]:a,stretch:.25})}e.motes.add(`glow`,e.now,t,n,r,0,0,0,{life:.16,s0:30*i,s1:60*i,color:a.map(e=>e*.3)}),e.dust(t,r,3,{r:10,speed:40,up:20,size:60,life:1.3,alpha:.14,y:n-e.floor(t,r),color:[.66,.64,.62]}),e.flash(t,n,r,a.map(e=>e/4.4),5,.34),e.shock(t,n,r,80*i,.2,.7,!1)}var Jc=(e,t,n,r)=>[e.x+Nc(t.angle)*n-Pc(t.angle)*r,e.y+Pc(t.angle)*n+Nc(t.angle)*r],Yc={"jade-emperor"(e,t,n,r){if(!n)return;let i=n.elapsed/n.duration,a=n.range||90,o=e.floor(t.x,t.y);if(n.m.kind===`arc`&&i>.23&&i<.62){let s=-1.73+2.71*zc((i-.21)/.41);for(let[i,c,l,u]of[[s+.42,1.02,38,1],[.1-s,.86,22,-1]]){let s=n.angle+i;Wc(e,t.x+Nc(s)*a*c*.9,o+l,t.y+Pc(s)*a*c*.9,s+u*Ic/2,r*130,300)}}else if(n.m.kind===`grab`&&Uc(n,i,.4)){let[r,i]=Jc(t,n,a*.8,0);Wc(e,r,o+22,i,n.angle,16,280)}},"obsidian-titan"(e,t){let n=Hc(t,()=>({gait:t.gait,way:0,foot:1}));if(n.way+=Math.abs(t.gait-n.gait),n.gait=t.gait,n.way<1.05||t.perch||t.respawn)return;n.way=0,n.foot=-n.foot;let r=t.angle+n.foot*.9,i=t.x+Nc(r)*30,a=t.y+Pc(r)*30;if(e.shock(i,e.floor(i,a)+4,a,118,.3,.75),e.ring(i,a,58,9,{life:.8,size:34,alpha:.38}),e.wet(i,a))return e.h.ripple(i,a,1.1);for(let t=0;t<3;t++)e.crumbs(i+H(-60,60),a+H(-60,60),5,{r:36,speed:14,up:120,size:2.2});e.later(1.2,t=>e.prints.put(`crack`,i,a,40,e.soil,.6*(1-t),{share:t,seed:i*.013})),e.glows(i,e.floor(i,a)+3,a,2,{r:34,lift:46,color:[1.1,.75,2.6],size:2.6,life:1})},"thunder-queen"(e,t,n,r){let{position:i}=e.h.actors[t.index].root,a=!!n;if(Math.random()<r*(a?26:5)){let n=Math.random()<.5?1:-1,r=(e,n,r)=>[i.x+Nc(t.angle)*n-Pc(t.angle)*e,i.y+r,i.z+Pc(t.angle)*n+Nc(t.angle)*e];Gc(e,r(n*H(6,14),H(2,10),12),r(n*H(46,66),H(-22,0),H(8,24))),Math.random()<.35&&Gc(e,r(H(-8,8),0,12),[i.x+H(-46,46),e.floor(i.x,i.z)+1,i.z+H(-46,46)],{width:.9})}if(!a)return;let o=n.elapsed/n.duration;if(n.m.kind!==`venom`&&n.m.kind!==`dive`||!Uc(n,o,n.m.kind===`dive`?.62:.38))return;let[s,c]=Jc(t,n,n.m.kind===`dive`?14:(n.range||90)*.92,0),l=e.floor(s,c);e.flash(s,l+34,c,[.6,.85,1],10,.22),e.sparks(s,l+34,c,40,{dir:n.angle,cone:1.5,speed:480,color:[1.6,4.4,7],size:1.6,life:.34});for(let t=0;t<7;t++){let t=H(0,Lc),n=H(60,130),r=[s+Nc(t)*n,0,c+Pc(t)*n];r[1]=e.floor(r[0],r[2])+2,Gc(e,[s,l+32,c],r,{life:H(.1,.24),width:1.5,delay:H(0,.1)})}},sprinter(e,t,n,r){let i=Hc(t,()=>({x:t.x,y:t.y,v:0})),a=Fc(t.x-i.x,t.y-i.y);a<60&&(i.v+=(a/Math.max(r,.004)-i.v)*(1-Math.exp(-r*9)));let o=Math.atan2(t.y-i.y,t.x-i.x);a>.01&&(i.e=o),i.x=t.x,i.y=t.y;let s=Rc((i.v-90)/160);if(s<.05||i.e===void 0||t.perch)return;let c=Nc(i.e),l=Pc(i.e),u=e.floor(t.x,t.y);for(let[n,r,i,a]of[[-24,5,120,1.8],[-13,17,150,1.4],[0,26,170,1.6],[12,11,140,1.4],[25,6,115,1.8]])e.veil.ribbon(e=>{let o=26+i*(.5+.5*s)*(1-e),d=t.x-c*o-l*n,f=t.y-l*o+c*n;return[[d,u+r-a,f],[d,u+r+a,f]]},{alpha:.85*s,seed:n*.37,len:3.2,steps:14,color:[.93,.97,1],fade:e=>e**1.3});e.wet(t.x,t.y)||e.dust(t.x-c*24,t.y-l*24,r*26*s,{r:9,speed:60,up:26,size:34,life:.75,alpha:.32,dir:i.e+Ic,cone:.4})},fireworks(e,t,n){if(!n||n.m.kind!==`spray`&&n.m.kind!==`mist`||!Uc(n,n.elapsed/n.duration,.26,.36,.46,.56,.66))return;let r=n.m.kind===`mist`,i=r?H(0,Lc):n.angle+H(-.3,.3),a=(n.range||120)*(r?H(.5,.95):H(.55,1.05)),o=t.x+Nc(i)*a,s=t.y+Pc(i)*a;qc(e,o,e.floor(o,s)+H(48,96),s,H(.75,1.15))}};function Xc(e,t,n){Yc[e.h.actors[t.index]?.worn?.key]?.(e,t,t.action,n)}var Zc=(e,t)=>Bc[e.h.actors[t.index]?.worn?.key],Qc=e=>P(e,0,1),$c=e=>1-(1-Qc(e))**3,el=e=>Qc(e)**2*(3-2*Qc(e)),tl=e=>Math.sin(Math.PI*Qc(e)),U=(e,t)=>e+(t-e)*Math.random(),nl=(e,t)=>e.map(e=>e*t),{cos:W,sin:G,PI:rl}=Math,il=new A(0,1,0),al=new O,ol=new O,sl=new ye,K={water:[.84,.95,.98],sap:[1,.5,.1],acid:[.95,.88,.3],venom:[.98,.84,.36],formic:[.95,.97,.9],blood:[.72,.86,.42]},cl=new Map([[K.sap,.3],[K.acid,.14],[K.venom,.25],[K.formic,.12],[K.blood,.55]]),ll=e=>mt(e)?51:18,ul=class{constructor(e){this.h=e;let{world:t}=e;this.world=t,this.motes=new vc,this.drops=new Cc,this.crowns=new wc,this.veil=new Oc,this.prints=new Ac,this.domes=new jc,this.bends=new Mc,t.scene.add(this.motes.mesh,this.drops.mesh,this.crowns.mesh,this.veil.mesh,this.prints.mesh,this.domes.mesh);let n=t.look.dirt;this.dirt={oak:[.4,.32,.215],bamboo:[.28,.255,.225],rain:[.27,.18,.125]}[t.field.biome],this.dry={oak:1,bamboo:.8,rain:.62}[t.field.biome],this.soil=n.map(e=>e*1.7),this.sand={oak:[.27,.2,.13],bamboo:[.13,.108,.088],rain:[.24,.115,.06]}[t.field.biome],this.marks=new WeakMap,this.timed=[],this.falls=[],this.flights=new Map,this.lights=[],this.q=1,this.now=0}async init(){this.trap=new Xs(await ys(7,1));let e=new Ce,t=new A;for(let{m:n}of this.trap.kits[0].head.parts)for(let[r,i,a]of n.part||[])if(this.trap.joint[r].name.startsWith(`mandible`))for(let r=i;r<i+a;r++){let i=n.index[r]*4;e.expandByPoint(t.set(n.pos[i]*n.scale+n.off[0],n.pos[i+1]*n.scale+n.off[1],n.pos[i+2]*n.scale+n.off[2]))}this.jaws=e.getCenter(new A).multiplyScalar(this.trap.kind.size),this.jawLong=(e.max.x-e.min.x)*this.trap.kind.size,this.trap.view.visible=this.trap.plate.visible=!1,this.world.scene.add(this.trap.view),this.world.shade.liveScene.add(this.trap.plate)}floor(e,t){return this.h.bed(e,t)}wet(e,t){return this.world.map.at(e,t,this.world.map.shore)<.02}mark(e){let t=this.marks.get(e);return t||this.marks.set(e,t={t:-1,seed:Math.random()}),t}pass(e,t,n){return e.t<n&&t>=n}some(e){return e*=this.q,Math.floor(e)+ +(Math.random()<e%1)}later(e,t,n=0){this.timed.push({at:this.now+n,life:e,draw:t})}light(e,t,n,r,i){i>.02&&this.lights.push({x:e,y:t,z:n,color:r,power:i})}flash(e,t,n,r,i,a=.16){this.later(a,a=>this.light(e,t,n,r,i*(1-a)**2))}bend(e,t,n,r,i,a,o){this.bends.put(e,t,n,r,i,a,o)}shock(e,t,n,r,i,a,o=!0){this.later(i,i=>this.bend(+!!o,e,t,n,Math.max(4,r*$c(i)),a*(1-i)**1.4))}dust(e,t,n,{r=8,speed:i=60,up:a=26,size:o=40,life:s=1.1,alpha:c=.6,dir:l,cone:u=rl,y:d=4,color:f=this.dirt,drag:p=3}={}){if(this.wet(e,t)&&f===this.dirt)return this.spill(e,t,n*.6,i);let m=this.floor(e,t);for(let h=this.some(n);h>0;h--){let n=l===void 0?U(0,M):l+U(-u,u),h=U(.35,1),g=U(.78,1.12);this.motes.add(`dust`,this.now,e+W(n)*r*h,m+d+U(0,7),t+G(n)*r*h,W(n)*i*h,a*U(.2,1),G(n)*i*h,{life:s*U(.6,1.1),s0:o*.3,s1:o*U(.75,1.25),drag:p,fall:-3,color:f.map(e=>e*g),alpha:c*(f===this.dirt?this.dry:1),spin:U(-.7,.7)})}}ring(e,t,n,r,{life:i=.9,size:a=46,alpha:o=.55,color:s}={}){if(this.wet(e,t)&&!s)return this.spill(e,t,r*.5,n*1.6);let c=n*2.5,l=this.some(r*.7),u=U(0,M);for(let r=l;r>0;r--){let d=u+(r+U(-.4,.4))/l*M,f=U(.72,1.05),p=U(.8,1.1),m=e+W(d)*n*.3,h=t+G(d)*n*.3;this.motes.add(`dust`,this.now,m,this.floor(m,h)+6,h,W(d)*c*f,U(6,34),G(d)*c*f,{life:i*U(.7,1.1),s0:a*.34,s1:a*U(.8,1.3),drag:3.2,fall:-2,color:(s||this.dirt).map(e=>e*p),alpha:o*(s?1:this.dry),spin:U(-.8,.8),stretch:U(.6,1)})}}crumbs(e,t,n,{speed:r=150,up:i=210,dir:a,cone:o=rl,r:s=8,size:c=2.6,color:l=this.soil,y:u=3}={}){if(this.wet(e,t)&&l===this.soil)return;let d=this.floor(e,t);for(let f=this.some(n);f>0;f--){let n=a===void 0?U(0,M):a+U(-o,o),f=U(.2,1),p=U(.6,1.5);this.motes.add(`crumb`,this.now,e+W(n)*s*f,d+u,t+G(n)*s*f,W(n)*r*f,i*U(.3,1.1),G(n)*r*f,{life:U(.7,1.5),s0:c*U(.4,1.5),drag:.35,fall:620,color:l.map(e=>e*p),spin:U(-14,14)})}}clods(e,t,n,r,{r:i=14,s:a=[4,13]}={}){let o=this.floor(e,t),s=this.world.look.dirt;for(let c=this.some(n);c>0;c--){let n=U(0,M),c=U(.3,1),l=U(1.4,3);this.h.debris.chip(`pebble`,e+W(n)*i*c,o+5,t+G(n)*i*c,U(...a),W(n)*r*c*.7,r*U(.5,1.15),G(n)*r*c*.7,{life:U(1.2,2.4),tint:s.map(e=>e*6*l*.6),stretch:U(.6,1),spin:12})}}leaves(e,t,n,r,{r:i=40,lift:a=1,dir:o,cone:s=rl}={}){for(let c=this.some(n);c>0;c--){let n=o===void 0?U(0,M):o+U(-s,s),c=U(.3,1),l=e+W(n)*i*c,u=t+G(n)*i*c;this.h.debris.chip(`dry`,l,this.floor(l,u)+6,u,U(.16,.42),W(n)*r*c,r*a*U(.4,1),G(n)*r*c,{life:U(1.6,3),spin:7,drag:1.7,fall:190,tint:[2,1.75,1.4].map(e=>e*U(.7,1.2))})}}grass(e,t,n,r,i){for(let a=this.some(n);a>0;a--){let n=i===void 0?U(0,M):i+U(-.8,.8);this.h.debris.chip(`tuft`,e+U(-24,24),this.floor(e,t)+U(6,26),t+U(-24,24),U(8,17),W(n)*r*U(.3,1),r*U(.4,1),G(n)*r*U(.3,1),{life:U(1.1,2.2),spin:9,drag:1.6,fall:240,tint:[.75,.9,.55]})}}spray(e,t,n,r,{dir:i=0,cone:a=rl,speed:o=160,lift:s=120,size:c=2.4,color:l=K.water,life:u=.9,pitch:d}={}){for(let f=this.some(r);f>0;f--){let r=i+U(-a,a),f=U(.25,1);this.motes.add(`drop`,this.now,e,t,n,W(r)*o*f,d===void 0?s*U(.2,1):o*f*d+U(-20,20),G(r)*o*f,{life:u*U(.6,1.2),s0:c*U(.4,1.5),drag:.25,fall:560,color:l,stretch:.2})}}mist(e,t,n,r,{dir:i,cone:a=rl,speed:o=60,lift:s=20,size:c=50,life:l=.9,alpha:u=.5,color:d=[.95,.98,1],r:f=6}={}){for(let p=this.some(r);p>0;p--){let r=i===void 0?U(0,M):i+U(-a,a),p=U(.3,1);this.motes.add(`spray`,this.now,e+W(r)*f*p,t,n+G(r)*f*p,W(r)*o*p,s*U(.2,1.2),G(r)*o*p,{life:l*U(.6,1.1),s0:c*.25,s1:c*U(.8,1.3),drag:2.6,fall:12,color:d,alpha:u,spin:U(-.5,.5)})}}sparks(e,t,n,r,{dir:i=0,cone:a=rl,speed:o=320,color:s=[2.8,1.6,.6],size:c=1.4,life:l=.26}={}){for(let u=this.some(r);u>0;u--){let r=i+U(-a,a),u=.14+.86*Math.random()**1.7,d=U(0,M),f=U(2,24);this.motes.add(`spark`,this.now,e+W(d)*f,t+U(-14,14),n+G(d)*f,W(r)*o*u,o*U(-.25,.75)*u,G(r)*o*u,{life:l*U(.6,1.4),s0:c*U(.8,1.6),s1:c*.4,drag:2.2,fall:420,color:s,stretch:1.8})}}glows(e,t,n,r,{r:i=30,lift:a=30,color:o=[1.6,.9,.25],size:s=5,life:c=1.6}={}){for(let l=this.some(r);l>0;l--){let r=U(0,M),l=Math.sqrt(Math.random());this.motes.add(`glow`,this.now,e+W(r)*i*l,t+U(0,8),n+G(r)*i*l,U(-9,9),a*U(.4,1.2),U(-9,9),{life:c*U(.6,1.2),s0:s*U(.6,1.3),drag:.6,fall:-4,color:o})}}drip(e,t,n,r,i=K.water,a){this.drops.put(e,t,n,r,i,{murk:cl.get(i)||0,...a})}crown(e,t,n,{color:r=K.water,tall:i=1,life:a=.5,drops:o=8,delay:s=0}={}){this.crowns.add(this.now,e,t,n,{color:r,murk:cl.get(r)||0,tall:i,life:a,delay:s});let c=this.some(o),l=this.floor(e,t);for(let a=0;a<c;a++){let o=a/c*M+U(-.2,.2),u=U(.7,1.1);this.motes.add(`drop`,this.now,e+W(o)*n*.4,l+n*.3,t+G(o)*n*.4,W(o)*n*2.1*u,n*4.6*i*U(.6,1),G(o)*n*2.1*u,{life:U(.45,.85),s0:Math.min(5.5,n*U(.03,.08)),drag:.2,fall:560,color:r,stretch:.14,delay:s+.05})}}spill(e,t,n,r){this.crown(e,t,20+r*.12,{drops:n}),this.h.ripple(e,t,.8)}fall(e,t,n,{color:r=K.water,from:i=640,speed:a=760,sour:o=0}={}){this.falls.push({x:e,z:t,r:n,color:r,at:this.now,time:i/a,from:i,speed:a,sour:o,vx:40})}sweep(e,t,n,r,i,a,o,s,c){let l=c.flat??.35;this.veil.ribbon(u=>{let d=r+(i-r)*u,f=o*(c.round?1:tl(u*.86+.07)),p=typeof a==`function`?a(u):a,m=t+s*u;return[[e+W(d)*p,m,n+G(d)*p],[e+W(d)*(p-f*(1-l)),m+f*l,n+G(d)*(p-f*(1-l))]]},c)}frame(e,t,r,i,a){this.now=i,this.dt=a=Math.min(a,.05),this.q=this.h.round?.5:1,this.m=t;for(let e of[this.drops,this.veil,this.prints,this.domes,this.bends])e.begin();this.lights.length=0,this.gust=0;let{sees:o}=this;this.trapOn=null,this.rainfall(t,i,a);for(let e of t.units)!e.respawn&&!e.burrow&&o(e.x,40,e.y,190)&&t.visible(e,t.player.side)&&(e.action&&this.action(e,e.action,a),e.guarding&&this.guard(e),this.steps(e,a),Xc(this,e,a));for(let e of t.zones)this.zone(t,e,a);for(let e of t.haze)this.haze(e,a);for(let e of t.pits)(n(t,e.side)||e.disabled)&&o(e.x,5,e.y,70)&&this.prints.put(`pit`,e.x,e.y,58*P(1-(e.arm-t.age)/.78,.2,1),this.sand,1,{age:t.age,share:+!!e.disabled,seed:e.x*.013%1});this.shots(t,i,a),e.bursts=e.bursts.filter(e=>t.age-e.at<3.2);for(let n of e.bursts)n.caught&&t.age-n.at<1.4&&this.sprung(n,t.age-n.at);for(let t of e.fx)t.type===`spark`&&this.hit(t);if(e.aids?.length){e.aids=e.aids.filter(e=>t.age-e.at<.51&&!e.unit.respawn);for(let t of e.aids)this.aid(t)}r&&!t.player.respawn&&this.gather(t.player,r,a),this.timed=this.timed.filter(e=>{let t=(i-e.at)/e.life;return t<0?!0:t>=1?!1:(e.draw(t,i-e.at),!0)}),this.keepDamp(),this.air(e,t,a),this.showTrap(),this.finish(i,a)}finish(e,t){this.motes.flush(e),this.crowns.flush(e);for(let e of[this.drops,this.veil,this.prints,this.domes])e.finish();this.bent=this.bends.finish()&&this.q>.6,this.lights.sort((e,t)=>t.power-e.power);for(let e=0;e<4;e++){let t=this.lights[e];t?(z.uFlash.value[e].set(t.x,t.y,t.z,t.power),z.uFlashCol.value[e].set(...t.color)):z.uFlash.value[e].w=0}z.uWind.value.x+=(1+.45*this.gust-z.uWind.value.x)*(1-Math.exp(-t*7))}air(e,t,n){let r=t.player;e.orbit||Math.random()>n*9*this.q||this.motes.add(`glow`,this.now,r.x+U(-420,420),this.floor(r.x,r.y)+U(20,190),r.y+U(-420,420),U(-12,12),U(-5,7),U(-12,12),{life:U(4,8),s0:U(1.2,2.6),drag:.1,color:nl([.9,.75,.42],U(.2,.7))})}steps(e,t){let n=this.mark(e),r=e.gait-(n.gait??e.gait);if(n.gait=e.gait,mt(e)){!this.wet(e.x,e.y)&&(e.flightRise||0)<30&&Math.random()<t*5&&this.dust(e.x,e.y,1,{r:30,speed:90,up:8,size:26,life:.7,alpha:.24});return}if(e.wet||e.perch||(n.way=(n.way||0)+Math.abs(r),n.way<.34))return;n.way=0;let i=e.angle+rl+U(-.6,.6);this.dust(e.x+W(i)*24,e.y+G(i)*24,1,{r:6,speed:22,up:9,size:18,life:.6,alpha:.26,dir:i,cone:.6}),[1,2,7].includes(e.id)&&this.crumbs(e.x+W(i)*20,e.y+G(i)*20,1.4,{speed:60,up:80,dir:i,cone:.7,size:1.7})}action(e,t,n){let r=this.mark(t),i=t.elapsed/t.duration,a=t.m.kind,o=t.range||90,{x:s,y:c}=e,l=W(t.angle),u=G(t.angle),d=this.floor(s,c),f=d+ll(e),p=tl((i-.088)/.8)**.61,m=$c((i-.21)/.41),h=p*(.8+.34*(t.charged||0)),g=(e,t)=>[s+l*e-u*t,c+u*e+l*t],_=(...e)=>e.some(e=>this.pass(r,i,e)),{veil:v}=this;if(a===`evade`){_(.05)&&this.dust(s,c,7,{r:18,speed:120,up:24,size:34,dir:t.angle+rl,cone:.9});for(let e of[-1,1])v.ribbon(t=>{let[n,r]=g(20-t*120,e*(16+14*t));return[[n,f+4,r],[n,f+4+13*tl(t),r]]},{alpha:p*.4,seed:r.seed+e,len:2})}else if(a===`arc`){let e=-1.73+2.71*m;for(let[i,a,l,u,f,p,g]of[[e-1.95,e+.42,1.02,22,16,34,1],[1.7-e,-e+.1,.86,48,-26,24,.9]]){let e={seed:r.seed+l,len:3,steps:30,fade:e=>e**1.6};for(let[n,m,_]of[[0,2,1],[14,1.1,.7]])this.sweep(s,d+u+n*.6,c,t.angle+i,t.angle+a,o*l+n,p*m,f,{...e,seed:r.seed+l+n,alpha:h*g*_,color:[.92,1,.92]});this.sweep(s,d+u+2,c,t.angle+i+.5*Math.sign(a-i),t.angle+a,o*l+5,20,f,{...e,style:`light`,alpha:h*g*.8,color:[1.9,2.3,1.5]});let _=t.angle+a,v=s+W(_)*o*l*.92,y=c+G(_)*o*l*.92;if(this.bend(0,v,d+u+f,y,58,.75*h),this.light(v,d+u+f,y,[.85,1,.7],1.3*h),m>.05&&m<.97){let e=_+Math.sign(a-i)*rl/2;this.grass(v,y,n*60*g,290,e),this.dust(v,y,n*110*g,{r:12,speed:170,up:26,size:46,life:.85,alpha:.42,dir:e,cone:.5}),this.crumbs(v,y,n*170*g,{speed:260,up:150,dir:e,cone:.7,size:2.1})}}_(.4)&&(this.leaves(...g(o*.7,0),5,240,{dir:t.angle,cone:1}),this.shock(g(o*.7,0)[0],f,g(o*.7,0)[1],96,.24,.7,!1))}else if(a===`grab`||a===`bite`){let a=.09+(1-el((i-.175)/.244))*.89,l=t.grip&&!t.grip.respawn&&!t.grip.burrow?t.grip:null,u=l?Math.min(o,Math.max(36,N(e,l)-8)):o*(.42+.45*m),p=e.id===5?[.9,1.9,2.3]:e.id===0?[1.7,2.2,1.2]:[2.4,1.8,1];for(let i of[-1,1]){let o={seed:r.seed+i,len:2.4,steps:24,fade:e=>e**1.5};this.sweep(s,f-8,c,t.angle+i*(a+1.35),t.angle+i*a,u+4,44,9,{...o,style:e.id===5?`water`:`vapour`,alpha:h*.95}),this.sweep(s,f-3,c,t.angle+i*(a+.8),t.angle+i*a,u+7,18,7,{...o,style:`light`,alpha:h*.75,color:p});let l=t.angle+i*a;m>.05&&m<.95&&this.crumbs(s+W(l)*u,c+G(l)*u,n*150,{speed:160,up:130,dir:l-i*1.5,cone:.7,size:2})}let[v,y]=g(u,0);if(_(.4)){let n=e.id===8?1.35:1;this.shock(v,f,y,96*n,.24,1.1*n,!1),this.shock(v,d+5,y,120*n,.32,.7*n),this.flash(v,f+6,y,[1,.85,.6],3.4*n,.15),this.ring(v,y,74*n,15,{life:.8,size:42,alpha:.46}),this.crumbs(v,y,30,{speed:210,up:220,size:2.3}),this.clods(v,y,e.id===7||e.id===6?7:3,210,{s:[3,8]}),e.id===0&&this.grass(v,y,6,230),e.id===6&&this.wood(v,f,y,26,t.angle),e.id===5&&(this.spray(v,f,y,64,{speed:260,lift:300,size:3.2,life:1.1}),this.mist(v,f,y,5,{speed:130,lift:60,size:66,alpha:.4}),this.crown(v,y,70,{drops:18,life:.62,tall:1.05})),(e.id===8||e.id===7)&&this.sparks(v,f,y,e.id===8?26:16,{speed:430,color:[3.4,2.1,.9]}),e.id===8&&this.leaves(v,y,5,260)}l&&i>.4&&(this.dust(l.x,l.y,n*60,{r:14,speed:40,up:18,size:28,life:.8,alpha:.4}),this.crumbs(l.x,l.y,n*70,{speed:70,up:90,size:1.8}))}else if(a===`rush`||a===`swoop`||a===`rebound`||a===`dive`){let p=hr(t),y=e.id===5||this.wet(s,c);if(a===`rush`){if(y)for(let e of[-1,1])for(let t=0;t<3;t++){let n=120+46*m-t*14;v.ribbon(r=>{let i=10+t*7+(34+t*15)*r**.75,[a,o]=g(56-r*n,e*i),s=this.floor(a,o),c=tl(r*.86+.12)*(58-t*13)*h*(1+.16*G(r*11+t*2+this.now*14)),[l,u]=g(50-r*n,e*(i+c*.62));return[[a,s+1,o],[l,s+2+c,u]]},{style:`water`,color:K.water,alpha:h,seed:r.seed+e+t,len:2.2,steps:24})}let[i,a]=g(-14,U(-28,28)),o=t.angle+rl,s=e.id===2?1.35:1;if(y){let[e,r]=g(44,U(-20,20));this.spray(e,d+8,r,n*520*h,{dir:t.angle,cone:1.5,speed:260,lift:300,size:3.2,life:1.1}),this.mist(i,d+14,a,n*60*h,{speed:90,lift:60,size:84,alpha:.36}),_(.14,.3,.46,.62)&&(this.crown(...g(34,0),62,{drops:14,life:.62}),this.h.ripple(...g(20,0),1.2))}else{for(let e of[-1,1]){let[r,i]=g(34,e*22);this.dust(r,i,n*60*h,{r:6,speed:150,up:40,size:50,life:.95,alpha:.42,dir:t.angle+e*1.9,cone:.35}),this.crumbs(r,i,n*110*h,{speed:210,up:170,dir:t.angle+e*1.7,cone:.4,size:2.4})}if(this.dust(i,a,n*150*h,{r:14,speed:130,up:95*s,size:74*s,life:1.25,alpha:.5,dir:o,cone:.6}),this.crumbs(i,a,n*330*h,{speed:250,up:330*s,dir:o,cone:.6,size:2.9}),this.clods(i,a,n*34*h*s,260,{s:[3,10*s]}),_(.18,.34,.5,.64)){this.leaves(...g(40,0),4,250,{dir:t.angle,cone:1.4});let[e,n]=g(0,0);this.later(1.1,t=>this.prints.put(`crack`,e,n,46*s,this.soil,.75*(1-t),{share:t,seed:e*.013})),s>1&&this.shock(e,d+5,n,110,.28,.6)}}_(.12)&&this.flash(g(0,0)[0],f,g(0,0)[1],[1,.85,.62],1.6,.2);let[c,l]=g(58,0);this.bend(0,c,f,l,74,.7*h)}else if(a===`swoop`||a===`dive`){for(let e of[-1,1])for(let n=0;n<2;n++)v.ribbon(r=>{let i=t.angle,o=r*9+e*n*rl,[s,c]=g(24-r*290,e*(46+13*W(o)*r)),l=f+p+(a===`dive`?r*130*(1-m*.6):14*r)+13*G(o)*r,u=(5+15*r)*h;return[[s,l,c],[s-G(i)*u*.4,l+u,c+W(i)*u*.4]]},{alpha:h*(n?.45:.8),seed:r.seed+e+n*3,len:3,steps:26,fade:e=>(1-e)**.6});let y=h*tl((i-.12)/.62);if(y>.03)for(let e=0;e<2;e++)v.ribbon(t=>{let n=t*M,r=20+5*e,i=(52+16*e)*(.6+.6*y),a=(e,t)=>[s+l*t-u*W(n)*e,f+p+G(n)*e*.72+4,c+u*t+l*W(n)*e];return[a(r,24-e*12),a(i,-30-e*20)]},{alpha:y*(.4-e*.14),seed:r.seed+9+e,len:4,steps:30});if(this.bend(0,g(36,0)[0],f+p,g(36,0)[1],78,.7*h),f+p<d+110){let[e,r]=g(-20,U(-30,30));this.dust(e,r,n*70*h,{r:16,speed:150,up:30,size:52,life:.9,alpha:.34,dir:t.angle+rl,cone:1.1})}a===`dive`&&_(.6)&&this.slam(...g(30,0),138,e.id),a===`swoop`&&_(.42)&&(this.ring(...g(o*.6,0),104,20,{size:50,life:.95,alpha:.44}),this.leaves(...g(o*.6,0),9,260),this.grass(...g(o*.6,0),5,240),this.shock(g(o*.6,0)[0],f,g(o*.6,0)[1],110,.28,1,!1))}else _(.28)&&this.slam(...g(40,0),118,e.id)}else if(a===`sweep`||a===`wind`){let e=a===`wind`,l=o*(.4+.66*$c(i));for(let n=0;n<(e?7:5);n++){let a=t.angle+n*M/(e?3.5:5)+i*(e?9:7)*(1-.06*n);this.sweep(s,d+7+n*(e?14:8),c,a,a+(e?1.7:1.5),l*(1-n*.075),e?60:34,e?40:14,{alpha:h*(e?.42:.5),seed:r.seed+n,len:3.2,steps:26,flat:e?.55:.3,fade:e=>tl(e*.94+.03)**.8,color:e?[.95,1,1]:[1,.96,.86]})}if(e)this.gust=Math.max(this.gust,9*h);else for(let e of[0,rl])for(let[n,r]of[[13,.55],[4,.9]])this.sweep(s,f+4,c,t.angle+e+i*7-1.1,t.angle+e+i*7,e=>o*(.32+.74*e),n,14,{style:`light`,color:[1.7,1.15,.6],alpha:h*r,seed:e+n,steps:20,fade:e=>e**1.3});if(i>.14&&i<.72){for(let t=this.some(n*(e?190:130));t>0;t--){let n=U(0,M),r=l*U(.45,1),i=e?420:300,a=s+W(n)*r,o=c+G(n)*r,u=this.wet(a,o);u&&t%3==0&&this.spray(a,2,o,2,{dir:n+1.2,cone:.5,speed:i*.8,lift:110,size:1.7}),this.motes.add(`dust`,this.now,a,this.floor(a,o)+5,o,-G(n)*i+W(n)*130,U(16,e?120:70),W(n)*i+G(n)*130,{life:U(.55,1.05),s0:16,s1:U(44,78),drag:2.6,fall:-6,color:u?[.8,.86,.88]:this.dirt,alpha:u?.12:.36*this.dry,spin:1.6})}this.crumbs(s,c,n*160,{r:l*.9,speed:230,up:150,size:2.1})}_(.2,.34,.48,.6)&&(this.ring(s,c,o*(.7+i*.7),e?18:14,{life:.9,size:54,alpha:.42}),this.leaves(s,c,e?15:8,e?390:300,{r:o*.8,lift:e?1.3:1}),this.grass(s,c,e?6:3,250),e||this.wood(s,f,c,4,U(0,M))),_(.24,.5)&&this.shock(s,d+8,c,o*1.35,.5,e?1.2:.8)}else if(a===`lift`||a===`toss`){for(let e of[-1,1])for(let[t,n,i,a]of[[46,`dirt`,.9,0],[34,`vapour`,.6,12],[15,`light`,.6,16]])v.ribbon(n=>{let r=-1.08+m*1.94+1.7*(n-.55),i=Math.cos(r)*(124+a),o=d+16+G(r)*(112+a),s=tl(n)*t,[c,l]=g(i,e*20),[u,f]=g(i-s,e*(20+s*.5));return[[c,Math.max(d,o),l],[u,Math.max(d,o-s*.6),f]]},{style:n,color:n===`dirt`?this.dirt:n===`light`?[2.1,1.7,1.1]:[1,1,1],alpha:h*i,seed:r.seed+e+t,len:2.4,steps:26,fade:e=>e});if(_(.34)){let[e,t]=g(66,0),n=a===`toss`?1.2:1;this.crumbs(e,t,96*n,{speed:150,up:560,r:30,size:3.4}),this.clods(e,t,21*n,420,{r:28,s:[4,15]}),this.dust(e,t,22,{r:28,speed:90,up:260,size:84,life:1.35,alpha:.56,drag:2.2}),this.ring(e,t,96,16,{size:50,life:.9,alpha:.46}),this.leaves(e,t,10,350,{r:36,lift:1.6}),this.grass(e,t,4,330),this.shock(e,f,t,130,.3,1.1,!1),this.shock(e,d+5,t,150,.36,.9),this.flash(e,f+20,t,[1,.82,.55],3.2,.2),this.h.tear(e,t,54,12),this.later(1.8,n=>this.prints.put(`crack`,e,t,74,this.soil,.85*(1-n),{share:n,seed:e*.017}))}}else if(a===`venom`){let e=24+(o-24)*m*(1-el((i-.55)/.4));for(let[t,n,i]of[[24,.8,0],[11,1,4]])v.ribbon(n=>{let[r,i]=g(10+(e-10)*n,0),a=t*(1-n)*tl(n*.8+.2);return[[r,f-5-a,i],[r,f-5+a,i]]},{alpha:h*n,seed:r.seed+i,len:3,color:[1,.93,.7]});v.ribbon(t=>{let[n,r]=g(e-62*(1-t),0),i=4.6*(1-t*.85);return[[n,f-5-i,r],[n,f-5+i,r]]},{style:`light`,color:[4.2,2.5,.7],alpha:h,steps:10});let[a,s]=g(e,0);this.drip(a,f-5,s,4.4*h,K.venom,{vx:l,vz:u,stretch:1.7}),this.light(a,f,s,[1,.68,.2],1.7*h),i>.26&&i<.62&&this.spray(a,f-5,s,n*420,{dir:t.angle,cone:.55,speed:330,lift:150,size:2.9,color:K.venom,life:1}),_(.38)&&(this.mist(a,f,s,12,{dir:t.angle,cone:1.3,speed:230,size:62,life:.7,color:[1,.86,.46],alpha:.3}),this.flash(a,f,s,[1,.7,.2],4.6,.2),this.shock(a,f,s,88,.22,1,!1),this.crown(a,s,42,{color:K.venom,drops:12,life:.55}),this.ring(a,s,66,9,{size:38,life:.7,alpha:.36}),this.crumbs(a,s,16,{speed:200,up:170,dir:t.angle,cone:.9,size:2}))}else(a===`spray`||a===`mist`)&&this.boil(e,t,r,i,n,g,d,o,a===`mist`);r.t=i}boil(e,t,n,r,i,a,o,s,c){if(!(r>.16&&r<.74))return;let l=.55+.45*Math.sign(G(r*95)),u=o+17,d=s/.42,f=Zc(this,e),p=f?.light||[1,.72,.28],m=(e,t,n,r,i,a,o,s,c)=>this.motes.add(`dust`,this.now,e,u,t,W(n)*r,i,G(n)*r,{life:s,s0:a,s1:o,drag:2.7,fall:-42,color:f?.smoke||[.62,.59,.48],alpha:c,spin:U(-1,1)}),h=(e,t,n,r,i,a,o)=>this.motes.add(`flame`,this.now,e,u,t,W(n)*r,i,G(n)*r,{life:o,s0:a*.28,s1:a,drag:2.4,fall:-90,color:f.burn,alpha:.4});if(c){if(f?.burn)for(let t=this.some(i*420);t>0;t--){let t=U(0,M),n=s*U(.05,.75)*Qc(r*2.6);h(e.x+W(t)*n,e.y+G(t)*n,t+U(-.9,.9),d*U(.08,.5),U(60,240),U(15,32),U(.25,.55))}for(let t=this.some(i*(f?130:260)*l);t>0;t--){let t=U(0,M);m(e.x+W(t)*16,e.y+G(t)*16,t,d*U(.5,1.15),U(20,170),10,U(70,128),U(.9,1.7),.24)}this.mist(e.x,u,e.y,i*90,{speed:340,lift:60,size:84,color:f?.mist||[1,.95,.72],alpha:.2}),this.spray(e.x,u,e.y,i*420,{speed:380,lift:330,size:2.7,color:f?.drop||K.acid,life:1.1}),this.sparks(e.x,u,e.y,i*(f?260:90)*l,{speed:420,color:f?.spark||[3.4,2,.6],life:f?.26:.16}),this.bend(2,e.x,u+26,e.y,s*1.05,.95,n.seed),this.light(e.x,u+10,e.y,p,4.2*l),this.pass(n,r,.17)&&(this.shock(e.x,o+6,e.y,s*1.25,.4,1.2),this.ring(e.x,e.y,s*.95,26,{size:62,life:1,alpha:.42}),this.crumbs(e.x,e.y,40,{speed:270,up:220,r:26,size:2.3}),this.leaves(e.x,e.y,7,290));return}let[g,_]=a(26,0);if(f?.burn)for(let e=this.some(i*380);e>0;e--){let e=Math.random();h(g,_,t.angle+U(-.1,.1),d*(.45+1.15*e),U(0,50),13+27*e,U(.28,.5))}for(let e=this.some(i*(f?160:330)*l);e>0;e--){let e=t.angle+U(-.17,.17),n=Math.random();m(g,_,e,d*(.35+1.05*n),U(0,70),5,U(38,58)+52*n,U(.55,1.35),.27)}this.mist(g,u,_,i*150*l,{dir:t.angle,cone:.13,speed:d*1.35,lift:26,size:50,life:.6,color:f?.mist||[1,.93,.66],alpha:.24,r:2}),this.spray(g,u,_,i*640*l,{dir:t.angle,cone:.2,speed:d*1.4,lift:90,size:2.6,color:f?.drop||K.acid,life:.8}),this.sparks(g,u,_,i*(f?420:170)*l,{dir:t.angle,cone:.16,speed:d*1.3,color:f?.spark||[4.4,2.6,.8],life:f?.24:.16});for(let e=0;e<5;e++){let[t,r]=a(40+s*.25*e,0);this.bend(2,t,u+6+e*6,r,30+16*e,1,n.seed+e)}for(let[e,t,r]of[[24,.5,0],[11,.95,3],[4,1,6]])this.veil.ribbon(t=>{let[n,r]=a(22+s*1.05*t,0),i=e*(.16+1.5*t)+1.5;return[[n,u-i*.7,r],[n,u+i,r]]},{alpha:(f?.4:1)*t*l,color:f?.mist||[1,.95,.76],seed:n.seed+e,len:4+r,steps:18,fade:e=>1-e*.85});if(this.veil.ribbon(e=>{let[t,n]=a(20+s*.6*e,0),r=3+6*e;return[[t,u-r,n],[t,u+r,n]]},{style:`light`,alpha:.8*l,color:f?.core||[3.6,2,.6],seed:n.seed,steps:12,fade:e=>(1-e)**2}),this.light(g+W(t.angle)*16,u+6,_+G(t.angle)*16,p,5.5*l),this.light(...(e=>[e[0],u+12,e[1]])(a(s*.75,0)),f?.light||[1,.8,.4],2*l),this.pass(n,r,.3)){let[e,n]=a(s*.8,0);this.ring(e,n,84,16,{size:52,life:.95,alpha:.4}),this.crumbs(e,n,26,{speed:250,up:170,dir:t.angle,cone:1,size:2.2}),this.crown(e,n,46,{color:K.acid,drops:12}),this.leaves(e,n,4,260,{dir:t.angle,cone:1});let r=s*.9;this.later(2.4,e=>{for(let t=0;t<3;t++)this.prints.put(`dark`,...a(r*(.35+.33*t),0),40+12*t,[0,0,0],.4*(1-e))})}}wood(e,t,n,r,i){for(let a=this.some(r);a>0;a--){let r=i+U(-1.4,1.4);this.h.debris.chip(`chip`,e,t,n,U(3,9),W(r)*U(60,220),U(80,260),G(r)*U(60,220),{life:U(1,2),tint:[2.2,1.7,1.15],stretch:.4,spin:16})}this.crumbs(e,n,r*1.5,{speed:190,up:200,color:[.5,.34,.18],y:14,size:1.8})}slam(e,t,n,r){let i=this.floor(e,t);this.wet(e,t)&&(this.crown(e,t,n*.7,{drops:18,life:.7,tall:1.1}),this.spray(e,i+6,t,30,{speed:230,lift:280,size:3})),this.ring(e,t,n,24,{size:52,alpha:.6}),this.crumbs(e,t,40,{speed:220,up:260,size:2.6}),this.clods(e,t,9,240),this.leaves(e,t,6,230,{r:n*.5}),this.shock(e,i+5,t,n*1.3,.34,1),this.flash(e,i+16,t,r===3?[1,.7,.25]:[1,.85,.6],2.6,.18),this.h.tear(e,t,n*.62,10),this.later(1.5,r=>this.prints.put(`crack`,e,t,n*.62,this.soil,.8*(1-r),{share:r,seed:e*.01})),r===3&&this.spray(e,i+12,t,16,{speed:220,lift:160,size:2.4,color:K.venom})}guard(e){let t=Qc(e.brace/kt),n=this.mark(e),r=this.floor(e.x,e.y)+ll(e)-4,i=1-.75*el(t);n.brace<=e.brace||(this.ring(e.x,e.y,74,13,{life:.6,size:30,alpha:.24}),this.crumbs(e.x,e.y,12,{speed:150,up:90,r:30,size:1.7}),this.shock(e.x,r,e.y,96,.26,.6,!1)),n.brace=e.brace;let a=54+8*$c(t*4),o=this.floor(e.x,e.y)+2;for(let[t,r,s]of[[1.2,.27,0],[.95,.22,5]])this.sweep(e.x,o,e.y,e.angle-t,e.angle+t,a+s,62,0,{alpha:i*r,seed:n.seed+s,len:1.6,color:[.9,.96,1],flat:.86,round:1,steps:26,fade:e=>tl(e)});let s=-.7+1.4*el(t);this.sweep(e.x,o+8,e.y,e.angle+s-.6,e.angle+s+.4,a+4,40,0,{style:`light`,color:[1.5,1.9,2.1],alpha:i*.75,flat:.86,round:1,steps:18,fade:e=>tl(e)**2}),this.bend(0,e.x+W(e.angle)*30,r+6,e.y+G(e.angle)*30,68,.42*i)}hit(e){if(this.marks.has(e))return;this.marks.set(e,{t:0});let t=this.floor(e.x,e.y),n=t+(e.lift??24),{big:r,angle:i}=e,a=r?1:e.size>28?.6:.3;if(!this.sees(e.x,30,e.y,120))return;let o=e.x,s=e.y;if(e.kind===`guard`){this.sparks(o,n,s,64,{speed:620,color:[7.5,6,4.2],size:1.8,life:.42}),this.sparks(o,n,s,34,{speed:460,dir:i+rl,cone:1,color:[9,4.6,1.5],life:.48,size:2.2}),this.flash(o,n,s,[.8,1,1.2],7,.2),this.shock(o,n,s,150,.32,1.5,!1),this.shock(o,t+5,s,170,.42,1.1),this.ring(o,s,100,18,{life:.8,size:34,alpha:.34}),this.leaves(o,s,4,200);return}let c=[`spray`,`mist`,`acid`].includes(e.kind),l=e.kind===`pool`||e.source?.id===5&&e.kind===`seed`;this.sparks(o,n,s,9*a,{dir:i,cone:1.1,speed:420,color:r?[3,1.7,.6]:[1.9,1.1,.42],size:.9+.5*a,life:.24}),this.crumbs(o,s,16*a,{dir:i,cone:.9,speed:260,up:190,y:e.lift??24,size:2,color:[.075,.045,.025]}),this.spray(o,n,s,11*a,{dir:i,cone:.8,speed:230,lift:140,size:2,color:c?K.acid:l?K.water:e.kind===`venom`||e.kind===`dive`?K.venom:K.blood}),this.dust(o,s,4*a,{r:10,speed:90,up:40,size:40,life:.7,alpha:.35,y:(e.lift??24)*.7,color:[.46,.39,.29]}),this.flash(o,n,s,[1,.8,.5],1.4+3.6*a,.14),this.shock(o,n,s,50+70*a,.2,.5+.8*a,!1),r&&this.ring(o,s,70,10,{life:.7,size:36,alpha:.4}),l&&this.crown(o,s,34,{drops:9}),c&&this.dust(o,s,3,{r:12,speed:40,up:80,size:40,life:.8,alpha:.12,color:[.6,.6,.46]})}shots(e,t,n){let r=new Set;for(let t of e.shots){r.add(t);let e=t.u.id,i=19+13*G(rl*(t.d/t.a.range))+(mt(t.u)?32*(1-el(t.d/198)):0),a=this.floor(t.x,t.y)+i,o=W(t.angle),s=G(t.angle),c=!this.flights.has(t);if(this.flights.set(t,{x:t.x,y:a,z:t.y,id:e,angle:t.angle}),!this.sees(t.x,30,t.y,60))continue;c&&this.muzzle(t.u,t.angle,e);let{live:l}=this.world,u=e=>[t.x-o*e,a,t.y-s*e],d=(e,n,r,i)=>{al.setFromAxisAngle(il,-t.angle),r&&al.multiply(ol.setFromEuler(sl.set(t.d*r,0,t.d*r*.6)));let o=l.kind(e);o>=0&&l.put(o,t.x,a,t.y,n,al,i)},f=(e,n,r=[1,1,1],i=130)=>{let c=Math.min(t.d+8,i);for(let[i,l]of[[1,0],[.5,2]])this.veil.ribbon(e=>{let r=c*(1-e),i=n*(1+l)*(.25+.75*e);return[[t.x-o*r,a-i,t.y-s*r],[t.x-o*r,a+i,t.y-s*r]]},{alpha:e*i,seed:t.angle+l,len:2.4,steps:12,color:r,fade:e=>e**1.2});this.bend(0,t.x,a,t.y,26+n,.5)},p=(e,r=.3)=>!this.wet(t.x,t.y)&&this.dust(t.x-o*14,t.y-s*14,n*e,{r:6,speed:46,up:24,size:30,life:.7,alpha:r});if(e===0)d(`twig`,34,0,{tint:[1.5,2.4,.9]}),f(.85,7,[.95,1,.9]),p(30);else if(e===1)this.drip(t.x,a,t.y,13,K.sap,{vx:o,vz:s,stretch:1.35}),this.drip(...u(21),6.4,K.sap,{vx:o,vz:s,stretch:1.5}),this.drip(...u(34),3.8,K.sap,{vx:o,vz:s,stretch:1.3}),Math.random()<n*50&&this.spray(...u(26),1,{speed:40,lift:30,size:2.4,color:K.sap,life:.6}),this.light(t.x,a,t.y,[1,.5,.12],1.5),this.bend(0,t.x,a,t.y,34,.5);else if(e===2)d(`acorn`,18,.045),f(.7,9),p(44,.34);else if(e===3)d(`twig`,24,0,{tint:[3,1.7,.5]}),this.drip(t.x+o*20,a,t.y+s*20,5,K.venom,{vx:o,vz:s,stretch:1.6}),this.spray(t.x,a,t.y,n*90,{speed:40,lift:26,size:2.2,color:K.venom,life:.55}),f(.9,6,[1,.88,.55]),this.light(t.x,a,t.y,[1,.68,.2],1.3);else if(e===4){this.bend(0,t.x,a,t.y,58,1.5);for(let e of[1,.72,.46])this.sweep(t.x-o*38*e,a-5,t.y-s*38*e,t.angle-1.25,t.angle+1.25,38*e+12,24,0,{alpha:.95*e,seed:t.angle+e,len:1.5,flat:.5,steps:16});this.sweep(t.x-o*38,a-3,t.y-s*38,t.angle-.9,t.angle+.9,52,8,0,{style:`light`,color:[1.6,2,2.1],alpha:.6,flat:.5,steps:12}),p(70,.36),Math.random()<n*14&&this.leaves(t.x,t.y,1,150,{r:10})}else if(e===5){let e=1+.1*G(t.d*.09);this.drip(t.x,a,t.y,18,K.water,{vx:o,vz:s,stretch:1.12*e}),this.drip(...u(28),7.4,K.water,{vx:o,vz:s,stretch:1.3}),this.drip(...u(44),4,K.water,{vx:o,vz:s,stretch:1.2}),this.spray(...u(20),n*70,{speed:40,lift:30,size:2.4,life:.6}),this.bend(0,t.x,a,t.y,34,.7)}else if(e===6)d(`chip`,22,.02,{tint:[2.1,1.6,1.05],stretch:.35}),f(.75,8),Math.random()<n*26&&this.wood(t.x,a,t.y,1,t.angle+rl);else if(e===7)d(`cone`,21,.035,{tint:[1.2,1.1,1]}),f(.75,11),p(50,.34);else if(e===8){for(let e=0;e<5;e++)this.drip(t.x-o*e*12,a+G(t.d*.05+e)*3.4,t.y-s*e*12+W(t.d*.07+e*2)*3,7.6-e*1.3,K.formic,{vx:o,vz:s,stretch:1.5});this.mist(t.x,a,t.y,n*60,{r:3,speed:14,lift:14,size:30,life:.7,alpha:.3}),this.spray(t.x,a,t.y,n*70,{speed:40,lift:40,size:1.8,color:K.formic,life:.5})}else{let e=Zc(this,t.u),r=e?.drop||K.acid;if(this.drip(t.x,a,t.y,12,r,{vx:o,vz:s,stretch:1.3}),this.drip(...u(20),5.6,r,{vx:o,vz:s,stretch:1.4}),e?.burn)for(let r=this.some(n*90);r>0;r--)this.motes.add(`flame`,this.now,t.x+U(-5,5),a+U(-4,6),t.y+U(-5,5),o*60,U(20,70),s*60,{life:U(.2,.42),s0:13,s1:20,drag:1.6,fall:-80,color:e.burn,alpha:.8});this.dust(t.x,t.y,n*80,{r:5,speed:26,up:40,size:42,life:.95,alpha:.2,y:i,color:[.62,.59,.46]}),this.spray(t.x,a,t.y,n*60,{speed:50,lift:40,size:2,color:r,life:.5}),this.bend(2,t.x-o*16,a+7,t.y-s*16,38,.9,t.angle),this.light(t.x,a,t.y,e?.light||[1,.82,.3],2)}}for(let[e,t]of this.flights)r.has(e)||(this.flights.delete(e),this.sees(t.x,20,t.z,80)&&this.land(t))}muzzle(e,t,n){let r=e.x+W(t)*34,i=e.y+G(t)*34,a=this.floor(e.x,e.y)+ll(e);if(this.shock(r,a,i,56,.17,.8,!1),n===5)this.spray(r,a,i,22,{dir:t,cone:.7,speed:230,lift:110,size:2.6}),this.mist(r,a,i,3,{dir:t,cone:.6,speed:120,size:44,life:.5,alpha:.35});else if(n===1)this.spray(r,a,i,14,{dir:t,cone:.6,speed:190,lift:80,size:2.7,color:K.sap});else if(n===9){let n=Zc(this,e);this.mist(r,a,i,7,{dir:t,cone:.6,speed:170,size:50,life:.6,color:n?.mist||[1,.95,.7],alpha:.32}),this.flash(r,a,i,n?.light||[1,.72,.28],4,.14),this.sparks(r,a,i,12,{dir:t,cone:.5,speed:340,color:n?.spark||[4,2.4,.8],life:.16})}else n===8?this.mist(r,a,i,7,{dir:t,cone:.6,speed:150,size:44,life:.55,alpha:.32}):n===3?this.spray(r,a,i,12,{dir:t,cone:.5,speed:230,lift:60,size:2.3,color:K.venom}):this.ring(e.x,e.y,52,7,{life:.6,size:34,alpha:.32})}land({x:e,y:t,z:n,id:r,angle:i}){let a={1:K.sap,3:K.venom,5:K.water,8:K.formic,9:K.acid}[r];a?(this.crown(e,n,r===5?62:42,{color:a,drops:r===5?20:12,tall:1,life:.56}),this.spray(e,t,n,r===5?38:22,{dir:i,cone:1.8,speed:240,lift:220,size:2.8,color:a}),r===5&&this.mist(e,t,n,4,{speed:110,lift:40,size:56,life:.7,alpha:.34}),(r===9||r===8)&&(this.dust(e,n,9,{r:12,speed:90,up:90,size:56,life:1,alpha:.2,color:[.62,.6,.48]}),this.flash(e,t,n,[1,.8,.35],2.4,.18))):r===6||r===0?(this.wood(e,t,n,r===6?12:4,i),r||this.grass(e,n,5,210)):r===4?this.leaves(e,n,5,240):(this.h.debris.burst([[r===7?`cone`:`nut`,7,11]],e,t,n,1,90,{spread:2}),this.clods(e,n,4,190,{s:[3,7]})),this.ring(e,n,62,10,{life:.75,size:38,alpha:.36}),this.crumbs(e,n,20,{speed:190,up:190,size:2.1}),this.shock(e,t,n,72,.2,.7,!1)}zone(e,t,r){let i=this.mark(t),a=t.life-t.time,o=t.time,s=t.radius,{x:c,y:l}=t,u=this.floor(c,l),d=Math.min(1,o*2.4),f=n(e,t.side),p=this.sees(c,50,l,s+160),m=e=>this.pass(i,a,e);if((t.kind===`acid`||t.kind===`pool`)&&this.wetting(t,a),!p){i.t=a;return}let h=t.kind;if(h===`blade`){let e=$c(a/.35)*d,{live:t}=this.world,n=this.world.scatter.kinds.dry,o=this.world.scatter.kinds.tuft,f=Math.round(46*this.q);for(let r=0;r<f;r++){let u=(r*.7549+i.seed)%1,d=(r*.37+a*(.32+.3*u))%1,f=s*(.2+.72*u*(.45+.55*d))*e,p=r*3.5804+a*(7.4-3.2*u),m=c+W(p)*f,h=l+G(p)*f,g=r%3==0;al.setFromEuler(sl.set(p*1.3+r,p*.7,a*6+r)),t.put(g?o[r%o.length]:n[r%n.length],m,this.floor(m,h)+8+150*d,h,(g?13:.2+.14*u)*tl(d*.92+.06)*e,al,g?{tint:[.75,.95,.5],whole:1}:{tint:[2.6,2.1,1.5],whole:1})}for(let t=0;t<9;t++){let n=t/9,r=t*2.4+a*(8.5-3*n),o=1+.1*G(a*5+t*2);this.sweep(c,u+4+n*104,l,r,r+1.7+.7*G(t*7),r=>s*(.36+.56*n)*e*o*(1+.09*G(r*5+t)),46+20*n,30,{alpha:.4*e,seed:i.seed+t,len:3,steps:20,flat:.75,color:t%2?[.9,.84,.72]:[.97,.98,.95],fade:e=>tl(e)})}for(let t=0;t<3;t++){let n=(a*4.9+t/3)%1,r=Math.floor(a*4.9+t/3)*3+t,i=r*2.399+n*4.4,o=tl(n)**.6*e;this.sweep(c,u+18+r*37%60,l,i-1.5,i,s*.93,32,30-r*23%50,{alpha:o,seed:r,len:3,steps:24,color:[.92,1,.9],fade:e=>e**1.5}),this.sweep(c,u+20+r*37%60,l,i-.9,i,s*.95,13,18-r*23%50*.6,{style:`light`,alpha:o*.5,color:[1.7,2,1.4],steps:18,fade:e=>e**1.6}),this.bend(0,c+W(i)*s*.85,u+34+r*37%60,l+G(i)*s*.85,52,.8*o)}for(let t=this.some(r*46*e);t>0;t--){let e=U(0,M),t=s*U(.3,.95),n=c+W(e)*t,r=l+G(e)*t;this.motes.add(`dust`,this.now,n,this.floor(n,r)+5,r,-G(e)*330-W(e)*60,U(30,130),W(e)*330-G(e)*60,{life:U(.6,1.1),s0:14,s1:U(40,66),drag:2.4,fall:-8,color:this.dirt,alpha:.36,spin:2})}this.crumbs(c,l,r*60*e,{r:s*.8,speed:120,up:160,size:1.8}),this.gust=Math.max(this.gust,6*e),m(0)&&(this.grass(c,l,9,260),this.ring(c,l,s,26,{size:56}),this.shock(c,u+6,l,s*1.2,.5,1))}else if(h===`quake`)a<.34&&(this.crumbs(c,l,r*260,{r:s*.8,speed:20,up:90,size:1.7}),this.bend(1,c,u+5,l,s*(1-.8*el(a/.34)),.5),this.dust(c,l,r*40,{r:s*.7,speed:20,up:12,size:30,life:.6,alpha:.3})),m(.34)&&this.quake(c,l,s,u);else if(h===`shield`){let e=$c(a/.5)*Math.min(1,o*1.6);if(this.domes.put(c,u-12,l,s*.98*(.3+.7*$c(a/.45)),.62*e,e,a,Math.max(0,1-a*2.4)+(i.blow=Math.max(0,(i.blow||0)-r*4))),this.prints.put(`amber`,c,l,s,[1,.52,.12],.34*e,{age:a}),this.light(c,u+90,l,[1,.55,.16],1.4*e),this.glows(c,u+8,l,r*13*e,{r:s*.8,lift:34,color:[1.3,.72,.2],size:4}),m(0)){this.ring(c,l,s*.96,30,{size:50,alpha:.55}),this.crumbs(c,l,50,{r:s*.9,speed:60,up:240,size:2.6}),this.shock(c,u+6,l,s*1.15,.45,1),this.flash(c,u+60,l,[1,.6,.2],5,.5);for(let e=0;e<26*this.q;e++){let t=e/26*M;this.spray(c+W(t)*s*.94,u+6,l+G(t)*s*.94,2,{dir:t,cone:1,speed:40,lift:260,size:3.2,color:K.sap})}}}else if(h===`swarm`){if(m(0)){this.mist(c,u+40,l,11,{r:40,speed:150,lift:60,size:90,life:1.1,color:[1,.86,.5],alpha:.34}),this.ring(c,l,s*1.3,20,{size:44,alpha:.45}),this.leaves(c,l,7,220),this.shock(c,u+40,l,s*1.5,.4,.9,!1),this.flash(c,u+50,l,[1,.7,.25],3,.3);let e=Array.from({length:18},()=>[Math.random(),U(0,M),Math.random()]);this.later(2.6,(t,n)=>{for(let r=0;r<18*this.q;r++){let[i,a,o]=e[r],u=a+n*(4.6-2*i)*(r%2?1:-1),d=s*(.35+1.1*i)*$c(t*5),f=c+W(u)*d,p=l+G(u)*d;this.h.crowd.put(`hornet`,f,this.floor(f,p)+46+84*o+14*G(n*7+r),p,u+(r%2?rl/2:-rl/2),{pitch:.15*G(n*5+r),scale:(.55+.25*i)*Math.min(1,t*9)*Math.min(1,(1-t)*5),step:n*2+i,side:2,beat:n*97+r})}})}}else if(h===`scout`){let e=Math.min(1,a*3)*Math.min(1,o*1.4),t=.22+.9*Math.exp(-a*.9);if(this.prints.put(`eyes`,c,l,s,f?[.6,1,.95]:[1,.72,.5],.75*e*t,{age:a}),m(0)){this.shock(c,u+8,l,s,.8,.8),this.flash(c,u+70,l,[.6,1,.9],5,.7),this.leaves(c,l,8,200,{r:90});for(let e=0;e<40*this.q;e++)this.glows(c,u+40,l,1,{r:s*.7,lift:60,color:[.7,1.7,1.5],size:3.4})}this.glows(c,u+14,l,r*9*e,{r:s*.85,lift:26,color:[.5,1.2,1.05],size:3}),this.light(c,u+80,l,[.5,1,.9],1.1*e*t)}else if(h===`heal`){let e=$c(a/.7)*Math.min(1,o*1.2);this.prints.put(`sap`,c,l,s*.66*(.35+.65*$c(a/1.6)),[.8,.34,.045],.98*e,{age:a,seed:i.seed});for(let t=0;t<13;t++){let n=(a*(.62+t%3*.1)+t*.23)%1,r=t*2.4+Math.floor(a*.62+t*.23)*1.7,i=(12+62*(t*.37%1))*n,o=c+W(r)*i,s=l+G(r)*i,u=54+46*(t*.53%1);this.drip(o,this.floor(o,s)+4+u*4*n*(1-n),s,(4+6*(t*.71%1))*e*(.6+.4*tl(n)),K.sap,{vy:1,stretch:1+.5*Math.abs(1-2*n)})}this.drip(c,u+8,l,21*e*(1+.06*G(a*5)),K.sap,{vy:1,stretch:.85}),this.glows(c,u+6,l,r*22*e,{r:s*.8,lift:44,color:[1.7,1.05,.3],size:5,life:2}),this.light(c,u+34,l,[1,.6,.16],2.1*e),m(0)&&(this.crown(c,l,86,{color:K.sap,tall:1.15,life:.9,drops:22}),this.spray(c,u+10,l,36,{speed:150,lift:330,size:4,color:K.sap,life:1.3}),this.ring(c,l,s*.8,16,{size:44,alpha:.4}),this.flash(c,u+40,l,[1,.66,.22],6,.5))}else if(h===`snare`){if(f&&t.time>.05){let e=$c(a/.5);this.trapOn={x:c,y:l,angle:i.seed*6,open:1,up:.06+.44*e+.015*G(a*2),size:1},this.prints.put(`crack`,c,l,96*e,this.soil,.7*e,{share:0,seed:i.seed})}m(0)&&f&&(this.dust(c,l,10,{r:40,speed:70,up:30,size:40}),this.crumbs(c,l,30,{r:50,speed:80,up:160}))}else h===`totem`?(m(0)&&(this.h.tear(c,l,74,-6),this.crumbs(c,l,90,{r:40,speed:160,up:340,size:3}),this.clods(c,l,16,300,{r:34}),this.dust(c,l,18,{r:36,speed:90,up:110,size:62,life:1.4,alpha:.6}),this.leaves(c,l,7,220),this.shock(c,u+5,l,150,.4,.9)),Math.floor(a/2.5)!==Math.floor((i.t<0?a:i.t)/2.5)&&(this.crumbs(c,l,34,{r:20,speed:130,up:260,size:2.4}),this.dust(c,l,6,{r:20,speed:60,up:60,size:40})),this.crumbs(c,l,r*14,{r:30,speed:40,up:60,size:1.8})):h===`pool`?this.pool(t,i,a,o,r,u,s):h===`acid`&&this.acid(t,i,a,o,r,u,s);i.t=a}quake(e,t,n,r){this.crumbs(e,t,150,{r:n*.6,speed:230,up:470,size:3.4}),this.clods(e,t,46,400,{r:n*.62,s:[4,19]}),this.dust(e,t,26,{r:n*.5,speed:130,up:210,size:96,life:2,alpha:.62,drag:2.2}),this.ring(e,t,n*1.05,54,{size:76,life:1.4,alpha:.56}),this.leaves(e,t,26,330,{r:n*.9,lift:1.4}),this.grass(e,t,8,280),this.shock(e,r+6,t,n*1.5,.6,1.7),this.shock(e,r+30,t,n*.9,.34,1.3,!1),this.flash(e,r+46,t,[1,.72,.4],6,.26);let i=Math.random();this.later(5,r=>this.prints.put(`crack`,e,t,n*.98*$c(r*26),this.soil,.95*(1-r**3),{share:r,seed:i})),this.later(1.1,()=>{Math.random()<this.dt*26&&this.crumbs(e+U(-n,n)*.7,t+U(-n,n)*.7,3,{speed:30,up:40,y:90,size:2}),Math.random()<this.dt*14&&this.dust(e+U(-n,n)*.8,t+U(-n,n)*.8,1,{r:20,speed:24,up:20,size:80,life:1.8,alpha:.4})},.25)}wetting(e,t){let n=Math.min(1,t*2.2);this.damps.push([e.x,e.y,e.radius*1.06,n])}rainfall(e,t){let n=this.damp??=[];this.damps=[],this.falls=this.falls.filter(e=>{let n=(t-e.at)/e.time;if(n>=1&&this.world.map.hole(e.x,e.z)){if(n>2.2)return!1}else if(n>=1){let t=e.r*2.3;return this.crown(e.x,e.z,t,{color:e.color,tall:.95,life:.42+t*.0032,drops:9}),this.h.ripple(e.x,e.z,.6),e.sour?this.dust(e.x,e.z,.8,{r:14,speed:26,up:56,size:50,life:1.1,alpha:.12,color:[.5,.5,.36]}):Math.random()<.4&&this.mist(e.x,this.floor(e.x,e.z)+6,e.z,1,{speed:50,size:44,life:.6,alpha:.4}),Math.random()<.35&&!this.wet(e.x,e.z)&&this.crumbs(e.x,e.z,5,{speed:90,up:130,size:1.8}),!1}let r=this.floor(e.x,e.z)+e.from*(1-n);return this.drip(e.x-e.vx*(1-n),r,e.z,e.r,e.color,{vy:-1,vx:.05,stretch:1.25}),e.sour&&this.veil.ribbon(t=>[[e.x-e.r*.3*t,r+120*(1-t),e.z],[e.x+e.r*.3*t,r+120*(1-t),e.z]],{alpha:.3,steps:5,color:[.97,1,.8]}),!0}),this.keepDamp=()=>{let e=this.damps;for(let t of n)e.some(e=>Math.hypot(e[0]-t[0],e[1]-t[1])<9)||e.push([t[0],t[1],t[2],t[3]-this.dt*.22]);this.damp=e.filter(e=>e[3]>.02).slice(0,2);for(let e=0;e<2;e++){let t=this.damp[e];t?z.uDamp.value[e].set(...t):z.uDamp.value[e].w=0}}}shower(e,t,n,r,i,a,o,s){for(let t=this.some(n*r);t>0;t--){let t=U(0,M),n=i*Math.sqrt(Math.random())*.97;this.fall(e.x+W(t)*n,e.y+G(t)*n,U(a,o),s)}}pool(e,t,n,r,i,a,o){let{x:s,y:c}=e,l=Math.min(1,n*3.4)*Math.min(1,r*1.7);if(this.prints.put(`pool`,s,c,o*.98*(.4+.6*$c(n/.55)),this.soil.map(e=>e*1.4),l,{age:n,seed:t.seed}),this.pass(t,n,0)){this.crown(s,c,o*.74,{tall:1.25,life:.95,drops:40}),this.crown(s,c,o*.46,{tall:1.9,life:.85,drops:24,delay:.09}),this.crown(s,c,o*.98,{tall:.62,life:1.1,drops:30,delay:.16}),this.spray(s,a+12,c,190,{speed:360,lift:600,size:3.2,life:1.5}),this.mist(s,a+30,c,15,{r:70,speed:300,lift:210,size:110,life:1.2,alpha:.42}),this.shock(s,a+6,c,o*1.35,.6,1.5),this.shock(s,a+40,c,o*.8,.34,1.2,!1),this.leaves(s,c,9,260,{r:o*.7}),this.later(.9,(e,t)=>{let n=1e3*e*(1-e);for(let r=0;r<6;r++)this.drip(s+G(r*2+t*3)*4,a+n*(1-r*.15),c,(17-r*2)*(1-e*.4),K.water,{vy:1,stretch:1.6})},.16);for(let e=0;e<5;e++)this.h.ripple(s+U(-60,60),c+U(-60,60),1.4)}this.shower(e,t,i,26*l*(r>.8),o,10,25,{}),Math.random()<i*9&&this.mist(s+U(-o,o)*.7,a+8,c+U(-o,o)*.7,1,{speed:30,size:80,life:1.4,alpha:.3})}acid(e,t,n,r,i,a,o){let{x:s,y:c}=e,l=Math.min(1,n*2.6)*Math.min(1,r*1.7);if(this.prints.put(`dark`,s,c,o*1.5,[0,0,0],.42*l),this.prints.put(`film`,s,c,o,[.5,.46,.09],l,{age:n,seed:t.seed}),this.pass(t,n,0)){this.ring(s,c,o,14,{size:60,alpha:.1,color:[.5,.5,.36]}),this.flash(s,a+60,c,[.85,1,.3],4,.4),this.shock(s,a+8,c,o*1.2,.5,1);for(let e=0;e<15*this.q;e++){let t=e*2.4,n=o*Math.sqrt((e+.5)/15)*.95;this.fall(s+W(t)*n,c+G(t)*n,U(12,24),{color:K.acid,from:U(180,420),sour:1})}}this.shower(e,t,i,34*l*(r>.8),o,10,25,{color:K.acid,sour:1}),this.dust(s+U(-o,o)*.65,c+U(-o,o)*.65,i*9*l,{r:20,speed:20,up:46,size:84,life:1.7,alpha:.1,color:[.5,.5,.36]}),this.bend(2,s,a+40,c,o*.85,.35*l,t.seed),this.light(s,a+70,c,[.75,.95,.25],.9*l)}haze(e,t){if(!this.sees(e.x,40,e.y,170))return;let n=this.floor(e.x,e.y),r=Math.min(1,e.time*2),i=this.mark(e);for(let i=this.some(t*21*r);i>0;i--){let t=U(0,M),r=100*Math.sqrt(Math.random());this.motes.add(`dust`,this.now,e.x+W(t)*r,n+U(8,34),e.y+G(t)*r,U(-16,16),U(8,34),U(-16,16),{life:U(1,1.9),s0:26,s1:U(66,104),drag:1.4,fall:-14,color:[.88,.85,.66],alpha:.14,spin:U(-.5,.5)})}this.mist(e.x,n+18,e.y,t*9*r,{r:80,speed:20,lift:30,size:70,life:1.2,color:[1,.96,.66],alpha:.2}),this.bend(2,e.x,n+34,e.y,112,.5*r,i.seed)}sprung(e,t){let n=this.mark(e),r=el((t-.058)/.193),i=1-el((t-.8)/.5),a=this.floor(e.x,e.y);this.trapOn={x:e.x,y:e.y,angle:e.angle||0,open:1-r,up:(.3+.7*$c(t/.17))*i,size:1.12},this.pass(n,t,0)&&(this.crumbs(e.x,e.y,80,{r:60,speed:150,up:400,size:3.2}),this.clods(e.x,e.y,18,330,{r:60}),this.dust(e.x,e.y,18,{r:50,speed:90,up:130,size:66,life:1.3}),this.leaves(e.x,e.y,8,260)),this.pass(n,t,.22)&&(this.shock(e.x,a+40,e.y,150,.3,1.5,!1),this.shock(e.x,a+5,e.y,170,.4,1),this.sparks(e.x,a+44,e.y,34,{speed:430}),this.flash(e.x,a+44,e.y,[1,.8,.55],7,.2),this.ring(e.x,e.y,120,24,{size:48})),n.t=t}showTrap(){let e=this.trap,t=this.trapOn;if(!e||(e.view.visible=e.plate.visible=!!t,!t))return;let n=138/this.jawLong*t.size,{x:r,y:i,z:a}=this.jaws,o=W(t.angle),s=G(t.angle);e.root.scale.setScalar(n),e.root.rotation.set(0,-t.angle,.3,`YXZ`),e.root.position.set(t.x-(r*o-a*s)*n,this.floor(t.x,t.y)-(i+r*.3)*n-34+52*t.up,t.y-(r*s+a*o)*n),e.pose({time:0,grip:0});for(let[n,r]of[[`R`,1],[`L`,-1]])e.by[`mandible_`+n].rotation.set(0,-r*(.5*t.open-.12*(1-t.open)),0);e.settle();for(let t of e.joint)t.name.startsWith(`mandible`)||e.bone.fill(0,t.index*12,t.index*12+12)}aid(e){let t=this.mark(e),n=e.unit,r=(this.m.age-e.at)/.51,i=this.floor(n.x,n.y);this.pass(t,r,0)&&(e.kind===`heal`?(this.glows(n.x,i+10,n.y,14,{r:34,lift:70,color:[2,1.25,.35],size:5,life:1.1}),this.spray(n.x,i+16,n.y,8,{speed:70,lift:150,size:2.6,color:K.sap})):e.kind===`shield`?(this.glows(n.x,i+10,n.y,10,{r:40,lift:30,color:[1.7,.95,.25],size:5}),this.flash(n.x,i+30,n.y,[1,.6,.2],2,.4)):(this.dust(n.x,n.y,6,{r:20,speed:130,up:14,size:34,dir:n.angle+rl,cone:.7,alpha:.4}),this.glows(n.x,i+14,n.y,8,{r:34,lift:36,color:[.6,1.5,1.3],size:4}))),t.t=r}gather(e,t,n){let r=t.power,i=t.slot===3,a=this.floor(e.x,e.y),o=i?92:58;if(!(r<.03)){this.crumbs(e.x,e.y,n*(i?90:46)*r,{r:o,speed:14,up:70+90*r,size:1.7});for(let t=this.some(n*(i?60:26)*(.4+r));t>0;t--){let t=U(0,M),n=o*U(.9,1.5);this.motes.add(`glow`,this.now,e.x+W(t)*n,a+U(4,60),e.y+G(t)*n,-W(t)*n*2.1,U(-8,26),-G(t)*n*2.1,{life:.42,s0:2.6+2*r,s1:1,drag:.1,color:[1.5,1.05,.5].map(e=>e*(.5+r))})}this.prints.put(`ring`,e.x,e.y,o*(1.35-.35*r)*(1+.02*G(this.now*40)*r),[1,.72,.36],.2+.6*r),this.bend(0,e.x,a+22,e.y,o*.9,.16*r+(r>.95?.08*G(this.now*60):0)),this.light(e.x,a+40,e.y,[1,.74,.4],.9*r),r>.95&&Math.random()<n*30&&this.sparks(e.x,a+24,e.y,3,{speed:190,color:[4,2.8,1.2]})}}event(e,t){let{type:n,x:r,y:i}=e;if(!this.sees?.(r,40,i,200))return;let a=t;if(n===`dig`||n===`rise`)this.crumbs(r,i,60,{r:26,speed:140,up:300,size:3}),this.clods(r,i,11,260,{r:22}),this.dust(r,i,14,{r:24,speed:80,up:90,size:56,life:1.2}),this.leaves(r,i,5,210);else if(n===`ko`)this.dust(r,i,16,{r:26,speed:120,up:60,size:60,life:1.4,alpha:.6}),this.leaves(r,i,9,230),this.crumbs(r,i,30,{speed:190,up:240,color:[.07,.045,.028],size:2.6,y:14}),this.spray(r,a+20,i,16,{speed:170,lift:190,size:2.6,color:K.blood}),this.shock(r,a+6,i,150,.4,1.1),this.flash(r,a+26,i,[1,.8,.55],5,.22);else if(n===`break`)this.crumbs(r,i,26,{speed:210,up:230,color:[.09,.055,.03],size:2.8,y:22}),this.sparks(r,a+24,i,20,{speed:400}),this.spray(r,a+24,i,10,{speed:160,lift:170,size:2.4,color:K.blood}),this.flash(r,a+26,i,[1,.85,.6],4,.18),this.shock(r,a+24,i,110,.26,1,!1);else if(n===`destroy`||n===`collapse`){let e=n===`destroy`?210:140;this.dust(r,i,40,{r:e*.4,speed:170,up:190,size:120,life:2.2,alpha:.66,drag:2.2}),this.ring(r,i,e,40,{size:80,life:1.5}),this.crumbs(r,i,110,{r:e*.4,speed:280,up:420,size:3.4}),this.leaves(r,i,16,330,{r:e*.5}),this.shock(r,a+8,i,e*1.6,.6,1.7),this.flash(r,a+60,i,[1,.75,.42],8,.36),this.spray(r,a+60,i,40,{speed:240,lift:330,size:4.4,color:K.sap,life:1.4})}else if(n===`land`)this.slam(r,i,78);else if(n===`splash`||n===`wake`){let e=n===`splash`;this.crown(r,i,e?62:24,{drops:e?16:5,life:e?.7:.42,tall:e?1.1:.6}),e&&(this.spray(r,8,i,26,{speed:190,lift:260,size:3}),this.mist(r,14,i,4,{speed:90,size:60,life:.8}))}else n===`dust`?this.dust(r,i,6,{r:12,speed:80,up:30,size:36}):n===`fruit`?this.later(.05,()=>this.dust(r,i,1,{size:30}),.72):n===`eat`||n===`pickup`?this.spray(r,a+16,i,12,{speed:90,lift:150,size:2.4,color:n===`eat`?K.sap:[.95,.2,.16]}):n===`bury`&&this.crumbs(r,i,26,{r:24,speed:80,up:150})}clear(){this.motes.clear(),this.crowns.clear(),this.timed.length=this.falls.length=0,this.flights.clear(),this.damp=[];for(let e of z.uDamp.value)e.w=0;for(let e of z.uFlash.value)e.w=0;z.uWind.value.x=1}sees(){return!0}},dl={oak:{x:1889,z:2010,yaw:-.1,sun:.9},bamboo:{x:1960,z:1822,yaw:-.05,sun:.95},rain:{x:1573,z:3254,yaw:-.2,sun:.9}},fl=[{yaw:2.5,tilt:.2,fill:.62},{yaw:2.58,tilt:.24,fill:.56},{yaw:2.69,tilt:.22,fill:.56},{yaw:2.5,tilt:.24,fill:.56},{yaw:2.44,tilt:.36,fill:.56},{yaw:2.24,tilt:.42,fill:.54},{yaw:2.3,tilt:.3,fill:.6},{yaw:2.39,tilt:.3,fill:.56},{yaw:2.62,tilt:.22,fill:.56},{yaw:2.385,tilt:.3,fill:.54}],pl=22,ml=(e,t)=>new b({glslVersion:Ne,depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:`in vec3 position;in vec2 uv;out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}`,fragmentShader:`precision highp float;precision highp sampler2D;in vec2 u;layout(location=0) out vec4 o;
`+t}),hl=new A,gl=new Se,_l=new Map,vl=e=>e?.level===0?[e.a,e.b]:[],yl=e=>{for(let t of vl(e))_l.set(t,(_l.get(t)||0)+1)},bl=e=>{for(let t of vl(e)){let e=_l.get(t)-1;e>0?_l.set(t,e):(_l.delete(t),t.dispose())}},xl=class e{static host=null;constructor(e){this.h=e,this.cam=new gi,this.cam.field=e.field,this.cam.floor=e.floor,this.scene=new le,this.scene.matrixWorldAutoUpdate=!1,this.eye=new ge,this.quads=new le,this.quad=new j(new ee(2,2)),this.quad.frustumCulled=!1,this.quads.add(this.quad),this.far=ml({t:{value:null},k:{value:new k(1,1,1,1)}},`uniform sampler2D t;uniform vec4 k;void main(){vec2 p=(u-.5)*k.xy+.5;vec3 c=texture(t,vec2(p.x,1.-p.y)).rgb;o=vec4(c*c*k.z,1.);}`),this.blur=ml({t:{value:null},z:{value:null},lens:{value:new k},focus:{value:new k}},`uniform sampler2D t,z;uniform vec4 lens,focus;
      float far(vec2 p){float d=texture(z,p).r*2.-1.;return 2.*lens.x*lens.y/(lens.y+lens.x-d*(lens.y-lens.x));}
      float disc(float d){return clamp((abs(d-focus.x)-focus.y)/d*focus.z,0.,1.)*focus.w;}
      void main(){
        float d0=far(u),c0=disc(d0),most=c0,j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832;
        vec4 s=vec4(texture(t,u).rgb,1.);vec2 px=vec2(lens.w,1.)/lens.z;
        for(int i=0;i<56;i++){
          float a=float(i)*2.39996+j,r=sqrt((float(i)+.5)/56.)*focus.w;
          vec2 p=u+vec2(cos(a),sin(a))*r*px;
          float d=far(p),c=disc(d);
          if(d>d0)c=min(c,c0*1.6);
          float k=smoothstep(r-1.,r+1.,c);
          s+=vec4(min(texture(t,p).rgb,vec3(20.)),1.)*k;most=max(most,c*k);
        }
        o=vec4(s.rgb/s.a,most);}`),this.join=ml({t:{value:null},b:{value:null},s:{value:null},p:{value:new Se}},`uniform sampler2D t,b,s;uniform vec2 p;
      void main(){
        vec4 c=texture(t,u),f=texture(s,u);
        vec4 g=.25*(texture(s,u+p*vec2(1.5,.5))+texture(s,u+p*vec2(-.5,1.5))+texture(s,u+p*vec2(-1.5,-.5))+texture(s,u+p*vec2(.5,-1.5)));
        f=mix(f,g,smoothstep(1.,4.,f.a));
        o=vec4(c.rgb+mix(texture(b,u).rgb,f.rgb,smoothstep(.4,1.6,f.a))*(1.-c.a),1.);}`),this.stars=new Map,this.frames=new Map}async load(){this.far.uniforms.t.value=await ia(`env/${this.h.field.biome}.back.webp`,!1,1)}star(e,t=!0){let n=(t?``:`card `)+e,r=this.stars.get(n);return r||(r={actor:null},this.stars.set(n,r),r.wait=Promise.all([ys(e,1),t?ys(e,0).catch(()=>null):null]).then(async([e,i])=>{if(yl(i),await Wi(this.h.r),this.stars.get(n)!==r)throw bl(i),Error(`the lobby was left`);let a=r.actor=new Xs(i||e,e);a.detail(+!i),a.view.visible=a.plate.visible=!1,this.scene.add(a.view),this.h.world.shade.liveScene.add(a.plate);let o=[...this.stars.keys()].filter(e=>e!==n&&e.startsWith(`card`)===!t&&this.stars.get(e).actor&&this.stars.get(e).actor!==this.last);for(;o.length>2;)this.drop(o.shift());return a}),r.wait.catch(()=>setTimeout(()=>{this.stars.get(n)===r&&this.stars.delete(n)},1500))),r}drop(e){let t=this.stars.get(e)?.actor;this.stars.delete(e),t&&(t.view.removeFromParent(),t.plate.removeFromParent(),t.dispose(),bl(t.kit))}frame(e,t,n){let r=[e,t,n].join(),i=this.frames.get(r);if(i)return i;for(;this.frames.size>1;)this.free(this.frames.keys().next().value);let{wide:a,samples:o}=Bo(this.h.r);n=Math.min(n,o.wide);let s=(e,t,n)=>new Me(e,t,{...a,depthBuffer:!1,generateMipmaps:!1,minFilter:Oe,magFilter:Oe,...n}),c=new y(e,t,ke);return c.minFilter=c.magFilter=x,i={behind:s(e,t,{depthBuffer:!0,depthTexture:c,samples:n}),front:s(e,t,{depthBuffer:!0,samples:n,resolveDepthBuffer:!1}),soft:s(Math.ceil(e/2),Math.ceil(t/2)),whole:s(e,t)},this.frames.set(r,i),i}free(e){for(let t of Object.values(this.frames.get(e)||{}))t.depthTexture?.dispose(),t.dispose();this.frames.delete(e)}run(e,t,n){this.quad.material=t,e.setRenderTarget(n),e.render(this.quads,this.eye)}extent(e,t,n,r){let i=Math.cos(t),a=Math.sin(t),o=Math.cos(n),s=Math.sin(n),c=[1e9,1e9,1e9],l=[-1e9,-1e9,-1e9],u=e.root.position,d=e.bone,f=e.joint.map(e=>!!r&&!r.test(e.name));for(let{m:t}of[...e.kits[1].head.parts,...e.worn?.list.at(-1).parts||[]]){if(t.mat===`hair`)continue;let e=t.name===`wear`?63:65535;for(let n=0;n<t.pos.length;n+=28){let r=t.pos[n+3]&e;if(f[r])continue;let p=r*12,m=t.pos[n]*t.scale+t.off[0],h=t.pos[n+1]*t.scale+t.off[1],g=t.pos[n+2]*t.scale+t.off[2],_=d[p]*m+d[p+1]*h+d[p+2]*g+d[p+3]-u.x,v=d[p+4]*m+d[p+5]*h+d[p+6]*g+d[p+7]-u.y,y=d[p+8]*m+d[p+9]*h+d[p+10]*g+d[p+11]-u.z,b=_*a+y*i;[_*i-y*a,v*o-b*s,v*s+b*o].forEach((e,t)=>{c[t]=Math.min(c[t],e),l[t]=Math.max(l[t],e)})}}return[c,l]}aim(e,t,n,r){let{x:i,z:a,yaw:o}=this.spot,s={...fl[e.id],...r},c=t<=1.05,{cam:l}=this,u=[e.id,t.toFixed(3),n.toFixed(2),e.worn?.key].join(`/`);(this.key!==u||r.still)&&(this.key=u,this.box=this.extent(e,o,s.tilt,r.only));let[d,f]=this.box,p=Math.max((f[1]-d[1])/(r.fill??(c?.3:s.fill)),(f[0]-d[0])/(t*(r.wide??(c?.86:.5))),r.least??(r.still?40:90)),m=this.span=this.span&&!r.still?this.span+(p-this.span)*.12:p,h=(d[0]+f[0])/2,g=(d[1]+f[1])/2,_=Math.cos(o),v=Math.sin(o),y=Math.cos(s.tilt),b=Math.sin(s.tilt);hl.set(i+h*_-g*b*v,e.root.position.y+g*y,a-h*v-g*b*_),l.near=20,l.far=2600,l.orbit(hl.x,hl.y,hl.z,o,s.tilt,m,t,pl),l.projectionMatrix.elements[8]=r.x??(c?0:-.19),l.projectionMatrix.elements[9]=r.y??(c?-.36:-.1),l.projectionMatrixInverse.copy(l.projectionMatrix).invert()}show(t,n,r,i,a,o={}){let{h:s}=this,{r:c,world:l}=s,u={...dl[s.field.biome],...o.spot};this.spot&&(this.spot.x!==u.x||this.spot.z!==u.z||this.spot.yaw!==u.yaw)&&this.tidy(),this.spot=u,this.clear(u);let d=this.star(t,!o.coarse).actor||(o.still?null:this.last),f=Math.min(.1,Math.max(0,r-(this.t??r)));this.t=r;for(let e of this.stars.values())e.actor&&(e.actor.view.visible=e.actor.plate.visible=!1);if(o.still||(this.open=!0),d){if(o.still||(e.host!==this&&(e.host?.empty(),e.host=this),this.last!==d&&d.reset(),this.last=d),d.dressAs(n??null),d.wants!==(n||null)&&s.wardrobe.dress(d,n,{fine:!o.coarse}),o.still)for(let e=0;e<3;e++)this.act(d,r,.05,a,o);else this.act(d,r,f,a,o);this.aim(d,i,o.still?a:Math.round(a*2)/2,o)}else this.cam.near=20,this.cam.far=2600,this.cam.orbit(u.x,l.map.at(u.x,u.z)+30,u.z,u.yaw,.25,220,i,pl);for(let e of z.uWin.value)e.w=0;z.uPush.value.forEach((e,t)=>e.set(u.x,t||!d?-9999:l.map.at(u.x,u.z),u.z,84));for(let e of z.uFlash.value)e.w=0;z.uTime.value=s.clock.value=r,c.getDrawingBufferSize(gl),this.render(d,o.w||gl.x,o.h||gl.y,r,o)}act(e,t,n,r,i){let{x:a,z:o}=this.spot,{id:s}=e,{floor:c}=this.h,l=Math.max(0,Math.sin(t*.7+s))**6,u=Math.max(0,Math.sin(t*.31+s*2))**24;e.view.visible=e.plate.visible=!0,e.root.position.set(a,this.h.world.map.at(a,o)+(i.lift||0),o);let d=this.spot.yaw+r-(i.yaw??fl[s].yaw)+.02*Math.sin(t*.6),f=Math.cos(d),p=-Math.sin(d),m=(c(a+22,o)-c(a-22,o))/44,h=(c(a,o+22)-c(a,o-22))/44;e.root.rotation.set(-.9*(h*f-m*p),d,.9*(m*f+h*p),`YZX`),e.body.rotation.set(.004*Math.sin(t*1.3),0,.005*Math.sin(t*.9)),e.pose({time:t,dt:n,idle:1,moving:0,raise:(s===0?.24:.05)+l*.22,low:.05*Math.max(0,Math.cos(t*.9+s))**4,fly:s===3||s===4?0:.012+u*.1,tail:l*.2,air:0,grip:1,cycles:0,stride:40,floor:c,...i.pose})}render(e,t,n,r,i){Ui(this.h.r);let{r:a,world:o}=this.h,{spot:s,cam:c}=this,l=i.target?this.lens??=new Vo:this.h.lens,u=this.frame(t,n,Math.max(2,this.h.samples));a.toneMapping=0,a.shadowMap.enabled=!1;let d=a.autoClear;a.autoClear=!1;let f=Math.cos(s.yaw),p=Math.sin(s.yaw),m=o.map.at(s.x,s.z),h=s.x+m*Ai,g=s.z+m*ji,_=h*f-g*p,v=h*p+g*f;o.ready(a,c,m,{yaw:s.yaw,a0:_-170,a1:_+170,b0:v-260,b1:v+120}),z.uLeafK.value.y=s.sun,e&&(e.view.visible=!1),a.setRenderTarget(u.behind),a.setClearColor(0,1),a.clear();let y=t/n;this.far.uniforms.k.value.set(Math.min(1,y/1.6)*.94,Math.min(1,1.6/y)*.94,o.env.back,1),this.quad.material=this.far,a.render(this.quads,this.eye),a.render(o.scene,c);let b=this.blur.uniforms;if(b.t.value=u.behind.texture,b.z.value=u.behind.depthTexture,b.lens.value.set(c.near,c.far,n/2,n/t),b.focus.value.set(c.radius,i.depth??46,i.open??3.2,n*(i.disc??.011)),this.run(a,this.blur,u.soft),a.setRenderTarget(u.front),a.setClearColor(0,0),a.clear(),e){e.view.visible=!0;let{mats:t,clear:n}=this.rest??=this.list(o.scene);for(let e of n)e.layers.set(1);for(let e of t)e.colorWrite=!1;a.render(o.scene,c);for(let e of t)e.colorWrite=!0;for(let e of n)e.layers.set(0);a.render(this.scene,c)}let x=this.join.uniforms;x.t.value=u.front.texture,x.b.value=u.behind.texture,x.s.value=u.soft.texture,x.p.value.set(2/t,2/n),this.run(a,this.join,u.whole),l.size(a,t,n,this.h.samples),l.develop(a,r,i.target||null,null,null,u.whole.texture),a.setRenderTarget(null),a.autoClear=d}list(e){let t=new Set,n=[];return e.traverse(e=>{e.material&&(e.material.transparent?n.push(e):t.add(e.material))}),{mats:t,clear:n}}async still(e,t,n,{w:r=360,h:i=r,type:a=`image/webp`,quality:o=.9,...s}={}){let c=await this.star(e,!(s.coarse??=!0)).wait;for(await this.h.wardrobe.dress(c,t,{fine:!0});Gi.away;)await new Promise(e=>setTimeout(e,100));let{r:l}=this.h,u=this.sheet??=new Me(1,1,{depthBuffer:!1});u.setSize(r*2,i*2);let{t:d,key:f,span:p,box:m}=this;this.show(e,t,8,r/i,n,{still:!0,x:0,y:0,wide:.86,fill:.7,...s,w:r*2,h:i*2,target:u}),Object.assign(this,{t:d,key:null,span:p,box:m}),this.open||this.leave();let h=new Uint8Array(r*2*i*2*4);l.readRenderTargetPixels(u,0,0,r*2,i*2,h);let g=document.createElement(`canvas`),_=document.createElement(`canvas`);g.width=r*2,g.height=i*2,g.getContext(`2d`).putImageData(new ImageData(new Uint8ClampedArray(h.buffer),r*2,i*2),0,0),_.width=r,_.height=i;let v=_.getContext(`2d`);return v.imageSmoothingQuality=`high`,v.translate(0,i),v.scale(1,-1),v.drawImage(g,0,0,r,i),new Promise(e=>_.toBlob(e,a,o))}clear(e){if(this.cleared)return;let{scatter:t,map:n}=this.h.world,r=Math.cos(e.yaw),i=Math.sin(e.yaw),a=n.at(e.x,e.z);this.cleared=[],t.list.forEach((t,n)=>{let o=t[0]-e.x,s=t[2]-e.z,c=o*i+s*r,l=Math.abs(o*r-s*i),u=t[3]*.5;if(u<4)return;let d=Math.hypot(o,s)<62+u*.8,f=c>0&&c<700&&l<92*(1-c/760)+u*.7&&t[1]+u*1.2>a+c*.2-24;(d||f)&&this.cleared.push(n)});for(let e of this.cleared)t.hide(e,!0);this.h.world.stale=!0}tidy(){if(this.cleared){for(let e of this.cleared)this.h.world.scatter.hide(e,!1);this.cleared=null,this.h.world.stale=!0}}leave(){this.open=!1;for(let e of this.stars.values())e.actor&&(e.actor.view.visible=e.actor.plate.visible=!1);this.tidy();for(let e of[...this.frames.keys()])this.free(e)}empty(){this.leave();for(let e of[...this.stars.keys()])this.drop(e);this.last=null}},Sl=[43,51,55,44,52,39,43,46,36,34],Cl=[54,58,62,46,54,52,48,50,48,47],wl=[15,24,28,22,13,22,20,22,15,21],Tl=((...e)=>new A(...e))(),El=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=(e-n)**2*(3-2*(e-n)),a=(t-r)**2*(3-2*(t-r)),o=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};return(o(n,r)*(1-i)+o(n+1,r)*i)*(1-a)+(o(n,r+1)*(1-i)+o(n+1,r+1)*i)*a},Dl=new te,Ol=new ne,kl=new Ae,Al,jl,Ml=class{constructor(e,t=Ge){this.real=!0,this.r=e,Ji(e),this.field=t,this.world=new Lo(t),this.scene=this.world.scene,this.baseFloor=(e,n)=>He(e,n,t),this.floor=(e,t)=>this.baseFloor(e,t)+this.displacement(e,t),this.cam=new gi,this.cam.field=t,this.cam.floor=this.floor,this.lens=Al??=new Vo,this.clock={value:0},this.actors=[],this.spare=[],this.chunks=[],this.flecks=[],this.home=0,this.dents=[],this.terrain={ripple:(e,t,n)=>this.ripple(e,t,n),tear:(...e)=>this.tear(...e),displacement:(e,t)=>this.displacement(e,t)},this.ring=0,this.samples=4,this.wardrobe=new ns(e)}async init(){let e=(navigator.deviceMemory||8)<4||matchMedia(`(pointer: coarse)`).matches&&Math.min(screen.width,screen.height)<600;await this.world.init(this.r,{plate:e?1024:2048,small:e}),this.under=new Uo(8),this.props=new No(this.world),this.debris=new rc(this.world.live,(e,t)=>this.world.map.at(e,t,this.world.map.top)),this.crowd=await(jl??=hc.load().catch(e=>{throw jl=null,e})),this.effects=new ul(this),await this.effects.init(),this.stage=new xl(this),await this.stage.load(),this.scene.add(this.under.mesh,this.debris.view),this.world.shade.liveScene.add(this.debris.plate),this.invite()}invite(){let{crowd:e}=this,{shade:t}=this.world;e.shade!==t&&(e.shade=t,this.scene.add(e.view),t.liveScene.add(e.plate))}setHome(e){this.home=this.props.home=e}async kit(e){return[await ys(e,0).catch(()=>null),await ys(e,1)]}async model(e,t,n){let r=ft(n)??null,i=this.actors[e];return i?.id!==t&&(i&&this.retire(i),i=this.spare.find(e=>e.id===t),i?this.spare.splice(this.spare.indexOf(i),1):i=new Xs(await ys(t,1)),this.actors[e]=i),i.dressAs(r),await this.wardrobe.dress(i,r),i.reset(),this.show(i,!1),this.scene.add(i.view),this.world.shade.liveScene.add(i.plate),i}show(e,t){e.root.visible=e.view.visible=e.plate.visible=t}retire(e){for(e.view.removeFromParent(),e.plate.removeFromParent(),this.spare.push(e);this.spare.length>6;)this.spare.shift().dispose()}reset(){this.removeAll(),this.flecks=[];for(let e of z.uRip.value)e.z=-100;for(let e of this.dents)this.heal(e);this.dents.length=0,this.props.clear(this);for(let e of this.actors)e&&this.show(e,!1)}async prepare(e,t=()=>{},n=[],r){for(let e of new Set([xl.host,this.stage]))e?.leave();this.invite(),this.reset(),(r===0||r===1)&&this.setHome(r);for(let r=0;r<e.length;r++)await this.model(r,e[r],n[r]??null),t((r+1)/(e.length+1)),await new Promise(requestAnimationFrame);this.prime(),await new Promise(requestAnimationFrame),t(1)}lineUp(e){let{cam:t,field:n}=this,r=n.width/2,i=n.height-454;this.actors.forEach((e,t)=>{e&&(this.show(e,!0),e.root.position.set(r+(t%3-1)*130,40,i+(t<3?60:-60)),e.pose({time:0,fly:.4}))}),t.frame(r,i,e,1)}rate(e){if(Gi.away)return;let{r:t,samples:n}=this,r=t.getContext(),i=new Uint8Array(4),a=innerWidth/innerHeight,o=matchMedia(`(pointer: coarse)`).matches,s=Math.min(screen.width*screen.height*devicePixelRatio**2,o?1296e3:1/0),c=100;this.lineUp(a),e.rate((e,t)=>{let n=Math.sqrt(e/a),o=1/0;this.samples=t;for(let e=0,t=0;e<3||t<c;e++){let s=performance.now();this.picture(.01,Math.round(n*a),Math.round(n)),r.readPixels(0,0,1,1,r.RGBA,r.UNSIGNED_BYTE,i);let c=performance.now()-s;t+=c,e&&(o=Math.min(o,c))}return c=25,o},s),this.samples=n;for(let e of this.actors)e&&this.show(e,!1)}prime(){if(Gi.away)return;let{cam:e}=this;this.lineUp(1.6),this.picture(.01,256,160);let{r:t,world:n,lens:r,effects:i}=this,{types:a}=n.scatter;for(let e of new Set(a.map(e=>e.mat)))n.live.set(a.findIndex(t=>t.mat===e));this.wake(n.shade.liveScene,n.shade.cam,n.shade.live);for(let t of[!0,!1])ro(n.timber,e,t),this.wake(this.scene,e,r.main);this.wake(i.bends.scene,e,r.warp),t.setRenderTarget(null);for(let e of this.actors)e&&this.show(e,!1)}wake(e,t,n){let{r}=this,i=[],a=r.autoClear;e.traverse(e=>{let t=e.geometry;(!e.visible||t?.instanceCount===0||e.kinds)&&(i.push([e,e.visible,e.frustumCulled,t?.instanceCount]),e.visible=!0,e.frustumCulled=!1,t?.instanceCount!==void 0&&(t.instanceCount=1))}),r.autoClear=!1,r.setRenderTarget(n),r.render(e,t),r.autoClear=a;for(let[e,t,n,r]of i)e.visible=t,e.frustumCulled=n,r!==void 0&&(e.geometry.instanceCount=r)}catchUp(e){this.reset(),this.setHome(d(e));for(let t of e.units){let e=this.actors[t.index];if(e){e.reset();for(let n of t.broken)e.lose(Math.floor((n-2)/6),(n-2)%6)}}for(let t of e.wards)t.hp||this.tear(t.x,t.y,78,9);for(let t of e.food)t.gone&&this.tear(t.x,t.y,131,26)}contact(e,t,n,r){return Gt(e,t,n,r)}bed(e,t){let{map:n}=this.world;return Math.max(0,n.hole(e,t)?this.floor(e,t):n.at(e,t,n.top))}displacement(e,t){if(!this.dents.length)return 0;let{map:n}=this.world;return n.at(e,t)-n.at(e,t,n.base)}ripple(e,t,n){z.uRip.value[this.ring++%12].set(e,t,this.clock.value,n)}tear(e,t,n,r,i=!1){let{map:a}=this.world;if(Je(e,t,this.field)<0)return this.ripple(e,t,1.28);let o=this.clock.value;(i||!this.dents.some(n=>o-n.at<.45&&(e-n.x)**2+(t-n.y)**2<625))&&(this.dents.length>=44&&this.heal(this.dents.shift()),this.dents.push(this.dig(e,t,n,(n,a,o)=>{let s=e+a,c=t+o,l=El(s/58,c/58)-.5,u=El(s/21+40,c/21)-.5;if(!i){let e=Math.min(1,n*(1+.5*l+.24*u)),t=1-e*e;return[r*t*t-r*(.2+.3*u)*Math.exp(-((e-.76)**2)*60),t*.6]}let d=n*(1+.52*l+.2*u),f=Math.max(0,1-(d/.6)**2)**.8,p=Math.exp(-(((d-.67)/(d<.67?.075:.15))**2)),m=Math.min(1,(1-n)*7);return[r*(f*(1+.7*u)-p*(.42+.9*u+.5*l))*m,Math.min(1,f*1.3+p*(.42+.8*u))*m]})))}dig(e,t,n,r){let{map:i}=this.world,a=Math.ceil((e-n)/10)+70,o=Math.floor((e+n)/10)+70,s=Math.ceil((t-n)/10)+70,c=Math.floor((t+n)/10)+70,l=[];for(let u=Math.max(0,s);u<=Math.min(i.nz-1,c);u++)for(let s=Math.max(0,a);s<=Math.min(i.nx-1,o);s++){let a=(s-70)*10-e,o=(u-70)*10-t,c=Math.hypot(a,o)/n,d=u*i.nx+s;if(c>=1||i.base[d]<1)continue;let[f,p]=r(c,a,o),m=Math.min(i.height[d]-1,f),h=i.scarData[d];i.height[d]-=m,i.scarData[d]=Math.min(255,h+p*200),l.push(d,m,i.scarData[d]-h)}i.refresh(this.r,a,s,o,c);let u=[];for(let r of this.world.clumps)!r.cut&&(r[0]-e)**2+(r[1]-t)**2<n*n*.6&&(r.cut=!0,this.world.scatter.hide(r[2],!0),u.push(r));return{at:this.clock.value,x:e,y:t,cells:l,grass:u,box:[a,s,o,c]}}heal(e){let{map:t,scatter:n}=this.world;for(let n=0;n<e.cells.length;n+=3)t.height[e.cells[n]]+=e.cells[n+1],t.scarData[e.cells[n]]-=e.cells[n+2];t.refresh(this.r,...e.box);for(let t of e.grass)t.cut=!1,n.hide(t[2],!1)}event(e){let{type:t,x:n,y:r}=e;if(t===`break`){let t=e.key-2,n=this.actors[e.unit.index];n&&(this.debris.limb(n,Math.floor(t/6),t%6),n.lose(Math.floor(t/6),t%6))}(t===`destroy`||t===`collapse`)&&this.wreck(n,r,t===`destroy`),t===`destroy`&&this.tear(n,r,131,26),[`dig`,`rise`,`collapse`].includes(t)&&this.tear(n,r,e.strong||t===`collapse`?78:55,e.strong?13:9);let i=e.kind===`pool`||e.unit?.wet||e.victim?.wet||it(this.field,n,r)===`water`;[`wake`,`splash`,`land`,`cast`,`hit`,`dust`,`rise`].includes(t)&&i&&e.kind!==`poison`&&this.ripple(n,r,t===`wake`?.36:1.17),this.effects.event(e,Math.max(0,this.floor(n,r)))}wreck(e,t,n){let r=Math.max(0,this.floor(e,t)),{debris:i}=this,a=[[`chip`,16,34,[.9,.8,.7]],[`chip`,10,22,[.6,.5,.42]],[`twig`,26,46]];if(n)i.burst(a,e,r+40,t,46,260,{rise:1.1,spread:60,life:4.5}),i.burst([[`acorn`,12,16],[`chestnut`,12,15],[`berry`,10,14],[`nut`,9,13]],e,r+60,t,26,210,{rise:1.2,spread:40,life:6});else{let n=[.95,.8,.6].map(e=>e*1.7);i.burst([[`chip`,13,30,n],[`chip`,9,18,n.map(e=>e*.6)]],e,r+60,t,34,210,{rise:.9,spread:45,life:4})}}removeAll(){this.debris?.clear(),this.effects?.clear(),this.chunks=[]}animate(e,t=.016){let n=this.actors[e.index],r=Xr(e),i=r.x,a=r.y,o=this.floor(i,a),s=e.action,c={time:e.age+e.index*1.31,moving:e.travel,idle:s||e.stagger||e.guarding?0:1-e.travel,raise:0,walk:0},l=Math.sin(c.time*3.1),u=s?s.elapsed/s.duration:0,d=s?.m.kind===`dive`?.62:.42,f=P((u-d)/(u<d?.19:.31),-1,1),p=P(e.punch/.148,0,1),m=P(e.flinch/.169,0,1),h=(m*m-.21*Math.sin(Math.PI*m))*12,g=e.flinchAngle-e.angle,_=s?Math.max(p,Math.cos(f*Math.PI*.5)**2):0,v=mt(e),y=Yr(e),b=s?.slot===2?Math.sin(u*Math.PI):0,x=y*36+b*26+(v?26+(e.flightRise||0)+Math.sin(4.9*c.time)*5:0)+e.height*119+di(e),S=e.wet&&!v&&o<2,C=v?Math.max(0,o):S?Math.max(-16,o*.73):o;c.strike=s?.slot===2?0:Math.max(_,e.shotPose*2.5),c.guard=Number(e.guarding),c.low=s?Math.max(0,1-u*3)*.57:.15*c.guard,c.fly=v?.6:b,c.raise=s?.slot===1&&[1,2,7].includes(e.id)?_:0,c.tail=[3,9].includes(e.id)?c.strike:0,c.hit=Math.max(y,m*.64),e.id===2&&(c.raise+=c.idle*(.08+.1*(.5+.5*l))),e.id===0&&(c.raise+=c.idle*(.12+.08*l)),(e.id===7||e.id===1)&&(c.raise+=c.idle*(.08+.06*l)),S&&(c.swim=!0);let w=gr(e,c)||Rr(e,c,this.age,this.aim,!1);n.flash.value=Math.max(e.flash*.9,.1*m),n.tick.value=.47+.45*Math.sin(this.clock.value*14),n.root.position.set(i,C+x+(r.arc||0),a);let T=e.travel*(v?.45:1),ee=s?.slot===2?0:12*_+5*p-9*c.low-4.6*e.shotPose/.32,te=0,E=0,D=s?.contact;if(p&&Number.isFinite(D?.lift)&&![`wind`,`sweep`,`dive`,`rebound`].includes(s.m.kind)){let t=Math.max(0,this.floor(D.x,D.y))+D.lift-C-x,n=[31,22,21,24,14,10,14,16,14,13][e.id],r=P(t-n,v?-28:0,55)*p;te=P(r*.009,-.2,.338),E=r-te*43,e.id===3&&(te*=-1);let o=(D.x-i)*Math.cos(e.angle)+(D.y-a)*Math.sin(e.angle);ee+=P(o-61,-9,27)*p}n.labelRise=y*36+b*26+E+Math.abs(te)*30+di(e);let ne=1/cs[e.id];n.body.position.set((ee+Math.cos(g)*h)*ne,(.5*c.idle*l+.9*T*Math.sin(e.gait*M*2)+m*3.4+E)*ne,Math.sin(g)*h*ne);let re=P((this.floor(i+14,a)-this.floor(i-14,a))/28,-.5,.5),ie=P((this.floor(i,a+14)-this.floor(i,a-14))/28,-.5,.5),ae=S||v||e.perch?0:.85,oe=Math.cos(e.angle),se=Math.sin(e.angle),ce=ae*(re*oe+ie*se),le=ae*(-re*se+ie*oe),O=1-Math.exp(-t*14);n.pitch=n.root.visible&&Number.isFinite(n.pitch)?n.pitch+(ce-n.pitch)*O:ce,n.roll=n.root.visible&&Number.isFinite(n.roll)?n.roll+(le-n.roll)*O:le,n.root.rotation.set(-n.roll,-e.angle,n.pitch,`YZX`);let ue=P((e.pushX*oe+e.pushY*se)*63e-5,-.32,.32);n.body.rotation.set(y*1.18+Math.sin(g)*h*.016+b*.28+.03*T*Math.sin(e.gait*M)+e.bank*(v?.53:.1),.02*T*Math.cos(e.gait*M),te+(r.turn||0)+c.raise*.1+ue-Math.cos(g)*h*.016+y*.25-.06*c.low-(v?.21*T:0)),w&&(n.body.position.x+=w.shift*ne,n.body.position.y+=w.lift*ne,n.body.rotation.z+=w.pitch,n.body.rotation.y+=w.turn,n.body.rotation.x+=w.roll,n.labelRise+=w.lift);for(let[t,r]of n.nodes){let[i,a,o]=t.split(`/`),s=2+6*Number(i)+Number(a);r.stress.value=(e.wear.get(s)||0)/Ut(s),o===`base`&&n.keep(Number(i),Number(a),!e.broken.has(s))}let de=y*1.6+b*2.2+(r.arc||0)/20+e.height*3+Math.max(0,(w?.lift||0)-8)/14+Math.abs(w?.roll||0)*.5,fe=w&&Math.abs(w.turn)>.5?.9:0;c.grip=v?void 0:S?0:P(1-Math.max(de,fe),0,1),v&&n.nodes.get(`1/0/base`).object.visible===!1&&(c.grip=void 0);let pe=Number.isFinite(n.gait)?e.gait-n.gait:0;return n.gait=e.gait,c.cycles=pe,c.stride=Sl[e.id],c.floor=this.floor,c.dt=t,n.pose(c),n}exhibit(e,t,n,r,i,a){if(this.stage&&!Gi.away){for(let e of this.actors)e&&this.show(e,!1);this.stage.show(e,ft(i),t,n,r,a)}}draw(e,t,n,r){this.clock.value=z.uTime.value=t;let{cam:i}=this,{cx:a,cz:o,aspect:s,zoom:c,turn:l}=e;for(this.pools(n);this.dents.length&&t-this.dents[0].at>12;)this.heal(this.dents.shift());if(e.orbit){let[t,n,r,a,o,c,l]=e.orbit;i.orbit(t,n,r,a,o,c,s,l)}else i.frame(a,o,s,c,l,e.replay?null:n.player);Ol.setFromProjectionMatrix(kl.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse));let u=d(n);this.setHome(u),this.under.begin();for(let e of z.uWin.value)e.w=0;for(let e of z.uPush.value)e.y=-9999;let f=0;for(let t of n.units){let a=this.actors[t.index];if(!a)continue;let o=45+(t.height||0)*66+(mt(t)?24+(t.flightRise||0):0);if(Dl.center.set(t.x,Math.max(0,this.floor(t.x,t.y))+o,t.y),Dl.radius=143+o,e.orbit&&!this.portrait||t.burrow||t.respawn||!Ol.intersectsSphere(Dl)||!n.visible(t,u)){this.show(a,!1),a.lastTurn=null;continue}this.animate(t,r),this.show(a,!0),a.shades(this.world.shade);let s=a.root.position;Tl.copy(s),Tl.y+=19,Tl.applyMatrix4(i.matrixWorldInverse),z.uWin.value[f]?.set(Tl.x,Tl.y,-Tl.z,+!this.portrait),a.hid=(a.hid||0)+(this.behind(s)-(a.hid||0))*(1-Math.exp(-r*9)),z.uHid.value[f]=a.hid;let c=this.floor(s.x,s.z),l=Math.max(0,s.y-c);z.uPush.value[f]?.set(s.x,l>40?-9999:c,s.z,66),f++,this.shadowUnder(a,t,c,l)}this.under.finish(),this.things(n,t,e,r),this.picture(t,this.r.domElement.width,this.r.domElement.height)}behind(e){let{map:t}=this.world;if(!t.over)return 0;let n=this.cam.matrixWorld.elements,r=n[12]-e.x,i=n[14]-e.z,a=Math.hypot(r,i)||1,o=e.y+24;for(let s=30;s<420;s+=26)if(t.at(e.x+r/a*s,e.z+i/a*s,t.top)>o+(n[13]-o)/a*s)return 1;return 0}spells(e,t,n){this.cast={view:e,charge:n}}things(e,t,n,r){let{live:i}=this.world,{crowd:a,cam:o}=this,s=(e,t,n,r)=>(Dl.center.set(e,this.bed(e,n)+t,n),Dl.radius=r,Ol.intersectsSphere(Dl));i.begin(),this.invite(),a.begin(),this.props.draw(e,t,s,this),this.debris.draw(r);for(let t of Ht(e)){if(!s(t.x,20,t.y,60))continue;let n=jt(t,e.age);a.helper(t,n,this.bed(n.x,n.y),u(e,t.side))}for(let n of e.volleys){if(!s(n.x,50,n.y,60))continue;let r=Math.hypot(n.target.x-n.from.x,n.target.y-n.from.y)||1,i=Math.min(1,Math.hypot(n.x-n.target.x,n.y-n.target.y)/r);a.put(`hornet`,n.x,this.bed(n.x,n.y)+22+66*i,n.y,Math.atan2(n.target.y-n.y,n.target.x-n.x),{pitch:-.5*(1-i),act:1-i,side:u(e,n.from.side),scale:.95,beat:t*97+n.from.x})}n.orbit&&Number.isFinite(n.scoutTime)&&this.scouts(n,o),this.effects.sees=s,this.cast&&this.effects.frame(this.cast.view,e,this.cast.charge,t,r),this.cast=null,i.finish(),a.finish();let{shade:c}=this.world,{trap:l}=this.effects;l.plate.visible&&l.shades(c);for(let e of this.debris.parts)c.touch(e.p.x,e.p.y,e.p.z,90);c.known=!0}scouts(e,t){let n=e.scoutTime,r=Math.sin(t.yaw),i=Math.cos(t.yaw),a=this.field.battle===`clash`;for(let o=0;o<3;o++){let s=(n-1.27)*351-101*o,c=(a?277:190)+o*48+35*Math.sin(n*2.8+o);this.crowd.put(`hornet`,e.cx+s*i+c*r,(a?275:this.field.site.y+339)+39*Math.sin(2.65*n-o*.93)-o*27,e.cz-s*r+c*i,-t.yaw,{pitch:.17*Math.cos(n*2.65-o*.93),scale:1.5-o*.1,step:n,beat:n*97+o})}}shadowUnder(e,t,n,r){let i=Math.exp(-r/34);if(i<.05||t.wet&&!mt(t)&&n<2)return;let a=[];for(let t of e.feet)t.claw||!t.set||t.lift>2.5||!e.planted||a.push({x:t.now.x,z:t.now.z,k:.5*(1-t.lift/2.5)});this.under.add(e.root.position.x,e.root.position.z,t.angle,Cl[t.id],wl[t.id],.62*i,5.5,a)}pools(e){for(let e of z.uPool.value)e.z=0;for(let t of e?.zones||[])t.kind===`pool`&&(e.player.id===5||t.side!==e.player.side)&&z.uPool.value[t.side].set(t.x,t.y,t.radius,Math.min(1,t.time*3.7,(t.life-t.time)*6))}picture(e,t,n,r=null){if(Gi.away)return;let{r:i,cam:a,world:o,lens:s}=this;Ui(i),i.toneMapping=0,i.shadowMap.enabled=!1;let c=i.autoClear;i.autoClear=!1,o.ready(i,a,Math.max(0,a.lookFloor??0)),s.size(i,t,n,Vi.samples??this.samples),z.uSteps.value=Math.max(1,s.main.samples),o.ground.mesh.renderOrder=o.ground.skin.renderOrder=Vi.last?2.5:0,i.setRenderTarget(s.main);let l=o.look.empty||o.look.fog;i.setClearColor(new ve(l[0],l[1],l[2]).multiplyScalar(o.look.expose),1),i.clear(),i.render(this.scene,a),s.develop(i,e,r,this.effects.bent?this.effects.bends.scene:null,a),i.setRenderTarget(null),i.autoClear=c}},Nl=class{constructor(e){this.r=new Le({canvas:e,antialias:!1,alpha:!1,powerPreference:`high-performance`}),this.s=new le,this.camera=new ae(-1,1,1,-1,0,2),this.camera.position.z=1;let t=this.u={art:{value:null},time:{value:0},view:{value:new k},night:{value:0},mapHeight:{value:1200},ripples:{value:Array.from({length:6},()=>new k(-900,-900,-5,0))}};this.index=0;let n=new w({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 screen;void main(){screen=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
    varying vec2 screen;
    uniform sampler2D art;
    uniform vec4 view, ripples[6];
    uniform float time,night,mapHeight;
    float wave(vec2 q, float t) {
      return sin(dot(q,vec2(.073,.171))+t*2.62+1.7*sin(q.y*.031+t))+
       .63*sin(q.x*.152-q.y*.119+t*2.6)+.39*cos(q.x*.08+q.y*.31-t*3.);
    }
    void main(){
      vec2 p=view.xy+screen*view.zw;
      vec2 size=vec2(1200.,mapHeight);
      vec2 uv=p/size;
      vec3 base=texture2D(art,uv).rgb;
      vec2 side=abs(p-vec2(600.,590.));
      float inlet=smoothstep(273.,389.,side.x)*(1.-smoothstep(136.,209.,side.y));
      if(mapHeight>1300.)inlet=smoothstep(.19,.27,uv.y)*(1.-smoothstep(.69,.78,uv.y));
      float water=inlet*smoothstep(-.03,.19,base.g-base.r)*smoothstep(.11,.4,base.b);
      float fronds=smoothstep(.005,.123,base.g-base.r*.83)*smoothstep(-.12,.12,base.g-base.b);
      float purple=smoothstep(-.02,.16,base.r-base.g)*smoothstep(.0,.13,base.b-base.g);
      float beds=1.-smoothstep(.62,1.17,length((side-vec2(241.,260.))/vec2(121.,115.)));
      float border=smoothstep(452.,557.,side.x)+smoothstep(430.,565.,side.y);
      if(mapHeight>1300.)border=1.;
      float leaf=clamp(fronds+night*purple,0.,1.)*clamp(border+beds+.2,0.,1.)*(1.-water);
      float t=time;
      float wind=sin(t*1.76+p.x*.013+p.y*.014)+.52*sin(t*3.+p.x*.024-p.y*.012);
      float tip=.54+.46*sin(p.y*.085+p.x*.031);
      vec2 motion=leaf*vec2(2.56*wind,.78*sin(time*2.6+p.x*.026))*(.53+tip);
      float light=0.;
      if(inlet>.001){
        float w=wave(p,t);
        motion+=water*vec2(w,cos(p.y*.141+sin(p.x*.094+t)+t*2.74))*.98;
        light+=water*(smoothstep(1.51,1.9,w)*.26+.073*w);
        for(int i=0;i<6;i++){
          vec4 hit=ripples[i];
          float a=t-hit.z;
          if(a<0.||a>1.24)continue;
          vec2 d=p-hit.xy;
          float r=length(d), front=r-a*103.;
          float h=exp(-abs(front)*.092)*(1.-a*.8)*water*hit.w;
          motion+=d/max(r,.01)*sin(front*.62)*h*4.5;
          light+=max(0.,cos(front*.64))*h*.61;
        }
      }
      vec3 ink=texture2D(art,(p+motion)/size).rgb;
      ink+=vec3(.55,.96,1.)*light;
      ink*=1.+leaf*.031*wind+.033*cos(p.x*.009+p.y*.012+t*.52);
      ink*=1.-.23*smoothstep(.31,.68,length(screen-.5));
      gl_FragColor=vec4(ink,1.);
    }`});this.s.add(new j(new ee(2,2),n))}set(e,t,n){this.u.mapHeight.value=n;let r=new _e(e);r.flipY=!1,r.needsUpdate=!0,this.u.art.value?.dispose(),this.u.art.value=r,this.u.night.value=+(t===1),this.u.ripples.value.forEach(e=>e.z=-5)}ripple(e,t,n,r){this.u.ripples.value[this.index++%6].set(e,t,n,r)}render(e,t){this.u.time.value=t,this.u.view.value.set(e.x,e.y,e.w,e.h),this.r.render(this.s,this.camera)}};function Pl(e){let n=new Image;return n.src=t(e),n.decode().then(()=>n)}function Fl(e,t=e,n=!1){let r=document.createElement(`canvas`);return r.width=e,r.height=t,r.getContext(`2d`,{willReadFrequently:n})}var Il=class{constructor(){this.pool=new Map,this.stamp=Fl(192),this.shade=Fl(144),this.stencil=Fl(64),this.patch=this.stencil.createImageData(64,64)}async load(e,t){let n=new Set(e);for(let[e,t]of this.pool)if(!n.has(e)){for(let e of t)e.img.close?.();this.pool.delete(e)}let r=Fl(640,384,!0),i=0;for(let e of n){if(!this.pool.has(e)){let t=await Promise.all(Array.from({length:8},async(t,n)=>{let i=`sprites/`+e+`-`+n,[a,o]=await Promise.all([Pl(i+`.webp`),Pl(i+`.png`)]);r.clearRect(0,0,640,384),r.drawImage(o,0,0);let s=r.getImageData(0,0,640,384).data,c=new Uint8Array(245760);for(let e=0;e<c.length;e++)c[e]=Math.round(s[4*e]/10);return{ids:c,img:await createImageBitmap(a)}}));this.pool.set(e,t)}t?.(++i/n.size)}}current(e){let{clip:t,frame:n,width:r}=Be(e),{ids:i,img:a}=this.pool.get(e.id)[t],o=n%10*64,s=Math.floor(n/10)*64;return{ids:i,img:a,x:o,y:s,width:r,start:o+640*s}}contact(e,t,n){let{ids:r,width:i,start:a}=this.current(e),o=n-e.angle,s=Math.cos(o),c=Math.sin(o),l=Math.sin(n-t.angle)*Math.min(9,Math.hypot(e.x-t.x,e.y-t.y)*64/i);for(let t=-43;t<=21;t+=.66)for(let n of[0,-1,1,-2,2,-3,3]){let o=Math.floor(32+t*s-(n+l)*c),u=Math.floor(32+t*c+(n+l)*s);if(o<0||o>=64||u<0||u>=64)continue;let d=r[a+u*640+o];if(!d||e.broken.has(d))continue;let f=Math.cos(e.angle)*i/64,p=Math.sin(e.angle)*i/64;return{key:d,point:{x:e.x+(o-32)*f-(u-32)*p,y:e.y+(o-32)*p+(u-32)*f}}}return null}silhouette(e,t,n,r=this.stamp){let{start:i,ids:a}=e,o=this.patch.data;for(let e=0;e<64;e++)for(let n=0;n<64;n++){let r=4*(e*64+n),s=a[i+e*640+n];o[r]=255,o[r+1]=22,o[r+2]=4,o[r+3]=t.has(s)?255:0}this.stencil.putImageData(this.patch,0,0),r.globalCompositeOperation=n,r.drawImage(this.stencil.canvas,0,0,r.canvas.width,r.canvas.height),r.globalCompositeOperation=`source-over`}extract(e,t){let n=this.current(e),{img:r,x:i,y:a,width:o}=n;this.stamp.clearRect(0,0,192,192),this.stamp.drawImage(r,i*3,a*3,192,192,0,0,192,192),this.silhouette(n,new Set([t]),`destination-in`);let s=Fl(192);return s.drawImage(this.stamp.canvas,0,0),{img:s.canvas,width:o}}shadow(e,t,n,r=t.angle){let i=this.current(t),{img:a,x:o,y:s,width:c}=i,l=this.shade;l.clearRect(0,0,144,144),l.drawImage(a,o*3,s*3,192,192,0,0,144,144),l.globalCompositeOperation=`source-in`,l.fillStyle=t.wet?`#0a4059`:`#221427`,l.fillRect(0,0,144,144),l.globalCompositeOperation=`source-over`,t.broken.size&&this.silhouette(i,t.broken,`destination-out`,l),e.save(),e.translate(5+n*.57,6+n*.64),e.rotate(r),e.globalAlpha*=.54/(1+n*.012),e.drawImage(l.canvas,-c*.5,-c*.5,c,c),e.restore()}draw(e,t,n){let r=this.current(t),{img:i,x:a,y:o,width:s}=r,c=[];for(let[e,n]of t.wear)n>=Ut(e)*.6&&c.push(e);if(!t.broken.size&&!c.length&&!t.flash){e.drawImage(i,a*3,o*3,192,192,-s/2,-s/2,s,s);return}let l=this.stamp;l.clearRect(0,0,192,192),l.drawImage(i,a*3,o*3,192,192,0,0,192,192),t.broken.size&&this.silhouette(r,t.broken,`destination-out`),c.length&&(l.globalAlpha=.53+.39*Math.sin(n*22),this.silhouette(r,new Set(c),`source-atop`),l.globalAlpha=1),t.flash&&(l.globalCompositeOperation=`source-atop`,l.fillStyle=`rgba(255,245,215,`+Math.min(.82,t.flash*7)+`)`,l.fillRect(0,0,192,192),l.globalCompositeOperation=`source-over`),e.drawImage(l.canvas,-s/2,-s/2,s,s)}},Ll=2*Math.PI,Rl=1/120,zl=6e3*Rl,Bl=0,Vl=1,Hl=2,Ul=3,Wl=4,Gl=class{constructor(e){this.names=e.map(e=>e[0]),this.kinds=Uint8Array.from(e.map(e=>e[1])),this.n=e.length,this.refs=[],this.count=0,this.prev=new Float64Array(this.n*8),this.live=[],this.liveCount=0,this.keep=new Float64Array(this.n*8),this.mask=new Uint32Array(8)}grow(e){if(this.prev.length>=e*this.n)return;let t=Math.max(e,this.prev.length/this.n*2);this.prev=new Float64Array(t*this.n),this.keep=new Float64Array(t*this.n),this.mask=new Uint32Array(t)}capture(e){let{names:t,n}=this;this.grow(e.length);for(let r=0;r<e.length;r++){let i=e[r];this.refs[r]=i;for(let e=0;e<n;e++){let a=i[t[e]];this.prev[r*n+e]=typeof a==`number`?a:NaN}}for(let t=e.length;t<this.count;t++)this.refs[t]=null;this.count=e.length}snap(e,t){return!1}find(e,t){for(let n=t;n<this.count;n++)if(this.refs[n]===e)return n;return-1}apply(e,t){let{names:n,kinds:r,n:i,prev:a,keep:o}=this,s=0;this.liveCount=0;for(let c=0;c<e.length;c++){let l=e[c],u=this.find(l,s);if(u<0||(s=u+1,this.snap(l,u)))continue;let d=u*i,f=0,p=this.liveCount;for(let e=0;e<i;e++){let s=l[n[e]],c=a[d+e];if(r[e]===Bl){let r=l[n[e+1]],u=a[d+e+1];if(e++,typeof s!=`number`||typeof r!=`number`||c!==c||u!==u)continue;let m=s-c,h=r-u;if(m*m+h*h>zl*zl||!m&&!h)continue;o[p*i+e-1]=s,o[p*i+e]=r,l[n[e-1]]=c+m*t,l[n[e]]=u+h*t,f|=3<<e-1;continue}if(typeof s!=`number`||c!==c||s!==s)continue;let u=s;switch(r[e]){case Vl:{let e=s-c;if(e-=Ll*Math.round(e/Ll),Math.abs(e)>.5)continue;u=s-e*(1-t);break}case Hl:u=c+(s-c)*t;break;case Ul:if(Math.abs(s-c)>.5)continue;u=c+(s-c)*t;break;case Wl:if(s>c||c-s>2.5*Rl)continue;u=c+(s-c)*t}u!==s&&(o[p*i+e]=s,l[n[e]]=u,f|=1<<e)}f&&(this.live[p]=l,this.mask[p]=f,this.liveCount++)}}restore(){let{names:e,n:t,keep:n}=this;for(let r=this.liveCount-1;r>=0;r--){let i=this.live[r],a=this.mask[r];for(let o=0;o<t;o++)a&1<<o&&(i[e[o]]=n[r*t+o]);this.live[r]=null}this.liveCount=0}},Kl=class extends Gl{constructor(){super([[`x`,Bl],[`y`,Bl],[`angle`,Vl],[`height`,Hl],[`flightRise`,Hl],[`travel`,Hl],[`bank`,Hl],[`depth`,Hl],[`age`,Ul],[`gait`,Ul],[`stagger`,Wl],[`flinch`,Wl],[`punch`,Wl],[`shotPose`,Wl],[`flash`,Wl]]),this.state=new Uint8Array(8),this.toss=[],this.act=[],this.elapsed=new Float64Array(8),this.acting=[],this.actKeep=new Float64Array(8),this.actCount=0}capture(e){super.capture(e);for(let t=0;t<e.length;t++){let n=e[t];this.state[t]=+(n.respawn>0)|(n.burrow>0?2:0),this.toss[t]=n.tossFrom||null,this.act[t]=n.action||null,this.elapsed[t]=typeof n.action?.elapsed==`number`?n.action.elapsed:NaN}}snap(e,t){let n=+(e.respawn>0)|(e.burrow>0?2:0);return n!==this.state[t]||!!(n&1)||(e.tossFrom||null)!==this.toss[t]}apply(e,t){super.apply(e,t),this.actCount=0;let n=0;for(let r=0;r<e.length;r++){let i=e[r],a=this.find(i,n);if(a<0)continue;n=a+1;let o=i.action;if(!o||o!==this.act[a]||this.snap(i,a))continue;let s=o.elapsed,c=this.elapsed[a];typeof s!=`number`||c!==c||s<=c||s-c>2.5*Rl||(this.acting[this.actCount]=o,this.actKeep[this.actCount++]=s,o.elapsed=c+(s-c)*t)}}restore(){for(let e=this.actCount-1;e>=0;e--)this.acting[e].elapsed=this.actKeep[e],this.acting[e]=null;this.actCount=0,super.restore()}},ql=new WeakMap,Jl=e=>e&&ql.get(e)||null,Yl=class{constructor(e){this.m=e,this.heroes=new Kl,this.helpers=new Gl([[`x`,Bl],[`y`,Bl],[`angle`,Vl],[`step`,Ul],[`cool`,Wl]]),this.fallen=new Gl([[`x`,Bl],[`y`,Bl],[`angle`,Vl]]),this.shots=new Gl([[`x`,Bl],[`y`,Bl],[`d`,Hl]]),this.volleys=new Gl([[`x`,Bl],[`y`,Bl]]),this.alpha=1,this.ready=!1,this.applied=!1,this.jumped=!0}before(){this.applied&&this.restore();let e=this.m;f(e),this.heroes.capture(e.units),this.helpers.capture(e.helpers||Xl),this.fallen.capture(e.fallen||Xl),this.shots.capture(e.shots||Xl),this.volleys.capture(e.volleys||Xl),this.ready=!0,this.alpha=1}show(e){return this.alpha=e>0?e<1?e:1:0,this}jump(){this.applied&&this.restore(),this.ready=!1,this.alpha=1,this.jumped=!0,f(this.m)}apply(){if(this.applied||!this.ready||this.alpha>=1)return!1;let e=this.m,t=this.alpha;return this.heroes.apply(e.units,t),this.helpers.apply(e.helpers||Xl,t),this.fallen.apply(e.fallen||Xl,t),this.shots.apply(e.shots||Xl,t),this.volleys.apply(e.volleys||Xl,t),this.applied=!0,!0}restore(){this.applied&&=(this.volleys.restore(),this.shots.restore(),this.fallen.restore(),this.helpers.restore(),this.heroes.restore(),!1)}},Xl=[];function Zl(e){let t=new Yl(e);return ql.set(e,t),t}function Ql(e,t){let n=Jl(e),r=!!n?.apply();try{return t()}finally{r&&n.restore()}}var $l=[48e4,675e3,9e5,1296e3,18e5,2457600,3686400,8294400],eu=[`auto`,`round`,`shape`],tu={auto:`자동`,round:`적게`,shape:`많이`},nu=class{constructor(e=8,t=8){this.level=e<=4||t<=2?1:2,this.target=60,this.displayMs=0,this.displayFrames=0,this.delay=0,this.mode=`auto`,this.nextLevel=null,this.inMatch=!1,this.top=5,this.lean=this.rated=!1,this.reset()}get pixels(){return $l[this.level]}get samples(){return this.lean||this.target>60||this.level<2||this.level>6?2:4}get round(){return this.mode===`auto`?this.level<2:this.mode===`round`}reset(){this.elapsed=this.frames=this.fast=this.slow=0}beginMatch(){this.nextLevel!=null&&(this.level=this.nextLevel),this.inMatch=!0,this.nextLevel=null,this.reset()}rate(e,t){this.rated=!0;let n=450/this.target,r=()=>e(Math.min(this.pixels,t),this.samples),i=r();for(i>n&&this.samples>2&&(this.lean=!0,i=r());i>n*1.7&&this.level>0;)this.level--,i=r();for(;i<n&&this.pixels<t&&this.level<$l.length-1;)this.level++,i=r(),i>n&&this.level--;this.top=Math.max(5,this.level)}observeDisplay(e){if(this.target===120||!(e>0)||(this.displayMs+=e,++this.displayFrames<24))return;let t=this.displayMs/this.displayFrames;this.displayMs=this.displayFrames=0,t<8.95?this.target=120:t<=10.4?this.target=Math.max(this.target,100):t<=12&&(this.target=Math.max(this.target,90))}sample(e){if(!(e>0)||e>500)return this.reset(),!1;if(this.delay=Math.max(0,this.delay-e),this.elapsed+=e,this.frames++,this.observeDisplay(e),this.elapsed<750||this.frames<6)return!1;let t=this.elapsed/this.frames,n=this.target>60,r=this.level===0,i=1e3/this.target,a=n?this.level<2?i*1.015:i*.875:r?17.8:17.2,o=n?i*(this.level>1?1.066:1.103):20.5;this.fast=!this.delay&&t<a?this.fast+this.elapsed:0,this.slow=t>o?this.slow+this.elapsed:0,this.fps=Math.round(1e3/t),this.elapsed=this.frames=0;let s=this.level,c=s===1&&t<17?2220:1490;return t>34||this.slow>=c?this.level=Math.max(0,s-(t>40?2:1)):this.fast>(r&&!n?1460:5900)&&(this.level=Math.min(this.top,s+1)),t>o&&(this.nextLevel=null),this.inMatch&&this.level>s&&s>=2?(this.nextLevel=this.level,this.level=s,this.fast=0,!1):this.level!==s&&(this.nextLevel=null,this.level<s&&(this.delay=this.level>0?15500:n?12e3:0),this.level<s&&(this.top=Math.max(5,Math.min(this.top,this.level))),this.reset(),!0)}},ru=[`#43dfff`,`#ff5556`];function q(e,t,n,r,i,a,o=2,s=0,c=M){e.beginPath(),e.arc(t,n,r,s,c),i&&(e.fillStyle=i,e.fill()),a&&(e.strokeStyle=a,e.lineWidth=o,e.stroke())}function iu(e,t,n,r,i,a){e.font=`900 `+i+`px "Pretendard Variable",sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineWidth=4,e.lineJoin=`round`,e.strokeStyle=`#121a2e`,e.strokeText(r,t,n),e.fillStyle=a,e.fillText(r,t,n)}function au(e,t,n,r,i,a){e.fillStyle=a,e.beginPath(),e.ellipse(t,n,r,i,0,0,M),e.fill()}function ou(e,t,n,r,i,a,o){e.fillStyle=`#121723`,e.fillRect(t-r/2-2,n-2,r+4,i+4),e.fillStyle=o,e.fillRect(t-r/2,n,r*P(a,0,1),i)}function su(e,t,n,r,i,a){e.drawImage(t,n%3*512,Math.floor(n/3)*512,512,512,r-a/2,i-a/2,a,a)}function cu(e,t,n,r,i,a){let o=Pt(t,n),s=o.kind,c=Mt(t,o);if(e.save(),e.translate(t.x,t.y),e.rotate(r),e.fillStyle=a?`#ff4c4038`:`#59f3ff54`,e.strokeStyle=a?`#ff6949`:`#daffff`,e.lineWidth=a?2:3,e.beginPath(),Vt(s))e.arc(0,0,c,0,M);else if(It(s)||s===`spray`||s===`mist`){let t=s===`spray`?16:30;e.moveTo(0,-t),e.lineTo(c-36,-t),e.lineTo(c-36,-t*1.4),e.lineTo(c,0),e.lineTo(c-36,t*1.4),e.lineTo(c-36,t),e.lineTo(0,t),(s===`dive`||s===`mist`)&&(e.closePath(),e.moveTo(c+70,0),e.arc(c-30,0,100,0,M))}else{let t=s===`arc`?1.25:.69;e.moveTo(0,0),e.arc(0,0,c,-t,t)}e.closePath(),e.fill(),e.stroke(),a||q(e,0,0,52,null,`#fff580`,5,-Math.PI/2,-Math.PI/2+M*i),e.restore()}function lu(e,t,n,r,i){let a=ru[u(i,t.side)];if(e.save(),e.translate(t.x,t.y),t.gone){q(e,0,0,35,`#18172836`,`#27213956`,2),su(e,n,3,0,0,27),e.restore();return}au(e,2,10,45,37,`#1020326b`),q(e,0,0,47,`#262735`,`#112238`,3),q(e,0,0,42,`#404654`,a,4),q(e,0,0,34,`#1b2438`,`#78889a`,1);for(let t=0;t<8;t++){let n=t*M/8+r*.18;q(e,0,0,46,null,`#ffedaa`,2,n,n+.24)}t.hp?(ou(e,0,-57,74,6,t.hp/(t.max||144),a),t.hp<73.44&&su(e,n,3,20,10,48)):(q(e,0,0,51,null,`#fff473`,3+Math.sin(r*8)),t.chew&&q(e,0,0,52,null,`white`,7,-Math.PI/2,-Math.PI/2+t.chew*M),iu(e,0,-65,`가까이 가서 먹기`,14,`#fff677`));let o=Math.sin(r*2.6+t.lane)*2;su(e,n,t.lane,0,o,74+t.flash*74),e.restore()}var uu=class{constructor(e,t){this.tide=new Nl(e),this.budget=new nu(navigator.hardwareConcurrency,navigator.deviceMemory),this.layer=t,this.c=t.getContext(`2d`),this.view={x:0,y:0,w:1200,h:1200},this.reels=new Il,this.strokes=new dr,this.foreground=new dr(null,null,!0),this.scars=[],this.bursts=[],this.castStart=-10,this.castLag=0,this.t=0,this.shake=0,this.fx=[],this.zoom=1,this.pick=bi,this.tactical=xi,this.resize()}async init(e,{visit:t=3}={}){this.fields=e,this.legacy=!!globalThis.flatEdition,this.maps=[],this.scenes=new Map,this.turn=0,this.legacy?(this.maps=await Promise.all(e.filter(e=>!e.siege).map(e=>Pl(e.art))),this.atlas=await Pl(`fruit.png`),this.forest=await Pl(`trees.png`),this.set(0)):t!=null&&await this.visit(t),this.resize()}async visit(e){if(!this.fields[e].siege)throw Error(`Expected a 3D field`);if(this.wanted=e,!this.scenes.has(e)){this.building??=new Map;let t=this.building.get(e);if(!t){let n=new Ml(this.tide.r,this.fields[e]);t=n.init().then(()=>this.scenes.set(e,n)).finally(()=>this.building.delete(e)),this.building.set(e,t)}await t}this.wanted===e&&(this.habitat=this.scenes.get(e),this.set(e),this.habitat.lastShadow=0)}set(e){this.stage!==e&&(this.stage=e,this.live=!!this.fields[e].siege,this.width=Ve(this.fields[e]),this.destination=null,this.habitat?.reset(),this.mapHeight=this.fields[e].height,this.live||this.tide.set(this.maps[e],e,this.mapHeight),this.fx=[],this.shake=0,this.focus=null)}async prepare(e,t=()=>{}){if(this.replayCamera=null,this.aids=[],this.finale=null,this.cinematic=e.cinematic!==!1,this.budget.beginMatch(),this.budget.mode=e.shadows||`auto`,this.focus=null,this.destination=null,this.scars=[],this.bursts=[],this.castStart=-10,this.fx=[],this.shake=0,this.hitStop=0,this.recoil=0,this.hitAge=1,this.kick=0,this.live){this.trackingZoom=this.zoom;let n=e.setup?.seats,r=e.skins||(n?n.map(e=>e?.skin??null):[]),i=e.teams?e.teams.flat():n.map(e=>e.id),a=Number.isInteger(e.local)?+(e.local>=3):void 0;return await this.habitat.prepare(i,t,r,a),this.budget.rated||this.habitat.rate(this.budget),this.habitat.contact.bind(this.habitat)}return await this.reels.load(e.teams.flat(),t),this.reels.contact.bind(this.reels)}reset(e){Object.assign(this,{fx:[],aids:[],bursts:[],scars:[],shake:0,hitStop:0,recoil:0,kick:0,hitAge:1,finale:null,replayCamera:null,castStart:-10,focus:null,destination:null}),Ir(e.units),Object.assign(this,ii(!!e.practice,e)),this.trackingZoom=this.zoom,this.live&&(this.habitat.flecks=[],this.habitat.catchUp(e)),Jl(e)?.jump()}resize(){let e=document.body.classList.contains(`choosing`),t=this.live?e?4096e3:1512e3:185e4,n=Math.min(2,devicePixelRatio,Math.sqrt(t/(innerWidth*innerHeight))),r=Math.round(innerWidth*n),i=Math.round(innerHeight*n),a=this.live&&!e?Math.min(devicePixelRatio/n,Math.sqrt(this.budget.pixels/(r*i))):1,o=Math.round(r*a),s=Math.round(i*a),c=this.tide.r;(c.domElement.width!==o||c.domElement.height!==s)&&c.setSize(o,s,!1),this.layer.width!==r&&(this.layer.width=r),this.layer.height!==i&&(this.layer.height=i)}toWorld(e,t){if(this.live)return this.habitat.cam.ground(e/innerWidth,t/innerHeight);let n=this.view,r=n.x+e*n.w/innerWidth,i=n.y+t*n.h/innerHeight;return{x:r,y:i+(this.live?Ye(r,i):0)}}event(e,t){if(e.type===`nibble`||e.type===`ready`||!p(t,e)||(Rn(this,t,e),Lr(this,t,e),e.type===`aid`||e.type===`cast`&&e.kind===`snare`&&!n(t,e.side))||(Zr(this,e,t),e.type===`bounty`))return;if(this.live){this.habitat.event(e);return}if([`rupture`,`land`,`impact`,`shoot`,`hatch`,`parry`,`dust`,`resist`,`hit`,`guard`,`crack`,`ko`].includes(e.type)||e.kind===`helper`)return;let r={...e,t:0,life:.35,enemy:!n(t,e.side)};e.type===`splash`||e.type===`wake`?(this.tide.ripple(e.x,e.y,this.t,e.type===`wake`?.47:1.1),r.life=e.type===`wake`?.46:.78):e.type===`eat`?r.life=.91:e.type===`break`?(r.part=this.reels.extract(e.unit,e.key),r.life=2.3,r.dx=(Math.random()-.5)*270,r.dy=(Math.random()-.5)*220):e.type===`attack`&&(r.life=.49),this.fx.push(r)}effects(e,t){for(let n of this.fx){(n.first||n.type!==`spark`&&n.type!==`text`)&&(n.t+=t),n.first=!0;let r=P(n.t/n.life,0,1),i=1-r;if(e.save(),e.translate(n.x,n.y),e.globalAlpha=Math.min(1,i*1.7),n.part){let{img:t,width:a}=n.part;e.translate(n.dx*(1-i**5),n.dy*(1-i**5)-Math.abs(Math.sin(Math.min(1,r*2)*M))*33*i),e.rotate(n.angle+6*(1-i**4)),e.drawImage(t,-a/2,-a/2,a,a)}else if(n.type===`spark`)or(e,n,r,n.angle);else if(n.type===`text`)iu(e,n.offset*(1+r*.42),(n.priority?-44:-16)-46*(1-i*i),n.caption,n.big?21:17,n.color);else if(n.type===`attack`){if(r>.19){e.rotate(n.angle);let t=n.slot===1,a=n.enemy?`#ffb368`:`#b2feff`,o=(t?55:40)+r*(It(n.kind)?139:67);q(e,0,0,o,null,a,4*i,Vt(n.kind)?0:-.87,Vt(n.kind)?M:.87),q(e,0,0,o+9,null,`#ffecd5`,2*i,-.52,.53)}}else if(n.type===`splash`||n.type===`wake`){let t=n.type===`splash`;if(e.rotate(n.angle),q(e,0,0,(t?29:8)+r*(t?67:43),null,`#d7ffffab`,1+2*i,t?0:1.65,t?M:4.64),t)for(let t=0;t<16;t++){let n=t*2.4,a=29+r*(21+t%5*9);q(e,a*Math.cos(n),a*Math.sin(n)-32*r*i,1+3*i,`#beffff`)}}else if([`eat`,`spritz`].includes(n.type)){let t=`#ffe87f`,a=n.type===`eat`?93:29;for(let n=0;n<13;n++){let r=n*2.4,o=(1-i*i)*a*(.64+.45*Math.sin(21*n))+9;e.save(),e.rotate(r),e.fillStyle=n%3?t:`white`,e.beginPath(),e.moveTo(o-22*i,0),e.lineTo(o,4*i),e.lineTo(o+14*i,0),e.lineTo(o,-4*i),e.fill(),e.restore()}q(e,0,0,8+a*r*.76,null,t,5*i),n.type===`eat`&&iu(e,0,-20-r*45,`먹이 획득`,20,`#fff7ad`)}e.restore()}this.fx=this.fx.filter(e=>e.t<e.life)}insect(e,t,r){let i=ru[u(t,r.side)],a=r===t.player,o=r.stagger?Yr(r)*27:r.action?.slot===2?Math.sin(Math.PI*r.action.elapsed/r.action.duration)*14:0,s=Xr(r),c=r.action||Nr(r)?gr(r,{raise:0,fly:0,strike:0})||Rr(r,{walk:0,fly:0},t.age,null,!1):null,l=r.angle-(c?.turn||0),d=(hr(r.action)+(c?.lift||0))*.61+(mt(r)?14+2*Math.sin(10*this.t):0)+o+r.height*32+(s.arc||0)*.64;e.save(),e.translate(s.x,s.y),(a||r.guarding||r.invul)&&a&&(e.save(),e.rotate(r.angle),e.fillStyle=`#fff58b`,e.beginPath(),e.moveTo(69,0),e.lineTo(55,-7),e.lineTo(55,7),e.fill(),e.restore()),r.wet&&(au(e,0,8,41,27,`#00607452`),q(e,0,0,38,null,`#8af6ec99`,2,r.angle-.8,r.angle+.8));let f=!r.perch&&r.terrain===`grass`&&!r.vision&&!mt(r)&&n(t,r.side);f&&(e.globalAlpha=.71),this.reels.shadow(e,r,d,l),e.save();let p=P(r.flinch/.169,0,1)**2*10;if(e.translate(Math.cos(r.flinchAngle)*p,-d+Math.sin(r.flinchAngle)*p),e.rotate(l),e.translate(9*(r.punch/.148)**2+(c?.shift||0),0),r.wet&&(e.globalAlpha=(r.id===5?.86:.92)-r.depth*.28),this.reels.draw(e,r,this.t),r.wet){e.globalAlpha=.16+.42*r.depth;for(let t=0;t<8;t++){let n=Math.sin(this.t*4+t*35);au(e,n*24,18*Math.cos(t*17),14+n*8,1.3,`#b5fffd`)}}e.restore(),e.globalAlpha=1;let m=-58-d;ou(e,0,m,68,5,r.hp/r.bio.hp,a?`#9cef6f`:i),e.fillStyle=`#0e2130`,e.fillRect(-35,m+5,70,4),e.fillStyle=`#57bcff`,e.fillRect(-34,m+6,68*r.mana/100,2),a?iu(e,0,m-17,r.tagTime?r.tag:r.perch?`나무 위`:f?`매복`:r.wet?r.id===5?`수중 가속`:`물속`:r.bio.name,15,`#fff4a0`):r.tagTime&&iu(e,0,m-16,r.tag,13,`#fff5bc`),n(t,r.side)&&(q(e,-43,m+3,10,`#0b223c`,i,1.8),iu(e,-43,m+3,r.lane+1,13,`white`)),e.restore()}canopies(e,t,n,r){if(!t.field.trees.length)return;let i=this.forest.width/2,a=(t,a,o,s,c)=>{if(o<r.y-s/2||o>r.y+r.h+s/2)return;let l=n*1.29+a*.029+o*.013;e.save(),e.translate(a+Math.sin(l)*2,o-c),e.rotate(.024*Math.sin(l)+.012*Math.cos(l*1.93)),e.drawImage(this.forest,t%2*i,Math.floor(t/2)*i,i,i,-s/2,-s/2,s,s),e.restore()};for(let[e,[n,r]]of t.field.foliage.entries())a(2+e%2,n,r,172,0);for(let[n,[i,o]]of t.field.trees.entries()){if(o<r.y-150||o>r.y+r.h+150)continue;let s=205+n*17%35;au(e,i+10,o+18,s*.41,s*.32,`#14252158`),a(n%2,i,o,s,13),N(t.player,{x:i,y:o})<150&&!t.player.perch&&q(e,i,o-16,42,null,`#f7ec987d`,2)}}symbols(e,t,r,i){let a=t.player===r,o=n(t,r.side)?a?`#97ea5f`:`#58dcf8`:`#fd6948`,s=Ye(r.x,r.y)+(mt(r)?28:0)+r.height*74;e.save(),e.translate(r.x,r.y-s),r.burrow&&(au(e,0,0,32,23,`#291709bf`),q(e,0,0,33,null,o,3,0,M*r.burrow/lt)),a&&(q(e,0,0,46,null,`#091c16a8`,4),q(e,0,0,46,null,`#f5df9c`,1.6),e.save(),e.rotate(r.angle),e.fillStyle=`#f2dd91`,e.beginPath(),e.moveTo(66,0),e.lineTo(53,6),e.lineTo(53,-6),e.fill(),e.restore()),r.guarding&&(q(e,0,0,67,null,`#64f7ff`,7,r.angle-1.76,r.angle+1.76),q(e,0,0,63,null,`white`,2,r.angle-1.76,r.angle+1.76)),r.shell&&q(e,0,0,52,`#4deffe28`,`#8cd9fb`,1);let c=-64-(r.id===0?12:0);ou(e,0,c,72,7,r.hp/r.bio.hp,o),e.fillStyle=`#08141887`;for(let t=1;t<5;t++)e.fillRect(-36+t*14.4,c,1,7);n(t,r.side)&&(q(e,-43,c+3,9,`#072326`,a?`#f5d37a`:`#498687`,1.5),iu(e,-43,c+3,r.level,12,`#ffeac2`));let l=r.confused?`혼란`:r.burrow?`잠복`:r.tagTime?r.tag:a?r.tunnel?`통나무 통로`:r.perch?`나무 위`:r.wet?r.id===5?`수중 가속`:`물속`:t.visible(r,1-d(t))?``:`풀숲 은신`:``;l&&iu(e,0,c-13,l,15,`#fff4b6`),e.restore()}overlay(e,t,r){this.attackCursor&&q(e,t.player.x,t.player.y,t.player.bio.shot.reach,null,`#ffdb80`,1.8);let i=this.destination;if(i){let t=r*3%1;q(e,i.x,i.y,12+18*t,null,i.attackMove?`#ffbc53`:`#e5ffc2`,2.1),q(e,i.x,i.y,4,`#c7ff6d`)}for(let n of t.zones)n.totem&&(q(e,n.x,n.y,29,`#875130`,`#f3b94e`,4),iu(e,n.x,n.y,`개미`,15,`#ffd463`),ou(e,n.x,n.y-35,49,4,n.hp/n.max,ru[u(t,n.side)]));for(let{z:n,enemy:r}of Dt(t,this.details)){e.save();let i=r?`#ff9975`:`#9deed9`;r&&e.setLineDash([10,6]),q(e,n.x,n.y,n.radius,i+`0c`,i+`ad`,1.4),e.setLineDash([]),iu(e,n.x,n.y-n.radius+10,(r?`적 `:`아군 `)+qt[n.kind]+` · `+vt(n,t.player)+` `+Math.ceil(n.time)+`초`,12,i),e.restore()}for(let[n,r]of t.field.tunnels||[])for(let t of[-1,1])e.save(),e.translate(n+t*159,r-5),e.rotate(t<0?0:Math.PI),e.strokeStyle=`#ffde92`,e.lineWidth=3,e.beginPath(),e.moveTo(-7,-9),e.lineTo(3,0),e.lineTo(-7,9),e.stroke(),e.restore();for(let r of t.wards){if(!r.hp)continue;let i=ru[u(t,r.side)],a=!n(t,r.side),o=r.outer?91:125;ou(e,r.x,r.y-o,r.outer?78:95,7,r.hp/r.max,r.wardLink?.hp?`#bfad87`:i),a&&N(t.player,r)<484&&iu(e,r.x,r.y-o-12,r.outer?`전초 벌집`:r.wardLink?.hp?`안쪽 벌집 · 보호 중`:`안쪽 벌집`,14,`#ffe3b5`),a&&N(t.player,r)<441&&q(e,r.x,r.y,320,`#dc31140d`,`#f68e54a2`,2)}for(let n of t.volleys){let r=N(n,n.target)/Math.max(1,N(n.from,n.target));q(e,n.x,n.y-r*88,8,`#ffeac2`,ru[u(t,n.from.side)],3)}for(let n of Ht(t)){let r=jt(n,t.age);this.live||(au(e,r.x,r.y+4,14*r.scale,6*r.scale,`#10112457`),Ct(n,r,(t,n,r,i,a,o,s,c,l,u,d)=>{if(i<=.04||o<=.04)return;let f=Math.max(.28,i*Math.abs(Math.cos(l))),p=`#`+s.toString(16).padStart(6,`0`);e.beginPath(),d?(e.save(),e.translate(t,r-n*.64),e.rotate(c),e.moveTo(-f,0),e.lineTo(-f*.64,-o),e.lineTo(f*.53,-o*(d===1?.74:.92)),e.lineTo(f,-o*.24),e.lineTo(f*.83,o*.53),e.lineTo(-f*.39,o),e.closePath(),e.lineWidth=d===1?.52:.79,e.strokeStyle=`#281d30`,e.fillStyle=p,e.fill(),e.stroke(),d===3&&(e.strokeStyle=`#378499`,e.lineWidth=.63,e.beginPath(),e.moveTo(-f*.83,0),e.lineTo(f*.92,-.16*o),e.moveTo(-f*.23,0),e.lineTo(f*.47,.53*o),e.stroke()),e.restore()):(e.ellipse(t,r-n*.64,f,Math.max(.27,o),c,0,M),e.fillStyle=p,e.fill(),o>4&&f>5&&(e.strokeStyle=`#291e2e`,e.lineWidth=.87,e.stroke()))})),n.hp>0&&(this.details||n.hp<n.max)&&ou(e,r.x,r.y-r.up*.64-19,26,3,n.hp/n.max,ru[u(t,n.side)])}if(this.live)for(let n of t.food){if(n.gone)continue;ou(e,n.x,n.y-120,145,8,n.hp/n.max,ru[u(t,n.side)]);let r=n.wardLink?.hp?`먹이 창고 · 보호 중`:`먹이 창고`;iu(e,n.x,n.y-140,r,15,n.wardLink?.hp?`#eddbb1`:`#ffe16a`),n.hp||q(e,n.x,n.y,78,`#ffdd3b19`,`#ffe495`,3),n.chew&&q(e,n.x,n.y,78,null,`#fffece`,8,-Math.PI/2,-Math.PI/2+M*n.chew)}for(let n of t.units)if(t.visible(n,d(t))&&n.confused>0)for(let t=0;t<3;t++)iu(e,n.x+29*Math.sin(r*8+t*2.09),n.y-48+7*Math.cos(r*8+t*2.09),`★`,17,`#ffde42`)}draw(e,t,n){return Ql(e,()=>this.paint(e,t,n))}paint(e,t,n){this.t+=t;let r=this.t,i=this.c,a=this.layer.width/this.layer.height,o=e?.player,c=this.mapHeight;this.finale&&(this.finale.owner!==o||!e||e.over||e.age-this.finale.at>1.4)&&(this.finale=null);let l=this.replayCamera,u=!l&&this.cinematic&&this.finale;if(this.live){let c=o,d=Jl(e);d?.jumped&&(d.jumped=!1,this.focus=null);let f=this.trackingZoom+=(this.zoom-this.trackingZoom)*(1-Math.exp(-t*11)),p={x:c.x,y:c.y};this.focus||=p;let m=1-Math.exp(-t*9.8);this.focus.x+=(p.x-this.focus.x)*m,this.focus.y+=(p.y-this.focus.y)*m,this.shake*=Math.exp(-t*18);let h=Qr(this,t),g=e.age-this.castStart-this.castLag,_=this.cinematic&&g>0&&g<.52?.048*Math.sin(g*Math.PI/.52)*(1-g/.52)**2:0,v=this.view={cx:l?.x??this.focus.x+h.x+this.shake*Math.sin(r*180),cz:l?.y??this.focus.y+h.z+this.shake*Math.cos(r*131),aspect:a,zoom:l?.zoom??f*(h.zoom+_),finale:u,turn:l?.turn??this.turn+s(e),replay:!!l,orbit:l?.orbit,scoutTime:l?.scoutTime};this.habitat.aim=n,this.habitat.round=this.budget.round,this.habitat.samples=this.budget.samples,this.habitat.age=e.age,this.habitat.spells?.(this,e,n,t),this.habitat.draw(v,r,e,t),i.resetTransform(),i.clearRect(0,0,this.layer.width,this.layer.height),l||this.tactical(i,e,t,n);return}let f=Qr(this,t),p=Math.min(this.width,c*a,(this.live?Math.max(1e3,a*904):Math.max(850,a*752)*(1+(o?.height||0)*.26))/(l?.zoom??(e?this.zoom:1))),m=p/a,h=o?{x:P(o.x,p/2,this.width-p/2),y:P(o.y,m/2,c-m/2)}:{x:this.width/2,y:c/2};this.focus||=h;let g=1-Math.exp(-t*10);for(let e of[`x`,`y`])this.focus[e]+=(h[e]-this.focus[e])*g;this.shake*=Math.exp(-t*18);let _=this.view={x:this.focus.x-p/2+f.x+this.shake*Math.sin(r*242),y:this.focus.y-m/2+f.z+this.shake*Math.cos(r*181),w:p,h:m};if(l&&(_.x=l.x-p*.5,_.y=l.y-m*.5),_.x=P(_.x,0,Math.max(0,this.width-p)),_.y=P(_.y,0,Math.max(0,c-m)),this.live?this.habitat.draw(_,r,e,t):this.tide.render(_,r),i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,this.layer.width,this.layer.height),!e)return;let v=this.layer.width/p;if(i.setTransform(v,0,0,v,-_.x*v,-_.y*v),!e.field.trees.length)for(let[t,n]of e.field.water)for(let a=0;a<4;a++){let o=t+83*Math.sin(a*14+t)+Math.sin(r*.72+a)*4,s=n+97*Math.cos(a*41.3+n);o<26||o>1174||e.stage||(i.save(),i.translate(o,s),i.rotate(a*33+Math.sin(r*.81+a)*.13),su(i,this.atlas,4,0,0,30+a*9),i.restore())}this.live||(this.canopies(i,e,r,_),e.food.forEach(t=>lu(i,t,this.atlas,r,e))),this.scars.length&&(this.strokes.begin(i),Vn(this,e,this.strokes),this.strokes.finish()),this.overlay(i,e,r);let y=d(e);for(let t of e.units){if(!e.visible(t,y))continue;let n=t.action;t.side!==y&&n&&n.elapsed<.17&&n.slot<2&&cu(i,t,n.slot,n.angle,0,!0)}if(n&&!o.respawn){if(n.slot===3){let t=n.preview||St(e,o,n.point||o);q(i,t.x,t.y,At(o.bio.gift.kind,n.power),`#aafcda26`,`#9eeafa`,1.8)}else cu(i,o,n.slot,n.angle,n.power,!1)}for(let t of e.units.filter(t=>e.visible(t,y)).sort((e,t)=>e.height-t.height||e.y-t.y))this.live||t.burrow?this.symbols(i,e,t,r):this.insect(i,e,t);if(!this.live){for(let[t,n]of e.field.foliage)if(!(n<_.y-130||n>_.y+_.h+130)){for(let a=0;a<31;a++){let o=t*.18+n*.031+a*2.41,s=Math.sin(o)*76,c=Math.cos(o*8)*18,l=5*Math.sin(r*2.4+t+s*.018)+1.7*Math.sin(o+r*4),u=t+s,d=n+16+c,f=8+15*(.5+.5*Math.cos(o*3));i.fillStyle=e.stage===1?a%3?`#71374f9a`:`#d479749a`:a%3?`#47742abd`:`#ceda52cb`,i.beginPath(),i.moveTo(u-.83,d),i.quadraticCurveTo(u-3,d-f*.7,u+s*.16+l,d-f),i.quadraticCurveTo(u+1.4,d-f*.55,u+.85,d),i.fill()}if(e.stage===0)for(let e of[-1,1])i.save(),i.translate(t+e*68,n+26+10*Math.sin(n*e)),i.rotate(e*.32+Math.sin(r*2.1+t*.07)*.093),su(i,this.atlas,5,0,-12,e<0?59:43),i.restore()}}i.save(),Gr(this,e,this.strokes,n,i),this.strokes.lights(i,(e,t,n)=>({x:e,y:t-.61*n})),i.restore(),u&&(i.save(),i.setTransform(this.layer.height/840,0,0,this.layer.height/840,0,0),Fn(this.foreground,u,e.age,a,{x:(u.x-_.x)/p,y:(u.y-_.y-17)/m},i),i.restore()),l||er(i,e,this.details,(e,t,n)=>({x:e,y:t-n*.61,visible:!0}),(e,t,n)=>{i.lineWidth=1.8,i.strokeStyle=n,i.beginPath(),i.arc(e.x,e.y,t,0,M),i.stroke()},this.touch),this.effects(i,t);for(let e=0;e<64;e++)au(i,(174*e+18*r)%this.width,(e*229+10*r+12*Math.sin(r+e))%c,2+Math.sin(r*3+e),1.5,`#ffe384af`)}},du=`#65efff`,fu=`#ff7961`,pu=`#ffdb68`,mu=`#0c1c23`,hu=`#fff4d8`,gu=new Map;async function _u(e,n){if(e<3)return n.maps[e];if(!gu.has(e)){let n=new Image;n.src=t(`atlas-`+(e-3)+`.webp`),gu.set(e,n.decode().then(()=>n).catch(()=>(gu.delete(e),null)))}return gu.get(e)}function vu(e,t,n){if(e.field.siege){let r=ci(t,n,+!!l(e));return[1e3*r.x,1e3*r.y]}return[500+1e3*(t-e.width/2)/e.field.height,1e3*n/e.field.height]}var yu=[`중앙 공터`,`매복 풀숲`,`등반 나무`,`바위 고개`,`가지 다리`,`급류`];function bu(e){let t=e.field,[n,r]=t.vista||[[600,490],t.foliage?.[0],t.trees?.[5]][e.stage];return{x:n,y:r,name:yu[e.stage]}}function xu(e,t,n,r,i=[]){e.lineJoin=e.lineCap=`round`,e.setLineDash(i),e.strokeStyle=n,e.lineWidth=r,e.beginPath();for(let[n,r]of t)e.lineTo(n,r);e.stroke(),e.setLineDash([])}function Su(e,t,n,r,i,a=0){e.beginPath(),e.arc(t,n,r,0,2*Math.PI),a?(e.lineWidth=a,e.strokeStyle=i,e.stroke()):(e.fillStyle=i,e.fill())}function Cu(e,t,n,r,i){e.fillStyle=i,e.fillRect(t-r,n-r,r*2,r*2)}function wu(e,t,n,r,i=hu,a=null){e.font=`900 29px "Malgun Gothic", sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`;let o=e.measureText(t).width/2+19;if(a){let t=[a,[n+(a[0]<n?-o:o),r]];xu(e,t,mu,8),xu(e,t,i,3.5)}e.fillStyle=mu,e.beginPath(),e.roundRect(n-o,r-28,o*2,56,12),e.fill(),e.strokeStyle=i,e.lineWidth=2.7,e.stroke(),e.fillStyle=i,e.fillText(t,n,r+1)}function Tu(e,t,n=!1){xu(e,t,`#091d29ae`,13),xu(e,t,`#fff5c9d9`,5,[11,11]);for(let r of[1,6]){let[i,a]=t[r],[o,s]=t[r+1];e.save(),e.translate((i+o)*.5,(a+s)*.5),e.rotate(n?Math.atan2(s-a,o-i):Math.atan2(a-s,i-o));let c=[[-9,-10],[5,0],[-9,10]];xu(e,c,mu,11),xu(e,c,hu,6),e.restore()}}function Eu(e,t,n,{mark:r=!0,notes:i=!0}={}){let a=e.getContext(`2d`),o=t.field,s=e=>vu(t,e.x,e.y),u=l(t),f=(e,t)=>u?[1e3-e,1e3-t]:[e,t],p=d(t);if(a.save(),a.scale(e.width/1e3,e.height/1e3),a.fillStyle=mu,a.fillRect(0,0,1e3,1e3),o.siege)a.save(),u&&(a.translate(1e3,1e3),a.rotate(Math.PI)),a.drawImage(n,0,0,1e3,1e3),a.restore();else{let e=1e3*t.width/o.height;a.drawImage(n,(1e3-e)*.5,0,e,1e3);for(let e of t.rocks){let[t,n]=s(e);Su(a,t,n,36e3/o.height,`#303c42ce`),Su(a,t,n,3e4/o.height,`#69766f`)}}if(!r)a.restore();else{if(a.fillStyle=o.siege?`#071c2122`:`#061b253b`,a.fillRect(0,0,1e3,1e3),o.siege){let e=o.battle===`clash`?[1]:o.battle===`raid`?[0,2]:[0,1,2];if(o.battle===`clash`){for(let e of o.air.groups.air)xu(a,[s(e.a),s(e.b)],`#99f4fe`,6,[6,10]);for(let e of t.units){let[t,n]=s(e);Su(a,t,n,15,mu),Su(a,t,n,11,e.side===p?du:fu)}}for(let t of e)Tu(a,o.paths.lanes[t].map(s),p===1);for(let e of t.wards){let[n,r]=s(e);a.save(),a.translate(n,r),a.rotate(Math.PI/4),Cu(a,0,0,16,mu),Cu(a,0,0,12,c(t,e)?fu:du),e.outer||Cu(a,0,0,5,mu),a.restore()}}for(let e of t.pods){let[t,n]=s(e);Su(a,t,n,18,mu),Su(a,t,n,13,pu),Su(a,t,n,7,`#d67823`),Su(a,t-3,n-4,4,hu)}for(let e of t.food){let[n,r]=s(e),i=c(t,e)?fu:du;Cu(a,n,r,27,mu),Cu(a,n,r,22,i),Cu(a,n,r,13,mu),Cu(a,n,r,6,i)}if(i){let e=(e,t)=>{let n=o.paths.lanes[u?2-e:e];return s(n[u?n.length-1-t:t])};if(o.battle===`clash`)wu(a,`아군 출발`,201,800,du,s(t.units[p*3+1])),wu(a,`적 출발`,781,205,fu,s(t.units[(1-p)*3+1])),wu(a,`공중 지름길`,...f(816,570),`#93f0ff`,s(o.air.groups.air[4].a));else if(o.battle===`raid`){for(let e of t.food){let[n,r]=s(e),i=c(t,e),o=e.lane===(u?2:0)?`①`:`②`;wu(a,(i?`적 창고 `:`아군 `)+o,n+(i?117:-115),r+(i?-58:64),i?fu:du,[n,r])}wu(a,`뿌리 샛길`,...f(817,628),hu,s(o.paths.groups.branch[4].b))}else o.siege?(wu(a,`아군 출발`,158,891,du,s(t.food.find(e=>!c(t,e))||t.food[0])),wu(a,`적 창고`,865,159,fu,s(t.food.find(e=>c(t,e))||t.food[1])),wu(a,`상단`,184,230,hu,e(0,4)),wu(a,`중앙`,570,165,hu,e(1,3)),wu(a,`하단`,813,715,hu,e(2,6))):(wu(a,`적 보관소`,500,46,fu),wu(a,`아군 출발`,500,954,du));let n=bu(t),[r,i]=s(n),l=f(t.stage===3||t.stage===0?867:138,[370,430,630,322,494,450][t.stage]),d=pu,m=Math.atan2(l[1]-i,l[0]-r),h=[52,58,40,43,40,56][t.stage];Su(a,r,i,h,`#ffc54335`),Su(a,r,i,h,`#30211c`,8),Su(a,r,i,h,d,4.6),wu(a,n.name,...l,d,[r+h*Math.cos(m),i+h*Math.sin(m)])}a.restore()}}function Du(e,t){let n=ci(e,t);return[n.x*320,n.y*320]}function Ou(e,t,n,r){e.lineCap=`round`;for(let i of t)e.strokeStyle=typeof r==`string`?r:r[i.kind],e.lineWidth=i.r*n,e.beginPath(),e.moveTo(...Du(i.a.x,i.a.y)),e.lineTo(...Du(i.b.x,i.b.y)),e.stroke()}function ku(e){let t=document.createElement(`canvas`);t.width=t.height=320;let n=t.getContext(`2d`);n.fillStyle=`#071618`,n.fillRect(0,0,320,320);let r=e.paths.edges;Ou(n,r,.228,`#324038`),Ou(n,r,.19,`#183731`),Ou(n,r,.134,`#365644`),Ou(n,r,.087,{0:`#827961`,1:`#89826a`,2:`#827961`,pass:`#526f50`,branch:`#b37747`,nest:`#69785f`,river:`#2a8c9a`,log:`#916145`});for(let[t,r,i,a]of e.water)n.beginPath(),n.ellipse(...Du(t,r),i*.057,a*.057,Math.PI/5,0,2*Math.PI),n.fillStyle=`#257980`,n.fill();for(let[t,r]of e.tunnels){n.save(),n.translate(...Du(t,r)),n.rotate(Math.PI/5),n.fillStyle=`#37291e`,n.fillRect(-8,-4,16,8),n.fillStyle=`#d3a574`;for(let e=-6;e<=6;e+=6)n.fillRect(e-1,-4,2,8);n.restore()}return t}function Au(e,t){l(t)&&(e.translate(320,320),e.rotate(Math.PI))}function ju(e,t,n){let r=e.getContext(`2d`),{field:i}=t,a=Du;if(r.save(),i.siege){Au(r,t),i.chart??=ku(i),r.drawImage(i.chart,0,0);for(let e of t.wards)r.save(),r.translate(...Du(e.x,e.y)),r.rotate(.785),r.fillStyle=c(t,e)?`#ff8466`:`#5ee7ff`,r.strokeStyle=`#0d1c1c`,r.lineWidth=2,r.fillRect(-6,-6,12,12),r.strokeRect(-6,-6,12,12),r.restore()}else{let e=320*t.width/i.height,o=(320-e)/2;r.fillStyle=`#09191d`,r.fillRect(0,0,320,320),r.drawImage(n,o,0,e,320),r.fillStyle=`#0a17194a`,r.fillRect(0,0,320,320),a=(n,r)=>[o+n*e/t.width,r*320/i.height];for(let n of t.rocks)r.beginPath(),r.arc(...a(n.x,n.y),38*e/t.width,0,Math.PI*2),r.fillStyle=`#475350`,r.fill()}for(let e of t.food){let[n,i]=a(e.x,e.y);r.lineWidth=3,r.strokeStyle=`#0d1c1c`,r.fillStyle=c(t,e)?`#ff7356`:`#5ae6fb`,r.fillRect(n-10,i-10,20,20),r.strokeRect(n-10,i-10,20,20),r.fillStyle=`#152c28`,r.fillRect(n-4,i-4,8,8)}tr(r,t,a,!1),r.restore()}function Mu(e,t,n){let{field:r,player:i}=t,a=d(t);if(e.save(),Au(e,t),r.chart??=ku(r),e.drawImage(r.chart,0,0),mt(i)||n.details){e.save(),e.setLineDash([3.2,5.3]),e.lineCap=`round`,e.lineWidth=2.8,e.strokeStyle=mt(i)?`#b0faff`:`#84d1df`,e.beginPath();for(let{a:t,b:n}of r.air.groups.air)e.moveTo(...Du(t.x,t.y)),e.lineTo(...Du(n.x,n.y));e.stroke(),e.restore()}let o=e=>e.side===a?`#5ee7ff`:`#ff7162`;e.save();for(let n of t.wards)n.hp&&(e.save(),e.translate(...Du(n.x,n.y)),e.rotate(.785),e.fillStyle=o(n),e.strokeStyle=`#0e191d`,e.lineWidth=2,e.fillRect(-5,-5,10,10),e.strokeRect(-5,-5,10,10),n.wardLink?.hp&&(e.fillStyle=`#091b2a`,e.fillRect(-2,-2,4,4)),e.restore());for(let n of t.helpers){e.fillStyle=o(n);let[t,r]=Du(n.x,n.y);e.fillRect(t-1.5,r-1.5,3,3)}tr(e,t,Du,n.details);let s=n.habitat.cam;e.beginPath();for(let[t,n]of[[0,0],[1,0],[1,1],[0,1]]){let r=s.ground(t,n);e.lineTo(...Du(r.x,r.y))}e.closePath(),e.fillStyle=`#e8ffff12`,e.fill(),e.strokeStyle=`#eff8ffad`,e.lineWidth=1.55,e.stroke();for(let n of[...t.food,...t.units.filter(e=>e!==i),i]){if(n.gone||!n.food&&!t.visible(n,a))continue;let[r,s]=Du(n.x,n.y);e.beginPath(),e.arc(r,s,n.food?9:n===i?8:6.4,0,Math.PI*2),e.fillStyle=n===i?`#a6f659`:o(n),e.fill(),e.lineWidth=2.5,e.strokeStyle=n===i?`#fff6ab`:`#0c1c24`,e.stroke(),n.food&&(e.fillStyle=`#13252d`,e.fillRect(r-4,s-4,8,8))}e.restore(),e.restore()}var Nu=[[`하천`,`중앙 난전`,`중앙 공터에서 지상 이동 속도가 12% 빨라져요.`],[`야간 기지`,`풀숲 기습`,`양쪽 보관소 앞 풀숲에 토템을 세워 매복을 살피세요.`],[`원시림`,`나무 타기`,`나무 위에서 긴 숲길을 살피고 연못을 돌아가세요.`],...pt.slice(3).map(e=>[e.country,Ke(e).route,Ke(e).tactic])],Pu=[`열매를 주우면 HP 20% 회복`,`7초 동안 근처 적 탐지`,`5초간 이동 +33% · 물 둔화 무시`],Fu=e=>`<i class="landscape" style="--section:${e%3*50}%;background-image:url('${t(`landscapes.png`)}')" aria-hidden="true"></i>`,Iu=e=>`<kbd class="pc-copy">${e}</kbd>`;function Lu(e){let n=pt[e.stage].siege,r=n?3:0,i=[],a=[],o=[];for(let s=0;s<3;s++){let c=r+s,l=pt[c],[u,d,f]=Nu[c],p=n?`<img src="${t(`vista-`+s+`.webp`)}" alt="${d} 근접 시점">`:`<canvas width="1000" height="460" data-vista="${c}" aria-label="${d} 근접 시점"></canvas>`,m=e.stage===c?``:`hidden`;i.push(`<button class="map-choice" data-team="route${s}" aria-pressed="${e.stage===c}">
     ${Fu(c)}<kbd>${s+1}</kbd><span><b>${l.name}</b><small>${d}</small></span>
     <i class="map-check" aria-hidden="true">✓</i></button>`),o.push(`<div class="map-plate" data-page="${s}" ${m}>
      <canvas aria-label="${l.name} 전체 지도와 주요 지점" width="1320" height="1320" data-field="${c}"></canvas>
      <small>0${s+1}　/　${l.name}</small></div>`),a.push(`<article class="map-guide" data-page="${s}" ${m} style="--accent:${l.accent}">
      <div class="map-vista">${p}
        <div><small>${u}　/　${d}</small><h3>${l.name}</h3></div>
      </div>
      <div class="map-notes">
      <p>${f}</p>
      <div class="map-loot"><b>${Iu(`G`)} ${Tt[s].name}　+24G</b><span>${Pu[s]}</span></div>
      </div>
    </article>`)}return`<div class="team-modal field-guide"><div class="map-dossier" role="dialog" aria-modal="true" aria-label="전장 선택">
    <div class="map-heading"><h2>전장 선택</h2><strong></strong>
     <p></p>
     <button class="map-back" data-team="close" aria-label="취소">${Re(`close`)}</button></div>
    <div class="map-body">
     <div class="map-overhead">
      ${o.join(``)}
      <button class="map-layers" data-team="layers" aria-pressed="true">${Iu(`Q`)} <span>지형만 보기</span></button>
      <div class="map-key"><b>■ 아군</b><b>■ 적군</b>${n?`<b>◆ 벌집</b>`:``}<b>● 꼬투리</b></div>
     </div>
     <div class="map-side">
      <div class="map-choices">${i.join(``)}</div>
      <div class="map-detail" aria-live="polite">${a.join(``)}</div>
      <div class="map-keys">
        <span class="pc-copy">${Iu(`←`)} ${Iu(`→`)} 전장 이동　${Iu(`Esc`)} 취소</span>
        <button class="map-accept" data-team="deploy-map">선택 완료 ${Iu(`Enter`)}${Re(`next`)}</button>
      </div>
     </div>
    </div>
  </div></div>`}async function Ru(e,t){let n=e.querySelector(`.map-dossier`),r=[...n.querySelectorAll(`canvas[data-field]`)];await Promise.all(r.map(async e=>{let r=+e.dataset.field,i=new zt({stage:r,random:()=>.5}),a=await _u(r,t);if(n.isConnected){if(!a)e.width=e.height=320,ju(e,i,t.maps[r]);else{if(!i.field.siege){let{x:e,y:t}=bu(i),o=n.querySelector(`[data-vista="`+r+`"]`),s=a.width*.56,c=s*o.height/o.width,l=Math.max(0,Math.min(a.width-s,a.width*e/i.width-s/2)),u=Math.max(0,Math.min(a.height-c,a.height*t/i.field.height-c/2));o.getContext(`2d`).drawImage(a,l,u,s,c,0,0,o.width,o.height)}e.repaint=()=>Eu(e,i,a,{mark:!n.classList.contains(`bare`)}),e.repaint(),e.dataset.ready=`true`}}}))}function zu(e,t){for(let[n,r]of[...e.querySelectorAll(`.map-choice`)].entries())r.setAttribute(`aria-pressed`,String(n===t));let n=pt[Number(e.querySelector(`.map-plate[data-page="`+t+`"] canvas`).dataset.field)];e.querySelector(`.map-heading strong`).textContent=Ke(n).name,e.querySelector(`.map-heading p`).textContent=Ke(n).goal,n.siege&&(e.querySelector(`.map-key b:nth-child(3)`).textContent=n.battle===`clash`?`┄ 비행로`:`◆ 벌집`);for(let n of e.querySelectorAll(`[data-page]`))n.hidden=+n.dataset.page!==t}function Bu(e){let t=e.querySelector(`.map-dossier`),n=t.classList.toggle(`bare`),r=t.querySelector(`.map-layers`);r.setAttribute(`aria-pressed`,String(!n)),r.querySelector(`span`).textContent=n?`공략 표시`:`지형만 보기`;for(let e of t.querySelectorAll(`canvas[data-field]`))e.repaint?.()}var J=`#101825`,Y=`#fff3ce`,Vu=`#ffca57`,Hu=`#64e5ed`,Uu=`#ff795c`,Wu=Math.PI,Gu=2*Wu,Ku=e=>Math.min(1,Math.max(0,e)),qu=e=>1-(1-Ku(e))**3,Ju=(e,t,n)=>e+(t-e)*n,X=e=>Math.abs(Math.sin(e*178.675+13.11)*267.141)%1,Yu;function Xu(){return Yu??=Promise.all([`landscapes`,`heroes`,`faces`].map(async e=>{let t=new Image;return t.src=dt(e),await t.decode(),t}))}function Zu(e,t,...n){e.beginPath(),e.moveTo(n[0],n[1]);for(let t=2;t<n.length;t+=2)e.lineTo(n[t],n[t+1]);e.closePath(),e.fillStyle=t,e.fill()}function Z(e,t,n,r,i,a,o=0){o?Zu(e,t,n+o,r,n+i,r,n+i-o,r+a,n,r+a):(e.fillStyle=t,e.fillRect(n,r,i,a))}function Qu(e,t,n,r,i,a,o){e.save(),e.translate(n,r),e.transform(1,-.018,-.19,1,0,0),Z(e,t,-i*.47,-a*.47,i*.94,a*.94);for(let n=0;n<26;n++){let r=(n/26-.48)*a;Z(e,t,-i*(.49+X(n+o)*.072),r,i*(1.005+X(n+o*1.4)*.075),a*(.003+.047*X(n+o*2)))}for(let n=0;n<12;n++){let r=n%2?1:-1;Z(e,t,(X(n*4+o)-.5)*i*.94,r*(.45+X(n*7+o)*.09)*a,i*(X(n+100)*.08+.026),a*.012)}e.restore()}function $u(e,t,n,r,i,a=Y,o=`center`,s=840,c=1e4){e.font=s+` `+i+`px "Pretendard Variable","Malgun Gothic",sans-serif`,e.fillStyle=a,e.textAlign=o,e.textBaseline=`middle`,e.fillText(t,n,r,c)}function ed(e,t,n,r,i,a,o,s,c=J,l=`#c7532c`){e.save(),e.translate(n,r),e.transform(1,-.029,-.135,1,0,0),e.font=`1000 `+i+`px "Pretendard Variable","Malgun Gothic",sans-serif`,e.lineJoin=`round`,e.textAlign=`center`,e.textBaseline=`middle`;let u=e.createLinearGradient(0,-.42*i,0,.46*i);u.addColorStop(0,o),u.addColorStop(.55,o),u.addColorStop(.56,s),u.addColorStop(1,s);for(let[n,r,o]of[[.077,.136,c],[.06,.097,l],[0,.075,c]])e.lineWidth=r*i,e.strokeStyle=o,e.strokeText(t,0,n*i,a);e.fillStyle=u,e.fillText(t,0,0,a),e.restore()}function td(e,t,n,r,i,a=!1){let o=e.createLinearGradient(0,0,a?0:t,a?n:0);o.addColorStop(0,r),o.addColorStop(1,i),Z(e,o,0,0,t,n)}function nd(e,t,n,r,i,a=!1,o=44){for(let s=1;s<=o;s++){let o=X(s*3)*t+Math.sin(s+r*1.75)*39,c=(X(s*7.1)*n*1.25+r*(38+X(s)*130))%(n*1.25)-n*.12;a||(c=n-c);let l=2+X(s+31)*6;e.save(),e.translate(o,c),e.rotate(s*57+r*(2+X(s+5)*4)),e.globalAlpha*=.32+X(s+30)*.68,Z(e,s%4?i:Y,-l,-.28*l,l*2,l*.67),e.restore()}}function rd(e,t,n,r,i,a){if(i<.005)return;let o=Math.min(t,n),s=e.globalAlpha*Ku(i);e.save();for(let i=0;i<42;i++){let c=X(i+9)**3,l=o*(.004+.052*c),u=t*(1.1*X(i*3.3)-.05)+o*.03*Math.sin(r*(.5+X(i))+i*2),d=n*(1.2*(((X(i*7.7)-r*(.02+.09*c+.05*X(i+5)))%1+1)%1)-.1),f=e.createRadialGradient(u,d,0,u,d,l);f.addColorStop(0,i%4?a:Y),f.addColorStop(.72,i%4?a:Y),f.addColorStop(1,`transparent`),e.globalAlpha=s*(.55-.42*Math.sqrt(c))*(.35+.65*X(i*2.1)),e.fillStyle=f,e.fillRect(u-l,d-l,2*l,2*l)}e.restore()}function id(e,t,n,r){let i=n*.052*r;Z(e,`#080e17`,0,0,t,i),Z(e,`#080e17`,0,n-i,t,i)}function ad(e,t,n,r,i,a){let o=t/n<1.04,s=r.reduced?1:a,[c]=r.art,l=c.width/3,u=Math.max(t,n)*(1.07+.02*s);r.live||e.drawImage(c,i.stage%3*l+3,2,l-6,c.height-4,(t-u)*.42+u*(.012*s-.03),(n-u)*.49,u,u),td(e,t,n,r.live?`#05172147`:`#05172199`,`#0d1e2305`),td(e,t,n,`#0c171c05`,r.live?`#020b19ae`:`#020b19c9`,!0);let d=qu(s/.65),f=(1-d)*t*.24,p=i.field,[m,h,g]=Nu[i.stage],_=p.siege?[`가지로 돌아가거나 급류로 건너세요.`,`비행형은 끊어진 가지를 건널 수 있어요.`,`물길로 건너가 빈 창고를 노리세요.`][i.stage-3]:g,v=p.accent||Vu,y=o?Math.min(t/825,n/900):Math.min(t/1450,n/820),b=o?t*.5:t*.294,x=o?n*.689:n*(r.live?.655:.554),S=o?t*.9:t*.49,C=y;e.save(),e.globalAlpha*=d,e.translate(b-f,x),Qu(e,`#0a192bdd`,0,0,S,154*C,2),Z(e,v,-S*.44,-143*C,287*C,51*C,14*C),$u(e,m+`   /   `+h,-S*.44+144*C,-117*C,27*C,J,`center`,920,249*C),ed(e,p.name,0,-11*C,103*C,S*.91,Y,`#ffda83`),$u(e,_,0,132*C,29*C,Y,`center`,790,S*1.04),e.restore();let w=qu((s-.22)/.46),T=(o?Math.min(t*.465,n*.25):Math.min(t*.207,n*.437))*w,ee=o?t*.5:t*.85,te=o?n*.219:n*.542;T>1&&(e.save(),e.translate(ee,te),e.rotate((w-1)*.19),Z(e,`#0a1422de`,-T*.546,-T*.558,T*1.092,T*1.19),Z(e,v,-T*.514,-T*.514,T*1.028,T*1.028),e.drawImage(r.preview,-T*.5,-T*.5,T,T),$u(e,`● 아군`,-T*.204,T*.568,T*.072,Hu),$u(e,`● 적군`,T*.204,T*.568,T*.072,Uu),e.restore());let E=Ke(i.field).short,D=o?n*.866:n*.841;Z(e,`#101928eb`,t*.5-C*310,D,C*620,C*60,17*C),$u(e,E,t*.5,D+C*30,C*28,Y),r.reduced||nd(e,t,n,a,v,!1,22),id(e,t,n,1),$u(e,`INSECT ARENA     /     `+Ke(p).name,t*.035,n*.028,Math.min(20,23*C),Y,`left`,860)}function od(e,t,n,r,i,a,o,s,c,l,u){let d=+!l,f=c?Vu:d?Uu:Hu,p=t.width/5,m=t.height/2,h=-a*.52;e.save(),e.globalAlpha*=o;let g=d?1:-1;e.translate(r+(1-o)*a*2.55*g,i-(1-o)*a*.35),e.transform(1,0,-.075,1,0,0);let _=a*.985,v=a*1.43;Z(e,J,-_*.5-.024*a,h-.029*a,_+a*.05,v+a*.06),Z(e,f,-_*.5,h,_,v),e.save(),e.beginPath(),e.rect(-_*.47,h+a*.03,_*.94,a*.99),e.clip();let y=a*(1.1+.048*Ku(s*.4));e.transform(1,0,.075,1,0,0),u?.width?e.drawImage(u,-y*.5,-y*.5,y,y):e.drawImage(t,n.id%5*p+5,(n.id>=5?m:0)+5,p-10,m-10,-y*.5,-y*.5,y,y),o<.99&&Z(e,`rgba(255,244,209,`+Ku(1-o)+`)`,-a,-a,2*a,2*a),e.restore(),Z(e,J,-_*.477,h+a*1.016,_*.954,a*.394),$u(e,n.bio.name,0,h+a*1.145,a*.146,Y,`center`,960,_*.9),$u(e,n.bio.role,0,h+a*1.317,a*.091,f,`center`,760,_*.853),c&&(Z(e,J,-a*.34,h-a*.138,a*.7,a*.25,a*.05),Z(e,Vu,-a*.32,h-a*.124,a*.66,a*.218,a*.04),$u(e,`내 영웅`,0,h-a*.02,a*.096,J,`center`,980)),e.restore()}function sd(e,t,n,r,i,a){let s=t/n<1.16,c=r.reduced?1.44:a,l=s?Math.min(t*.28,n*.205):Math.min(t*.132,n*.34);Z(e,J,0,0,t,n);let u=e.createLinearGradient(0,0,t*.62,n);u.addColorStop(0,`#125069`),u.addColorStop(1,`#1a8592`),Z(e,u,0,0,t,n);let f=e.createLinearGradient(t*.41,n,t,0);f.addColorStop(0,`#ce4d2e`),f.addColorStop(1,`#602335`);let p=s?.108:.195;s?Zu(e,f,0,n*.525,t,n*.475,t,n,0,n):Zu(e,f,t*(.5+p/2),0,t,0,t,n,t*(.5-p/2),n),r.reduced||rd(e,t,n,c,.4,Y);for(let r=-2;r<13;r++)Z(e,`#050f1e20`,0,r*n*.094+c*46%(n*.094),t,n*.012);let m=qu((c-.44)/.27);if(s)Zu(e,J,0,n*.502,t,n*.453,t,n*.495,0,n*.553),Zu(e,Vu,0,n*.52,t,n*.474,t,n*.481,0,n*.527);else{let r=t*(.5+p/2),i=t*(.5-p/2),a=t*.028;Zu(e,J,r-a,0,r+a,0,i+a,n,i-a,n),Zu(e,Y,r-a*.15,0,r+a*.15,0,i+a*.15,n,i-a*.15,n)}r.reduced||nd(e,t,n,c,Vu,!1,38);for(let a=0;a<2;a++){let u=s?t*.5:t*(a?.766:.234),f=s?a?n*.725:n*.23:n*.473,p=s?a?n*.913:n*.087:Math.max(.145*n,f-l*.92),m=s?Math.min(42,l*.253):l*.202,h=(a?`적군`:`아군`)+`   /   0`+(a+1);Z(e,J,u-l*.78,p-m*.82,l*1.56,m*1.62,m*.31),$u(e,h,u,p,m,a?Uu:Hu,`center`,960);let g=o(i,a);for(let t=0;t<3;t++){let n=g[d(i)?2-t:t],o=c-(a?.18:0)-.096*(a?2-t:t),s=qu(o/.35);s>0&&od(e,r.art[1],n,u+(t-1)*l*1.045,f,l,s,o,n===i.player,!a,r.faces?.[n.index])}}if(m>0){e.save(),e.translate(t*.5,n*.5);let r=qu(m*1.3)*(1+.34*(1-m));e.scale(r,r);let i=s?l*.61:l*.74;Qu(e,J,0,0,i*1.5,i*.94,1),ed(e,`VS`,0,0,i*.86,i*1.41,Y,Vu),e.restore()}if(id(e,t,n,1),s)$u(e,`3  VS  3`,t*.05,n*.024,Math.min(26,t*.06),Vu,`left`);else{let r=Math.min(34,t*.026,n*.049);Qu(e,`#0c1424ed`,t*.5,n*.85,r*11,r*1.61,2),$u(e,`3   VS   3`,t*.5,n*.85,r*1.08,Y,`center`,980),$u(e,i.field.name,t*.035,n*.028,r*.64,Y,`left`)}}function cd(e,t,n,r){if(r<=0||r>=1)return;let i=Ju(-t*1.51,t*1.17,r);for(let[r,a]of[[.08,Vu],[.03,Uu],[0,J],[-.06,Y],[-.073,J]])Z(e,a,i+r*t,0,t*1.37,n,t*.133)}function ld(e,t,n){let{c:r,w:i,h:a,reduced:o}=e;if(n<2.5)ad(r,i,a,e,t,n);else if(n<5.77)sd(r,i,a,e,t,n-2.5);else{let e=n-5.77,t=o?1:qu(e/.14),s=1-Ku((e-.59)/.26);r.save(),r.globalAlpha=s,o||rd(r,i,a,e*1.55,.8,Vu);let c=Math.min(i*.205,a*.229);r.translate(i*.5,a*.484),r.scale(1+(1-t)*.72,1+(1-t)*.72),Qu(r,J,0,0,c*2.8,c*1.19,1),ed(r,`출격!`,0,-.026*c,c,c*2.58,Y,Vu),r.restore(),id(r,i,a,1-t)}o||(cd(r,i,a,(n-2.355)/.29),cd(r,i,a,(n-5.635)/.27))}function ud(e,t,n,r,a,s,c,l){let u=document.createElement(`canvas`);u.className=`match-reel`;let d=e=>o(n,e).map(e=>e.bio.name).join(`, `),f=i(n),p=f<0?`무승부`:f===0?`승리`:`패배`;u.setAttribute(`role`,`img`),u.setAttribute(`aria-label`,a?n.field.name+` · 아군 `+d(0)+` · 적군 `+d(1):p+` · `+(n.decider?n.decider.name+` `+n.decider.action:nt(n)));let m=document.createElement(`button`);m.className=`scene-skip`,m.dataset.team=`skip`,m.innerHTML=(a?`건너뛰기`:`결과 보기`)+` <kbd class="pc-copy">Enter</kbd> <b>››</b>`,e.replaceChildren(u,m);let h=u.getContext(`2d`),g=document.createElement(`canvas`);a&&(g.width=g.height=c?720:320,c?Eu(g,n,c,{notes:!1}):ju(g,n,r.maps[n.stage]));let _=()=>{let e=Math.min(devicePixelRatio,Math.sqrt(205e4/(innerWidth*innerHeight))),t=Math.round(innerWidth*e),n=Math.round(innerHeight*e);(u.width!==t||u.height!==n)&&(u.width=t,u.height=n,h.imageSmoothingQuality=`high`),h.setTransform(n/900,0,0,n/900,0,0);let r=900*t/n;return h.clearRect(0,0,r,900),r};return{c:h,art:t,preview:g,reduced:s,w:_(),h:900,fit:_,live:!!(r.live&&n.field.establish),faces:l||null}}function dd(e,t,n,r,i,a,o){e.save(),e.scale(t*n,n),e.rotate(a?.195:-.05);let s=.32+.68*o;e.scale(s,s);for(let t=0;t<3;t++){e.save(),e.translate(.41,.08),e.rotate((t*.27-.52)*o);let n=1.52-t*.235;Zu(e,J,-.18,-.26,n+.2,-.52,n-.16,-.11,n-.6,.076,-.1,.21),Zu(e,r,-.06,-.218,n+.099,-.456,n-.21,-.11,n-.6,.043,-.08,.166),Zu(e,i,.094,-.175,n+.059,-.44,n*.75,-.202,.57,-.147),Zu(e,`#39212a9c`,.4,-.084,n*.93,-.25,.78,-.087,.5,.08),Zu(e,J,.82,-.155,n-.31,-.05,n-.36,-.024),e.restore()}e.restore()}function fd(e,t,n,r,i,a){let o=i<0,s=i===0,c=o?`무승부`:s?`승  리`:`패  배`,l=s?Vu:o?`#acded7`:`#f05443`,u=s?`#fffecc`:o?`#ffffff`:`#ffbe98`,d=a?1:qu(r/.28),f=a?0:Math.exp(-Math.max(0,r)*7)*Math.sin(r*34),p=Math.min(t*.205,n*.235);td(e,t,n,s?`#19131839`:`#130c1c99`,s?`#613014b9`:`#170d1ce5`,!0),a||rd(e,t,n,r,.75,l),e.save(),e.translate(t*.5,n*.467),e.rotate(-.018);let m=1+(1-d)*.68-f*.09;e.scale(m,m);for(let t of[-1,1])dd(e,t,p,l,u,!s,d);for(let t=0;t<6;t++)e.save(),e.rotate(Gu*t/6+Wu/6),Z(e,l,p*.454,-p*.43,.047*p,.882*p),e.restore();let h=1.52*p;if(Qu(e,J,0,.01*p,h*1.87,p*.89,2),!s&&!o)for(let t of[-1,1])Zu(e,Uu,t*p*1.52,-.7*p,t*.68*p,.46*p,t*.8*p,.44*p);ed(e,c,0,-.08*p,p*.96,2.51*p,u,l,J,s?`#e3852d`:`#882d32`),Z(e,J,-p*.666,p*.446,p*1.332,p*.236,p*.063),$u(e,o?`D R A W`:s?`V I C T O R Y`:`D E F E A T`,0,p*.566,p*.128,l,`center`,950),e.restore(),a||nd(e,t,n,r,l,!s,73)}function pd(e,t,n,r,i,a){let o=Ku(i/.98),s=Math.min(t,n);if(o>=1)return;let c=t*r.x,l=n*r.y;if(!a){e.save(),e.translate(c,l);let r=s*(.029+qu(o)*.31);e.globalAlpha=Ku(1.2-o*1.59);for(let t of[-1,1])e.beginPath(),e.ellipse(0,0,r,r*.64,-.39,t>0?0:Wu,t>0?Wu:Gu),e.lineWidth=s*(.001+.026*(1-o)**6),e.strokeStyle=t<0?Vu:Y,e.stroke();for(let t=0;t<39;t++){e.save(),e.rotate(Gu*(t+X(t))/39);let n=(.18+.56*X(t+27))*s*qu(o*1.5),r=s*(.0015+X(t+32)*.007)*(1-o);e.fillStyle=t%4?Vu:Y,e.beginPath(),e.arc(n,0,r,0,Gu),e.fill(),e.restore()}e.restore(),Z(e,`rgba(255,229,162,`+.41*(1-Ku(i/.15))+`)`,0,0,t,n)}}function md(e,t,r,a,o){let{c:s,w:c,h:l,reduced:u}=e,d=r-a.impact,f=r-a.title,p=t.decider,m=i(t),h=m===0,g=p&&!n(t,p.side)?Uu:Hu,_=Math.min(c/1340,l/830),v=c>1e3,y=v?_:Math.min(1,c/624),b=p&&!u?qu(r/.27):1;if(f>=0){fd(s,c,l,f,m,u);let e=nt(t)+(p?`   /   `+p.name:``),n=l*.781;Z(s,`#080e19e0`,c*.5-260*y,n-26*y,520*y,52*y,14*y),$u(s,e,c*.5,n,26*y,h?Y:`#ffd0bf`,`center`,825,472*y)}else if(p){d>=0&&pd(s,c,l,o,d,u);let e=Ku((a.title-r)*4),i=c*.04-(1-b)*275,f=l*(v?.746:.705);s.save(),s.globalAlpha=e,s.translate(i,f),s.scale(y,y),Z(s,g,0,-7,307,47,12),$u(s,(t.field.siege?`결정타`:`결승 득점`)+`    /    `+(n(t,p.side)?`아군`:`적군`),151,16,25,J,`center`,935),Z(s,`#0a1121e8`,-8,45,579,78,19),$u(s,p.name+`  ·  `+p.action,18,83,37,Y,`left`,945,526),s.restore()}else Qu(s,J,c*.5,l*.47,622*y,129*y,7),ed(s,t.clock?`동시 달성`:`시간 종료`,c*.5,l*.46,99*y,543*y,Y,Vu);id(s,c,l,1.44),$u(s,`INSECT ARENA     /     `+t.field.name,c*.033,l*.037,Math.min(22,22*y),Y,`left`,860,c*(c/l<1?.49:.7)),!u&&r<.147&&Z(s,`rgba(9,16,27,`+(1-r/.147)+`)`,0,0,c,l)}var hd={opening:[.145011,6.82],rally:[7.110023,6.74],hold:[13.995034,1.18],final:[15.320045,2.13],capture:[17.595057,1.67],timeout:[19.410068,1.89],victory:[21.445079,4.27],defeat:[25.860091,4.62],draw:[30.625102,3.44],crest:[34.210113,1.39],fallen:[35.745125,1.95],reward:[37.840136,1.26],medal:[39.245147,1.28]},gd=class{constructor(e){this.audio=e,this.notes=new Set}async prepare(){this.audio.c&&!this.sheet&&(this.sheet=await this.audio.load(`match`))}play(e,t=1,n=!1,r=1){let i=this.audio;if(!this.sheet||!i.c||!i.on||!i.focused)return;let[a,o]=hd[e],s=i.c.createBufferSource(),c=i.c.createGain();s.buffer=this.sheet,s.playbackRate.value=r,c.gain.value=t,s.connect(c).connect(n?i.score:i.fx);let l={source:s,amp:c};this.notes.add(l),s.onended=()=>{this.notes.delete(l),s.disconnect(),c.disconnect()},s.start(i.c.currentTime,a,o)}cut(){for(let{source:e,amp:t}of this.notes){let n=this.audio.c.currentTime;t.gain.setTargetAtTime(0,n,.012),e.stop(n+.065)}this.notes.clear()}launch(){this.cut(),this.play(`opening`,1.03,!0),this.play(`rally`,.92)}award(e,t){t&&(this.cut(),this.title(e)),this.play(`medal`,.73)}title(e){this.play(e===0?`victory`:e===1?`defeat`:`draw`,1.17,!0),this.play(e===1?`fallen`:`crest`,e<0?.55:.98)}},_d=.56,vd=e=>e.map(e=>({...e}));function yd(e){let t=Object.create(e);t.age=e.age,t.over=!0,t.units=e.units.map(e=>({...e,action:e.action&&{...e.action},lost:e.lost.slice(),broken:new Set(e.broken)}));for(let e of t.units)e.action?.grip?.bio&&(e.action.grip=t.units[e.action.grip.index]);e.units.forEach((e,n)=>Fr(e,t.units[n])),t.active=e.active,t.helpers=vd(e.helpers),t.pits=vd(e.pits),t.pods=vd(e.pods),t.beacons=vd(e.beacons),t.fruits=vd(e.fruits),t.fallen=vd(e.fallen||[]),t.food=vd(e.food),t.wards=vd(e.wards),t.haze=vd(e.haze),t.volleys=vd(e.volleys),t.zones=vd(e.zones),t.shots=e.shots.map(e=>({...e,u:t.units[e.u.index]}));for(let e of[...t.zones,...t.helpers,...t.fallen])e.owner?.bio&&(e.owner=t.units[e.owner.index]);return t.visible=e=>!e.respawn&&!e.burrow,t}var bd=class{constructor(){this.frames=[],this.next=0}record(e){if(e.practice||e.over||e.age+1e-6<this.next)return;let t=e.scores.some(t=>t>=e.goal-1),n=e.field.siege&&e.field.battle!==`clash`;if(!t||n&&!e.food.some(e=>!e.gone&&!e.wardLink?.hp&&e.hp<=220))this.next=e.age+1/30;else{for(this.frames.push(yd(e));this.frames[0].age<e.age-_d;)this.frames.shift();this.next=e.age+1/60}}at(e,t){if(!this.frames.length||!e.decider||t>=1||e.age-this.frames.at(-1).age>.12)return e;let n=e.age-Math.max(0,1-t)*_d,r=this.frames.length-1;for(;r>0&&this.frames[r].age>n;)r--;return this.frames[r]}},xd=e=>Math.min(1,Math.max(0,e));function Sd(e){let t=xd(e);return t*t*(3-2*t)}function Cd(e,t,n,r,i){let a=e.decider;if(!a)return i;let o=t-n,s=Sd(t/n),c=r?0:1-s,l=a.fromX-a.x,u=a.fromY-a.y,d=Math.hypot(l,u),f=Math.min(.54,223/Math.max(1,d)),p=r||o<0?0:15*Math.sin(o*34)*Math.exp(-8*o),m=r||o<0?0:.15*Math.sin(o*20)*Math.exp(-5*o),h=e.field.siege?1.56:1.72;return{x:a.x+l*f*(.45+.55*c)+Math.cos(a.angle)*p,y:a.y+u*f*(.45+.55*c)+Math.sin(a.angle)*p,zoom:h-c*Math.max(.25,Math.min(.62,d/720))+m-(r?0:.26*Sd(o/1.5)),turn:(a.side===0?0:Math.PI)-(r?0:.19*c-.12*Sd(o/1.52))}}function wd(e,t){return e.decider?t?{impact:.67,title:1.34,end:3.08}:{impact:1.12,title:2.38,end:4.55}:{impact:0,title:t?.55:1.1,end:t?2.25:3.14}}function Td(e,t){let n=e.focus||t.player;return{x:n.x,y:n.y,zoom:e.trackingZoom||e.zoom,turn:(e.turn||0)+s(t)}}var Ed=6.64,Dd=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches,Od=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e));function kd(e,t,n,r=0){let[i,a,o,s,c,l,u]=e.establish,d=Od(t/2.6);return{x:i,y:o,zoom:1,turn:r,scoutTime:t,orbit:[i,a,o,s+r+.21*(d-.5),c+.042*(d-.5),l*(1.04-.103*d)*Math.max(1,1.38/n),u]}}function Ad(e,t){if(!t)return{x:.5,y:.5};if(e.live)return e.habitat.cam.screen(t.x,t.y,58);let n=e.view;return{x:(t.x-n.x)/n.w,y:(t.y-n.y)/n.h}}function jd(e){Object.assign(e,{fx:[],aids:[],bursts:[],scars:[],shake:0,hitStop:0,recoil:0,finale:null,castStart:-10}),e.live&&(e.habitat.removeAll(),e.habitat.flecks=[])}var Md=class{constructor(e,t,n){this.view=e,this.audio=t,this.score=new gd(t),this.host=n,this.reset()}reset(){this.leave(),this.counter=null,this.score.cut(),this.tape=new bd}leave(){this.view.replayCamera=null,this.view.focus=null,document.body.classList.remove(`in-show`)}async prepare(e,t=null){let[n,r]=await Promise.all([Xu(),_u(e,this.view),this.score.prepare()]);this.art=n,this.plate=r,this.faces=[],(t||[]).some(e=>ft(e?.skin))&&await Promise.race([this.stills(t),new Promise(e=>setTimeout(e,2500))])}async stills(t){let{SkinPortraits:n}=await e(async()=>{let{SkinPortraits:e}=await import(`./skins-2Pxalh94.js`).then(e=>e.t);return{SkinPortraits:e}},__vite__mapDeps([0,1,2,3,4,5]),import.meta.url),r=this.faces,i=this.portraits??=new n({habitat:()=>this.view.habitat});await Promise.all(t.map(async(e,t)=>{let n=ft(e?.skin);if(n)try{let a=new Image;a.src=await i.get(e.id,n),await a.decode(),r[t]=a}catch{}}))}start(e,t=!1,n=!1){this.counter=null,this.audio.charging(null),this.audio.silence(),this.audio.music(e.stage,!1),this.score.cut();let r=Dd();document.body.classList.add(`in-show`);let i={opening:t,replay:n,t:0,screen:ud(this.host,this.art,e,this.view,t,r,this.plate,this.faces),timing:wd(e,r),origin:Td(this.view,e)};return t?this.score.launch():(jd(this.view),this.score.play(e.decider?`hold`:`timeout`)),this.frame(i,e,0),i}frame(e,t,n){let r=e.t+=n,{screen:a,timing:o}=e,c=this.view;if(a.w=a.fit(),e.opening){if(r<2.51&&a.live)c.replayCamera=kd(t.field,a.reduced?1:r,innerWidth/innerHeight,s(t)),c.draw(t,n,null);else if(r>5.54){let e=a.reduced?1:Od((r-5.54)/1.0999999999999996),i=t.player;c.replayCamera={x:i.x,y:i.y,zoom:1+.27*(1-e),turn:s(t)+.22*(1-e)},c.draw(t,n,null)}return ld(a,t,r),r>=Ed}let l=t.decider,u=r-o.impact,d=l&&u<0?this.tape.at(t,r/o.impact):t;if(c.replayCamera=Cd(t,r,o.impact,a.reduced,e.origin),l&&u>=0&&!e.struck){e.struck=!0;let n=t.field.battle===`clash`,r=n?`ko`:t.field.siege?`destroy`:`eat`,i=n?t.units[l.victim]:t.units[l.actor];c.event({type:r,x:l.x,y:l.y,side:1-l.side,unit:i,source:t.units[l.actor],play:l},t),this.score.play(r===`destroy`?`final`:`capture`)}r>=o.title&&!e.titled&&(e.titled=!0,this.score.title(i(t)));let f=a.reduced||!l?1:u<0?.5:u<.086?0:.22+.48*Od(u/1.66);return c.draw(d,n*f,null),md(a,t,r,o,Ad(c,l)),r>=o.end}finish(e,t,n){if(this.leave(),e.opening){n&&(this.score.cut(),this.audio.effect({type:`fight`}));return}if(e.replay){n&&this.score.cut();return}this.score.award(i(t),n&&!e.titled);let r=this.host.querySelector(`[data-earned]`);r&&(this.counter={time:0,amount:t.result.reward.total,number:r},this.pay(Dd()?2:0))}pay(e){let t=this.counter;if(!t)return;t.time+=e,!t.sounded&&t.time>=.36&&(t.sounded=!0,this.score.play(`reward`,.8));let n=Od((t.time-.36)/.81),r=Math.round(n*t.amount);r!==t.n&&(t.number.textContent=`+`+r),t.n=r,n>=1&&(t.number.classList.add(`paid`),this.counter=null)}},Nd=(e,t)=>e?.setup?.seats?.[t.index]?.skin??t.skin??null;function Pd(e,t,r,a=!1){let o=e.result,s=e.units[o.mvp]||null,c=s||e.player,l=i(e),u=l===0,f=l<0,p=f?`무승부`:u?`승리`:`패배`,m=Math.floor(e.age/60)+`:`+String(Math.floor(e.age%60)).padStart(2,`0`),{base:h,bonus:g,finish:_,total:v,balance:y}=o.reward,b=Ke(e.field),x=o.decider,S=nt(e),C=e=>`<kbd class="pc-copy">${e}</kbd>`,w=[p+` `+h+`G`,g?`MVP +`+g+`G`:``,_?`결정타 +`+_+`G`:``].filter(Boolean),T=d(e),ee=t=>e.field.battle===`clash`?e.scores[t]:e.units.filter(e=>e.side===t).reduce((e,t)=>e+t.kills,0),te=e.units.filter(e=>e.side===T).concat(e.units.filter(e=>e.side!==T)).map(n=>`<div class="stats-line unit-line side${n.side===T?0:1}${n===e.player?` me`:``}">
    <span>${t(n.id,!0,Nd(e,n))}<b>${n.bio.name}</b>${n===e.player?`<i>나</i>`:``}${s===n?`<em>MVP</em>`:``}</span>
    <b>${n.kills} / ${n.deaths}</b><b>${Math.round(n.damage)}</b><b>${Math.round(Qe(e,n))}</b><strong>${Math.round(We(e,n))}</strong>
  </div>`),E=o.now;return`<div class="team-modal award-curtain ${u?`won`:f?`even`:`lost`} ${a?`review`:``}">
  <div class="match-awards" role="dialog" aria-label="${p} · 경기 결과">
   <div class="honor-poster">
    ${Fu(e.stage)}
    <div class="award-title"><h2>${p}</h2><span>${b.name}<br><strong>${e.field.name}　${m}</strong></span></div>
    <div class="honor-bug">${t(c.id,!1,Nd(e,c))}</div>
    <div class="honor-label">
      <span>${s?(n(e,s.side)?`아군`:`적군`)+`　/　MVP`:`내 영웅`}</span>
      <h3>${c.bio.name}</h3>
      <p>${c.kills} 처치　${c.assists} 도움　${Math.round(c.damage)} 피해</p>
    </div>
   </div>
   <div class="award-detail">
     <div class="decider">
       <div><small>${x?(n(e,x.side)?`아군`:`적군`)+` 결정타`:`최종 판정`}</small>
       <strong>${x?x.name+`　·　`+x.action:S}</strong>${x?`<p>`+S+`</p>`:``}</div>
       <div class="team-tally"><span>아군<b>${ee(T)}</b></span><i>처치</i><span>적군<b>${ee(1-T)}</b></span></div>
     </div>
     <div class="award-table">
       <div class="stats-line stat-head"><span>영웅</span><b>처치 / 사망</b><b>피해량</b><b>${b.stat}</b><b>기여도</b></div>
       ${te.join(``)}
     </div>
     <div class="award-wallet">
      <div class="award-rank">
        ${r(E.tier)}
        <div><small>${o.up?`승급!　`:o.down?`강등　`:``}${E.name}</small><b>${E.lp} LP <span>${o.delta>=0?`+`:``}${o.delta}</span></b></div>
      </div>
      <div class="honor-coins"><small>${w.join(`　`)}</small>
       <div><b><span data-earned>+${v}</span>G</b><strong>${o.saved?`누적 `+y.toLocaleString(`ko-KR`)+`G`:`저장 불가`}</strong></div>
      </div>
     </div>
     <div class="award-controls"><button data-team="menu">${C(`Esc`)} 팀 선택</button>
       ${x?`<button data-team="replay">`+C(`H`)+` 결정타 다시 보기</button>`:``}
       <button class="rematch" data-team="start">한 판 더 ${C(`Enter`)}</button>
     </div>
   </div>
  </div>
 </div>`}var Fd=(e,t)=>e.map(t).join(``),Q=e=>`<kbd>${e}</kbd>`,Id=new Map;function Ld(e){let t=dt(e);if(!Id.has(t)){let e=new Image;e.src=t,Id.set(t,e.decode().then(()=>e))}return Id.get(t)}var Rd=(e=[`faces`,`heroes`,`supplies`,`moves-q`,`moves-w`,`moves-e`,`moves-r`,`moves-a`])=>Promise.all(e.map(e=>Ld(e).catch(()=>null)));function zd(e,t,n){let r=t===`supplies`?3:5;return`<span class="${n}" aria-hidden="true" data-paint="${t}" data-cell="${e}" style="background-image:url('${dt(t)}');background-size:${r*100}% 200%;background-position:${e%r*100/(r-1)}% ${e>=r?100:0}%"></span>`}function Bd(e){let t=[...e.querySelectorAll(`[data-paint]`)].map(e=>({node:e,name:e.dataset.paint,id:+e.dataset.cell,pixels:Math.max(48,Math.ceil((e.offsetWidth||42)*Math.min(3,devicePixelRatio*1.86)))}));for(let{node:e,name:n,id:r,pixels:i}of t)e.firstElementChild?.width!==i&&Ld(n).then(t=>{if(!e.isConnected)return;let a=document.createElement(`canvas`),o=n===`supplies`?3:5,s=t.width/o,c=t.height/2;a.width=a.height=Math.min(Math.floor(s),i);let l=a.getContext(`2d`);l.imageSmoothingQuality=`high`,l.drawImage(t,r%o*s+4,c*Math.floor(r/o)+4,s-8,c-8,0,0,a.width,a.height),e.replaceChildren(a),e.style.backgroundImage=`none`},()=>{})}var Vd=(e,t)=>zd(e,`moves-`+`qwera`[t],`move-paint`),Hd=(e,t)=>`<span class="key-hint">${Q(e)}${t}</span>`,Ud=`direct`,Wd=e=>Ud=e===`pointer`?`pointer`:`direct`,Gd=e=>(e.scheme??Ud)===`pointer`,Kd=(e,t)=>t===4&&Gd(e)?`우클릭`:`QWERA`[t],qd=(e,t=!1)=>[...e.skills,{name:`패링`,description:`0.26초 안에 받아치면 상대 혼란 1.28초, 마나 +12.`},{name:e.gift.name,description:e.gift.text},{name:`기본 공격`,description:e.shot.name+(t?` · 적을 우클릭해 추격 사격, A를 누른 뒤 지점을 클릭해 공격 이동합니다.`:` 발사 · 누르고 있으면 반복 사격합니다.`)}],Jd=e=>Ft[e]?`마나 `+Ft[e]:`소모 없음`,Yd=new Map,Xd=(e,t)=>e+`/`+(typeof t==`string`?t:JSON.stringify(t)),Zd=(e,t,n)=>t&&n&&Yd.set(Xd(e,t),n),Qd=(e,t=!1,n=null)=>{let r=n?Yd.get(Xd(e,n)):null;return r?`<span class="glyph hero" aria-hidden="true" style="background-image:url('${r}');background-size:cover;background-position:center"></span>`:zd(e,t?`faces`:`heroes`,`glyph hero`)},$d=e=>Qd(e,!0),ef=e=>zd(e,`supplies`,`move-paint`),tf=Q,nf=e=>`<span class="crest" style="background-image:url('${t(`crests.png`)}');background-position:${e%3*50}% ${e>2?100:0}%"></span>`;function rf(e){let{wins:t,losses:n,draws:r,points:i}=e.record,{name:a,tier:o,lp:s}=ze(i);return`<div class="league">${nf(o)}<strong>${a}</strong><p>${s} LP　·　${t}승 ${n}패 ${r}무</p>
 <div class="bars"><span style="width:${Math.min(100,s)}%"></span></div>
 <p>전적 골드 ${(e.record.gold||0).toLocaleString(`ko-KR`)}G　·　MVP ${e.record.mvps||0}회　·　결정타 ${e.record.finishes||0}회</p>
 <div class="medals">${Fd(et,(e,t)=>`<div>${nf(t)}${e}</div>`)}</div>
 <p>CPU 대전 기록은 이 브라우저에 저장됩니다. 100 LP마다 한 단계씩 올라갑니다. 각 계급은 III부터 I까지이며 군체왕은 점수가 계속 누적됩니다.</p>
 <p>쉬움 · 보통 · 어려움에서 승리하면 각각 15 · 26 · 34 LP를 얻고 패배하면 16 · 13 · 10 LP를 잃습니다.</p></div>`}var af=(e,t,n)=>`<button title="${n}" aria-label="${n}" data-team="${t}">${Re(e)}</button>`,of=e=>`<div class="team-tools">${lf(`help`,`F1`,`조작법`)}${lf(`sound`,`M`,e?`소리 켬`:`소리 끔`)}${lf(`full`,`F`,`전체 화면`)}</div>`;function sf(e,n,r,i){let{teams:a,stage:o,level:s}=e,c=pt[o],l=qd(n).slice(0,4),u=e=>`<div class="party faction`+e+`"><small>`+(e?`상대`:`아군`)+`</small>`+Fd(a[e],(t,n)=>`<span title="`+ot[t].name+` · `+(e===0&&n===1?`내 영웅`:`CPU`)+`">`+Qd(t,!0)+`</span>`)+`</div>`;return`<div class="deploy">
   <header class="team-top"><div><img class="arena-title" alt="INSECT ARENA" src="${t(`arena-title.png`)}"><b>3 VS 3</b><span>${Ke(c).name}</span></div>
   <button class="rank-tag" data-team="rank">${nf(r.tier)}<span>${r.name}<small>${r.lp} LP　·　전적 ${Q(`P`)}</small></span></button>${of(i)}</header>
   <div class="hero-spec"><div class="trait"><span>${n.role}</span>　${n.en}</div>
   <h1 class="species">${n.name}</h1>
   <p>${n.trait}</p>
   <div class="skill-list">${Fd(l,(e,t)=>`<div class="skill-line">${Vd(n.id,t)}<div>${Q(`QWER`[t])}<b>${e.name}</b><em>${Jd(t)}</em><small>${e.description}</small></div></div>`)}</div></div>
   <div class="inspect-model" aria-label="드래그로 곤충 돌려보기"><span class="pc-copy">↑ ↓　회전</span><span class="touch-copy">드래그로 회전</span></div>
   <aside class="parties">${u(0)}${u(1)}<button data-team="reroll">${Q(`T`)} 팀 다시 뽑기</button></aside>
   <div class="portraits">${Fd(ot,e=>`<button data-team="pick${e.id}" title="${e.name} · ${e.role}" aria-pressed="${n.id===e.id}">${Qd(e.id)}<b>${e.name}</b></button>`)}</div>
   <footer><button class="land" data-team="map" title="${c.note}">${Fu(o)}<span><small>${Q(`E`)} 전장　·　${Ke(c).route}</small>${c.name}</span>${Re(`next`)}</button>
   <button data-team="level">${Re(`cpu`)}<span><small>${Q(`L`)} 상대 CPU</small>${Fe[s]}</span>${Re(`next`)}</button>
   <button class="practice" data-team="practice" title="대기 없이 궁극기 연습 · 전적 미반영">${Q(`R`)} 기술 연습</button>
   <div class="join-info"><span class="pc-copy">${Q(`←`)} ${Q(`→`)} 영웅 선택</span><span class="touch-copy">내 영웅 + CPU 5마리</span></div>
   <button class="deploy-start" data-team="start">전투 시작 ${Q(`Enter`)}${Re(`start`)}</button></footer>
   </div>`}function cf(e,n){let{teams:r,stage:i,cursor:a,level:o}=e,s=ot[r[a<3?0:1][a%3]],c=ze(e.record.points);if(pt[i].siege)return sf(e,s,c,n);let l=e=>`<div class="squad team${e}">
 <span>${e?`상대 팀`:`내 팀`}<small>${e?`CPU`:`1P + CPU`}</small></span>
 ${Fd(r[e],(t,n)=>`<button disabled aria-pressed="${a===n+e*3}">${Qd(t)}<strong>${ot[t].name}</strong><small>${e===0&&n===1?`내 영웅`:ot[t].role}</small></button>`)}
 </div>`;return`<div class="lobby">
 <div class="team-top"><div><img class="arena-title" alt="INSECT ARENA" src="${t(`arena-title.png`)}"><b>3 VS 3</b><span>${pt[i].siege?`군체 공성전`:`먹이 쟁탈전`}</span></div><button data-team="rank" class="rank-tag">${nf(c.tier)}<span>${c.name}<small>${c.lp} LP　·　전적 ${Q(`P`)}</small></span></button>${of(n)}</div>
 <div class="board">
 <div class="picks">
 ${l(1)}
 <div class="pick-hint"><b>내 영웅 선택</b><span>내 영웅 외 다섯 자리는 CPU가 맡습니다</span><button data-team="reroll">${Q(`T`)} 팀 다시 뽑기</button></div>
 <div class="shelf">
 ${Fd(ot,e=>`<button class="${e.id===s.id?`focus`:``}" data-team="pick${e.id}" title="${e.role} · ${e.name}">
 ${Qd(e.id)}<b>${e.name}</b>${s.id===e.id?`<em>선택</em>`:``}</button>`)}
 </div>
 ${l(0)}
 </div>
 <div class="dossier">
 <div class="bio-top"><b>${s.en}</b><span>${s.role}</span></div>
 <div class="feature">${Qd(s.id)}<div><h1 class="species">${s.name}</h1></div></div>
 <div class="bio-stat">체력 ${Kt(s)}　·　속도 ${s.speed}</div>
 <p>${s.trait}</p>
 ${Fd([...s.skills,{name:s.gift.name,description:s.gift.text}],(e,t)=>`<div class="kit-row">${Vd(s.id,t===2?3:t)}${Q(`QWR`[t])}<div>${e.name}<small>${e.description}</small></div></div>`)}
 </div>
 </div>
 <div class="lobby-foot">
 <button class="board-map" data-team="map">${Fu(i)}<span><small>${Q(`E`)} 전장 선택　${i+1} / ${pt.filter(e=>!e.siege).length}</small>${pt[i].name}</span>${Re(`next`)}</button>
 <button data-team="level">${Re(`cpu`)}<span><small>${Q(`L`)} 상대 CPU</small>${Fe[o]}</span>${Re(`next`)}</button>
 <button data-team="help">${Re(`book`)} 게임 방법</button>
 <button data-team="start" class="team-start" aria-label="대전 시작">전투 시작 ${Q(`Enter`)}</button>
 </div></div>`}var lf=(e,t,n)=>`<button data-team="${e}" aria-label="${n} ${t}">${Q(t)}<span>${n}</span></button>`,uf=(e,t)=>`<div id="${t}" class="meter"><em>${e}</em><span></span>${t===`health`?`<b id="recovery"></b>`:``}</div>`,df=e=>e.units[e.local]?.side??0,ff=e=>String(e??``).replace(/[&<>"']/g,e=>`&#`+e.charCodeAt(0)+`;`),pf=(e,t,n={})=>`
<div class="match-controls">
${e.practice?``:lf(`pause`,`Esc`,n.online?`메뉴`:`정지`)}${lf(`help`,`F1`,`조작법`)}${lf(`sound`,`M`,t?`소리 켬`:`소리 끔`)}${lf(`full`,`F`,`전체 화면`)}
</div>
${e.practice?`<div class="battle-score practice-status" aria-label="기술 연습 · 전적 미반영">
 ${lf(`menu`,`Esc`,`나가기`)}
 <time id="leftTime">기술 연습</time>
 ${lf(`start`,`Enter`,`재배치`)}
</div>`:`<div class="battle-score" aria-label="${Ke(e.field).name} · ${Ke(e.field).goal}">
 <div><span>아군 ${rt(e.field)}</span><strong id="score0"></strong></div>
 <time id="leftTime"></time>
 <div><strong id="score1"></strong><span>적 ${rt(e.field)}</span></div>
</div>`}
<div id="shout" role="status"></div>
<output id="fps" hidden><span id="frame-rate"></span><small id="frame-mode"></small></output>
<div class="supplies">
<button id="store" data-team="shop" title="공격 장비 구입 · P">${Q(`P`)}<b>상점</b><strong id="wallet"></strong></button>
<button id="beacon" data-team="beacon" title="반딧불 토템으로 풀숲 탐지 · T">${Q(`T`)}<b>시야 토템</b><i></i></button>
<button id="bury" data-team="bury" title="발밑에 흙 함정 설치 · B">${Q(`B`)}<b>흙 함정</b><i></i></button>
<button id="open-pod" data-team="pod" title="꼬투리를 쏴서 열기 · G">${Q(`G`)}<b>꼬투리 열기</b></button>
</div>
<div class="team-map">
<aside id="legend" hidden>
  <div><b>● 나</b><b>● 아군</b><b>● 적</b></div>
  <div>${e.field.battle===`clash`?`팀 12처치 선승`:e.field.siege?`◆ 벌집　▣ 창고`:`■ 먹이 보관소`}</div>
  <div class="supply-legend"><b>✚ 회복</b>　<b>● 꼬투리</b></div>
  <div>◉ 시야 토템</div>
  ${e.field.siege?`<div style="color:#a8eeff">┄ 비행 지름길</div>`:``}
  <div><i></i>적 위험 범위</div>
  <div><i></i>아군 효과 범위</div>
</aside>
<div class="allies${n.online||n.names?.some(Boolean)?` named`:``}">${Fd(e.units.filter(t=>t.side===df(e)),(t,r)=>{let i=n.names?.[t.index]||(n.online&&!e.setup?.seats?.[t.index]?.human?`CPU`:``);return`<div id="swap${r}" title="${ff(i||t.bio.name)}">${Qd(t.id,!0)}<i class="dead"></i><div></div>${i?`<small>${ff(i)}</small>`:``}</div>`})}<span>아군</span></div>
<div class="kills"${n.online===void 0?``:` data-team="board"`}><span>처치</span><b id="ko0">0</b>–<b id="ko1">0</b></div>
<canvas id="radar" title="클릭한 지점으로 이동" width="${e.field.siege?320:256}" height="${e.field.siege?320:Math.round(256*e.field.height/e.width)}"></canvas>
</div>
<div class="command-dock">
 <div class="dock-face"><div id="portrait"></div><div id="lv"></div></div>
 <div class="dock-core">
  <div class="attacks">${Fd([0,1,2,3,4],t=>`<button id="${t===4?`fire`:`use`+t}" data-tech="${t}"><span class="artwork"></span>${Q(Kd(e,t))}<b></b><i></i></button>`)}</div>
  ${uf(`HP`,`health`)}${uf(`MP`,`mana`)}
 </div>
 <div class="dock-side"><button data-team="evade" id="evade" title="회피 · S">${Q(`S`)}<b>회피</b><i></i></button>
 <button data-team="dig" id="dig" title="잠복 · D">${Q(`D`)}<b>잠복</b><i></i></button>
 <span>${Q(`Tab`)} 상세</span></div>
 <div class="battle-status"><span id="state" hidden></span><span id="charging" hidden></span><button id="tree" data-team="tree" hidden></button></div>
 <aside id="quick" hidden></aside>
</div>
<div id="stick"><i></i></div><div id="revive" hidden></div>${n.online===void 0?``:mf(n)}
<div id="hint">${Gd(e)?Hd(`우클릭`,`이동`)+Hd(`A + 클릭`,`공격 이동`):Hd(`방향키`,`이동`)+Hd(`A`,`길게 눌러 연사`)}${Hd(`Q W`,`모았다 놓기`)}</div>`,mf=e=>`
<output id="link-tag" hidden></output>
<div id="net-note" role="status" hidden></div>
<aside id="board" hidden></aside>
<aside id="side-panel" hidden></aside>
<div id="leave-box" hidden></div>
${e.online?`<button id="ping-open" data-team="ping" aria-label="팀 신호">${Re(`target`)}<b>신호</b></button><div id="ping-wheel" hidden></div>`:``}`;function hf(e){let t={music:`배경음`,effects:`효과음`,voice:`목소리`};return`<fieldset class="sound-settings"><legend>음량</legend>${Fd(Object.keys(t),n=>{let r=Math.round((e[n]??.91)*100);return`<label>${t[n]}<input aria-label="${t[n]}" data-volume="${n}" type="range" min="0" max="100" value="${r}"><output>${r}%</output></label>`})}</fieldset>`}function gf(e){let t=e.player;return`<div class="team-modal"><div class="team-dialog shop">
    ${af(`close`,`close`,`닫기`)}
    <small>장비 상점　/　${t.bio.name}</small>
    <h2>공격 장비 <b>${e.practice?`연습 · 무료`:t.gold+`G`}</b></h2>
    <p>각 장비는 한 번씩 살 수 있어요. 부활해도 이번 전투가 끝날 때까지 유지됩니다.</p>
    ${Fd(yt,(n,r)=>{let i=t.gear[r],a=e.practice?0:n.cost,o=a-t.gold;return`<button class="gear" data-team="buy${r}" ${i||o>0?`disabled`:``}>
        ${Q(r+1)}${zd(r,`supplies`,`move-paint`)}
        <span>${n.name}<small>${n.detail}</small></span>
        <strong>${i?`장착 완료`:a+`G`}${!i&&o>0?`<small>`+o+`G 부족</small>`:``}</strong>
      </button>`})}
    <p>${e.practice?`연습에서는 세 장비를 무료로 써 볼 수 있어요.`:`매초 `+(e.field.siege?`2`:`3`)+`G　·　꼬투리 24G　·　영웅 처치 32G`+(e.wards.length?`<br>일꾼 처치 10G　·　벌집 파괴 시 팀원마다 14G`:``)}</p>
    <button class="confirm" data-team="close">전장으로 돌아가기　${Q(`P`)}</button>
  </div></div>`}function _f(e,t,n,r={music:.48,effects:.84},i={}){if(e===`result`)return Pd(t,Qd,nf);if(e===`shop`)return gf(t);if(e===`maps`)return Lu(n);let a=e===`rank`?`개인 계급`:e===`help`?`게임 방법`:`일시 정지`;return`<div class="team-modal"><div class="team-dialog${e===`help`?` handbook`:``}">
 ${af(`close`,`close`,`닫기`)}
 <small>INSECT ARENA　/　3 ON 3</small><h2>${a}</h2>
 ${e===`rank`?rf(n):e===`help`?`
 <p class="help-goal">${Ke(pt[n.stage]).name}　·　${Ke(pt[n.stage]).goal}</p>
 <div class="control-guide">
 <div><h3>이동과 전투</h3>
 <p class="pc-copy">${n.scheme===`pointer`?`우클릭 이동　A + 클릭 공격 이동`:`방향키 이동　A 기본 공격 · 길게 누르면 연사`}　${Q(`S`)} 회피　${Q(`D`)} 잠복</p>
 <p class="pc-copy">${Q(`Q`)} ${Q(`W`)} ${n.scheme===`pointer`?`마우스로 조준하고 모았다 놓으세요.`:`방향을 잡고 모았다 놓으세요. 방향키를 떼면 가까운 대상을 조준합니다.`}</p>
 <p class="touch-copy">왼쪽을 밀어 이동하세요. ${t?.practice?`연습에서는 기본 공격을 길게 눌러 연사해요.`:`이동 중 자동 평타는 숨으면 멈춰요. 기본 공격을 길게 눌러 직접 쏘거나, 정지 메뉴에서 자동 평타를 바꿀 수 있어요.`} 기술을 끌었다 놓으면 원하는 방향으로 발동해요.</p>
 <p>${Q(`E`)} 패링으로 정면 공격을 받아치면 상대가 혼란에 빠지고 마나 12를 회복합니다. 잡기는 막을 수 없습니다.</p>
 <p>${Q(`R`)} 궁극기　${t?.practice?`연습에선 6초마다 쓸 수 있습니다.`:`첫 준비 `+Xt(pt[n.stage])+`초 · 재사용 `+wt(pt[n.stage],t?.player.bio.gift.kind??ot[n.teams[0][1]].gift.kind)+`초입니다.`} 1.55초 동안 모으면 범위가 16% 늘어납니다. 소환수는 2초 더 오래 살아남습니다.</p>
 <p>체력이 35% 이하로 내려가면 목숨당 한 번, 1.8초간 받는 피해가 절반으로 줄어듭니다.</p>
 <p class="pc-copy">${n.scheme===`pointer`?`땅 우클릭은 이동, 적 우클릭은 추격 공격입니다. A를 누른 뒤 땅을 클릭하면 적을 만나 싸우고 이동을 이어갑니다.`:t?.practice?`연습에서는 A로 직접 공격하세요.`:`이동 중에도 자동으로 평타를 쏩니다.`} ${t?.practice?``:`풀숲·잠복·나무 위에서는 자동 평타가 멈춥니다. Z로 켜거나 끌 수 있습니다.`}</p>
 <p class="pc-copy">${Q(`Space`)} 나무 타기　${Q(`Tab`)} 누르는 동안 범위 보기　${Q(`Esc`)} 조준 취소 또는 정지　${Q(`F3`)} FPS 표시</p>
 ${pt[n.stage].siege?`<p class="pc-copy">+ / − 확대·축소　[ / ] 회전　C 시점 복원</p>`:``}</div>
 <div><h3>장비와 생존</h3>
 <div class="supply-primer">
 <p>${zd(3,`supplies`,`move-paint`)}초록 열매를 주우면 최대 HP의 20%를 회복합니다.</p>
 <p>${zd(4,`supplies`,`move-paint`)}${Q(`G`)} 금빛 꼬투리를 쏴서 24G와 전장 보상을 받으세요. 이 전장의 보상은 ${Tt[n.stage%3].benefit}입니다.</p>
 <p>${zd(5,`supplies`,`move-paint`)}${Q(`T`)} 시야 토템은 풀숲의 적을 18초 동안 드러냅니다. 적 토템은 0.5초 동안 밟아 끌 수 있습니다.</p></div>
 <p>${Q(`B`)} 흙 함정은 0.8초 뒤 작동하고 밟은 적을 잠깐 묶어요. 시야 토템 안에서는 적 함정이 드러나고 작동을 멈춰요.</p>
 ${pt[n.stage].siege?`<p>지상형은 가지에서 40% 빨라지고, 물장군은 급류에서 85% 빨라져요. 말벌과 잠자리는 날개가 온전하면 틈을 날아 건넙니다.</p>`:``}
 <p>${Q(`P`)} 상점에서 공격 장비를 사세요. 기본 공격이나 일반 기술로 적 영웅의 등 뒤를 노리면 피해가 20% 늘어납니다. 치명타는 기본 확률 8%, 추가 피해 35%입니다.</p>
 <p>피해 없이 4초가 지나면 매초 최대 HP의 ${Wt*100}%를 회복합니다. 파츠가 부서져도 회복 속도는 같습니다. 파츠와 능력치는 부활하면 복구됩니다.</p>
 </div>
 </div>
 <button data-team="controls">조작 방식 · ${st[+(n.scheme===`pointer`)]}</button>
 <button data-team="guide">한국어 튜토리얼 다시 듣기</button>
 <small class="voice-credit">음성 및 효과음 · ElevenLabs</small>
 <button class="confirm" data-team="close">확인</button>`:`${hf(r)}<button class="confirm" data-team="close">계속하기</button><button data-team="help">게임 방법</button><button data-team="controls">조작 방식 · ${st[+(n.scheme===`pointer`)]}</button>${t.practice?``:`<button data-team="auto"><span class="pc-copy">Z </span>자동 평타 · `+(n.autoAttack?`켬`:`끔`)+` ↻</button>`}<button data-team="cinematic">궁극기 연출 · ${n.cinematic?`화려하게`:`간결하게`} ↻</button>${t.field.siege?`<button data-team="shadows">입자 효과 · ${tu[n.shadows]||`자동`} ↻</button>`:``}${i.quit?`<button data-team="quit">그만하기</button>`:`<button data-team="start">다시 시작</button><button data-team="menu">팀 선택</button>`}`}
 </div></div>`}var $=e=>document.getElementById(e),vf=(e,t)=>{e.textContent!==String(t)&&(e.textContent=t)};function yf(e,t,n){let r=e.player,i=Math.ceil(e.clock),a=df(e);if(!e.practice){vf($(`leftTime`),Math.floor(i/60)+`:`+String(i%60).padStart(2,`0`));for(let t of[0,1])vf($(`score`+t),tt(e,t?1-a:a))}for(let t of[0,1])vf($(`ko`+t),e.units.filter(e=>e.side===(t?1-a:a)).reduce((e,t)=>e+t.kills,0));vf($(`wallet`),e.practice?`무료`:r.gold+`G`),$(`store`).classList.toggle(`available`,yt.some((t,n)=>!r.gear[n]&&(e.practice||r.gold>=t.cost)));let o=$(`bury`);vf(o.lastElementChild,r.pitCD?Math.ceil(r.pitCD)+`초`:``),o.classList.toggle(`cooling`,!!r.pitCD);let s=$(`beacon`);vf(s.lastElementChild,r.beaconCD?Math.ceil(r.beaconCD)+`초`:``),s.classList.toggle(`cooling`,!!r.beaconCD),$(`open-pod`).hidden=!_t(e,r)||!!r.respawn,vf($(`lv`),r.level),$(`lv`).style.setProperty(`--xp`,r.xp+`%`),$(`revive`).hidden=!r.respawn,r.respawn&&vf($(`revive`),`부활까지 `+Math.ceil(r.respawn)+`초`);for(let t=0;t<3;t++){let n=e.units[a*3+t],i=$(`swap`+t);i.hidden=n===r,i.style.setProperty(`--health`,n.hp/n.bio.hp),i.style.setProperty(`--mana`,n.mana/100),i.classList.toggle(`down`,!!n.respawn),vf(i.querySelector(`.dead`),n.respawn?Math.ceil(n.respawn):``)}let c=$(`portrait`);if(c.dataset.id!==String(r.id)){c.innerHTML=Qd(r.id,!0)+`<b>`+r.bio.name+`</b>`,c.dataset.id=r.id;let t=qd(r.bio,Gd(e));t.forEach((t,n)=>{let i=$(n===4?`fire`:`use`+n);i.querySelector(`.artwork`).innerHTML=Vd(r.id,n),i.title=Kd(e,n)+` · `+t.name+` · `+Jd(n)+`
`+t.description,i.setAttribute(`aria-label`,i.title),i.classList.toggle(`long`,t.name.length>5);let a={"뿔 들어 올리기":`뿔 들기`,"공중 낚아채기":`낚아채기`,"뒤집어 던지기":`뒤집기`}[t.name];vf(i.querySelector(`b`),a||t.name)}),$(`quick`).innerHTML=`<strong>${r.bio.name}　·　${r.bio.role}</strong><p>${r.bio.trait}</p><p id="parts-info"></p>${Fd(t,(t,n)=>`<div>${Vd(r.id,n)}${Q(Kd(e,n))}<span><b>${t.name}</b>　${Jd(n)}<small>${t.description}</small></span></div>`)}<p>${Hd(`S`,`회피`)}　${Hd(`D`,`잠복`)}　${Hd(`Space`,`나무 오르기`)}</p>`,Bd($(`ui`))}if($(`quick`).hidden=!t.details,$(`legend`).hidden=!t.details,!$(`fps`).hidden){let e=t.tide.r.domElement,n=t.live?`입자 `+(t.budget.round?`적게`:`많이`):`2D`;vf($(`frame-mode`),t.details?`　`+e.width+`×`+e.height+` · `+n:``)}let l=$(`health`),u=$(`mana`),d=r.respawn?0:r.broken.size,f=!r.respawn&&r.hp>0&&r.hp<r.bio.hp,p=Math.max(0,Math.ceil(4-r.safeTime-1e-8)),m=document.documentElement.classList.contains(`handheld`),h=f&&!p?`+`+Lt(r).toFixed(1):``,g=$(`recovery`);vf(g,f?p?(m?``:`회복 `)+p+`초`:h+(m?``:`/초`):``),g.classList.toggle(`active`,!!h),l.classList.toggle(`damaged`,d>0),vf(l.querySelector(`em`),d?(m?``:`HP · `)+`파손 `+d:`HP`),(l.hero!==r||l.parts!==r.broken.size||l.maximum!==r.bio.hp)&&(l.hero=r,l.parts=r.broken.size,l.maximum=r.bio.hp,l.title=Nt(r)),t.details&&vf($(`parts-info`),r.respawn?`부활하면 체력과 파츠가 복구됩니다.`:l.title),l.style.setProperty(`--value`,r.hp/r.bio.hp),l.style.setProperty(`--chip`,r.chip/r.bio.hp),l.classList.toggle(`critical`,r.hp/r.bio.hp<=gt),vf(l.querySelector(`span`),Math.ceil(r.hp)+` / `+r.bio.hp),u.style.setProperty(`--value`,r.mana/100),vf(u.querySelector(`span`),Math.floor(r.mana)+` / 100`);for(let[e,t]of[r.cd[0],r.cd[1],r.parryCD,r.giftCD,r.shotCD,r.cd[2],r.burrow||r.digCD].entries()){let i=$(e<4?`use`+e:[`fire`,`evade`,`dig`][e-4]),a=e<4&&!Et(r,e);e===3&&(i.style.setProperty(`--remaining`,Math.min(1,t/(r.giftTotal||1))*360+`deg`),i.classList.toggle(`primed`,!t&&!a&&!r.respawn)),i.classList.toggle(`cooling`,t>0),i.classList.toggle(`charging`,n?.slot===e||e===2&&r.guarding||e===6&&!!r.burrow),i.classList.toggle(`empty`,a&&!t),vf(i.querySelector(`i`),t>0?t>3?Math.ceil(t):Math.max(.1,t).toFixed(1):a?`MP`:``)}let _=$(`state`),v=Yt(e,r);t.attackCursor?v.unshift(`공격 이동 · 지점 클릭`):t.destination?.attackMove&&!t.destination.target&&v.push(t.destination.stopped?`교전 후 이동`:`공격 이동`),_.hidden=v.length===0||!!t.details,_.hidden||vf(_,v.slice(0,3).join(`　·　`));let y=$(`charging`);if(y.hidden=!n||t.details,!y.hidden){let e=n.slot,t=e===3?r.bio.gift:r.bio.skills[e],i=e===3?(n.power>=1?`최대 충전`:`충전 `+Math.round(n.power*100)+`%`)+`　·　`+(bt(t.kind)?`소환 시간 +`+(n.power*2).toFixed(1)+`초`:`범위 +`+Math.round(n.power*16)+`%`):`모으기 `+Math.round(n.power*100)+`%`;vf(y,t.name+`　`+Jd(e)+`　`+i),y.style.setProperty(`--power`,n.power)}$(`hint`).hidden=!!e.practice||e.age>6||!!r.perch||!!n||!!t.details||e.nearbyTree(r)!=null;let b=$(`tree`);b.hidden=!(e.nearbyTree(r)||r.perch)||r.respawn>0,b.hidden||vf(b,(document.documentElement.classList.contains(`handheld`)?``:`Space　`)+(r.perch?`내려오기`:r.treeCD?`나무　`+r.treeCD.toFixed(1):`나무 오르기`));let x=$(`radar`).getContext(`2d`);if(e.field.siege)return Mu(x,e,t);let S=t.view;x.drawImage(t.maps[e.stage],0,0,256,x.canvas.height),x.fillStyle=`#070f25a6`,x.fillRect(0,0,256,x.canvas.height),x.save(),tr(x,e,(t,n)=>[t*256/e.width,n*256/e.width],t.details),x.scale(256/e.width,256/e.width);for(let t of e.wards)t.hp&&(x.fillStyle=t.side===a?`#52dcff`:`#ff5846`,x.fillRect(t.x-36,t.y-36,72,72));for(let t of e.helpers)x.fillStyle=t.side===a?`#9eebff`:`#ff8a64`,x.fillRect(t.x-11,t.y-11,23,23);x.strokeStyle=`#fffc`,x.lineWidth=6,x.strokeRect(S.x,S.y,S.w,S.h);for(let t of[...e.food,...e.units])t.gone||!t.food&&!e.visible(t,a)||(x.fillStyle=t===r?`#a6f659`:t.side===a?`#00eaff`:`#ff5360`,x.strokeStyle=t===r?`#fff369`:`#0a1930`,x.lineWidth=t===r?15:7,t.food?(x.fillRect(t.x-44,t.y-39,88,78),x.strokeStyle=`white`,x.strokeRect(t.x-44,t.y-39,88,78)):(x.beginPath(),x.arc(t.x,t.y,32,0,Math.PI*2),x.fill(),x.stroke()));x.restore()}function bf(e,t){return!!(t.burrow||t.perch||t.tunnel||t.terrain===`grass`||!t.age&&it(e.field,t.x,t.y)===`grass`)}function xf(e,t,n=!1){return!e.over&&!e.auto&&(n||!e.practice)&&!t.respawn&&!t.stun&&!t.guarding&&!t.action&&!bf(e,t)}var Sf=class{reset(){this.target=null,this.next=0,this.unit=null}tick(e,t,n,r,i){if(!i||r&&!r.attackMove||r?.target||!xf(e,t,r?.attackMove))return this.reset(),r&&(r.stopped=!1),n;let a=this.target,o=t.bio.shot.reach;(this.unit!==t||e.age>=this.next||a&&(a.hp<=0||a.respawn||a.gone||a.burrow||a.invul>0||a.wardLink?.hp||N(t,a)>o+32))&&(this.unit=t,this.next=e.age+.074,this.target=Rt(e,t,o-12,!1,null,!0));let s=this.target;if(r&&(r.stopped=!1),!s||s.invul>0||s.bio&&!e.visible(s,t.side))return n;r?.attackMove&&(n.x=n.y=0,r.stopped=!0);let c=Math.atan2(s.y-t.y,s.x-t.x);return t.shotCD||Ot(e,t,c),(r?.stopped||t.shotPose>.14)&&(n.aim=c),n}};function Cf(e){e.practice=!0,e.wave=1/0;for(let t of e.wards)t.cool=1/0;let t=e.field.height*.5,n=ct(1,t,e.field),r=[[-110,202],[0,58],[110,202],[-115,-170],[0,-44],[115,-170]];for(let i of e.units){let[a,o]=r[i.index],s=xt({x:n+a,y:t+o},e.rocks,e.field.paths);i.x=i.spawnX=s.x,i.y=i.spawnY=s.y,i.body.position.set(s.x,0,s.y),i.invul=0,i.vision=1/0,i.giftCD=0,i.giftTotal=6,i.decide=1/0,i!==e.player&&i.side===e.player.side&&(i.hp=Math.round(i.bio.hp*.57))}}export{Ql as C,ii as D,ci as E,Zl as S,fi as T,zu as _,yf as a,tu as b,Bd as c,pf as d,cf as f,Ru as g,Md as h,$d as i,Zd as l,Wd as m,Sf as n,tf as o,_f as p,xf as r,Rd as s,Cf as t,ef as u,Bu as v,li as w,eu as x,uu as y};
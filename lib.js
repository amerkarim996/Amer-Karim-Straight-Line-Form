(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.LineFitLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function points(rawX1,rawY1,rawX2,rawY2){
  const X1=num(rawX1,'الإحداثي الأول'),Y1=num(rawY1,'الترتيب الأول'),X2=num(rawX2,'الإحداثي الثاني'),Y2=num(rawY2,'الترتيب الثاني');
  if(X1<=0)throw Error('الإحداثي الأول يجب أن يكون أكبر من صفر.');
  if(X2<=0)throw Error('الإحداثي الثاني يجب أن يكون أكبر من صفر.');
  if(Y1<=0)throw Error('الترتيب الأول يجب أن يكون أكبر من صفر.');
  if(Y2<=0)throw Error('الترتيب الثاني يجب أن يكون أكبر من صفر.');
  return {X1,Y1,X2,Y2};
}
function powerLaw(x1,y1,x2,y2){
  const P=points(x1,y1,x2,y2);
  if(P.X1===P.X2)throw Error('الإحداثيان متساويان، فلا يوجد ميل.');
  const n=Math.log(P.Y2/P.Y1)/Math.log(P.X2/P.X1);
  const a=P.Y1/Math.pow(P.X1,n);
  return {n,a,logSlope:n,ratio:P.Y2/P.Y1};
}
function exponentialLaw(x1,y1,x2,y2){
  const X1=num(x1,'الإحداثي الأول'),Y1=num(y1,'الترتيب الأول'),X2=num(x2,'الإحداثي الثاني'),Y2=num(y2,'الترتيب الثاني');
  if(Y1<=0)throw Error('الترتيب الأول يجب أن يكون أكبر من صفر.');
  if(Y2<=0)throw Error('الترتيب الثاني يجب أن يكون أكبر من صفر.');
  if(X1===X2)throw Error('الإحداثيان متساويان، فلا يوجد ميل.');
  const b=Math.log(Y2/Y1)/(X2-X1),a=Y1/Math.exp(b*X1);
  return {b,a,growth:b>0};
}
function check(a,n,x,yMeasured){
  const A=num(a,'المعامل a'),N=num(n,'الأس n'),X=num(x,'الإحداثي الثالث'),Y=num(yMeasured,'الترتيب المقاس');
  if(A<=0)throw Error('المعامل a يجب أن يكون أكبر من صفر.');
  if(X<=0)throw Error('الإحداثي الثالث يجب أن يكون أكبر من صفر.');
  if(Y<=0)throw Error('الترتيب المقاس يجب أن يكون أكبر من صفر.');
  const predicted=A*Math.pow(X,N);
  return {predicted,residual:Y-predicted,errorPct:(Y-predicted)/predicted*100};
}
return {powerLaw,exponentialLaw,check,fmt};
}));
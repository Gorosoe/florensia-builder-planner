// Evaluates the base stat formulas of js/class-formulas.js for a class or job key (formulaKey), a land level and the
// character stats (already soft-capped). Like the game, each value is truncated; out.raw keeps the untruncated values
// (the game applies attack % bonuses such as Aggression to the untruncated base: Gladiator 207.94 × 1.15 = 239).
const P=Math.pow;
const pw=(x,e)=>x>0?P(x,e):-P(-x,e);
const evalFormula=(f,L,t)=>P(L*f.lv[0],f.lv[1])+f.terms.reduce((a,[s,off,m,e])=>a+pw((t[s]-off)*m,e),0)+f.add;
function base(c,L,t){
  const out={raw:{}};
  for(const [k,f] of Object.entries(CLASS_FORMULAS[c])){out.raw[k]=evalFormula(f,L,t);out[k]=Math.trunc(out.raw[k])}
  return out;
}

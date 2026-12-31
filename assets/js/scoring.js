// Calcul RICE / RRICCE et durées Gantt : fonctions pures, partagées entre le navigateur et les tests Node.
const SCORE_POINTS=[20,40,80,100];
const EFFORT_POINTS=[10,20,40,80,100];

// Les points d'effort ne sont pas une durée : toute conversion passe par cette table.
const EFFORT_DURATION={
  10:{days:7},
  20:{days:14},
  40:{sprints:1},
  80:{sprints:2},
  100:{sprints:3},
};
const DEFAULT_DURATION={sprints:1};

function effortDuration(effort){return EFFORT_DURATION[Number(effort)]||DEFAULT_DURATION;}

// null = score vide (effort non renseigné), à ne pas confondre avec un score de 0
function computeScore(r,method){
  const effort=Number(r.effort)||0;
  if(effort<=0)return null;
  const n=v=>Number(v)||0;
  let product=n(r.reach)*n(r.impact)*n(r.confidence);
  if(method==='rricce')product*=n(r.risk)*n(r.criticality);
  return Math.round(product/effort);
}

// Les scores vides restent en fin de liste quel que soit le sens du tri
function compareScores(a,b,dir='desc'){
  if(a===null||b===null)return (a===null?1:0)-(b===null?1:0);
  return dir==='asc'?a-b:b-a;
}

// Position et largeur (px) d'une barre ; partial = la barre peut être plus courte que son sprint
function ganttBar(effort,{spStartX,spW,PX,nSprintsBack}){
  const d=effortDuration(effort);
  if(d.days)return{bx:spStartX,bw:Math.max(16,Math.min(d.days*PX,spW)),partial:true};
  const{days,firstStartX}=nSprintsBack(d.sprints);
  return{bx:firstStartX,bw:Math.max(16,days*PX),partial:false};
}

if(typeof module!=='undefined')module.exports={SCORE_POINTS,EFFORT_POINTS,EFFORT_DURATION,effortDuration,computeScore,compareScores,ganttBar};

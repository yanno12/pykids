// Local, curated examples; no child data or external video service.
const concepts = [
['Printing','Afficher','print("Hi!")','Hi!','Python can show a message with print. Put words inside quotes.','Python affiche un message avec print. Place les mots entre guillemets.'],
['Repeating text','Répéter du texte','print("ha" * 2)','haha','Multiplying text repeats it, like an echo.','Multiplier un texte le répète, comme un écho.'],
['Addition','Addition','print(3 + 4)','7','Join two groups of objects using the plus sign.','Réunis deux groupes avec le signe plus.'],
['Subtraction','Soustraction','print(9 - 2)','7','Take away two objects from nine.','Retire deux objets parmi neuf.'],
['Multiplication','Multiplication','print(3 * 2)','6','Three groups of two make six.','Trois groupes de deux font six.'],
['Whole division','Division entière','print(10 // 3)','3','Share ten objects among three groups. Each gets three whole objects.','Partage dix objets entre trois groupes. Chacun reçoit trois objets entiers.'],
['Remainder','Reste','print(10 % 3)','1','The percent sign gives what is left after whole division.','Le signe pourcentage donne le reste de la division entière.'],
['Powers','Puissances','print(3 ** 2)','9','Two stars mean a power: three times three.','Deux étoiles indiquent une puissance : trois fois trois.'],
['Variables','Variables','points = 4\nprint(points)','4','A variable is a name for a value, like a label on a box.','Une variable est un nom donné à une valeur, comme une étiquette sur une boîte.'],
['Loops','Boucles','for i in range(2):\n    print("Hi")','Hi\nHi','A loop repeats the indented instructions.','Une boucle répète les instructions indentées.'],
['Counting','Compter','for i in range(1, 4):\n    print(i)','1\n2\n3','Range starts at the first number and stops before the last number.','Range commence au premier nombre et s’arrête avant le dernier.'],
['Decisions','Conditions','if 2 > 1:\n    print("Yes")\nelse:\n    print("No")','Yes','If a test is true, Python runs the first block. Otherwise it runs else.','Si le test est vrai, Python exécute le premier bloc. Sinon, il exécute else.'],
['Lists','Listes','colors = ["red", "blue"]\nprint(colors[0])','red','A list holds several values. The first position is numbered zero.','Une liste contient plusieurs valeurs. La première position porte le numéro zéro.'],
['List length','Longueur','print(len([4, 5]))','2','Len counts the items in a list.','Len compte les éléments d’une liste.'],
['List total','Somme','print(sum([3, 5]))','8','Sum adds the numbers in a list.','Sum additionne les nombres d’une liste.'],
['Adding items','Ajouter un élément','items = [1]\nitems.append(4)\nprint(items)','[1, 4]','Append adds an item to the end of a list.','Append ajoute un élément à la fin d’une liste.'],
['Largest and smallest','Maximum et minimum','print(max([2, 8, 4]))\nprint(min([2, 8, 4]))','8\n2','Max finds the largest value. Min finds the smallest.','Max trouve la plus grande valeur. Min trouve la plus petite.'],
['Functions','Fonctions','def wave():\n    print("Hi")\nwave()','Hi','A function is a named set of instructions. Call its name to run it.','Une fonction est un ensemble nommé d’instructions. Appelle son nom pour l’exécuter.'],
['Return values','Valeurs de retour','def triple(n):\n    return n * 3\nprint(triple(2))','6','Return sends a result back to the code that called the function.','Return renvoie un résultat au code qui a appelé la fonction.'],
['Dictionaries','Dictionnaires','bag = {"pens": 3}\nprint(bag["pens"])','3','A dictionary connects keys to values, like labels on drawers.','Un dictionnaire associe des clés à des valeurs, comme des étiquettes sur des tiroirs.'],
['Changing values','Modifier une valeur','score = 2\nscore += 3\nprint(score)','5','A variable can change. Plus equals adds to its current value.','Une variable peut changer. Plus égal ajoute à sa valeur actuelle.'],
['Patterns','Motifs','for i in range(1, 4):\n    print("+" * i)','+\n++\n+++','Combine a loop and repeated text to draw a growing pattern.','Combine une boucle et du texte répété pour dessiner un motif grandissant.'],
['Joining words','Assembler du texte','name = "Pip"\nprint("Hi " + name)','Hi Pip','Plus joins two strings into one longer string.','Le signe plus assemble deux chaînes de caractères.'],
['Averages','Moyennes','nums = [2, 4, 6]\nprint(sum(nums) / len(nums))','4.0','Add the numbers and divide by how many there are.','Additionne les nombres puis divise par leur nombre.']
];
function topic(id){if(id<=4)return 0;if(id===5)return 1;if(id===6||id===12)return 2;if(id===7||id===13)return 3;if(id===8||id===14)return 4;if(id===9||id===15)return 5;if(id===10)return 6;if(id===11)return 7;if(id<=20)return 8;if(id<=25)return 9;if(id<=30)return 10;if(id<=35)return 11;if(id<=40)return 12+id-36;if(id===41)return 17;if(id<=45)return 18;if(id===46)return 21;if(id===47)return 10;if(id===48)return 11;if(id===49)return 14;if(id===50)return 7;return [1,4,22,10,11,14,19,18,10,21,21,20,20,20,23][Math.min(14,Math.floor((id-51)/10))]}
export function attachExplanation(anchor, lesson, lang){
 const fr=lang==='fr', tr=(a,b)=>fr?b:a, kind=topic(Number(lesson.id)), c=concepts[kind];
 const root=document.createElement('div');root.style.cssText='margin:16px 0;padding:14px;border:1px solid #c9b9f5;border-radius:14px;background:#f5f1ff;color:#29204c';anchor.after(root);
 const make=(tag,txt,parent=root)=>{const el=document.createElement(tag);el.textContent=txt;parent.append(el);return el};
 const open=make('button',tr('▶ Need more help? Watch Pip explain','▶ Besoin d’aide ? Regarde les explications de Pip'));open.type='button';open.setAttribute('aria-expanded','false');
 const panel=make('div','');panel.hidden=true;const title=make('h2',fr?c[1]:c[0],panel);const stage=make('div','',panel);stage.style.cssText='background:white;border-radius:12px;padding:18px;margin:10px 0;min-height:150px';const mascot=make('div','🐍 Pip',stage);mascot.style.fontSize='24px';const visual=make('div','',stage);visual.style.cssText='display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px;min-height:100px;padding:12px;background:#eee8ff;border-radius:12px;margin:10px 0';const caption=make('p','',stage);caption.setAttribute('aria-live','polite');const code=make('pre','',stage);code.style.cssText='white-space:pre-wrap;background:#29204c;color:white;padding:12px;border-radius:8px';const output=make('pre','',stage);output.style.whiteSpace='pre-wrap';const counter=make('p','',panel);const controls=make('div','',panel);controls.className='row';const play=make('button',tr('Play','Lire'),controls),prev=make('button',tr('Back','Précédent'),controls),next=make('button',tr('Next','Suivant'),controls),replay=make('button',tr('Replay','Rejouer'),controls);const label=make('label','',panel),voice=document.createElement('input');voice.type='checkbox';voice.checked=true;label.append(voice,tr(' Narration',' Narration'));const speed=document.createElement('select');speed.setAttribute('aria-label',tr('Playback speed','Vitesse'));for(const n of [0.75,1,1.25]){const o=document.createElement('option');o.value=n;o.textContent=n+'×';speed.append(o)}speed.value='1';panel.append(speed);
 const scenes=[tr('Hi, little coder! Let’s discover '+c[0].toLowerCase()+'.','Salut, petit codeur ! Découvrons : '+c[1]+'.'),fr?c[5]:c[4],tr('Look at this Python example.','Regarde cet exemple Python.'),tr('Here is what Python displays.','Voici ce que Python affiche.'),tr('Your turn! Try the lesson in your own editor.','À toi ! Essaie la leçon dans ton éditeur.')];let index=0,timer=null,running=false,utterance=null;
 function halt(){running=false;clearTimeout(timer);if(utterance&&window.speechSynthesis)window.speechSynthesis.cancel();utterance=null;play.textContent=tr('Play','Lire')}
 function picture(){
 visual.replaceChildren();
 const tile=(value,bg='#fff')=>{const e=make('span',value,visual);e.style.cssText='display:inline-flex;align-items:center;justify-content:center;white-space:pre-wrap;text-align:center;min-width:42px;min-height:42px;padding:8px;border-radius:10px;background:'+bg+';font-size:clamp(16px,3vw,24px);font-weight:bold;color:#34245d';return e};
 const group=(n,emoji)=>{for(let j=0;j<n;j++)tile(emoji)};
 const arrow=()=>tile('→','#ded2ff');
 if(index===0){tile(fr?c[1]:c[0]);return}if(index===4){tile('⭐');tile(tr('Your turn!','À toi !'));return}
 const reveal=index>=3;
 switch(kind){
 case 0:tile('⌨️');tile('print');arrow();tile(reveal?'Hi!':'💬');break;
 case 1:tile('ha');tile('× 2');arrow();tile(reveal?'haha':'?');break;
 case 2:group(3,'🍎');tile('+');group(4,'🍏');arrow();tile(reveal?'7':'?');break;
 case 3:tile('🍎 × 9');tile('− 2');arrow();tile(reveal?'🍎 × 7':'?');break;
 case 4:group(3,'🍒🍒');arrow();tile(reveal?'6':'?');break;
 case 5:case 6:group(3,'🍎🍎🍎');tile('🍎');arrow();tile(reveal?(kind===5?'3 / '+tr('group','groupe'):'1 '+tr('left','restant')):'?');break;
 case 7:group(3,'🟦🟦🟦');arrow();tile(reveal?'9':'?');break;
 case 8:tile('📦 points');arrow();tile(reveal?'4':'?');break;
 case 9:tile('🤖');tile('↻ × 2');arrow();tile(reveal?'Hi\nHi':'?');break;
 case 10:tile('1');arrow();tile('2');arrow();tile('3');tile('🛑 4');break;
 case 11:tile('2 > 1');arrow();tile('✓ Yes',reveal?'#c8f0cc':'#fff');tile('✗ No');break;
 case 12:tile('0: 🔴');tile('1: 🔵');arrow();tile(reveal?'🔴 red':'[0]');break;
 case 13:tile('4');tile('5');arrow();tile(reveal?'2':'len');break;
 case 14:tile('3');tile('+');tile('5');arrow();tile(reveal?'8':'sum');break;
 case 15:tile('[1]');tile('+ 4');arrow();tile(reveal?'[1, 4]':'append');break;
 case 16:tile('2');tile('8');tile('4');arrow();tile(reveal?'↑ 8   ↓ 2':'max / min');break;
 case 17:tile('wave()');arrow();tile('⚙️');arrow();tile(reveal?'Hi':'?');break;
 case 18:tile('2');arrow();tile('⚙️ × 3');arrow();tile(reveal?'6':'?');break;
 case 19:tile('🗄️ pens');arrow();tile(reveal?'3':'🔑');break;
 case 20:tile('score: 2');tile('+ 3');arrow();tile(reveal?'5':'?');break;
 case 21:tile(reveal?'+\n++\n+++':'+\n++');break;
 case 22:tile('Hi ');tile('+');tile('Pip');arrow();tile(reveal?'Hi Pip':'?');break;
 case 23:tile('2 + 4 + 6');arrow();tile('12 ÷ 3');arrow();tile(reveal?'4':'?');break;
 }
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)Array.from(visual.children).forEach((e,j)=>e.animate?.([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:350,delay:j*90,fill:'backwards'}));
 }
 function draw(){picture();caption.textContent=scenes[index];code.hidden=index<2||index===4;code.textContent=c[2];output.hidden=index!==3;output.textContent=tr('Output:','Résultat :')+'\n'+c[3];counter.textContent=`${index+1} / ${scenes.length}`;prev.disabled=index===0;next.disabled=index===scenes.length-1;if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&stage.animate)stage.animate([{opacity:.4,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:300});}
 function advance(){if(!running||!root.isConnected){halt();return}if(index===4){halt();return}index++;draw();schedule()}
 function schedule(){clearTimeout(timer);const rate=Number(speed.value);if(voice.checked&&'speechSynthesis'in window){utterance=new SpeechSynthesisUtterance(scenes[index]);utterance.lang=fr?'fr-FR':'en-US';utterance.rate=rate;window.speechSynthesis.speak(utterance)}timer=setTimeout(advance,Math.max(6500,scenes[index].length*85)/rate)}
 function start(){if(index===4)index=0;running=true;play.textContent=tr('Pause','Pause');draw();schedule()}
 open.onclick=()=>{panel.hidden=!panel.hidden;open.setAttribute('aria-expanded',String(!panel.hidden));if(panel.hidden)halt();else {index=0;start()}};play.onclick=()=>running?halt():start();prev.onclick=()=>{halt();index=Math.max(0,index-1);draw()};next.onclick=()=>{halt();index=Math.min(4,index+1);draw()};replay.onclick=()=>{halt();index=0;start()};voice.onchange=()=>{if(running){halt();start()}};speed.onchange=()=>{if(running){halt();start()}};
 const observer=new MutationObserver(()=>{if(!root.isConnected){halt();observer.disconnect()}});observer.observe(document.getElementById('app'),{childList:true,subtree:true});draw();
}

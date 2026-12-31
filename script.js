const KEYS=["tag", "kitchen", "cook", "safe", "quizh", "team", "r0", "r1", "r2", "r3", "ph", "empty", "wait", "next", "see", "again", "score", "saved", "none"],T=[["Cook what you have. Waste less food.", "What’s in your kitchen?", "Find a recipe", "Throw away food that smells off or has mould.", "Food waste quiz", "Our team", "Team leader and developer", "Coder", "Designer", "Analyst", "rice, curd, onion, tomato", "Add at least one ingredient first.", "Cooking up an idea…", "Next question", "See score", "Play again", "Your score:", "Saved recipe (AI is not available here)", "AI is not available here. Try rice, roti, bread, potato, banana or curd."], ["जो है उसी से पकाएँ। खाना कम बर्बाद करें।", "आपकी रसोई में क्या है?", "रेसिपी खोजें", "बदबूदार या फफूंद लगा खाना फेंक दें।", "भोजन बर्बादी क्विज़", "हमारी टीम", "टीम लीडर और डेवलपर", "कोडर", "डिज़ाइनर", "विश्लेषक", "चावल, दही, प्याज़, टमाटर", "पहले कम से कम एक सामग्री लिखें।", "रेसिपी बन रही है…", "अगला सवाल", "स्कोर देखें", "फिर खेलें", "आपका स्कोर:", "सहेजी हुई रेसिपी (यहाँ AI उपलब्ध नहीं है)", "यहाँ AI उपलब्ध नहीं है। चावल, रोटी, ब्रेड, आलू, केला या दही आज़माएँ।"], ["जे आहे त्यातून शिजवा. अन्न कमी वाया घालवा.", "तुमच्या स्वयंपाकघरात काय आहे?", "रेसिपी शोधा", "वास येणारे किंवा बुरशी लागलेले अन्न फेकून द्या.", "अन्न नासाडी प्रश्नमंजुषा", "आमचा संघ", "संघ प्रमुख आणि डेव्हलपर", "कोडर", "डिझायनर", "विश्लेषक", "भात, दही, कांदा, टोमॅटो", "आधी किमान एक पदार्थ लिहा.", "रेसिपी तयार होत आहे…", "पुढचा प्रश्न", "गुण पहा", "पुन्हा खेळा", "तुमचे गुण:", "साठवलेली रेसिपी (येथे AI उपलब्ध नाही)", "येथे AI उपलब्ध नाही. भात, पोळी, ब्रेड, बटाटा, केळे किंवा दही वापरून पहा."], ["જે છે તેમાંથી રાંધો. ખોરાકનો બગાડ ઘટાડો.", "તમારા રસોડામાં શું છે?", "રેસીપી શોધો", "વાસ આવતો કે ફૂગવાળો ખોરાક ફેંકી દો.", "ખોરાક બગાડ ક્વિઝ", "અમારી ટીમ", "ટીમ લીડર અને ડેવલપર", "કોડર", "ડિઝાઇનર", "વિશ્લેષક", "ભાત, દહીં, ડુંગળી, ટામેટું", "પહેલા ઓછામાં ઓછી એક સામગ્રી લખો.", "રેસીપી બની રહી છે…", "આગળનો પ્રશ્ન", "સ્કોર જુઓ", "ફરી રમો", "તમારો સ્કોર:", "સાચવેલી રેસીપી (અહીં AI ઉપલબ્ધ નથી)", "અહીં AI ઉપલબ્ધ નથી. ભાત, રોટલી, બ્રેડ, બટાકા, કેળા કે દહીં અજમાવો."]],MORE=[[["दुनिया का लगभग कितना भोजन बर्बाद या नष्ट होता है?", ["दसवाँ हिस्सा", "एक तिहाई", "तीन चौथाई"], 1, "FAO के अनुमान से लगभग एक तिहाई भोजन बर्बाद होता है।"], ["कचरे के ढेर में सड़ता खाना क्या छोड़ता है?", ["मीथेन", "ऑक्सीजन", "हीलियम"], 0, "मीथेन एक तेज़ ग्रीनहाउस गैस है।"], ["“बेस्ट बिफ़ोर” तारीख मुख्य रूप से क्या बताती है?", ["सुरक्षा", "गुणवत्ता", "कीमत"], 1, "यह गुणवत्ता बताती है। “यूज़ बाय” सुरक्षा बताती है।"], ["पहले क्या इस्तेमाल करना चाहिए?", ["सबसे नया खाना", "जल्दी खराब होने वाला खाना", "सबसे बड़ा पैकेट"], 1, "जो पहले खराब होगा, उसे पहले इस्तेमाल करें।"]], [["जगातील साधारण किती अन्न वाया जाते?", ["एक दशांश", "एक तृतीयांश", "तीन चतुर्थांश"], 1, "FAO च्या अंदाजानुसार सुमारे एक तृतीयांश अन्न वाया जाते."], ["कचराभूमीत कुजणारे अन्न काय सोडते?", ["मिथेन", "ऑक्सिजन", "हेलियम"], 0, "मिथेन हा तीव्र हरितगृह वायू आहे."], ["“बेस्ट बिफोर” तारीख मुख्यतः काय सांगते?", ["सुरक्षितता", "गुणवत्ता", "किंमत"], 1, "ती गुणवत्ता सांगते. “यूज बाय” सुरक्षितता सांगते."], ["आधी काय वापरावे?", ["सर्वात नवीन अन्न", "लवकर खराब होणारे अन्न", "सर्वात मोठे पाकीट"], 1, "जे आधी खराब होईल ते आधी वापरा."]], [["દુનિયાનો આશરે કેટલો ખોરાક બગડે છે?", ["દસમો ભાગ", "ત્રીજો ભાગ", "ત્રણ ચતુર્થાંશ"], 1, "FAO ના અંદાજ મુજબ આશરે ત્રીજા ભાગનો ખોરાક બગડે છે."], ["કચરાના ઢગલામાં સડતો ખોરાક શું છોડે છે?", ["મિથેન", "ઓક્સિજન", "હિલિયમ"], 0, "મિથેન શક્તિશાળી ગ્રીનહાઉસ ગેસ છે."], ["“બેસ્ટ બિફોર” તારીખ મુખ્યત્વે શું કહે છે?", ["સલામતી", "ગુણવત્તા", "કિંમત"], 1, "તે ગુણવત્તા કહે છે. “યુઝ બાય” સલામતી કહે છે."], ["પહેલા શું વાપરવું જોઈએ?", ["સૌથી નવો ખોરાક", "જલ્દી બગડનાર ખોરાક", "સૌથી મોટું પેકેટ"], 1, "જે પહેલા બગડે તે પહેલા વાપરો."]]];
KEYS.push('about','aboutx','what','whatx','d0','d1','d2','d3');
[
['About us','We are Team Quantum Quest. We built this website for a STEM competition to help people waste less food at home.','What we do','We suggest recipes for leftover food using AI, teach good food habits through quizzes, and offer the site in many languages.','Guides the team, plans the work and helps build the website.','Writes the code that makes the features work.','Creates the look of the site: logo, colours, layout and animations.','Studies the problem, gathers information and checks how well the site works.'],
['हमारे बारे में','हम टीम क्वांटम क्वेस्ट हैं। घर में भोजन की बर्बादी कम करने में मदद के लिए हमने STEM प्रतियोगिता हेतु यह वेबसाइट बनाई है।','हम क्या करते हैं','हम AI से बचे हुए खाने की रेसिपी सुझाते हैं, क्विज़ से अच्छी आदतें सिखाते हैं और साइट कई भाषाओं में देते हैं।','टीम का मार्गदर्शन करते हैं, काम की योजना बनाते हैं और वेबसाइट बनाने में मदद करते हैं।','सुविधाओं को चलाने वाला कोड लिखते हैं।','साइट का रूप तैयार करते हैं: लोगो, रंग, लेआउट और एनिमेशन।','समस्या का अध्ययन करते हैं, जानकारी जुटाते हैं और साइट की जाँच करते हैं।'],
['आमच्याबद्दल','आम्ही टीम क्वांटम क्वेस्ट आहोत. घरातील अन्नाची नासाडी कमी करण्यासाठी आम्ही STEM स्पर्धेकरिता ही वेबसाइट बनवली आहे.','आम्ही काय करतो','आम्ही AI द्वारे उरलेल्या अन्नाच्या रेसिपी सुचवतो, प्रश्नमंजुषेतून चांगल्या सवयी शिकवतो आणि साइट अनेक भाषांत देतो.','संघाला मार्गदर्शन करतात, कामाचे नियोजन करतात आणि वेबसाइट बनवण्यात मदत करतात.','सुविधा चालवणारा कोड लिहितात.','साइटचे रूप तयार करतात: लोगो, रंग, मांडणी आणि ॲनिमेशन.','समस्येचा अभ्यास करतात, माहिती गोळा करतात आणि साइट तपासतात.'],
['અમારા વિશે','અમે ટીમ ક્વોન્ટમ ક્વેસ્ટ છીએ. ઘરમાં ખોરાકનો બગાડ ઘટાડવા માટે અમે STEM સ્પર્ધા માટે આ વેબસાઇટ બનાવી છે.','અમે શું કરીએ છીએ','અમે AI વડે વધેલા ખોરાકની રેસીપી સૂચવીએ છીએ, ક્વિઝથી સારી ટેવો શીખવીએ છીએ અને સાઇટ ઘણી ભાષાઓમાં આપીએ છીએ.','ટીમને માર્ગદર્શન આપે છે, કામનું આયોજન કરે છે અને વેબસાઇટ બનાવવામાં મદદ કરે છે.','સુવિધાઓ ચલાવતો કોડ લખે છે.','સાઇટનો દેખાવ તૈયાર કરે છે: લોગો, રંગ, લેઆઉટ અને એનિમેશન.','સમસ્યાનો અભ્યાસ કરે છે, માહિતી ભેગી કરે છે અને સાઇટ તપાસે છે.']
].forEach((x,i)=>T[i].push(...x));
[
' Food is often thrown away at home simply because nobody knows what to do with a small amount of it. Our idea is to help at that moment: tell us what is left, and get a simple dish you can cook. We also want people to learn, so our quiz explains how to store food, read date labels and shop wisely. We offer many languages so that more families can use the site. Our goal is small daily changes that save food, money and the water and energy used to grow it.',
' घर में अक्सर खाना इसलिए फेंक दिया जाता है क्योंकि समझ नहीं आता कि थोड़े बचे सामान का क्या करें। आप बताइए कि क्या बचा है, और हम एक आसान व्यंजन सुझाएँगे। हमारी क्विज़ भोजन रखने, तारीख वाले लेबल पढ़ने और समझदारी से खरीदारी करना सिखाती है। हमारा लक्ष्य रोज़ के छोटे बदलावों से भोजन, पैसा, पानी और ऊर्जा बचाना है।',
' घरात थोडेसे उरलेल्या पदार्थांचे काय करायचे हे न सुचल्याने अन्न अनेकदा फेकले जाते. काय उरले आहे ते सांगा, आम्ही सोपा पदार्थ सुचवू. आमची प्रश्नमंजुषा अन्न साठवणे, तारखेची लेबले वाचणे आणि शहाणपणाने खरेदी करणे शिकवते. रोजच्या छोट्या बदलांनी अन्न, पैसे, पाणी आणि ऊर्जा वाचवणे हे आमचे ध्येय आहे.',
' ઘરમાં થોડું વધેલું શું કરવું તે ન સૂઝતાં ખોરાક ઘણી વાર ફેંકાઈ જાય છે. શું વધ્યું છે તે કહો, અમે સરળ વાનગી સૂચવીશું. અમારી ક્વિઝ ખોરાકનો સંગ્રહ, તારીખના લેબલ વાંચવા અને સમજદારીથી ખરીદી કરવાનું શીખવે છે. રોજના નાના ફેરફારોથી ખોરાક, પૈસા, પાણી અને ઊર્જા બચાવવાં એ અમારું લક્ષ્ય છે.'
].forEach((x,i)=>T[i][KEYS.indexOf('aboutx')]+=x);
KEYS.push('how','s1','s2','s3');
[['How it works','Tell us what food is left.','Get a recipe idea from AI.','Cook it, and learn with our quiz.'],
['यह कैसे काम करता है','बताइए कि कौन-सा खाना बचा है।','AI से रेसिपी का सुझाव पाइए।','उसे पकाइए और क्विज़ से सीखिए।'],
['हे कसे काम करते','कोणते अन्न उरले आहे ते सांगा.','AI कडून रेसिपी मिळवा.','ती शिजवा आणि प्रश्नमंजुषेतून शिका.'],
['આ કેવી રીતે કામ કરે છે','કયો ખોરાક વધ્યો છે તે કહો.','AI પાસેથી રેસીપી મેળવો.','તે રાંધો અને ક્વિઝથી શીખો.']
].forEach((x,i)=>T[i].push(...x));
let L=0;const t=k=>T[L][KEYS.indexOf(k)];
const $=id=>document.getElementById(id);
const button=(text,fn)=>{const b=document.createElement('button');b.textContent=text;b.onclick=fn;return b};

const CHIPS=["rice", "bread", "roti", "curd", "potato", "onion", "tomato", "banana", "dal", "paneer", "milk", "egg", "idli", "dosa batter", "pasta", "noodles", "carrot", "peas", "cabbage", "spinach", "cauliflower", "apple", "lemon", "cheese", "corn", "sprouts", "chickpeas", "coconut"];
function drawChips(words){$('chips').replaceChildren(...words.map(f=>button(f,()=>{const v=$('food').value.trim();$('food').value=v?v+', '+f:f})))}
const backup=[
  ["dal", "Dal paratha", "Knead leftover dal into wheat flour with spices. Roll and cook on a tawa."],
  ["idli", "Idli fry", "Cube the idlis and toss with mustard seeds, onion and chilli powder."],
  ["paneer", "Paneer bhurji", "Crumble the paneer and fry with onion, tomato and spices."],
  ["milk", "Kheer", "Simmer milk that is still fresh with cooked rice and sugar until thick."],
  ["egg", "Vegetable omelette", "Beat eggs with chopped leftover vegetables and cook on both sides."],
  ["pasta", "Pasta salad", "Mix cold pasta with chopped vegetables, lemon and salt."],
  ["noodles", "Noodle cutlet", "Mix noodles with mashed potato, shape and pan fry."],
  ["carrot", "Vegetable soup", "Boil chopped vegetables with salt and pepper, then mash lightly."],
  ["sprouts", "Sprout chaat", "Steam sprouts, then toss with onion, tomato and lemon."],
  ["chickpeas", "Chana chaat", "Mix boiled chickpeas with onion, tomato, lemon and spices."],
  ["apple", "Apple raita", "Stir chopped apple into whisked curd with a pinch of salt."],
  ["spinach", "Palak roti", "Chop spinach into wheat dough and cook rotis on a tawa."],
  ['rice','Lemon rice','Heat oil with mustard seeds and peanuts. Add turmeric and cooked rice, then finish with lemon juice.'],
  ['roti','Roti poha','Tear the rotis into small pieces. Fry with onion, tomato and spices for 5 minutes.'],
  ['bread','Bread upma','Cube the bread. Toss with fried onion, tomato and spices until crisp.'],
  ['potato','Aloo tikki','Mash boiled potatoes with spices, shape into patties and pan fry.'],
  ['banana','Banana pancakes','Mash ripe banana with flour and milk. Cook small pancakes on a tawa.'],
  ['curd','Curd sandwich','Hang the curd briefly, mix with chopped vegetables and salt, and spread on bread.']
];
let sample=null;
const ready=window.claude?claude.use('sample').then(s=>sample=s).catch(()=>{}):Promise.resolve();

function offline(food){
  const r=backup.find(x=>food.toLowerCase().includes(x[0])||food.includes(shown[CHIPS.indexOf(x[0])]));
  return r?t('saved')+'\n\n'+r[1]+'\n'+r[2]:t('saved')+'\n\nLeftover stir fry\nHeat a little oil and fry onion or cumin if you have them. Add your leftovers ('+food+'), hardest items first. Add salt and spices, and cook until steaming hot and cooked through.';
}
$('cook').onclick=async()=>{
  const food=$('food').value.trim(),out=$('recipe'),b=$('cook');
  if(!food){out.textContent=t('empty');return}
  b.disabled=true;out.textContent='🍳 '+t('wait');
  await Promise.race([ready,new Promise(r=>setTimeout(r,3000))]);
  if(!sample)out.textContent=offline(food);
  else try{
    await sample('Suggest one simple home recipe that uses these leftovers: '+food+'. Give a name, extra basics needed, and up to 5 short steps. Plain text, no markdown. Reply in '+LANGS[L][1]+'. Mention any food safety risk. If the list is not food, ask for ingredients.',
      {onText:({text})=>out.textContent=text});
  }catch(e){out.textContent=offline(food)}
  b.disabled=false;
};

let quiz=[
  ['About how much of the world’s food is wasted or lost?',['About one tenth','About one third','About three quarters'],1,'The UN FAO has estimated that about a third of food is lost or wasted.'],
  ['What does food rotting in a landfill release?',['Methane','Oxygen','Helium'],0,'Methane is a strong greenhouse gas.'],
  ['What does a “best before” date mainly tell you about?',['Safety','Quality','Price'],1,'It is about quality. A “use by” date is about safety.'],
  ['Which should you use first?',['The newest food','The food expiring soonest','The biggest packet'],1,'First expiring, first out cuts waste.']
];
let n=0,score=0;
function ask(){
  const [q,opts,answer,why]=quiz[n];
  $('q').textContent=(n+1)+'/'+quiz.length+'. '+q;
  $('why').textContent='';$('next').hidden=true;
  $('opts').replaceChildren(...opts.map((o,i)=>button(o,e=>{
    const all=[...$('opts').children];all.forEach(x=>x.disabled=true);
    all[answer].className='right';
    if(i===answer)score++;else e.target.className='wrong';
    $('why').textContent=why;
    $('next').textContent=n<quiz.length-1?t('next'):t('see');$('next').hidden=false;
  })));
}
$('next').onclick=()=>{
  if(n<quiz.length-1){n++;ask();return}
  if(n===quiz.length){n=score=0;ask();return}
  n=quiz.length;$('q').textContent=t('score')+' '+score+'/'+quiz.length+' 🎉';
  $('opts').replaceChildren();$('why').textContent='';$('next').textContent=t('again');
};
const LANGS=[["en", "English", "English"], ["hi", "Hindi", "हिन्दी"], ["mr", "Marathi", "मराठी"], ["gu", "Gujarati", "ગુજરાતી"], ["as", "Assamese", "অসমীয়া"], ["bn", "Bengali", "বাংলা"], ["brx", "Bodo", "बड़ो"], ["doi", "Dogri", "डोगरी"], ["kn", "Kannada", "ಕನ್ನಡ"], ["ks", "Kashmiri", "کٲشُر"], ["kok", "Konkani", "कोंकणी"], ["mai", "Maithili", "मैथिली"], ["ml", "Malayalam", "മലയാളം"], ["mni", "Manipuri", "মৈতৈলোন্"], ["ne", "Nepali", "नेपाली"], ["or", "Odia", "ଓଡ଼ିଆ"], ["pa", "Punjabi", "ਪੰਜਾਬੀ"], ["sa", "Sanskrit", "संस्कृतम्"], ["sat", "Santali", "ᱥᱟᱱᱛᱟᱲᱤ"], ["sd", "Sindhi", "سنڌي"], ["ta", "Tamil", "தமிழ்"], ["te", "Telugu", "తెలుగు"], ["ur", "Urdu", "اردو"], ["es", "Spanish", "Español"], ["fr", "French", "Français"], ["de", "German", "Deutsch"], ["it", "Italian", "Italiano"], ["pt", "Portuguese", "Português"], ["nl", "Dutch", "Nederlands"], ["pl", "Polish", "Polski"], ["ru", "Russian", "Русский"], ["uk", "Ukrainian", "Українська"], ["ro", "Romanian", "Română"], ["el", "Greek", "Ελληνικά"], ["hu", "Hungarian", "Magyar"], ["cs", "Czech", "Čeština"], ["sk", "Slovak", "Slovenčina"], ["sl", "Slovenian", "Slovenščina"], ["hr", "Croatian", "Hrvatski"], ["sr", "Serbian", "Српски"], ["bs", "Bosnian", "Bosanski"], ["bg", "Bulgarian", "Български"], ["mk", "Macedonian", "Македонски"], ["sq", "Albanian", "Shqip"], ["sv", "Swedish", "Svenska"], ["no", "Norwegian", "Norsk"], ["da", "Danish", "Dansk"], ["fi", "Finnish", "Suomi"], ["is", "Icelandic", "Íslenska"], ["et", "Estonian", "Eesti"], ["lv", "Latvian", "Latviešu"], ["lt", "Lithuanian", "Lietuvių"], ["be", "Belarusian", "Беларуская"], ["ga", "Irish", "Gaeilge"], ["cy", "Welsh", "Cymraeg"], ["mt", "Maltese", "Malti"], ["ca", "Catalan", "Català"], ["eu", "Basque", "Euskara"]],EXTRA=[["Where should cooked leftovers be kept?", ["On the counter overnight", "In the fridge within two hours", "In the sun"], 1, "Quick chilling slows the growth of bacteria."], ["Which fruit gives off a gas that ripens fruit nearby?", ["Banana", "Lemon", "Coconut"], 0, "Ripe bananas release ethylene."], ["What is a good use for vegetable peels you cannot eat?", ["Burn them", "Compost them", "Seal them in plastic"], 1, "Composting turns them into food for soil."], ["What does “first in, first out” mean?", ["Use older stock first", "Eat the first dish served", "Buy first, think later"], 0, "Using older food first stops it being forgotten."], ["What is a safe way to thaw frozen food?", ["On a sunny window", "Overnight on the counter", "In the fridge"], 2, "The fridge keeps it cold while it thaws."], ["Where should raw potatoes be stored?", ["In a cool, dark, dry place", "Next to the stove", "In water for a week"], 0, "This helps stop sprouting and rot."], ["What helps most before going shopping?", ["Going hungry", "Checking the kitchen and making a list", "Buying the biggest packs"], 1, "A list stops you buying what you already have."], ["What can you do with extra good food after a party?", ["Throw it away", "Share it or give it to a food bank", "Leave it out for days"], 1, "Sharing safe food feeds people and cuts waste."]];
const english=quiz.concat(EXTRA);let shown=CHIPS,turn=0;
async function translate(data){
  const out=await sample.json('Translate every string in this JSON into '+LANGS[+$('lang').value][1]+'. Keep the exact same structure, array lengths and order. Return JSON only.\n'+JSON.stringify(data),{modelTier:'default'});
  const same=(x,y)=>Array.isArray(x)?Array.isArray(y)&&x.length===y.length&&x.every((v,i)=>same(v,y[i])):typeof y==='string';
  if(!same(data,out))throw Error('bad');
  return out;
}
async function setLang(){
  const me=++turn,i=+$('lang').value,code=LANGS[i][0],sel=$('lang');
  await ready;
  let pack=null,fail=false;
  if(i){
    try{pack=JSON.parse(localStorage.getItem('qq4-'+code))}catch(e){}
    if(!pack){
      sel.disabled=true;$('status').textContent='Translating…';
      try{
        if(!sample)throw Error('no ai');
        const top=await translate([T[0],CHIPS]);
        const src=(i<4?EXTRA:english).map(q=>[q[0],q[1],q[3]]),done=[];
        for(let k=0;k<src.length;k+=4)done.push(...await translate(src.slice(k,k+4)));
        const q=done.map((x,k)=>[x[0],x[1],(i<4?EXTRA:english)[k][2],x[2]]);
        pack={ui:i<4?T[i]:top[0],chips:top[1],quiz:i<4?MORE[i-1].concat(q):q};
        try{localStorage.setItem('qq4-'+code,JSON.stringify(pack))}catch(e){}
      }catch(e){fail=true}
    }
  }
  if(me!==turn)return;
  sel.disabled=false;
  L=fail&&i>3?0:i;
  if(pack&&L>3)T[L]=pack.ui;
  if(L!==i)sel.value=0;
  $('status').textContent=fail?'Translation needs the AI. Please try again.':'';
  const now=LANGS[L][0];document.documentElement.lang=now;document.documentElement.dir=['ur','ks','sd'].includes(now)?'rtl':'ltr';
  document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
  $('food').placeholder=t('ph');$('recipe').textContent='';
  shown=pack?pack.chips:CHIPS;drawChips(shown);
  quiz=pack?pack.quiz:L?MORE[L-1]:english;n=score=0;ask();
}
$('lang').onchange=setLang;
document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));$('food').placeholder=t('ph');drawChips(CHIPS);quiz=english;ask();

['🍅','🥕','🧅','🍌','🍚','🥔','🌶️'].forEach((f,i)=>{const e=document.createElement('span');e.className='fly';e.textContent=f;e.setAttribute('aria-hidden','true');e.style.left=(i*14+3)+'%';e.style.animationDelay=i*2+'s';document.body.append(e)});
let audio,gain,loop,beat=0;
const chords=[[261.6,329.6,392],[220,261.6,329.6],[174.6,261.6,349.2],[196,293.7,392]];
function tone(freq,start,length,volume){
  const o=audio.createOscillator(),g=audio.createGain();
  o.frequency.value=freq;
  g.gain.setValueAtTime(0,start);
  g.gain.linearRampToValueAtTime(volume,start+length*.35);
  g.gain.linearRampToValueAtTime(0,start+length);
  o.connect(g).connect(gain);o.start(start);o.stop(start+length);
}
function bar(){
  const c=chords[beat++%chords.length],now=audio.currentTime;
  c.forEach(f=>tone(f,now,4.5,.05));
  [0,1,2,1].forEach((k,i)=>tone(c[k]*2,now+i,1.4,.03));
}
$('music').onclick=()=>{
  const b=$('music');
  if(loop){clearInterval(loop);loop=null;audio.close();b.textContent='🎵 ▶';b.setAttribute('aria-pressed','false');return}
  const Context=window.AudioContext||window.webkitAudioContext;
  audio=new Context();gain=audio.createGain();gain.gain.value=.8;gain.connect(audio.destination);
  bar();loop=setInterval(bar,4000);
  b.textContent='🎵 ⏸';b.setAttribute('aria-pressed','true');
};
const rect=(...a)=>box(...a);
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const box=(x,y,w,h,c,a=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}" transform="rotate(${a} ${x+w/2} ${y+h/2})"/>`;
const many=(count,draw)=>Array.from({length:count},(_,i)=>{const a=i*2.4,r=7*Math.sqrt(i);return draw(100+r*Math.cos(a),80+r*Math.sin(a),i)}).join('');
const art={
'Lemon rice':dot(100,80,52,'#f2c230')+many(45,(x,y,i)=>box(x-4,y-2,9,4,'#ffe27a',i*47))+many(12,(x,y,i)=>dot(x*1.7-70,y*1.7-56,4,i%3?'#b9793a':'#2f7d46'))+'<path d="M128 40a22 22 0 0 1 36 22z" fill="#ffe135" stroke="#c9a400" stroke-width="3"/>',
'Roti poha':many(40,(x,y,i)=>box(x-9,y-7,18,14,i%2?'#d9a35b':'#c58a42',i*53))+many(14,(x,y,i)=>dot(x*1.6-60,y*1.6-48,4,['#d9451f','#2f7d46','#b0568c'][i%3])),
'Bread upma':many(28,(x,y,i)=>box(x-9,y-9,19,19,i%2?'#e8b864':'#f6d796',i*31))+many(12,(x,y,i)=>dot(x*1.7-70,y*1.7-56,4,i%2?'#d9451f':'#2f7d46')),
'Aloo tikki':[[72,66],[126,68],[99,104]].map(([x,y])=>dot(x,y,27,'#a86622')+dot(x,y,21,'#d89338')+dot(x-7,y-4,3,'#8a4f17')+dot(x+8,y+6,3,'#2f7d46')).join('')+dot(146,108,15,'#3f8a3a'),
'Banana pancakes':[104,90,76].map(y=>`<ellipse cx="100" cy="${y}" rx="52" ry="22" fill="#e3a044" stroke="#a86622" stroke-width="3"/>`).join('')+[72,100,128].map(x=>dot(x,72,11,'#fbe9a0')+dot(x,72,3,'#c9a44a')).join(''),
'Curd sandwich':'<path d="M45 115L100 30l55 85z" fill="#f6d796" stroke="#b9793a" stroke-width="8" stroke-linejoin="round"/><path d="M50 112h100l-8-14H58z" fill="#fffdf4"/>'+[70,90,110,130].map((x,i)=>dot(x,105,5,i%2?'#d9451f':'#2f7d46')).join('')
};
backup.push(['rice','Vegetable fried rice','Stir fry chopped vegetables, add cold rice and soy sauce, and heat until steaming.'],['bread','Masala toast','Top bread with spiced potato and onion, then toast until crisp.']);
const oval=(x,y,rx,ry,c)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
const bits=(colours,count=16,r=5)=>many(count,(x,y,i)=>dot(x*1.6-60,y*1.6-48,r,colours[i%colours.length]));
const bowl=(c,colours)=>dot(100,80,56,'#7a1f2b')+dot(100,80,48,c)+bits(colours);
const flat=(c,colours)=>dot(100,80,55,c)+bits(colours,18,4);
Object.assign(art,{
'Dal paratha':flat('#d9a35b',['#8a4f17','#c58a42']),
'Idli fry':many(20,(x,y,i)=>box(x*1.4-52,y*1.4-42,22,18,'#fff1c9',i*37))+bits(['#d9451f','#2f7d46'],12,3),
'Paneer bhurji':many(40,(x,y,i)=>box(x-7,y-6,13,11,i%2?'#fff4cf':'#f2d675',i*41))+bits(['#d9451f','#2f7d46'],10,3),
'Kheer':bowl('#fbf0d0',['#fff','#c58a42','#8fae4a']),
'Vegetable omelette':oval(100,80,62,44,'#f2c230')+bits(['#d9451f','#2f7d46','#fff1a8']),
'Pasta salad':many(28,(x,y,i)=>box(x*1.4-48,y*1.4-35,22,9,'#f0c75e',i*67))+bits(['#d9451f','#2f7d46'],12),
'Noodle cutlet':[72,128].map(x=>oval(x,80,28,36,'#b9732b')+oval(x,80,20,27,'#d99a45')).join(''),
'Vegetable soup':bowl('#e8792f',['#2f7d46','#f2c230','#d9451f']),
'Sprout chaat':bowl('#dfe8b0',['#6f9a3a','#fff','#d9451f']),
'Chana chaat':bowl('#c98a3d',['#e8b864','#d9451f','#2f7d46','#b0568c']),
'Apple raita':bowl('#fffdf4',['#f6e3a1','#d9451f','#fbf0d0']),
'Palak roti':flat('#7fa04a',['#3f6b25','#5c8433']),
'Vegetable fried rice':many(50,(x,y,i)=>box(x*1.1-10,y*1.1-8,9,4,'#f6e7b4',i*47))+bits(['#e8792f','#2f7d46','#d9451f'],14,4),
'Masala toast':box(48,32,104,96,'#b9793a')+box(56,40,88,80,'#f6d796')+bits(['#e8a030','#d9451f','#2f7d46'],18,7)
});
for(const [name,drawing] of Object.entries(art)){
  const card=document.createElement('figure');card.style.cssText='margin:0;text-align:center';
  card.innerHTML=`<svg viewBox="0 0 200 160" width="100%" role="img" aria-label="Illustration of ${name}"><circle cx="100" cy="80" r="76" fill="#fff" stroke="#d4a83f" stroke-width="5"/>${drawing}</svg><figcaption><b>${name}</b><br><small>${backup.find(r=>r[1]===name)[2]}</small></figcaption>`;
  $('gallery').append(card);
}
[['#food','kitchen'],['#opts','quiz'],['#gallery','dishes'],['[data-t=about]','about'],['[data-t=team]','team']].forEach(([selector,id])=>document.querySelector('main '+selector).closest('section').id=id);
const findRecipe=$('cook').onclick;
$('cook').onclick=async()=>{
  const box=$('picture'),button=$('cook');box.replaceChildren();
  await findRecipe();
  const text=$('recipe').textContent;
  if(!$('food').value.trim())return;
  const saved=Object.keys(art).find(name=>text.includes('\n'+name+'\n'));
  if(saved){box.innerHTML=`<svg viewBox="0 0 200 160" width="240" role="img" aria-label="Illustration of ${saved}"><circle cx="100" cy="80" r="76" fill="#fff" stroke="#d4a83f" stroke-width="5"/>${art[saved]}</svg>`;return}
  if(!sample)return;
  button.disabled=true;box.textContent='🎨 …';
  let look={style:'bowl',main:'#e8a030',toppings:['#2f7d46','#d9451f']};
  try{
    const reply=await sample.json('For the recipe below return JSON only: {"style":one of "bowl" (soup, curry, dal, dessert, salad), "rice", "pieces" (stir fried cubes), "flat" (roti, paratha, dosa), "pancakes", "patties", "sandwich", "noodles", "omelette", "drink"; "main": hex colour of the cooked dish; "toppings": 2 to 4 hex colours of visible ingredients}.\n\n'+text);
    const hex=c=>/^#[0-9a-f]{6}$/i.test(c);
    if(hex(reply.main))look.main=reply.main;
    const tops=[].concat(reply.toppings).filter(hex);if(tops.length)look.toppings=tops;
    look.style=reply.style;
  }catch(e){}
  button.disabled=false;
  if($('recipe').textContent!==text){box.replaceChildren();return}
  const {style,main:c,toppings:t2}=look,plate=dot(100,80,76,'#fff');
  const shapes={
    bowl:()=>bowl(c,t2),
    rice:()=>dot(100,80,52,c)+many(60,(x,y,i)=>rect(x*1.15-19,y*1.15-14,9,4,'#fff6d8',i*47))+bits(t2,14,4),
    pieces:()=>many(30,(x,y,i)=>rect(x-9,y-8,18,16,c,i*43))+bits(t2,12,4),
    flat:()=>flat(c,t2),
    pancakes:()=>[104,90,76].map(y=>oval(100,y,54,22,c)+oval(100,y-3,46,16,'#ffffff33')).join('')+t2.slice(0,3).map((k,i)=>dot(78+i*22,70,8,k)).join(''),
    patties:()=>[[72,66],[126,68],[99,106]].map(([x,y])=>dot(x,y,27,c)+dot(x-7,y-5,4,t2[0])+dot(x+8,y+6,4,t2[t2.length-1])).join(''),
    sandwich:()=>`<path d="M45 118L100 30l55 88z" fill="#f6d796" stroke="#b9793a" stroke-width="8" stroke-linejoin="round"/><path d="M52 114h96l-12-22H64z" fill="${c}"/>`+t2.map((k,i)=>dot(76+i*16,103,6,k)).join(''),
    noodles:()=>dot(100,80,54,'#7a1f2b')+dot(100,80,47,'#fbf0d0')+Array.from({length:11},(_,i)=>`<path d="M62 ${52+i*5}q19 ${i%2?14:-14} 38 0t38 0" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`).join('')+bits(t2,10,4),
    omelette:()=>oval(100,80,62,44,c)+bits(t2),
    drink:()=>`<path d="M68 34h64l-9 96H77z" fill="${c}" stroke="#7a1f2b" stroke-width="5" stroke-linejoin="round"/><path d="M108 58l28-48" stroke="${t2[0]}" stroke-width="7" stroke-linecap="round"/>`
  };
  const drawing=(shapes[style]||shapes.bowl)();
  box.innerHTML=`<svg viewBox="0 0 200 160" width="260" role="img" aria-label="Illustration of the suggested dish">${plate.replace('/>',' stroke="#d4a83f" stroke-width="5"/>')}${drawing}</svg>`;
  addDish(text,box.innerHTML);
};

const page=[...document.querySelectorAll('body>nav,body>main,body>footer')];
function open_(yes){$('gate').style.display=yes?'none':'grid';page.forEach(e=>e.inert=!yes)}
const memory={};
const load=k=>{try{return localStorage.getItem(k)}catch(e){return memory[k]}};
const save=(k,v)=>{memory[k]=v;try{localStorage.setItem(k,v)}catch(e){}};
$('login').addEventListener('submit',async e=>{
  e.preventDefault();
  const key='qq-user-'+$('user').value.trim().toLowerCase();
  if(key==='qq-user-'){$('msg').textContent='Enter a username.';return}
  const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key+$('pass').value));
  const hash=Array.from(new Uint8Array(bytes)).join('.');
  const old=load(key);
  if(old&&old!==hash){$('msg').textContent='Wrong password. Try again.';return}
  save(key,hash);$('pass').value='';
  try{sessionStorage.setItem('qq-in','1')}catch(e){}
  open_(true);
});
const out=document.createElement('button');out.textContent='Log out';
out.onclick=()=>{try{sessionStorage.removeItem('qq-in')}catch(e){}open_(false)};
document.querySelector('nav').append(out);
let inside=false;try{inside=sessionStorage.getItem('qq-in')==='1'}catch(e){}
open_(inside);
let myDishes=[];
try{myDishes=JSON.parse(localStorage.getItem('qq-dishes'))||[]}catch(e){}
function showDish(dish){
  const card=document.createElement('figure'),title=document.createElement('b'),more=document.createElement('details'),label=document.createElement('summary'),recipe=document.createElement('div');
  card.style.cssText='margin:0;text-align:center';card.dataset.dish=dish.name;
  card.innerHTML=dish.svg.replace('width="260"','width="100%"');
  title.textContent=dish.name;label.textContent='Recipe';
  recipe.textContent=dish.text;recipe.style.cssText='white-space:pre-wrap;text-align:start;font-size:.85rem';
  more.append(label,recipe);card.append(title,more);
  $('gallery').prepend(card);
}
function addDish(text,svg){
  const name=(text.trim().split('\n')[0]||'').replace(/^(recipe name|name)\s*:\s*/i,'').slice(0,60);
  if(!name)return;
  myDishes=myDishes.filter(d=>d.name!==name);
  [...$('gallery').children].filter(c=>c.dataset.dish===name).forEach(c=>c.remove());
  const dish={name,text,svg};
  myDishes.push(dish);
  myDishes.splice(0,myDishes.length-20).forEach(old=>[...$('gallery').children].filter(c=>c.dataset.dish===old.name).forEach(c=>c.remove()));
  try{localStorage.setItem('qq-dishes',JSON.stringify(myDishes))}catch(e){}
  showDish(dish);
}
myDishes.forEach(showDish);
art['Leftover stir fry']=bowl('#e8a030',['#2f7d46','#d9451f','#fff1c9']);

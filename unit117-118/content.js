(function(root){
'use strict';
const core=root.CanranCore,image=name=>'/assets/unit117-118/'+name+'.svg';
const textSource='《新概念英语智慧版1》纸页238–241／PDF271–274',grammarSource='《同步导学》Grammar纸页196／PDF210；《语法练习册》纸页344–349／PDF358–363';
const rows=[
['dining room','饭厅','/ˈdaɪnɪŋ ruːm/','dining-room-icon'],['coin','硬币','/kɔɪn/','coin'],['mouth','嘴','/maʊθ/','mouth'],['swallow','吞下；咽下','/ˈswɒləʊ/','swallow'],['later','后来；较晚时候','/ˈleɪtə/','later'],['toilet','厕所；盥洗室','/ˈtɔɪlət/','toilet'],
['ring','（钟、铃等）鸣响','/rɪŋ/','ring'],['breakfast','早餐','/ˈbrekfəst/','breakfast'],['look for','寻找','/lʊk fɔː/','look-for'],['find','找到','/faɪnd/','find'],['both','两者都','/bəʊθ/','both'],['all','全部；所有','/ɔːl/','all'],
['change','零钱；变化','/tʃeɪndʒ/','change'],['housework','家务','/ˈhaʊswɜːk/','housework'],['floor','地板','/flɔː/','floor'],['phone','打电话；电话','/fəʊn/','phone'],['office','办公室','/ˈɒfɪs/','office'],['when','当……的时候','/wen/','when'],
['while','在……期间；当……时','/waɪl/','while'],['just as','正当……的时候','/dʒʌst æz/','just-as'],['drop','掉落；使落下','/drɒp/','drop'],['slip','滑倒；滑落','/slɪp/','slip'],['hurt','使受伤；疼痛','/hɜːt/','hurt'],['shave','刮脸','/ʃeɪv/','shave'],
['boil','煮沸','/bɔɪl/','boil'],['dust','掸去灰尘','/dʌst/','dust'],['sit','坐','/sɪt/','sit'],['lie','躺（本课）','/laɪ/','lie']
];
const WORDS=rows.map(([en,cn,ph,art])=>({en,cn,ph,image:image(art)}));
const unit={id:'unit117-118',version:1,contentRevision:'breakfast-past-v1',mode:'classroom',title:'早餐时的意外',path:'/unit117-118/',start:'learn/words',progress:{learningKey:'canran:unit117-118:learning:v1'},objects:WORDS,learning:{WORDS,FEEDBACK:core.courseCatalog.requireCourseDefinition('lesson49').learning.FEEDBACK},stages:[
{id:'l1',title:'认识早餐与往事',activities:[['words','往事小图鉴','cards'],['listen','单词寻宝','cards']],required:['listen']},
{id:'l2',title:'读懂母亲的讲述',activities:[['text','早餐故事','book'],['roles','故事小侦探','people']],required:['text','roles']},
{id:'l3',title:'说清那时的动作',activities:[['grammar','语法小工坊','speech']],required:['grammar']},
{id:'l4',title:'整理过去的记录',activities:[['apply','往事小记录员','give']],required:['apply']},
{id:'l5',title:'完成往事挑战',activities:[['exam','综合挑战','star'],['certificate','我的单元纪念卡','star']],required:['exam']}
],questions:{},storyIcon:'coin',storyQuestion:'What does she mean by “change” in the last sentence?（最后一句的change是什么意思？）',completionTitles:{listen:'故事词语认清啦！',roles:'母亲的讲述读懂啦！',grammar:'那时的动作说清啦！',apply:'往事记录整理啦！',exam:'往事挑战完成！'},reward:{edition:'breakfast-past-v1',title:'往事表达小达人',lesson:'Lesson 117–118',scene:'/assets/unit117-118/keepsake-story-v1.webp',alt:'父亲不小心掉落硬币，母亲和Tommy注意到地上的动静',color:'#9b9271',zones:[['listen','单词寻宝'],['roles','故事小侦探'],['grammar','语法小工坊'],['apply','往事小记录员'],['exam','综合挑战']].map(([id,title])=>({id,title}))}};
unit.learning.SPEAKERS={mother:'Mother · 讲述者',father:'Father',tommy:'Tommy'};
unit.learning.DIALOGUE=[
['When my husband was going into the dining room this morning, he dropped some coins on the floor.','今天早上我丈夫正走进饭厅时，把一些硬币掉在了地板上。'],
['There were coins everywhere. We looked for them, but we could not find them all.','到处都是硬币。我们找了，但没能把它们全都找到。'],
['While we were having breakfast, our little boy, Tommy, found two small coins on the floor.','我们正吃早饭时，小儿子汤米在地板上找到了两枚小硬币。'],
['He put them both into his mouth. We both tried to get the coins, but it was too late. Tommy had already swallowed them!','他把两枚硬币都放进嘴里。我们俩都想把硬币拿出来，但已经太晚了。汤米已经把它们吞下去了！'],
['Later that morning, when I was doing the housework, my husband phoned me from the office.','那天上午晚些时候，我正在做家务，丈夫从办公室给我打来电话。'],
['“How’s Tommy?” he asked. “I don’t know,” I answered, “Tommy’s been to the toilet three times this morning, but I haven’t had any change yet!”','“汤米怎么样？”他问。“我不知道，”我回答，“汤米今天上午已经去过三次厕所，可我还没见到硬币，也还没见有什么变化！”']
].map(([text,cn],i)=>({id:'u117118-p'+(i+1),who:'mother',text,cn,source:textSource}));
const choice=(options,answer,extra={})=>({options,answer,...extra}),blank=(before,after,options)=>({before,after,options}),fill=(blanks,answers)=>({type:'cloze',blanks,answer:JSON.stringify(answers)}),bank=(tokens,answer,slots,suffix='.')=>({type:'wordbank',tokens,slots,answer,suffix}),match=pairs=>({type:'match',pairs:pairs.map(([en,cn],i)=>({id:String(i+1),en,cn})),answer:JSON.stringify(pairs.map((_,i)=>String(i+1)))}),model=(...lines)=>({lines}),ctx=(input,context)=>({...input,context});
const q=(id,target,prompt,input,explanation,hint='')=>{const{context:material,...view}=input;return{id:'u117118-v1-'+id,target,prompt,source:textSource,...view,...(material?{display:{title:prompt,material}}:{}),explanation,hint};};
const g=(id,target,prompt,input,rule,hint='',demo)=>({...q('g-'+id,target,prompt,input,rule,hint),source:grammarSource,workshop:{rule,...(demo?{model:demo}:{})}});
unit.questions.listen=[
q('v-coin','coin的物品义','哪个词表示硬币？',choice(['coin','note','ticket'],'coin',{optionImages:{coin:image('coin'),note:image('note'),ticket:image('ticket')}}),'coin是硬币，不是纸币或票。'),
q('v-places','地点与身体部位词义','把三个词配好。',match([['dining room','饭厅'],['mouth','嘴'],['toilet','厕所；盥洗室']]),'按词义区分地点和身体部位。'),
q('v-actions','动作词义','把三个动作与意思配好。',match([['swallow','吞下；咽下'],['ring','（钟、铃等）鸣响'],['drop','掉落；使落下']]),'swallow、ring和drop表示不同动作；原文动作只作阅读理解。'),
q('v-later','later的时间义','Later that morning表示什么？',choice(['那天上午晚些时候','明天一整天','每次都迟到'],'那天上午晚些时候'),'later连接同一上午的先后，不等于late所说的迟到。'),
q('v-search','寻找与找到不同','We looked for them, but could not find them all.里looked for表示什么？',choice(['寻找的过程','已经全部找到了','已经全部花掉了'],'寻找的过程'),'look for是寻找，find是找到的结果。'),
q('v-both','both的数量','the two coins中的两枚都，可以用哪个词强调？',choice(['both','neither','one'],'both'),'both指两者都；本题不把all在其他语境的合法用法判错。'),
q('v-ring','ring的不规则过去式','本课电话铃响了，ring的过去式是哪个？',choice(['rang','rung','ringed'],'rang'),'本课鸣响义的变化是ring—rang—rung。'),
q('v-floor','原文词义定位','点出句中表示“地板”的词。',{type:'locate',fragments:['He dropped some ',{value:'coins'},' on the ',{value:'floor'},'.'],options:['coins','floor'],answer:'floor'},'floor是地板，coins是硬币。')
];
unit.questions.roles=[
q('r-narrator','区分叙述者与引语说话人','谁在讲述整件事？',choice(['Tommy的母亲','Tommy本人','办公室里的同事'],'Tommy的母亲',{context:'“my husband”\n“our little boy, Tommy”\n“when I was doing the housework”'}),'I是母亲；末段虽引用父亲的问话，整篇仍由母亲讲述。'),
q('r-start','核对最初发生的事件','父亲正走进饭厅时发生了什么？',choice(['他把一些硬币掉在地板上','他已经找齐所有硬币','Tommy已经从办公室回来'],'他把一些硬币掉在地板上',{context:'When my husband was going into the dining room this morning, he dropped some coins on the floor.'}),'背景动作是正走进饭厅，掉落是叙述的事件。'),
q('r-not-all','没有全找到不等于一个没找到','could not find them all明确说明什么？',choice(['没全找到，原文没有给出当时找回的枚数','一枚都没找到','恰好找回十枚'],'没全找到，原文没有给出当时找回的枚数',{context:'We looked for them, but we could not find them all.'}),'不把部分否定替换成全否定，也不凭插画数原文总量。'),
q('r-two','数量与金额分开','Tommy在大家吃早餐时找到了什么？',choice(['两枚小硬币，面额未说明','两英镑现金','三张纸币'],'两枚小硬币，面额未说明',{context:'While we were having breakfast, our little boy, Tommy, found two small coins on the floor.'}),'two说明枚数，不说明面额或总金额。'),
q('r-we','核对we both的指代','We both tried…中的both指哪两个人？',choice(['讲述者母亲和她的丈夫','Tommy和一位同学','父亲和办公室同事'],'讲述者母亲和她的丈夫',{context:'The narrator says “my husband” and “our little boy, Tommy”.\n“We both tried to get the coins…”'}),'两位家长是we；孩子是另一个人。'),
q('r-earlier','理解already的先后','按这段叙述，什么已经先发生了？',choice(['父母没能拿到硬币时，Tommy已经吞下了','父母已经成功取出了硬币','父亲先从办公室回到了饭厅'],'父母没能拿到硬币时，Tommy已经吞下了',{context:'We both tried to get the coins, but it was too late. Tommy had already swallowed them!'}),'had already提示此前已发生；本单元只理解原文先后，不扩成下一单元的完整过去完成时课。'),
q('r-phone','核对电话两端与背景动作','晚些时候父亲从哪里打来电话？母亲在做什么？',choice(['父亲在办公室，母亲正在做家务','父亲在花园，母亲正在买票','两人都在办公室开会'],'父亲在办公室，母亲正在做家务',{context:'Later that morning, when I was doing the housework, my husband phoned me from the office.'}),'from the office标明电话来源，不把母亲也放进办公室。'),
q('r-change','回答教材双关问题','最后的change怎样联系两层意思？',choice(['既指零钱，也让人联想到情况的变化','只表示换衣服','明确说硬币已被取出'],'既指零钱，也让人联想到情况的变化',{context:'“How’s Tommy?” he asked.\n“I don’t know,” I answered, “Tommy’s been to the toilet three times this morning, but I haven’t had any change yet!”'}),'按教材注释保留零钱／变化双关，不把其中一层当成唯一含义。'),
q('r-ending','保留结局未知','结尾三次去厕所，能证明什么结果？',choice(['只确认母亲说去过三次；未交代硬币取出或孩子康复','已经证实硬币取出了','已经证实孩子康复了'],'只确认母亲说去过三次；未交代硬币取出或孩子康复',{context:'“I don’t know… Tommy’s been to the toilet three times this morning, but I haven’t had any change yet!”'}),'次数不等于处理结果，原文没有给医学结论。')
];
unit.questions.grammar=[
g('be','was与were随主语变化','用过去进行时说当时正在做的事。',ctx(fill([blank('She','reading at eight.',['was','were']),blank('They','playing at eight.',['were','was'])],['was','were']),'Yesterday at 8 p.m.: May was in the middle of reading; the children were in the middle of playing.'),'过去进行时是was／were＋-ing；she用was，they用were。','先看每句的主语。',model(['I was cooking at six yesterday.','We were waiting at six yesterday.'])),
g('ing','having与sitting的拼写','补好两个正在进行的动作。',ctx(fill([blank('I was','breakfast.',['having','haveing']),blank('He was','in the dining room.',['sitting','siting'])],['having','sitting']),'At that past moment, I was eating breakfast and Ben was seated in the dining room.'),'have去不发音e再加-ing；sit双写t再加-ing。','先想原形have和sit。',model(['make → making','run → running'])),
g('ing-other','writing与lying的拼写','按过去那时的动作选好词形。',ctx(fill([blank('She was','a letter.',['writing','writeing']),blank('He was','in bed.',['lying','lieing'])],['writing','lying']),'At nine last night, May was in the middle of writing a letter; Ben was lying in bed.'),'write→writing；lie表示躺时变lying。','一个去e，一个将ie改成y。',model(['She was taking a photo.','He was lying on the sofa.'])),
g('negative','过去进行时否定形式','按事实排除两个当时未做的动作。',ctx(fill([blank('She','watching TV.',['wasn’t','weren’t']),blank('They','sleeping.',['weren’t','wasn’t'])],['wasn’t','weren’t']),'At seven yesterday, May was reading, not watching TV. The boys were playing, not sleeping.'),'否定放在was／were后；主语不同，否定形式也随之变化。','先配was／were，再加not。',model(['I wasn’t cooking then.','We weren’t walking then.'])),
g('question','过去进行时一般问句词序','问他们昨天下午四点是否正在玩。',ctx(bank(['Were','they','playing','at four yesterday','Was'],'Were they playing at four yesterday',4,'?'),'Ask about the children’s activity at 4 p.m. yesterday. Their activity is not yet known.'),'问句把were放在they前，不用did再叠加were。','疑问句中be放在哪里？',model(['Was May reading at five yesterday?','Were the boys waiting then?'])),
g('short-answer','短回答按事实和主语','按事实选择两句短回答。',choice(['Yes, she was. No, they weren’t.','No, she wasn’t. Yes, they were.','Yes, she did. No, they didn’t.'],'Yes, she was. No, they weren’t.',{context:'At six yesterday, May was cooking. The children were reading, not sleeping.\nWas May cooking? Were the children sleeping?'}),'过去进行时问句用was／were短答，肯否由事实决定。','先核对动作，再核对人称。',model(['Was Ben waiting? Ben was waiting. → Yes, he was.','Were you running? You were walking. → No, I wasn’t.'])),
g('wh','What were you doing的角色回应','你扮演Ben，按记录回答问题。',choice(['I was washing the dishes.','You was washing the dishes.','I washed the dishes tomorrow.'],'I was washing the dishes.',{context:'Ben was in the middle of washing the dishes when May arrived yesterday.\nMay asks Ben: “What were you doing when I arrived?”'}),'答话人用I，过去当时正在做用was washing。','问句的you在答话时变成什么？',model(['A: What were you doing at eight?','B: I was reading a book.'])),
g('point','过去时点的进行状态','强调八点那一刻正在进行。',ctx(fill([blank('At eight yesterday, she',' .',['was reading','is reading','will read'])],['was reading']),'May started reading at 7:50 p.m. yesterday and continued without a break until 8:20 p.m.'),'八点落在明确持续的阅读期间，用过去进行时。','看八点位于开始之前、期间还是结束之后。',model(['Ben worked from 6:00 to 6:30 yesterday without a break.','At 6:15 he was working.'])),
g('event','背景动作与发生的事件','按叙述重点补两种过去形式。',ctx(fill([blank('She','a letter when the phone',['was writing','wrote']),blank('',' .',['rang','was ringing'])],['was writing','rang']),'Yesterday May was in the middle of writing a letter. At that moment the phone rang once. Describe writing as the ongoing background and the ring as the event.'),'背景动作用was writing；报告一次铃响事件用rang。','哪一个动作已经在进行？',model(['I was reading when the doorbell rang.','阅读是背景，铃响是事件。'])),
g('front-clause','时间从句前置保留原意','把when部分放在句首，保持意思。',ctx(bank(['When','I was reading,','the phone rang','the phone rings'],'When I was reading, the phone rang',3),'Original: The phone rang when I was reading.'),'时间从句放前面通常用逗号隔开；两个动作的关系不变。','前置的是整个when从句。',model(['Ben arrived while May was cooking.','While May was cooking, Ben arrived.'])),
g('parallel','两个同时进行的动作','强调当时两个动作都正在进行。',ctx(fill([blank('May','while Ben',['was cooking','cooked']),blank('','the dishes.',['was washing','washed'])],['was cooking','was washing']),'Yesterday at 6:10 p.m., May was midway through cooking and Ben was midway through washing dishes. Both activities were in progress at that moment.'),'两段同时进行的活动都可用过去进行时，不一定要安排一个突然事件。','这次是两段重叠的活动。',model(['I was reading while my sister was drawing.','两个人的动作同时进行。'])),
g('when-while','when也能接进行中的背景','哪项保留合法的背景表达？',choice(['When I was reading和While I was reading都能引出这段背景','When后绝不能用was reading','While后必须只用一般过去时'],'When I was reading和While I was reading都能引出这段背景',{context:'The phone rang during my reading yesterday. Consider the beginning of the sentence before “the phone rang”.'}),'when和while都可在这一语境引出进行中的背景；不按连接词机械判时态。','先看含义，再看连接词。',model(['When I was walking home, I saw May.','While I was walking home, I saw May.'])),
g('just-as','just as的同时性','Just as在这个句子中强调什么？',choice(['正在那个时候，两件事恰好相遇','过了好几天才发生下一件事','每个星期都必定如此'],'正在那个时候，两件事恰好相遇',{context:'Just as I was opening the front door, the telephone rang.'}),'just as强调恰在进行该动作的那个时候，不表示相隔很久。','just强调的是时间上的什么关系？',model(['Just as Ben was leaving, May arrived.','恰在离开时到来。'])),
g('no-forced-stop','事件发生不自动证明背景停止','只凭这句话能确定她停止读书了吗？',choice(['不能，还需要后续行动信息','能，when必定表示停止','能，过去进行时都表示没有做成'],'不能，还需要后续行动信息',{context:'May was reading when the phone rang.'}),'句子说明铃响时正在读；是否停止、是否接听要看后文。','原句有没有写stopped或answered？',model(['I was cooking when the bell rang.','这句话本身没有说我是否停下做饭。'])),
g('focus','同一时间词不自动决定时态','两句分别强调当时进行和完成事件。',ctx(fill([blank('At eight, May',' .',['was reading','read']),blank('At eight, Ben','the letter.',['finished','was finishing'])],['was reading','finished']),'Yesterday at eight, May was midway through reading. Describe that ongoing action.\nBen completed the letter at exactly eight. Report the completion as a finished event.'),'同样at eight，叙述重点和实际状态不同；不能把时间词当开关。','分别按正在做与完成了来表达。',model(['At six, I was cooking.','At six, the bus arrived.'])),
g('apposition','姓名补充说明同一个人','our little boy, Tommy中Tommy说明谁？',choice(['就是our little boy的名字，不是另一个孩子','另一个同时出现的小男孩','父亲的同事'],'就是our little boy的名字，不是另一个孩子',{context:'While we were having breakfast, our little boy, Tommy, found two small coins.'}),'两个名词表达指同一个人；补充名字不增加人数。','它是在介绍新人物，还是说明前一个人物？',model(['My friend, May, is reading.','May补充说明my friend是谁。'])),
g('both-all','both与all的数量范围','按两组明确范围强调全部。',ctx(fill([blank('The two sisters','arrived.',['both','neither']),blank('The four books are','here.',['all','both'])],['both','all']),'Both sisters arrived. All four books are here. The first group contains two people; the second contains four books.'),'both强调两者都；四本书的全体用all。本题不把all用于两项的其他合法表达判错。','两组的数量是否相同？',model(['The two keys are both here.','The five bags are all here.'])),
g('case','主语与宾语的代词形式','按说话人与物品补全。',ctx(fill([blank('','both looked for the books.',['We','Us']),blank('We put','both on the table.',['them','they'])],['We','them']),'The speaker and a friend searched together for two books. Then the two books were placed on the table.'),'做动作的两人用we；被放置的两本书用them，both不改变代词的格。','谁做动作，什么受到动作？',model(['They both helped us.','I saw them both.'])),
g('all-object','them all与all of them的对应','找齐所指的四把钥匙，两种说法怎样？',choice(['I found them all和I found all of them都可用','只能说I found all them','them all只能表示没有找到'],'I found them all和I found all of them都可用',{context:'There were four keys. I found every one of these four keys.'}),'宾语可用them all或all of them；of后仍用宾格them。','比较完整结构，不只看all的位置。',model(['I took them all. / I took all of them.','两句都保留原来的一组物品。'])),
g('both-position','both不必总紧挨代词','哪句按所给框架描述两人的同时活动？',ctx(fill([blank('They were','reading at nine.',['both','one'])],['both']),'May and Ben were both in the middle of reading at nine yesterday.'),'进行时常用They were both reading；不能把教材“常紧接”误写成“必须紧接代词”。','这里说两个人都在做。',model(['We were both waiting.','both可放在were后。'])),
g('partial','not all与none分开','找到两把、另两把没找到，哪句准确？',choice(['I couldn’t find them all.','I couldn’t find any of them.','I found them all.'],'I couldn’t find them all.',{context:'There were four keys. I found two. The other two were still missing.'}),'not all表示不是全部；明确找到两把时不能改成一把也没找到。','材料是零，还是只找到一部分？',model(['Three of the four books were found.','We did not find them all.'])),
g('independent-be','独立选择过去进行时肯否','按资料补好两句。',ctx(fill([blank('They','reading at six.',['were','was']),blank('May','sleeping at six.',['wasn’t','weren’t'])],['were','wasn’t']),'Yesterday at six, the boys were in the middle of reading. May was awake and cooking, not sleeping.'),'按主语和事实分别选择，不能从上一句照抄。'),
g('independent-question','独立组织询问当时动作','按词块问对方你打电话时正在做什么。',ctx(bank(['What','were you doing','when I called','was you doing'],'What were you doing when I called',3,'?'),'The speaker called the listener yesterday. Ask about the listener’s ongoing activity at that time.'),'What＋were＋you＋doing，时间从句保留过去事件called。'),
g('independent-event','独立选择背景与事件','按明确重点写出昨天那一刻。',ctx(fill([blank('Ben','when May',['was drawing','drew']),blank('',' .',['arrived','was arriving'])],['was drawing','arrived']),'Ben was midway through drawing. May arrived at that moment. Present drawing as background and the arrival as the event.'),'绘画是进行背景；到达作为发生的事件。'),
g('independent-case','独立处理两人的主语与物品宾语','按记录补好两句。',ctx(fill([blank('','both carried the boxes.',['They','Them']),blank('I saw','both.',['them','they'])],['They','them']),'May and Ben carried the boxes together. Later the speaker saw both May and Ben.'),'同一群体在主语和宾语位置需要不同代词形式。')
];
unit.questions.apply=[
q('a-reading','根据时段图说明过去动作','按图，电话18:10响起时May正在做什么？',choice(['She was reading.','She had already stopped reading before 18:00.','She will read tomorrow.'],'She was reading.',{context:'Yesterday. The blue bar shows May’s continuous reading. The red mark shows when the phone rang.',image:image('timeline-reading'),imageAlt:'昨天的时间图：May从18:00连续读到18:20；电话在18:10响起。'}),'18:10在明确连续阅读期间；只说明当时的状态。'),
q('a-parallel','根据重叠时段选择完整记录','按图，18:10两人各在做什么？',choice(['May was cooking while Ben was washing the dishes.','May had finished cooking before Ben started.','Ben was sleeping while May was reading.'],'May was cooking while Ben was washing the dishes.',{context:'Yesterday. Each bar shows a continuous activity. Read both rows at 18:10.',image:image('timeline-parallel'),imageAlt:'昨天May从18:00连续做饭到18:20；Ben从18:05连续洗碗到18:15；共同观察时点为18:10。'}),'18:10位于两段活动的重叠部分，不改成先后完成。'),
q('a-reply','选择对话下一句','你扮演Ben，按记录回应May。',choice(['I was drawing a picture.','You were draw a picture.','I’ll draw one next week.'],'I was drawing a picture.',{context:'Ben was in the middle of drawing a picture when May arrived yesterday.\nMay: “What were you doing when I arrived?”'}),'答话用I，描述过去当时的动作。'),
q('a-correct','按事实纠正当时活动','按记录补好否定和肯定说明。',ctx(fill([blank('Tim','playing at seven.',['wasn’t','weren’t']),blank('He','reading.',['was','were'])],['wasn’t','was']),'Yesterday at seven, Tim was reading a book. He was not playing.'),'先否定不符记录的动作，再说明真正的进行状态。'),
q('a-caption','用just as记录恰好同时','按给定词块记录开门时铃响。',ctx(bank(['Just as','I was opening the door,','the bell rang','the bell rings'],'Just as I was opening the door, the bell rang',3),'Yesterday I was in the process of opening the door. At exactly that moment, the bell rang once.'),'just as引出恰在进行的背景，rang保留过去事件。'),
q('a-books','在安全物品情境中使用them both','把两本书放在桌上，用them both记录。',ctx(bank(['I','put','them','both','on the table','they'],'I put them both on the table',5),'You are the speaker. You placed the two books on the table. Record the two books using them both.'),'them是书的宾格代词，both强调两本都；不设计把硬币送入口中的操作。'),
q('a-keys','核对部分找到的结果','按记录选出准确总结。',choice(['I couldn’t find them all.','I couldn’t find any of them.','I found all three.'],'I couldn’t find them all.',{context:'Three keys were missing. I found two keys. One key was still missing.'}),'找到两把，未全找到，不等于一把没找到。'),
q('a-next','不从时间从句补后续行动','要知道她后来是否停下读书，还需要什么？',choice(['铃响后的行动记录','只要知道when这个词','只要知道她的名字'],'铃响后的行动记录',{context:'Only this sentence is available: “May was reading when the phone rang.”'}),'背景与事件的同时关系，不足以证明后续停止或继续。')
];
unit.questions.exam=[
q('e-narrator','独立识别叙述视角','这里的I是谁？',choice(['Tommy的母亲','Tommy','母亲的丈夫'],'Tommy的母亲',{context:'“my husband phoned me from the office”\n“our little boy, Tommy”'}),'按叙述中的亲属关系识别I，不把引语说话人当整篇叙述者。'),
q('e-change','独立理解双关','末句change联系哪两种意思？',choice(['零钱和情况的变化','衣服和车票','早饭和午饭'],'零钱和情况的变化',{context:'“Tommy’s been to the toilet three times this morning, but I haven’t had any change yet!”'}),'保留教材的两层语义，不设一层为错项。'),
q('e-vocab','独立识别词义','配好本课词语。',match([['dining room','饭厅'],['later','后来'],['ring','（钟、铃等）鸣响']]),'词义按本课语境，不从ring推成戒指。'),
q('e-be','独立选择was与were','用过去进行时描述两组当时的活动。',ctx(fill([blank('I','working at five.',['was','were']),blank('They','reading at five.',['were','was'])],['was','were']),'Yesterday at five, the speaker was midway through working, and the two friends were midway through reading.'),'I用was，they用were。'),
q('e-ing','独立选择-ing形式','补好过去进行时的词形。',ctx(fill([blank('She was','a letter.',['writing','writeing']),blank('He was','in the room.',['sitting','siting'])],['writing','sitting']),'At that past moment, she was writing and he was seated in the room.'),'write去e；sit双写t。'),
q('e-negative','独立按事实作否定','按两条事实补好否定形式。',ctx(fill([blank('He','sleeping.',['wasn’t','weren’t']),blank('We','running.',['weren’t','wasn’t'])],['wasn’t','weren’t']),'At eight yesterday, Ben was awake and reading, not sleeping. The speaker and a friend were walking, not running.'),'否定与人称都要按本句核对。'),
q('e-question','独立组织一般问句','询问她昨天六点是否正在做饭。',ctx(bank(['Was','she','cooking','at six yesterday','Were'],'Was she cooking at six yesterday',4,'?'),'Ask about May’s ongoing activity at 6 p.m. yesterday; the answer is not given.'),'was放在she前，后接cooking。'),
q('e-short','独立核对短回答','按实际记录回答两个问题。',choice(['Yes, he was. No, they weren’t.','No, he wasn’t. Yes, they were.','Yes, he did. No, they didn’t.'],'Yes, he was. No, they weren’t.',{context:'Yesterday at six, Ben was reading. The girls were drawing, not sleeping.\nWas Ben reading? Were the girls sleeping?'}),'肯否由事实决定，形式与was／were一致。'),
q('e-wh','独立回答What were you doing','你扮演答话人，按记录回答。',choice(['I was dusting the bedroom.','You was dusting the bedroom.','I will dust it tomorrow.'],'I was dusting the bedroom.',{context:'Yesterday when May arrived, you were in the middle of dusting the bedroom.\nMay asks: “What were you doing when I arrived?”'}),'回答you的问话时用I，并保持过去进行。'),
q('e-point','独立判断过去时点内的动作','强调19:10那一刻正在进行。',ctx(fill([blank('At 19:10 yesterday, Ben',' .',['was writing','is writing','will write'])],['was writing']),'Ben wrote continuously from 19:00 until 19:20 yesterday. He did not stop during those twenty minutes.'),'19:10处于连续活动中，不只凭yesterday选形式。'),
q('e-event','独立区分背景与一次事件','按指定重点补好两处。',ctx(fill([blank('May','when the phone',['was cooking','cooked']),blank('','once.',['rang','was ringing'])],['was cooking','rang']),'Yesterday May was midway through cooking. The phone rang once at that moment. Describe cooking as ongoing background and the ring as the event.'),'背景进行，事件发生；两处分别判断。'),
q('e-parallel','独立描述同时进行','强调两个动作当时都在进行。',ctx(fill([blank('I','while my sister',['was reading','read']),blank('',' .',['was drawing','drew'])],['was reading','was drawing']),'At six yesterday, the speaker was midway through reading and the sister was midway through drawing.'),'两个进行中的动作可以同时用过去进行时。'),
q('e-front','独立前置时间从句','保持原意，把when部分放前面。',ctx(bank(['When','I was cooking,','Ben arrived','Ben arrives'],'When I was cooking, Ben arrived',3),'Original: Ben arrived when I was cooking.'),'不改变动作先后关系或时态。'),
q('e-when','独立识别when与while的合法背景','同一进行背景可以怎样表达？',choice(['When I was walking与While I was walking都可引出背景','只有While I was walking合法','When后永远不能用进行时'],'When I was walking与While I was walking都可引出背景',{context:'I saw May during my walk yesterday. Consider a sentence ending “…, I saw May.”'}),'在这一时间关系中，两种连接词都可引出背景。'),
q('e-just-as','独立理解just as','句子说明怎样的时间关系？',choice(['到达恰在Ben正离开的时候','两件事相隔三天','两件事发生在不同年份'],'到达恰在Ben正离开的时候',{context:'Just as Ben was leaving the house, May arrived.'}),'just as强调恰在那个时候。'),
q('e-focus','独立按表达重点选过去形式','报告完成事件，选择合适形式。',ctx(fill([blank('At seven yesterday, she','the task.',['finished','was finishing'])],['finished']),'The task was completed at exactly seven yesterday. Report the completion as a finished event, not the process leading up to it.'),'这里明确要求报告完成事件，不把at seven自动当过去进行时标志。'),
q('e-apposition','独立识别同一个人的补充名称','my friend, Ben指几个人？',choice(['一个人，Ben就是my friend','两个人，一个朋友另加Ben','至少三个人'],'一个人，Ben就是my friend',{context:'My friend, Ben, was waiting outside.'}),'补充名字不增加人物数量。'),
q('e-both-all','独立核对两者与全体','按两个范围补好表达。',ctx(fill([blank('The two keys are','here.',['both','neither']),blank('The five books are','here.',['all','both'])],['both','all']),'Both keys are here. Every one of the five books is here.'),'both强调两个；五个的全体用all。'),
q('e-case','独立核对主语与宾语','根据谁做事、谁被看见选代词。',ctx(fill([blank('','both waited outside.',['We','Us']),blank('May saw','both.',['us','we'])],['We','us']),'The speaker and a friend waited outside. May saw both the speaker and the friend.'),'主语we，宾语us；both不改变格。'),
q('e-all-object','独立保留all的合法宾语表达','表示把所指四本书全拿走，哪项正确？',choice(['I took them all和I took all of them都可以','只有I took all them可以','them all表示两本书都没拿'],'I took them all和I took all of them都可以',{context:'I took every one of the four books being discussed.'}),'两种合法结构含义对应，不把另一种合法写法判错。'),
q('e-both-position','独立选择进行时中both的位置','补成两个人都在等的表达。',ctx(fill([blank('They were','waiting.',['both','one'])],['both']),'The two visitors were waiting at that moment yesterday.'),'were both waiting是正常结构，both不必紧挨they。'),
q('e-partial','独立区分没全找到与没找到任何','只知道没全找到，能确定找到零个吗？',choice(['不能，原话没有给出找回的具体数量','能，not all必定是零个','能，all只表示两者'],'不能，原话没有给出找回的具体数量',{context:'We could not find them all.'}),'没有全部不等于一个都没有。'),
q('e-earlier','独立核对原文先后','原文哪项已经发生在父母未能拿回硬币之前？',choice(['Tommy已经吞下了硬币','父亲已经找齐全部硬币','母亲已经收到办公室来信'],'Tommy已经吞下了硬币',{context:'We both tried to get the coins, but it was too late. Tommy had already swallowed them!'}),'理解原文已经发生的先后，不增设处理步骤。'),
q('e-ending','独立限制结局推断','根据结尾，哪项有原文依据？',choice(['母亲说去过三次厕所，未交代取出硬币或康复结果','孩子已经康复且硬币找回','父母已经按某种方法成功处理'],'母亲说去过三次厕所，未交代取出硬币或康复结果',{context:'“I don’t know… Tommy’s been to the toilet three times this morning, but I haven’t had any change yet!”'}),'次数和玩笑不能代替未写出的结果。')
];
unit.learning.REFERENCE=[
'本课以导学Grammar纸页196为主线。过去进行时把视点放在过去某一时刻或期间正在进行的动作：was／were＋-ing。I／he／she／it用was，you／we／they用were；时间词与实际状态、叙述重点一起判断。',
'否定在was／were后加not；一般问句将was／were放在主语前。What were you doing…?询问当时的活动；答话人用I was…，短回答用Yes, I was／No, I wasn’t等，不机械沿用问句的you或加did。',
'-ing写法按动词核对：have→having、write→writing、sit→sitting、lie（躺）→lying。ring在本课鸣响义的变化为ring—rang—rung；不把ringed用于本课的一次电话铃响。',
'一个动作正在进行时发生另一个事件，可用过去进行时说明背景、一般过去时报告事件；两个同时进行的背景也可都用过去进行时。时间从句前置通常加逗号，不改变原来的关系。',
'when与while不各自绑定唯一时态。When I was reading…与While I was reading…都可引出进行中的背景；just as强调恰在那个时候。不同视角有时能用不同过去形式，本课在题面明确“强调正在进行”或“报告完成事件”，不把另一种语法上可能的表达普遍判错。',
'过去进行时和when本身不保证动作被迫停下；原句没有stopped或后文时，不补停止、接听或完成结果。过去某时在做也不等于整个期间从未中断，只有资料明确连续才按完整时段判断。',
'118课A的两句过去事件本身并不证明重叠；按教材示范练习时需另设“第二个动作正在进行，第一件事在此时发生”的条件。B按括号给定动作回应，C按给定同时进行条件回应，you→I、he及物主指代按说话人核对。',
'our little boy, Tommy中Tommy补充说明同一个人；不是再出现第二个孩子。教材把them all／them both／we both一并放在同位语部分，本课保留它们的强调目标，但不把“常紧接”变成所有句式都必须紧挨代词。',
'both强调两者都；all指所讨论范围的全体。We both…中的we作主语，I saw them both中的them作宾语；both／all不改变人称代词的格。I found them all与I found all of them都可用，We were both waiting也合法。',
'could not find them all表示没有全找到，不等于找回零枚；原文没有给出落币总数或已找回的数量。Tommy找到two small coins说明枚数，不是两英镑。封面散落硬币只作情节示意，不用来计算原文总额。',
'整篇由母亲讲述，末段引用父亲问话；this morning和later that morning是故事自己的时间。书面译文把having breakfast写成“吃午饭”的一处错位按英文改为“吃早饭”。had already swallowed只帮助理解此前已发生，不在本课展开下一单元的完整过去完成时训练。',
'结尾change保留“零钱／情况变化”双关，三次去厕所不证明硬币取出或孩子康复。本文是文学课文叙述，不作为现实处理办法；课堂只阅读这段内容，不模仿吞硬币或从口中取物。课文舞台不自动显示这些理解结论。'
];
unit.learning.MODEL_TITLE='课本小参考 · 118课m–r';
unit.learning.VERB_FORMS=[['原形','ring','/rɪŋ/'],['过去式','rang','/ræŋ/'],['过去分词','rung','/rʌŋ/']];
unit.learning.TIME_MODELS=[
['用途','形式','例子'],
['过去那时进行','was / were + -ing','I was reading at six.'],
['否定当时动作','wasn’t / weren’t + -ing','They weren’t sleeping.'],
['询问当时动作','Was / Were + 主语 + -ing?','Were you reading?'],
['背景与事件','过去进行 + 过去事件','I was reading when Ben arrived.'],
['两个进行背景','过去进行 + while + 过去进行','I was reading while May was drawing.'],
['两者强调','代词格与句中位置一起核对','We were both waiting.']
];
unit.learning.MODELS=[
['m · Someone knocked at the door when I was having breakfast.','有人敲门时，我正在吃早饭。','knock'],
['n · When I was leaving the house, the postman arrived.','我正离开房子时，邮递员到了。','postman'],
['o · Just as I was opening the front door, the telephone rang.','正当我开前门时，电话铃响了。','ring'],
['p · She slipped and hurt herself while she was getting off the bus.','她下公共汽车时滑倒摔伤了。','slip'],
['q · He cut himself while he was shaving.','他刮脸时割伤了自己。','shave'],
['r · My wife was cooking the dinner while I was working in the garden.','我妻子做晚饭时，我正在花园里干活。','parallel']
].map(([en,cn,art])=>({en,cn,image:image(art)}));
unit.learning.WRITING=[
{title:'A · 用when合并句子',answerLines:2,instruction:'保留6题及原例。练习按例增加“第二个动作正在进行时，第一件事发生”的条件；原来的两个过去句本身不证明重叠，因此不称为无条件同义改写。每题写一个完整长句，提供两行。',examples:['He arrived. I had a bath. → He arrived when I was having a bath.'],items:['He knocked at the door. I answered the phone.','He came downstairs. I had breakfast.','The phone rang. I washed the dishes.','The boss arrived. She typed a letter.','The train left. I bought the tickets.','It rained heavily. I drove to London.']},
{title:'B · 回答当时正在做什么',answerLines:2,instruction:'保留8题。括号给定答话人的当时动作；以When he arrived, I was…回应，保留动作对象。每题一个长句，两行留白。',examples:['What were you doing when he arrived? (have a bath) → When he arrived, I was having a bath.'],items:['What were you doing when he arrived? (cook a meal)','What were you doing when he arrived? (wash the dishes)','What were you doing when he arrived? (work in the garden)','What were you doing when he arrived? (type letters)','What were you doing when he arrived? (shave)','What were you doing when he arrived? (boil the milk)','What were you doing when he arrived? (phone my sister)','What were you doing when he arrived? (dust the bedroom)']},
{title:'C · 两个同时进行的动作',answerLines:2,instruction:'保留8题。按给定情境，两项活动同时进行；回答While I was cooking the dinner, he was…，you改成I，his仍指原来的he。每题一个长句，两行留白。',examples:['What was he doing while you were cooking the dinner? (work in the garden) → While I was cooking the dinner, he was working in the garden.'],items:['What was he doing while you were cooking the dinner? (have a wash)','What was he doing while you were cooking the dinner? (watch television)','What was he doing while you were cooking the dinner? (clean his shoes)','What was he doing while you were cooking the dinner? (listen to the radio)','What was he doing while you were cooking the dinner? (change his suit)','What was he doing while you were cooking the dinner? (sit in the dining room)','What was he doing while you were cooking the dinner? (read the paper)','What was he doing while you were cooking the dinner? (drive home from work)']}
];
core.unit117118=unit;if(typeof document!=='undefined'&&document.documentElement.dataset.unit===unit.id)core.learningContext=unit;
})(globalThis);

// 由进行时组成过渡到时间点、插入事件和并行动作，同时区分 both、all 与部分否定。
(function (core) {
  core.courseCatalog.limitRequiredQuestions(core.unit117118, {
    grammar: [
      'u117118-v1-g-be',
      'u117118-v1-g-ing',
      'u117118-v1-g-negative',
      'u117118-v1-g-question',
      'u117118-v1-g-point',
      'u117118-v1-g-event',
      'u117118-v1-g-parallel',
      'u117118-v1-g-no-forced-stop',
      'u117118-v1-g-both-all',
      'u117118-v1-g-independent-be'
    ],
    exam: [
      'u117118-v1-e-change',
      'u117118-v1-e-question',
      'u117118-v1-e-wh',
      'u117118-v1-e-event',
      'u117118-v1-e-when',
      'u117118-v1-e-just-as',
      'u117118-v1-e-both-all',
      'u117118-v1-e-all-object',
      'u117118-v1-e-partial',
      'u117118-v1-e-ending'
    ]
  });
})(globalThis.CanranCore);

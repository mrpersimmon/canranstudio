(function(root){
'use strict';
const core=root.CanranCore,image=name=>'/assets/unit125-126/'+name+'.svg';
const textSource='《新概念英语智慧版1》纸页254–257／PDF287–290',grammarSource='《同步导学》Grammar纸页208／PDF222；《语法练习册》纸页366–371／PDF380–385';
const rows=[
['water','浇水（动词）','/ˈwɔːtə/','water'],['terribly','非常；很','/ˈterəbli/','terribly'],['dry','干的；干燥的','/draɪ/','dry'],['nuisance','令人烦恼的事或人','/ˈnjuːsəns/','nuisance'],['mean','意味着；意思是','/miːn/','mean'],['surprise','惊奇；意外的事','/səˈpraɪz/','surprise'],
['immediately','立即地','/ɪˈmiːdiətli/','immediately'],['garden','花园','/ˈɡɑːdn/','garden'],['rain','下雨；雨','/reɪn/','rain'],['tea','茶','/tiː/','tea'],['window','窗户','/ˈwɪndəʊ/','window'],['pleasant','令人愉快的','/ˈpleznt/','pleasant'],
['instead','代替；反而','/ɪnˈsted/','instead'],['by myself','我独自；我自己','/baɪ maɪˈself/','alone'],['have to','必须；不得不','/ˈhæf tə/','have-to'],['need to','需要做','/ˈniːd tə/','need-to'],['summer','夏天','/ˈsʌmə/','summer'],['every day','每天','/ˈevri deɪ/','every-day'],
['get up','起床','/ɡet ʌp/','get-up'],['early','早；早的','/ˈɜːli/','early'],['wait','等候','/weɪt/','wait'],['taxi','出租车','/ˈtæksi/','taxi'],['bus','公共汽车','/bʌs/','bus'],['station','车站','/ˈsteɪʃn/','station']
];
const WORDS=rows.map(([en,cn,ph,art])=>({en,cn,ph,image:image(art)}));
const unit={id:'unit125-126',version:1,contentRevision:'rain-tea-v1',mode:'classroom',title:'雨中的双人茶时光',path:'/unit125-126/',start:'learn/words',progress:{learningKey:'canran:unit125-126:learning:v1'},objects:WORDS,learning:{WORDS,FEEDBACK:core.courseCatalog.requireCourseDefinition('lesson49').learning.FEEDBACK},stages:[
{id:'l1',title:'认识花园与茶时光',activities:[['words','花园小图鉴','cards'],['listen','单词寻宝','cards']],required:['listen']},
{id:'l2',title:'看懂雨中的变化',activities:[['text','花园茶时光小剧场','book'],['roles','故事小侦探','people']],required:['text','roles']},
{id:'l3',title:'分清必须与不必',activities:[['grammar','语法小工坊','speech']],required:['grammar']},
{id:'l4',title:'按情况安排事情',activities:[['apply','安排小记录员','give']],required:['apply']},
{id:'l5',title:'完成安排挑战',activities:[['exam','综合挑战','star'],['certificate','我的单元纪念卡','star']],required:['exam']}
],questions:{},storyIcon:'tea',storyQuestion:'Does Susan have tea by herself?（Susan是一个人喝茶吗？）',completionTitles:{listen:'花园词语认清啦！',roles:'雨中的变化读懂啦！',grammar:'必须与不必分清啦！',apply:'事情安排清楚啦！',exam:'安排挑战完成！'},reward:{edition:'rain-tea-v1',title:'安排小能手',lesson:'Lesson 125–126',scene:'/assets/unit125-126/keepsake-story-v1.webp',alt:'Peter与Susan在窗边一起喝茶，窗外正下着雨',color:'#7a9674',zones:[['listen','单词寻宝'],['roles','故事小侦探'],['grammar','语法小工坊'],['apply','安排小记录员'],['exam','综合挑战']].map(([id,title])=>({id,title}))}};
unit.learning.SPEAKERS={susan:'Susan',peter:'Peter'};
unit.learning.DIALOGUE=[
['susan','Can’t you come in and have tea now, Peter?','Peter，你现在不能进来喝茶吗？'],
['peter','Not yet. I must water the garden first.','还不行。我得先给花园浇水。'],
['susan','Do you have to water it now?','你一定得现在浇吗？'],
['peter','I’m afraid I must. Look at it! It’s terribly dry.','恐怕我得现在浇。你看看！干得厉害。'],
['susan','What a nuisance!','真烦人！'],
['peter','Last summer it was very dry, too. Don’t you remember? I had to water it every day.','去年夏天也很干。你不记得了吗？我不得不每天浇水。'],
['susan','Well, I’ll have tea by myself.','好吧，我一个人喝茶了。'],
['susan','That was quick! Have you finished already?','好快呀！你已经浇完了吗？'],
['peter','Yes. Look out of the window.','是的。看看窗外。'],
['susan','It’s raining! That means you don’t need to water the garden.','下雨了！这就是说，你不必给花园浇水了。'],
['peter','That was a pleasant surprise. It means I can have tea, instead.','这是意想不到的好事。这意味着我反倒可以喝茶了。']
].map(([who,text,cn],i)=>({id:'u125126-line'+(i+1),who,text,cn,source:textSource}));
const choice=(options,answer,extra={})=>({options,answer,...extra}),blank=(before,after,options)=>({before,after,options}),fill=(blanks,answers)=>({type:'cloze',blanks,answer:JSON.stringify(answers)}),bank=(tokens,answer,slots,suffix='.')=>({type:'wordbank',tokens,slots,answer,suffix}),match=pairs=>({type:'match',pairs:pairs.map(([en,cn],i)=>({id:String(i+1),en,cn})),answer:JSON.stringify(pairs.map((_,i)=>String(i+1)))}),model=(...lines)=>({lines}),ctx=(input,context)=>({...input,context});
const q=(id,target,prompt,input,explanation,hint='')=>{const{context:material,...view}=input;return{id:'u125126-v1-'+id,target,prompt,source:textSource,...view,...(material?{display:{title:prompt,material}}:{}),explanation,hint};};
const g=(id,target,prompt,input,rule,hint='',demo)=>({...q('g-'+id,target,prompt,input,rule,hint),source:grammarSource,workshop:{rule,...(demo?{model:demo}:{})}});
unit.questions.listen=[
q('v-water','识别浇水动作','哪个词表示给花园浇水？',choice(['water','wait','rain'],'water',{optionImages:{water:image('water'),wait:image('wait'),rain:image('rain')}}),'water在这里是浇水的动作，不是名词“一杯水”。'),
q('v-state','程度与状态词义','配好三个词。',match([['terribly','非常；很'],['dry','干的；干燥的'],['nuisance','令人烦恼的事或人']]),'terribly修饰dry的程度；nuisance在故事里是Susan对处境的感叹，不给同学贴标签。'),
q('v-meaning','意义与时间词义','配好三个词。',match([['mean','意味着；意思是'],['surprise','惊奇；意外的事'],['immediately','立即地']]),'根据本课用法理解mean、surprise和immediately。'),
q('v-meant','mean的过去式','按过去发生的说明选词。',fill([blank('Yesterday, the rain','we could stay inside.',['meant','meaned','mean'])],['meant']),'mean—meant—meant，过去式与过去分词都是meant。'),
q('v-pleasant','pleasant surprise的语境意义','a pleasant surprise指什么？',choice(['令人愉快的意外','必须完成的工作','确定的天气预报'],'令人愉快的意外'),'pleasant表达愉快，surprise本身不保证一定是好事。'),
q('v-alone','by myself的独自含义','I’ll have tea by myself. 表示哪种打算？',choice(['我打算独自喝茶','我必须和所有人一起喝茶','我已经喝完所有的茶'],'我打算独自喝茶'),'这里by myself是独自；will表达当时的打算，不证明已经做完。'),
q('v-instead','instead的替代关系','I can have tea, instead. 这里instead表达什么？',choice(['改为喝茶，不再继续原先的浇水安排','必须一边浇水一边喝茶','必须明天才能喝茶'],'改为喝茶，不再继续原先的浇水安排'),'instead标出改做另一件事，不自动等于同时做或稍后做。'),
q('v-locate','immediately词义定位','点出表示“立即地”的词。',{type:'locate',fragments:['I have to ',{value:'leave'},' ',{value:'immediately'},'.'],options:['leave','immediately'],answer:'immediately'},'immediately说明马上离开。')
];
unit.questions.roles=[
q('r-invite','按场景理解否定问句','开场这句话在做什么？',choice(['邀请Peter进来喝茶','禁止Peter进屋','宣布Peter已经喝完茶'],'邀请Peter进来喝茶',{context:'Susan calls Peter in for tea: “Can’t you come in and have tea now, Peter?”'}),'这是本场景里的邀请，不能只凭否定形式认定是在生气或禁止。'),
q('r-yet','Not yet的时间范围','Peter的Not yet是什么意思？',choice(['现在还不行，他想先浇花园','他永远不喝茶','他已经喝完了茶'],'现在还不行，他想先浇花园',{context:'Peter: Not yet. I must water the garden first.'}),'not yet不是never，也不是完成声明。'),
q('r-dry','保留人物给出的理由','Peter为什么认为现在需要浇水？',choice(['他说花园干得厉害','他说Susan不允许喝茶','他说已经开始下雨'],'他说花园干得厉害',{context:'Susan: Do you have to water it now?\nPeter: I’m afraid I must. Look at it! It’s terribly dry.'}),'按Peter明确给出的干燥状况理解需要，不补人物动机。'),
q('r-past','去年夏天的频率与现在分开','他怎样描述去年夏天？',choice(['当时也很干，他不得不每天浇水','从去年到今天每分钟都在浇水','明年每天都必定下雨'],'当时也很干，他不得不每天浇水',{context:'Last summer it was very dry, too. Don’t you remember? I had to water it every day.'}),'last summer是故事中的过去，every day是当时频率，不表示持续到现在。'),
q('r-plan','打算与最终情况分开','I’ll have tea by myself能证明结尾仍独自喝茶吗？',choice(['不能，这是Susan当时的打算，后来情况变了','能，打算永远不会改变','能，Peter后来没有再说话'],'不能，这是Susan当时的打算，后来情况变了',{context:'Earlier, Susan: Well, I’ll have tea by myself.\nLater, Peter: It means I can have tea, instead.'}),'结合前后文，不能把早先打算当作不变的结局。'),
q('r-finished','停止浇水与独自浇完整座花园分开','能据此认定Peter亲手浇完了整座花园吗？',choice(['不能，后文说明下雨使继续浇水不再必要','能，Yes保证每一处都由Peter浇完','能，窗外一定没有雨'],'不能，后文说明下雨使继续浇水不再必要',{context:'Susan: Have you finished already?\nPeter: Yes. Look out of the window.\nSusan: It’s raining! That means you don’t need to water the garden.'}),'Yes保留原文，但结束浇水不证明所有地面都由他独自浇过。'),
q('r-rain','不必与禁止分开','下雨后，Susan表达哪种变化？',choice(['现在不需要继续给花园浇水','任何人都被禁止碰浇水壶','以后永远不用浇水'],'现在不需要继续给花园浇水',{context:'It’s raining! That means you don’t need to water the garden.'}),'don’t need to是不必，不是mustn’t，也不是永久承诺。'),
q('r-means','指示语连接前后事实','That means中的That指向什么情况？',choice(['正在下雨','Susan的名字','去年所有日期'],'正在下雨',{context:'Susan: It’s raining! That means you don’t need to water the garden.'}),'That承接刚说出的下雨情况。'),
q('r-two','回应教材开场问题','结合结尾，Susan仍只能独自喝茶吗？',choice(['不是，Peter现在可以和她一起喝茶','是，Peter说自己永远不能进屋','原文说Susan必须外出'],'不是，Peter现在可以和她一起喝茶',{context:'Susan: It’s raining! That means you don’t need to water the garden.\nPeter: That was a pleasant surprise. It means I can have tea, instead.'}),'雨改变了原先安排，Peter可以一起喝茶；不补喝了几杯或喝完的时刻。'),
q('r-view','保留pleasant的评价归属','pleasant surprise是谁在评价？',choice(['Peter觉得这次变化令人愉快','所有人都认为所有雨都是好事','Susan发布了未来天气保证'],'Peter觉得这次变化令人愉快',{context:'Peter: That was a pleasant surprise. It means I can have tea, instead.'}),'保留Peter在这个情境里的感受，不推广为普遍规律。')
];
unit.questions.grammar=[
g('agreement','have to随主语变化','按现在的安排补好两句话。',ctx(fill([blank('I','leave now.',['have to','has to']),blank('Mary','leave now.',['has to','have to'])],['have to','has to']),'Both the speaker and Mary are required to leave now. Use have to or has to.'),'第三人称单数Mary用has to；I用have to。','主语是I，还是一个人名？',model(['We have to work today.','Ben has to work today.'])),
g('must-form','must后用动词原形','用must说明现在的必要任务。',ctx(fill([blank('She must','the flowers.',['water','waters','to water'])],['water']),'The flowers need water now. Use must to express the necessary task.'),'must不随she加s，后接water原形，不加to。','must后面要哪种动词形式？',model(['He must leave now.','不写must leaves或must to leave。'])),
g('questions','have to用do或does提问','补好两个现在的问句。',ctx(fill([blank('','you have to go now?',['Do','Does']),blank('','Jim have to go now?',['Does','Do'])],['Do','Does']),'Ask whether the listener and Jim are each required to go now. Use questions with have to.'),'you用Do，Jim用Does；Does后仍是have，不是has。','助动词按哪个主语选？',model(['Do they have to wait?','Does May have to wait?'])),
g('past-question','过去问句用did加have','询问昨天的必要性。',ctx(bank(['Did','you','have to','take a taxi','yesterday','had to'],'Did you have to take a taxi yesterday',5,'?'),'Ask whether a taxi was necessary yesterday, using have to.'),'过去问句用Did，后面have保持原形。','过去信息放在哪里了？',model(['Did Ben have to leave early?','不写Did Ben had to…?'])),
g('past','过去需要用had to','说明昨天已结束的必要任务。',ctx(fill([blank('Yesterday, we','wait outside.',['had to','have to','will have to'])],['had to']),'Yesterday the door was locked, so waiting outside was necessary. The event belongs to yesterday.'),'这里陈述过去的必要性，用had to；不把must当普通过去式。','需要发生在什么时候？',model(['Last week, I had to travel by bus.','过去的需要用had to表达。'])),
g('future','用will have to表达将来需要','按给定要求，用will说出明天的安排。',ctx(bank(['I','will','have to','get up','at six tomorrow','must'],'I will have to get up at six tomorrow',5),'Tomorrow’s trip requires a six o’clock start to the day. Build the sentence with will.'),'will后接have to，不把两个情态动词连成will must；must本身也可谈将来，这里指定练will形式。','will后面用原形。',model(['She will have to leave early next week.','这次用will have to表示将来的需要。'])),
g('perfect','have had to保留持续到现在的需要','按到现在仍在等的事实补好形式。',ctx(fill([blank('I','wait for two hours.',['have had to','has had to']),blank('Ben','wait for two hours.',['has had to','have had to'])],['have had to','has had to']),'The speaker and Ben each started waiting two hours ago. Both still have to wait now; no one has arrived for either of them.'),'现在完成形式是have／has had to；前一个have随主语变化，had不再变。','谁用have，谁用has？',model(['They have had to stay here for an hour.','She has had to stay here for an hour.'])),
g('viewpoint','must与have to的共同意义和说话角度','两句是否都能说明必要性？',choice(['能，都表达必须，说话角度可以不同','不能，must只能描述已经完成的事','不能，have to永远只表示将来'],'能，都表达必须，说话角度可以不同',{context:'A speaker says, “I must leave now.” Another says, “I have to leave now.” In both cases, leaving now is necessary.'}),'must常突出说话人的要求，have to常说明外部需要；这不是互相排斥的绝对分类。','先看两句共同说明了什么。',model(['I must finish this today.','I have to finish this today.','两句都可表达必要性，强调角度可能不同。'])),
g('contrast','不必和禁止是不同意思','按两条明确规则补句。',ctx(fill([blank('You','bring a pencil.',['don’t have to','mustn’t']),blank('You','touch the paintings.',['mustn’t','don’t have to'])],['don’t have to','mustn’t']),'The class lends pencils, so bringing your own is optional. In this pretend gallery, touching paintings is forbidden.'),'不必用don’t have to；禁止用mustn’t。可不做不等于不许做。','哪一项可选，哪一项不允许？',model(['You needn’t bring a bag; we have one for you.','You mustn’t open this locked display.'])),
g('neednt','needn’t后接动词原形','改用needn’t表达相同的不必要。',ctx(bank(['You','needn’t','wait here','to wait here'],'You needn’t wait here',3),'You don’t need to wait here. Keep the meaning: waiting here is unnecessary.'),'needn’t后直接接wait，不加to；don’t need后才用to wait。','看needn’t后面的词。',model(['She needn’t hurry.','She doesn’t need to hurry.'])),
g('need-negative','don’t和doesn’t need to的形式','保留“今天不必”的信息。',ctx(fill([blank('I','need to go today.',['don’t','doesn’t']),blank('May','need to go today.',['doesn’t','don’t'])],['don’t','doesn’t']),'Neither the speaker nor May is required to go today. Use negative sentences with need to.'),'I用don’t，May用doesn’t，后面都是need to原形。','助动词后还需要needs吗？',model(['They don’t need to leave.','He doesn’t need to leave.'])),
g('must-question','must提问不加do','按126A，用must提问。',ctx(bank(['Must','she','decide','now','Does'],'Must she decide now',4,'?'),'She must decide now. Ask whether this is necessary, using must.'),'Must移到主语前，不写Does she must。','must自己移到哪里？',model(['Must we leave early?','must问句不用Do。'])),
g('must-replies','Must问句按事实回答必须与不必','按两个不同班级的安排补短答。',ctx(fill([blank('Class A: Must I hand it in today? Yes, you',' .',['must','needn’t']),blank('Class B: Must I hand it in today? No, you',' .',['needn’t','mustn’t'])],['must','needn’t']),'Class A requires the work today. Class B allows it tomorrow; handing it in today is optional, not forbidden.'),'有必要用Yes, you must；没有必要用No, you needn’t，不用mustn’t来表示不必。','两个班今天的要求是否相同？',model(['Must he go now? Yes, he must.','Must he go now? No, he needn’t.'])),
g('valid-replies','不必的合法回应不只一种','哪项准确评价这三种回应？',choice(['三种都可以表达不必现在离开','只有needn’t可以，另外两种都错','三种都表示禁止离开'],'三种都可以表达不必现在离开',{context:'Leaving now is unnecessary but allowed. To “Must I leave now?”, the replies are: “No, you needn’t.” / “No, you don’t have to.” / “No, you don’t need to.”'}),'不必可用三种形式表达；教材选needn’t示范，不表示别的合法回应都错。','它们都在否定哪一种需要？',model(['You needn’t wait. = You don’t have to wait.','在不必要的意思下也可说You don’t need to wait.'])),
g('past-negative','过去不必用didn’t need to','说明昨天不必要的动作。',ctx(fill([blank('Yesterday, I','buy another notebook.',['didn’t need to','don’t need to','mustn’t'])],['didn’t need to']),'Yesterday the speaker already had enough notebooks, so buying another was unnecessary. Report that past lack of need.'),'过去不需要用didn’t need to；need保留原形，to保留。','不必要发生在昨天还是现在？',model(['Last night, we didn’t have to wait.','Last night, we didn’t need to wait.'])),
g('event-boundary','不必本身不证明做没做','这句话能确定Ben最后是否买了票吗？',choice(['不能，只说明当时不必买','能，保证他绝对没买','能，保证他已经买了两张'],'不能，只说明当时不必买',{context:'Ben didn’t have to buy a ticket yesterday. No record of his actual purchase is given.'}),'没有必要和实际行为是两个信息；要另看是否购买的记录。','句子说的是需要，还是购买结果？',model(['May didn’t need to wait, but she chose to wait.','不需要并不排除她自愿等候。'])),
g('future-negative','将来不必用won’t have to','说明明天不需要再做的安排。',ctx(bank(['We','won’t','have to','come tomorrow','had to'],'We won’t have to come tomorrow',4),'The organiser has cancelled tomorrow’s visit. Coming tomorrow will not be necessary. Use won’t.'),'won’t have to是不必，不是将来禁止；保留have原形。','否定的是哪一次安排？',model(['He won’t have to work tomorrow.','这只说明明天没有这个需要。'])),
g('self','by oneself随所指的人变化','按独自行动的人补好表达。',ctx(fill([blank('I’ll have tea by',' .',['myself','herself']),blank('Susan will have tea by',' .',['herself','myself'])],['myself','herself']),'In the first sentence the speaker plans to have tea alone. In the second, Susan plans to have tea alone.'),'I对应myself，Susan对应herself。by oneself可表示独自；是否需要帮助仍看语境。','by后指回谁？',model(['Ben went there by himself.','We went there by ourselves.'])),
g('negative-invitation','否定邀请按实际能否回应','两个情境都问Can’t you come in?，分别回应。',ctx(fill([blank('Scene A:',' , I can.',['Yes','No']),blank('Scene B:',' , I can’t.',['No','Yes'])],['Yes','No']),'Scene A: Ben has finished his task and can come in now. Scene B: May must stay outside for her task and cannot come in now. The question is an invitation in both scenes.'),'能进来用Yes, I can；不能用No, I can’t。不照中文“是／不是”机械翻译。','先核对能不能进来。',model(['Can’t you join us? I can. → Yes, I can.','Can’t you join us? I can’t. → No, I can’t.'])),
g('transfer-a','撤去示范后表达不必而非禁止','按126A的目标，把“必须”改为“不必”。',choice(['She needn’t leave early.','She mustn’t leave early.','She doesn’t must leave early.'],'She needn’t leave early.',{context:'Original: She must leave early. New condition: leaving early is no longer necessary, but it is still allowed. Use needn’t.'}),'改写改变必要性，不保持原肯定句的意思；needn’t不是mustn’t。'),
g('transfer-past','撤去示范后组织过去问句','询问昨天的需要，补好两处形式。',ctx(fill([blank('','they have to wait yesterday?',['Did','Do']),blank('Did she','to wait yesterday?',['have','had'])],['Did','have']),'Ask about yesterday’s requirement, using have to. Do not state that the people actually waited.'),'Did表示过去，后接have原形；问句本身不宣布结果。'),
g('transfer-time','撤去示范后按不同时间说明需要','按安排补好两个时间的句子。',ctx(fill([blank('Yesterday, we','work.',['had to','will have to']),blank('Tomorrow, we','work.',['will have to','had to'])],['had to','will have to']),'The rota required work yesterday and also requires work tomorrow. Report yesterday, then use will for tomorrow.'),'两个事实分别用had to与will have to，不从今天的需要猜明天。')
];
unit.questions.apply=[
q('a-beds','按明示状态与任务规则选对象','按这次课堂规则，哪块花圃需要浇水？',choice(['B','A','C'],'B',{context:'Classroom task rule: water the beds marked Dry; leave beds marked Wet alone. Read the current record for A, B and C.',image:image('bed-record'),imageAlt:'当前花圃记录：A在露天，标Wet；B在屋顶下，标Dry；C在露天，标Wet。'}),'B标为Dry；只按这份记录和任务规则判断，不把下雨推成所有地方都湿。'),
q('a-rules','安排中区分禁止与可选','按这次活动的规则填好两句。',ctx(fill([blank('You','touch the display.',['mustn’t','don’t have to']),blank('You','bring a notebook.',['don’t have to','mustn’t'])],['mustn’t','don’t have to']),'This display must not be touched. Bringing a notebook is optional because spare paper is available.'),'第一项禁止，第二项可选，不可互换。'),
q('a-reply','用不必回应必须问句','管理员允许明天交，选今天的合适回应。',choice(['No, you don’t need to.','No, you mustn’t.','Yes, you must.'],'No, you don’t need to.',{context:'Ben: Must I hand it in today?\nThe organiser: Tomorrow is fine; today is allowed but not required.'}),'今天不必交，不意味着今天不许交。'),
q('a-other','126B回应前确认对方也需要','Mary也有相同任务，补好回应。',ctx(fill([blank('Mary','wait for him,',['has to','have to']),blank('',' .',['too','either'])],['has to','too']),'Ben: I must wait for him. What about Mary?\nTask record: Mary is also required to wait for the same person. Answer about Mary.'),'Mary用has to；肯定的“也”用too。相同需要来自任务记录，不从What about猜出。'),
q('a-wait','按时间记录表达持续到现在的需要','选出符合这份等候记录的句子。',choice(['I’ve had to wait for two hours.','I’ve had to wait for one hour.','I’ll have to wait for two hours.'],'I’ve had to wait for two hours.',{context:'The same person had to start waiting at the first marked time and is still waiting at Now. No break occurred. Read the two times.',image:image('wait-record'),imageAlt:'同一天等候记录：09:00开始，连续等候到11:00 Now，目前仍未等到人。'}),'从09:00连续到11:00是两小时；到现在的需要用have had to，不说成尚未开始的未来。'),
q('a-tomorrow','按变化说明将来不必','明天的值日已由别人接手，用won’t说明。',ctx(bank(['I','won’t','have to','clean the room tomorrow','mustn’t'],'I won’t have to clean the room tomorrow',4),'May is speaking. Ben has agreed to take her entire cleaning duty tomorrow. May will not be required to clean then; she is not forbidden to help.'),'won’t have to表达明天不必，不把它变成禁止帮忙。'),
q('a-question','126C询问同一人的必要性','按126C，用really have to询问Jim的安排。',ctx(bank(['Does','Jim','really have to','meet her','today','has to'],'Does Jim really have to meet her today',5,'?'),'Statement: Jim must meet her today. Ask about that same necessity. Keep Jim, her and today unchanged.'),'Does后用have；改成问句是在询问，不是宣布任务取消。'),
q('a-scope','今天不必不决定明天','只有今天的安排，能判断明天也不必吗？',choice(['不能，还需要明天的安排','能，今天不必就永久不必','能，明天必定禁止这件事'],'不能，还需要明天的安排',{context:'Today’s rota says: “You don’t have to come today.” No information about tomorrow is shown.'}),'保留today的范围，不能自行延长。')
];
unit.questions.exam=[
q('e-words','核心新词独立抽样','配好三个词。',match([['dry','干的；干燥的'],['mean','意味着；意思是'],['immediately','立即地']]),'核对本课词义。'),
q('e-story','独立读懂需要发生的变化','Peter现在为什么可以一起喝茶？',choice(['下雨使现在继续浇水不再必要','Susan禁止所有人进入花园','他证明自己浇过每一块土地'],'下雨使现在继续浇水不再必要',{context:'It’s raining! That means you don’t need to water the garden.\nIt means I can have tea, instead.'}),'按原文说明必要性变化，不补完成范围或禁止。'),
q('e-agreement','独立选择have或has','按当前要求补句。',ctx(fill([blank('They','leave now.',['have to','has to']),blank('Ben','leave now.',['has to','have to'])],['have to','has to']),'The group and Ben are both required to leave now. Use have to or has to.'),'They用have，Ben用has。'),
q('e-must-form','独立使用must原形','补好must后的动作。',ctx(fill([blank('He must','now.',['go','goes','to go'])],['go']),'Going now is necessary. Complete the sentence with must.'),'must后用go原形。'),
q('e-questions','独立组织现在问句','询问两个人的当前需要。',ctx(fill([blank('','you have to wait?',['Do','Does']),blank('','May have to wait?',['Does','Do'])],['Do','Does']),'Ask whether the listener and May are required to wait now.'),'按主语选Do／Does。'),
q('e-past-question','独立组织过去问句','用have to询问昨天的需要。',ctx(bank(['Did','they','have to','leave early','yesterday','had to'],'Did they have to leave early yesterday',5,'?'),'Ask whether leaving early was necessary yesterday. Do not assert whether they left.'),'Did后仍为have。'),
q('e-past','独立陈述过去必要性','按上周的要求补句。',ctx(fill([blank('Last week, May','work late.',['had to','has to','will have to'])],['had to']),'The rota required May to work late last week. Report that past requirement.'),'上周的需要用had to。'),
q('e-future','独立用will表达将来需要','用will说明明早的出发要求。',ctx(bank(['We','will','have to','leave early','tomorrow','must'],'We will have to leave early tomorrow',5),'Tomorrow’s timetable requires an early departure. Express it using will.'),'用will have to，不连用will must。'),
q('e-perfect','独立表达持续到现在的需要','按仍在等候的事实补句。',ctx(fill([blank('We','wait for an hour.',['have had to','has had to']),blank('She','wait for an hour.',['has had to','have had to'])],['have had to','has had to']),'The group and May each began waiting an hour ago. They are all still required to wait now.'),'We用have had to，She用has had to。'),
q('e-viewpoint','独立理解must与have to','两句话在这里共同表达什么？',choice(['现在离开是必要的','离开已经全部完成','离开被禁止了'],'现在离开是必要的',{context:'I must leave now. / I have to leave now. Both speakers are describing a necessary departure.'}),'两句核心都表达必要性，强调角度可能不同。'),
q('e-contrast','独立区分禁止与不必','根据两条规则填空。',ctx(fill([blank('You','bring a bag.',['don’t have to','mustn’t']),blank('You','open this box.',['mustn’t','don’t have to'])],['don’t have to','mustn’t']),'Bringing a bag is optional. Opening this display box is forbidden.'),'可选是不必；禁止是mustn’t。'),
q('e-neednt','独立用needn’t','用needn’t保留不必要的意思。',ctx(bank(['She','needn’t','come today','to come today'],'She needn’t come today',3),'She doesn’t need to come today. Keep the same lack of necessity.'),'needn’t后不加to。'),
q('e-need-negative','独立使用doesn’t need to','按现在不必要的事实补句。',ctx(fill([blank('He','need to buy a ticket.',['doesn’t','don’t']),blank('He doesn’t','to wait.',['need','needs'])],['doesn’t','need']),'A ticket is already provided, and there is no queue. Neither buying nor waiting is necessary for Ben now.'),'He用doesn’t，后面need原形。'),
q('e-must-question','独立用must提问','用must询问是否必须现在离开。',ctx(bank(['Must','we','leave','now','Do'],'Must we leave now',4,'?'),'Ask about the current necessity to leave, using must.'),'Must移到主语前，不加Do。'),
q('e-must-replies','独立回应Must问句','按两个活动的不同要求补短答。',ctx(fill([blank('Activity A: Must she go now? Yes, she',' .',['must','needn’t']),blank('Activity B: Must she go now? No, she',' .',['needn’t','mustn’t'])],['must','needn’t']),'Activity A requires May to go now. Activity B allows her to go later; going now is optional, not forbidden.'),'分别按有必要与不必要回答。'),
q('e-valid','独立认可不必的合法变体','哪项对两种回应的评价正确？',choice(['两种都能表示不必等待','只有don’t have to正确','两种都表示禁止等待'],'两种都能表示不必等待',{context:'Waiting is unnecessary but allowed. Replies to “Must I wait?”: “No, you don’t have to.” and “No, you needn’t.”'}),'这两种不必回应都合法，不互设为错句。'),
q('e-past-negative','独立表达过去不必','说明昨晚已不必要的任务。',ctx(fill([blank('Last night, we','do more work.',['didn’t need to','don’t need to','mustn’t'])],['didn’t need to']),'All required work was complete before last night, so no more work was necessary then.'),'过去不必用didn’t need to。'),
q('e-event','独立限制实际行为推断','这句话能确定May是否仍选择等候吗？',choice(['不能，只知道她当时不必等','能，保证她没有等','能，保证她一直等到今天'],'不能，只知道她当时不必等',{context:'May didn’t need to wait yesterday. Nothing is said about what she chose to do.'}),'必要性与实际选择分开。'),
q('e-future-negative','独立表达将来不必','用won’t说明明天的取消安排。',ctx(bank(['They','won’t','have to','work tomorrow','had to'],'They won’t have to work tomorrow',4),'Tomorrow’s work duty has been cancelled. Express the future lack of necessity using won’t.'),'won’t have to保留将来和不必。'),
q('e-self','独立选择by后的对应代词','按独自行动的群体补句。',ctx(fill([blank('We went by',' .',['ourselves','themselves']),blank('They went by',' .',['themselves','ourselves'])],['ourselves','themselves']),'The first group refers to itself as we. The second group is described as they. Each group went without other people.'),'We对应ourselves，They对应themselves。'),
q('e-invitation','独立按事实回应否定邀请','同一句Can’t you join us?，按事实回应。',ctx(fill([blank('Scene A:',' , I can.',['Yes','No']),blank('Scene B:',' , I can’t.',['No','Yes'])],['Yes','No']),'Scene A: May can join now. Scene B: Ben cannot join now because he must finish another task. Both questions invite the person to join.'),'按能否回答Yes／No，不从否定形式反转事实。'),
q('e-writing-a','独立把必要改为不必要','按126A目标，改成“不必决定”。',choice(['He needn’t decide immediately.','He mustn’t decide immediately.','He doesn’t must decide immediately.'],'He needn’t decide immediately.',{context:'Original: He must decide immediately. New condition: an immediate decision is unnecessary but allowed. Use needn’t.'}),'必要性已改变，needn’t不等于禁止。'),
q('e-finished','独立核对finished的范围','哪项忠实于这段对话？',choice(['Peter结束了浇水，后文解释现在下雨了','Peter证明自己手动浇过花园每一处','从此全年任何地方都不需要浇水'],'Peter结束了浇水，后文解释现在下雨了',{context:'Have you finished already? — Yes. Look out of the window.\nIt’s raining! That means you don’t need to water the garden.'}),'保留情境解释，不扩大完成范围或有效时间。'),
q('e-meant','独立核对mean词形','按过去式与过去分词补句。',fill([blank('Yesterday, the sign','“Stop”.',['meant','meaned']),blank('This word has always','“water”.',['meant','meaned'])],['meant','meant']),'mean的过去式和过去分词都是meant。'),
q('e-tomorrow','独立保留需要的时间范围','今天不必离开，能推出明天也不必吗？',choice(['不能，明天的安排还没有给出','能，today自动包括所有未来日期','能，明天被禁止离开'],'不能，明天的安排还没有给出',{context:'You don’t need to leave today. No statement about tomorrow is available.'}),'today只限定今天，不替未来安排作结论。')
];
unit.learning.REFERENCE=[
'must和have to在本课都能表达必要性。must常突出说话人或规则制定者的要求，have to常说明外部情况；这是常见侧重，不是两者绝不能互换的分类。',
'have to随人称和时间变化：I have to、she has to、yesterday I had to、tomorrow I will have to。Do／Does／Did提问后仍用have；否定用don’t／doesn’t／didn’t have to。',
'must不随he／she变形，后接动词原形，提问把Must放主语前，不加do。普通过去需要用had to；must也可谈将来的需要，不能笼统说它只指现在。指定will形式时用will have to，不写will must。',
'126课第2例Do you have to get up early tomorrow morning?用现在形式询问明天已经安排好的需要，是教材保留的合法表达；回答I’ll have to…也合法。时间不能只凭一个词机械选择。',
'126课第4例I’ve had to wait for two hours说明到现在的等候需要。have／has had to中的第一个have随主语变化；had to不代表后面的动词也改成过去式。持续时间要有开始、现在和期间未中断的依据。',
'mustn’t表示禁止；needn’t、don’t have to、don’t need to表示没有必要。Must I…?的“不必”回应可用No, you needn’t，也可用No, you don’t have to／don’t need to；不把教材示范误读成只允许一种。',
'needn’t后直接用动词原形：You needn’t wait。作为普通动词，need后接动作时有to：You don’t need to wait；第三人称She doesn’t need to wait。',
'过去不必可说didn’t need to／didn’t have to；将来可用won’t have to。单说“不必”不证明实际没做或已经做完，也不自动说明过去、现在、未来都不需要。',
'126A由must改为needn’t是在把“必须”改成“不必”，不是保持原意，也不是机械改成mustn’t。B假定另一个人也有相同需要，What about…?本身不证明这一事实；C改为询问时保留人物、动作对象及时间。',
'by myself／yourself／himself／herself／itself／ourselves／yourselves／themselves随所指的人变化。喝茶情境中by myself指独自；需要帮助与是否独自是不同信息。',
'Can’t you come in…?在课文场景中是邀请。回答先看实际能否：能用Yes, I can；不能用No, I can’t。语气来自情境，不因否定形式就断定生气。',
'water在water the garden中是浇水的动词，也可作水的名词；terribly dry中的terribly表示程度很高，不是“恐怖地”；surprise本身可好可坏，pleasant才表达愉快。mean—meant—meant的两个过去词形相同。',
'Susan说by myself是当时打算；下雨后Peter说可以改喝茶。Yes回答结束了浇水，不证明花园每一处都由他亲手浇完；本课不补茶量、准确分钟数、两人关系或以后天气。What a nuisance!是人物对当前处境的感叹，不给真实同学贴标签。',
'课堂记录里的规则只适用于给定情境。下雨不自动证明所有遮蔽处都湿，车站有公交车也不自动保证任意时间都赶得上；判断时以当前题目给出的状态、路线与安排为准。'
];
unit.learning.MODEL_TITLE='课本小参考 · 126课1–6';
unit.learning.VERB_FORMS=[['原形','mean','/miːn/'],['过去式','meant','/ment/'],['过去分词','meant','/ment/']];
unit.learning.STRUCTURE_MODELS=[['用途','形式','例子'],['现在的需要','have / has to + 动词原形','She has to go now.'],['过去的需要','had to + 动词原形','I had to take a taxi.'],['将来的需要','will have to + 动词原形','We will have to leave early.'],['到现在的需要','have / has had to + 动词原形','I have had to wait.'],['没有必要','needn’t / don’t need to / don’t have to','You needn’t hurry.'],['禁止','mustn’t + 动词原形','You mustn’t open it.']];
unit.learning.MODELS=[
['1 · Do you have to go now? Yes, I have to leave immediately.','你必须现在走吗？是的，我必须马上离开。','immediately'],
['2 · Do you have to get up early tomorrow morning? Yes, I’ll have to get up at six o’clock.','你明天早上必须早起吗？是的，我得六点起床。','get-up'],
['3 · Did you have to take a taxi? I’m afraid I had to. I couldn’t get a bus.','你不得不坐出租车吗？恐怕是的，我当时坐不到公交车。','taxi'],
['4 · Hasn’t your friend arrived yet? How long have you had to wait? I’ve had to wait for two hours!','你的朋友还没到吗？你已不得不等多久？我已等了两小时！','wait'],
['5 · Do you have to water the garden? No, I don’t need to water it now. It’s going to rain.','你必须浇花园吗？不，我现在不必浇，快下雨了。','rain'],
['6 · Do we have to walk to the station? No, we don’t need to. We can catch a bus.','我们必须步行去车站吗？不，不必，我们可以坐公交车。','bus']
].map(([en,cn,art])=>({en,cn,image:image(art)}));
unit.learning.WRITING=[
{title:'A · 提问并改成不必',answerLines:2,instruction:'每题写一个问句和一个表达“不必”的否定句，分别一行。按课本例子，have／has to用Do／Does提问和don’t／doesn’t have to否定；must用Must提问、needn’t表达不必。这里改变必要性，不是同义改写，不改成禁止。',examples:['You have to leave early. → Do you have to leave early? You don’t have to leave early.','She must leave early. → Must she leave early? She needn’t leave early.'],items:['She has to decide immediately.','She must decide immediately.','We have to take a taxi.','We must take a taxi.']},
{title:'B · 按同样的需要回应',answerLines:1,instruction:'按例用have to或has to回应，每题一句。练习条件：被问到的人也有相同需要；这不是由What about…?自动推出的事实。you指现在答话的人，Mary／Jim／Tom and Mary按各自身份回答，保留动作对象，肯定句末用too。',examples:['I must go now. What about you? → I have to go, too.'],items:['I must telephone him. What about you?','I must wait for him. What about Mary?','I must meet her. What about Jim?','I must travel by ship. What about Tom and Mary?']},
{title:'C · 用really have to询问',answerLines:1,instruction:'每题写一个问句。把原说话人的I变为听话人问句中的you；Mary、Jim及Tom and Mary保持所指身份。用Do／Does…really have to…?，保留him／her与by ship，不把提问解释成任务已取消。',examples:['I must go now. → Do you really have to go now?'],items:['I must telephone him.','Mary must wait for him.','Jim must meet her.','Tom and Mary must travel by ship.']}
];
core.unit125126=unit;if(typeof document!=='undefined'&&document.documentElement.dataset.unit===unit.id)core.learningContext=unit;
})(globalThis);

// 保留义务在过去、将来和完成时中的表达，区分不必、禁止和事件界限。
(function (core) {
  core.courseCatalog.limitRequiredQuestions(core.unit125126, {
    grammar: [
      'u125126-v1-g-agreement',
      'u125126-v1-g-questions',
      'u125126-v1-g-past-question',
      'u125126-v1-g-past',
      'u125126-v1-g-perfect',
      'u125126-v1-g-neednt',
      'u125126-v1-g-must-replies',
      'u125126-v1-g-event-boundary',
      'u125126-v1-g-transfer-a',
      'u125126-v1-g-transfer-time'
    ],
    exam: [
      'u125126-v1-e-story',
      'u125126-v1-e-questions',
      'u125126-v1-e-future',
      'u125126-v1-e-viewpoint',
      'u125126-v1-e-neednt',
      'u125126-v1-e-must-replies',
      'u125126-v1-e-past-negative',
      'u125126-v1-e-event',
      'u125126-v1-e-invitation',
      'u125126-v1-e-tomorrow'
    ]
  });
})(globalThis.CanranCore);

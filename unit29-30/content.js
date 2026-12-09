(function(root){
 'use strict';
 const image=name=>'/assets/unit29-30/'+name.replaceAll(' ','-').replaceAll('.','')+'.svg';
 const source='《新概念英语智慧版1》纸页58–61（PDF91–94）';
 const WORDS=[
  ['shut','关上','/ʃʌt/','shut the door'],['bedroom','卧室','/ˈbedruːm/'],['untidy','不整齐的','/ʌnˈtaɪdi/'],['must','本课：必须；应该','/mʌst/','What must I do?'],['open','打开','/ˈoʊpən/','open the window'],['air','本课：使……通风','/er/','air the room'],
  ['put','放置','/pʊt/','put these clothes in the wardrobe'],['clothes','衣服（复数形式）','/kloʊðz/'],['wardrobe','衣柜','/ˈwɔːrdroʊb/'],['dust','本课：掸掉灰尘','/dʌst/','dust the dressing table'],['sweep','扫','/swiːp/','sweep the floor'],['empty','本课：倒空；使……变空','/ˈempti/','empty the cup'],
  ['read','本课：读','/riːd/','read this book'],['sharpen','削尖；使锋利','/ˈʃɑːrpən/','sharpen these pencils'],['put on','穿上；戴上','/pʊt ˈɑːn/','put on your shirt'],['take off','本课：脱下；摘下','/teɪk ˈɑːf/','take off your shirt'],['turn on','开启（电器、水龙头等）','/tɝːn ˈɑːn/','turn on the lamp'],['turn off','关闭（电器、水龙头等）','/tɝːn ˈɑːf/','turn off the lamp'],
  ['come in','进来','/kʌm ˈɪn/'],['make the bed','整理床铺','/meɪk ðə ˈbed/'],['then','然后；接着','/ðen/'],['clean','本课：清洁','/kliːn/','clean the window'],['window','窗户','/ˈwɪndoʊ/'],['door','门','/dɔːr/'],
  ['bed','床','/bed/'],['floor','地板','/flɔːr/'],['dressing table','梳妆台','/ˈdresɪŋ ˌteɪbəl/'],['lamp','灯','/læmp/'],['tap','水龙头','/tæp/'],['book','书','/bʊk/']
 ].map(([en,cn,ph,example=''])=>({en,cn,ph,example,image:image(en),source}));
 const PEOPLE={Jones:{name:'琼斯太太',image:image('Jones')},Amy:{name:'艾米',image:image('Amy')}};
 const DIALOGUE=[
  ['Jones','Come in, Amy.','进来，艾米。'],['Jones','Shut the door, please.','请把门关上。'],['Jones',"This bedroom's very untidy.",'这间卧室很不整齐。'],['Amy','What must I do, Mrs. Jones?','我应该做些什么呢，琼斯太太？'],['Jones','Open the window and air the room.','打开窗户，给房间通通风。'],['Jones','Then put these clothes in the wardrobe.','然后把这些衣服放进衣柜里。'],['Jones','Then make the bed.','接着整理床铺。'],['Jones','Dust the dressing table.','掸掉梳妆台上的灰尘。'],['Jones','Then sweep the floor.','然后扫地。']
 ].map(([person,text,cn],i)=>({id:'L29-D'+String(i+1).padStart(2,'0'),person,who:person==='Amy'?'student':'teacher',text,cn,source:source+'；Lesson29原文'}));
 const PHRASES=[
  ['Come in, Amy.','邀请艾米进来。','come in'],['Shut the door, please.','请对方把门关上。','shut'],['What must I do?','问自己应该做什么。','must'],['Put these clothes in the wardrobe.','把这些衣服放进衣柜里。','put'],['Make the bed.','整理床铺，不是制造一张床。','make the bed'],['Then sweep the floor.','then 把接下来的动作连起来。','sweep']
 ].map(([en,cn,picture])=>({en,cn,image:image(picture),source:source+'；课文表达支架'}));
 // Each numbered picture stays in its textbook action group. Paired verbs are alternatives.
 const pictureGroups=[
  ['打开与关上',['Open your','Shut your'],[['handbag','手提包'],['desk','课桌'],['suitcase','手提箱'],['book','书']]],
  ['穿上与脱下',['Put on your','Take off your'],[['shirt','衬衫'],['watch','手表'],['shoes','鞋子'],['tie','领带'],['blouse','女式衬衫'],['suit','套装']]],
  ['开启与关闭',['Turn on the','Turn off the'],[['stereo','音响'],['television','电视机'],['lamp','灯'],['tap','水龙头'],['cooker','炉灶']]],
  ['扫一扫',['Sweep the'],[['floor','地板'],['kitchen','厨房'],['living room','客厅'],['bedroom','卧室']]],
  ['清洁物品',['Clean the'],[['car','汽车'],['cupboard','橱柜'],['refrigerator','冰箱'],['cooker','炉灶']]],
  ['掸去灰尘',['Dust the'],[['cupboard','橱柜'],['dressing table','梳妆台'],['shelves','架子（复数）']]],
  ['倒空容器',['Empty the'],[['cup','杯子'],['box','盒子'],['bottle','瓶子'],['suitcase','手提箱']]],
  ['读一读',['Read this'],[['book','书'],['magazine','杂志'],['newspaper','报纸']]],
  ['削尖或磨利',['Sharpen these'],[['pencils','铅笔（复数）'],['knives','刀（复数）']]]
 ];
 let number=0;
 const GALLERY=pictureGroups.map(([title,verbs,items])=>({title,items:items.map(([noun,cn])=>({number:++number,en:verbs.map(v=>v+' '+noun+'.').join('\n'),cn,image:image(noun),source:source+'；Lesson30图'+number}))}));
 const REFERENCE=[['The window isn’t clean.','Clean it!'],['The door isn’t shut.','Shut it!'],['The wardrobe isn’t open.','Open it!']].map(([prompt,en])=>({prompt,en,source:source+'；Lesson30 Written A'}));
 const WRITING_VERBS=['Shut the','Open the','Put on your','Take off your','Turn on the','Turn off the','Sweep the','Clean the','Dust the','Empty the','Read this','Sharpen these'];
 const WRITING_NOUNS=['stereo','tap','blackboard','cup','window','cupboard','magazine','knives','shirt','door','floor','shoes'];
 const MODELS=['Open the window!','Put on your shirt!','Take off your shoes!','Turn on the stereo!','Turn off the tap!','Sweep the floor!','Clean the blackboard!','Dust the cupboard!','Empty the cup!','Read this magazine!','Sharpen these knives!'];
 const q=(id,target,prompt,options,answer,explanation,hint,basis,decision,extra={})=>({id:'u2930-v1-'+id,target,prompt,options:options?.map(o=>o[0]),answer,explanation,hint,source:source+'；'+basis,decision,distractorReasons:options?Object.fromEntries(options.filter(o=>o[0]!==answer)):undefined,...extra});
 const vocab=(id,prompt,answer,wrong,extra={})=>q('vocab-'+id,'理解 '+id+' 的本课含义',prompt,[[answer,''],...wrong],answer,'本题理解 '+id+' 的本课含义。','','Lesson29–30词表','新词仅一次辨义；成对动作留到情境练习',{presentation:'vocabulary',...extra});
 const questions={
  listen:[
   vocab('bedroom','bedroom\n选出这个词的意思。','卧室',[['厨房','kitchen是厨房。'],['客厅','living room是客厅。'],['办公室','office是办公室。']]),
   vocab('untidy',"This bedroom’s very untidy.\nuntidy 在这里表示什么？",'不整齐的',[['干净的','clean是干净的。'],['大的','large是大的。'],['空的','empty作形容词是空的。']]),
   vocab('clothes','看看图，选出英文。','clothes',[['books','这里画的是衣服。'],['bottles','bottles是瓶子。'],['magazines','magazines是杂志。']],{image:image('clothes'),imageAlt:'一件衬衫和一条长裤'}),
   vocab('wardrobe','wardrobe\n选出这个词的意思。','衣柜',[['梳妆台','dressing table是梳妆台。'],['窗户','window是窗户。'],['地板','floor是地板。']]),
   vocab('air','air the room\n这里的 air 要做什么？','让房间通风',[['把房间扫干净','扫用sweep。'],['把门关上','关门用shut the door。'],['整理床铺','整理床铺用make the bed。']]),
   vocab('dust','dust the dressing table\n这里的 dust 要做什么？','掸去灰尘',[['打开','open是打开。'],['倒空','empty是倒空。'],['阅读','read是阅读。']]),
   vocab('sweep','“扫地”中的“扫”用哪个词？','sweep',[['read','read是读。'],['shut','shut是关上。'],['put','put是放置。']]),
   vocab('empty','Empty the cup.\n这里的 Empty 要做什么？','把杯子倒空',[['把杯子装满','与倒空相反。'],['把杯子擦干净','clean表示清洁。'],['把杯子放进衣柜','put表示放置。']]),
   vocab('read','Read this book.\n这里要做什么？','读这本书',[['关上这本书','shut是关上。'],['打开这本书','open是打开。'],['拿走这本书','本句不是拿走。']]),
   vocab('sharpen','Sharpen these pencils.\n这里要做什么？','削尖这些铅笔',[['把铅笔收起来','不是收纳。'],['把铅笔擦干净','clean是清洁。'],['数一数铅笔','不是计数。']])
  ],
  roles:[
   q('story-floor','依据课文找出清扫地面的方式','琼斯太太让艾米怎样清理地板？',[['Sweep the floor.',''],['Dust the dressing table.','这是清理梳妆台。'],['Air the room.','这是给房间通风。']],'Sweep the floor.','原文最后说 Then sweep the floor.','回看最后一句，找清理地板的动作。','Lesson29读前问题与D09','从识词推进到原文证据'),
   q('story-sequence','按原文确认任务先后','课文中，整理好床铺之后，紧接着做什么？',[['Dust the dressing table.',''],['Put these clothes in the wardrobe.','这件事在整理床铺之前。'],['Shut the door.','关门在前面。']],'Dust the dressing table.','整理床铺之后掸梳妆台灰尘。','回看 make the bed 后面紧接的那句话。','Lesson29 D06–D09','同篇获取顺序而非重复问物品位置')
  ],
  observe:[
   q('must-purpose','理解任务问句的用途','What must I do?\n艾米想问什么？',[['我应该做什么？',''],['我的东西在哪里？','这是问位置。'],['我是什么职业？','这是问职业。']],'我应该做什么？','这里询问自己应该做的任务。','先看这句话要问位置、职业，还是行动。','Lesson29 D04与注释2','识别新问句的交际目的'),
   q('base-verb','祈使句用动作原形','请对方打开窗户：\n___ the window, please.',[['Open',''],['Opens','本课指令直接用动词原形。'],['Opening','本课指令不是-ing形式。']],'Open','祈使句通常省略you，用动词原形。','回看课文里动作指令怎样开头。','Lesson29注释1','只抽一题动词形式，不逐动作重复填空'),
   q('bedroom-is','按语境区分缩写与所有格',"This bedroom’s very untidy.\n这里 bedroom’s 中的 ’s 代表什么？",[['is',''],['“卧室的”','后面在说明卧室的状态，不是某个物品属于卧室。'],['are','bedroom在这里是单数。']],'is','This bedroom is very untidy.','看后面是在介绍谁的物品，还是说明这间房的状态。','Lesson29 D03','与前单元Mrs. Smith’s的所有格做有意义对照')
  ],
  be:[
   q('switch-on','按动作对象选电器开启表达','要把灯打开，让它亮起来，选哪一句？',[['Turn on the lamp.',''],['Open the lamp.','不是打开灯的外壳。'],['Turn off the lamp.','这是关灯。']],'Turn on the lamp.','开启灯用turn on。','注意操作的是开关，还要看希望灯亮还是灭。','Lesson30图13','区分open与turn on，不把中文打开机械直译'),
   q('take-off','区分穿戴动作的相反方向','要脱下衬衫，选哪一句？',[['Take off your shirt.',''],['Put on your shirt.','这是穿上衬衫。'],['Clean your shirt.','这是清洁衬衫。']],'Take off your shirt.','take off在这里表示脱下。','看看是把衣服穿到身上，还是从身上脱下。','Lesson30图5','与开关对比不同，新增穿戴的方向'),
   q('put-place','区分放置与穿戴','Put these clothes in the wardrobe.\n要把衣服怎样处理？',[['放进衣柜。',''],['穿到身上。','穿上是put on，不是put…in…。'],['从身上脱下。','脱下是take off。']],'放进衣柜。','put…in…说明放到哪里。','留意动作后有没有交代要放到的地方。','Lesson29 D06与Lesson30词表','把put与put on作语境比较，不能只看首词')
  ],
  trans:[
   q('build-task','独立组织任务问句','我应该做什么？',undefined,'What must I do?','What must I do? 询问应该做什么。','先放疑问词，再想想谁要做事。','Lesson29 D04去掉称呼','从理解用途推进到独立词序',{type:'order',tokens:['What','must','I','do?']}),
   q('build-bed','用顺序词和固定短语给指令','接着整理床铺。',undefined,'Then make the bed.','make the bed是整理床铺。','先交代接下来，再接动作和对象。','Lesson29 D07','固定搭配加顺序，不是问句换名词',{type:'order',tokens:['Then','make','the','bed.']}),
   q('build-two-actions','用and组织两个动作','打开窗户，给房间通风。',undefined,'Open the window and air the room.','and连接两个动作。','两个动作各自带着对象，中间用连接词。','Lesson29 D05','从单一指令推进到两个动作的连接',{type:'order',tokens:['Open','the','window','and','air','the','room.']})
  ],
  exam:[
   q('exam-picture','结合两个不同对象理解指令','Turn off the lamp.\nThen open the book.\n做完后是哪幅图？',[['甲图',''],['乙图','书打开了，但灯还亮着。'],['丙图','灯关了，但书仍合着。']],'甲图','灯灭了，书打开了。','分别核对两个对象最后的状态。','Lesson30图4与13组合迁移','换到操作后的状态图，同时处理turn off与open',{optionImages:{'甲图':image('lamp-off-book-open'),'乙图':image('lamp-on-book-open'),'丙图':image('lamp-off-book-shut')},optionImageAlts:{'甲图':'灯没有发光，书摊开着','乙图':'灯有光芒，书摊开着','丙图':'灯没有发光，书合着'}}),
   q('exam-repair','从状态描述转成合适的动作指令','The window isn’t clean.\n要解决这个问题，选哪一句？',[['Clean it!',''],['Open it!','打开窗户不能表示把它清洁干净。'],['Shut it!','关上窗户不能表示清洁。']],'Clean it!','it指窗户，clean在指令中是清洁。','先看窗户存在什么问题，再找能解决它的动作。','Lesson30 Written A1','将不是干净的状态转成动作，并迁移it指代')
  ]
 };
 const previousQuestions={exam:questions.exam.slice()};
 const activityPredecessors={exam:['exam']};
 // Coverage-driven additions; keep the two prior questions unchanged for migration.
 questions.exam.push(
  q("final-v2-purpose","询问必须做的事","Amy 想知道自己应该做什么，应问：",[["What must I do?", ""], ["Where is it?", "这问物品位置。"], ["What is your job?", "这是问职业。"]],"What must I do?","本题核对：询问必须做的事。","本次需要知道行动任务。","综合迁移；对应本课原文、注释与偶数课练习","撤去完整答案支架，独立检查询问必须做的事",{}),
  q("final-v2-sequence","根据原文确定衣物与床铺先后","原文中，Open the window and air the room. 后面，\n先做什么、再做什么？",[["收衣服进衣柜 · 整理床铺", ""], ["整理床铺 · 收衣服进衣柜", "与原文 Then 的顺序不符。"], ["掸梳妆台 · 关门", "这不是紧接的两个任务。"]],"收衣服进衣柜 · 整理床铺","本题核对：根据原文确定衣物与床铺先后。","从这句后面按顺序读，别跳到最后。","综合迁移；对应本课原文、注释与偶数课练习","撤去完整答案支架，独立检查根据原文确定衣物与床铺先后",{}),
  q("final-v2-contraction","is缩写与所有格","This bedroom’s very untidy. / Mrs. Jones’s bedroom\n两处 ’s 的含义依次是什么？",[["is · 琼斯太太的", ""], ["琼斯太太的 · is", "缩写与所属顺序反了。"], ["两处都代表 is", "后面带 bedroom 的所有格不是 is。"]],"is · 琼斯太太的","本题核对：is缩写与所有格。","看后面是在说状态，还是在说谁的物品。","综合迁移；对应本课原文、注释与偶数课练习","撤去完整答案支架，独立检查is缩写与所有格",{}),
  q("final-v2-window","and连接两项动作","卧室窗户关着。要开窗并通风，拼出指令。",undefined,"Open the window and air the room.","本题核对：and连接两项动作。","两个动作各带对象，中间用 and。","综合迁移；对应本课原文、注释与偶数课练习","撤去完整答案支架，独立检查and连接两项动作",{"type": "order", "tokens": ["Open", "the", "window", "and", "air", "the", "room."]}),
  q("final-v2-clothes","put…in不同于put on","衣服散在床上，要收进衣柜。选择指令。",[["Put these clothes in the wardrobe.", ""], ["Put on these clothes.", "这是把衣服穿到身上。"], ["Take off these clothes.", "这是从身上脱下。"]],"Put these clothes in the wardrobe.","本题核对：put…in不同于put on。","注意动作最后把衣服放到哪里。","综合迁移；对应本课原文、注释与偶数课练习","撤去完整答案支架，独立检查put…in不同于put on",{}),
  q("final-v2-bed","make the bed固定搭配","衣服收好了，下一步整理床铺。选择指令。",[["Then make the bed.", ""], ["Then make a bed.", "本课固定搭配是整理已有床铺，不是制造一张床。"], ["Then empty the bed.", "不是整理床铺的表达。"]],"Then make the bed.","本题核对：make the bed固定搭配。","本课整理床铺有固定的搭配。","综合迁移；对应本课原文、注释与偶数课练习","撤去完整答案支架，独立检查make the bed固定搭配",{}),
  q("final-v2-dust","dust与sweep作用对象","床铺整理好了，要掸梳妆台上的灰尘。",[["Dust the dressing table.", ""], ["Sweep the floor.", "这是扫地，不是掸梳妆台。"], ["Open the dressing table.", "打开并不表示掸灰尘。"]],"Dust the dressing table.","本题核对：dust与sweep作用对象。","核对这次清理的表面和所做动作。","综合迁移；对应本课原文、注释与偶数课练习","撤去完整答案支架，独立检查dust与sweep作用对象",{}),
  q("final-v2-empty","动作empty不等于clean","杯子里有水，目标是把水倒掉。选择指令。",[["Empty the cup.", ""], ["Clean the cup.", "清洁不是明确要求倒空。"], ["Open the cup.", "不是本课倒空容器的动作。"]],"Empty the cup.","本题核对：动作empty不等于clean。","目标是去掉内容物，还是清洁表面？","综合迁移；对应本课原文、注释与偶数课练习","撤去完整答案支架，独立检查动作empty不等于clean",{}),
  q("final-v2-wear","相反穿戴动作","先穿上衬衫，后来脱下衬衫。两步依次是：",[["Put on your shirt. → Take off your shirt.", ""], ["Take off your shirt. → Put on your shirt.", "动作顺序反了。"], ["Open your shirt. → Turn off your shirt.", "衣物穿戴不使用这些开关表达。"]],"Put on your shirt. → Take off your shirt.","本题核对：相反穿戴动作。","分清从外面到身上、从身上脱下两个方向。","综合迁移；对应本课原文、注释与偶数课练习","撤去完整答案支架，独立检查相反穿戴动作",{}),
  q("final-v2-read-sharpen","动作与对象合理搭配","给图书角安排两件事：读杂志；削尖铅笔。\n哪组指令都合适？",[["Read this magazine. / Sharpen these pencils.", ""], ["Sharpen this magazine. / Read these pencils.", "动作与物品搭配反了。"], ["Read this magazine. / Empty these pencils.", "铅笔不是本题可倒空的容器。"]],"Read this magazine. / Sharpen these pencils.","本题核对：动作与对象合理搭配。","逐个检查动作适不适合那个物品。","综合迁移；对应本课原文、注释与偶数课练习","撤去完整答案支架，独立检查动作与对象合理搭配",{}),
 );
 const stages=[
  {id:'l1',title:'认识整理动作',activities:[['words','整理小图鉴','cards'],['listen','单词寻宝','cards']],required:['listen']},
  {id:'l2',title:'艾米的整理任务',activities:[['text','房间小剧场','book'],['roles','课文小侦探','people']],required:['text','roles']},
  {id:'l3',title:'读懂任务指令',activities:[['phrases','行动小锦囊','speech'],['observe','指令发现站','question']],required:['observe']},
  {id:'l4',title:'把动作说清楚',activities:[['models','动作百宝箱','cards'],['be','动作选择站','cards'],['trans','词块拼装台','order']],required:['be','trans']},
  {id:'l5',title:'我的整理行动',activities:[['exam','整理小挑战','star'],['certificate','我的单元证书','star']],required:['exam']}
 ];
 const definition={id:'unit29-30',version:1,title:'房间整理行动',path:'/unit29-30/',start:'learn/words',progress:{learningKey:'canran:unit29-30:learning:v1'},objects:WORDS,stages,questions,previousQuestions,activityPredecessors,
  learning:{WORDS,PEOPLE,DIALOGUE,PHRASES,GALLERY,REFERENCE,WRITING_VERBS,WRITING_NOUNS,MODELS,FEEDBACK:root.CanranCore.courseCatalog.requireCourseDefinition('lesson49').learning.FEEDBACK}};
 root.CanranCore.unit2930=definition;
 if(root.document?.documentElement.dataset.unit===definition.id)root.CanranCore.learningContext=definition;
})(globalThis);

// Task edition v4: exact prior rounds are evidence for unchanged questions only.
(function(core){
 const unit=core.unit2930;
 const revised={"roles":[{
  "id": "u2930-tasks-v4-story-floor",
  "target": "从原文区分掸灰与扫地",
  "prompt": "点出让 Amy 清理地板的整条指令。",
  "decision": "整条动作指令而非只点一个同义词；不让场景在选择时提前变干净。",
  "hint": "区分要清理的对象：梳妆台还是地板。",
  "source": "Lesson 29 最后两条指令 Dust the dressing table. Then sweep the floor.",
  "type": "locate",
  "fragments": [
    {
      "value": "Dust the dressing table."
    },
    "\n",
    {
      "value": "Then sweep the floor."
    }
  ],
  "options": [
    "Dust the dressing table.",
    "Then sweep the floor."
  ],
  "answer": "Then sweep the floor.",
  "distractorReasons": {
    "Dust the dressing table.": "这个片段不表达题目要求的信息；需结合完整句子判断。"
  },
  "distractorRationale": "dust 是掸去梳妆台的灰，sweep 才是清扫地板。选完整指令；未判对不让房间先整理好。"
},
{
  "id": "u2930-tasks-v4-story-sequence",
  "target": "按课文排列三个连续指令",
  "prompt": "按照课文顺序排好。",
  "decision": "课文阅读后的三步次序，而不是反复记同一个 next；最后一句 Then 保留。",
  "hint": "从课文后半段按顺序找这三个动作。",
  "source": "Lesson 29 后半段连续指令：整理床、掸梳妆台、扫地",
  "type": "order",
  "tokens": [
    "Then make the bed.",
    "Dust the dressing table.",
    "Then sweep the floor."
  ],
  "answer": "Then make the bed. Dust the dressing table. Then sweep the floor.",
  "distractorRationale": "三块都是完整的原文指令，以课文顺序为准；这里练阅读排序，不声称现实家务只有一种正确顺序。初始词块乱序，不能靠位置直接照点。"
}],
"be":[{
  "id": "u2930-tasks-v4-switch-on",
  "target": "电器开关动作的搭配",
  "prompt": "让台灯亮起来。",
  "decision": "保留窗口 open 与灯 turn on 的区别；随后仍有穿脱衣服的独立任务。",
  "hint": "台灯是电器，窗户才用开合的动作词。",
  "source": "Lesson 30 Turn on the light.；用已学 lamp 作有限替换",
  "type": "cloze",
  "reference": "",
  "blanks": [
    {
      "before": "",
      "after": " the lamp.",
      "options": [
        "Turn on",
        "Open",
        "Turn off"
      ]
    }
  ],
  "answer": "[\"Turn on\"]",
  "distractorReasons": {
    "Turn on": "须根据该空所在句子的主语、位置或交际目的选择，不能从另一句照搬。",
    "Open": "须根据该空所在句子的主语、位置或交际目的选择，不能从另一句照搬。",
    "Turn off": "须根据该空所在句子的主语、位置或交际目的选择，不能从另一句照搬。"
  },
  "distractorRationale": "Turn on 使灯亮，Turn off 使灯灭；Open 是开合物件的动作，不能照中文“开”套到电器。"
},
unit.questions["be"][1],
unit.questions["be"][2]]};
 unit.taskPredecessors ||= {}; unit.taskSessions ||= {};
 for(const [id,items] of Object.entries(revised)){
  const priorKey='unit2930-'+id+'-practice/'+(unit.taskSessions[id]||(unit.taskPredecessors[id]?'v3':unit.activityPredecessors?.[id]?'v2':'v'+unit.version));
  const sources=[{key:priorKey,questions:unit.questions[id]},...(unit.taskPredecessors[id]||[]),...(unit.activityPredecessors?.[id]||[]).map(old=>({key:'unit2930-'+old+'-practice/v1',questions:unit.previousQuestions[old]}))];
  unit.taskPredecessors[id]=sources; unit.taskSessions[id]='tasks-v4'; unit.questions[id]=items;
 }
})(globalThis.CanranCore);

// Five-zone edition. Preserve the actual 33-task predecessor above.
(function(core){
'use strict';
const old=core.unit2930;core.unit2930LegacyDefinition=JSON.parse(JSON.stringify(old));
const source='课本纸58–61／PDF91–94；语法练习册纸80–84／PDF94–98';
const grammarSource='同步导学纸51–54／PDF65–68，Grammar纸53／PDF67；'+source;
const unit={id:'unit29-30',version:1,mode:'classroom',contentRevision:'tidying-five-zones-v1',legacyEdition:'unit29-30-completion-v1',title:'房间整理行动',path:'/unit29-30/',start:'learn/words',progress:old.progress,learning:{...old.learning},objects:old.objects,questions:{},
stages:[{id:'l1',title:'认识整理动作',activities:[['words','整理小图鉴','cards'],['listen','单词寻宝','cards']],required:['listen']},{id:'l2',title:'艾米的整理任务',activities:[['text','房间小剧场','book'],['roles','课文小侦探','people']],required:['text','roles']},{id:'l3',title:'读懂任务要求',activities:[['grammar','语法小工坊','speech']],required:['grammar']},{id:'l4',title:'把动作说清楚',activities:[['apply','整理小帮手','heart']],required:['apply']},{id:'l5',title:'我的整理行动',activities:[['exam','综合挑战','star'],['certificate','我的单元纪念卡','star']],required:['exam']}],
routeAliases:{'learn/phrases':'learn/grammar','learn/observe':'learn/grammar','learn/be':'learn/apply','learn/models':'learn/apply','learn/trans':'learn/apply'},
reward:{edition:'tidying-five-zones-v1',title:'能干整理小帮手',lesson:'Lesson 29–30',scene:'/assets/unit29-30/keepsake-story-v1.webp',alt:'琼斯太太向艾米说明整理任务，艾米拿着一把扫帚，床铺和地面仍待整理',color:'#8B7044',zones:[['listen','单词寻宝'],['roles','课文小侦探'],['grammar','语法小工坊'],['apply','整理小帮手'],['exam','综合挑战']].map(([id,title])=>({id,title}))}};
const choice=(options,answer,material='')=>({options,answer,material});
const blank=(before,after,options)=>({before,after,options});
const fill=(blanks,answers,material='')=>({type:'cloze',blanks,answer:JSON.stringify(answers),material});
const words=(tokens,slots,answer,material='')=>({type:'wordbank',language:'en',tokens,slots,answer,material});
const q=(id,target,prompt,input,explanation)=>{const{material,...fields}=input;return{id:'u2930-five-'+id,target,prompt,source,...fields,...(material?{display:{title:prompt,material}}:{}),explanation,hint:''};};
const g=(id,target,prompt,input,rule,demo)=>({...q('g-'+id,target,prompt,input,rule),source:grammarSource,workshop:{rule,...(demo?{model:{lines:demo}}:{})}});
unit.questions.listen=old.questions.listen;unit.questions.roles=old.questions.roles;
unit.questions.grammar=[
g('base','must后接动词原形','用must说明她必须扫地，选出合适的动作词。',choice(['sweep','sweeps','to sweep'],'sweep','She must ___ the floor.'),'must后接动词原形，不加to，不因主语是she而把动作加s。',[['We must clean the room.','我们必须打扫房间。must后接clean的原形。']]),
g('person','must不随人称加s','同一项必须完成的任务，换了说话对象，补好must。',fill([blank('I ',' make the bed.',['must','musts']),blank('She ',' make the bed.',['must','musts'])],['must','must'],'我和她都必须整理各自的床铺。本题指定用must表达要求。'),'I must与She must都用must；must本身不随第三人称变成musts。',[['You must dust the table. / He must dust the table.','换成he，must也不加s，后面的dust仍用原形。']]),
g('not-needed','区分不准与不必','根据两张任务卡选择不同的要求。',fill([blank('You ',' open this box.',['mustn’t','needn’t','must']),blank('You ',' clean the cup again.',['needn’t','mustn’t','must'])],['mustn’t','needn’t'],'甲：这个盒子不准打开。\n乙：杯子已经干净，可以不再洗；如果想再洗也允许。'),'mustn’t表示不准、一定不要；needn’t表示不必，没有这个必要，但不等于禁止。',[['You mustn’t open the door.','规则不准开门。'],['You needn’t sweep the floor now.','现在不必扫地，但并非不准扫。']]),
g('question','must一般问句不用do或be','用Must开头问“我必须擦窗户吗？”',words(['Must','I','clean','the window?','Do'],4,'Must I clean the window?'),'一般问句把must放在主语前，后面动作仍用原形；不另加do或are。',[['Must we make the bed?','我们必须整理床铺吗？Must放在we前面。']]),
g('yes','肯定回答按说话人选择人称','艾米问自己是否必须整理床铺，琼斯太太明确说必须。太太应怎样回答？',choice(['Yes, you must.','Yes, I must.','No, you needn’t.'],'Yes, you must.','Amy: Must I make the bed?\nMrs. Jones: ___'),'艾米的I在太太回应时对应you；Yes, you must.说明艾米必须做。不能机械照抄问句人称。',[['Must you go soon? — Yes, I must.','别人问我是否必须走，我回答自己时用I。这是导学原例。']]),
g('no','否定必要性而不是禁止','汤姆问今天是否必须擦窗，老师说今天不必，但愿意做也可以。补好老师的回应。',fill([blank('No, ','.',['you needn’t','I needn’t','you mustn’t'])],['you needn’t'],'Tom: Must I clean the window today?\nTeacher: No, ___ ___.'),'老师回答Tom，用you；说没有必要用needn’t，不用表示禁止的mustn’t。',[['Must I come over tonight? — No, you needn’t.','导学原例：今晚不必过来。come over：过来。']]),
g('negative-form','独立组织mustn’t禁止句','牌子明确要求：不准打开这扇门。用You开头组织句子。',words(['You','mustn’t','open','the door.','needn’t'],4,'You mustn’t open the door.'),'禁止句用mustn’t加动词原形，不能用needn’t改变成没有必要。',[['You mustn’t turn on the lamp.','不准开灯。mustn’t后仍接turn on的原形。']]),
g('pronouns','行动指令用it或them承接物品','给一个杯子和几支铅笔分别下指令。',fill([blank('Empty ','!',['it','them']),blank('Sharpen ','!',['them','it'])],['it','them'],'第一件事：The cup isn’t empty. 要把这个杯子倒空。\n第二件事：The pencils are blunt. 要把这些铅笔削尖。'),'it承接单数杯子，them承接复数铅笔；动作与对象都要保持。课堂用图片练表达。',[['The window isn’t clean. Clean it!','用动作原形发出指令，it指前面的窗户。']]),
...old.questions.observe
];
unit.questions.apply=[...old.questions.be,...old.questions.trans,
q('a-reply','在问答中回应当前任务是否必要','老师已经确认地板干净，今天可以不再扫，愿意扫也允许。老师接下来怎样回答？',choice(['No, you needn’t.','No, you mustn’t.','Yes, you must.'],'No, you needn’t.','Amy: Must I sweep the floor now?\nTeacher: ___'),'这里没有必须扫地的要求，也没有禁止扫地，用No, you needn’t.。')
];
unit.questions.exam=[...old.questions.exam,
q('e-form','独立检查第三人称must与动作原形','用must表达“她必须擦窗户”，哪一句形式正确？',choice(['She must clean the window.','She musts clean the window.','She must to clean the window.'],'She must clean the window.'),'must不加s，后接clean原形而不加to。'),
q('e-prohibition','独立识别禁止而非没有必要','柜门旁的规则写明“不准打开衣柜”，补好对应的要求。',fill([blank('You ',' open the wardrobe.',['mustn’t','needn’t','must'])],['mustn’t']),'mustn’t表示禁止，不能换成不必或必须。'),
q('e-unnecessary','独立按事实表达不必','杯子已倒空，任务卡说不必再倒，愿意检查也允许。',fill([blank('You ',' empty the cup again.',['needn’t','mustn’t','must'])],['needn’t']),'needn’t表示没有必要再做，不是禁止。'),
q('e-question','独立组织must一般问句','用Must开头问“我们必须打扫房间吗？”',words(['Must','we','clean','the room?','Do'],4,'Must we clean the room?'),'Must放在主语we之前，不加do；clean用原形。'),
q('e-yes','独立按必要性和回答者选择肯定答句','艾米问自己是否必须掸梳妆台，太太要求她必须做。太太怎样回答？',choice(['Yes, you must.','Yes, I must.','No, you needn’t.'],'Yes, you must.','Amy: Must I dust the dressing table?\nMrs. Jones: ___'),'太太对艾米说you，要求必须做，用Yes, you must.。'),
q('e-no','独立回答对自己的必要性提问','朋友问你是否必须整理床铺。你的任务已完成，现在不必再做，怎样回答？',choice(['No, I needn’t.','No, you needn’t.','No, I mustn’t.'],'No, I needn’t.','Friend: Must you make the bed now?\nYou: ___'),'对方的you指我，回答用I；不必用needn’t，不把未要求做误作禁止。'),
q('e-meaning','不把mustn’t与needn’t解释成相同','两张卡分别说明什么？',choice(['甲：不准开窗；乙：不必开窗。','两张卡都表示不准开窗。','甲：不必开窗；乙：不准开窗。'],'甲：不准开窗；乙：不必开窗。','甲：You mustn’t open the window.\n乙：You needn’t open the window.'),'mustn’t是否定允许做这件事；needn’t否定做它的必要性。'),
q('e-them','在动作指令中独立回指复数衣服','这些衣服要收进衣柜，用一个代词接着说。',fill([blank('Put ',' in the wardrobe.',['them','it'])],['them'],'These clothes are on the bed.\n本题指整批衣服，不是单件物品。'),'clothes是复数形式，回指这些衣服用them。')
];
unit.taskSessions=Object.fromEntries(unit.reward.zones.map(z=>[z.id,'five-zones-v1']));
const previous={listen:['listen'],roles:['roles'],grammar:['observe'],apply:['be','trans'],exam:['exam']};
const oldSession=id=>old.taskSessions?.[id]||(old.activityPredecessors?.[id]?'v2':'v'+old.version);
unit.taskPredecessors=Object.fromEntries(Object.entries(previous).map(([id,priorIds])=>[id,priorIds.flatMap(prior=>[{key:'unit2930-'+prior+'-practice/'+oldSession(prior),questions:old.questions[prior]},...(old.taskPredecessors?.[prior]||[]),...(old.activityPredecessors?.[prior]||[]).map(p=>({key:'unit2930-'+p+'-practice/v1',questions:old.previousQuestions[p]}))])]));
core.unit2930=unit;if(globalThis.document?.documentElement.dataset.unit===unit.id)core.learningContext=unit;
})(globalThis.CanranCore);

// Preserve the actual five-star edition before revising source material.
(function(core){
'use strict';
const unit=core.unit2930,old=JSON.parse(JSON.stringify(unit));core.unit2930V153PreviousDefinition=old;
unit.contentRevision='tidying-teaching-v153';
const materials={
 'u2930-tasks-v4-story-sequence':'Then put these clothes in the wardrobe.\nThen make the bed.\nDust the dressing table.\nThen sweep the floor.',
 'u2930-v1-final-v2-sequence':'Open the window and air the room.\nThen put these clothes in the wardrobe.\nThen make the bed.'
};
for(const area of ['roles','exam']){
 unit.taskPredecessors[area]=[{key:'unit2930-'+area+'-practice/'+old.taskSessions[area],questions:old.questions[area]},...(old.taskPredecessors[area]||[])];
 unit.taskSessions[area]='v153';
 unit.questions[area]=old.questions[area].map(q=>materials[q.id]?{...q,id:q.id+'-v153',display:{title:q.prompt,material:materials[q.id]},decision:'在未答页提供连续原文，按课文判断指令先后；不把家务常识或记忆上一页当作材料。旧题与原作答独立保留。'}:q);
}
})(globalThis.CanranCore);

// Keep the published question set available for resuming and syncing older rounds.
globalThis.CanranCore.courseCatalog.limitRequiredQuestions(globalThis.CanranCore.unit2930, {
  grammar: [
    'u2930-five-g-base', 'u2930-five-g-person',
    'u2930-five-g-not-needed', 'u2930-five-g-question',
    'u2930-five-g-yes', 'u2930-five-g-no',
    'u2930-five-g-negative-form', 'u2930-five-g-pronouns',
    'u2930-v1-base-verb', 'u2930-v1-bedroom-is'
  ],
  exam: [
    'u2930-v1-exam-picture', 'u2930-v1-exam-repair',
    'u2930-v1-final-v2-sequence-v153', 'u2930-v1-final-v2-window',
    'u2930-v1-final-v2-clothes', 'u2930-v1-final-v2-dust',
    'u2930-five-e-form', 'u2930-five-e-prohibition',
    'u2930-five-e-unnecessary', 'u2930-five-e-question'
  ]
});

(function (root) {
  'use strict';
  const image = name => '/assets/unit15-16/' + name + '.svg';
  const source = '《新概念英语智慧版1》纸页30–33（PDF63–66）';
  const WORDS = [
    ['customs','本课：海关','/ˈkʌstəmz/','customs officer'],
    ['officer','官员','/ˈɑːfɪsɚ/','customs officer'],
    ['girl','女孩；姑娘','/ɡɝːl/'],
    ['Danish','丹麦的；丹麦人的','/ˈdeɪnɪʃ/'],
    ['friend','朋友','/frend/'],
    ['Norwegian','挪威的；挪威人的','/nɔːrˈwiːdʒən/'],
    ['passport','护照','/ˈpæspɔːrt/'],
    ['brown','棕色的','/braʊn/'],
    ['tourist','旅游者','/ˈtʊrɪst/'],
    ['Russian','俄罗斯的；俄罗斯人的','/ˈrʌʃən/'],
    ['Dutch','荷兰的；荷兰人的','/dʌtʃ/'],
    ['these','这些','/ðiːz/','these cases'],
    ['red','红色的','/red/'],['grey','灰色的','/ɡreɪ/'],['yellow','黄色的','/ˈjeloʊ/'],
    ['black','黑色的','/blæk/'],['orange','本课：橙色的','/ˈɔːrɪndʒ/','orange ties'],
    ['customs officer','海关官员','/ˈkʌstəmz ˌɑːfɪsɚ/'],
    ['we','我们（说话的人和同伴）','/wiː/','We are tourists.'],
    ['our','我们的','/ˈaʊər/','Our cases are brown.'],
    ['they','他们／她们／它们；看语境','/ðeɪ/','Here they are.'],
    ['Swedish','瑞典的；瑞典人的','/ˈswiːdɪʃ/'],
    ['English','英国的；英格兰的','/ˈɪŋɡlɪʃ/'],
    ['American','美国的；美国人的','/əˈmerɪkən/'],
    ['case','本课：箱子','/keɪs/']
  ].map(([en,cn,ph,example=''])=>({en,cn,ph,example,image:image(en==='customs officer'?'officer':en.toLowerCase()),source}));
  const PEOPLE = {officer:{name:'海关官员',image:image('officer')},girls:{name:'姑娘们',image:image('girls')}};
  const DIALOGUE = [
    ['officer','Are you Swedish?','你们是瑞典人吗？'],
    ['girls','No, we are not.','不，我们不是。'],
    ['girls','We are Danish.','我们是丹麦人。'],
    ['officer','Are your friends Danish, too?','你们的朋友也是丹麦人吗？'],
    ['girls',"No, they aren't.",'不，他们不是。'],
    ['girls','They are Norwegian.','他们是挪威人。'],
    ['officer','Your passports, please.','请出示你们的护照。'],
    ['girls','Here they are.','给您。'],
    ['officer','Are these your cases?','这些是你们的箱子吗？'],
    ['girls',"No, they aren't.",'不，它们不是。'],
    ['girls','Our cases are brown.','我们的箱子是棕色的。'],
    ['girls','Here they are.','在这儿呢。'],
    ['officer','Are you tourists?','你们是来旅游的吗？'],
    ['girls','Yes, we are.','是的，我们是。'],
    ['officer','Are your friends tourists, too?','你们的朋友也是来旅游的吗？'],
    ['girls','Yes, they are.','是的，他们是。'],
    ['officer',"That's fine.",'好了。'],
    ['girls','Thank you very much.','非常感谢。']
  ].map(([person,text,cn],i)=>({id:'L15-D'+String(i+1).padStart(2,'0'),person,who:person==='officer'?'teacher':'student',text,cn,source:source+'；Lesson15原文'}));
  const PHRASES = [
    {en:'Are you tourists? → Yes, we are.',cn:'问“你们”，回答的人说“我们”。',image:image('we')},
    {en:'Are your friends tourists? → Yes, they are.',cn:'说朋友们时，用 they。',image:image('friend')},
    {en:'Our cases are brown.',cn:'our 后面接物品：我们的箱子。',image:image('our')},
    {en:'Are these your cases? → Yes, they are.',cn:'这是新的肯定回答示例；这里 they 指这些箱子。',image:image('these')}
  ];
  const GALLERY = [
    ['books','red'],['shirts','white'],['coats','grey'],['tickets','yellow'],['suits','blue'],
    ['hats','black and grey'],['passports','green'],['umbrellas','black'],['handbags','white'],
    ['ties','orange'],['dogs','brown and white'],['pens','blue'],['cars','red'],['dresses','green'],['blouses','yellow']
  ].map(([object,colour])=>({object,colour,en:object+' · '+colour,cn:'',image:image(object),source:source+'；Lesson16图示'}));
  const MODELS=GALLERY.slice(1,13).map(item=>({...item,en:'What colour are your '+item.object+'? Our '+item.object+' are '+item.colour+'.',source:source+'；Lesson16 Written B'}));
  const MODEL_EXAMPLE={en:'What colour are your books? Our books are red.',cn:'问多本书的颜色，用 are。',image:image('books')};
  const NATIONALITIES = ['Russian','English','American','Dutch'].map(name=>({en:'Are you '+name+'? → Yes, we are.',cn:'虚构国籍卡：我们是'+{Russian:'俄罗斯人',English:'英格兰人',American:'美国人',Dutch:'荷兰人'}[name],image:image(name.toLowerCase()),source:source+'；Lesson16国籍图；补充明确身份卡'}));
  const REFERENCE = [
    ['It is ___ English car.','an','English car'],['It is ___ Japanese car.','a','Japanese car'],
    ['It is ___ Italian car.','an','Italian car'],['It is ___ French car.','a','French car'],
    ['It is ___ American car.','an','American car'],['Robert is not ___ teacher.','a','teacher']
  ].map(([prompt,answer,example])=>({prompt,answer,example,en:prompt.replace('___',answer),source:source+'；Lesson16 Written A'}));
  const q = (id,target,prompt,options,answer,explanation,hint,basis,decision,extra={}) => ({
    id:'u1516-v1-'+id,target,prompt,options:options?.map(option=>option[0]),answer,explanation,hint,
    source:source+'；'+basis,decision,distractorReasons:options?Object.fromEntries(options.filter(option=>option[0]!==answer)):undefined,...extra
  });
  const vocabulary = [
    ['meaning','customs','海关',['海关','风俗','朋友','护照'],'customs officer\n这里的 customs 表示什么？'],
    ['meaning','officer','官员',['官员','旅客','朋友','教师'],'customs officer\nofficer 表示什么？'],
    ['meaning','girl','女孩；姑娘',['女孩；姑娘','男孩','朋友','官员']],
    ['meaning','Danish','丹麦的；丹麦人的',['丹麦的；丹麦人的','瑞典的；瑞典人的','挪威的；挪威人的','荷兰的；荷兰人的']],
    ['english','friend','朋友',['friend','girl','officer','tourist']],
    ['meaning','Norwegian','挪威的；挪威人的',['挪威的；挪威人的','丹麦的；丹麦人的','俄罗斯的；俄罗斯人的','荷兰的；荷兰人的']],
    ['picture','passport','护照',['passport','book','ticket','case'],'看图，选出物品。','一本绿色封面、带有地球图案的小册子'],
    ['meaning','tourist','旅游者',['旅游者','官员','女孩；姑娘','朋友']],
    ['meaning','Russian','俄罗斯的；俄罗斯人的',['俄罗斯的；俄罗斯人的','美国的；美国人的','瑞典的；瑞典人的','丹麦的；丹麦人的']],
    ['meaning','Dutch','荷兰的；荷兰人的',['荷兰的；荷兰人的','丹麦的；丹麦人的','挪威的；挪威人的','英格兰的；英格兰人的']],
    ['meaning','these','这些',['这些','这个','我们的','他们'],'Are these your cases?\n这里的 these 表示什么？']
  ];
  const questions = {
    listen:vocabulary.map(([kind,en,meaning,options,customPrompt,imageAlt])=>{
      const answer=kind==='meaning'?meaning:en;
      const prompt=customPrompt||(kind==='meaning'?en+'\n选出这个词的意思。':meaning+'\n选出对应的英文。');
      return q('vocab-'+en,kind==='meaning'?'理解词义 '+en:kind==='picture'?'看图认词 '+en:'选择英文 '+en,prompt,
        options.map(value=>[value,value===answer?'':'本课 '+en+' 表示“'+meaning+'”，此项与语境不符。']),answer,
        en+' 在这里表示“'+meaning+'”。','','Lesson15–16词表','新词各一次；颜色回顾在复数描述中进行',
        {presentation:'vocabulary',...(kind==='picture'?{image:image(en),imageAlt}:{})});
    }),
    roles:[
      q('story-friends','从课文分清姑娘们与朋友的国籍','课文里，姑娘们的朋友是哪国人？',[
        ['Norwegian',''],['Danish','Danish 是姑娘们的国籍，不是她们朋友的。'],['Swedish','姑娘们否认了瑞典人的猜测。']
      ],'Norwegian','朋友是 Norwegian；姑娘们是 Danish。','回看官员提到 friends 后的两句回答。','L15-D04–D06','跨句核对人物，区别单词翻译'),
      q('story-they','联系上下文确定 they 所指的物品','官员说 Your passports, please.\n姑娘们回答 Here they are.\n这里的 they 指什么？',[
        ['护照',''],['姑娘们','这里是在递交官员索要的物品。'],['朋友们','上一句索要的是护照，没有索要朋友。']
      ],'护照','这里 they 指复数的 passports，不是人物。','先看上一句官员要的是什么。','L15-D07–D08','认识 they 也可以指物品'),
      q('story-finish','从原文确认故事的结局','最后，哪句话表明官员检查后说“可以了”？',[
        ["That's fine.",''],['Are you Swedish?','这是询问国籍。'],['Your passports, please.','这是索要护照，还没有表示检查结束。']
      ],"That's fine.",'官员最后说 That’s fine.，表示可以了。','回到故事结尾，看看官员最后说了什么。','Lesson15读前问题；D17','从故事结尾找出检查结果')
    ],
    reply:[
      q('reply-we','从回答者视角选择第一人称复数','官员问两位姑娘：Are you tourists?\n姑娘们一起肯定回答：',[
        ['Yes, we are.',''],['Yes, they are.','问的是姑娘们本人，回答时说我们。'],['Yes, I am.','两位姑娘一起回答，I 只指我一个人。']
      ],'Yes, we are.','姑娘们回答自己两人，用 we。','想想回答的人说的是“我们”，还是另外一些人。','Lesson15 D13–D14','改变问答视角，而不只识别人称词'),
      q('reply-negative','按新情境做第三人称复数否定回答','新情境：两位朋友都不是游客。\n官员问姑娘们：Are your friends tourists?\n姑娘们怎么回答？',[
        ["No, they aren't.",''],["No, we aren't.",'问的是朋友，不是回答的人。'],['Yes, they are.','新情境说明朋友不是游客，应否定回答。']
      ],"No, they aren't.",'说朋友们用 they；他们不是游客，所以用 No, they aren’t.。','分别核对问的是谁，以及事实是“是”还是“不是”。','Lesson15 friends问答；明确新情境','从肯定本人变成否定他人，避免同构换名'),
      q('reply-our','把物主词放到所属物品前','姑娘们介绍她们自己的箱子。\n___ cases are brown.',[
        ['Our',''],['Your','Your 表示你们的，不是我们自己的。'],['We','We 是主语“我们”，不能直接接 cases 表示所属。']
      ],'Our','Our cases 表示我们的箱子。','这里说的是“谁的箱子”，需要表示所属的词。','Lesson15 D11','从主语转换到所属关系')
    ],
    forms:[
      q('plural-friends','给普通规则名词加 s','一位朋友：a friend\n多位朋友的标签应该写：',[
        ['friends',''],['friend','friend 是单数。'],['friendes','friend 的规则复数直接加 s。']
      ],'friends','friend 的复数是 friends。','这里不止一位朋友，留意名词的结尾。','Lesson15 friends；Lesson16复数注释','普通规则复数一次'),
      q('plural-dresses','给 s 结尾的规则名词加 es','图中有两条连衣裙。\n给它们选一个英文标签。',[
        ['dresses',''],['dress','dress 是单数。'],['dresss','dress 以 s 结尾，复数加 es。']
      ],'dresses','dress → dresses，以 s 结尾时加 es。','看看这个词原本的结尾，再想怎样表示多件。','Lesson16图14及复数注释','加入 s 结尾这一新条件',{image:image('dresses'),imageAlt:'两条绿色连衣裙'}),
      q('article-english','按后接词的发音选择 a 或 an','用 a 或 an 填空：\nIt is ___ English car.',[
        ['an',''],['a','紧跟空格的是 English，开头是元音音素。']
      ],'an','English 以元音音素开头，用 an English car。','关注紧接空格的词开头的音，不是后面的 car。','Lesson16 Written A1','只抽样一题；余下完整材料留课堂')
    ],
    trans:[
      q('build-cases','组织复数物品确认问句','问对方：“这些是你们的箱子吗？”',undefined,'Are these your cases?','Are these your cases? 确认这些箱子的主人。','问句先提出疑问，再说这些物品。','Lesson15 D09；Lesson16标题','主动组织复数问句',{type:'order',tokens:['Are','these','your','cases?']}),
      q('build-colour','组织复数物品的颜色问句','问对方：“你们的护照是什么颜色的？”',undefined,'What colour are your passports?','多本护照用 passports，问颜色用 What colour are。','先问颜色，再说谁的什么物品。','Lesson16 Written B6','从确认归属转向询问颜色',{type:'order',tokens:['What','colour','are','your','passports?']}),
      q('build-hats','同时说明物主、复数和两种颜色','介绍：“我们的帽子是黑灰相间的。”',undefined,'Our hats are black and grey.','Our hats 表示我们的帽子；black and grey 描述两种颜色。','先介绍物品，再把两种颜色连起来。','Lesson16 Written B5','组织回答并合并两种颜色',{type:'order',tokens:['Our','hats','are','black','and','grey.']})
    ],
    exam:[
      q('exam-card','从新资料同时核对国籍和身份','读一张新的出行卡：\nOur friends are Russian. They are tourists.\n哪条记录与卡片一致？',[
        ['朋友：Russian；身份：tourists',''],['朋友：Norwegian；身份：tourists','新卡是 Russian，不能照搬原文朋友的国籍。'],['朋友：Russian；身份：officers','新卡说 tourists，不是 officers。']
      ],'朋友：Russian；身份：tourists','两句一起读：朋友是俄罗斯人，身份是游客。','把记录中的国籍和身份分别与卡片核对。','Lesson16 Russian与Lesson15 tourists；新资料','整合两条信息，改变原文人物事实'),
      q('exam-passports','在复数回答中分清人物与物品','两本护照都是这两位姑娘的。\n官员问：Are these your passports?\n姑娘们怎么肯定回答？',[
        ['Yes, they are.',''],['Yes, we are.','问题确认的是护照，不是人物身份。'],['Yes, it is.','两本护照是复数，不能用单数 it is。']
      ],'Yes, they are.','两本护照用 they；肯定简短回答为 Yes, they are.。','先看问题在确认人，还是物品，以及有几件。','Lesson16 Are these your …?；新情境','与前面的 Are you tourists? 对比，不能见到两人就用 we')
    ]
  };
  // The original two questions remain identical. Only the expanded round needs new proof.
  const previousQuestions = { exam: questions.exam.slice() };
  const activityPredecessors = { exam: ['exam'] };
  const final = (...args) => { const item=q(...args); item.id=item.id.replace('u1516-v1-','u1516-final-v2-'); return item; };
  questions.exam.push(
    final('deny-we','根据国籍资料否定对自己的猜测','两位姑娘的资料：We are Danish.\n官员问：Are you Swedish?\n姑娘们一起怎么回答？',[
      ["No, we aren't.",''],['Yes, we are.','资料是 Danish，不能肯定 Swedish。'],["No, they aren't.",'姑娘们回答的是自己两人，用 we，不是 they。']
    ],"No, we aren't.",'两位回答者说我们；资料不符合 Swedish，所以否定。','分别看清问的是谁，以及资料与问题是否一致。','L15 D01–03；明确资料','与前置肯定 we 对照，补齐否定'),
    final('deny-friends','结合事实和复数主语选择否定形式','Our friends are Dutch.\nThey ___ Russian.',[
      ["aren't",''],['are','资料说朋友们是荷兰人，不是俄罗斯人。'],["isn't",'They 是复数主语，要用 are 的形式。']
    ],"aren't",'这里的 They 指 friends；与资料不符，用 aren’t。','先核对资料，再看空格前的主语。','L15 D04–06；L16 Dutch与Russian；新资料','第三人称否定的间隔复习，不当作新能力'),
    final('these-plural','为多件物品选择 these 与 are','你指着两张车票问：\n___ your tickets?',[
      ['Are these',''],['Is these','these 和复数 tickets 不能配单数 is。'],['Are this','this 表示这个，不指两张车票。']
    ],'Are these','两张车票用 these，复数问句用 Are these your tickets?。','看清物品数量，开头两个词需要相互配合。','L16 Are these your…及图9','主动选择数的一致；与给好词块的排序分开'),
    final('ask-colour','独立组织复数物品的颜色问句','问对方：“你们的箱子是什么颜色的？”',undefined,'What colour are your cases?','What colour are your cases? 问多只箱子的颜色。','这次要问颜色，不是确认主人。','L16 Written B；L15 cases','撤去完整示范后的组织复习，不算独立选择已给词块',{type:'order',tokens:['What','colour','are','your','cases?']}),
    final('our-hats','核对物主、复数和实际颜色','这两顶帽子属于你和同伴。\n你们一起介绍，哪条记录正确？',[
      ['Our hats are black and grey.',''],['We hats are black and grey.','We 表示我们，不能直接接 hats 表示我们的帽子。'],['Our hats are black.','图片的帽子还有灰色，这句漏了一种颜色。'],['Our hat is black and grey.','图中有两顶帽子，不能用单数 hat is。']
    ],'Our hats are black and grey.','Our 表示我们的；两顶帽子用 hats are，黑灰两种颜色都要说出。','分别核对谁的、几顶，以及图上的颜色。','L15 our；L16图11／Written B5','把分别练过的物主、数量和颜色合成一次标签核对',{image:image('hats'),imageAlt:'两顶灰色帽子，都带黑色帽带'}),
    final('plural-labels','比较普通加 s 和 s 结尾加 es','多位朋友带着两条连衣裙。\n给清单选对两种复数标签。',[
      ['friends / dresses',''],['friend / dresses','不止一位朋友，friend 需要变复数。'],['friends / dresss','dress 以 s 结尾，要加 es，不能只加 s。']
    ],'friends / dresses','friend → friends；dress → dresses，两种结尾分别核对。','先看两个单数词原来的结尾，再检查复数。','L15 Notes；L16 Notes1','s 与 es 的必要对比抽样，不整组换词重考'),
    final('articles','按紧随词的首音对比 a 与 an','为两辆玩具车填上 a 或 an：\nIt is ___ Italian car.\nIt is ___ Japanese car.',[
      ['an / a',''],['a / an','Italian 开头是元音音素，Japanese 开头是辅音音素，顺序反了。'],['an / an','Japanese 以辅音音素开头，用 a。'],['a / a','Italian 以元音音素开头，用 an。']
    ],'an / a','an Italian car；a Japanese car。看紧接空格的词的首音，不是后面的 car。','回想紧接空格的两个词怎样开头，不能只看 car。','L16 Written A2–3','比较 a／an 两侧，区别前置只有 an 的抽样'),
    final('they-cases','根据新的上文判断同一句的指代','姑娘们说：Our cases are brown.\nHere they are.\n这一次 they 指什么？',[
      ['棕色箱子',''],['护照','上文这次在说 cases，没有在要 passports。'],['朋友们','这里说的是箱子，不是 friends。']
    ],'棕色箱子','这一次 they 指上文的 cases；同一句要跟着上下文理解。','回到紧前面的一句，看看正在谈什么。','L15 D11–12','与前置 Here they are 指护照对比，不能固定翻译'),
    final('thanks','检查结束后作出恰当回应',"官员完成检查，说：That's fine.\n姑娘们最后怎么回应？",[
      ['Thank you very much.',''],['Your passports, please.','这是索要护照，不是姑娘们在检查结束时道谢。'],['Are you Swedish?','这是询问国籍，不是最后回应。']
    ],'Thank you very much.','检查结束，姑娘们礼貌地表达感谢。','看清是谁在说话、故事到了哪一步。','L15 D17–18','以完整交际结束抽样回顾礼貌表达')
  );
  const stages = [
    {id:'l1',title:'结伴出发',activities:[['words','出行小图鉴','cards'],['listen','单词寻宝','cards']],required:['listen']},
    {id:'l2',title:'护照小故事',activities:[['text','海关小剧场','book'],['roles','故事小侦探','people']],required:['text','roles']},
    {id:'l3',title:'把我们说清楚',activities:[['phrases','结伴小锦囊','speech'],['reply','我们来回答','question']],required:['reply']},
    {id:'l4',title:'行李成双',activities:[['models','出行小画册','cards'],['forms','单词变一变','cards'],['trans','词块拼装台','order']],required:['forms','trans']},
    {id:'l5',title:'顺利出发',activities:[['exam','出行小挑战','star'],['certificate','我的单元证书','star']],required:['exam']}
  ];
  const definition = {id:'unit15-16',version:1,title:'护照小检查站',path:'/unit15-16/',start:'learn/words',
    progress:{learningKey:'canran:unit15-16:learning:v1'},objects:WORDS,stages,questions,previousQuestions,activityPredecessors,
    learning:{WORDS,PEOPLE,DIALOGUE,PHRASES,GALLERY,MODELS,MODEL_EXAMPLE,NATIONALITIES,REFERENCE,FEEDBACK:root.CanranCore.courseCatalog.requireCourseDefinition('lesson49').learning.FEEDBACK}};
  root.CanranCore.unit1516=definition;
  if(root.document?.documentElement.dataset.unit===definition.id)root.CanranCore.learningContext=definition;
})(globalThis);

// Task edition v4: exact prior rounds are evidence for unchanged questions only.
(function(core){
 const unit=core.unit1516;
 const revised={"listen":[unit.questions["listen"][0],
unit.questions["listen"][1],
unit.questions["listen"][2],
{
  "id": "u1516-tasks-v4-nationalities",
  "target": "识别四个新增国籍词",
  "prompt": "把旅行卡上的国籍词配好。",
  "decision": "四词来自本课，不以护照外观、人名或人物造型提示答案。",
  "hint": "",
  "source": "Lesson 15–16 国籍词 Danish、Norwegian、Russian、Dutch",
  "type": "match",
  "pairs": [
    {
      "id": "1",
      "en": "Danish",
      "cn": "丹麦（人）的"
    },
    {
      "id": "2",
      "en": "Norwegian",
      "cn": "挪威（人）的"
    },
    {
      "id": "3",
      "en": "Russian",
      "cn": "俄罗斯（人）的"
    },
    {
      "id": "4",
      "en": "Dutch",
      "cn": "荷兰（人）的"
    }
  ],
  "answer": "[\"1\",\"2\",\"3\",\"4\"]",
  "distractorRationale": "四项为本单元新词，不将多个国家合成一种国籍。完成整组只记录一次支持性识别。"
},
unit.questions["listen"][4],
unit.questions["listen"][6],
unit.questions["listen"][7],
unit.questions["listen"][10]],
"roles":[unit.questions["roles"][0],
unit.questions["roles"][1],
{
  "id": "u1516-tasks-v4-story-finish",
  "target": "辨认检查结束的话语功能",
  "prompt": "点出官员表示检查通过的整句话。",
  "decision": "取原文连续话轮，区分请求、递交、致谢和检查结果。",
  "hint": "区分官员的结束语和姑娘们的感谢语。",
  "source": "Lesson 15 最后四个话轮，官员说 That’s fine.",
  "type": "locate",
  "fragments": [
    "官员：",
    {
      "value": "Are your friends tourists, too?"
    },
    "\n姑娘们：",
    {
      "value": "Yes, they are."
    },
    "\n官员：",
    {
      "value": "That's fine."
    },
    "\n姑娘们：",
    {
      "value": "Thank you very much."
    }
  ],
  "options": [
    "Are your friends tourists, too?",
    "Yes, they are.",
    "That's fine.",
    "Thank you very much."
  ],
  "answer": "That's fine.",
  "distractorReasons": {
    "Are your friends tourists, too?": "这个片段不表达题目要求的信息；需结合完整句子判断。",
    "Yes, they are.": "这个片段不表达题目要求的信息；需结合完整句子判断。",
    "Thank you very much.": "这个片段不表达题目要求的信息；需结合完整句子判断。"
  },
  "distractorRationale": "Are your friends tourists, too? 是询问；Yes, they are. 是姑娘的回答；Thank you very much. 是感谢。题目问官员表示核验通过的话。"
}],
"reply":[{
  "id": "u1516-tasks-v4-reply-we",
  "target": "两位被问者用 we 回答",
  "prompt": "你们一起回答官员。",
  "decision": "保留下一题问朋友的 they 对比；语境明确两人共同作答。",
  "hint": "回答的是两位姑娘自己，不是旁人替她们介绍。",
  "source": "Lesson 15 复数 you 与 we 的直接问答",
  "type": "cloze",
  "reference": "两位姑娘都是游客。",
  "blanks": [
    {
      "before": "官员：Are you tourists?\n姑娘们：",
      "after": "",
      "options": [
        "Yes, we are.",
        "Yes, they are.",
        "Yes, I am."
      ]
    }
  ],
  "answer": "[\"Yes, we are.\"]",
  "distractorReasons": {
    "Yes, we are.": "须根据该空所在句子的主语、位置或交际目的选择，不能从另一句照搬。",
    "Yes, they are.": "须根据该空所在句子的主语、位置或交际目的选择，不能从另一句照搬。",
    "Yes, I am.": "须根据该空所在句子的主语、位置或交际目的选择，不能从另一句照搬。"
  },
  "distractorRationale": "we 表示两位共同自答；they 变成旁人转述；I 把两位缩成一个。不能把 you 一概说成单数。"
},
unit.questions["reply"][1],
unit.questions["reply"][2]]};
 unit.taskPredecessors ||= {}; unit.taskSessions ||= {};
 for(const [id,items] of Object.entries(revised)){
  const priorKey='unit1516-'+id+'-practice/'+(unit.taskSessions[id]||(unit.taskPredecessors[id]?'v3':unit.activityPredecessors?.[id]?'v2':'v'+unit.version));
  const sources=[{key:priorKey,questions:unit.questions[id]},...(unit.taskPredecessors[id]||[]),...(unit.activityPredecessors?.[id]||[]).map(old=>({key:'unit1516-'+old+'-practice/v1',questions:unit.previousQuestions[old]}))];
  unit.taskPredecessors[id]=sources; unit.taskSessions[id]='tasks-v4'; unit.questions[id]=items;
 }
})(globalThis.CanranCore);


// Current five-zone edition. The exact previous course remains available for
// historical progress, certificate rendering and same-question migration.
(function(core){
'use strict';
const old=core.unit1516;core.unit1516LegacyDefinition=JSON.parse(JSON.stringify(old));
const source='课本纸30–33／PDF63–66；练习册纸38–43／PDF52–57';
const grammarSource='同步导学Grammar纸30–31／PDF44–45；'+source;
const unit={id:'unit15-16',version:1,mode:'classroom',contentRevision:'travel-five-zones-v1',legacyEdition:'unit15-16-completion-v1',title:'护照小检查站',path:'/unit15-16/',start:'learn/words',progress:old.progress,learning:{...old.learning},objects:old.objects,questions:{},
stages:[{id:'l1',title:'结伴出发',activities:[['words','出行小图鉴','cards'],['listen','单词寻宝','cards']],required:['listen']},{id:'l2',title:'护照小故事',activities:[['text','海关小剧场','book'],['roles','故事小侦探','people']],required:['text','roles']},{id:'l3',title:'把复数说清楚',activities:[['grammar','语法小工坊','speech']],required:['grammar']},{id:'l4',title:'一起做介绍',activities:[['apply','出行小帮手','heart']],required:['apply']},{id:'l5',title:'出行小伙伴',activities:[['exam','综合挑战','star'],['certificate','我的单元纪念卡','star']],required:['exam']}],
routeAliases:{'learn/phrases':'learn/grammar','learn/reply':'learn/grammar','learn/forms':'learn/grammar','learn/models':'learn/apply','learn/trans':'learn/apply'},
reward:{edition:'travel-five-zones-v1',title:'结伴出行小达人',lesson:'Lesson 15–16',scene:'/assets/unit15-16/keepsake-story-v1.webp',alt:'两位姑娘向海关官员出示两本护照，身边放着棕色行李',color:'#567568',zones:[['listen','单词寻宝'],['roles','故事小侦探'],['grammar','语法小工坊'],['apply','出行小帮手'],['exam','综合挑战']].map(([id,title])=>({id,title}))}};
const choice=(options,answer,material='')=>({options,answer,material});
const blank=(before,after,options)=>({before,after,options});
const fill=(blanks,answers,material='')=>({type:'cloze',blanks,answer:JSON.stringify(answers),material});
const q=(id,target,prompt,input,explanation)=>{const{material,...fields}=input;return{id:'u1516-five-'+id,target,prompt,source,...fields,...(material?{display:{title:prompt,material}}:{}),explanation,hint:''};};
const g=(id,target,prompt,input,rule,demo)=>({...q('g-'+id,target,prompt,input,rule),source:grammarSource,workshop:{rule,...(demo?{model:{lines:demo}}:{})}});
const personArt={officer:'officer','customs officer':'officer',girl:'girl',tourist:'girl',friend:'friends',we:'girls',our:'girls',they:'friends'};
unit.objects=old.objects.map(word=>personArt[word.en]?{...word,image:'/assets/unit15-16/cast-'+personArt[word.en]+'-v1.webp'}:word);
unit.learning.WORDS=unit.objects;
unit.questions.listen=old.questions.listen;
unit.questions.roles=[...old.questions.roles,
q('r-cases','否认归属不等于确定另一位物主','只看这段原文，能知道被问到的箱子属于谁吗？',choice(['不能确定，只知道不属于姑娘们','一定属于海关官员','一定属于她们的朋友'],'不能确定，只知道不属于姑娘们',"Officer: Are these your cases?\nGirls: No, they aren't. Our cases are brown."),'姑娘们否认了这些箱子是自己的，没有说明它们的主人。')];
unit.questions.grammar=[
g('regular','普通可数名词加s','给两位官员选复数标签。',fill([blank('two ','',['officers','officer','officeres'])],['officers'],'officer：官员。这里共有两位。'),'本组普通名词的复数直接加s。',[['one passport → two passports','一本护照变成两本，passport加s。']]),
g('final-e','区分已有e与另加es','给两只箱子选复数标签。',fill([blank('two ','',['cases','casees','case'])],['cases'],'case：箱子。这里共有两只。'),'case已经以e结尾，只加s，写成cases。',[['one house → two houses','house（房屋）已有e，只加s。']]),
g('es','按本组ch和x结尾形成复数','为手表和盒子选复数标签。',fill([blank('two ','',['watches','watchs','watch']),blank('two ','',['boxes','boxs','box'])],['watches','boxes'],'watch：手表；box：盒子。每种都有两件。'),'本组watch和box加es；复数不能仍用单数。',[['dress → dresses; brush → brushes','连衣裙dress和刷子brush的复数都加es。']]),
g('y','区分辅音字母加y和元音字母加y','每组不止一个，补好标签。',fill([blank('two ','',['babies','babys','baby']),blank('two ','',['boys','boies','boy'])],['babies','boys'],'baby：婴儿；boy：男孩。'),'baby变y为i加es；boy的y前是元音字母o，直接加s。',[['city → cities; key → keys','city（城市）与key（钥匙）的y前字母不同。']]),
g('name-y','保留专有名字中的y','两位同学都叫Henry，怎样写“两个Henry”？',fill([blank('two ','',['Henrys','Henries','Henry'])],['Henrys'],'Henry是这两位同学的名字。'),'表示不止一个叫Henry的人，专有名字直接加s，不按baby改变y。',[['the Henrys','用作一家人的称呼时，专有名词Henry也保留y。']]),
g('o','区分o结尾名词的具体词形','照片和土豆的复数怎样写？',fill([blank('two ','',['photos','photoes','photo']),blank('two ','',['potatoes','potatos','potato'])],['photos','potatoes'],'photo：照片；potato：土豆。'),'photo加s，potato加es；不能把所有o结尾的名词当作同一种变化。',[['radio → radios; tomato → tomatoes','收音机radio加s，西红柿tomato加es。']]),
g('f','按具体词形变化f或fe','为刀和叶子选复数标签。',fill([blank('two ','',['knives','knifes','knife']),blank('two ','',['leaves','leafs','leaf'])],['knives','leaves'],'knife：刀；leaf：叶子。'),'本组knife和leaf的复数为knives和leaves；并非所有f结尾的词都这样变。',[['wife → wives; roof → roofs','wife（妻子）变ves；roof（屋顶）只加s。']]),
g('variants','读懂词典中的合法复数变体','按词形卡，哪份记录保留了两种可用写法？',choice(['handkerchiefs；英式也可用handkerchieves','只有handkerchieves可以，handkerchiefs一定错','两个词形都不能表示复数'],'handkerchiefs；英式也可用handkerchieves','手帕的词形卡：handkerchief → handkerchiefs；英式也可写handkerchieves。'),'词典标明的合法变体不能互作错项；不只凭词尾猜唯一写法。',[['zero → zeros / zeroes','zero（零）有两种可接受的复数写法。']]),
g('be','按主语使用am和is','看清每句介绍谁，再填空。',fill([blank('I ',' a tourist.',['am','is','are']),blank('She ',' an officer.',['am','is','are'])],['am','is'],'第一句是一个人介绍自己；第二句介绍一位女官员。'),'I用am；she用is。职业不能决定性别，本题已明确人物。',[['He is a tourist. We are tourists.','he搭配is，we搭配are。']]),
g('short','构成be的常见缩写','保持原意，选出缩写。',fill([blank('They are tourists. → ',' tourists.',["They're","They's","They'm"]),blank('I am not an officer. → ',' an officer.',["I'm not","I amn't","I isn't"])],["They're","I'm not"]),'They are缩成They’re；I am not常写I’m not，不写I amn’t。',[['You are → You’re; You are not → You’re not / You aren’t','肯定与否定都要保留原来的意思。']]),
g('negative','识别两种合法否定缩写','哪一组都表示“我们不是游客”？',choice(["We aren't tourists. / We're not tourists.","We're tourists. / We aren't tourists.","We isn't tourists. / We're not tourists."],"We aren't tourists. / We're not tourists."),'We aren’t与We’re not都可表示We are not，不能将一种合法缩写判错。',[['He isn’t an officer. = He’s not an officer.','两句都表示他不是官员。']]),
g('these','按复数构成确认问句','指着身边两张车票，补好问题。',fill([blank('',' ',['Are','Is','Am']),blank('',' your tickets?',['these','this','it'])],['Are','these'],'这里有两张车票；ticket：车票。'),'问这些物品用Are these；these表示这些。',[['This is my book. These are my books.','从一本变为多本时，this is变为these are。']]),
g('we-our','区分主语we与物主our','两位姑娘一起介绍自己和自己的箱子。',fill([blank('',' are tourists.',['We','Our','Your']),blank('',' cases are brown.',['Our','We','They'])],['We','Our']),'We指我们；Our cases表示我们的箱子，our后接物品。',[['I am a tourist. My case is brown.','I介绍我，My case介绍我的箱子。']]),
g('articles','按紧随词的首音选a或an','每句说一辆车，用a或an填空。',fill([blank('It is ',' English car.',['a','an']),blank('It is ',' French car.',['a','an'])],['an','a'],'English以/ɪ/开头；French以/fr/开头。'),'看紧随的English或French的首音，不由后面的car决定。',[['an American car; a Japanese car','American以元音音素开头；Japanese以辅音音素开头。']]),
g('your','根据说话对象辨认your','这句话中，your指谁的？',choice(['只指小林一个人的','一定指两个人的','一定指说话人的'],'只指小林一个人的','老师只对小林一人说：Your books, please.\n小林拿着自己的两本书。'),'your可指你的或你们的；这里由听话人小林确定，不由books的数量确定。',[['对一人：your case；对两人：your cases','your的对象要看交谈情境；物品数量不是物主人数。']]),
g('sentence-plural','把整句改为复数并去掉单数冠词','把一辆车改成两辆车，补好描述。',fill([blank('They ',' ',['are','is','am']),blank('','.',['cars','a cars','car'])],['are','cars'],'原来指一辆：It is a car.\n现在指两辆车，仍只说明它们是汽车。'),'多辆车用They are cars，不把a留在复数cars前。',[['It is a book. → They are books.','代词、be和名词一起变化，复数前去掉a。']])
];
unit.questions.apply=[old.questions.reply[0],old.questions.reply[1],...old.questions.trans,
q('a-request','在完整对话中提出恰当请求','官员需要查看护照，接下来该说什么？',choice(['Your passports, please.','Are you Swedish?','Our cases are brown.'],'Your passports, please.','两位旅客正在等待。官员现在要请她们出示护照。'),'索要护照用Your passports, please.，不是询问国籍或介绍行李颜色。')];
unit.questions.exam=[old.questions.exam[0],old.questions.exam[1],
q('e-deny-we','根据明确事实否定本人身份猜测','两位旅客一起回答，补好回应。',fill([blank('No, ',' Swedish.',["we aren't","they aren't","we are"])],["we aren't"],'两位旅客的登记卡明确写着：Swedish ✕；Danish ✓。\n官员问：Are you Swedish?'),'本题已明确她们不是Swedish；本人一起回答用we。'),
q('e-nationality','复数主语和国籍形容词保持一致','按登记资料补好一句介绍。',fill([blank('They ',' ',['are','is','am']),blank('','.',['Dutch','Dutches','Dutchen'])],['are','Dutch'],'登记卡上两位朋友都是Dutch。这里用Dutch说明国籍，不是把它当可数名词。'),'复数they搭配are；作国籍形容词的Dutch不因多人而加s。'),
q('e-these','独立构成复数确认问句','确认这两把伞是否属于对方。',fill([blank('',' ',['Are','Is','Am']),blank('',' your umbrellas?',['these','this','it'])],['Are','these'],'两把伞就在说话人旁边。'),'两把伞用these；问句用Are。'),
q('e-colour','结合数量和回答者视角问颜色','按情境补好问答。',fill([blank('What colour ',' your coats?',['are','is','am']),blank('',' coats are grey.',['Our','We','Your'])],['are','Our'],'你问两位同伴的外套颜色。他们穿着自己的灰色外套，一起回答。'),'多件coats用are；本人一起介绍所属，用Our。'),
old.questions.exam[6],
q('e-labels','独立对比s和es','为多位朋友和两条连衣裙补标签。',fill([blank('two ','',['friends','friend','friendes']),blank('two ','',['dresses','dresss','dress'])],['friends','dresses'],'friend：朋友；dress：连衣裙。'),'friend加s；dress加es。'),
q('e-articles','独立对比元音和辅音起始词','各介绍一辆车，用a或an填空。',fill([blank('It is ',' Italian car.',['a','an']),blank('It is ',' Japanese car.',['a','an'])],['an','a'],'Italian以/ɪ/开头；Japanese以/dʒ/开头。'),'紧随词的首音不同：an Italian car；a Japanese car。'),
old.questions.exam[9],old.questions.exam[10],
q('e-y','撤去示范后对比两种y结尾','为城市和钥匙选复数标签。',fill([blank('two ','',['cities','citys','city']),blank('two ','',['keys','keies','key'])],['cities','keys'],'city：城市；key：钥匙。'),'city的y前是辅音字母，变为cities；key的y前是元音字母，直接加s。'),
q('e-o','撤去示范后按具体词形处理o','两件收音机和两个西红柿的标签怎样写？',fill([blank('two ','',['radios','radioes','radio']),blank('two ','',['tomatoes','tomatos','tomato'])],['radios','tomatoes'],'radio：收音机；tomato：西红柿。'),'radio加s；tomato加es，不能只凭o统一变化。'),
q('e-f','区分变ves和只加s','两片叶子和两处屋顶的标签怎样写？',fill([blank('two ','',['leaves','leafs','leaf']),blank('two ','',['roofs','roofes','roof'])],['leaves','roofs'],'leaf：叶子；roof：屋顶。本课采用常用标准拼写。'),'本课标准拼写leaf→leaves，roof→roofs。'),
q('e-name','区分名字与普通名词的y','旅行名单上两位同学都叫Henry，选正确记录。',choice(['two Henrys','two Henries','two Henry'],'two Henrys','Henry是两个人共同的名字，不是普通物品名称。'),'专有名字保留y，写成Henrys。'),
q('e-variants','不把合法变体误当错误','一份记录写two zeros，另一份写two zeroes，怎样核对？',choice(['两种复数写法都可以','o结尾只能加es，所以zeros一定错','o结尾只能加s，所以zeroes一定错'],'两种复数写法都可以'),'zero的这两种复数都可接受；不能只按结尾排除一种。'),
q('e-contract','理解缩写中的主语和肯否','保持意思不变，选出完整表达。',choice(['We are not tourists.','They are not tourists.','We are tourists.'],'We are not tourists.',"We're not tourists."),'We’re not表示We are not，不能改变说话人或删掉否定。'),
q('e-be','独立按I与he选be','按人物资料补好介绍。',fill([blank('I ',' a tourist.',['am','is','are']),blank('He ',' an officer.',['am','is','are'])],['am','is'],'第一句是一位旅客介绍自己；He指旁边一位男官员。'),'I用am，He用is；职业与身份信息来自资料。'),
q('e-your','不从物品数量推断听话人数','仅凭这句话，能确定听话人有几个吗？',choice(['不能，your可能指一人或多人','能，tickets是复数，所以一定有两人','能，your一定只指一人'],'不能，your可能指一人或多人','Your tickets, please.\n没有人物图，也没有说明对谁说。'),'多张车票不说明它们属于几个听话人，your的对象需要上下文。'),
q('e-owner-count','物品变多不改变已知物主','仍是小林一个人介绍自己的东西，哪句符合新情境？',choice(['These are my passports.','These are our passports.','This is my passports.'],'These are my passports.','原来一本：This is my passport.\n现在小林指着自己的两本护照，物主仍只有小林。'),'数量变为复数要改These are和passports；物主仍是本人，用my，不自动改our。'),
q('e-plural-sentence','按明确的新人数改写整句','现在你和同伴一起介绍自己，两人都是游客。',choice(['We are tourists.','We are a tourists.','We is tourists.'],'We are tourists.','原来一人自述：I am a tourist.\n现在说的是你和同伴两人。'),'多人自述用We are，tourist变复数并去掉a。')];
unit.taskSessions=Object.fromEntries(unit.reward.zones.map(z=>[z.id,'five-zones-v1']));
const previous={listen:['listen'],roles:['roles'],grammar:['reply','forms'],apply:['reply','trans'],exam:['exam']};
unit.taskPredecessors=Object.fromEntries(Object.entries(previous).map(([id,priorIds])=>[id,priorIds.flatMap(prior=>[{key:'unit1516-'+prior+'-practice/'+(old.taskSessions?.[prior]||(old.taskPredecessors?.[prior]?'v3':old.activityPredecessors?.[prior]?'v2':'v'+old.version)),questions:old.questions[prior]},...(old.taskPredecessors?.[prior]||[])]) ]));
core.unit1516=unit;if(globalThis.document?.documentElement.dataset.unit===unit.id)core.learningContext=unit;
})(globalThis.CanranCore);

// 2026-10-20 reviewed reading excerpts: presentation metadata only.
// Keep scored questions, draft signatures, reward editions and original text intact.
(function(core){
 const unit=core.unit1516,excerpts={"u1516-v1-story-friends":[3,4,5]},speakers={"officer":"海关官员","girls":"姑娘们"};
 unit.copy=unit.copy||{};unit.copy.questions=unit.copy.questions||{};
 const questions=Object.values(unit.questions).flat();
 for(const [id,indexes]of Object.entries(excerpts)){
  const question=questions.find(q=>q.id===id),existing=unit.copy.questions[id]||{};
  const lines=indexes.map(index=>{const line=unit.learning.DIALOGUE[index],name=speakers[line.person||line.who];return (name?name+': ':'')+line.text;});
  const prior=existing.material??question.display?.material;
  unit.copy.questions[id]={...existing,title:existing.title||question.display?.title||question.prompt,material:[prior,'Lesson 15',...lines].filter(Boolean).join('\n')};
 }
})(globalThis.CanranCore);

// Keep the published question set available for resuming and syncing older rounds.
globalThis.CanranCore.courseCatalog.limitRequiredQuestions(globalThis.CanranCore.unit1516, {
  grammar: [
    'u1516-five-g-regular', 'u1516-five-g-final-e',
    'u1516-five-g-es', 'u1516-five-g-y',
    'u1516-five-g-o', 'u1516-five-g-f',
    'u1516-five-g-be', 'u1516-five-g-these',
    'u1516-five-g-we-our', 'u1516-five-g-sentence-plural'
  ],
  exam: [
    'u1516-v1-exam-card', 'u1516-five-e-deny-we',
    'u1516-five-e-these', 'u1516-final-v2-our-hats',
    'u1516-five-e-labels', 'u1516-five-e-y',
    'u1516-five-e-f', 'u1516-five-e-variants',
    'u1516-five-e-your', 'u1516-five-e-plural-sentence'
  ]
});

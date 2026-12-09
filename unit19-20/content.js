(function(root){
 'use strict';
 const image=name=>'/assets/unit19-20/'+name+'.svg';
 const source='《新概念英语智慧版1》纸页38–41（PDF71–74）';
 const WORDS=[
  ['tired','累的；疲倦的','/taɪrd/'],['thirsty','口渴的','/ˈθɝːsti/'],['children','孩子们（child 的复数）','/ˈtʃɪldrən/'],['boy','男孩','/bɔɪ/'],['mum','妈妈','/mʌm/'],['ice cream','冰淇淋','/ˈaɪs ˌkriːm/'],
  ['matter','事情；本句问“怎么了？”','/ˈmæt̬ɚ/',"What's the matter?"],['sit down','坐下','/sɪt daʊn/'],['right','本句：好的；可以的','/raɪt/','all right'],['child','孩子（一个）','/tʃaɪld/'],['all right','好；没事','/ˌɑːl ˈraɪt/','Are you all right now?'],
  ['big','大的','/bɪɡ/'],['small','小的','/smɑːl/'],['open','开着的','/ˈoʊpən/'],['shut','关着的','/ʃʌt/'],['light','轻的（重量）','/laɪt/'],['heavy','重的','/ˈhevi/'],['long','长的','/lɑːŋ/'],['shoe','鞋子（一只）','/ʃuː/'],['grandfather','祖父；外祖父','/ˈɡrænfɑːðɚ/'],['grandmother','祖母；外祖母','/ˈɡrænmʌðɚ/'],
  ['clean','干净的','/kliːn/'],['dirty','脏的','/ˈdɝːt̬i/'],['hot','热的','/hɑːt/'],['cold','冷的','/koʊld/'],['fat','胖的','/fæt/'],['thin','瘦的','/θɪn/'],['old','年老的；旧的（看语境）','/oʊld/'],['young','年轻的','/jʌŋ/'],['new','新的','/nuː/'],['short','矮的；短的（看语境）','/ʃɔːrt/'],['tall','高的','/tɑːl/'],['them','他们／她们／它们','/ðem/','Look at them!'],['nice','本句：好吃的','/naɪs/','These ice creams are nice.']
 ].map(([en,cn,ph,example=''])=>({en,cn,ph,example,image:image(en.replaceAll(' ','-')),source}));
 const PEOPLE={mother:{name:'妈妈',image:image('mother')},girl:{name:'女孩',image:image('girl')},boy:{name:'男孩',image:image('boy')},children:{name:'孩子们',image:image('children')}};
 const DIALOGUE=[
  ['mother',"What's the matter, children?",'怎么啦，孩子们？'],['girl',"We're tired ...",'我们累了……'],['boy','... and thirsty, Mum.','……口也渴了，妈妈。'],
  ['mother','Sit down here.','坐在这儿吧。'],['mother','Are you all right now?','你们现在好些了吗？'],['boy',"No, we aren't.",'不，还没有。'],
  ['mother',"Look! There's an ice cream man.",'瞧！有个卖冰淇淋的。'],['mother','Two ice creams please.','请拿两份冰淇淋。'],['mother','Here you are, children.','拿着，孩子们。'],
  ['children','Thanks, Mum.','谢谢，妈妈。'],['girl','These ice creams are nice.','这些冰淇淋真好吃。'],['mother','Are you all right now?','你们现在好了吗？'],['children','Yes, we are, thank you!','是的，现在好了，谢谢你！']
 ].map(([person,text,cn],i)=>({id:'L19-D'+String(i+1).padStart(2,'0'),person,who:person==='mother'?'teacher':'student',text,cn,source:source+'；Lesson19原文'}));
 const PHRASES=[
  {en:"What's the matter?",cn:'关心对方：怎么了？',image:image('matter')},
  {en:'Sit down here.',cn:'邀请对方：坐在这里吧。',image:image('sit-down')},
  {en:'Are you all right now?',cn:'你们现在好些了吗？',image:image('all-right')},
  {en:'Look at them!',cn:'看看他们／她们／它们！具体指谁，要看前文。',image:image('them')}
 ];
 const GALLERY=[
  ['clean','干净的孩子们','clean-children'],['dirty','脏了的孩子们','dirty-children'],['hot','感到热的邮递员们','hot-postmen'],['cold','感到冷的孩子们','cold-children'],
  ['fat','胖的理发师们','fat-hairdressers'],['thin','瘦的理发师们','thin-hairdressers'],['big','大的鞋子','big-shoes'],['small','小的鞋子','small-shoes'],
  ['open','开着的店铺','open-shops'],['shut','关着的店铺','shut-shops'],['light','轻的箱子','light-cases'],['heavy','重的箱子','heavy-cases'],
  ['old','年老的人','old-people'],['young','年轻的人','young-people'],['old','旧的帽子','old-hats'],['new','新的帽子','new-hats'],
  ['short','矮的警察们','short-policemen'],['tall','高的警察们','tall-policemen'],['short','短的裤子','short-trousers'],['long','长的裤子','long-trousers']
 ].map(([adjective,cn,picture])=>({en:`They're ${adjective}.`,cn,image:image(picture),source:source+'；Lesson20图示'}));
 const model=(subject,wrong,right,picture)=>({subject,wrong,right,en:`Are ${subject} ${wrong} or ${right}? They're not ${wrong}. They're ${right}.`,cn:'',image:image(picture),source:source+'；Lesson20 Written B'});
 const MODEL_EXAMPLE=model('his shoes','dirty','clean','clean-shoes');
 const MODELS=[
  ['the children','tired','thirsty','thirsty-children'],['the postmen','cold','hot','hot-postmen'],['the hairdressers','thin','fat','fat-hairdressers'],['the shoes','small','big','big-shoes'],['the shops','shut','open','open-shops'],['his cases','heavy','light','light-cases'],['grandmother and grandfather','young','old','old-people'],['their hats','old','new','new-hats'],['the policemen','short','tall','tall-policemen'],['his trousers','short','long','long-trousers']
 ].map(row=>model(...row));
 const REFERENCE=[
  ['Those children ___ tired.','are'],['Their mother ___ tired, too.','is'],['That ice cream man ___ very busy.','is'],['His ice creams ___ very nice.','are'],["What's the matter, children? We ___ thirsty.",'are'],["What's the matter, Tim? I ___ tired.",'am']
 ].map(([prompt,answer])=>({prompt,answer,en:prompt.replace('___',answer),source:source+'；Lesson20 Written A'}));
 const q=(id,target,prompt,options,answer,explanation,hint,basis,decision,extra={})=>({id:'u1920-v1-'+id,target,prompt,options:options?.map(o=>o[0]),answer,explanation,hint,source:source+'；'+basis,decision,distractorReasons:options?Object.fromEntries(options.filter(o=>o[0]!==answer)):undefined,...extra});
 const vocab=(id,prompt,answer,wrong,basis,extra={})=>q('vocab-'+id,'理解 '+id+' 的本课含义',prompt,[[answer,''],...wrong],answer,'这里表示“'+answer+'”。','',basis,'新词或必要语境各一次，不整组重复翻译',{presentation:'vocabulary',...extra});
 const questions={
  listen:[
   vocab('tired','tired\n选出这个词的意思。','累的；疲倦的',[['口渴的','口渴是 thirsty，不是 tired。'],['年轻的','年轻是 young，描述年龄。'],['忙碌的','忙碌是 busy，不等于感到累。']],'Lesson19词表'),
   vocab('thirsty','thirsty\n选出这个词的意思。','口渴的',[['饥饿的','饥饿是 hungry，口渴是 thirsty。'],['累的','累是 tired。'],['冷的','冷是 cold。']],'Lesson19词表'),
   vocab('children','children\n选出这个词的意思。','孩子们',[['一个孩子','一个孩子是 child；children 是复数。'],['妈妈','妈妈是 mum。'],['老师们','老师们是 teachers。']],'Lesson19词表'),
   vocab('boy','boy\n选出这个词的意思。','男孩',[['女孩','女孩是 girl。'],['成年男子','成年男子是 man。'],['祖父','祖父或外祖父是 grandfather。']],'Lesson19词表'),
   vocab('mum','mum\n选出这个词的意思。','妈妈',[['爸爸','爸爸是 dad。'],['祖母','祖母或外祖母是 grandmother。'],['女孩','女孩是 girl。']],'Lesson19词表'),
   vocab('ice cream','看看图，选出英文。','ice cream',[['shoe','shoe 是鞋子，不是冰淇淋。'],['book','book 是书，不是冰淇淋。'],['passport','passport 是护照，不是冰淇淋。']],'Lesson19词表',{image:image('ice-cream'),imageAlt:'一份粉色球形甜点装在蛋卷里'}),
   vocab('matter',"What's the matter?\n这句话在问什么？",'怎么了？',[['你是谁？','你是谁用 Who are you? 来问。'],['你几岁？','年龄用 How old ...? 来问。'],['你的东西在哪？','这句话没有询问物品位置。']],'Lesson19 D01与注释'),
   vocab('sit down','sit down\n选出这个短语的意思。','坐下',[['站起来','站起来是 stand up。'],['看一看','看一看是 look。'],['再见','再见是 goodbye。']],'Lesson19词表'),
   vocab('right','Are you all right now?\n妈妈在问什么？','你们现在好些了吗？',[['你们的答案正确吗？','这里 all right 问身体状态，不问答案对错。'],['你们在右边吗？','这里的 right 不指右边。'],['你们是谁？','本句不是问身份。']],'Lesson19 D05 / D12'),
   vocab('big / small','big / small\n这两个词分别表示什么？','大的 / 小的',[['高的 / 矮的','身高高矮是 tall / short，不是大小。'],['长的 / 短的','长度长短是 long / short。'],['重的 / 轻的','重量轻重不是体积大小。']],'Lesson20词表'),
   vocab('open / shut','开着的 / 关着的\n选出对应的英文。','open / shut',[['shut / open','两个意思的顺序反了。'],['old / new','old / new 是旧的 / 新的。'],['hot / cold','hot / cold 是热的 / 冷的。']],'Lesson20词表'),
   vocab('light / heavy','箱子的重量：light / heavy\n分别表示什么？','轻的 / 重的',[['浅色的 / 深色的','light 在这里指重量，不是颜色；heavy 不表示深色。'],['小的 / 大的','大小不能直接决定轻重。'],['新的 / 旧的','新旧是 new / old。']],'Lesson20图11–12'),
   vocab('long','长的（描述裤子长度）\n选出对应的英文。','long',[['tall','tall 描述身高等竖直高度，不用于本句裤子的长度。'],['new','new 表示新的。'],['old','old 描述物品时表示旧的。']],'Lesson20词表'),
   vocab('shoe','shoe\n选出这个词的意思。','鞋子',[['裤子','裤子是 trousers。'],['帽子','帽子是 hat。'],['外套','外套是 coat。']],'Lesson20词表'),
   vocab('grandfather / grandmother','grandfather / grandmother\n分别表示哪两位亲人？','祖父或外祖父 / 祖母或外祖母',[['爸爸 / 妈妈','这是父母，不是上一辈的祖辈。'],['哥哥 / 姐姐','这是兄弟姐妹，不是祖辈。'],['叔叔 / 阿姨','这是其他长辈，不是祖父母或外祖父母。']],'Lesson20词表')
  ],
  roles:[
   q('story-thanks','从完整故事找出道谢原因','课文中，孩子们为什么向妈妈道谢？',[
    ['妈妈给了他们冰淇淋。',''],['妈妈给他们买了鞋。','课文没有买鞋这件事。'],['妈妈把帽子递给他们。','课文递给孩子们的是冰淇淋，不是帽子。']
   ],'妈妈给了他们冰淇淋。','妈妈买了冰淇淋并递给孩子们，他们说 Thanks, Mum.。','找到 Thanks, Mum. 前面发生了什么。','Lesson19读前问题与D08–D10','跨句找到原因'),
   q('story-first','区分两次同样问句的不同语境','孩子们刚坐下时，妈妈第一次问：\nAre you all right now?\n男孩怎么回答？',[
    ["No, we aren't.",''],['Yes, we are, thank you!','这是吃了冰淇淋后，第二次被问时的回答。'],['Thanks, Mum.','这是妈妈递来冰淇淋时孩子们的道谢。']
   ],"No, we aren't.",'第一次询问时，男孩说 No, we aren’t.。','只回看 Sit down here. 后面紧接的问答。','Lesson19 D04–D06','相同问句定位先后，不靠句形猜'),
   q('story-nice','在食物语境理解 nice','These ice creams are nice.\n这里的 nice 表示什么？',[
    ['好吃的',''],['友好的','形容人友好时可以用 nice；这里在说冰淇淋的味道。'],['漂亮的','这句是在夸冰淇淋好吃，不是在谈外观。']
   ],'好吃的','孩子在夸冰淇淋好吃。','看被形容的是人、外观，还是正在吃的食物。','Lesson19 D11','词义取决于搭配对象')
  ],
  observe:[
   q('old-context','区分 old 形容人和物品','Look at these hats. They’re old.\n这里的 old 表示什么？',[
    ['旧的',''],['年老的','这里形容帽子，不是人的年龄。'],['年轻的','年轻是 young，且这里说的是帽子。']
   ],'旧的','old 形容这些帽子，意思是旧的。','先找出这句话在描述什么。','Lesson20图13与15','同词的不同语境'),
   q('short-context','区分短和矮','Look at their trousers. They’re short.\n这里的 short 表示什么？',[
    ['短的',''],['矮的','这里描述裤子的长度，不是人的身高。'],['小的','小的是 small，short 在这里是长度短。']
   ],'短的','short 形容裤子时表示短。','看这句描述的是衣物长度，还是人的身高。','Lesson20图17与19','区分长度与高度'),
   q('them-context','理解 Look at them 的宾语指代','Look at these shoes. Look at them!\nthem 指什么？',[
    ['这些鞋子',''],['妈妈','前一句说的是 shoes，没有提到妈妈。'],['孩子们','前一句说的是 shoes，不是 children。']
   ],'这些鞋子','them 指前一句的 these shoes。','回看前一句请我们看的是什么。','Lesson20标题与图7–8','复数宾语回指')
  ],
  be:[
   q('be-subject','按实际主语选择 are 与 is','Those children ___ tired.\nTheir mother ___ tired, too.\n两个空依次填什么？',[
    ['are / is',''],['is / are','children 是复数，mother 是一个人，不能颠倒。'],['are / are','their 说明谁的妈妈；主语中心 mother 仍是单数。']
   ],'are / is','children 用 are；their mother 指一个妈妈，用 is。','每句说的是几个孩子，还是几位妈妈？','Lesson20 Written A1–A2','不按所属词 their 误判复数'),
   q('be-adjective','复数物品配 they，形容词不加 s','两只鞋子很干净，哪句话写对了？',[
    ["They're clean.",''],["They're cleans.",'clean 是形容词，不随复数主语加 s。'],["It's clean.",'两只鞋子在这里用 They，不是单数 It。']
   ],"They're clean.",'They 指两只鞋子；形容词 clean 保持原形。','先检查说的是一只还是两只，再看看描述状态的词有没有变化。','Lesson20 Written B例题','对比上一课名词复数，明确形容词不变')
  ],
  trans:[
   q('build-sit','组织祈使句','邀请孩子们：“坐在这里吧。”',undefined,'Sit down here.','Sit down here. 表示坐在这里。','先说动作，再说在哪里。','Lesson19 D04','祈使句，不加多余主语',{type:'order',tokens:['Sit','down','here.']}),
   q('build-care','组织关心状态的一般疑问句','问孩子们：“你们现在好些了吗？”',undefined,'Are you all right now?','Are you all right now? 用来询问当前状态。','先用疑问开头，再说你们、状态和现在。','Lesson19 D05 / D12','关心人的一般疑问句',{type:'order',tokens:['Are','you','all right','now?']}),
   q('build-clean','用缩写后的 not 否定再明确实际状态','描述鞋子：“它们不脏。它们很干净。”',undefined,"They're not dirty. They're clean.",'在 They’re 后加 not 表示否定，再说实际状态。','先说不是哪种状态，再说实际是哪种状态；留意句号。','Lesson20 Written B例题','缩写后否定，与已有 They aren’t 形式对应',{type:'order',tokens:["They're",'not','dirty.',"They're",'clean.']})
  ],
  exam:[
   q('exam-children','根据新资料同时记录肯定和否定状态','新来的孩子们说：\nWe’re tired. We aren’t thirsty.\n哪条记录符合他们说的话？',[
    ['累了；不渴',''],['累了；口渴','忽略了第二句的否定，不能照搬课文原情节。'],['不累；口渴','两句的肯定和否定都颠倒了。']
   ],'累了；不渴','第一句说累，第二句明确说不渴。','两句分开看，留意哪里有表示否定的部分。','Lesson19结构；新情境','改变原故事状态以检验理解'),
   q('exam-shoes','只记录英文已说明的两个属性','新资料：\nThese shoes are big. They aren’t new.\n哪条记录符合这两句话？',[
    ['大；不是新的',''],['小；不是新的','第一句是 big，不是 small。'],['大；很干净','原文没有说是否干净，不能添加未说明的信息。']
   ],'大；不是新的','两句话只说明鞋子大、不是新的。','分别核对大小和新旧，不添加没有说过的特点。','Lesson20结构；新资料','同一物品多属性，限制无根据推断')
  ]
 };
 const previousQuestions={exam:questions.exam.slice()};
 const activityPredecessors={exam:['exam']};
 // Coverage-driven additions; keep the two prior questions unchanged for migration.
 questions.exam.push(
  q("final-v2-care","关心状态与恰当回答","现在两位孩子都觉得好了。\n妈妈问：Are you all right now?\n他们一起回答：",[["Yes, we are, thank you!", ""], ["No, we aren't.", "与现在已经好些了不符。"], ["Yes, they are.", "两位孩子回答自己的状态应说 we。"]],"Yes, we are, thank you!","本题核对：关心状态与恰当回答。","注意当前状态，也注意是谁在回答。","综合迁移；对应本课原文、注释与偶数课练习","撤去完整答案支架，独立检查关心状态与恰当回答",{}),
  q("final-v2-be","am/is/are随主语","Tim 说：I ___ tired.\n妈妈说：The children ___ thirsty.\nTheir mother ___ tired, too.",[["am · are · is", ""], ["is · are · are", "I 用 am；mother 是单数。"], ["am · is · are", "children 复数、mother 单数，不能跟 their 猜。"]],"am · are · is","本题核对：am/is/are随主语。","逐句找到主语中心，不把 their 当成主语。","综合迁移；对应本课原文、注释与偶数课练习","撤去完整答案支架，独立检查am/is/are随主语",{}),
  q("final-v2-adjectives","复数主语后形容词不变","这些箱子很轻。哪句话写对了？",[["They're light.", ""], ["They're lights.", "形容重量的 light 不随复数加 s。"], ["It's light.", "这里说的是多个箱子。"]],"They're light.","本题核对：复数主语后形容词不变。","数量决定代词，但表示状态的形容词是否要变？","综合迁移；对应本课原文、注释与偶数课练习","撤去完整答案支架，独立检查复数主语后形容词不变",{}),
  q("final-v2-old","同一词在人与物语境中的含义","Their hats are old.\nTheir grandfather is old.\n两处 old 依次表示什么？",[["旧的 · 年老的", ""], ["年老的 · 旧的", "物品新旧和人的年龄反了。"], ["新的 · 年轻的", "与两处 old 都相反。"]],"旧的 · 年老的","本题核对：同一词在人与物语境中的含义。","每一句的对象是人，还是物品？","综合迁移；对应本课原文、注释与偶数课练习","撤去完整答案支架，独立检查同一词在人与物语境中的含义",{}),
  q("final-v2-short","身高与长度","给两张图配文字：\n高个警察们；长裤子。\n分别用哪组形容词？",[["tall · long", ""], ["long · tall", "人的身高与裤子长度搭配反了。"], ["big · heavy", "大小重量没有说明这两个特点。"]],"tall · long","本题核对：身高与长度。","分清竖直身高和物品长度。","综合迁移；对应本课原文、注释与偶数课练习","撤去完整答案支架，独立检查身高与长度",{}),
  q("final-v2-light","重量和大小是不同信息","These cases are small, but they are heavy.\n哪张记录正确？",[["箱子小，但很重。", ""], ["箱子小，所以很轻。", "小不等于轻，英文明确说 heavy。"], ["箱子大，但很重。", "第一项 small 被读错了。"]],"箱子小，但很重。","本题核对：重量和大小是不同信息。","大小和重量分开核对。","综合迁移；对应本课原文、注释与偶数课练习","撤去完整答案支架，独立检查重量和大小是不同信息",{}),
  q("final-v2-or-question","独立组织状态选择问句","问这些鞋子：“它们是脏的还是干净的？”",undefined,"Are they dirty or clean?","本题核对：独立组织状态选择问句。","先提问，再用连接词连接两种状态。","综合迁移；对应本课原文、注释与偶数课练习","撤去完整答案支架，独立检查独立组织状态选择问句",{"type": "order", "tokens": ["Are", "they", "dirty", "or", "clean?"]}),
  q("final-v2-negative","不把否定推成相反状态","The children aren’t cold.\n仅凭这句话，能确定什么？",[["孩子们不冷。", ""], ["孩子们很热。", "不冷不一定就是很热。"], ["孩子们不渴。", "没有说口渴的情况。"]],"孩子们不冷。","本题核对：不把否定推成相反状态。","没有出现的状态不要自行补上。","综合迁移；对应本课原文、注释与偶数课练习","撤去完整答案支架，独立检查不把否定推成相反状态",{}),
 );
 const stages=[
  {id:'l1',title:'公园歇一歇',activities:[['words','公园小图鉴','cards'],['listen','单词寻宝','cards']],required:['listen']},
  {id:'l2',title:'跟着故事走',activities:[['text','公园小剧场','book'],['roles','故事小侦探','people']],required:['text','roles']},
  {id:'l3',title:'仔细看一看',activities:[['phrases','关心小锦囊','speech'],['observe','词义观察员','question']],required:['observe']},
  {id:'l4',title:'把状态说清楚',activities:[['models','对比小画册','cards'],['be','句子小帮手','cards'],['trans','词块拼装台','order']],required:['be','trans']},
  {id:'l5',title:'再出发',activities:[['exam','公园小挑战','star'],['certificate','我的单元证书','star']],required:['exam']}
 ];
 const definition={id:'unit19-20',version:1,title:'冰淇淋休息站',path:'/unit19-20/',start:'learn/words',progress:{learningKey:'canran:unit19-20:learning:v1'},objects:WORDS,stages,questions,previousQuestions,activityPredecessors,
  learning:{WORDS,PEOPLE,DIALOGUE,PHRASES,GALLERY,MODELS,MODEL_EXAMPLE,REFERENCE,FEEDBACK:root.CanranCore.courseCatalog.requireCourseDefinition('lesson49').learning.FEEDBACK}};
 root.CanranCore.unit1920=definition;
 if(root.document?.documentElement.dataset.unit===definition.id)root.CanranCore.learningContext=definition;
})(globalThis);

// Task edition v4: exact prior rounds are evidence for unchanged questions only.
(function(core){
 const unit=core.unit1920;
 const revised={"observe":[{
  "id": "u1920-tasks-v4-context",
  "target": "按所描述对象解释 old 和 short",
  "prompt": "把每个短语和这里的意思配好。",
  "decision": "与先前词表不同：要结合名词判断词义，最终仍保留范围判断。",
  "hint": "",
  "source": "Lesson 20 old/short 与 hats、men、trousers 的替换练习",
  "type": "match",
  "pairs": [
    {
      "id": "1",
      "en": "old hats",
      "cn": "旧帽子"
    },
    {
      "id": "2",
      "en": "old men",
      "cn": "年老的男士"
    },
    {
      "id": "3",
      "en": "short trousers",
      "cn": "短的裤子"
    },
    {
      "id": "4",
      "en": "short men",
      "cn": "矮个男士"
    }
  ],
  "answer": "[\"1\",\"2\",\"3\",\"4\"]",
  "rightLabel": "这里的意思",
  "instruction": "点英文短语，再点它在这里的意思。",
  "distractorRationale": "old 描述物品可为旧，描述人可为年老；short 描述裤子为短、描述人为矮。不把 short trousers 偷换成新名词 shorts。"
},
unit.questions["observe"][2]],
"be":[{
  "id": "u1920-tasks-v4-be-subject",
  "target": "复数 children 与单数 mother 的 be 形式",
  "prompt": "把孩子们和妈妈的情况补完整。",
  "decision": "同一情境内的单复数对比，两个空各自作答。",
  "hint": "第一句的主语是孩子们，第二句的主语是一个人。",
  "source": "Lesson 19 tired 与复数 children；复用已学 mother 构造单复数对比",
  "type": "cloze",
  "reference": "",
  "blanks": [
    {
      "before": "Those children ",
      "after": " tired.",
      "options": [
        "are",
        "is",
        "am"
      ]
    },
    {
      "before": "Their mother ",
      "after": " tired, too.",
      "options": [
        "is",
        "are",
        "am"
      ]
    }
  ],
  "answer": "[\"are\",\"is\"]",
  "distractorReasons": {
    "are": "须根据该空所在句子的主语、位置或交际目的选择，不能从另一句照搬。",
    "is": "须根据该空所在句子的主语、位置或交际目的选择，不能从另一句照搬。",
    "am": "须根据该空所在句子的主语、位置或交际目的选择，不能从另一句照搬。"
  },
  "distractorRationale": "children 配 are；mother 配 is；am 只与 I 搭配。their 不会让后面的单数 mother 变成复数。"
},
unit.questions["be"][1]],
"exam":[unit.questions["exam"][0],
unit.questions["exam"][1],
unit.questions["exam"][2],
unit.questions["exam"][3],
unit.questions["exam"][4],
unit.questions["exam"][5],
unit.questions["exam"][6],
unit.questions["exam"][7],
unit.questions["exam"][8],
unit.questions["exam"][9],
{
  "id": "u1920-tasks-v4-exam-them",
  "target": "跨句理解 them 的回指",
  "prompt": "them 指哪一类物品？点出前面对应的词。",
  "decision": "补齐最终挑战此前只展示而未检验的宾格指代；物品语境不靠默认孩子头像。",
  "hint": "先往前找说到的东西，再读完整三句。",
  "source": "Lesson 19 Look at them 与 Lesson 20 shoes/clean 构造回指情境",
  "type": "locate",
  "fragments": [
    "Look at these ",
    {
      "value": "shoes"
    },
    ".\nLook at ",
    {
      "value": "them"
    },
    "!\nThey are ",
    {
      "value": "clean"
    },
    "."
  ],
  "options": [
    "shoes",
    "them",
    "clean"
  ],
  "answer": "shoes",
  "distractorReasons": {
    "them": "这个片段不表达题目要求的信息；需结合完整句子判断。",
    "clean": "这个片段不表达题目要求的信息；需结合完整句子判断。"
  },
  "distractorRationale": "shoes 是明确先行词；them 是待解释的指代词本身；clean 是性质。问物品对应词，不让孩子把词当作人名。"
}]};
 unit.taskPredecessors ||= {}; unit.taskSessions ||= {};
 for(const [id,items] of Object.entries(revised)){
  const priorKey='unit1920-'+id+'-practice/'+(unit.taskSessions[id]||(unit.taskPredecessors[id]?'v3':unit.activityPredecessors?.[id]?'v2':'v'+unit.version));
  const sources=[{key:priorKey,questions:unit.questions[id]},...(unit.taskPredecessors[id]||[]),...(unit.activityPredecessors?.[id]||[]).map(old=>({key:'unit1920-'+old+'-practice/v1',questions:unit.previousQuestions[old]}))];
  unit.taskPredecessors[id]=sources; unit.taskSessions[id]='tasks-v4'; unit.questions[id]=items;
 }
})(globalThis.CanranCore);

// Five-zone edition; the actual predecessor above is retained for migration.
(function(core){
'use strict';
const old=core.unit1920;core.unit1920LegacyDefinition=JSON.parse(JSON.stringify(old));
const source='课本纸38–41／PDF71–74；语法练习册纸50–54／PDF64–68';
const grammarSource='同步导学Grammar纸38–39／PDF52–53；'+source;
const unit={id:'unit19-20',version:1,mode:'classroom',contentRevision:'park-five-zones-v1',legacyEdition:'unit19-20-completion-v1',title:'冰淇淋休息站',path:'/unit19-20/',start:'learn/words',progress:old.progress,learning:{...old.learning},objects:old.objects,questions:{},
stages:[{id:'l1',title:'公园歇一歇',activities:[['words','公园小图鉴','cards'],['listen','单词寻宝','cards']],required:['listen']},{id:'l2',title:'跟着故事走',activities:[['text','公园小剧场','book'],['roles','故事小侦探','people']],required:['text','roles']},{id:'l3',title:'发现身边的事物',activities:[['grammar','语法小工坊','speech']],required:['grammar']},{id:'l4',title:'把情况说清楚',activities:[['apply','公园小帮手','heart']],required:['apply']},{id:'l5',title:'再出发',activities:[['exam','综合挑战','star'],['certificate','我的单元纪念卡','star']],required:['exam']}],
routeAliases:{'learn/phrases':'learn/grammar','learn/observe':'learn/apply','learn/be':'learn/grammar','learn/models':'learn/apply','learn/trans':'learn/apply'},
reward:{edition:'park-five-zones-v1',title:'公园观察小达人',lesson:'Lesson 19–20',scene:'/assets/unit19-20/keepsake-story-v1.webp',alt:'妈妈和两个孩子相视微笑，孩子们各拿着一份冰淇淋',color:'#738359',zones:[['listen','单词寻宝'],['roles','故事小侦探'],['grammar','语法小工坊'],['apply','公园小帮手'],['exam','综合挑战']].map(([id,title])=>({id,title}))}};
const choice=(options,answer,material='')=>({options,answer,material});
const blank=(before,after,options)=>({before,after,options});
const fill=(blanks,answers,material='')=>({type:'cloze',blanks,answer:JSON.stringify(answers),material});
const words=(tokens,slots,answer,material='')=>({type:'wordbank',language:'en',tokens,slots,answer,material});
const q=(id,target,prompt,input,explanation)=>{const{material,...fields}=input;return{id:'u1920-five-'+id,target,prompt,source,...fields,...(material?{display:{title:prompt,material}}:{}),explanation,hint:''};};
const g=(id,target,prompt,input,rule,demo)=>({...q('g-'+id,target,prompt,input,rule),source:grammarSource,workshop:{rule,...(demo?{model:{lines:demo}}:{})}});
unit.learning.WORDS=unit.objects;
unit.questions.listen=old.questions.listen;
unit.questions.roles=old.questions.roles;
unit.questions.grammar=[
g('exists','理解there be表示存在','这条记录说明了什么？',choice(['长椅旁有两个孩子。','两个孩子拥有一张长椅。','长椅旁没有孩子。'],'长椅旁有两个孩子。','There are two children by the bench.\nby the bench：在长椅旁。'),'There are说明某处有谁或什么，不表示谁拥有某物。',[['There is a cat in the park.','公园里有一只猫。there be说明某处存在什么。']]),
g('number','按单数与复数选is或are','把看到的一位妈妈和两个孩子记下来。',fill([blank('There ',' a mother in the park.',['is','are']),blank('There ',' two children in the park.',['is','are'])],['is','are']),'一个人用There is；多个人用There are。',[['There is a shop. There are two shops.','一间店用is，两间店用are。']]),
g('uncountable','不可数名词与is搭配','瓶里有一些水，补好记录。',fill([blank('There ',' some water in the bottle.',['is','are'])],['is'],'water：水；bottle：瓶子。'),'water在这里是不可数名词，用is；some不等于复数。',[['There is some juice in the glass.','杯里有一些果汁。juice是不可数名词。']]),
g('contraction','识别there is的缩写','把原句中的There is换成缩写。',choice(["There's","They're","That's"],"There's",'There is an ice cream man.\n只缩写There is这两个词。'),"There's就是There is；They’re是They are，That’s是That is。",[["There's a boy here. = There is a boy here.",'缩写不改变句子的意思。']]),
g('negative-one','单数存在句用is not否定','空袋里没有橙子，补好否定句。',fill([blank('There ',' an orange in the bag.',['is not','are not','not is'])],['is not'],'orange：橙子；bag：袋子。'),'not放在is后面；an orange是单数。',[['There is a book. → There is not a book.','is not也可以缩写成isn’t。']]),
g('negative-many','复数否定句用arent any','盒里没有鞋子，选出正确记录。',choice(["There aren't any shoes in the box.","There isn't any shoes in the box.",'There are any shoes in the box.'],"There aren't any shoes in the box.",'box：盒子；这里要说一只鞋也没有。'),'shoes是复数，用aren’t；本题的否定存在句用any。',[["There are some hats. → There aren't any hats.",'把一些帽子都没有的情况写成否定句。']]),
g('no','用no替换not a或not any','保持“完全没有”的意思，补好两句。',fill([blank('There are ',' children in the room.',['no','not','a']),blank('There is ',' juice in the bottle.',['no','not','an'])],['no','no'],'原句：There aren’t any children in the room.\nThere isn’t any juice in the bottle.\nroom：房间；juice：果汁。'),'no可以直接放在名词前；不写not children或not juice来替代这里的not any。',[['There is not an orange. → There is no orange.','no替代not a／an；no也可替代这里的not any。']]),
g('question-one','一般疑问句把is提前','想确认公园里有没有卖冰淇淋的人，拼好问句。',words(['Is','there','an','ice cream man?','There','are'],4,'Is there an ice cream man?'),'Is there…?询问有没有一个人或物，不用There is…?作为本题的普通书面问句。',[['There is a shop. → Is there a shop?','把is放到there前面，句末用问号。']]),
g('question-many','复数与不可数的一般疑问句','不知道有没有，分别询问椅子和水。',fill([blank('',' there any chairs?',['Are','Is']),blank('',' there any water?',['Are','Is'])],['Are','Is'],'chairs：椅子；water：水。'),'复数chairs用Are there；不可数water用Is there。这里是中性询问，使用any。',[['Are there any books? Is there any milk?','问复数物品用Are there，问不可数内容用Is there。']]),
g('short-answer','根据事实和数量简短回应','按现场记录完成回答。',fill([blank('Is there a shop? Yes, there ','.',['is','are']),blank('Are there any chairs? No, there ','.',["aren't","isn't"])],['is',"aren't"],'现场：有一间店，没有椅子。'),'简短回答保留there，单数配is，复数配are；Yes, there is.句尾不缩写成Yes, there’s。',[['Is there a cat? No, there isn’t.','没有猫，否定回答。'],['Are there any birds? Yes, there are.','有鸟，肯定回答。']]),
g('anything','在否定和中性询问中使用anything','盒子没有新东西；再问另一个盒子里有没有新东西。',fill([blank("There isn't ",' new in this box.',['anything','something']),blank('Is there ',' new in that box?',['anything','nothing'])],['anything','anything'],'something new：新的东西；anything new：任何新的东西。第二句不知道有没有。'),'本题否定句和中性询问用anything；不能把任何疑问句都强制改成any／anything。',[['There is something new. → There isn’t anything new.','明确说没有时，something在这里变为anything。']]),
g('who-what','分别询问某处的人和物','一个问题问谁，另一个问题问是什么。',fill([blank('',' is in the room?',['Who','What']),blank('',' is in the box?',['Who','What'])],['Who','What'],'第一句：想知道房间里的人是谁。\n第二句：想知道盒子里的物品是什么。'),'本题问人用Who，问物用What；这种问法不必保留there。',[['Who is at the door? What is in the bag?','谁在门口？袋子里有什么？']]),
g('where','询问已知人物的位置','已经知道有两个孩子，只问他们在哪里。',choice(['Where are the two children?','Who is in the park?','How many children are there?'],'Where are the two children?','记录：There are two children in the park.\n现在要问的是地点。'),'问地点用Where，the two children是复数，配are。',[['There is a cat in the room. → Where is the cat?','问这只猫在哪里，不再问有没有猫。']]),
g('quantity','区别how many和how much','一题问鞋子数量，一题问水的多少。',fill([blank('How ',' shoes are there in the box?',['many','much']),blank('How ',' water is there in the bottle?',['many','much'])],['many','much']),'可数名词复数shoes配How many…are there；不可数water配How much…is there。',[['How many books are there? How much juice is there?','即使答案只有一本，询问数量仍用books are there。']]),
...old.questions.be
];
unit.questions.apply=[...old.questions.observe,...old.questions.trans,
q('a-article','用a或an介绍看到的对象','按空后读音填好冠词。',fill([blank("There's ",' open shop.',['a','an']),blank("There's ",' postman.',['a','an'])],['an','a'],'open shop：开着的商店；postman：邮递员。'),'open以元音音素开头，用an；postman以辅音音素开头，用a。'),
q('a-many','独立组织可数数量问句','询问公园里有几个孩子。',words(['How many','children','are','there','in the park?','is'],5,'How many children are there in the park?'),'问可数数量用How many和复数名词，再接are there。'),
q('a-much','独立组织不可数数量问句','询问瓶里有多少水。',words(['How much','water','is','there','in the bottle?','are'],5,'How much water is there in the bottle?','water：水；bottle：瓶子。'),'water是不可数名词，问多少用How much…is there。')];
unit.questions.exam=[...old.questions.exam,
q('e-exists','独立理解存在与状态的信息','哪条记录与英文完全一致？',choice(['花园里有三位女士。','三位女士拥有这个花园。','花园里没有女士。'],'花园里有三位女士。','There are three women in the garden.\ngarden：花园。'),'There are说明花园里有谁，不说明花园属于谁。'),
q('e-number','独立区分可数单复数与不可数','把清单上的物品记录下来。',fill([blank('There ',' a hat on the chair.',['is','are']),blank('There ',' two bags on the floor.',['is','are']),blank('There ',' some milk in the glass.',['is','are'])],['is','are','is'],'清单：椅子上一顶帽子，地板上两个袋子，杯里一些牛奶。\nfloor：地板；milk：牛奶。'),'a hat用is，two bags用are，milk是不可数名词，用is。'),
q('e-contraction','独立展开there is缩写','这句的There’s是哪两个词的缩写？',choice(['There is','They are','There are'],'There is',"There's an open shop near the park.\nnear the park：在公园附近。"),'There’s展开为There is。'),
q('e-negation','独立构造单数与复数否定','房间里没有男孩，也没有箱子，补好记录。',fill([blank('There ',' a boy in the room.',['is not','are not']),blank('There ',' any cases in the room.',['are not','is not'])],['is not','are not']),'a boy是单数，cases是复数；not跟在相应be后面。'),
q('e-no','独立等义改写no结构','与“杯里没有水”意思相同的是哪句？',choice(['There is no water in the glass.','There is not water in the glass.','There are no water in the glass.'],'There is no water in the glass.',"There isn't any water in the glass."),'no可替代这里的not any；water按不可数使用is。'),
q('e-question','独立构造存在问句','询问有没有帽子以及有没有果汁。',fill([blank('',' there any hats?',['Are','Is']),blank('',' there any juice?',['Is','Are'])],['Are','Is'],'hats：帽子；juice：果汁。'),'复数hats用Are there；不可数juice用Is there。'),
q('e-answer','独立给出肯定与否定简答','按已核实的清单回答。',fill([blank('Are there any bags? Yes, there ','.',['are','is']),blank('Is there a book? No, there ','.',["isn't","aren't"])],['are',"isn't"],'清单：两个袋子；没有书。'),'bags是复数，用Yes, there are.；a book用No, there isn’t.。'),
q('e-anything','独立使用否定存在句anything','背包里没有新的东西，补好记录。',fill([blank("There isn't ",' new in the bag.',['anything','something'])],['anything']),'这里明确说完全没有新的东西，用anything。'),
q('e-who-what','独立区分问人和问物','给这两个回答配上合适的问题。',fill([blank('',' is at the gate?',['Who','What']),blank('',' is in the case?',['Who','What'])],['Who','What'],'第一句回答：一位邮递员。第二句回答：一双鞋子。\nat the gate：在门口；case：箱子。'),'第一句问人用Who，第二句问物用What。'),
q('e-where','独立询问单数物品的位置','只想知道这只箱子在哪里，哪句合适？',choice(['Where is the case?','What is in the case?','Is there a case?'],'Where is the case?','记录：There is a case by the bench.\nby the bench：在长椅旁。'),'Where is the case?问箱子所在的地点；另两句分别问箱内物品和有没有箱子。'),
q('e-quantity','独立区分两种数量问法','分别询问店铺的数量和果汁的多少。',fill([blank('How ',' shops are there?',['many','much']),blank('How ',' juice is there?',['many','much'])],['many','much'],'shop：商店；juice：果汁。'),'shops可数复数，用many；juice不可数，用much。'),
q('e-build','独立组织复数存在句','描述新公园：“这里有两张长椅。”',words(['There','are','two','benches','here.','is','a'],5,'There are two benches here.','bench的复数是benches。'),'two benches是复数，用There are；不同时保留a。')];
unit.taskSessions=Object.fromEntries(unit.reward.zones.map(z=>[z.id,'five-zones-v1']));
const previous={listen:['listen'],roles:['roles'],grammar:['be'],apply:['observe','trans'],exam:['exam']};
unit.taskPredecessors=Object.fromEntries(Object.entries(previous).map(([id,priorIds])=>[id,priorIds.flatMap(prior=>[{key:'unit1920-'+prior+'-practice/'+(old.taskSessions?.[prior]||(old.taskPredecessors?.[prior]?'v3':old.activityPredecessors?.[prior]?'v2':'v'+old.version)),questions:old.questions[prior]},...(old.taskPredecessors?.[prior]||[]),...(old.activityPredecessors?.[prior]||[]).map(p=>({key:'unit1920-'+p+'-practice/v1',questions:old.previousQuestions[p]}))])]));
core.unit1920=unit;if(globalThis.document?.documentElement.dataset.unit===unit.id)core.learningContext=unit;
})(globalThis.CanranCore);

// v1.53 review: preserve the existing five-star award and all unchanged rounds.
(function(core){
'use strict';const unit=core.unit1920,old=JSON.parse(JSON.stringify(unit));
core.unit1920V153PreviousDefinition=old;
unit.contentRevision='park-teaching-v153';
const blank=(before,after,options)=>({before,after,options});
const fill=(blanks,answers)=>({type:'cloze',blanks,answer:JSON.stringify(answers)});
const source='课本纸38–41／PDF71–74；同步导学Grammar纸38–39／PDF52–53';
const q=(id,target,prompt,input,explanation,material='')=>({id:'u1920-v153-'+id,target,prompt,source,...input,explanation,hint:'',...(material?{display:{title:prompt,material}}:{}),distractorRationale:'按本句主语和给定事实作答，不把their或some当作复数开关。'});
unit.questions.exam=old.questions.exam.flatMap(item=>{
 if(item.id==='u1920-v1-final-v2-be')return[
  q('e-person','独立选择I与复数children的be','Tim说自己累了，妈妈说孩子们口渴。补好两句。',fill([blank('I ',' tired.',['am','is','are']),blank('The children ',' thirsty.',['am','is','are'])],['am','are']),'I配am；复数children配are。'),
  q('e-singular-centre','不由their或some误判be的单复数','孩子们的妈妈也累了，杯里有一些牛奶。补好两句。',fill([blank('Their mother ',' tired, too.',['is','are']),blank('There ',' some milk in the glass.',['is','are'])],['is','is']),'their mother的中心词是单数mother；milk在这里是不可数名词，都用is。','mother：妈妈；milk：牛奶。这里说的是孩子们的一位妈妈。')
 ];
 if(item.id==='u1920-five-e-number')return q('e-countable','独立对照可数单数与复数的there be','把帽子和袋子的数量记录下来。',fill([blank('There ',' a hat on the chair.',['is','are']),blank('There ',' two bags on the floor.',['is','are'])],['is','are']),'一顶帽子配There is；两个袋子配There are。','清单：椅子上一顶帽子，地板上两个袋子。floor：地板。');
 if(item.id==='u1920-v1-final-v2-short')return{...item,id:item.id+'-v153',prompt:'分别描述高个警察们和长裤子，选合适的形容词。'};
 return item;
});
unit.taskSessions={...old.taskSessions,exam:'v153'};
unit.taskPredecessors={...old.taskPredecessors,exam:[{key:'unit1920-exam-practice/five-zones-v1',questions:old.questions.exam},...(old.taskPredecessors.exam||[])]};
if(globalThis.document?.documentElement.dataset.unit===unit.id)core.learningContext=unit;
})(globalThis.CanranCore);


// 2026-10-20 reviewed reading excerpts: presentation metadata only.
// Keep scored questions, draft signatures, reward editions and original text intact.
(function(core){
 const unit=core.unit1920,excerpts={"u1920-v1-story-thanks":[6,7,8,9,10],"u1920-v1-story-first":[3,4,5]},speakers={"mother":"妈妈","girl":"女孩","boy":"男孩","children":"孩子们"};
 unit.copy=unit.copy||{};unit.copy.questions=unit.copy.questions||{};
 const questions=Object.values(unit.questions).flat();
 for(const [id,indexes]of Object.entries(excerpts)){
  const question=questions.find(q=>q.id===id),existing=unit.copy.questions[id]||{};
  const lines=indexes.map(index=>{const line=unit.learning.DIALOGUE[index],name=speakers[line.person||line.who];return (name?name+': ':'')+line.text;});
  const prior=existing.material??question.display?.material;
  unit.copy.questions[id]={...existing,title:existing.title||question.display?.title||question.prompt,material:[prior,'Lesson 19',...lines].filter(Boolean).join('\n')};
 }
})(globalThis.CanranCore);

// Keep the published question set available for resuming and syncing older rounds.
globalThis.CanranCore.courseCatalog.limitRequiredQuestions(globalThis.CanranCore.unit1920, {
  listen: [
    'u1920-v1-vocab-tired', 'u1920-v1-vocab-thirsty',
    'u1920-v1-vocab-children', 'u1920-v1-vocab-boy',
    'u1920-v1-vocab-mum', 'u1920-v1-vocab-ice cream',
    'u1920-v1-vocab-matter', 'u1920-v1-vocab-sit down',
    'u1920-v1-vocab-big / small', 'u1920-v1-vocab-light / heavy'
  ],
  grammar: [
    'u1920-five-g-exists', 'u1920-five-g-number',
    'u1920-five-g-uncountable', 'u1920-five-g-negative-many',
    'u1920-five-g-no', 'u1920-five-g-question-one',
    'u1920-five-g-question-many', 'u1920-five-g-short-answer',
    'u1920-five-g-who-what', 'u1920-five-g-quantity'
  ],
  exam: [
    'u1920-v1-exam-children', 'u1920-v1-final-v2-care',
    'u1920-v153-e-person', 'u1920-v1-final-v2-light',
    'u1920-v1-final-v2-or-question', 'u1920-v1-final-v2-negative',
    'u1920-tasks-v4-exam-them', 'u1920-five-e-negation',
    'u1920-five-e-quantity', 'u1920-five-e-build'
  ]
});

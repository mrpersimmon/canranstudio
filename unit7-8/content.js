(function(root){
 'use strict';
 const image=name=>'/assets/unit7-8/'+name+'.svg',recording=name=>'unit7-8/audio/'+name+'.mp3';
 const source='《新概念英语智慧版1》纸页14–17（PDF47–50）';
 const word=(en,cn,ph,file,art,example='')=>({en,cn,ph,audio:recording(file),image:image(art),example,source});
 const WORDS=[
  word('Italian','意大利（人）的','/ɪˈtæljən/','l07-w07','italian'),
  word('keyboard operator','电脑录入员','/ˈkiːbɔːrd ˌɑːpəreɪt̬ɚ/','keyboard-operator','keyboard-operator'),
  word('engineer','工程师','/ˌendʒɪˈnɪr/','l07-w11','engineer'),
  word('policeman','男警察','/pəˈliːsmən/','l08-w01','policeman'),
  word('policewoman','女警察','/pəˈliːsˌwʊmən/','l08-w02','policewoman'),
  word('taxi driver','出租车司机','/ˈtæksi ˌdraɪvɚ/','l08-w03','taxi-driver'),
  word('air hostess','女空乘','/ˈer ˌhoʊstɪs/','l08-w04','air-hostess'),
  word('postman','男邮递员','/ˈpoʊstmən/','l08-w05','postman'),
  word('nurse','护士','/nɝːs/','l08-w06','nurse'),
  word('mechanic','机械师；修理机器的人','/məˈkænɪk/','l08-w07','mechanic'),
  word('hairdresser','理发师','/ˈherˌdresɚ/','l08-w08','hairdresser'),
  word('housewife','家庭主妇','/ˈhaʊswaɪf/','l08-w09','housewife'),
  word('milkman','男送奶员','/ˈmɪlkmən/','l08-w10','milkman'),
  word('I','我；说话的人指自己','/aɪ/','l07-w01-v2','i','I am Robert.'),
  word('am','本课与 I 连用，说明身份或情况','/æm/','l07-w02','am','I am a student.'),
  word('are','本课与 you 连用','/ɑːr/','l07-w03','are','Are you French?'),
  word('name','名字','/neɪm/','l07-w04','name',"My name’s Robert."),
  word('what','什么','/wɑːt/','l07-w05','what',"What’s your job?"),
  word('nationality','国籍','/ˌnæʃənˈælət̬i/','l07-w06','nationality'),
  word('job','工作；职业','/dʒɑːb/','l07-w08','job'),
  word('keyboard','电脑键盘','/ˈkiːbɔːrd/','l07-w09','keyboard'),
  word('operator','操作人员','/ˈɑːpəreɪt̬ɚ/','l07-w10','operator')
 ];
 const PEOPLE={robert:{name:'Robert',image:image('robert')},sophie:{name:'Sophie',image:image('sophie')}};
 const DIALOGUE=[
  ['robert','I am a new student.','我是一名新学生。'],['robert',"My name's Robert.",'我的名字叫罗伯特。'],
  ['sophie','Nice to meet you.','很高兴见到你。'],['sophie',"My name's Sophie.",'我的名字叫索菲娅。'],
  ['robert','Are you French?','你是法国人吗？'],['sophie','Yes, I am.','是的，我是。'],
  ['sophie','Are you French, too?','你也是法国人吗？'],['robert','No, I am not.','不，我不是。'],
  ['sophie','What nationality are you?','你是哪国人？'],['robert',"I'm Italian.",'我是意大利人。'],
  ['robert','Are you a teacher?','你是老师吗？'],['sophie',"No, I'm not.",'不，我不是。'],
  ['robert',"What's your job?",'你是做什么工作的？'],['sophie',"I'm a keyboard operator.",'我是电脑录入员。'],
  ['sophie',"What's your job?",'你是做什么工作的？'],['robert',"I'm an engineer.",'我是工程师。']
 ].map(([person,text,cn],i)=>({id:'L07-D'+String(i+1).padStart(2,'0'),person,who:person==='robert'?'teacher':'student',text,cn,audio:recording('l07-d'+String(i+1).padStart(2,'0')),source:source+'；Lesson7原文'}));
 // Retain recording provenance for review. The classroom page has no narration
 // player and must not consume these mappings or fall back to browser speech.
 const AUDIO=Object.fromEntries(WORDS.map(w=>[w.en,w.audio]));DIALOGUE.forEach(line=>{if(!AUDIO[line.text])AUDIO[line.text]=line.audio;});
 const PHRASES=[
  {en:"My name's Robert.",cn:'介绍自己的名字',image:image('name')},
  {en:'What nationality are you?',cn:'问对方的国籍',image:image('nationality')},
  {en:"What's your job?",cn:'问对方的职业',image:image('job')},
  {en:'Are you a teacher?',cn:'确认对方是不是老师',image:image('are')}
 ];
 const REFERENCE=[
  {en:'My name is Xiaohui. I am Chinese.',cn:'my name 用 is；I 用 am',image:image('name')},
  {en:'My name is Robert. I am a student. I am Italian.',cn:'姓名、学习身份和国籍',image:image('robert')},
  {en:'Sophie is not Italian. She is French.',cn:'Sophie 和这里的 She 都用 is',image:image('sophie')},
  {en:'Mr. Blake is my teacher. He is not French.',cn:'人名与 He 用 is；否定句不改变搭配',image:'/assets/unit5-6/blake.svg'}
 ];REFERENCE.forEach((item,i)=>{AUDIO[item.en]=recording('written-a-'+String(i+1).padStart(2,'0'));});
 const JOBS=[['policeman','he'],['policewoman','she'],['taxi driver','he'],['air hostess','she'],['postman','he'],['nurse','she'],['mechanic','he'],['hairdresser','he'],['housewife','she'],['milkman','he']].map(([job,pronoun],i)=>{
  const w=WORDS.find(w=>w.en===job),en=`I'm ${job==='air hostess'?'an':'a'} ${job}.`;AUDIO[en]=recording('l08-p'+String(i+1).padStart(2,'0'));
  return {job,pronoun,en,cn:w.cn,image:w.image};
 });
 const INTERVIEWS=[{job:'keyboard operator',pronoun:'she',image:image('sophie')},{job:'engineer',pronoun:'he',image:image('robert')},...JOBS].map((item,i)=>{
  const owner=item.pronoun==='he'?'his':'her',article=['engineer','air hostess'].includes(item.job)?'an':'a';
  const en=`What's ${owner} job? Is ${item.pronoun} ${article} ${item.job}? Yes, ${item.pronoun} is.`;
  AUDIO[en]=recording('interview-'+String(i+1).padStart(2,'0'));
  return {...item,en,cn:'图中这位人物用 '+item.pronoun+'；先问职业，再确认',source:source+'；Lesson8 Written B'};
 });
 AUDIO["I'm Italian. I'm a nurse."]=recording('challenge-record');
 const q=(id,target,prompt,options,answer,explanation,hint,basis,addition,extra={})=>({id:'u78-v1-'+id,target,prompt,options:options?.map(o=>o[0]),answer,explanation,hint,source:source+'；'+basis,decision:addition,distractorReasons:options?Object.fromEntries(options.filter(o=>o[0]!==answer)):undefined,...extra});
 const vocabulary=[
  ['meaning','Italian',['意大利（人）的','法国（人）的','德国（人）的','中国（人）的']],
  ['picture','keyboard operator',['keyboard operator','hairdresser','nurse','taxi driver']],
  ['meaning','engineer',['工程师','护士','理发师','男邮递员']],
  ['english','policeman',['policeman','policewoman','postman','milkman']],
  ['picture','policewoman',['policewoman','policeman','nurse','air hostess']],
  ['picture','taxi driver',['taxi driver','mechanic','engineer','postman']],
  ['meaning','air hostess',['女空乘','女警察','护士','家庭主妇']],
  ['english','postman',['postman','milkman','policeman','taxi driver']],
  ['picture','nurse',['nurse','hairdresser','policewoman','keyboard operator']],
  ['meaning','mechanic',['机械师；修理机器的人','工程师','理发师','电脑录入员']],
  ['picture','hairdresser',['hairdresser','nurse','mechanic','air hostess']],
  ['meaning','housewife',['家庭主妇','女空乘','女警察','电脑录入员']],
  ['english','milkman',['milkman','postman','policeman','mechanic']]
 ];
 const englishByMeaning=Object.fromEntries(WORDS.map(w=>[w.cn,w.en]));
 Object.assign(englishByMeaning,{'法国（人）的':'French','德国（人）的':'German','中国（人）的':'Chinese'});
 const questions={
  // Keep the old route for bookmarks, but use new question IDs and completion
  // signatures: a listening result cannot count as a vocabulary answer.
  listen:vocabulary.map(([kind,en,options])=>{
   const word=WORDS.find(w=>w.en===en),answer=kind==='meaning'?word.cn:en;
   const prompt=kind==='meaning'?`${en}\n选出这个词的意思。`:kind==='picture'?'看图，选出对应的职业。':`${word.cn}\n选出对应的英文。`;
   const target=kind==='meaning'?'理解词义':kind==='picture'?'看图认词':'选择英文';
   const choices=options.map(value=>[value,value===answer?'':kind==='meaning'?`${value} 对应 ${englishByMeaning[value]}；${en} 表示${word.cn}。`:`${value} 表示${WORDS.find(w=>w.en===value).cn}；这里要选 ${en}。`]);
   return q('vocab-'+en.replaceAll(' ','-'),target+' '+en,prompt,choices,answer,`${en} 表示${word.cn}。`,'','Lesson7–8 新词',target+'；本轮每个新词只考一次，不整组反向重考',{
    presentation:'vocabulary',...(kind==='picture'?{image:word.image,imageAlt:'职业人物图'}:{})
   });
  }),
  roles:[
   q('story-job','区分学习身份、国籍与职业','Robert 的哪一句话在介绍自己的职业？',[["I'm an engineer.",''],['I am a new student.','student 说明学习身份；Robert 还另说了自己的职业。'],["I'm Italian.",'Italian 说明国籍，不是职业。']],"I'm an engineer.",'engineer 是工程师；学生身份和职业可以同时成立。','找出表示工作名称的那句话。','Lesson7 D01、D10、D16','从同一个人的三个信息中识别职业'),
   q('story-teacher','理解否定回答','Sophie 是老师吗？',[["No, she isn't.",''],['Yes, she is.','Sophie 回答 No, I’m not.，不是老师。'],["No, he isn't.",'这里说的是 Sophie，用 she。']],"No, she isn't.",'她说 No, I’m not.，接着介绍自己是 keyboard operator。','回想 Are you a teacher? 后的回答。','Lesson7 D11–D14','识别否定，并在谈论她时换成 she'),
   q('story-turns','追踪对话双方','两次 “What’s your job?” 都是同一个人在问吗？',[['不同，两人各问一次',''],['是，都是 Robert','第二次由 Sophie 问 Robert。'],['是，都是 Sophie','第一次由 Robert 问 Sophie。']],'不同，两人各问一次','Robert 先问 Sophie，Sophie 再问 Robert。','看两次问句旁边的人名。','Lesson7 D13–D16','同一句话的 you 随对话对象改变')
  ],
  reply:[
   q('reply-nationality','按开放问题回答','What nationality are you?',[["I'm Italian.",''],["I'm an engineer.",'engineer 是职业；nationality 问国籍。'],["My name's Robert.",'这句介绍姓名；nationality 问国籍。']],"I'm Italian.",'nationality 问国籍；Italian 表示意大利（人）的。','想一想 nationality 在问哪一种信息。','Lesson7 D09–D10','区别姓名、国籍和职业，不重做旧选择问句'),
   q('reply-no','从 you 问到 I 答','你扮演 Robert（engineer）。对方问：\nAre you a teacher?',[["No, I'm not.",''],['Yes, I am.','人物卡是 engineer，不是 teacher。'],["No, he isn't.",'对方在问你，回答自己用 I。']],"No, I'm not.",'对方问 you，自己回答用 I；工程师不是这张卡所说的 teacher。','现在是你在回答自己的情况。','明确的角色练习情境','否定事实并转换问答人称')
  ],
  be:[
   q('be-name','区分 my name 与 I','My name ___ Robert. I ___ Italian.',[['is / am',''],['am / am','My name 的主语是 name，用 is。'],['is / is','I 后用 am。'],['am / is','My name 用 is，I 用 am。']],'is / am','My name is…；I am…，不能看到 my 就选 am。','分别找出两个空格前的主语。','Lesson8 Written A1','相邻两句的主语不同，不能整行套同一个词'),
   q('be-negative','姓名与代词的否定和肯定','Sophie ___ not Italian. She ___ French.',[['is / is',''],['am / is','Sophie 用 is，am 与 I 连用。'],['is / am','She 用 is，am 与 I 连用。']],'is / is','Sophie 和后面的 She 都指同一个人，用 is；not 只是说明否定。','两句分别在介绍谁？先找主语，再选与它搭配的 be 动词。','Lesson8 Written A2','核对否定与继续指代，完整A3留在线下和示范')
  ],
  interview:[
   q('ask-his','向别人问他的职业','你和 Sophie 聊天，想问她 Robert 是做什么工作的。',[["What's his job?",''],["What's your job?",'your 会问到 Sophie 本人。'],["What's her job?",'这里想问的是 Robert，用 his。']],"What's his job?",'向 Sophie 问 Robert 的职业，用 What’s his job?。','想问的人是 Robert，不是眼前的 Sophie。','Lesson8 Written B engineer示范；明确人物情境','从直接问你转向向别人问他'),
   q('ask-her','根据 her 对应人称并用 an','人物卡写着“她：air hostess”。\nIs ___ ___ air hostess?',[['she / an',''],['he / an','人物卡说她，用 she。'],['she / a','air 以元音开头，用 an。']],'she / an','Is she an air hostess?；根据人物卡用 she，air 前用 an。','先核对人物，再看空格后 air 的起始音。','Lesson8 Written B4','把新的人物问法与一个已教冠词对比结合，不另刷十次')
  ],
  trans:[
   q('build-direct','完整职业问答','你问对方做什么工作；对方说自己是工程师。',undefined,"What's your job? I'm an engineer.",'直接问对方用 your；对方回答自己用 I’m。','先问对方的职业，再由对方介绍自己的工作。','Lesson7 D15–D16的角色换位','撤去完整英文答案，独立组织两个说话回合',{type:'order',tokens:["What's",'your job?',"I'm",'an engineer.']}),
   q('build-confirm','谈论他并确认职业','这位男士是出租车司机。向旁人确认，再由旁人肯定回答。',undefined,'Is he a taxi driver? Yes, he is.','谈他用 Is he…?；肯定回答为 Yes, he is.。','问题从 Is he 开始，回答从 Yes 开始。','Lesson8 Written B3；人物明确','从问答卡转向独立组织第三人称确认与回答',{type:'order',tokens:['Is','he','a taxi driver?','Yes,','he is.']})
  ],
  exam:[
   q('exam-read','从英文介绍提取国籍和职业',"I'm Italian. I'm a nurse.\n为这位新朋友选一份记录。",[['意大利人；护士',''],['法国人；护士','第一句说 Italian，不是 French。'],['意大利人；工程师','第二句说 nurse，不是 engineer。']],'意大利人；护士','Italian 介绍国籍，nurse 介绍职业；这位新朋友不是课文中的 Robert。','先找国籍词，再找职业词。','新的英文阅读情境','同时核对两项信息，不从已学原文人物套答案'),
   q('exam-address','随说话对象改变问法','She is a mechanic.\n你走到她面前，想确认她的职业。',['Are you a mechanic?','Is she a mechanic?','What nationality are you?'].map((x,i)=>[x,['','这句仍是在向别人问她；现在直接问她，用 you。','nationality 问国籍，不是职业。'][i]]),'Are you a mechanic?','走到她面前直接询问，用 Are you…?；mechanic 不限定性别。','现在是问本人，还是向别人打听？','新情境明确以she介绍一位mechanic','从旁人视角回到直接交谈，改变判断条件'),
   q('exam-intro','整合姓名、职业与缩写','你扮演 Ben，职业是工程师。用缩写介绍名字和职业。',undefined,"My name's Ben. I'm an engineer.",'My name’s 是 My name is；I’m 是 I am。工程师前用 an。','名字在 My name’s 后，职业在 I’m 后。','新角色Ben，不作为课文事实','间隔后仅抽样一次缩写与搭配，不重复整组填空',{type:'order',tokens:['My',"name's",'Ben.',"I'm",'an engineer.']})
  ]
 };
 // Exact predecessors for a one-time, question-by-question draft migration.
 // Keep these definitions immutable: historical answers cannot answer a new task.
 const previousQuestions={...questions};
 questions.roles=previousQuestions.roles.slice(0,2);
 questions.reply=[previousQuestions.reply[0],...previousQuestions.be];
 questions.interview=[previousQuestions.interview[0],
  q('ask-her','向别人问她的职业','你和 Robert 聊天，想问他 Sophie 是做什么工作的。',[["What's her job?",''],["What's his job?",'这里想问的是 Sophie，用 her。'],["What's your job?",'your 会问到 Robert 本人。']],"What's her job?",'向 Robert 问 Sophie 的职业，用 What’s her job?。','想问的人是 Sophie，不是眼前的 Robert。','Lesson8 Written B keyboard operator示范；明确人物情境','更换打听的人物，区分 her、his 和 your',{id:'u78-v2-ask-her'}),
  ...previousQuestions.trans];
 // Retain the three reviewed tasks and their exact definitions. Only these
 // proven answers may migrate; the seven added judgments always start blank.
 questions.exam=[...previousQuestions.exam,
  q('exam-nationality',"组织国籍与职业问句","先问对方国籍，再问职业。",undefined,"What nationality are you? What's your job?","先用 What nationality are you? 问国籍，再用 What's your job? 问职业。","先想各自在问哪类信息，再排好两个问题。","Lesson7 D09、D13","综合复习：由分别选择回应和拼问答，转为按采访目的组织两个问题",{id:'u78-v2-exam-nationality',type:'order',tokens:['What nationality','are','you?',"What's",'your','job?']}),
  q('exam-negative','按资料作第一人称否定回答',"Sophie: I'm French. I'm not Italian.\n你扮演她，回答：Are you Italian?",[["No, I'm not.",''],['Yes, I am.','资料明确说不是意大利人，不能肯定回答。'],["No, she isn't.",'正在扮演 Sophie 回答自己，用 I，不是向别人谈论她。']],"No, I'm not.",'资料明确说明不是意大利人；回答自己的情况用 No, I’m not.。','先核对资料，再想一想现在是谁在回答。','Lesson7 肯定／否定回答；Lesson8 Written A Sophie is not Italian','综合复习：原文理解换为本人回应，国籍否定由材料明确给出',{id:'u78-v2-exam-negative'}),
  q('exam-owners','向旁人分别询问他和她的职业',"向 Ben 询问两位不在场朋友的职业。\nRobert（他）的职业：What's ___ job?\nSophie（她）的职业：What's ___ job?",[['his / her',''],['her / his','Robert 明确用他，Sophie 明确用她，两处不能交换。'],['your / your','your 会变成询问眼前 Ben 自己的职业。']],'his / her','向 Ben 打听 Robert 用 his，打听 Sophie 用 her；your 会问到 Ben 本人。','先找想了解的人，别把正在交谈的人当成询问对象。','Lesson8 Written B his／her；明示新采访情境','综合复习：同一交谈对象下对比两个被询问的人，不重复整组职业替换',{id:'u78-v2-exam-owners'}),
  q('exam-be','在介绍和问句中区分 am、is、are','把 Ben 的三句话补完整。\nI ___ an engineer.\nMy name ___ Ben.\n___ you Italian?',[['am / is / Are',''],['is / am / Are','I 用 am，My name 的主语是 name，用 is。'],['am / is / Is','问 you 用 Are。'],['am / are / Are','My name 的主语是 name，用 is。']],'am / is / Are','I am；My name is；问对方用 Are you…?。','分别找出每句真正的主语。','Lesson8 Written A 与 Lesson7 Are you…?','综合复习：并列比较 I、my name 和 you，不按相邻单词机械套用',{id:'u78-v2-exam-be'}),
  q('exam-confirm','按资料作第三人称肯定回答',"Sophie: I'm a keyboard operator.\n老师问你：Is she a keyboard operator?",[['Yes, she is.',''],['Yes, I am.','老师问的是 Sophie，不是你的职业。'],["No, she isn't.",'资料已经说明她是电脑录入员。']],'Yes, she is.','资料明确职业，老师在问 Sophie，用 Yes, she is.。','先确认事实，再看老师是在问你自己还是另一位朋友。','Lesson8 Written B keyboard operator；Lesson7 D14','综合复习：将自述转为旁人确认，与第5题的本人否定形成必要对比',{id:'u78-v2-exam-confirm'}),
  q('exam-articles','根据起始音选择 a 或 an',"两位朋友各自介绍职业：\nI'm ___ engineer.\nI'm ___ nurse.\n按顺序补完整。",[['an / a',''],['a / an','engineer 以元音音素开头用 an；nurse 以辅音音素开头用 a。'],['a / a','engineer 前用 an。'],['an / an','nurse 前用 a。']],'an / a','engineer 以元音音素开头，用 an；nurse 以辅音音素开头，用 a。','根据职业词开头的发音选择。','Lesson7 engineer 与 Lesson8 nurse 介绍句','必要对比：冠词由孩子选择，不能从完整正确词块中直接获得',{id:'u78-v2-exam-articles'}),
  q('exam-shortforms','理解三组缩写的完整形式',"My name's Ben. I'm an engineer. What's your job?\n三个缩写展开后，依次是哪一组？",[['name is / I am / What is',''],['name am / I am / What is','name’s 在本句是 name is，name 不是 I。'],['name is / I are / What is','I’m 是 I am。'],['name is / I am / What are','What’s 在本句是 What is。']],'name is / I am / What is','本课这三处分别是 name is、I am、What is；展开不改变句意。','展开后，句子的意思和主语都不改变。','Lesson7 注释的 My name’s、I’m、What’s','综合复习：核对已用过的缩写含义，不把给定缩写的排序当作理解证据',{id:'u78-v2-exam-shortforms'})
 ];
 delete questions.be;delete questions.trans;
 const activityPredecessors={roles:['roles'],reply:['reply','be'],interview:['interview','trans'],exam:['exam']};
 const stages=[
  {id:'l1',title:'采访前准备',activities:[['words','采访小图鉴','cards'],['listen','单词寻宝','cards']],required:['listen']},
  {id:'l2',title:'认识两位朋友',activities:[['text','会客角小剧场','book'],['roles','朋友资料卡','people']],required:['text','roles']},
  {id:'l3',title:'采访登记本',activities:[['phrases','采访小锦囊','speech'],['reply','填好采访记录','cards']],required:['reply']},
  {id:'l4',title:'职业采访台',activities:[['models','职业人物册','cards'],['interview','完成采访对话','people']],required:['interview']},
  {id:'l5',title:'采访小达人',activities:[['exam','采访小挑战','star'],['certificate','我的单元证书','star']],required:['exam']}
 ];
 const definition={id:'unit7-8',version:1,mode:'classroom',title:'新朋友采访站',path:'/unit7-8/',start:'learn/words',progress:{learningKey:'canran:unit7-8:learning:v1'},learning:{WORDS,PEOPLE,DIALOGUE,AUDIO,PHRASES,REFERENCE,JOBS,INTERVIEWS,FEEDBACK:root.CanranCore.courseCatalog.requireCourseDefinition('lesson49').learning.FEEDBACK},objects:WORDS,stages,questions,previousQuestions,activityPredecessors};
 root.CanranCore.unit78=definition;if(root.document?.documentElement.dataset.unit===definition.id)root.CanranCore.learningContext=definition;
})(globalThis);

// Task edition v4: exact prior rounds are evidence for unchanged questions only.
(function(core){
 const unit=core.unit78;
 const revised={"listen":[unit.questions["listen"][0],
unit.questions["listen"][1],
{
  "id": "u78-tasks-v4-jobs",
  "target": "辨认三种职业",
  "prompt": "给职业卡配对。",
  "decision": "工程师与维修技工分开；其余有辨别意义的图片和职业词保留。",
  "hint": "",
  "source": "Lesson 7–8 职业词表 engineer、mechanic、hairdresser",
  "type": "match",
  "pairs": [
    {
      "id": "1",
      "en": "engineer",
      "cn": "工程师"
    },
    {
      "id": "2",
      "en": "mechanic",
      "cn": "机械师；修理机器的人"
    },
    {
      "id": "3",
      "en": "hairdresser",
      "cn": "理发师"
    }
  ],
  "answer": "[\"1\",\"2\",\"3\"]",
  "distractorRationale": "三种职业分别匹配；其他职业释义为干扰，不依赖衣着或性别猜工作。"
},
unit.questions["listen"][3],
unit.questions["listen"][4],
unit.questions["listen"][5],
unit.questions["listen"][6],
unit.questions["listen"][7],
unit.questions["listen"][8],
unit.questions["listen"][11],
unit.questions["listen"][12]],
"reply":[unit.questions["reply"][0],
{
  "id": "u78-tasks-v4-be-name",
  "target": "name 和 I 分别搭配 is 与 am",
  "prompt": "帮 Robert 补好介绍。",
  "decision": "两个相关空独立补全；不从一整组答案中排除。",
  "hint": "分别看 name 和 I，不能两句都按同一个主语填。",
  "source": "Lesson 7 Robert 的姓名与国籍自我介绍",
  "type": "cloze",
  "reference": "",
  "blanks": [
    {
      "before": "My name ",
      "after": " Robert.",
      "options": [
        "is",
        "am",
        "are"
      ]
    },
    {
      "before": "I ",
      "after": " Italian.",
      "options": [
        "am",
        "is",
        "are"
      ]
    }
  ],
  "answer": "[\"is\",\"am\"]",
  "distractorReasons": {
    "is": "须根据该空所在句子的主语、位置或交际目的选择，不能从另一句照搬。",
    "am": "须根据该空所在句子的主语、位置或交际目的选择，不能从另一句照搬。",
    "are": "须根据该空所在句子的主语、位置或交际目的选择，不能从另一句照搬。"
  },
  "distractorRationale": "My name 的中心词为单数 name，配 is；I 配 am。are 针对不区分主语的混用。两句不是同一个主语。"
},
unit.questions["reply"][2]],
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
  "id": "u78-tasks-v4-exam-confirm-you",
  "target": "被直接询问时用 I 肯定回答",
  "prompt": "你扮演 Ben，回答面前的朋友。",
  "decision": "与现有 Are you Italian 的否定回答对照；姓名职业是新情境，不改课文事实。",
  "hint": "这次是朋友当面问 Ben，Ben 要从自己的角度回答。",
  "source": "Lesson 7 Are you…? 肯否问答；使用已学 nurse 构造 Ben 自我介绍",
  "type": "cloze",
  "reference": "Ben: I'm a nurse.",
  "blanks": [
    {
      "before": "朋友：Are you a nurse?\nBen：",
      "after": "",
      "options": [
        "Yes, I am.",
        "Yes, he is.",
        "No, I'm not."
      ]
    }
  ],
  "answer": "[\"Yes, I am.\"]",
  "distractorReasons": {
    "Yes, I am.": "须根据该空所在句子的主语、位置或交际目的选择，不能从另一句照搬。",
    "Yes, he is.": "须根据该空所在句子的主语、位置或交际目的选择，不能从另一句照搬。",
    "No, I'm not.": "须根据该空所在句子的主语、位置或交际目的选择，不能从另一句照搬。"
  },
  "distractorRationale": "资料已确认 Ben 是护士，所以答 Yes, I am.；he 把当面自答变成第三者转述，No 否定已给事实。补齐直接肯定回答，原否定题仍保留。"
}]};
 unit.taskPredecessors ||= {}; unit.taskSessions ||= {};
 for(const [id,items] of Object.entries(revised)){
  const priorKey='unit78-'+id+'-practice/'+(unit.taskSessions[id]||(unit.taskPredecessors[id]?'v3':unit.activityPredecessors?.[id]?'v2':'v'+unit.version));
  const sources=[{key:priorKey,questions:unit.questions[id]},...(unit.taskPredecessors[id]||[]),...(unit.activityPredecessors?.[id]||[]).map(old=>({key:'unit78-'+old+'-practice/v1',questions:unit.previousQuestions[old]}))];
  unit.taskPredecessors[id]=sources; unit.taskSessions[id]='tasks-v4'; unit.questions[id]=items;
 }
})(globalThis.CanranCore);

// Frozen predecessor retained for exact draft/history compatibility.
CanranCore.unit78LegacyDefinition=CanranCore.unit78;
(function(core){
'use strict';
const old=core.unit78LegacyDefinition;
const source='《新概念英语智慧版1》纸页14–17／PDF47–50';
const grammarSource='《同步导学》Grammar纸页14／PDF28；《语法练习册》纸页16–22／PDF30–36';
const unit={id:'unit7-8',version:1,mode:'classroom',contentRevision:'interview-five-zones-v1',legacyEdition:'unit7-8-completion-v1',title:'新朋友采访站',path:'/unit7-8/',start:'learn/words',progress:old.progress,
 learning:{...old.learning},objects:old.objects,questions:{},
 stages:[
 {id:'l1',title:'采访前准备',activities:[['words','采访小图鉴','cards'],['listen','单词寻宝','cards']],required:['listen']},
 {id:'l2',title:'认识两位朋友',activities:[['text','会客角小剧场','book'],['roles','故事小侦探','people']],required:['text','roles']},
 {id:'l3',title:'说清谁和谁',activities:[['grammar','语法小工坊','speech']],required:['grammar']},
 {id:'l4',title:'完成新采访',activities:[['apply','采访小帮手','cards']],required:['apply']},
 {id:'l5',title:'采访小达人',activities:[['exam','综合挑战','star'],['certificate','我的单元纪念卡','star']],required:['exam']}],
 routeAliases:{'learn/be':'learn/grammar','learn/reply':'learn/grammar','learn/phrases':'learn/grammar','learn/models':'learn/apply','learn/interview':'learn/apply','learn/trans':'learn/apply'},
 reward:{edition:'interview-five-zones-v1',title:'新朋友小记者',lesson:'Lesson 7–8',scene:'/assets/unit7-8/keepsake-story-v1.webp',alt:'Robert拿着笔记本，Sophie抬手与他交谈',color:'#876140',zones:[['listen','单词寻宝'],['roles','故事小侦探'],['grammar','语法小工坊'],['apply','采访小帮手'],['exam','综合挑战']].map(([id,title])=>({id,title}))}
};
const choice=(options,answer,extra={})=>({options,answer,...extra});
const blank=(before,after,options)=>({before,after,options});
const fill=(blanks,answers,reference)=>({type:'cloze',blanks,answer:JSON.stringify(answers),...(reference?{reference}:{})});
const bank=(tokens,answer,slots,suffix='.')=>({type:'wordbank',tokens,answer,slots,suffix});
const match=pairs=>({type:'match',pairs:pairs.map(([en,cn],i)=>({id:String(i+1),en,cn})),answer:JSON.stringify(pairs.map((_,i)=>String(i+1)))});
const q=(id,target,prompt,input,explanation,hint='')=>({id:'u78-five-'+id,target,prompt,source,...input,explanation,hint});
const g=(id,target,prompt,input,rule,demo)=>({...q('g-'+id,target,prompt,input,rule,'先找说话人、谈论的人和句中的位置。'),source:grammarSource,workshop:{rule,...(demo?{model:{lines:demo}}:{})}});
// Identical questions retain their original ids and active drafts. This is
// learning continuity only: a predecessor round never claims a new star.
unit.questions.listen=old.questions.listen;
unit.questions.roles=[...old.questions.roles,
 q('r-identities','区分学习身份和职业','Robert的两句话说明什么？',choice(['他既是新学生，也是一名工程师','他先说错了，后来改成工程师','他已经不再是学生'], '他既是新学生，也是一名工程师',{reference:'I am a new student.\nI\'m an engineer.'}),'两种身份可以同时存在；原文没有说他离开学校。'),
 q('r-turns','追踪两次相同问句的说话人','两次 What’s your job? 是谁问谁？',choice(['两人各问对方一次','只有Robert在问','只有Sophie在问'],'两人各问对方一次',{reference:"Robert: What's your job?\nSophie: I'm a keyboard operator.\nSophie: What's your job?\nRobert: I'm an engineer."}),'相同问句出自不同说话人，回答中的I也指不同的人。')];
unit.questions.grammar=[
 {...old.questions.reply[1],workshop:{rule:'I后用am；My name的主语是name，用is。',model:{lines:[['My name is May. I am a nurse.','名字用is，介绍自己用am。']]}}},
 g('subject','主格用于主语','Ben在介绍另一位男士，选合适的代词。',fill([blank('',' is a mechanic.',['He','Him','His'])],['He'],'The man is Tom. Ben is talking about Tom.'),'作主语用He；不是Him，也不是表示所属的His。',[['She is a teacher.','这句在说她是谁，She是主语。']]),
 g('object','meet后的宾格','你刚认识May，向旁人说很高兴认识她。',fill([blank('Nice to meet ','.',['her','she','he'])],['her'],'May is a new friend. May uses she/her.'),'meet后用宾格her。',[['Nice to meet him.','认识他，meet后用him。']]),
 g('forms','主宾格形式对应','把同一人称的两种形式连起来。',match([['I','me'],['he','him'],['she','her'],['they','them']]),'形式随句中位置变化；you和it的两种形式相同。'),
 g('we','说话人所在群体','你和朋友一起介绍自己，补全句子。',fill([blank('',' are new students.',['We','Us','They'])],['We'],'You and your friend are introducing yourselves together.'),'包括说话人的我们，作主语用We。',[['They are friends.','谈论他们，作主语用They。']]),
 g('us','宾格us','你和朋友对老师说：很高兴您认识我们。',fill([blank('Nice to meet ','.',['us','we','they'])],['us'],'The teacher says: Nice to meet both of you.\nComplete the teacher’s words about you and your friend.'),'老师说认识我们，对应宾格us。'),
 g('same-form','you不分单复数','把两种情境中的问句补完整。',fill([blank('一位新同学：Are ',' a student?',['you','we','they']),blank('一组新同学：Are ',' students?',['you','we','they'])],['you','you'],'You speak directly to one new student, then to a group of new students.'),'当面问一人或一组人都可以用you，不把are限定为复数。'),
 g('it','it的指代','这是一台电脑键盘，用代词接着说。',fill([blank('',' is a keyboard.',['It','He','Him'])],['It'],'This object is a keyboard.'),'谈论这个物品用It；it的主格和宾格形式相同。'),
 g('what','按信息选择问句','想知道对方的国籍，选哪个问句？',choice(["What nationality are you?","What's your name?","What's your job?"],'What nationality are you?'),'nationality问国籍，name问名字，job问职业。',[['What’s your name? — My name’s May.','问名字，答名字。']]),
 g('short','缩写与主语','把这一处缩写展开，意思不变。',fill([blank('What’s your job? → What ',' your job?',['is','are','am'])],['is']),'本句What’s是What is的缩写。',[['I’m a student. → I am a student.','缩写展开后，含义不变。']]),
 g('negative','本人否定回应','你扮演May，按资料回答朋友。',choice(["No, I'm not.",'Yes, I am.',"No, she isn't."],"No, I'm not.",{reference:'May: I am a nurse. I am not a teacher.\nFriend: Are you a teacher?'}),'当面回答自己的情况用I；否定事实回答No。'),
 g('positive','本人肯定回应','你扮演Tom，按资料回答朋友。',choice(['Yes, I am.',"No, I'm not.",'Yes, he is.'],'Yes, I am.',{reference:'Tom: I am an engineer.\nFriend: Are you an engineer?'}),'事实相符，用Yes；回答自己仍用I。'),
 g('ownership','人称和所属不同','向Ben打听May的职业，补好问句。',fill([blank("What's ",' job?',['her','she','your'])],['her'],'You are talking to Ben about May (she/her), who is not here.'),'job前的her表示她的；不是主语she，也不是问Ben本人的your。'),
 g('article','按起始音选冠词','补全两位朋友的职业介绍。',fill([blank('I’m ',' engineer.',['a','an']),blank('I’m ',' mechanic.',['a','an'])],['an','a']),'engineer以元音音素开头用an；mechanic以辅音音素开头用a。')
];
// Natural learner wording: the teacher addresses the pair, then they report it.
unit.questions.grammar[5].prompt='你和同伴想从人群中经过，礼貌地为你们两人打招呼。';
unit.questions.grammar[5].reference='你代表自己和同伴说：“劳驾，让我们过去一下。”';
unit.questions.grammar[5].blanks=[blank('Excuse ', '.',['us','we','they'])];
unit.questions.grammar[5].explanation='这里包括你和同伴，excuse后用宾格us。';
unit.questions.grammar[5].workshop={rule:'包括说话人的我们，作主语用we；excuse后用us。',model:{lines:[['Excuse me.','一个人说劳驾，用me。']]}};
unit.questions.apply=[...old.questions.interview,
 q('a-subject-object','在介绍中切换主宾格','你和May介绍自己，再礼貌地请别人让你们两人经过。',fill([blank('',' are students.',['We','Us','Them']),blank('Excuse ','.',['us','we','they'])],['We','us'],'你代表自己和May说：“我们是学生。劳驾，让我们过去一下。”'),'同一组人，作主语用We，excuse后用us。'),
 q('a-purpose','按采访目的组织问句','已经知道名字和国籍，现在只问职业。',bank(["What's",'your','job','name','nationality'],"What's your job",3,'?'),'job问职业，不重复已知的姓名或国籍。')];
unit.questions.exam=[...old.questions.exam];
// Replace three-position bundles with actual individual selections, at most two blanks.
unit.questions.exam[5]=q('e-owner','分别确认被谈论的人','向Ben打听两位不在场朋友的职业。',fill([blank('Robert（他）：What’s ',' job?',['his','her','your']),blank('Sophie（她）：What’s ',' job?',['his','her','your'])],['his','her'],'You are talking to Ben. Robert and Sophie are not here.'),'问Robert用his；问Sophie用her。');
unit.questions.exam[6]=q('e-be','主语决定be形式','补好Ben的自我介绍。',fill([blank('I ',' an engineer.',['am','is','are']),blank('My name ',' Ben.',['am','is','are'])],['am','is']),'I am；My name is。');
unit.questions.exam[8]=q('e-article','独立选择a/an','两人各自介绍职业，补好冠词。',fill([blank('I’m ',' engineer.',['a','an']),blank('I’m ',' nurse.',['a','an'])],['an','a']),'根据起始音选择an或a。');
unit.questions.exam[9]=q('e-short','理解缩写含义','把三处缩写与完整形式连起来。',match([["name’s（My name’s Ben.）",'name is'],["I’m（I’m a nurse.）",'I am'],["What’s（What’s your job?）",'What is']]),'这三处展开后都保持原句意思。');
unit.questions.exam.push(
 q('e-pronouns','在新情境区分主宾格','按人物关系补好介绍和问候。',fill([blank('',' is a nurse.',['She','Her','Him']),blank('Nice to meet ','.',['her','she','he'])],['She','her'],'Ann uses she/her. You tell Ben that Ann is a nurse, then say it is nice to meet Ann.'),'作主语用She，meet后用her。'),
 q('e-group','说话人与被谈论群体','你和朋友看着另外两位学生，谈论他们。',fill([blank('',' are students.',['They','We','Them']),blank('Nice to meet ','.',['them','they','us'])],['They','them'],'You and May are talking about Ben and Tom, two other students.'),'他们是They；认识他们用meet them。'),
 q('e-you','当面确认职业的be形式','你走到一位工程师面前，确认职业。',fill([blank('',' you an engineer?',['Are','Is','Am'])],['Are']),'you作主语时用are；一位听者也一样。'),
 q('e-me','保留导学的日常身份回应','门外的你回答朋友“是谁？”，选本课日常回应。',choice(["It's me.","Me is a nurse.","I are here."],"It's me.",{reference:'Your friend asks: Who is it?\nYou identify yourself.'}),'It’s me是常见日常回应；不能把宾格只能作动词宾语当成绝对规则。')
);
unit.taskSessions=Object.fromEntries(unit.reward.zones.map(z=>[z.id,'five-zones-v1']));
const previous={listen:'listen',roles:'roles',grammar:'reply',apply:'interview',exam:'exam'};
unit.taskPredecessors=Object.fromEntries(Object.entries(previous).map(([id,prior])=>[id,[{key:'unit78-'+prior+'-practice/'+(old.taskSessions?.[prior]||(old.taskPredecessors?.[prior]?'v3':old.activityPredecessors?.[prior]?'v2':'v'+old.version)),questions:old.questions[prior]},...(old.taskPredecessors?.[prior]||[])]]));
unit.learning.PRONOUNS=[['I','me'],['we','us'],['you（单数／复数）','you'],['he','him'],['she','her'],['it','it'],['they','them']];
unit.learning.WRITING_A=['My name ___ Robert. I ___ a student. I ___ Italian.','Sophie ___ not Italian. She ___ French.','Mr. Blake ___ my teacher. He ___ not French.'];
// The generic runner consumes display.material for all question types.
for(const qs of Object.values(unit.questions))for(const item of qs)if(item.id.startsWith('u78-five-')&&item.reference){item.display={title:item.prompt,material:item.reference};delete item.reference;}
core.unit78=unit;
if(globalThis.document?.documentElement.dataset.unit===unit.id)core.learningContext=unit;
})(globalThis.CanranCore);

// 2026-10-20 reviewed reading excerpts: presentation metadata only.
// Keep scored questions, draft signatures, reward editions and original text intact.
(function(core){
 const unit=core.unit78,excerpts={"u78-v1-story-teacher":[10,11,12,13]},speakers={"robert":"Robert","sophie":"Sophie"};
 unit.copy=unit.copy||{};unit.copy.questions=unit.copy.questions||{};
 const questions=Object.values(unit.questions).flat();
 for(const [id,indexes]of Object.entries(excerpts)){
  const question=questions.find(q=>q.id===id),existing=unit.copy.questions[id]||{};
  const lines=indexes.map(index=>{const line=unit.learning.DIALOGUE[index],name=speakers[line.person||line.who];return (name?name+': ':'')+line.text;});
  const prior=existing.material??question.display?.material;
  unit.copy.questions[id]={...existing,title:existing.title||question.display?.title||question.prompt,material:[prior,'Lesson 7',...lines].filter(Boolean).join('\n')};
 }
})(globalThis.CanranCore);

// Keep the published question set available for resuming and syncing older rounds.
globalThis.CanranCore.courseCatalog.limitRequiredQuestions(globalThis.CanranCore.unit78, {
  listen: [
    'u78-v1-vocab-Italian', 'u78-v1-vocab-keyboard-operator',
    'u78-tasks-v4-jobs', 'u78-v1-vocab-policeman',
    'u78-v1-vocab-policewoman', 'u78-v1-vocab-taxi-driver',
    'u78-v1-vocab-air-hostess', 'u78-v1-vocab-postman',
    'u78-v1-vocab-nurse', 'u78-v1-vocab-housewife'
  ],
  grammar: [
    'u78-tasks-v4-be-name', 'u78-five-g-subject',
    'u78-five-g-object', 'u78-five-g-forms',
    'u78-five-g-same-form', 'u78-five-g-it',
    'u78-five-g-what', 'u78-five-g-negative',
    'u78-five-g-ownership', 'u78-five-g-article'
  ],
  exam: [
    'u78-v1-exam-read', 'u78-v1-exam-address',
    'u78-v2-exam-nationality', 'u78-v2-exam-negative',
    'u78-five-e-owner', 'u78-five-e-article',
    'u78-five-e-short', 'u78-tasks-v4-exam-confirm-you',
    'u78-five-e-pronouns', 'u78-five-e-me'
  ]
});

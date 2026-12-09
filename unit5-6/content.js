(function (root) {
  'use strict';
  const image = name => '/assets/unit5-6/' + name + '.svg';
  const recordingRevisions = { 'l05-w01': 'l05-w01-v2', 'l05-d12': 'l05-d12-v2' };
  const recording = name => 'unit5-6/audio/' + (recordingRevisions[name] || name) + '.mp3';
  const source = '《新概念英语智慧版1》纸页 10–13（PDF 43–46），按原文或题目明示条件';
  const word = (en, cn, ph, audio, art, example = '') => ({ en, cn, ph, audio: recording(audio), image: image(art), example, source });
  const WORDS = [
    word('French','法国（人）的','/frentʃ/','l05-w07','french'),
    word('German','德国（人）的','/ˈdʒɝːmən/','l05-w08','german'),
    word('Japanese','日本（人）的','/ˌdʒæpəˈniːz/','l05-w11','japanese'),
    word('South Korean','韩国（人）的','/ˌsaʊθ kəˈriːən/','l05-w12','south-korean'),
    word('Chinese','中国（人）的','/tʃaɪˈniːz/','l05-w13','chinese'),
    word('Swedish','瑞典（人）的','/ˈswiːdɪʃ/','l06-w02','swedish'),
    word('English','英格兰的；本课介绍汽车品牌','/ˈɪŋɡlɪʃ/','l06-w03','english'),
    word('American','美国（人）的','/əˈmerɪkən/','l06-w04','american'),
    word('student','学生','/ˈstuːdənt/','l05-w06','student'),
    word('Mr.','先生；放在姓氏或姓名前','/ˈmɪstɚ/','l05-w01','blake','Mr. Blake'),
    word('Miss','小姐；本课对 Sophie 的称呼','/mɪs/','l05-w04','sophie','Miss Sophie Dupont'),
    word('morning','早晨','/ˈmɔːrnɪŋ/','l05-w03','morning'),
    word('good','好的；Good morning. 表示早上好','/ɡʊd/','l05-w02','morning'),
    word('new','新的；a new student 是新同学','/nuː/','l05-w05','new'),
    word('nice','美好的；在见面语中表达高兴','/naɪs/','l05-w09','meet'),
    word('meet','结识；见到','/miːt/','l05-w10','meet'),
    word('too','也；前后有相同情况','/tuː/','l05-w14','too'),
    word('make','品牌；本课是名词','/meɪk/','l06-w01','make'),
    word('Volvo','沃尔沃','/ˈvɑːlvoʊ/','l06-w05','volvo'),
    word('Peugeot','标致','/pɜːˈʒoʊ/','l06-w06','peugeot'),
    word('Mercedes','梅赛德斯','/mɚˈseɪdiːz/','l06-w07','mercedes'),
    word('Toyota','丰田','/tɔɪˈjoʊt̬ə/','l06-w08','toyota'),
    word('Ford','福特','/fɔːrd/','l06-w09','ford'),
    word('Mini','迷你','/ˈmɪni/','l06-w10','mini')
  ];
  const PEOPLE = {
    blake:{name:'Mr. Blake',cn:'布莱克老师',image:image('blake')},
    students:{name:'Students',cn:'同学们',image:image('students')},
    sophie:{name:'Sophie',cn:'索菲娅',image:image('sophie')},
    hans:{name:'Hans',cn:'汉斯',image:image('hans')},
    naoko:{name:'Naoko',cn:'直子',image:image('naoko')},
    chang:{name:'Chang-woo',cn:'昌宇',image:image('chang')},
    luming:{name:'Luming',cn:'鲁明',image:image('luming')},
    xiaohui:{name:'Xiaohui',cn:'晓惠',image:image('xiaohui')}
  };
  const DIALOGUE = [
    ['blake','students','Good morning.','早上好。'],
    ['students','students','Good morning, Mr. Blake.','早上好，布莱克老师。'],
    ['blake','sophie','This is Miss Sophie Dupont.','这位是索菲娅·杜邦小姐。'],
    ['blake','sophie','Sophie is a new student.','索菲娅是一位新同学。'],
    ['blake','sophie','She is French.','她是法国人。'],
    ['blake','hans','Sophie, this is Hans.','索菲娅，这位是汉斯。'],
    ['blake','hans','He is German.','他是德国人。'],
    ['hans','hans','Nice to meet you.','很高兴见到你。'],
    ['blake','naoko','And this is Naoko.','这位是直子。'],
    ['blake','naoko',"She's Japanese.",'她是日本人。'],
    ['naoko','naoko','Nice to meet you.','很高兴见到你。'],
    ['blake','chang','And this is Chang-woo.','这位是昌宇。'],
    ['blake','chang',"He's South Korean.",'他是韩国人。'],
    ['chang','chang','Nice to meet you.','很高兴见到你。'],
    ['blake','luming','And this is Luming.','这位是鲁明。'],
    ['blake','luming',"He's Chinese.",'他是中国人。'],
    ['luming','luming','Nice to meet you.','很高兴见到你。'],
    ['blake','xiaohui','And this is Xiaohui.','这位是晓惠。'],
    ['blake','xiaohui',"She's Chinese, too.",'她也是中国人。'],
    ['xiaohui','xiaohui','Nice to meet you.','很高兴见到你。']
  ].map(([person,focus,text,cn],i)=>({id:'L05-D'+String(i+1).padStart(2,'0'), who:person==='blake'?'teacher':'student',person,focus,text,cn,audio:recording('l05-d'+String(i+1).padStart(2,'0')),source:'Lesson 5 纸页 10'}));
  const AUDIO = Object.fromEntries(WORDS.map(w=>[w.en,w.audio]));
  DIALOGUE.forEach(line=>{if(!AUDIO[line.text])AUDIO[line.text]=line.audio;});
  const CARS = [['Volvo','Swedish','沃尔沃 · 瑞典'],['Peugeot','French','标致 · 法国'],['Mercedes','German','梅赛德斯 · 德国'],['Toyota','Japanese','丰田 · 日本'],['Mini','English','迷你 · 英格兰'],['Ford','American','福特 · 美国']].map(([make,nationality,cn],i)=>{
    const en=`It's a ${make}. (${nationality})`; AUDIO[en]=recording('l06-p'+String(i+1).padStart(2,'0'));
    return {en,cn,make,nationality,image:image(make.toLowerCase())};
  });
  const modelRows = [
    ['Sophie','she','French','Swedish','sophie'],['Volvo','it','Swedish','French','volvo'],
    ['Naoko','she','Japanese','German','naoko'],['Peugeot','it','French','German','peugeot'],
    ['Hans','he','German','French','hans'],['Xiaohui','she','Chinese','Japanese','xiaohui'],
    ['Mini','it','English','American','mini'],['Chang-woo','he','South Korean','Japanese','chang'],
    ['Luming','he','Chinese','English','luming'],['Mercedes','it','German','French','mercedes'],
    ['Toyota','it','Japanese','Chinese','toyota'],['Ford','it','American','English','ford']
  ];
  const CHOICE_MODELS = modelRows.map(([name,pronoun,right,wrong,art],i)=>{
    const noun=pronoun==='it'?'car':'student', cap=pronoun[0].toUpperCase()+pronoun.slice(1);
    const phrase=nationality=>(['English','American'].includes(nationality)?'an ':'a ')+nationality+' '+noun;
    const question=`Is ${pronoun} ${phrase(right)} or ${phrase(wrong)}?`;
    const answer=`${cap} isn't ${phrase(wrong)}. ${cap}'s ${phrase(right)}.`;
    AUDIO[question]=recording('model-'+String(i+1).padStart(2,'0')+'-q');AUDIO[answer]=recording('model-'+String(i+1).padStart(2,'0')+'-a');
    return {name,pronoun,right,wrong,image:image(art),question,answer,source:'Lesson 6 Written B：纸页 13'};
  });
  const REFERENCE = [
    {en:"Alice is a student. She isn't German. She is French.",cn:'女同学 Alice：用 she 继续说她',image:image('student'),file:'reference-alice'},
    {en:'This is her car. It is a French car.',cn:'这是她的汽车；说汽车用 it',image:image('peugeot'),file:'reference-her-car'},
    {en:"Hans is a student. He isn't French. He is German.",cn:'Hans：课文用 he 说他',image:image('hans'),file:'reference-hans'},
    {en:'This is his car. It is a German car.',cn:'这是他的汽车；说汽车仍用 it',image:image('mercedes'),file:'reference-his-car'}
  ];
  REFERENCE.forEach(item=>{AUDIO[item.en]=recording(item.file);});
  AUDIO['What make is it?']=recording('what-make');
  AUDIO['This is her car. It is French.']=recording('challenge-car');
  const PHRASES=[
    {en:'Good morning.',cn:'早晨见面，问一声好',image:image('morning')},
    {en:'Nice to meet you.',cn:'初次见面，表达高兴',image:image('meet')},
    {en:'This is Miss Sophie Dupont.',cn:'把一位新朋友介绍给大家',image:image('sophie')},
    {en:"She's Chinese, too.",cn:'她也是中国人：与前面的 Luming 相同',image:image('too')}
  ];
  const question=(id,target,prompt,options,answer,explanation,hint='',extra={})=>({id:'u56-v1-'+id,target,prompt,options,answer,explanation,hint,source,...extra});
  const pictureOptions=Object.fromEntries(WORDS.map(w=>[w.en,w.image]));
  const listenWords=['French','German','Japanese','South Korean','Chinese','Swedish','English','American','student'];
  const previousQuestions={
    listen:listenWords.map((en,i)=>{const other=listenWords.filter(v=>v!==en);return question('hear-'+i,'听辨 '+en,'听一听，选出单词。',[en,other[i%8],other[(i+3)%8],other[(i+5)%8]],en,'再听一次，选出对应的词。','',{audioText:en,optionImages:pictureOptions});}),
    roles:[
      question('story-new','找出新同学','故事里，谁是新来的同学？',['Sophie','Mr. Blake','Hans'],'Sophie','老师说“Sophie is a new student.”。','回想 new student 前面的名字。',{optionImages:{Sophie:image('sophie'),'Mr. Blake':image('blake'),Hans:image('hans')}}),
      question('story-chang','核对国籍事实','Chang-woo 是中国人吗？',['不是，他是韩国人','是，他是中国人','不是，他是日本人'],'不是，他是韩国人','老师说“He’s South Korean.”，没有说他是中国人。','回想老师介绍 Chang-woo 的那句话。'),
      question('story-too','结合前文理解 too','老师说“She’s Chinese, too.”。谁和 Xiaohui 一样是中国人？',['Luming','Hans','Naoko'],'Luming','前面刚介绍 Luming：“He’s Chinese.”，too 表示 Xiaohui 也是中国人。','向前回想 Chinese 还介绍了谁。',{optionImages:{Luming:image('luming'),Hans:image('hans'),Naoko:image('naoko')}}),
      question('story-meet','初次见面的回应','Hans 初次见到 Sophie 时说什么？',['Nice to meet you.','Good morning, Mr. Blake.','Pardon?'],'Nice to meet you.','Nice to meet you. 用于初次见面；Hans 这样向 Sophie 问好。','这时是在认识一位新朋友。')
    ],
    refer:[
      question('refer-she','同一人物前后指代','Alice 是一位女同学。\nAlice is a student. ___ isn’t German. ___ is French.\n两处都选哪个词？',['She','He','It'],'She','这里两句都继续说女同学 Alice，用 She；不是在说她的汽车。','先看这两句继续介绍的是谁。'),
      question('refer-he','延续课文中的人物指代','Hans is a student. ___ is German.',['He','She','It'],'He','课文介绍 Hans 用 He is German.，这里仍用 He。','回想课文中老师怎样继续介绍 Hans。'),
      question('refer-it','从所属人物切换到物品','This is her car. ___ is a French car.',['It','She','He'],'It','her car 是“她的汽车”；接着说汽车用 It，不能因为 her 就选 She。','继续介绍的是主人，还是汽车？')
    ],
    articles:[
      question('article-a','辅音开头的名词短语',"She's ___ French student.",['a','an','不填'],'a','a French student 表示一位法国学生；紧接着的 French 以辅音 /f/ 开头。','student 前有 French；先听 French 的开头。'),
      question('article-an','元音开头的名词短语',"It's ___ English car.",['an','a','不填'],'an','an English car；紧接着的 English 以元音 /ɪ/ 开头，不是看后面的 car。','看紧接空格的 English。'),
      question('article-none','国籍形容词直接作表语','She is ___ French.',['不填','a','an'],'不填','She is French. 已经完整。这里 French 是形容词，后面没有 student，不加 a 或 an。','比较 French 与 a French student。')
    ],
    choice:[
      question('choice-student','明确回答选择问句','Naoko is Japanese.\nIs she a Japanese student or a German student?',['She’s a Japanese student.','Yes, she is.','He’s a Japanese student.'],'She’s a Japanese student.','or 给出两种选择，要说明是哪一种；本题说 Naoko 是日本人，用 She。','要说明选 Japanese 还是 German，不能只说 Yes。'),
      question('choice-make','区分汽车品牌与国别','这辆车的标牌是 Volvo。\nWhat make is it?',["It's a Volvo.","It's Swedish.",'He is German.'],"It's a Volvo.",'make 在这里问品牌，用 It’s a Volvo.；Swedish 说明国别，不是品牌名。','先分清是在问品牌，还是国别。',{image:image('volvo'),imageAlt:'标牌为 Volvo 的汽车'})
    ],
    trans:[
      question('build-question','组织选择问句','想问这位女同学是日本学生还是德国学生。用词块问一问。',undefined,'Is she a Japanese student or a German student?','Is 放在句首，用 or 连接两种选择。','从 Is she 开始，中间用 or。',{type:'order',tokens:['Is','she','a Japanese student','or','a German student?']}),
      question('build-correction','否定后说明正确情况','Mini 的介绍写着 English。用词块说明：不是美国品牌汽车，是英格兰品牌汽车。',undefined,"It isn't an American car. It's an English car.",'先否定 American，再说明 English；汽车用 It，American 和 English 前都用 an。','先说 It isn’t，再用 It’s 说明正确情况。',{type:'order',tokens:['It',"isn't",'an American car.',"It's",'an English car.']})
    ],
    exam:[
      question('exam-hear','在完整录音中追踪指代','听一听，法国的是什么？',['汽车','汽车的女主人','两者都是'],'汽车','It 指前面的 car；这两句话没有说明主人的国籍。','',{audioText:'This is her car. It is French.'}),
      question('exam-two','分别记录人物与汽车信息',"Hans is German. This is his car. It's a Japanese car.\n哪份记录符合？",['Hans 是德国人；汽车是日本品牌','Hans 和汽车都是德国的','Hans 是日本人；汽车是德国品牌'],'Hans 是德国人；汽车是日本品牌','German 介绍 Hans，Japanese 介绍他的汽车；两个对象分别记录。','先分清哪句话说人，哪句话说车。'),
      question('exam-intro','组合问候和人物介绍','早晨向班里介绍 Hans。用词块问好，再介绍他是一位德国学生。',undefined,"Good morning. This is Hans. He's a German student.",'先问候，再用 This is 介绍 Hans，最后用 He’s a German student. 继续说他。','问候在前，人物名字在介绍中，He’s 在后。',{type:'order',tokens:['Good morning.','This is','Hans.',"He's",'a German','student.']}),
      question('exam-known','只根据已知英语材料判断','老师只说：“This is a new student.”\n现在可以确定什么？',['这是一位新同学','这是一位法国同学','这是一位德国同学'],'这是一位新同学','new student 说明是新同学；没有介绍国籍，不能猜成 French 或 German。','只记录这句话实际告诉你的信息。')
    ]
  };
  for(const [activity,items] of Object.entries(previousQuestions)) for(const q of items){
    q.source+=(activity==='roles'?'；Lesson 5 原文理解':'；改编练习条件，不新增原文事实');
    if(q.options)q.distractorReasons=Object.fromEntries(q.options.filter(o=>o!==q.answer).map(o=>[o,q.explanation]));
  }
  // Exact preceding edition for preserving unchanged current-round answers.
  // Audio metadata below remains historical; the classroom page has no player.
  const meaningQuestion = (id, en, prompt, options, answer) => ({
    ...question(id, '理解 ' + en, prompt, options, answer, en + '：' + WORDS.find(w => w.en === en).cn),
    id: 'u56-classroom-v2-' + id,
    distractorReasons: Object.fromEntries(options.filter(item => item !== answer).map(item => [item, '与该词在本课的含义不符。']))
  });
  const questions = {
    listen: [
      meaningQuestion('french', 'French', 'French 表示什么？', ['法国（人）的', '德国（人）的', '中国（人）的'], '法国（人）的'),
      meaningQuestion('german', 'German', '选出“德国（人）的”。', ['German', 'French', 'Japanese'], 'German'),
      meaningQuestion('japanese', 'Japanese', 'Japanese 表示什么？', ['日本（人）的', '韩国（人）的', '瑞典（人）的'], '日本（人）的'),
      meaningQuestion('korean', 'South Korean', '选出“韩国（人）的”。', ['South Korean', 'Chinese', 'English'], 'South Korean'),
      meaningQuestion('chinese', 'Chinese', 'Chinese 表示什么？', ['中国（人）的', '美国（人）的', '法国（人）的'], '中国（人）的'),
      meaningQuestion('swedish', 'Swedish', '选出“瑞典（人）的”。', ['Swedish', 'American', 'German'], 'Swedish'),
      meaningQuestion('english', 'English', 'English 在这课的汽车介绍中表示什么？', ['英格兰的', '美国的', '瑞典的'], '英格兰的'),
      meaningQuestion('american', 'American', '选出“美国（人）的”。', ['American', 'English', 'South Korean'], 'American')
    ],
    roles: previousQuestions.roles.slice(0, 3),
    refer: previousQuestions.refer,
    articles: previousQuestions.articles.map(q => q.id === 'u56-v1-article-a' ? { ...q, hint: '紧接空格的 French，音标开头是辅音 /f/。' } : q),
    choice: previousQuestions.choice.slice(1),
    trans: previousQuestions.trans,
    exam: previousQuestions.exam.slice(1)
  };
  const priorExam = questions.exam;
  const finalQuestion = (...args) => {
    const item = { ...question(...args), id: 'u56-final-v2-' + args[0], source: source + '；综合复习，另设语境不增加原文事实' };
    if (item.options) item.distractorReasons = Object.fromEntries(item.options.filter(value => value !== item.answer).map(value => [value, item.explanation]));
    return item;
  };
  questions.exam = [...priorExam,
    finalQuestion('meet', '选择初次见面时表达高兴的话', '认识新朋友时，哪一句直接表达“很高兴见到你”？', ['Nice to meet you.', 'Good morning.', 'This is Hans.'], 'Nice to meet you.', 'Nice to meet you. 表达认识对方的高兴；Good morning. 是早晨问好，This is Hans. 是介绍 Hans。它们并非都不礼貌，而是表达的意思不同。', '比较三句话各自在表达什么。'),
    finalQuestion('too', '根据前文判断 too 所连接的相同信息', '新情境：Hans is German. Ben is German, too.\ntoo 在这里说明什么？', ['Ben 和 Hans 都是德国人', 'Ben 和 Hans 都是新同学', 'Ben 和 Hans 都是法国人'], 'Ben 和 Hans 都是德国人', 'too 表示 Ben 也具有前面说到的情况：是德国人。两句没有说他们都是新同学。Ben 是本题另设的人物。', '向前找两句重复介绍的那项信息。'),
    finalQuestion('refer', '分别指代两位人物与物品', '接着介绍 Hans、Sophie 和她的汽车：\nHans：___ is German.\nSophie：___ is French.\nher car：___ is a French car.', ['He / She / It', 'He / She / She', 'She / He / It'], 'He / She / It', '课文用 He 说 Hans，用 She 说 Sophie；her car 是她的汽车，继续介绍汽车用 It，不沿用主人的 She。', '每个空先找正在介绍的对象，是哪位人物，还是汽车？'),
    finalQuestion('articles', '对比国籍形容词与带名词的 a、an', '依次补好三个空。\nShe is ___ French.\nShe is ___ French student.\nIt is ___ American car.', ['不填 / a / an', 'a / a / an', '不填 / an / a', '不填 / a / a'], '不填 / a / an', 'French 单独说明国籍时不加冠词；a French student 中 French 以辅音 /f/ 开头；an American car 中 American 以元音 /ə/ 开头。', '先看后面有没有名词；需要冠词时，再看紧接着的发音。'),
    finalQuestion('make-or', '区分品牌提问与国别选择问句', '展牌：Volvo · Swedish\nWhat make is it?\nIs it a Swedish car or a French car?\n依次怎样回答？', ["It's a Volvo. / It's a Swedish car.", "It's Swedish. / Yes, it is.", "It's a Volvo. / It's a French car."], "It's a Volvo. / It's a Swedish car.", 'make 问品牌，先回答 Volvo；第二问用 or 给出两种国别，要说明选 Swedish，不能只回答 Yes。展牌采用教材的品牌国别，不说明车主的国籍。', '两个问题问的不是同一项；第二问需要说清两种中的哪一种。'),
    finalQuestion('correction', '组织人物的否定与纠正回答', '资料：Sophie 是法国学生，不是瑞典学生。\nIs she a French student or a Swedish student?\n用词块先否定不符合的情况，再说明正确情况。', undefined, "She isn't a Swedish student. She's a French student.", '先否定资料明确排除的 Swedish，再肯定 French。Sophie 用 She；两句话的对象不变。', '先核对资料，再分清哪一部分需要否定。', { type: 'order', tokens: ['She', "isn't", 'a Swedish student.', "She's", 'a French student.'] }),
    finalQuestion('shortforms', '理解人物介绍与否定中的缩写', "He's German. She's French. It isn't an English car.\n三个缩写依次展开成什么？", ['He is / She is / is not', 'He is / She is / is', 'He is / She / is not'], 'He is / She is / is not', 'He’s 是 He is；She’s 是 She is；isn’t 是 is not。展开后不能漏掉 is，也不能丢掉 not 改成肯定。', '展开以后，句子应完整，肯定与否定的意思也不能改变。')
  ];
  const stages=[
    {id:'l1',title:'见面前准备',activities:[['words','新朋友小图鉴','cards'],['listen','单词寻宝','cards']],required:['listen']},
    {id:'l2',title:'新朋友来了',activities:[['text','教室小剧场','book'],['roles','故事小侦探','people']],required:['text','roles']},
    {id:'l3',title:'介绍有办法',activities:[['phrases','见面小锦囊','speech'],['refer','他她它接力','people'],['articles','介绍小标签','cards']],required:['refer','articles']},
    {id:'l4',title:'汽车小展台',activities:[['models','汽车小图册','cards'],['choice','品牌小问答','question'],['trans','词块拼装台','order']],required:['choice','trans']},
    {id:'l5',title:'见面小达人',activities:[['exam','见面小挑战','star'],['certificate','我的单元证书','star']],required:['exam']}
  ];
  const definition={id:'unit5-6',version:1,contentRevision:'classroom-v2',mode:'classroom',title:'新朋友见面会',path:'/unit5-6/',start:'learn/words',progress:{learningKey:'canran:unit5-6:learning:v1'},
    learning:{WORDS,PEOPLE,DIALOGUE,AUDIO,PHRASES,CARS,CHOICE_MODELS,REFERENCE,FEEDBACK:root.CanranCore.courseCatalog.requireCourseDefinition('lesson49').learning.FEEDBACK},objects:WORDS,stages,questions,
    voicedQuestions:previousQuestions,previousQuestions:{...previousQuestions,exam:priorExam},activityPredecessors:{exam:['exam']}};
  root.CanranCore.unit56=definition;
  if(root.document?.documentElement.dataset.unit===definition.id)root.CanranCore.learningContext=definition;
})(globalThis);

// Task edition v4: exact prior rounds are evidence for unchanged questions only.
(function(core){
 const unit=core.unit56;
 const revised={"listen":[{
  "id": "u56-tasks-v4-nationalities-a",
  "target": "识别三个国籍形容词",
  "prompt": "给新朋友的国籍词配对。",
  "decision": "替换前三道孤立词义选择；不能凭人名或肤色猜国籍。",
  "hint": "",
  "source": "Lesson 5–6 国籍词表 French、German、Japanese",
  "type": "match",
  "pairs": [
    {
      "id": "1",
      "en": "French",
      "cn": "法国（人）的"
    },
    {
      "id": "2",
      "en": "German",
      "cn": "德国（人）的"
    },
    {
      "id": "3",
      "en": "Japanese",
      "cn": "日本（人）的"
    }
  ],
  "answer": "[\"1\",\"2\",\"3\"]",
  "distractorRationale": "各词义与对应国籍一致；不能把国籍形容词等同国家名。与下一小组共同覆盖六词，South Korean 等另有独立练习。"
},
unit.questions["listen"][3],
{
  "id": "u56-tasks-v4-nationalities-b",
  "target": "识别另外三个国籍形容词",
  "prompt": "认一认另外三张国籍卡。",
  "decision": "保留 South Korean 与语境中的 English 独立题；不强制正反翻译整组重做。",
  "hint": "",
  "source": "Lesson 5–6 国籍词表 Chinese、Swedish、American",
  "type": "match",
  "pairs": [
    {
      "id": "1",
      "en": "Chinese",
      "cn": "中国（人）的"
    },
    {
      "id": "2",
      "en": "Swedish",
      "cn": "瑞典（人）的"
    },
    {
      "id": "3",
      "en": "American",
      "cn": "美国（人）的"
    }
  ],
  "answer": "[\"1\",\"2\",\"3\"]",
  "distractorRationale": "与前组是不同新词的必要认词覆盖，不宣称新增语法能力。配对不等同三次独立回忆。"
},
unit.questions["listen"][6]],
"refer":[unit.questions["refer"][0],
unit.questions["refer"][1],
{
  "id": "u56-tasks-v4-refer-it",
  "target": "物主和被指事物分开",
  "prompt": "继续介绍汽车。",
  "decision": "her 描述车主；后句指车而非女性车主。",
  "hint": "第二句继续说的是汽车，还是汽车的主人？",
  "source": "Lesson 6 汽车介绍；用已学 her car 构造回指情境",
  "type": "cloze",
  "reference": "",
  "blanks": [
    {
      "before": "This is her car. ",
      "after": " is a French car.",
      "options": [
        "It",
        "She",
        "He"
      ]
    }
  ],
  "answer": "[\"It\"]",
  "distractorReasons": {
    "It": "须根据该空所在句子的主语、位置或交际目的选择，不能从另一句照搬。",
    "She": "须根据该空所在句子的主语、位置或交际目的选择，不能从另一句照搬。",
    "He": "须根据该空所在句子的主语、位置或交际目的选择，不能从另一句照搬。"
  },
  "distractorRationale": "It 回指 car；She/He 指人，不能因为物主是女士就把车说成 She。"
}],
"articles":[{
  "id": "u56-tasks-v4-article-a",
  "target": "带国籍形容词的单数职业名词短语",
  "prompt": "补好完整介绍。",
  "decision": "student 是单数名词；冠词由紧随的 French 的起始音决定；后两题保留 an 和不填的对比。",
  "hint": "留意冠词后第一个词的开头发音。",
  "source": "Lesson 5 She’s French. / She’s a new student. 的已学词组合",
  "type": "cloze",
  "reference": "",
  "blanks": [
    {
      "before": "She's ",
      "after": " French student.",
      "options": [
        "a",
        "an"
      ]
    }
  ],
  "answer": "[\"a\"]",
  "distractorReasons": {
    "a": "须根据该空所在句子的主语、位置或交际目的选择，不能从另一句照搬。",
    "an": "须根据该空所在句子的主语、位置或交际目的选择，不能从另一句照搬。"
  },
  "distractorRationale": "a 后是 French 的辅音音素开头；an 是针对看字母或跨过形容词判断的混淆。这里补单数名词短语，不在纯国籍表语前乱加冠词。"
},
unit.questions["articles"][1],
unit.questions["articles"][2]]};
 unit.taskPredecessors ||= {}; unit.taskSessions ||= {};
 for(const [id,items] of Object.entries(revised)){
  const priorKey='unit56-'+id+'-practice/'+(unit.taskSessions[id]||(unit.taskPredecessors[id]?'v3':unit.activityPredecessors?.[id]?'v2':'v'+unit.version));
  const sources=[{key:priorKey,questions:unit.questions[id]},...(unit.voicedQuestions?.[id]?[{key:'unit56-'+id+'-practice/v1',questions:unit.voicedQuestions[id]}]:[]),...(unit.taskPredecessors[id]||[]),...(unit.activityPredecessors?.[id]||[]).map(old=>({key:'unit56-'+old+'-practice/v1',questions:unit.previousQuestions[old]}))];
  unit.taskPredecessors[id]=sources; unit.taskSessions[id]='tasks-v4'; unit.questions[id]=items;
 }
})(globalThis.CanranCore);

// Five answer zones; preserve all current questions and their order.
(function(core){
 'use strict';const unit=core.unit56;
 for(const [id,oldIds,title,chapter] of [['introduce',['refer','articles'],'介绍小工坊','l3'],['cars',['choice','trans'],'汽车小问答','l4']]){
  unit.taskPredecessors[id]=oldIds.flatMap(old=>[{key:'unit56-'+old+'-practice/'+(unit.taskSessions[old]||'v'+unit.version),questions:unit.questions[old]},...(unit.taskPredecessors[old]||[])]);
  unit.questions[id]=oldIds.flatMap(old=>unit.questions[old]);unit.taskSessions[id]='award-'+id+'-v1';
  const stage=unit.stages.find(stage=>stage.id===chapter);stage.activities=stage.activities.filter(item=>!oldIds.includes(item[0]));stage.activities.push([id,title,'order']);stage.required=[id];
  for(const old of oldIds){delete unit.questions[old];delete unit.taskSessions[old];delete unit.taskPredecessors[old];}
 }
 unit.routeAliases={'learn/refer':'learn/introduce','learn/articles':'learn/introduce','learn/choice':'learn/cars','learn/trans':'learn/cars'};
 unit.stages[4].activities.find(item=>item[0]==='certificate')[1]='我的单元纪念卡';
 unit.reward={edition:'story-card-v1',title:'新朋友小使者',lesson:'Lesson 5–6',scene:'/assets/awards/unit5-6-friends.webp',alt:'布莱克先生和苏菲、汉斯在教室见面',color:'#49785c',zones:[['listen','单词寻宝'],['roles','故事小侦探'],['introduce','介绍小工坊'],['cars','汽车小问答'],['exam','见面小挑战']].map(([id,title])=>({id,title}))};
})(globalThis.CanranCore);

// v1.54: the original award remains a historical achievement. Only exact
// unchanged questions may carry forward; new source-dependent tasks stay blank.
(function(core){
 'use strict';const unit=core.unit56,old=unit.questions;
 const source='同步导学Grammar纸11–12／PDF25–26；课本纸10–13／PDF43–46；另设练习条件不增加课文事实';
 const q=(id,target,prompt,options,answer,extra={})=>({id:'u56-v154-'+id,target,prompt,options,answer,hint:'',source,...extra});
 const cloze=(id,target,prompt,blanks,answers,extra={})=>q(id,target,prompt,undefined,JSON.stringify(answers),{type:'cloze',blanks,...extra});
 const block=(before,after,options)=>({before,after,options});
 const build=(id,target,prompt,tokens,answer)=>q(id,target,prompt,undefined,answer,{type:'wordbank',tokens,slots:tokens.length});
 const lines=indexes=>indexes.map(i=>{const row=unit.learning.DIALOGUE[i];return[unit.learning.PEOPLE[row.person].name,row.text];});
 const revised={
  roles:old.roles.map((item,i)=>({...item,id:'u56-v154-story-'+['new','chang','too'][i],reading:lines([[2,3],[11,12],[14,15,17,18]][i]),source:'Lesson5纸10／PDF43；未作答时保留必要的连续介绍及指代依据。'})),
  introduce:[
   q('wh-meaning','根据所问信息作出具体回应','展牌：Toyota · Japanese\nWhat make is it?\n根据展牌回答这个问题。',["It's a Toyota.","It's Japanese.",'Yes, it is.'],"It's a Toyota."),
   build('wh-order','用特殊疑问句询问品牌','用词块问：它是什么牌子的？',['What','make','is','it?'],'What make is it?'),
   q('who-answer','按问题用名字介绍人物','This is Hans.\nWho is he?\n请用名字回答。',['He is Hans.','He is German.','Yes, he is.'],'He is Hans.'),
   build('who-subject','用who询问具有某种身份的人','想问“谁是日本人？”，用词块提问。who 表示“谁”。',['Who','is','Japanese?'],'Who is Japanese?'),
   ...old.introduce,
   cloze('wh-independent','撤去示范后按不同问题回答','资料：Sophie 是女同学；这辆车的品牌是 Mini。\n分别回答问名字和问品牌的问题。',[
    block('Who is she? — ', '', ['She is Sophie.','It is a Mini.','Yes, she is.']),
    block('What make is it? — ', '', ['It is a Mini.','It is English.','She is Sophie.'])
   ],['She is Sophie.','It is a Mini.'])
  ],
  cars:[...old.cars,q('choice-neither','不把选择问句的选项当作已知事实','展牌：Toyota · Japanese\nIs it a Swedish car or an English car?\n按展牌说明实际国别。',["It's a Japanese car.","It's a Swedish car.","It's an English car."],"It's a Japanese car.",{image:'/assets/unit5-6/toyota.svg',imageAlt:'Toyota汽车，国别以题中的展牌为准'})],
  exam:[...old.exam.slice(0,5),
   cloze('exam-people','分别指代两位人物','本练习中，Hans 是男同学，Sophie 是女同学。继续介绍他们。',[
    block('Hans: ',' is German.',['He','She','It']),block('Sophie: ',' is French.',['She','He','It'])
   ],['He','She']),
   cloze('exam-car-article','分清物主和汽车并选择冠词','继续介绍她的汽车。American /əˈmerɪkən/。',[
    block('This is her car. ',' is American.',['It','She','He']),
    block('It is ',' American car.',['a','an'])
   ],['It','an']),
   q('exam-nationality','比较国籍表语和单数名词短语','想先说她是法国人，再说她是一位法国学生。哪组表达正确？',["She is French. She's a French student.","She is a French. She's a French student.","She is French. She's an French student."],"She is French. She's a French student."),
   ...old.exam.slice(7),
   build('exam-wh-order','独立询问汽车品牌','你想知道面前这辆汽车的品牌。用词块提出完整问题。',['What','make','is','it?'],'What make is it?'),
   q('exam-who-subject','独立用who询问人物','新情境：Ben is German. Lily is French.\n你想问“谁是德国人？”，选完整的问题。',['Who is German?','Is who German?','Who German is?'],'Who is German?'),
   q('exam-neither','按实际事实回应未覆盖正确情况的选择问句','展牌：Ford · American\nIs it a Japanese car or a French car?\n怎样说清展牌上的实际国别？',["It's an American car.","It's a Japanese car.","It's a French car."],"It's an American car.")
  ]
 };
 for(const[id,items]of Object.entries(revised)){
  const session=unit.taskSessions[id]||(unit.activityPredecessors[id]?'v2':'v'+unit.version);
  unit.taskPredecessors[id]=[{key:'unit56-'+id+'-practice/'+session,questions:old[id]},...(unit.taskPredecessors[id]||[]),...(unit.voicedQuestions[id]?[{key:'unit56-'+id+'-practice/v1',questions:unit.voicedQuestions[id]}]:[]),...(unit.activityPredecessors[id]||[]).flatMap(key=>[unit.previousQuestions[key],unit.voicedQuestions[key]].map(questions=>({key:'unit56-'+key+'-practice/v1',questions})))];
  unit.taskSessions[id]='v154';unit.questions[id]=items;
 }
 unit.routeAliases['learn/phrases']='learn/introduce';unit.routeAliases['learn/models']='learn/cars';
 unit.stages[2].activities=unit.stages[2].activities.filter(x=>x[0]!=='phrases');
 unit.stages[3].activities=unit.stages[3].activities.filter(x=>x[0]!=='models');
 unit.typeCoverage={adopted:['E01','E05','E09','E12','E23','S01'],adaptations:{
  E01:'V1/V3中英词义配对；不把三对计三题。',E04:'未用中文词块；阅读选择替代意义检查。',E05:'G2/G4及C8组织完整问句；A2/A3、C2/C7同样使用词块。',E09:'G6/G7/G10、C5/C6按相关信息逐空选，最多两空。',E10:'未采用图境选词填空；不将装饰汽车计为图形依据。',E11:'短对白理解归S01，不重复计段落题型。',E12:'G3按Who is he?及给定名字选择回应；G10是填空不再重复计。',E21:'未采用：本课词义配对和品牌文字资料已覆盖目标。',E23:'V2从中文国籍选South Korean。',S01:'R1/R2/R3原文理解及C1/C3事实边界。',S02:'未采用：无按中文词义点英语片段。',A02:'汽车情境作教学改编，非原研究产品实测；原研究中文流程待核。'}};
})(globalThis.CanranCore);

// Keep the independent who/make questions and the case where neither choice fits.
(function (unit) {
  const {introduce, exam} = unit.questions;
  const covered = new Set([
    'u56-final-v2-too',
    'u56-v154-exam-nationality',
    'u56-final-v2-make-or',
    'u56-final-v2-shortforms'
  ]);
  unit.priorRequiredQuestions = {introduce, exam};
  unit.questions.introduce = introduce.filter(question => question.id !== 'u56-v1-refer-he');
  unit.questions.exam = exam.filter(question => !covered.has(question.id));
})(globalThis.CanranCore.unit56);

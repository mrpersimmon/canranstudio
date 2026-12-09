(function(root){
'use strict';
const core=root.CanranCore,image=name=>'/assets/unit119-120/'+name+'.svg';
const textSource='《新概念英语智慧版1》纸页242–245／PDF275–278',grammarSource='《同步导学》Grammar纸页198／PDF212；《语法练习册》纸页350–354／PDF364–368';
const rows=[
['story','故事','/ˈstɔːri/','story'],['happen','发生','/ˈhæpən/','happen'],['thief','贼','/θiːf/','thief'],['enter','进入','/ˈentə/','enter'],['dark','黑暗的','/dɑːk/','dark'],['torch','手电筒','/tɔːtʃ/','torch'],
['voice','（说话的）声音','/vɔɪs/','voice'],['parrot','鹦鹉','/ˈpærət/','parrot'],['exercise book','练习本','/ˈeksəsaɪz bʊk/','exercise-book'],['true','真实的','/truː/','true'],['downstairs','在楼下；往楼下','/ˌdaʊnˈsteəz/','downstairs'],['noise','响声；噪声','/nɔɪz/','noise'],
['light','灯；光','/laɪt/','light'],['already','已经','/ɔːlˈredi/','already'],['before','在……之前','/bɪˈfɔː/','before'],['after','在……之后','/ˈɑːftə/','after'],['just','刚刚（本课）','/dʒʌst/','just'],['never','从未','/ˈnevə/','never'],
['correct','批改；改正','/kəˈrekt/','correct'],['examination','考试','/ɪɡˌzæmɪˈneɪʃən/','examination'],['sell','卖','/sel/','sell'],['arrive','到达','/əˈraɪv/','arrive'],['smile','微笑','/smaɪl/','smile']
];
const WORDS=rows.map(([en,cn,ph,art])=>({en,cn,ph,image:art==='parrot'?'/assets/unit119-120/henry.webp':art==='thief'?'/assets/unit119-120/thief.webp':image(art)}));
const unit={id:'unit119-120',version:1,contentRevision:'night-story-v1',mode:'classroom',title:'夜里的声音',path:'/unit119-120/',start:'learn/words',progress:{learningKey:'canran:unit119-120:learning:v1'},objects:WORDS,learning:{WORDS,FEEDBACK:core.courseCatalog.requireCourseDefinition('lesson49').learning.FEEDBACK},stages:[
{id:'l1',title:'认识故事里的词语',activities:[['words','夜间故事图鉴','cards'],['listen','单词寻宝','cards']],required:['listen']},
{id:'l2',title:'读懂夜里的声音',activities:[['text','夜间故事','book'],['roles','故事小侦探','people']],required:['text','roles']},
{id:'l3',title:'说清在那之前',activities:[['grammar','语法小工坊','speech']],required:['grammar']},
{id:'l4',title:'整理事件的先后',activities:[['apply','时序小记录员','give']],required:['apply']},
{id:'l5',title:'完成故事挑战',activities:[['exam','综合挑战','star'],['certificate','我的单元纪念卡','star']],required:['exam']}
],questions:{},storyIcon:'torch',storyQuestion:'Who called out to the thieves in the dark?（谁在黑暗中对小偷喊话？）',completionTitles:{listen:'故事词语认清啦！',roles:'夜里的故事读懂啦！',grammar:'在那之前说清啦！',apply:'事件先后理清啦！',exam:'故事挑战完成！'},reward:{edition:'night-story-v1',title:'故事时序小达人',lesson:'Lesson 119–120',scene:'/assets/unit119-120/keepsake-story-v1.webp',alt:'George微笑着看向仍在栖架上的鹦鹉Henry',color:'#718997',zones:[['listen','单词寻宝'],['roles','故事小侦探'],['grammar','语法小工坊'],['apply','时序小记录员'],['exam','综合挑战']].map(([id,title])=>({id,title}))}};
unit.learning.SPEAKERS={narrator:'Narrator · 讲述者',george:'George',henry:'Henry',thieves:'Two thieves'};
unit.learning.DIALOGUE=[
['Do you like stories? I want to tell you a true story. It happened to a friend of mine a year ago.','你喜欢听故事吗？我想给你讲一个真实的故事。这是一年前发生在我的一位朋友身上的事。'],
['While my friend, George, was reading in bed, two thieves climbed into his kitchen.','我的朋友乔治正在床上看书时，两个小偷爬进了他的厨房。'],
['After they had entered the house, they went into the dining room. It was very dark, so they turned on a torch.','他们进了屋子后，走进了饭厅。屋里很黑，于是他们打开了手电筒。'],
['Suddenly, they heard a voice behind them. “What’s up? What’s up?” someone called. The thieves dropped the torch and ran away as quickly as they could.','突然，他们听到身后有说话声。“怎么了？怎么了？”有人喊道。小偷扔下手电筒，以最快的速度逃走了。'],
['George heard the noise and came downstairs quickly.','乔治听到响声，迅速下了楼。'],
['He turned on the light, but he couldn’t see anyone. The thieves had already gone.','他打开灯，却不见一个人。小偷早已经跑了。'],
['But George’s parrot, Henry, was still there. “What’s up, George?” he called. “Nothing, Henry,” George said and smiled. “Go back to sleep.”','可是乔治的鹦鹉亨利仍在那里。“怎么了，乔治？”它喊道。“没事，亨利，”乔治笑着说，“接着睡吧。”']
].map(([text,cn],i)=>({id:'u119120-p'+(i+1),who:'narrator',text,cn,source:textSource}));
const choice=(options,answer,extra={})=>({options,answer,...extra}),blank=(before,after,options)=>({before,after,options}),fill=(blanks,answers)=>({type:'cloze',blanks,answer:JSON.stringify(answers)}),bank=(tokens,answer,slots,suffix='.')=>({type:'wordbank',tokens,slots,answer,suffix}),match=pairs=>({type:'match',pairs:pairs.map(([en,cn],i)=>({id:String(i+1),en,cn})),answer:JSON.stringify(pairs.map((_,i)=>String(i+1)))}),model=(...lines)=>({lines}),ctx=(input,context)=>({...input,context});
const q=(id,target,prompt,input,explanation,hint='')=>{const{context:material,...view}=input;return{id:'u119120-v1-'+id,target,prompt,source:textSource,...view,...(material?{display:{title:prompt,material}}:{}),explanation,hint};};
const g=(id,target,prompt,input,rule,hint='',demo)=>({...q('g-'+id,target,prompt,input,rule,hint),source:grammarSource,workshop:{rule,...(demo?{model:demo}:{})}});
unit.questions.listen=[
q('v-torch','识别torch','哪个词表示手电筒？',choice(['torch','light','exercise book'],'torch',{optionImages:{torch:image('torch'),light:image('light'),'exercise book':image('exercise-book')}}),'torch是手电筒。'),
q('v-story','故事与动作词义','把三个词配好。',match([['story','故事'],['happen','发生'],['enter','进入']]),'按当前词义区分故事、发生与进入。'),
q('v-nouns','人物动物与学习用品','把三个词配好。',match([['thief','贼'],['parrot','鹦鹉'],['exercise book','练习本']]),'thief指贼，parrot是鹦鹉，exercise book是练习本。'),
q('v-dark','dark的语境义','It was very dark. 这里的dark是什么意思？',choice(['黑暗的','昂贵的','干净的'],'黑暗的'),'本课dark指光线很暗。'),
q('v-voice','区分说话声与一般响声','哪一个词更具体地表示说话声？',choice(['voice','noise','story'],'voice'),'voice具体指发声的声音，noise可表示一般响声。'),
q('v-plural','thief复数词形','两位小偷：two ___。',fill([blank('two','',['thieves','thiefs','thief'])],['thieves']),'thief的复数为thieves，读/θiːvz/。'),
q('v-correct','correct的动词义','He corrected our exercise books. 这里corrected表示什么？',choice(['批改了','购买了','遗失了'],'批改了'),'correct在此作动词，指批改练习本。'),
q('v-locate','原文词义定位','点出表示“往楼下”的词。',{type:'locate',fragments:['George heard the ',{value:'noise'},' and came ',{value:'downstairs'},' quickly.'],options:['noise','downstairs'],answer:'downstairs'},'downstairs说明往楼下。')
];
unit.questions.roles=[
q('r-narrator','叙述者与朋友身份','谁在讲述这个故事？',choice(['George的一位朋友，姓名未说明','George本人','两位小偷之一'],'George的一位朋友，姓名未说明',{context:'I want to tell you a true story. It happened to a friend of mine… While my friend, George, was reading…'}),'my friend指George，I是他的朋友，不是George本人。'),
q('r-while','核对同时发生的背景','小偷爬进厨房时，George在做什么？',choice(['在床上看书','已下楼打开灯','在饭厅和小偷谈话'],'在床上看书',{context:'While my friend, George, was reading in bed, two thieves climbed into his kitchen.'}),'阅读是当时的背景动作。'),
q('r-order','核对原文先后','他们走进饭厅前，已经做了什么？',choice(['进入了房子','和George见了面','把鹦鹉带走了'],'进入了房子',{context:'After they had entered the house, they went into the dining room.'}),'先进入房子，后进饭厅。'),
q('r-cause','原文明确原因','他们为什么打开手电筒？',choice(['屋里很黑','Henry要求他们打开','George递给他们一张纸条'],'屋里很黑',{context:'It was very dark, so they turned on a torch.'}),'so连接原文明确写出的原因和行动。'),
q('r-voice','回答教材开场问题','是谁在黑暗中对小偷喊话？',choice(['George的鹦鹉Henry','楼上的George本人','未出现的警察'],'George的鹦鹉Henry',{context:'“What’s up? What’s up?” someone called…\nBut George’s parrot, Henry, was still there. “What’s up, George?” he called.'}),'结尾揭示喊话的是Henry；不是另添一个人。'),
q('r-torch','核对道具与动作','小偷听到声音后做了什么？',choice(['扔下手电筒，尽快逃跑','拿着鹦鹉离开','留下来和George聊天'],'扔下手电筒，尽快逃跑',{context:'The thieves dropped the torch and ran away as quickly as they could.'}),'torch被扔下，不能仍画在逃跑人物手里。'),
q('r-gone','较早动作与较晚观察','George开灯时，小偷在哪里？',choice(['已经离开，具体去了哪里未写','还坐在饭厅里','已经被警察抓住'],'已经离开，具体去了哪里未写',{context:'He turned on the light, but he couldn’t see anyone. The thieves had already gone.'}),'过去完成时把离开置于开灯之前，不补目的地或抓捕结果。'),
q('r-anyone','anyone与动物在场','couldn’t see anyone和Henry仍在那里矛盾吗？',choice(['不矛盾，anyone这里指人，Henry是鹦鹉','矛盾，Henry必定是另一个男子','矛盾，屋里不可能有动物'],'不矛盾，anyone这里指人，Henry是鹦鹉',{context:'He couldn’t see anyone. … But George’s parrot, Henry, was still there.'}),'不把anyone的范围扩成所有生物。'),
q('r-end','要求不等于已发生结果','Go back to sleep. 能证明Henry后来睡着了吗？',choice(['不能，原文只给出George的要求','能，命令说出口就已经实现','能，标题true保证所有要求都实现'],'不能，原文只给出George的要求',{context:'“Nothing, Henry,” George said and smiled. “Go back to sleep.”'}),'要求、愿望和后来发生的事分别核对。')
];
unit.questions.grammar=[
g('had','各种主语都用had','用过去完成时补好两处。',ctx(fill([blank('She','finished before Ben arrived.',['had','has']),blank('They','left before Ben arrived.',['had','have'])],['had','had']),'Yesterday: May finished at 4:00; the visitors left at 4:10; Ben arrived at 4:30. Look back from Ben’s arrival.'),'过去完成时用had＋过去分词；had不随主语单复数变化。','找到较晚的过去参照。',model(['I had washed before lunch.','We had washed before lunch.'])),
g('participle','过去分词不等于过去式','补好had后面的词形。',ctx(fill([blank('The train had','before I arrived.',['left','leave']),blank('She had','the film before that day.',['seen','saw'])],['left','seen']),'Yesterday I arrived after the train’s departure. May saw the film last week, before the day we are discussing.'),'had后用过去分词；leave—left—left，see—saw—seen。','想一想动词的第三种形式。',model(['go → went → gone','He had gone before lunch.'])),
g('negative','过去完成时否定','从八点回看，用had not说明尚未完成的事。',ctx(fill([blank('At eight, Ben','finished his work.',['hadn’t','didn’t']),blank('At eight, we','eaten dinner.',['hadn’t','haven’t'])],['hadn’t','hadn’t']),'Yesterday Ben finished at nine. We ate dinner at nine too. At eight, neither task was complete.'),'否定在had后加not；hadn’t后仍用过去分词。','not加在哪一个词后？',model(['At six, she had not arrived.','had not → hadn’t'])),
g('question','一般问句词序','用过去完成时询问：她在七点前离开了吗？',ctx(bank(['Had','she','left','before seven','Did'],'Had she left before seven',4,'?'),'Ask about yesterday, looking back from seven. Her departure time is not known.'),'一般问句将had放在主语前，不用did left。','把助动词放在主语前。',model(['Had they finished before lunch?','They had finished before lunch.'])),
g('short','肯否短答按事实','按昨晚的记录回答两个问题。',choice(['Yes, he had. No, she hadn’t.','No, he hadn’t. Yes, she had.','Yes, he did. No, she didn’t.'],'Yes, he had. No, she hadn’t.',{context:'Yesterday Ben finished at 6:00; May finished at 8:00.\nHad Ben finished by 7:00? Had May finished by 7:00?'}),'Had…?短答用had／hadn’t，肯否由事实决定。','分别检查两人的完成时间。',model(['Had they arrived by five? They arrived at four. → Yes, they had.','Had you finished by five? I finished at six. → No, I hadn’t.'])),
g('wh','特殊疑问句与答话人','你扮演Ben，回答May的问题。',choice(['I had read the letter.','You had read the letter.','I will read the letter.'],'I had read the letter.',{context:'Yesterday Ben read the letter at 3:00. May arrived at 4:00.\nMay asks Ben: “What had you done before I arrived?”'}),'答话人用I，回看对方到达之前用had read。','问句的you在回答里指谁？',model(['A: What had you done before lunch?','B: I had washed the car.'])),
g('earlier','叙述顺序不等于事件顺序','哪件事先发生？',choice(['火车先开走，随后我到达','我先到达，随后火车开走','两件事必定在同一秒发生'],'火车先开走，随后我到达',{context:'I reached the platform. The train had already left.'}),'虽然离开写在后一句，had already left把它放在到达之前。','较早的动作不一定写在前面。',model(['May came home. Ben had cooked dinner.','先做好饭，后回家。'])),
g('after','用after保留先后','用after合并，并用过去完成时标出较早动作。',ctx(bank(['She went out','after','she had finished','her work','before'],'She went out after she had finished her work',4),'Yesterday May finished work first. Then she went out.'),'after后是较早完成的事；先后依据来自给出的记录。','哪个动作先完成？',model(['He went home after he had posted the letter.','先寄信，再回家。'])),
g('before','用before保留先后','用before合并，并用过去完成时标出较早动作。',ctx(bank(['He had washed','his hands','before','he ate','after'],'He had washed his hands before he ate',4),'Yesterday Ben washed his hands first. Then he ate.'),'这里before连接较晚的吃饭；较早的洗手用had washed。','不要只看从句排在前还是后。',model(['I had bought a ticket before I got on the train.','先买票，再上车。'])),
g('by','by过去截止点','从上周末回看，用过去完成时说已经完成的事。',ctx(fill([blank('By the end of last week, they','the bridge.',['had completed','will complete','have complete'])],['had completed']),'The bridge was completed last Friday. The reference point is the end of that same week.'),'by表示到这个参照点为止，参照点在过去，用had completed回看。','这次回看的是哪一个周末？',model(['By six yesterday, I had finished the letter.','到昨天六点为止，信已写好。'])),
g('duration','持续到过去时刻的状态','从2020年回看这五年，用过去完成时补句。',ctx(fill([blank('By 2020, May','there for five years.',['had lived','will live','has live'])],['had lived']),'May moved there on 1 January 2015 and lived there continuously until our reference point, 1 January 2020. She was still living there on that date.'),'had lived可以说明持续到过去时刻的状态；不证明2020年搬走。','资料有没有写后来离开？',model(['By 2019, Ben had known May for three years.','那时两人仍然相识；不是认识已结束。'])),
g('first','现在刚完成与此前从未','按教材角色设定补好两种参照。',ctx(fill([blank('Yes, I','just tried it.',['have','had']),blank('I','never tried it before.',['had','have'])],['have','had']),'You are speaking now, just after trying this dish for the first time ever.\n“Have you tried it?” Follow the Lesson 120 B model.'),'have just tried指现在刚完成；had never tried回看这次尝试之前。','这两句的回看起点一样吗？',model(['Have you visited that town?','Yes, I have just visited it. I had never visited it before.'])),
g('already','按给定原因说明此前已完成','按情境补好回答。',ctx(fill([blank('It was too late. He','painted it.',['had already','will already','has never'])],['had already']),'Yesterday you planned to paint the bookcase, but Ben finished it before you arrived.\n“Why didn’t you paint the bookcase?”'),'had already painted说明那次到达前已完成，不从问句单独猜原因。','谁已经完成了任务？',model(['Why didn’t you wash the car?','It was too late. May had already washed it.'])),
g('just','紧接较晚过去事件之前','用过去完成时和just表示刚刚完成。',ctx(fill([blank('I','the gate when someone closed it.',['had just reached','have just reach','will just reach'])],['had just reached']),'Yesterday I reached the gate. A moment later someone closed it. Describe my arrival as just before the closing.'),'had just reached指相对关门那个过去时刻刚刚到达，不是现在。','just紧靠的是哪一个过去时刻？',model(['I had just sat down when the phone rang.','刚坐下，电话就响了。'])),
g('had-had','had had的两种作用','用过去完成时说晚饭先吃过了。',ctx(fill([blank('We','dinner before they arrived.',['had had','had have','have had'])],['had had']),'Yesterday we finished dinner at 6:00. Our guests arrived at 7:00. Look back from their arrival.'),'第一个had是助动词，第二个had是have（吃）的过去分词。','两个had的工作不同。',model(['She had had breakfast before class.','had＋have的过去分词had。'])),
g('not-required','不把after当时态开关','这两句都明确先做完再离开，哪项正确？',choice(['两句都可表达这一先后；第二句更突出此前完成','第一句一定语法错误','第二句表示还没做完就离开'],'两句都可表达这一先后；第二句更突出此前完成',{context:'After he finished work, he left.\nAfter he had finished work, he left.'}),'after已说明顺序时，两种形式都可能成立；本课指定练习过去完成时，不普遍禁止一般过去时。','连接词本身已经给出什么关系？',model(['After I washed my hands, I ate.','After I had washed my hands, I ate.'])),
g('contrast','过去背景与过去之前','按两个不同状态补句。',ctx(fill([blank('When Ben arrived, May',' .',['was reading','had read']),blank('When Ben arrived, Tim','the letter.',['had read','was reading'])],['was reading','had read']),'Yesterday Ben arrived at 8:00. May was midway through reading then; describe her ongoing action. Tim finished the letter at 7:30; look back to his completed reading.'),'正在进行用was reading，参照前已完成用had read，不能把两者混用。','一个还在过程里，一个已完成。',model(['At six, I was cooking.','By six, I had cooked dinner.'])),
g('mine','双重所有格与身份','补成“我的一位朋友”，保留名词friend。',fill([blank('a friend of','',['mine','my','I'])],['mine']),'of后用名词性物主代词mine；a friend of mine是我的一位朋友。','这里后面没有再跟名词。',model(['a friend of hers','她的一位朋友'])),
g('could','as quickly as they could','原句表达哪一种速度含义？',choice(['尽他们所能地快跑，未给具体速度','每小时恰好跑十公里','跑得和George一样快'],'尽他们所能地快跑，未给具体速度',{context:'The thieves ran away as quickly as they could.'}),'could后省略run；不能由此算出速度或加比较对象。','could后省略了前面哪种动作？',model(['I worked as carefully as I could.','尽我所能地仔细做。'])),
g('emotion','不从结果自行添加最高程度','哪些事实足以写出两句给定表达？',choice(['他说明因做成书架而自豪，且此前从未这样自豪','只知道他做了一个书架','只知道他当时站在书架旁'],'他说明因做成书架而自豪，且此前从未这样自豪',{context:'Target: He had made a bookcase, so he was proud of himself. He had never been so proud of himself before.'}),'练习册的never been so…需要此前经历与情感程度的设定，做成一件事本身不证明最高程度。','第二句比第一句多说了什么？',model(['May says: “I passed the exam. I felt excited. I had never felt so excited before.”','过去经历和感受由人物自己的陈述给出。'])),
g('transfer-negative','撤去示范后独立作否定','用过去完成时说明午饭前没有做完。',ctx(fill([blank('They','finished before lunch.',['hadn’t','didn’t'])],['hadn’t']),'Yesterday lunch was at noon. The team completed the job at 2 p.m.'),'hadn’t finished说明在午饭这个过去参照前还没有完成。'),
g('transfer-wh','撤去示范后组织特殊问句','询问对方昨天吃饭前做过什么。',ctx(bank(['What','had you done','before dinner','did you done'],'What had you done before dinner',3,'?'),'Ask the listener about yesterday, looking back from dinner. The activity is unknown.'),'疑问词在前，随后had＋主语＋过去分词。'),
g('transfer-order','撤去示范后核对先后','按事实补好回看句。',ctx(fill([blank('When I arrived at 10:00, the shop',' .',['had already closed','will close','has close'])],['had already closed']),'Yesterday the shop closed at 9:30. I arrived at 10:00.'),'关门先于到达，不因叙述先提到达而反转。')
];
unit.questions.apply=[
q('a-train','看时间图回看较早完成','你在09:10到站。用过去完成时说火车当时的情况。',choice(['The train had already left.','The train was still at the platform.','The train will leave tomorrow.'],'The train had already left.',{context:'Yesterday: the train left at 09:00; you arrived at 09:10. Use the timeline below.',image:image('timeline-train'),imageAlt:'昨天：火车09:00离站，我09:10到站；两个事件按时间位置标在轴线上。'}),'离站早于到站。'),
q('a-diary','按Jimmy日程组织先后','用after与过去完成时记录早餐后的下一件事。',ctx(bank(['Jimmy left home','after','he had had breakfast','before'],'Jimmy left home after he had had breakfast',3),'Jimmy’s diary: 07:00 got up; 07:10 washed and dressed; 07:30 had breakfast; 07:45 left home and went to school.'),'先吃早饭，再离家；日程来自练习册。'),
q('a-first','按角色完成双参照回应','你是第一次刚看完这部电影的观众。补好两句回答。',ctx(fill([blank('Yes, I','just seen it.',['have','had']),blank('I','never seen it before.',['had','have'])],['have','had']),'You have just finished watching the film for the first time in your life. Someone asks now: “Have you seen it?” Follow the Lesson 120 B model.'),'现在刚看过，与这次观看之前从未看过分开表达。'),
q('a-reason','保留括号You的听话人','你对May解释为什么没批改：她已先批改。',ctx(bank(['It was too late.','You','had already','corrected it','I'],'It was too late. You had already corrected it',4),'Yesterday May corrected the work before you arrived. You are now talking to May.\nMay: “Why didn’t you correct it?” (You = May)'),'You指正在听你回答的May，不机械改成I。'),
q('a-before','两种连接保留同一先后','哪句保留图中的事件顺序？',choice(['She had finished work before she went out.','She went out before she had finished work.','She finished work after she went out.'],'She had finished work before she went out.',{context:'Yesterday: May finished work at 17:00; she went out at 17:20.',image:image('timeline-work'),imageAlt:'昨天：May17:00完成工作，17:20外出；先后标在时间轴。'}),'先完成，再外出，不因改用before而反转。'),
q('a-questions','按完成情况提问并短答','补好过去完成时问句和肯定短答。',ctx(fill([blank('','they finished by nine?',['Had','Did']),blank('Yes, they',' .',['had','did'])],['Had','had']),'Yesterday the team finished at 8:30. Ask whether they had finished by 9:00, then answer from the record.'),'问句与短答共用had，事实支持肯定。'),
q('a-duration','持续状态不等于终止','这份记录能证明2020年之后May搬走了吗？',choice(['不能，记录只到2020年，之后未说明','能，had lived必定表示已搬走','能，five years表示五年后必须离开'],'不能，记录只到2020年，之后未说明',{context:'May moved there on 1 January 2015 and lived there without a break until 1 January 2020. She was still living there on that date. By then she had lived there for five years.'}),'完成时名称不能替代后来行动的记录。'),
q('a-facts','区分故事信息与补写','想知道Henry是否睡着，还缺哪一条材料？',choice(['George说完之后Henry的行动记录','George朋友的姓名','手电筒的颜色'],'George说完之后Henry的行动记录',{context:'“Go back to sleep,” George said. The story ends here.'}),'要求之后的行动才是结果证据。')
];
unit.questions.exam=[
q('e-identity','独立核对叙述者','这里的I与George是什么关系？',choice(['I是George的一位朋友','I就是George','I是Henry这只鹦鹉'],'I是George的一位朋友',{context:'I want to tell you a true story… While my friend, George, was reading in bed…'}),'不能把朋友与讲述者合成同一个人。'),
q('e-words','词义抽样','配好三个词。',match([['voice','说话声'],['enter','进入'],['exercise book','练习本']]),'词义按本课语境核对。'),
q('e-thieves','独立运用复数','补好两位小偷的表达。',fill([blank('two','',['thieves','thiefs'])],['thieves']),'thief复数是thieves。'),
q('e-had','独立选择had和过去分词','用过去完成时回看七点前的情况。',ctx(fill([blank('They','already left.',['had','have']),blank('She had','the film.',['seen','saw'])],['had','seen']),'Yesterday the visitors left at six. May finished the film at six thirty. Look back from seven.'),'各种主语用had，后接过去分词。'),
q('e-negative','独立作否定','从八点回看，用过去完成时作否定。',ctx(fill([blank('At eight, she','finished.',['hadn’t','didn’t'])],['hadn’t']),'Yesterday May finished at nine. At eight the task was still unfinished.'),'否定用hadn’t＋过去分词。'),
q('e-question','独立组织一般问句','用过去完成时问他们午饭前到达了吗。',ctx(bank(['Had','they','arrived','before lunch','Did'],'Had they arrived before lunch',4,'?'),'Ask about yesterday. Their arrival time is unknown; lunch is the past reference point.'),'had在主语前。'),
q('e-short','独立肯否短答','按记录回答两问。',choice(['Yes, she had. No, he hadn’t.','No, she hadn’t. Yes, he had.','Yes, she did. No, he didn’t.'],'Yes, she had. No, he hadn’t.',{context:'Yesterday May left at four; Ben left at six.\nHad May left by five? Had Ben left by five?'}),'按实际先后确定肯否。'),
q('e-wh','独立回应特殊疑问句','你扮演May，回答Ben。',choice(['I had bought a ticket.','You had bought a ticket.','I will buy a ticket.'],'I had bought a ticket.',{context:'Yesterday May bought a ticket at 2:00. Ben arrived at 3:00.\nBen asks May: “What had you done before I arrived?”'}),'答话人用I，早于过去参照用had bought。'),
q('e-order','独立识别倒叙','哪件事发生得更早？',choice(['May先离开，Ben随后到达','Ben先到达，May随后离开','原句明确两人同时到达'],'May先离开，Ben随后到达',{context:'Ben arrived at the office. May had already left.'}),'书写顺序不等于发生顺序。'),
q('e-after','独立用after合并','保留先后，用过去完成时突出较早动作。',ctx(bank(['He went to bed','after','he had done his homework','before'],'He went to bed after he had done his homework',3),'Yesterday Ben did his homework first. Then he went to bed.'),'先做完作业，后上床。'),
q('e-before','独立用before合并','用before保留先后，突出较早完成。',ctx(bank(['She had taken','the examination','before','she went on holiday','after'],'She had taken the examination before she went on holiday',4),'May took the examination first. Afterwards she went on holiday.'),'先考试，再度假。'),
q('e-by','独立使用过去截止点','从昨天六点回看，用过去完成时补句。',ctx(fill([blank('By six yesterday, I','the letter.',['had written','will write','have write'])],['had written']),'The speaker finished writing the letter at 5:30 yesterday. The reference point is six yesterday.'),'had written说明到过去截止点已完成。'),
q('e-duration','独立表达持续到过去的状态','补句；不增加后来分开的结论。',ctx(fill([blank('By 2020, Ben','May for three years.',['had known','will know','has know'])],['had known']),'Ben first met May on 1 January 2017. They remained friends until the reference point, 1 January 2020, and were still friends then.'),'had known表示到2020已相识三年，不表示此后不相识。'),
q('e-first','独立区分现在与过去参照','按第一次刚完成的设定回答。',ctx(fill([blank('Yes, I','just read it.',['have','had']),blank('I','never read it before.',['had','have'])],['have','had']),'You are speaking now, just after finishing this book for the first time ever.\n“Have you read it?” Follow the Lesson 120 B model.'),'have just与had never对应两个参照。'),
q('e-reason','独立保留任务完成者','你对May说明为什么没关门，哪句正确？',choice(['It was too late. They had already shut it.','It was too late. I had already shut it.','They will shut it tomorrow.'],'It was too late. They had already shut it.',{context:'Yesterday two visitors shut the door before you reached it. You did not shut it.\nMay asks: “Why didn’t you shut the door?” (They = the visitors)'}),'不把他们完成偷换成我完成。'),
q('e-just','独立运用had just','用过去完成时和just表示刚刚发生。',ctx(fill([blank('I','down when the phone rang.',['had just sat','have just sit','will just sit'])],['had just sat']),'Yesterday I sat down. A moment later the phone rang.'),'just是相对铃响的过去参照。'),
q('e-had-had','独立运用have的过去分词','用过去完成时回看早餐。',ctx(fill([blank('She','breakfast before class began.',['had had','had have','has have'])],['had had']),'Yesterday May finished breakfast at 7:00. Class began at 8:00.'),'had had不是重复错误。'),
q('e-legal','独立保留合法时态选择','在清楚表达先后的语境里，哪项判断正确？',choice(['两句都可以，不把after当必须用had的开关','第一句在任何语境都错','第二句表示没洗手就吃饭'],'两句都可以，不把after当必须用had的开关',{context:'After she washed her hands, she ate.\nAfter she had washed her hands, she ate.'}),'明确指定练某形式不等于禁止其他合法表达。'),
q('e-contrast','独立区分背景和更早完成','按材料的两种状态补句。',ctx(fill([blank('At nine, May',' .',['was writing','had written']),blank('By nine, Ben','the letter.',['had written','was writing'])],['was writing','had written']),'Yesterday at nine May was midway through writing; describe her ongoing action. Ben completed his letter at eight; look back from nine to his completed work.'),'过去进行与过去完成关注的时间关系不同。'),
q('e-mine','独立运用名词性物主代词','补成“她的一位朋友”。',fill([blank('a friend of','',['hers','her','she'])],['hers']),'这里用名词性物主代词hers。'),
q('e-could','独立理解省略','as quickly as they could能确定什么？',choice(['他们尽可能快地逃跑，具体速度未知','他们准确跑了五分钟','他们必定比George跑得快'],'他们尽可能快地逃跑，具体速度未知',{context:'The thieves ran away as quickly as they could.'}),'省略run，不增加速度、时长或比较对象。'),
q('e-boundary','独立核对人物与结果边界','哪项得到结尾支持？',choice(['Henry仍在，George让它接着睡；是否睡着未写','Henry已经睡着且小偷被捕','Henry是留下来的另一个人'],'Henry仍在，George让它接着睡；是否睡着未写',{context:'He couldn’t see anyone… But George’s parrot, Henry, was still there. “Go back to sleep,” George said.'}),'anyone指人，要求不等于已发生结果。'),
q('e-feeling','独立保留经历程度的依据','要写“此前从未这样兴奋”，还需要什么？',choice(['人物对此前经历与这次感受的明确说明','只知道他通过一次考试','只知道考试在星期五'],'人物对此前经历与这次感受的明确说明',{context:'Ben passed a test. We want to add: “He had never been so excited before.” No information about his feelings has been given yet.'}),'通过考试不必然推出某种情绪，更不自动推出此前最高程度。')
];
unit.learning.REFERENCE=[
'本课按导学Grammar学习过去完成时：had＋过去分词。视点在一个过去时刻，回看之前已发生的事或持续到该时刻的状态。had不随人称和单复数变化；过去分词须逐词核对，不能全部当作过去式。',
'否定在had后加not；一般问句把had放在主语前，短答用Yes…had／No…hadn’t。特殊问句把疑问词放在前面，例如What had you done…? 回答时按说话人将you改成I，不机械照抄问句的人称。',
'事件顺序与书写顺序不同。George开灯写在前一句，The thieves had already gone写在后一句，但离开先发生。before和after按真实先后连接；不能只凭哪个从句在前就判较早动作。',
'after／before已交代顺序时，一般过去时与过去完成时有时都可用。课内题若要求突出较早完成，会明确指定过去完成时；不把所有after后的普通过去式都判错。because也不自动决定时态，要看所给事实和表达重点。',
'by＋过去时间、by the end of＋过去期间，给出回看的截止点。had lived、had known可表示持续到过去某时，不证明该时刻之后搬走或关系结束。年数按同月同日的明确日期与连续记录判断，不折算为固定天数。',
'already表示相对参照已发生；just表示刚刚；never表示此前从未。副词不单独决定时态。120课B设定“现在刚第一次做完”，have just…说现在的刚完成，had never…回看这次经历之前；一般问句本身不保证是第一次。',
'120课A按例新增先后条件：第二件事先完成，第一件事随后发生；不是两个过去句的无条件同义改写。D的first本来就交代了顺序。C要先给某人已完成的原因设定；括号You指回答时的听话人，不总改为I。',
'We had had dinner中，第一个had是助动词，第二个had是have（吃）的过去分词。常用变化：go—went—gone；see—saw—seen；take—took—taken；write—wrote—written；leave—left—left；read—read—read（后两者读/red/）。',
'a friend of mine是我的一位朋友；mine不能换成my。my friend, George只介绍同一位朋友，不增加人数。课文由George的朋友讲述，叙述者未命名；a year ago以讲故事的时间为参照，不换算成今天的一年前。',
'What’s up?在本课是“怎么了／发生什么事了？”同类表达的语气还取决于场景和说话方式，不能固定排成友善、强烈、不满的等级；也不能只凭What’s wrong?断定说话人在责怪对方。',
'as quickly as they could省略了run，意思是尽他们所能地快；未给速度值。voice更具体地指说话声，noise可指一般响声；he called中的he指Henry，教材将鹦鹉拟人化，不是又一个男子。',
'故事没有说明财物被盗、抓捕结果或Henry后来是否睡着。couldn’t see anyone指看不见人，并不排除鹦鹉在场。Go back to sleep是要求。练习册never been so proud等程度表达需给明确经历与感受，不能由做成一件事自行推出。以上核对不作为课文自动剧情提示。'
];
unit.learning.MODEL_TITLE='课本小参考 · 120课s–x';
unit.learning.VERB_FORMS=[['单数','thief','/θiːf/'],['复数','thieves','/θiːvz/']];
unit.learning.TIME_MODELS=[['用途','形式','例子'],['过去之前已发生','had + 过去分词','They had already gone.'],['截至过去仍未完成','had not + 过去分词','She hadn’t finished by six.'],['询问过去之前','Had + 主语 + 过去分词?','Had they left before seven?'],['持续到过去','had + 过去分词 + for…','By 2020, she had lived there for five years.'],['两个时间参照','现在刚完成／此前从未','I have just tried it. I had never tried it before.'],['had had','助动词 + have的过去分词','We had had dinner before they arrived.']];
unit.learning.MODELS=[
['s · I asked the price of the car, but they had already sold it.','我问那辆车的价钱，但他们已经把它卖了。','sell'],
['t · I ran to the platform quickly, but the train had already left.','我迅速跑到站台，但火车已经开走了。','train'],
['u · He gave us our exercise books after he had corrected them.','他批改完我们的练习本后，把它们发给了我们。','exercise-book'],
['v · She went on holiday after she had taken the examination.','她考完试后去度假了。','examination'],
['w · She had finished the housework before she went out.','她出门前已经做完了家务。','housework'],
['x · We had had dinner before they arrived.','他们到达前我们已经吃过晚饭了。','dinner']
].map(([en,cn,art])=>({en,cn,image:image(art)}));
unit.learning.WRITING=[
{title:'A · 用after合并句子',answerLines:2,instruction:'保留6题与原例。按例设定第二件事先完成，第一件事随后发生；用过去完成时突出较早动作。这是增加指定时序条件，不是无条件同义改写。每题一个长句，留两行。',examples:['She went home. She typed the letter. → She went home after she had typed the letter.'],items:['He dropped the vase. He took it into the living room.','He bought another car. He sold his old one.','He swept the floor. He dusted everything.','She drank the milk. She boiled it.','He turned off the television. He saw the programme.','He went to bed. He did his homework.']},
{title:'B · 现在刚完成，此前从未',answerLines:2,instruction:'保留6题。教材角色设定：你现在刚第一次完成这件事，此前从未做过。按例写两句，第一句说现在刚完成，第二句回看这次经历之前。问句本身不保证第一次。每题两行。',examples:['Have you met him? → Yes, I have just met him. I had never met him before.'],items:['Have you seen it?','Have you read it?','Have you tried it?','Have you been there?','Have you written a letter in English?','Have you watched this programme?']},
{title:'C · 解释为什么没有再做',answerLines:2,instruction:'保留6题。设定括号所指的人已在那次尝试之前完成，按例写It was too late.及原因。You指回答时的听话人。每题两句，留两行。',examples:['Why didn’t you sweep the floor? (She) → It was too late. She had already swept it.'],items:['Why didn’t you paint the bookcase? (He)','Why didn’t you dust the dressing table? (She)','Why didn’t you telephone him? (You)','Why didn’t you correct it? (You)','Why didn’t you shut the door? (They)','Why didn’t you make the bed? (She)']},
{title:'D · 按first给出的先后改写',answerLines:2,instruction:'保留6题。first已经明确较早事件，用after和过去完成时保留原先后；按答话人的身份保留my／his和物品单复数。每题一个长句，留两行。',examples:['Did you read the book? Yes, but I saw the film first. → I read the book after I had seen the film.'],items:['Did you go to the doctor? Yes, but I made an appointment first.','Did the boss leave the office? Yes, but he finished work first.','Did your wife go out? Yes, but she finished the housework first.','Did your teacher give you your exercise book? Yes, but he corrected it first.','Did your sister go on holiday? Yes, but she took the examination first.','Did you buy a new car? Yes, but I sold my old one first.']}
];
core.unit119120=unit;if(typeof document!=='undefined'&&document.documentElement.dataset.unit===unit.id)core.learningContext=unit;
})(globalThis);

// 从过去完成时的形式过渡到先后次序、截止点和不必使用该时态的情境。
(function (core) {
  core.courseCatalog.limitRequiredQuestions(core.unit119120, {
    grammar: [
      'u119120-v1-g-had',
      'u119120-v1-g-participle',
      'u119120-v1-g-negative',
      'u119120-v1-g-question',
      'u119120-v1-g-earlier',
      'u119120-v1-g-after',
      'u119120-v1-g-by',
      'u119120-v1-g-not-required',
      'u119120-v1-g-transfer-negative',
      'u119120-v1-g-transfer-wh'
    ],
    exam: [
      'u119120-v1-e-thieves',
      'u119120-v1-e-had',
      'u119120-v1-e-order',
      'u119120-v1-e-before',
      'u119120-v1-e-by',
      'u119120-v1-e-first',
      'u119120-v1-e-had-had',
      'u119120-v1-e-legal',
      'u119120-v1-e-contrast',
      'u119120-v1-e-boundary'
    ]
  });
})(globalThis.CanranCore);

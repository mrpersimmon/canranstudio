(function(root){
'use strict';
const core=root.CanranCore,image=name=>'/assets/unit141-142/'+name+'.svg';
const textSource='《新概念英语智慧版1》纸页286–289／PDF319–322',grammarSource='《同步导学》Grammar纸页230–231／PDF244–245；《语法练习册》纸页414–418／PDF428–432';
const rows=[['excited','兴奋的','/ɪkˈsaɪtɪd/','excited'],['get on','登上（车等）','/ɡet ɒn/','get-on'],['middle-aged','中年的','/ˌmɪdl ˈeɪdʒd/','middle-aged'],['opposite','在……对面','/ˈɒpəzɪt/','opposite'],['curiously','好奇地','/ˈkjʊəriəsli/','curiously'],['funny','可笑的；滑稽的','/ˈfʌni/','funny'],['powder','香粉','/ˈpaʊdə/','powder'],['compact','带镜的化妆盒（名词）','/ˈkɒmpækt/','compact'],['kindly','和蔼地','/ˈkaɪndli/','kindly'],['ugly','难看的；丑陋的（评价）','/ˈʌɡli/','ugly'],['amused','感到有趣的','/əˈmjuːzd/','amused'],['smile','微笑','/smaɪl/','smile'],['embarrassed','尴尬的；窘迫的','/ɪmˈbærəst/','embarrassed'],['worried','担心的','/ˈwʌrid/','worried'],['regularly','定期地；经常地','/ˈreɡjələli/','regularly'],['handbag','手提包','/ˈhændbæɡ/','handbag'],['make up','化妆（本课用法）','/meɪk ʌp/','make-up'],['put away','收好；放好','/pʊt əˈweɪ/','put-away']];
const WORDS=rows.map(([en,cn,ph,art])=>({en,cn,ph,image:image(art)}));
const unit={id:'unit141-142',version:1,contentRevision:'train-record-v1',mode:'classroom',title:'Sally的火车初体验',path:'/unit141-142/',start:'learn/words',progress:{learningKey:'canran:unit141-142:learning:v1'},objects:WORDS,learning:{WORDS,FEEDBACK:core.courseCatalog.requireCourseDefinition('lesson49').learning.FEEDBACK},stages:[
{id:'l1',title:'认识旅途里的词语',activities:[['words','旅途小图鉴','cards'],['listen','单词寻宝','cards']],required:['listen']},
{id:'l2',title:'读懂火车里的故事',activities:[['text','火车里的小剧场','book'],['roles','故事小侦探','people']],required:['text','roles']},
{id:'l3',title:'说清动作的对象',activities:[['grammar','语法小工坊','speech']],required:['grammar']},
{id:'l4',title:'核对动作与时间',activities:[['apply','动作记录站','give']],required:['apply']},
{id:'l5',title:'完成旅途挑战',activities:[['exam','综合挑战','star'],['certificate','我的单元纪念卡','star']],required:['exam']}
],questions:{},storyIcon:'train',storyQuestion:'Why was the mother embarrassed?（为什么母亲感到尴尬？）',completionTitles:{listen:'旅途词语认清啦！',roles:'火车里的故事读懂啦！',grammar:'动作的对象说清啦！',apply:'动作记录核对好啦！',exam:'旅途挑战完成！'},reward:{edition:'train-record-v1',title:'旅途记录员',lesson:'Lesson 141–142',scene:'/assets/unit141-142/keepsake-story-v1.webp',alt:'Sally和妈妈坐在火车一侧，蓝外套女士在对面拿着粉盒化妆',color:'#687a93',zones:[['listen','单词寻宝'],['roles','故事小侦探'],['grammar','语法小工坊'],['apply','动作记录站'],['exam','综合挑战']].map(([id,title])=>({id,title}))}};
unit.learning.SPEAKERS={narrator:'妈妈（叙述）',sally:'Sally',lady:'女士'};
// Fifteen original sentences in seventeen reading steps. Narration and quoted speech stay complete.
unit.learning.DIALOGUE=[
['narrator','Last week, my four-year-old daughter, Sally, was invited to a children’s party.','上周，我四岁的女儿Sally受邀参加一个儿童聚会。',1],
['narrator','I decided to take her by train.','我决定带她乘火车去。',2],
['narrator','Sally was very excited','Sally非常兴奋，',3],
['narrator','because she had never travelled on a train before.','因为她以前从未乘过火车。',3],
['narrator','She sat near the window and asked questions about everything she saw.','她坐在窗边，对看到的一切都问个不停。',4],
['narrator','Suddenly, a middle-aged lady got on the train and sat opposite Sally.','突然，一位中年女士上了火车，坐在Sally对面。',5],
['lady','‘Hello, little girl,’ she said.','“你好，小姑娘，”她说。',6],
['narrator','Sally did not answer, but looked at her curiously.','Sally没有回答，而是好奇地看着她。',7],
['narrator','The lady was dressed in a blue coat and a large, funny hat.','那位女士穿着蓝色外套，戴着一顶又大又滑稽的帽子。',8],
['narrator','After the train had left the station, the lady opened her handbag and took out her powder compact.','火车离站后，那位女士打开手提包，拿出了粉盒。',9],
['narrator','She then began to make up her face.','接着，她开始化妆。',10],
['sally','‘Why are you doing that?’ Sally asked.','“你为什么这样做？”Sally问。',11],
['lady','‘To make myself beautiful,’ the lady answered.','“为了把自己打扮漂亮，”女士回答。',12],
['narrator','She put away her compact and smiled kindly.','她收好粉盒，和蔼地微笑着。',13],
['sally','‘But you are still ugly,’ Sally said.','“可是你仍然不好看，”Sally说。',14],
['narrator','Sally was amused,','Sally觉得很有趣，',15],
['narrator','but I was very embarrassed!','而我感到非常尴尬！',15]
].map(([who,text,cn,sourceSentence],i)=>({id:'u141142-line'+(i+1),who,text,cn,sourceSentence,source:textSource}));
const choice=(options,answer,extra={})=>({options,answer,...extra}),blank=(before,after,options)=>({before,after,options}),fill=(blanks,answers)=>({type:'cloze',blanks,answer:JSON.stringify(answers)}),bank=(tokens,answer,slots,suffix='.')=>({type:'wordbank',tokens,slots,answer,suffix}),match=pairs=>({type:'match',pairs:pairs.map(([en,cn],i)=>({id:String(i+1),en,cn})),answer:JSON.stringify(pairs.map((_,i)=>String(i+1)))}),model=(...lines)=>({lines}),ctx=(input,context)=>({...input,context});
const q=(id,target,prompt,input,explanation,hint='')=>{const{context:material,...view}=input;return{id:'u141142-v1-'+id,target,prompt,source:textSource,...view,...(material?{display:{title:prompt,material}}:{}),explanation,hint};};
const g=(id,target,prompt,input,rule,hint='',demo)=>({...q('g-'+id,target,prompt,input,rule,hint),source:grammarSource,workshop:{rule,...(demo?{model:demo}:{})}});
unit.questions.listen=[
q('v-feelings','区分三种感受','配好三个词。',match([['excited','兴奋的'],['amused','感到有趣的'],['embarrassed','尴尬的']]),'三种感受不同，不因都以-ed结尾就合成同一种意思。'),
q('v-travel','认识位置动作和频率','配好三个词或词组。',match([['opposite','在……对面'],['get on','登上（车等）'],['regularly','定期地；经常地']]),'位置、登车动作和频率各自表达不同信息。'),
q('v-curiously','定位好奇地','点出表示“好奇地”的词。',{type:'locate',fragments:['Sally looked at her ',{value:'curiously'},' and did not ',{value:'answer'},'.'],options:['curiously','answer'],answer:'curiously'},'curiously说明看的方式。'),
q('v-funny','按帽子语境理解funny','这里的funny描述什么？',choice(['帽子显得滑稽','Sally已经担心起来','女士正在离开火车'],'帽子显得滑稽',{context:'The story describes “a large, funny hat”. The word funny is describing the hat.'}),'funny在这里修饰帽子，不表示某人已经觉得有趣。'),
q('v-compact','区分粉盒与香粉','配好物品与动作。',match([['powder','香粉'],['compact','带镜的化妆盒'],['smile','微笑']]),'compact在本篇是名词，指化妆盒。'),
q('v-kindly','理解副词与人物感受','smiled kindly表示什么？',choice(['和蔼地微笑','担心地离开','把帽子放好'],'和蔼地微笑',{context:'The lady put away her compact and smiled kindly.'}),'kindly说明女士微笑的方式，不代表所有人物的感受相同。'),
q('v-away','区分拿出与收好','put away her compact表示什么？',choice(['把粉盒收好','刚把粉盒拿出来','把粉盒送给Sally'],'把粉盒收好',{context:'First the lady took out her compact. Later she put away her compact.'}),'take out与put away是不同方向的动作，原文没有赠送。'),
q('v-worried','区分担心与兴奋','哪一个词符合Ben现在的感受？',choice(['worried','excited','middle-aged'],'worried',{context:'Ben cannot find his schoolbag and is anxious about it. The question asks about his feeling, not his age.'}),'worried表示担心；middle-aged说明年龄阶段。')
];
unit.questions.roles=[
q('r-invite','识别邀请的接受者','原文明确谁受到了邀请？',choice(['Sally','那位中年女士','火车司机'],'Sally',{context:'“Last week, my four-year-old daughter, Sally, was invited to a children’s party.” The narrator is Sally’s mother.'}),'Sally接受邀请；这句话没有给出邀请人的姓名。'),
q('r-excited','区分兴奋原因与出行决定','原文明确Sally为什么兴奋？',choice(['她以前从未乘过火车','她已经收到了女士的粉盒','她刚从聚会回来'],'她以前从未乘过火车',{context:'“Sally was very excited because she had never travelled on a train before.”'}),'because解释Sally的兴奋，不自动成为母亲选择交通方式的明确理由。'),
q('r-seat','保留人物位置','哪种座位关系符合原文？',choice(['Sally靠窗，女士坐在她对面','女士坐在Sally身后','Sally一直站在车门外'],'Sally靠窗，女士坐在她对面',{context:'“She sat near the window.” Later, a lady “got on the train and sat opposite Sally”. She in the first sentence is Sally.'}),'near the window和opposite分别给出Sally与女士的位置。'),
q('r-order','读懂先后发生','拿出粉盒前，哪件事已发生？',choice(['火车已经离开车站','Sally已经向女士道歉','女士已经下车'],'火车已经离开车站',{context:'“After the train had left the station, the lady opened her handbag and took out her powder compact.”'}),'先离站，再打开手提包并拿出粉盒；不补原文没有的事件。'),
q('r-purpose','区分目的与结果','女士的回答说明了什么？',choice(['她化妆的目的','她已经得到了Sally的赞美','她已经到达聚会'],'她化妆的目的',{context:'Sally asks, “Why are you doing that?” The lady answers, “To make myself beautiful.”'}),'To make myself beautiful说明目的，不证明别人已同意她变漂亮。'),
q('r-compact','核对物品去向','女士接下来怎样处理粉盒？',choice(['收好自己的粉盒，并和蔼地微笑','送给Sally','丢出窗外'],'收好自己的粉盒，并和蔼地微笑',{context:'“She put away her compact and smiled kindly.” She refers to the lady.'}),'物品仍属于女士，没有交给其他人。'),
q('r-opinion','不把人物评价当事实','关于ugly，哪种理解有原文依据？',choice(['这是Sally说出的外貌评价','这是所有乘客一致确认的事实','这是妈妈夸奖女士的话'],'这是Sally说出的外貌评价',{context:'“‘But you are still ugly,’ Sally said.” No other passenger gives an opinion about the lady’s appearance.'}),'保留人物原话及归属，不把外貌评价教成客观结论。'),
q('r-ending','核对两人的不同感受','最后Sally与妈妈分别怎样？',choice(['Sally觉得有趣，妈妈感到尴尬','两个人都很生气','妈妈觉得有趣，Sally感到尴尬'],'Sally觉得有趣，妈妈感到尴尬',{context:'After Sally’s comment, the narrator says, “Sally was amused, but I was very embarrassed!” The narrator is her mother.'}),'but对比两个人的感受；原文未写后续责罚或道歉。')
];
unit.questions.grammar=[
g('focus','把动作接受者放在句首','从收到邀请的人开始，保留谁邀请了谁。',choice(['Anna was invited by Tom.','Tom was invited by Anna.','Anna invited Tom.'],'Anna was invited by Tom.',{context:'Tom invited Anna. Retell the same event beginning with Anna, and keep Tom’s identity.'}),'被动表达改变句子的关注点，不调换事件中邀请人和受邀者。','谁做动作，谁接受动作？',model(['Mia helped Ben. → Ben was helped by Mia.'])),
g('present','一般现在时被动与单复数','补好固定安排。',ctx(fill([blank('The room','cleaned every day.',['is','are']),blank('The windows','cleaned every week.',['are','is'])],['is','are']),'A cleaner follows these regular routines: one room daily; several windows weekly. Describe the same routines beginning with the objects.'),'一般现在时被动用am／is／are加过去分词，be与新主语一致。','现在句首是一间还是多扇？',model(['Someone repairs the bike regularly. → It is repaired regularly.'])),
g('past','一般过去时被动与单复数','保留已经完成的过去动作。',ctx(fill([blank('The car','repaired yesterday.',['was','were']),blank('The flowers','watered yesterday.',['were','was'])],['was','were']),'Yesterday someone completed both jobs: repairing one car and watering several flowers. Report those completed jobs in the past.'),'过去被动用was／were加过去分词，不丢掉原来的过去时间。','新主语是单数还是复数？',model(['They opened the door yesterday. → The door was opened yesterday.'])),
g('participle','区分过去式与过去分词','保留带他去学校这件事。',ctx(fill([blank('He was','to school by them.',['taken','took','take'])],['taken']),'They took him to school. Begin with He was ... and preserve the same event and agent.'),'take的过去式是took，被动结构在be后用过去分词taken。','be后需要哪一种词形？',model(['They saw her. → She was seen by them.'])),
g('progressive','正在进行的被动动作','组织仍在进行的粉刷记录。',ctx(bank(['The wall','is being','painted','now','is painting'],'The wall is being painted now',4),'Workers are painting the wall now. The work is still in progress. Begin with The wall and keep that meaning.'),'is being painted表示正在被粉刷；墙本身不是刷墙的人。','别漏掉正在进行的那一层。',model(['They are repairing the bike. → The bike is being repaired.'])),
g('future','尚未发生的将来被动','组织明天寄出的安排。',ctx(bank(['The letter','will be','sent','tomorrow','will sent'],'The letter will be sent tomorrow',4),'Today is 16 October 2026. The stated plan is to send the letter on 17 October; it has not been sent. Use will and begin with The letter.'),'will be sent表达将来的安排，不是已寄出的记录。','will后还缺哪一部分？',model(['They will repair the gate. → The gate will be repaired.'])),
g('agent','by短语可省但信息量有差别','这两句应怎样理解？',choice(['两句语法都成立，第二句还说明了修理者','第一句缺by短语，所以一定错','第二句表示车修理了Ben'],'两句语法都成立，第二句还说明了修理者',{context:'A: The car was repaired. B: The car was repaired by Ben. In this context Ben really repaired the car.'}),'被动句不总需要by短语；题目要求保留具体行动者时，则不能把那条信息丢掉。','哪句额外回答了谁做的？',model(['Someone cleaned the room. → The room was cleaned.'])),
g('pronouns','接受者改作主语时的人称形式','从被邀请的我开始表达。',ctx(fill([blank('','invited to the club every week.',['I am','Me am','I is'])],['I am']),'Someone invites me to the club every week. I describe the same regular invitation with myself as the grammatical subject.'),'me变为主语I，搭配am；是否知道邀请人不影响主语形式。','句首的我用哪种形式？',model(['They invited us. → We were invited.'])),
g('particle','被动表达保留短语中的小词','保留开灯这个动作。',ctx(bank(['The lights','were','turned on','yesterday','turned'],'The lights were turned on yesterday',4),'Someone turned on the lights yesterday. Begin with The lights, keep the past event, and do not change switching on into another action.'),'turn on中的on是原动作的一部分，改成被动时仍需保留。','小词on带来的意思不能丢。',model(['They turned off the lamp. → The lamp was turned off.'])),
g('negative','否定被动保留未发生','补好昨天没有寄出的记录。',ctx(fill([blank('The letter','sent yesterday.',['was not','did not','was'])],['was not']),'The record explicitly states that nobody sent the letter yesterday. Use a past passive sentence beginning with The letter.'),'was not sent保留否定；did not sent既不符合形式，也不是本题指定结构。','未发生这条事实在哪里表达？',model(['They did not repair the bike. → The bike was not repaired.'])),
g('question','被动疑问句移动be','用过去被动询问这封信。',choice(['Was the letter sent yesterday?','Did the letter sent yesterday?','Was sent the letter yesterday?'],'Was the letter sent yesterday?',{context:'You do not know whether someone sent the letter yesterday. Ask using a past passive question with the subject the letter.'}),'一般过去时被动问句把was放在主语前；不要把未知改成已发生。','把哪一个词放到主语前？',model(['The door was opened. → Was the door opened?'])),
g('state','不把所有be加-ed都当被动动作','这两个句子分别着重表达什么？',choice(['A说明感受，B说明收到邀请的动作','A和B都必定说明有人给她穿衣服','A一定是被动动作，B只是年龄'],'A说明感受，B说明收到邀请的动作',{context:'A: She is worried about her lost bag. B: She was invited to a party by Anna.'}),'worried在A中描述感受；不能只看到be和-ed就认定同一种被动动作。','句子在说感受还是谁做了什么？',model(['She is excited about the trip. 描述感受。','She was helped by Ben. 说明接受了帮助。'])),
g('time','时间词不是机械开关','现在的固定安排应怎样表达？',choice(['The room is cleaned every day.','The room is being cleaned every day at this exact moment.','The room was clean every day.'],'The room is cleaned every day.',{context:'The speaker describes the current daily cleaning routine. Nobody is cleaning the room at this moment. Keep the passive form and the regular-routine meaning.'}),'谈当前的固定安排用一般现在时；now或当前并不必然表示动作正在发生。','描述每天的安排，还是眼前的过程？',model(['The door is checked every morning. 固定安排。','The door is being checked now. 眼前正在检查。'])),
g('factreply','否定问句依照事实回应','分别根据两条记录作答。',ctx(fill([blank('A: Wasn’t the car repaired? —',', it was.',['Yes','No']),blank('B: Weren’t the flowers watered? —',', they weren’t.',['No','Yes'])],['Yes','No']),'A record: the car was repaired yesterday. B record: the flowers were not watered yesterday. Answer each question from its own record.'),'肯定事实答Yes，否定事实答No；不逐字套中文的附和说法。','分别看每条记录是否真的发生。',model(['Wasn’t the door opened? 已明确开过：Yes, it was.'])),
g('age','年龄作定语与表语','补好两种年龄表达。',ctx(fill([blank('Sally is a','girl.',['four-year-old','four-years-old']),blank('She is','.', ['four years old','four year old'])],['four-year-old','four years old']),'Sally is four years of age. The first blank describes girl before the noun; the second states her age after is.'),'名词前的four-year-old中year用单数；陈述年龄用four years old。','后面是否还有被修饰的girl？',model(['a six-year-old child / The child is six years old.']))
];
unit.questions.apply=[
q('a-status','从真实记录区分完成进行和计划','哪项记录可以用is being painted描述？',choice(['Room B','Room A','the letter'],'Room B',{context:'Fictional work record at 10:00 on 16 October 2026. Room A was cleaned and finished on 15 October. Room B is still undergoing painting now. The letter is planned for dispatch on 17 October and has not been sent.',image:image('work-record'),imageAlt:'记录时刻16 October 2026 10:00：Room A cleaned，15 Oct，finished；Room B painting，now，in progress；letter send，17 Oct，planned'}),'先核对正在进行的对象，再选择对应表达；计划不是已完成。'),
q('a-direction','根据记录保持动作方向','哪句保留了卡片中的邀请关系？',choice(['Sam was invited by Mia.','Mia was invited by Sam.','Sam invited Mia.'],'Sam was invited by Mia.',{context:'Fictional invitation record: Mia invited Sam on 15 October 2026. Sam received the invitation. Retell the event starting with the receiver, Sam.',image:image('invitation-record'),imageAlt:'15 October 2026：Mia为邀请人，箭头指向收到邀请的Sam；两人姓名和角色均明确'}),'句子焦点改变，邀请方向不能反过来。'),
q('a-reply','回应所问的行动者','根据记录，选择合适的下一句。',choice(['It was repaired by Ben.','It will be repaired tomorrow.','Ben was repaired by the bike.'],'It was repaired by Ben.',{context:'The record says Ben repaired the bicycle yesterday. Anna asks, “Who repaired the bicycle?” She needs the person’s identity.'}),'已经知道修理者，回应应保留Ben，而不是只换一个时间。'),
q('a-future','保留将来安排与分词','按尚未执行的计划补句。',ctx(fill([blank('The parcels','',['will be','were','are being']),blank('','tomorrow.',['sent','send','sended'])],['will be','sent']),'Today is 16 October 2026. The parcels are scheduled to be sent on 17 October; sending has not started. Use will and passive voice.'),'计划用will be sent，不伪装成已经寄出或正在寄出。'),
q('a-particle','保留过去动作的完整短语','组织关灯记录。',ctx(bank(['The lights','were','turned off','last night','turned on'],'The lights were turned off last night',4),'A caretaker turned off the lights last night. Begin with The lights and keep exactly the same action and time.'),'on和off不能因为形式相近就互换。'),
q('a-evidence','不把推测写成明确原因','原文明确解释了谁的原因？',choice(['解释Sally为何兴奋；没有明确说明妈妈为何选择火车','明确说妈妈为了省钱而坐火车','明确说火车是唯一可以乘坐的交通工具'],'解释Sally为何兴奋；没有明确说明妈妈为何选择火车',{context:'The full relevant passage is: “I decided to take her by train. Sally was very excited because she had never travelled on a train before.” No further reason for the mother’s transport choice is supplied.'}),'可以讨论合理推测，但推测不能冒充原文明说的选择原因。'),
q('a-state','服装描述不凭空添加行动者','这句话明确告诉我们什么？',choice(['女士当时穿着蓝色外套','Sally给女士穿上了外套','外套正在被别人染成蓝色'],'女士当时穿着蓝色外套',{context:'The lady was dressed in a blue coat. No person dressing her and no action of dyeing the coat is described.'}),'be dressed in在这里描述穿着，不凭空补一个帮她穿衣的人。'),
q('a-routine','用接受者描述固定安排','按日常记录补好两个对象。',ctx(fill([blank('The furniture','dusted every day.',['is','are']),blank('The floors','washed every day.',['are','is'])],['is','are']),'A cleaner follows a daily routine: dusting the furniture and washing the floors. This describes the routine, not a job in progress.'),'furniture在这里按不可数名词用is，复数floors用are。')
];
unit.questions.exam=[
q('e-words','独立辨认本课词义','配好三个词。',match([['worried','担心的'],['regularly','定期地；经常地'],['compact','带镜的化妆盒']]),'按本课词义区分感受、频率和物品。'),
q('e-present','独立选择现在被动的be','补好固定安排。',ctx(fill([blank('The gate','checked every morning.',['is','are']),blank('The desks','cleaned every afternoon.',['are','is'])],['is','are']),'These are regular routines: a guard checks one gate each morning and cleaners clean several desks each afternoon. Start with the objects.'),'保持日常安排，并让be与句首对象一致。'),
q('e-past','独立选择过去被动的be','保留昨天完成的记录。',ctx(fill([blank('The books','returned yesterday.',['were','was']),blank('The bag','found yesterday.',['was','were'])],['were','was']),'Both actions were completed yesterday: returning several books and finding one bag. Describe those past events.'),'过去动作不改成正在发生，单复数分别核对。'),
q('e-participle','独立判断不规则分词','补好带她去学校的记录。',ctx(fill([blank('She was','to school.',['taken','took','take'])],['taken']),'Someone took Anna to school. Begin with She was ... and preserve the event.'),'被动形式用taken。'),
q('e-progressive','独立表达正在被做','保留当前尚未完成的修理。',choice(['The bike is being repaired now.','The bike is repairing now.','The bike was repaired yesterday.'],'The bike is being repaired now.',{context:'A mechanic is repairing the bike at this moment. The work is not finished. Begin with The bike and describe this ongoing work.'}),'is being repaired保留正在接受修理的过程。'),
q('e-future','独立组织将来被动','按计划组织尚未寄出的消息。',ctx(bank(['The message','will be','sent','tomorrow','will sent'],'The message will be sent tomorrow',4),'Today is 16 October 2026. The message is planned for 17 October and has not been sent. Use will and begin with The message.'),'will be sent保留计划及被动结构。'),
q('e-agent','独立核对by与信息量','哪种判断准确？',choice(['两句都可用，B还给出具体行动者','A没有by，所以必定不合语法','B表示Anna被门打开'],'两句都可用，B还给出具体行动者',{context:'Anna opened the door. A: The door was opened. B: The door was opened by Anna.'}),'省略行动者不使被动句自动错误，但具体信息减少了。'),
q('e-pronouns','独立更换宾语与主语形式','补好以我们为主语的过去表达。',ctx(fill([blank('','invited yesterday.',['We were','Us were','We was'])],['We were']),'They invited us yesterday. We report the same event beginning with the invited people.'),'us作新主语时变We，过去搭配were。'),
q('e-particle','独立保留动词小词','保持打开水龙头这件事。',ctx(bank(['The taps','were','turned on','this morning','turned off'],'The taps were turned on this morning',4),'Someone turned on the taps this morning. The action was completed. Begin with The taps and preserve the action.'),'turn on改被动仍保留on。'),
q('e-negative','独立保留否定事实','按未发生的记录补句。',ctx(fill([blank('The windows','opened yesterday.',['were not','did not','were'])],['were not']),'The record explicitly states that nobody opened these windows yesterday. Use past passive voice.'),'were not opened不把未发生写成已发生。'),
q('e-question','独立组织被动问句','询问这辆车昨天是否修过。',choice(['Was the car repaired yesterday?','Did the car repaired yesterday?','Was repaired the car yesterday?'],'Was the car repaired yesterday?',{context:'The repair status is unknown. Ask a past passive question with the subject the car; do not state an answer.'}),'was放在主语前，repaired保留在主语后。'),
q('e-state','独立区分感受与被动事件','哪种理解符合这两个句子？',choice(['A描述感受，B说明接受了帮助','A证明孩子们正在给别人化妆','A和B都只说明衣服颜色'],'A描述感受，B说明接受了帮助',{context:'A: The children are excited about the trip. B: The children were helped by Anna.'}),'相似外形不能代替句中意义。'),
q('e-time','独立核对持续过程和惯常安排','这项当前固定制度应怎样表达？',choice(['The windows are checked every day.','The windows are being checked at this moment.','The windows checked someone every day.'],'The windows are checked every day.',{context:'A school currently has a daily window-checking routine. No checking is taking place at this moment. Use passive voice to report the routine.'}),'当前制度仍可用一般现在时，不自动变成正在进行。'),
q('e-factreply','独立回应否定问句','根据各自记录补好回答。',ctx(fill([blank('A: Wasn’t the letter sent? —',', it was.',['Yes','No']),blank('B: Weren’t the desks cleaned? —',', they weren’t.',['No','Yes'])],['Yes','No']),'A record: the letter was sent. B record: the desks were not cleaned. Answer each question according to its stated fact.'),'肯定与否定回应以各条事实为准。'),
q('e-age','独立表达年龄','补好同一年龄的两种表达。',ctx(fill([blank('Ben is a','boy.',['five-year-old','five-years-old']),blank('Ben is','.', ['five years old','five year old'])],['five-year-old','five years old']),'Ben’s age is five. The first blank modifies boy; the second states his age after is.'),'复合定语中的year与直接陈述年龄时的years分别处理。'),
q('e-sequence','独立核对时间先后','哪种顺序有原文依据？',choice(['火车离站在先，女士拿出粉盒在后','女士下车后才拿出粉盒','Sally到达聚会后才上车'],'火车离站在先，女士拿出粉盒在后',{context:'“After the train had left the station, the lady opened her handbag and took out her powder compact.”'}),'先后依据完整句意，不仅凭单个时间词。'),
q('e-opinion','独立区分评价与事实','Sally这句话能证明什么？',choice(['Sally作出了这个评价，不能推出所有人都这样认为','所有人公认女士难看','妈妈说了这句话'],'Sally作出了这个评价，不能推出所有人都这样认为',{context:'“‘But you are still ugly,’ Sally said.” No statement from all the passengers is given.'}),'说话人和观点归属不能丢失。'),
q('e-purpose','独立区别目的与实现','To make myself beautiful能证明结果实现了吗？',choice(['不能，这里说明女士的目的','能，所有人已经同意结果','能，而且Sally已经道歉'],'不能，这里说明女士的目的',{context:'The lady answers why she is making up her face: “To make myself beautiful.” No agreement about the result is supplied.'}),'目的不自动证明结果，也不补写道歉。'),
q('e-evidence','独立核对未明说的原因','哪句记录最忠实于原文？',choice(['妈妈决定坐火车；选择火车的具体原因未明说','妈妈明确说火车票最便宜','妈妈明确说她没有其他选择'],'妈妈决定坐火车；选择火车的具体原因未明说',{context:'“I decided to take her by train. Sally was very excited because she had never travelled on a train before.” This is the whole relevant passage.'}),'because解释Sally的兴奋，不能直接挪作母亲明确说出的理由。'),
q('e-object','独立保留行动者与接受者','从受到帮助的人开始，保留原事件。',choice(['Mia was helped by Sam.','Sam was helped by Mia.','Mia helped Sam.'],'Mia was helped by Sam.',{context:'Sam helped Mia yesterday. Retell the same event starting with Mia and keep who helped her.'}),'句首改变不使动作方向反转。')
];
unit.questions.grammar.push(g('by-case','by后使用代词宾格','保留做事的人，补好by后的人称。',ctx(fill([blank('The window was opened by','.', ['him','he'])],['him']),'Ben opened the window. Replace the name Ben with a pronoun after by; the doer is still Ben.'),'by后使用宾格him，不因他是做动作的人就写he。','这里的代词在介词后，还是句首？',model(['Anna cleaned the room. → The room was cleaned by her.'])));
unit.questions.exam.push(q('e-by-case','独立选择by后的代词','保留原来的行动者。',ctx(fill([blank('The boxes were carried by','.', ['them','they'])],['them']),'They carried the boxes. Retell the same event beginning with The boxes and keep the doers as a pronoun after by.'),'by后用them；动作接受者是boxes。'));
unit.learning.REFERENCE=[
'被动表达把接受动作的人或物放在句首，核心形式是be加过去分词。Someone invited Sally to a party. → Sally was invited to a party. 句子关注点改变，事件方向不反转。主语可以是人，也可以是物。',
'导学Grammar的四种形式：am／is／are＋过去分词；am／is／are being＋过去分词；was／were＋过去分词；will be＋过去分词。分别结合固定安排、正在进行、过去事件和将来安排练习，不只记时间词。',
'导学原例：The door is locked.／The house is being painted by them.／The key was left at home.／The letter will be sent by the postman soon. 门锁着也可按语境描述状态；只有一句The door is locked时，不强作唯一的事件／状态分类题。',
'过去式和过去分词不能一概视为同形：take—took—taken，write—wrote—written；规则动词repair—repaired—repaired和部分同形动词shut—shut—shut另行核对。be随主语和时态变化，分词不因主语复数加s。',
'by可以说明谁做动作，后接代词宾格如by him／by them；不知行动者或无需提及时可以省略。若任务要求保留明确行动者，省去by短语会丢掉信息，但省略本身不是普遍语法错误。him作新主语变he，us变we，me变I。',
'短语里的小词随原动作保留：turn on → be turned on，turn off → be turned off；on和off不能互换。否定在be后加not；一般过去时被动问句把was／were放在主语前，不套成did＋过去分词。',
'be后面出现-ed不必然都是被动动作。excited／worried／embarrassed可描述感受；本课was dressed in描述女士穿着蓝色外套，不自行补出谁给她穿衣。是否表达动作、状态或感受，要读完整语境。',
'否定问句按事实回应：Wasn’t it repaired? 明确修过时答Yes, it was；明确没修时答No, it wasn’t。疑问本身没有给出事实，练习必须另外提供记录。',
'four-year-old放在daughter前作修饰，year用单数；直接说年龄则为She is four years old.。To make myself beautiful在此说明女士化妆的目的，不证明结果已实现。',
'原文没有给出邀请人的姓名，也没有写Sally到达聚会、赠送粉盒、道歉或受罚。母亲选择火车的具体原因未明说；because明确解释Sally为何兴奋。142A2保留原题，课堂可讨论有标记的推测，不能把推测写成唯一原文答案。',
'ugly是Sally说出的评价，funny是原叙述对帽子的描述；不据此要求给现实中的人评定外貌。原句与归属完整保留，画面不丑化人物。妈妈的尴尬和Sally觉得有趣是两个不同感受。',
'142B按原例假设所问动作定期发生；142C按原例假设动作在当天早晨已完成。题干的疑问形式本身不证明这些事实，纸笔指令明确给定练习前提，不能据问句推出现实已发生。'
];
unit.learning.MODEL_TITLE='课本小参考 · 142课1–8';
unit.learning.STRUCTURE_MODELS=[['表达任务','语境','被动表达'],['固定安排','每周修理','The bike is repaired every week.'],['正在进行','修理尚未完成','The bike is being repaired.'],['过去事件','昨天已完成修理','The bike was repaired yesterday.'],['将来安排','已说明计划，尚未执行','The bike will be repaired tomorrow.']];
unit.learning.VERB_FORMS=[['原形','take','/teɪk/'],['过去式','took','/tʊk/'],['过去分词','taken','/ˈteɪkən/'],['原形','meet','/miːt/'],['过去式','met','/met/'],['过去分词','met','/met/'],['原形','buy','/baɪ/'],['过去式','bought','/bɔːt/'],['过去分词','bought','/bɔːt/'],['原形','sweep','/swiːp/'],['过去式','swept','/swept/'],['过去分词','swept','/swept/'],['原形','tell','/tel/'],['过去式','told','/təʊld/'],['过去分词','told','/təʊld/'],['原形','shut','/ʃʌt/'],['过去式','shut','/ʃʌt/'],['过去分词','shut','/ʃʌt/'],['原形','write','/raɪt/'],['过去式','wrote','/rəʊt/'],['过去分词','written','/ˈrɪtn/'],['原形','send','/send/'],['过去式','sent','/sent/'],['过去分词','sent','/sent/']];
unit.learning.MODELS=[
['1 · She is embarrassed.','她感到尴尬。','embarrassed'],['2 · They are worried.','他们感到担心。','worried'],
['3 · Does anyone ever repair this car?','有人修理这辆车吗？','repair'],['4 · Someone repairs it regularly. It is repaired regularly.','有人定期修理它。它定期得到修理。','repair'],
['5 · Does anyone ever correct these exercise books?','有人批改这些练习本吗？','exercise-books'],['6 · Someone corrects them regularly. They are corrected regularly.','有人定期批改它们。它们定期得到批改。','exercise-books'],
['7 · Did anyone meet him at the station this morning?','今天早晨有人在车站接他吗？','station'],['8 · Someone met him at the station this morning. He was met at the station this morning.','今天早晨有人在车站接他。他今天早晨在车站得到了迎接。','station']
].map(([en,cn,art])=>({en,cn,image:image(art)}));
unit.learning.WRITING=[
{title:'A · 根据141课回答',answerLines:[1,2,1,1,2,2,1,1],instruction:'保留原题，依原文回答。第2题未明说妈妈选择火车的原因：先写原文未说明，再在课堂讨论标明是推测的可能理由，不当作唯一答案。第5、6题留两行写完整衣着和动作。',examples:[],items:['How old is Sally?','Why did Sally’s mother decide to take her by train?','Where did Sally sit?','Who got on the train?','How was the lady dressed?','What did the lady do?','Why did the lady make up her face?','Did Sally think the lady was beautiful?']},
{title:'B · 定期发生的动作',answerLines:2,instruction:'每题两句，按原例分别用主动和被动回答。本练习明确假设所问动作定期发生；这个前提不来自问句本身。单复数和动词短语均保留。',examples:['Does anyone ever open this window?\nSomeone opens it regularly.\nIt is opened regularly.','Does anyone ever open these windows?\nSomeone opens them regularly.\nThey are opened regularly.'],items:['Does anyone ever air this room?','Does anyone ever clean these rooms?','Does anyone ever empty this basket?','Does anyone ever sharpen this knife?','Does anyone ever turn on these taps?','Does anyone ever water these flowers?','Does anyone ever repair this car?','Does anyone ever dust this cupboard?','Does anyone ever correct these exercise books?','Does anyone ever shut this window?']},
{title:'C · 已发生的过去动作',answerLines:2,instruction:'每题两句，按原例用主动和被动回答。本练习假设动作在当天早晨已完成，被动句保留this morning；不是让你从一个问句推测真实记录。注意不规则过去分词。',examples:['Did anyone open this window?\nSomeone opened it.\nIt was opened this morning.','Did anyone open these windows?\nSomeone opened them.\nThey were opened this morning.'],items:['Did anyone water these flowers?','Did anyone repair this car?','Did anyone dust this cupboard?','Did anyone correct these exercise books?','Did anyone shut this window?','Did anyone buy these models?','Did anyone sweep this floor?','Did anyone take them to school?','Did anyone meet them at the station?','Did anyone tell them?']}
];
core.unit141142=unit;if(typeof document!=='undefined'&&document.documentElement.dataset.unit===unit.id)core.learningContext=unit;
})(globalThis);

// 覆盖不同时态的被动语态、动词短语与状态区别，保留 by 后代词宾格两处核查。
(function (core) {
  core.courseCatalog.limitRequiredQuestions(core.unit141142, {
    grammar: [
      'u141142-v1-g-focus',
      'u141142-v1-g-present',
      'u141142-v1-g-past',
      'u141142-v1-g-participle',
      'u141142-v1-g-progressive',
      'u141142-v1-g-future',
      'u141142-v1-g-particle',
      'u141142-v1-g-question',
      'u141142-v1-g-state',
      'u141142-v1-g-by-case'
    ],
    exam: [
      'u141142-v1-e-present',
      'u141142-v1-e-participle',
      'u141142-v1-e-progressive',
      'u141142-v1-e-future',
      'u141142-v1-e-pronouns',
      'u141142-v1-e-state',
      'u141142-v1-e-factreply',
      'u141142-v1-e-sequence',
      'u141142-v1-e-evidence',
      'u141142-v1-e-by-case'
    ]
  });
})(globalThis.CanranCore);

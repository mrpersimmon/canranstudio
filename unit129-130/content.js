(function(root){
'use strict';
const core=root.CanranCore,image=name=>'/assets/unit129-130/'+name+'.svg';
const textSource='《新概念英语智慧版1》纸页262–265／PDF295–298',grammarSource='《同步导学》Grammar纸页215／PDF229；《语法练习册》纸页379–384／PDF393–398';
const rows=[['wave','招手','/weɪv/','wave'],['track','跑道','/træk/','track'],['mile','英里','/maɪl/','mile'],['overtake','从后面超越；超车','/ˌəʊvəˈteɪk/','overtake'],['speed limit','限速','/ˈspiːd ˌlɪmɪt/','speed-limit'],['dream','思想不集中；做梦','/driːm/','dream'],['sign','标记；牌子','/saɪn/','sign'],['driving licence','驾驶执照','/ˈdraɪvɪŋ ˈlaɪsəns/','licence'],['charge','罚款（本课用法）','/tʃɑːdʒ/','charge'],['darling','亲爱的（称呼）','/ˈdɑːlɪŋ/','darling'],['advice','劝告；建议','/ədˈvaɪs/','advice'],['careful','小心的；仔细的','/ˈkeəfəl/','careful'],['slowly','慢慢地','/ˈsləʊli/','slowly'],['stop','停下','/stɒp/','stop'],['again','再一次','/əˈɡen/','again'],['officer','警官','/ˈɒfɪsə/','officer'],['yesterday','昨天','/ˈjestədeɪ/','yesterday'],['next time','下次','/nekst taɪm/','next-time']];
const WORDS=rows.map(([en,cn,ph,art])=>({en,cn,ph,image:image(art)}));
const unit={id:'unit129-130',version:1,contentRevision:'road-advice-v1',mode:'classroom',title:'路边的一次提醒',path:'/unit129-130/',start:'learn/words',progress:{learningKey:'canran:unit129-130:learning:v1'},objects:WORDS,learning:{WORDS,FEEDBACK:core.courseCatalog.requireCourseDefinition('lesson49').learning.FEEDBACK},stages:[
{id:'l1',title:'认识路边的词语',activities:[['words','路边小图鉴','cards'],['listen','单词寻宝','cards']],required:['listen']},
{id:'l2',title:'读懂三人的对话',activities:[['text','路边小剧场','book'],['roles','故事小侦探','people']],required:['text','roles']},
{id:'l3',title:'推测过去并给建议',activities:[['grammar','语法小工坊','speech']],required:['grammar']},
{id:'l4',title:'核对当时的线索',activities:[['apply','线索小记录员','give']],required:['apply']},
{id:'l5',title:'完成线索挑战',activities:[['exam','综合挑战','star'],['certificate','我的单元纪念卡','star']],required:['exam']}
],questions:{},storyIcon:'sign',storyQuestion:'What does Ann advise her husband to do next time?（Ann建议她的丈夫下次做什么？）',completionTitles:{listen:'路边词语认清啦！',roles:'三人的对话读懂啦！',grammar:'过去推测学会啦！',apply:'当时的线索理清啦！',exam:'线索挑战完成！'},reward:{edition:'road-advice-v1',title:'线索辨别员',lesson:'Lesson 129–130',scene:'/assets/unit129-130/keepsake-story-v1.webp',alt:'Gary向警察出示一张驾照，Ann在旁听他们交谈',color:'#75899f',zones:[['listen','单词寻宝'],['roles','故事小侦探'],['grammar','语法小工坊'],['apply','线索小记录员'],['exam','综合挑战']].map(([id,title])=>({id,title}))}};
unit.learning.SPEAKERS={ann:'Ann',gary:'Gary',policeman:'Policeman'};
unit.learning.DIALOGUE=[
['ann','Look, Gary! That policeman’s waving to you. He wants you to stop.','看，Gary！那位警察正在向你招手。他要你停下来。'],
['policeman','Where do you think you are? On a race track? You must have been driving at seventy miles an hour.','你以为你在哪里？在赛车道上吗？你刚才一定是在以每小时70英里的速度开车。'],
['gary','I can’t have been.','我当时不可能开得那么快。'],
['policeman','I was doing eighty when I overtook you.','我超过你时，正以每小时80英里的速度行驶。'],
['policeman','Didn’t you see the speed limit?','难道你没看见限速牌吗？'],
['gary','I’m afraid I didn’t, officer. I must have been dreaming.','恐怕我没看见，警官。我当时一定走神了。'],
['ann','He wasn’t dreaming, officer. I was telling him to drive slowly.','警官，他当时没有走神。我正在告诉他开慢一点。'],
['gary','That’s why I didn’t see the sign.','所以我才没看见那个牌子。'],
['policeman','Let me see your driving licence.','让我看一下你的驾驶执照。'],
['policeman','I won’t charge you this time. But you’d better not do it again!','这次我不罚你款。但是你最好不要再这样做了！'],
['gary','Thank you. I’ll certainly be more careful.','谢谢您。我一定会更加小心。'],
['ann','I told you to drive slowly, Gary.','Gary，我告诉过你要开慢一点。'],
['gary','You always tell me to drive slowly, darling.','亲爱的，你总是叫我开慢一点。'],
['ann','Well, next time you’d better take my advice!','那么，下次你最好听我的劝告！']
].map(([who,text,cn],i)=>({id:'u129130-line'+(i+1),who,text,cn,source:textSource}));
const choice=(options,answer,extra={})=>({options,answer,...extra}),blank=(before,after,options)=>({before,after,options}),fill=(blanks,answers)=>({type:'cloze',blanks,answer:JSON.stringify(answers)}),bank=(tokens,answer,slots,suffix='.')=>({type:'wordbank',tokens,slots,answer,suffix}),match=pairs=>({type:'match',pairs:pairs.map(([en,cn],i)=>({id:String(i+1),en,cn})),answer:JSON.stringify(pairs.map((_,i)=>String(i+1)))}),model=(...lines)=>({lines}),ctx=(input,context)=>({...input,context});
const q=(id,target,prompt,input,explanation,hint='')=>{const{context:material,...view}=input;return{id:'u129130-v1-'+id,target,prompt,source:textSource,...view,...(material?{display:{title:prompt,material}}:{}),explanation,hint};};
const g=(id,target,prompt,input,rule,hint='',demo)=>({...q('g-'+id,target,prompt,input,rule,hint),source:grammarSource,workshop:{rule,...(demo?{model:demo}:{})}});
unit.questions.listen=[
q('v-road','识别路边新词','配好三个词。',match([['wave','招手'],['track','跑道'],['mile','英里']]),'wave是动作，track是地点，mile是距离单位。'),
q('v-observe','超越与路牌词义','配好三个表达。',match([['overtake','从后面超越；超车'],['speed limit','限速'],['sign','标记；牌子']]),'speed limit指速度限制，sign是标记或牌子，不是任何数字都叫限速。'),
q('v-dialogue','辨认课文用词','配好三个表达。',match([['driving licence','驾驶执照'],['charge','罚款（本课用法）'],['darling','亲爱的（称呼）']]),'charge在本课的警察情境中作罚款理解，不将所有charge都解释为罚款。'),
q('v-dream','dream的语境义','Gary这句话里的dreaming是指什么？',choice(['当时思想不集中、走神','确定正在睡觉做梦','正在画一张限速牌'],'当时思想不集中、走神',{context:'After saying he did not see the sign, Gary says, “I must have been dreaming.”'}),'这里是Gary对自己走神的推测，不证明他在开车时睡着了。'),
q('v-overtook','overtake过去式','补好过去发生的动作。',fill([blank('Yesterday, the bus','our car.',['overtook','overtaked','overtake'])],['overtook']),'overtake—overtook—overtaken；过去式是overtook。'),
q('v-dream-forms','dream的两种合法词形','哪项正确？',choice(['dreamed和dreamt都可作过去式与过去分词','只有dreamed合法','只有dreamt合法'],'dreamed和dreamt都可作过去式与过去分词'),'教材同时给出dreamed与dreamt，不能互相判错。'),
q('v-speed','速度表达不是行程距离','at seventy miles an hour表示什么？',choice(['每小时70英里的速度','整个行程一共70英里','已经开了70小时'],'每小时70英里的速度'),'miles an hour表达速率，不是累计路程或时间。'),
q('v-locate','advice词义定位','点出表示“劝告、建议”的词。',{type:'locate',fragments:['You’d better take my ',{value:'advice'},' ',{value:'next time'},'.'],options:['advice','next time'],answer:'advice'},'advice是建议，next time是下次。')
];
unit.questions.roles=[
q('r-stop','招手的具体意图','Ann说警察要Gary做什么？',choice(['停下来','加速超车','改去赛车道'],'停下来',{context:'Ann: That policeman’s waving to you. He wants you to stop.'}),'意图由原文明说，不凭招手动作一律猜成问候。'),
q('r-track','反问不当作地点事实','On a race track? 能证明他们在赛车场吗？',choice(['不能，这是警察责问的说法','能，原文确认他们正在比赛','能，Gary说自己赢了比赛'],'不能，这是警察责问的说法',{context:'Policeman: Where do you think you are? On a race track? You must have been driving at seventy miles an hour.'}),'保留责问语境，不给他们安排不存在的比赛。'),
q('r-seventy','过去推断的归属','70英里每小时是谁的什么说法？',choice(['警察对Gary刚才速度的推测','Gary承认的实测速度','Ann读出的当前车速'],'警察对Gary刚才速度的推测',{context:'Policeman: You must have been driving at seventy miles an hour.\nGary: I can’t have been.'}),'must have been driving是对过去进行动作的推断，Gary紧接着否认。'),
q('r-eighty','保留说话人的I','80英里每小时是谁当时的速度？',choice(['警察自述自己的速度','Gary承认自己的速度','Ann步行的速度'],'警察自述自己的速度',{context:'Policeman: I was doing eighty when I overtook you.'}),'I指警察，you指Gary；不能把警察速度直接赋给Gary。'),
q('r-see','didn’t承接过去动作','Gary说自己看见限速牌了吗？',choice(['他说没有看见','他说看见了','他说牌子不存在'],'他说没有看见',{context:'Policeman: Didn’t you see the speed limit?\nGary: I’m afraid I didn’t, officer.'}),'didn’t省略see，不能从没看见推出路牌不存在。'),
q('r-dream','保留互不相同的说法','Ann怎样回应Gary的走神解释？',choice(['她否定走神，说当时正在提醒他开慢一点','她确认Gary当时在睡觉','她说自己从未提醒过他'],'她否定走神，说当时正在提醒他开慢一点',{context:'Gary: I must have been dreaming.\nAnn: He wasn’t dreaming, officer. I was telling him to drive slowly.'}),'分别保留Gary与Ann的说法，不替叙述者裁定唯一原因。'),
q('r-why','原因归属','That’s why是谁给出的解释？',choice(['Gary用Ann刚才的提醒解释自己没看见牌子','警察证明Ann必须承担全部责任','Ann说牌子被拿走了'],'Gary用Ann刚才的提醒解释自己没看见牌子',{context:'Ann: I was telling him to drive slowly.\nGary: That’s why I didn’t see the sign.'}),'这是Gary的回应，不把它写成作者确认的因果或责任归属。'),
q('r-licence','要求不等于结果','Let me see your driving licence能证明什么？',choice(['警察要求查看驾照','驾照已经被证明无误','驾照已经永久交给警察'],'警察要求查看驾照',{context:'Policeman: Let me see your driving licence.'}),'查看要求不是核验结果，也不证明最终保管或归还的过程。'),
q('r-time','this time限制承诺范围','警察的话适用于哪次？',choice(['这一次不罚款，同时提醒不要再犯','今后每次都不罚款','所有人都可以不理限速'],'这一次不罚款，同时提醒不要再犯',{context:'I won’t charge you this time. But you’d better not do it again!'}),'this time不承诺以后也免罚，提醒也不等于确认之后已经做到。'),
q('r-advice','回应教材开场问题','Ann建议丈夫下次怎样做？',choice(['听她的劝告','一定开到80英里每小时','再去赛车道'],'听她的劝告',{context:'Ann: I told you to drive slowly, Gary.\nGary: You always tell me to drive slowly, darling.\nAnn: Well, next time you’d better take my advice!'}),'结尾是建议；Gary说会更小心是承诺，不补后来驾驶结果。')
];
unit.questions.grammar=[
g('polarity','对过去作肯定与否定推测','按各自判断补两句。',ctx(fill([blank('She','have been at home.',['must','can’t']),blank('He','have been at home.',['can’t','must'])],['must','can’t']),'Both deductions are about yesterday evening. May’s reliable message says she was home, so you feel sure she was there. Ben’s travel record places him in another city throughout that evening, so you rule out his being home.'),'过去推断用must／can’t have been，不是当时必须在家。','两个过去判断分别肯定还是否定？',model(['It must have been cold last night.','It can’t have been warm last night.'])),
g('have','情态动词后have保持原形','补齐过去推断的have。',ctx(fill([blank('She must','been tired.',['have','has','had']),blank('They can’t','been late.',['have','has','had'])],['have','have']),'Both are deductions about a past journey: the speaker is sure she was tired and sure the group was not late.'),'must／can’t后have不随she变has，也不变had。','哪一个词位于情态动词后？',model(['He must have been here.','We can’t have been there.'])),
g('participle','have后接过去分词','推测过去看过的事。',ctx(fill([blank('She must have','the film.',['seen','saw','see'])],['seen']),'She remembers every scene of the film. You infer that she saw it before now. Use must have.'),'have后接过去分词seen，不用过去式saw。','see的三个词形分别是什么？',model(['He must have taken it.','take—took—taken，have后用taken。'])),
g('ongoing','推测过去正在做','按过去那一刻组句。',ctx(bank(['He','must','have been','reading','reads'],'He must have been reading',4),'Yesterday at nine, you saw Ben holding an open book and moving his eyes along the lines. Infer the activity at that past moment, using must.'),'must have been + -ing表示过去那时正在进行，不是现在正在读。','过去的进行推测要保留哪一组词？',model(['They must have been waiting at ten.','当时正在等，不等于一直等到现在。'])),
g('now-then','现在与过去的推测分开','根据所指时刻补句。',ctx(fill([blank('Now: She must','sleeping.',['be','have been']),blank('Last night: She must','sleeping.',['have been','be'])],['be','have been']),'Scene A: infer what she is doing now from current snoring. Scene B: infer what she was doing at eleven last night from a dated recording.'),'现在must be sleeping；过去那时must have been sleeping。不是只见sleeping就选同一种形式。','两个场景的线索指向哪个时刻？',model(['He must be busy now.','He must have been busy yesterday.'])),
g('need-vs-guess','过去需要与过去推断','两句表达的用途是什么？',choice(['A是当时必须，B是对过去的推测','两句都是命令过去的人','两句都只是现在的能力'],'A是当时必须，B是对过去的推测',{context:'A: A rule required Ben to leave yesterday: “He had to leave.”\nB: His coat was gone, so I inferred: “He must have left.”'}),'had to讲过去的必要；must have done是现在回看过去的推断。','哪句有要求，哪句在解释线索？',model(['I had to wait yesterday.（过去的需要）','He must have waited.（过去推断）'])),
g('writing-a','130A按用途选形式','按明确前提补好两句。',ctx(fill([blank('He','stay at home yesterday.',['had to','must have been']),blank('He','ill yesterday.',['must have been','had to'])],['had to','must have been']),'A: staying home was required yesterday. B: the speaker strongly infers yesterday’s illness from a reliable report. Use had to for the requirement and must have been for the inferred state.'),'had to后接stay；must have been后可接ill。形式和用途一起看。','动作需要还是过去状态的推断？',model(['She had to return home.','She must have been tired.'])),
g('evidence','过去推断不当作唯一原因','只说他昨天没来，能确定一定生病吗？',choice(['不能，还可能有其他原因','能，没来就只可能生病','能，所有缺席都是同一种原因'],'不能，还可能有其他原因',{context:'Ben did not come yesterday. No reason or further record is available.'}),'句型练习可给定说话人的推测，但缺席本身不足以证明生病。','材料有没有给出唯一原因？',model(['She did not answer the phone.','只凭这一句不能确定她当时一定在睡觉。'])),
g('reply','130B保留过去的反驳形式','按给定前提补两种过去推测。',ctx(fill([blank('I don’t think she was. She','have been Danish.',['can’t','must']),blank('She','have been Swedish.',['must','can’t'])],['can’t','must']),'Practice premise: the speaker rejects the past description Danish and feels sure Swedish is right. Reply to “I think she was Danish.” Do not infer nationality from appearance.'),'先保留I don’t think she was，再用can’t／must have been；不偷换成现在。','原判断是is还是was？',model(['I don’t think he was. He can’t have been a baker.','He must have been a butcher.（练习前提已给定）'])),
g('plural','复数过去推测','保留两个人的过去身份。',ctx(fill([blank('They must have','bakers.',['been','were']),blank('They can’t have','butchers.',['been','was'])],['been','been']),'The speaker infers that the two people were bakers, not butchers, at the time. Keep the plural subject and past deduction.'),'have后的过去分词是been，不随they用were。','have后需要过去式还是过去分词？',model(['We must have been early.','They can’t have been late.'])),
g('overtake','overtook与overtaken分开','区分过去陈述与过去推测。',ctx(fill([blank('Yesterday he','the bus.',['overtook','overtaken']),blank('He must have','the bus.',['overtaken','overtook'])],['overtook','overtaken']),'Both refer to a past overtaking event. The first is a statement about yesterday; the second is a deduction with must have.'),'过去式overtook，have后过去分词overtaken。','前面是否已经有have？',model(['She took it yesterday.','She must have taken it.'])),
g('dream','接受dream两种合法形式','两句都能表达过去推测吗？',choice(['都能，dreamed和dreamt都是过去分词','只有dreamed可以','只有dreamt可以'],'都能，dreamed和dreamt都是过去分词',{context:'He must have dreamed about it.\nHe must have dreamt about it.'}),'教材允许dreamed／dreamt两套词形，不因采用其中一套就把另一套判错。','课本给了几种合法词形？',model(['I dreamed last night. / I dreamt last night.','两种过去式都合法。'])),
g('advice','had better后接原形','按给定建议组句。',ctx(bank(['You','had better','leave','now','to leave'],'You had better leave now',4),'Your train leaves soon. Give the advice to leave now, using had better.'),'had better后直接接leave，不加to，也不写leaves。','better后面是否需要to？',model(['We had better start now.','You’d better listen carefully.'])),
g('advice-not','had better not的否定位置','用had better not给建议。',ctx(bank(['You','had better','not','run here','don’t'],'You had better not run here',4),'The floor in this pretend scene is wet. Advise your friend not to run here, using had better not.'),'否定是had better not + 原形，不写don’t had better。','not放在better前还是后？',model(['You’d better not open it yet.','不是You don’t had better open it。'])),
g('had-meaning','had better不等于过去义务','这里的’d是哪一个词，建议指何时？',choice(['had；建议现在出发','would；报告已经出发','had；只能描述昨天'],'had；建议现在出发',{context:'It is time to leave now. A friend says, “You’d better leave now.”'}),'had better是固定建议形式，had不把now变成过去。','固定短语展开后是什么？',model(['You’d better wait. = You had better wait.','建议现在或接下来的具体行动。'])),
g('think-order','do you think后的语序','按课文结构问地点。',ctx(bank(['Where','do you think','he is','is he'],'Where do you think he is',3,'?'),'Ask for someone’s view of Ben’s location, using “Where do you think…?”'),'do you think后用he is顺序，不再倒装成is he。','把do you think放进问句后，后半句怎样排？',model(['Where do you think they are?','Who do you think she is?'])),
g('negative-question','过去否定问句按事实回应','按两个场景回答Didn’t you see it?。',ctx(fill([blank('A:',' , I did.',['Yes','No']),blank('B:',' , I didn’t.',['No','Yes'])],['Yes','No']),'Scene A: you saw the sign. Scene B: you did not see the sign. Both questions ask, “Didn’t you see it?”'),'看见用Yes, I did；没看见用No, I didn’t，不由否定问句反转事实。','先看究竟有没有看见。',model(['Didn’t he come? Yes, he did.（来了）','Didn’t he come? No, he didn’t.（没来）'])),
g('past-not-command','过去否定推测不是禁止','这句话表达什么？',choice(['说话人认为她过去不可能在那里','现在命令她不要在那里','她过去被要求必须在那里'],'说话人认为她过去不可能在那里',{context:'She can’t have been there yesterday. The speaker is rejecting a claim about her past location.'}),'can’t have been否定过去可能性，不是mustn’t的禁止，也不是had to。','判断过去和下达命令一样吗？',model(['He can’t have seen it.（过去否定推测）','He mustn’t touch it.（禁止）']))
];
unit.questions.apply=[
q('a-record','按完整过去时间段推测进行动作','根据记录，昨天9:30怎样推测Ben？',choice(['He must have been walking.','He must be walking now.','He had to walk tomorrow.'],'He must have been walking.',{context:'Yesterday’s record shows Ben walking continuously from 09:00 to 10:00, with no break. Make a deduction about 09:30 yesterday, not now.',image:image('walk-record'),imageAlt:'昨天09:00开始步行，10:00结束，中间无休息，标记要判断的09:30'}),'9:30在昨天的连续步行区间内，使用过去进行推测；不推到现在。'),
q('a-speeds','两种说法保留说话人和对象','哪份速度记录准确？',choice(['70是对Gary的推断；80是警察自述自己的速度','70和80都是Gary承认的速度','警察说自己只有40'],'70是对Gary的推断；80是警察自述自己的速度',{context:'Policeman to Gary: “You must have been driving at seventy miles an hour.”\nPoliceman: “I was doing eighty when I overtook you.”'}),'区别you和I，也区别推断与自述，不额外推算实测车速。'),
q('a-a','按130A区分需要和推断','根据不同记录完成两句。',ctx(fill([blank('After losing my only pen, I','buy a new one.',['had to','must have been']),blank('After a long day, he','tired.',['must have been','had to'])],['had to','must have been']),'A: buying a replacement was necessary yesterday. B: the speaker infers his tiredness last night after a long day. Keep each intended meaning.'),'两条记录分别说过去必要性和过去状态推断。'),
q('a-b','完整反驳保持过去进行形式','按给定前提选择回应。',choice(['I don’t think they were. They can’t have been listening to the radio. They must have been watching television.','I don’t think they are. They must be watching television now.','They had to listen to the radio.'],'I don’t think they were. They can’t have been listening to the radio. They must have been watching television.',{context:'A: I think they were listening to the radio at eight yesterday.\nPractice premise for B: the radio was off; a dated photo shows both facing the television, and B feels sure they were watching it.'}),'保留they were以及过去正在做，不将过去改成现在或必须做。'),
q('a-date','明确故事日期后推断昨天','依据日期卡选择昨天的推测。',choice(['It must have been the 20th yesterday.','It must be the 20th today.','It must have been the 22nd yesterday.'],'It must have been the 20th yesterday.',{context:'In this story, today is May 21. Infer yesterday’s date. Use the story date, not your device date.',image:image('date-record'),imageAlt:'故事日期卡：TODAY MAY 21；需判断YESTERDAY，不给出昨天的数字'}),'同月21日的前一天是20日，yesterday的过去推测用must have been。'),
q('a-advice','根据场景组织否定建议','用had better not提醒朋友。',ctx(bank(['You','had better','not','leave your bag here','to leave'],'You had better not leave your bag here',4),'Your friend is about to leave a bag in a place that closes soon. Give the specified advice not to leave it here, using had better not.'),'建议保持现在的行动与否定位置，不把它变成过去已经没留下。'),
q('a-question','插入do you think后保持语序','询问对方认为驾照在哪里。',ctx(bank(['Where','do you think','the licence is','is the licence'],'Where do you think the licence is',3,'?'),'You are asking someone’s opinion about the licence’s location. Use “Where do you think…?”'),'后半句用the licence is，不再倒装。'),
q('a-scope','仅一次的说明不扩展为永久','this time的记录能推出以后都免罚吗？',choice(['不能，只说明这一次','能，以后一定永远免罚','能，任何规则都取消了'],'不能，只说明这一次',{context:'In the story, the policeman says, “I won’t charge you this time.” No promise about future occasions is given.'}),'本题只核对原句范围，不提供现实处罚建议。')
];
unit.questions.exam=[
q('e-words','独立识别新词','配好三个词。',match([['overtake','从后面超越；超车'],['driving licence','驾驶执照'],['charge','罚款（本课用法）']]),'按本课情境识词。'),
q('e-speeds','独立辨别速度归属','80指谁的速度？',choice(['警察自述自己的速度','Gary承认的速度','两辆车必定相同的速度'],'警察自述自己的速度',{context:'Policeman: I was doing eighty when I overtook you.'}),'I指警察，不据此算出Gary准确速度。'),
q('e-polarity','独立肯否过去推测','按两条过去线索补句。',ctx(fill([blank('May','have been at the library.',['must','can’t']),blank('Ben','have been at the library.',['can’t','must'])],['must','can’t']),'Yesterday at ten, May’s dated message and library record place her there, so you feel sure she was there. Ben was in another country at that same time, so you rule out his being there.'),'肯定用must，排除用can’t，都保留过去。'),
q('e-have','独立使用have原形','补齐推测。',ctx(fill([blank('He must','been hungry.',['have','has']),blank('They can’t','been ready.',['have','had'])],['have','have']),'Both describe the speaker’s judgments about states during yesterday’s journey.'),'情态动词后的have保持原形。'),
q('e-pp','独立使用过去分词','完成过去推测。',ctx(fill([blank('She must have','the keys.',['taken','took','take'])],['taken']),'Her dated message says she collected the keys yesterday. You infer the past action, using must have.'),'take的过去分词taken，不是过去式took。'),
q('e-ongoing','独立推测过去正在做','按昨晚那一刻组句。',ctx(bank(['They','must','have been','waiting','waits'],'They must have been waiting',4),'A photo taken at eight last night shows the group in a queue outside the closed door. Infer the activity at that past moment with must.'),'must have been waiting表示过去正在等。'),
q('e-now-then','独立保持推断时间','按时刻完成两句。',ctx(fill([blank('Right now he must','working.',['be','have been']),blank('At noon yesterday he must','working.',['have been','be'])],['be','have been']),'The first deduction uses a live view now. The second uses a dated photo from noon yesterday.'),'现在和过去的时间参照不同。'),
q('e-purpose','独立区分过去需要与推断','哪项解释准确？',choice(['A讲过去的需要，B讲对过去动作的推断','A与B都是未来计划','A与B都只说明禁止'],'A讲过去的需要，B讲对过去动作的推断',{context:'A: I had to return home because I needed my case.\nB: His case is gone, so he must have taken it.'}),'had to与must have done不能按同义互换。'),
q('e-a','独立完成130A用途对比','按前提补句。',ctx(fill([blank('She','return home yesterday.',['had to','must have been']),blank('She','busy yesterday.',['must have been','had to'])],['had to','must have been']),'Returning home was necessary in A. In B, the speaker strongly infers that she was busy yesterday.'),'保留过去行动需要与状态推断。'),
q('e-b','独立按130B保留过去反驳','完成给定过去判断。',ctx(fill([blank('I don’t think he was. He','have been a dentist.',['can’t','must']),blank('He','have been a doctor.',['must','can’t'])],['can’t','must']),'Practice premise: B rejects the old description dentist and feels sure doctor is correct for that past period. The occupations are supplied, not inferred from appearance.'),'先否定旧判断，再按给定前提表达过去的肯定推测。'),
q('e-plural','独立保留复数过去状态','补好形式。',ctx(fill([blank('They must have','tired.',['been','were']),blank('They can’t have','ill.',['been','was'])],['been','been']),'The speaker feels sure the two people were tired, not ill, at that past time.'),'have后使用been，不随主语变化。'),
q('e-overtake','独立区分两个过去词形','按句子结构补词。',ctx(fill([blank('Last week the car','us.',['overtook','overtaken']),blank('It must have','us before noon.',['overtaken','overtook'])],['overtook','overtaken']),'The first sentence reports an event. The second infers an event before noon in that same past trip.'),'陈述过去overtook；have后overtaken。'),
q('e-dream','独立认可合法词形变体','哪种说法正确？',choice(['dreamed与dreamt都能作过去分词','dreamt永远错误','dreamed永远错误'],'dreamed与dreamt都能作过去分词'),'两个合法词形不互相判错。'),
q('e-advice','独立组织肯定建议','用had better建议现在等一等。',ctx(bank(['We','had better','wait','here','to wait'],'We had better wait here',4),'A friend will meet you here in a minute. Give the specified advice to wait here now, using had better.'),'had better后用原形wait。'),
q('e-advice-not','独立组织否定建议','用had better not给出指定建议。',ctx(bank(['You','had better','not','open it yet','don’t'],'You had better not open it yet',4),'The box is still being checked in this pretend scene. Advise the listener not to open it yet, using had better not.'),'not在better后，open保持原形。'),
q('e-had','独立解释固定建议形式','You’d better listen now. 中’d表示什么？',choice(['had，建议现在听','would，说明过去已经听完','had，所以只能指昨天'],'had，建议现在听'),'had better不把现在建议变成过去叙事。'),
q('e-order','独立组织插入式问句','用Where do you think…?问位置。',ctx(bank(['Where','do you think','they are','are they'],'Where do you think they are',3,'?'),'Ask for a view of the group’s location, keeping the subject they.'),'后半句保持they are顺序。'),
q('e-yes-no','独立按事实回应过去否定问句','按事实回答Didn’t he come?。',ctx(fill([blank('A:',' , he did.',['Yes','No']),blank('B:',' , he didn’t.',['No','Yes'])],['Yes','No']),'A: Ben came. B: Ben did not come. Both questions are “Didn’t he come?”'),'来了用Yes；没来用No。'),
q('e-evidence','独立区分线索与唯一原因','只凭没接电话能证明当时一定在睡觉吗？',choice(['不能，还可能有其他原因','能，这是唯一解释','能，电话没响过'],'不能，还可能有其他原因',{context:'May did not answer one call last night. Nothing else about that time is known.'}),'材料不足时不能把某个解释当成唯一事实。'),
q('e-negative','独立理解否定过去推断','He can’t have seen it. 是什么意思？',choice(['说话人认为他过去不可能看见','命令他现在不许看','证明他明天不会看'],'说话人认为他过去不可能看见'),'can’t have seen针对过去，不是禁止。'),
q('e-scope','独立保留承诺范围','哪项忠实于this time？',choice(['这次不罚，不代表以后永远免罚','所有人以后都不用遵守规则','已经取消所有限速'],'这次不罚，不代表以后永远免罚',{context:'I won’t charge you this time. But you’d better not do it again!'}),'本次处理和以后行为分开。'),
q('e-cause','独立保留原文解释的归属','关于没看见牌子的原因，能确定什么？',choice(['Gary给出解释，Ann也有回应；不能把Gary的话当成作者核实的唯一原因','Ann被作者证明承担全部责任','原文证明牌子根本不存在'],'Gary给出解释，Ann也有回应；不能把Gary的话当成作者核实的唯一原因',{context:'Gary: I must have been dreaming.\nAnn: He wasn’t dreaming, officer. I was telling him to drive slowly.\nGary: That’s why I didn’t see the sign.'}),'人物观点分别理解，不增加责任判决或不存在的事实。')
];
unit.learning.REFERENCE=[
'对过去作很有把握的推测用must have + 过去分词；否定推测按本课用can’t have + 过去分词。它们表达判断，不自动成为已经核实的事实。',
'过去身份、状态或地点用must／can’t have been，例如must have been tired。have不随he／she改成has，been不是was或were。',
'推测过去那时正在做，用must／can’t have been + -ing。原文must have been driving和dreaming都有been；不能写成must have driving，也不表示一直持续到现在。',
'现在must be doing与过去must have been doing按线索所指的时刻区别。130课8组原例是过去推测，128课相似插图是现在推测，不能因为图一样就沿用句子。',
'had to说明过去必须做；must have done是对过去已发生动作的推断，不是must的过去义务形式。130A的had to和must have been要结合动作、状态及给定用途。',
'130A中没来工作或没接电话不在现实中自动证明生病或睡觉；书写按教材给定的推测练形式，线上材料补明判断前提或允许“不足以确定”。',
'130B的开头保留I don’t think she was／they were，再写can’t have been和must have been。括号是练习前提，不是从排除一个国籍就自动证明另一个；也不凭外貌猜身份。',
'You’d better中的’d是had。had better + 原形表达对当前或接下来具体情境的建议，语气较强；否定用had better not + 原形，不加to，不用don’t had better。这里的had不表示过去义务。',
'Where do you think he is?在do you think后用he is顺序；不重复倒装成is he。原文Where do you think you are?也保留you are。',
'Didn’t you see…?仍按事实回应：看见Yes, I did；没看见No, I didn’t。Gary的I’m afraid I didn’t承接see，不证明限速牌不存在。',
'overtake—overtook—overtaken；dream—dreamed／dreamt—dreamed／dreamt，两种dream词形都合法。dream在原文是走神的说法，不必是睡觉做梦；charge在本课按罚款理解，也有其他词义。',
'70英里每小时是警察对Gary的推测；80是警察自述超车时自己的速度；教材插图限速牌是40。三个数字用途不同，不把警察车速当成Gary车速或推算一份不存在的测量记录。',
'this time只指这次；Gary说会更小心是承诺，Ann结尾是建议，均不证明后来已经做到。驾照查看要求不等于核验已通过。原文That’s why保留为Gary的解释，不附加作者认证的唯一原因或责任。'
];
unit.learning.MODEL_TITLE='课本小参考 · 130课1–8';
unit.learning.VERB_FORMS=[['原形','overtake','/ˌəʊvəˈteɪk/'],['过去式','overtook','/ˌəʊvəˈtʊk/'],['过去分词','overtaken','/ˌəʊvəˈteɪkən/'],['原形','dream','/driːm/'],['过去式','dreamed / dreamt','/driːmd/ /dremt/'],['过去分词','dreamed / dreamt','/driːmd/ /dremt/']];
unit.learning.STRUCTURE_MODELS=[['用途','形式','例子'],['过去肯定推测','must have + 过去分词','He must have seen it.'],['过去否定推测','can’t have + 过去分词','He can’t have taken it.'],['过去状态推测','must / can’t have been','She must have been busy.'],['过去进行推测','must / can’t have been + -ing','They must have been waiting.'],['过去需要','had to + 动词原形','I had to return home.'],['现在或接下来的建议','had better (not) + 动词原形','You’d better not wait.']];
unit.learning.MODELS=[['1 · He can’t have been ill. He must have been tired.','他当时不可能病了。他一定是累了。','dream'],['2 · It can’t have been my new hat. It must have been my old one.','那不可能是我的新帽子。一定是我的旧帽子。','hat'],['3 · She can’t have been Danish. She must have been Swedish.','她当时不可能是丹麦人。一定是瑞典人。','swedish'],['4 · He can’t have been a dentist. He must have been a doctor.','他当时不可能是牙医。一定是医生。','dentist'],['5 · She can’t have been forty. She must have been fifty.','她当时不可能40岁。一定是50岁。','age'],['6 · It can’t have been the 20th. It must have been the 21st.','那天不可能是20日。一定是21日。','yesterday'],['7 · He can’t have been the youngest. He must have been the oldest.','他当时不可能是最年轻的。一定是最年长的。','group'],['8 · He can’t have been reading. He must have been sleeping.','他当时不可能在读书。一定在睡觉。','dream']].map(([en,cn,art])=>({en,cn,image:image(art)}));
unit.learning.WRITING=[
{title:'A · 过去需要或过去推测',answerLines:1,instruction:'每题用had to或must have been补全第二句，并将该句完整写在一行。按教材练习设定：1、3、6采用说话人的过去推测，2、4、5采用过去的需要；缺席不在现实中自动证明生病，不接电话也不唯一证明睡觉，国籍不由外貌决定。',examples:['He is very tired because he had to get up early this morning.','He didn’t get up early this morning. He must have been tired.'],items:['He didn’t come to work yesterday. He ______ ill.','He didn’t come to the office this morning. He ______ stay at home.','I don’t think she was Austrian. She ______ German.','I lost my pen so I ______ buy a new one.','He forgot his case so he ______ return home.','She didn’t hear the phone. She ______ sleeping.']},
{title:'B · 保留过去的三句反驳',answerLines:3,instruction:'每题三句，每句一行：I don’t think…was／were.、can’t have been…、must have been…。括号给出练习采用的新推测前提；保留过去时间、单复数、冠词、数量范围和正在进行的动作，不把它改成现在推测。',examples:['I think she was Danish. (Swedish) → I don’t think she was. She can’t have been Danish. She must have been Swedish.'],items:['I think they were Canadian. (Australian)','I think she was Finnish. (Russian)','I think they were Japanese. (Chinese)','I think they were butchers. (bakers)','I think she was a dentist. (doctor)','I think he was a sales rep. (the boss)','I think she was seventeen. (twenty-one)','I think they were five. (seven)','I think he was seventy-six. (over eighty)','I think she was fifty-five. (under fifty)','I think it was the 17th yesterday. (16th)','I think it was Tuesday yesterday. (Wednesday)','I think it was the 19th yesterday. (20th)','I think it was cheap. (expensive)','I think it was easy. (difficult)','I think she was old. (young)','I think he was ill. (tired)','I think they were listening to the radio. (watching television)','I think she was retiring. (looking for a new job)','I think they were sitting. (standing)']}
];
core.unit129130=unit;if(typeof document!=='undefined'&&document.documentElement.dataset.unit===unit.id)core.learningContext=unit;
})(globalThis);

// 覆盖对过去动作和进行状态的推断，借证据区分已发生事件、命令和建议。
(function (core) {
  core.courseCatalog.limitRequiredQuestions(core.unit129130, {
    grammar: [
      'u129130-v1-g-polarity',
      'u129130-v1-g-have',
      'u129130-v1-g-participle',
      'u129130-v1-g-ongoing',
      'u129130-v1-g-now-then',
      'u129130-v1-g-need-vs-guess',
      'u129130-v1-g-evidence',
      'u129130-v1-g-reply',
      'u129130-v1-g-advice',
      'u129130-v1-g-past-not-command'
    ],
    exam: [
      'u129130-v1-e-speeds',
      'u129130-v1-e-polarity',
      'u129130-v1-e-pp',
      'u129130-v1-e-ongoing',
      'u129130-v1-e-now-then',
      'u129130-v1-e-b',
      'u129130-v1-e-advice-not',
      'u129130-v1-e-had',
      'u129130-v1-e-evidence',
      'u129130-v1-e-cause'
    ]
  });
})(globalThis.CanranCore);

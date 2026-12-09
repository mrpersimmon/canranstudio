(function(root){
'use strict';
const core=root.CanranCore,image=name=>'/assets/unit139-140/'+name+'.svg';
const textSource='《新概念英语智慧版1》纸页282–285／PDF315–318',grammarSource='《同步导学》Grammar纸页228／PDF242；《语法练习册》纸页407–413／PDF421–427';
const rows=[['extra','额外的','/ˈekstrə/','extra'],['overseas','海外的；国外的','/ˌəʊvəˈsiːz/','overseas'],['engineering','工程','/ˌendʒɪˈnɪərɪŋ/','engineering'],['company','公司','/ˈkʌmpəni/','company'],['line','线路（本课用法）','/laɪn/','line'],['engineer','工程师','/ˌendʒɪˈnɪə/','engineer'],['repair','修理','/rɪˈpeə/','repair'],['invite','邀请','/ɪnˈvaɪt/','invite'],['by the way','顺便说；顺便问','/baɪ ðə weɪ/','by-way'],['finish','完成；结束','/ˈfɪnɪʃ/','finish'],['late','迟到的；迟的','/leɪt/','late'],['telephone','电话','/ˈtelɪfəʊn/','telephone']];
const WORDS=rows.map(([en,cn,ph,art])=>({en,cn,ph,image:image(art)}));
const unit={id:'unit139-140',version:1,contentRevision:'phone-question-v1',mode:'classroom',title:'电话那头的问话',path:'/unit139-140/',start:'learn/words',progress:{learningKey:'canran:unit139-140:learning:v1'},objects:WORDS,learning:{WORDS,FEEDBACK:core.courseCatalog.requireCourseDefinition('lesson49').learning.FEEDBACK},stages:[
{id:'l1',title:'认识电话里的词语',activities:[['words','电话小图鉴','cards'],['listen','单词寻宝','cards']],required:['listen']},
{id:'l2',title:'读懂电话里的问话',activities:[['text','电话两端的小剧场','book'],['roles','故事小侦探','people']],required:['text','roles']},
{id:'l3',title:'把问题放进句子',activities:[['grammar','语法小工坊','speech']],required:['grammar']},
{id:'l4',title:'核对想问的信息',activities:[['apply','问话核对站','give']],required:['apply']},
{id:'l5',title:'完成问话挑战',activities:[['exam','综合挑战','star'],['certificate','我的单元纪念卡','star']],required:['exam']}
],questions:{},storyIcon:'telephone',storyQuestion:'Which John Smith does Graham Turner think he is talking to?（Graham Turner以为他在和哪一位John Smith说话？）',completionTitles:{listen:'电话词语认清啦！',roles:'电话里的问话读懂啦！',grammar:'问题放进句子啦！',apply:'想问的信息核对好啦！',exam:'问话挑战完成！'},reward:{edition:'phone-question-v1',title:'问话小侦探',lesson:'Lesson 139–140',scene:'/assets/unit139-140/keepsake-story-v1.webp',alt:'Graham Turner在办公室用电话交谈，John Smith在户外线路旁接听',color:'#526c83',zones:[['listen','单词寻宝'],['roles','故事小侦探'],['grammar','语法小工坊'],['apply','问话核对站'],['exam','综合挑战']].map(([id,title])=>({id,title}))}};
unit.learning.SPEAKERS={turner:'Graham Turner',john:'John Smith'};
// Twelve original turns, complete in nineteen reading steps; both ends stay separate.
unit.learning.DIALOGUE=[
['turner','Is that you, John?','是你吗，John？',1],
['john','Yes, speaking.','是我，请讲。',2],
['turner','Tell Mary we’ll be late for dinner this evening.','请告诉Mary，今晚吃饭我们会迟到一会儿。',3],
['john','I’m afraid I don’t understand.','恐怕我不明白您的意思。',4],
['turner','Hasn’t Mary told you?','Mary没有告诉你吗？',5],
['turner','She invited Charlotte and me to dinner this evening.','她邀请了Charlotte和我今晚去吃饭。',5],
['turner','I said I would be at your house at six o’clock, but the boss wants me to do some extra work.','我说过六点会到你家，但老板想让我做些额外的工作。',5],
['turner','I’ll have to stay at the office.','我将不得不留在办公室。',5],
['turner','I don’t know when I’ll finish.','我不知道什么时候才能做完。',5],
['turner','Oh, and by the way, my wife wants to know if Mary needs any help.','哦，顺便问一下，我妻子想知道Mary是否需要帮忙。',5],
['john','I don’t know what you’re talking about.','我不知道您在说什么。',6],
['turner','That is John Smith, isn’t it?','你是John Smith，对吗？',7],
['john','Yes, I’m John Smith.','是的，我是John Smith。',8],
['turner','You are John Smith, the engineer, aren’t you?','你是工程师John Smith，对吗？',9],
['john','That’s right.','是的。',10],
['turner','You work for the Overseas Engineering Company, don’t you?','你在海外工程公司工作，对吗？',11],
['john','No, I don’t.','不，我不在那里工作。',12],
['john','I’m John Smith the telephone engineer','我是电话工程师John Smith，',12],
['john','and I’m repairing your telephone line.','我正在修理您的电话线路。',12]
].map(([who,text,cn,sourceTurn],i)=>({id:'u139140-line'+(i+1),who,text,cn,sourceTurn,source:textSource}));
const choice=(options,answer,extra={})=>({options,answer,...extra}),blank=(before,after,options)=>({before,after,options}),fill=(blanks,answers)=>({type:'cloze',blanks,answer:JSON.stringify(answers)}),bank=(tokens,answer,slots,suffix='.')=>({type:'wordbank',tokens,slots,answer,suffix}),match=pairs=>({type:'match',pairs:pairs.map(([en,cn],i)=>({id:String(i+1),en,cn})),answer:JSON.stringify(pairs.map((_,i)=>String(i+1)))}),model=(...lines)=>({lines}),ctx=(input,context)=>({...input,context});
const q=(id,target,prompt,input,explanation,hint='')=>{const{context:material,...view}=input;return{id:'u139140-v1-'+id,target,prompt,source:textSource,...view,...(material?{display:{title:prompt,material}}:{}),explanation,hint};};
const g=(id,target,prompt,input,rule,hint='',demo)=>({...q('g-'+id,target,prompt,input,rule,hint),source:grammarSource,workshop:{rule,...(demo?{model:demo}:{})}});
unit.questions.listen=[
q('v-core','认识三个课本新词','配好三个词。',match([['extra','额外的'],['company','公司'],['line','线路']]),'line在本课指电话线路；company指公司。'),
q('v-people','区分工程与工程师','配好三个词。',match([['overseas','海外的；国外的'],['engineering','工程'],['engineer','工程师']]),'engineering是工程，engineer是工程师，不能只看相近拼写。'),
q('v-repair','repair词义定位','点出表示“修理”的词形。',{type:'locate',fragments:['I’m ',{value:'repairing'},' your telephone ',{value:'line'},'.'],options:['repairing','line'],answer:'repairing'},'repairing是repair在正在进行的表达中的形式。'),
q('v-way','理解by the way','这里的by the way表示什么？',choice(['顺便说；顺便问','沿着某一条道路','工作已经完成'],'顺便说；顺便问',{context:'Graham adds another question: “Oh, and by the way, my wife wants to know if Mary needs any help.”'}),'by the way用于顺便引入另一个话题，不逐词译成道路位置。'),
q('v-extra','extra不等于全部工作','some extra work指什么？',choice(['额外的一些工作','所有工作都已经结束','另一家已经确认的公司'],'额外的一些工作',{context:'The boss wants Graham to do some extra work, so Graham says he will have to stay at the office.'}),'extra修饰work，说明额外的部分，不给出工作具体时长。'),
q('v-speaking','电话应答的语境','Yes, speaking在这通电话中表示什么？',choice(['是我，请讲','我正在发表演讲','我保证Mary已经收到消息'],'是我，请讲',{context:'Graham: “Is that you, John?” John: “Yes, speaking.”'}),'这里是接听电话时的应答，不证明后续身份细节都相符。')
];
unit.questions.roles=[
q('r-intended','核对预期的接听人','Graham原先以为自己在和谁说话？',choice(['在Overseas Engineering Company工作的John Smith','Mary本人','老板本人'],'在Overseas Engineering Company工作的John Smith',{context:'Graham asks, “You are John Smith, the engineer, aren’t you?” Then he asks, “You work for the Overseas Engineering Company, don’t you?”'}),'他预期的姓名、职业与单位要合在一起核对，不能只凭姓名。'),
q('r-invite','辨认邀请人和受邀者','按Graham的话，谁邀请了谁？',choice(['Mary邀请了Charlotte和Graham','Charlotte邀请了接电话的工程师','老板邀请了Mary和John'],'Mary邀请了Charlotte和Graham',{context:'Graham says, “Hasn’t Mary told you? She invited Charlotte and me to dinner this evening.”'}),'She指前一句的Mary，me指正在说话的Graham。'),
q('r-six','区分原计划与新的工作要求','为什么原先六点赴约的计划不能照常进行？',choice(['老板要求Graham做额外工作，他说要留在办公室','John确认晚餐改成了七点','Mary已经取消晚餐'],'老板要求Graham做额外工作，他说要留在办公室',{context:'Graham: “I said I would be at your house at six o’clock, but the boss wants me to do some extra work. I’ll have to stay at the office.”'}),'六点是他说过的计划，不是已到达的记录；原文没有给新的到达时间。'),
q('r-finish','未知时间不补数字','能从原文知道Graham几点做完吗？',choice(['不能，他说不知道什么时候做完','能，正好六点','能，正好七点'],'不能，他说不知道什么时候做完',{context:'Graham: “I don’t know when I’ll finish.”'}),'不知道结束时间，就不能从原定到达时间推出结束时刻。'),
q('r-help','询问是否与肯定事实分开','Graham的妻子想知道什么？',choice(['Mary是否需要帮忙','Mary肯定需要帮忙','Mary已经拒绝所有帮助'],'Mary是否需要帮忙',{context:'Graham: “My wife wants to know if Mary needs any help.”'}),'是否需要是问题，原文没有提供Mary的答复。'),
q('r-identity','分别核对姓名职业和单位','接听者确认与否认了什么？',choice(['确认名叫John Smith、是工程师，否认在该公司工作','否认自己叫John Smith','确认所有身份细节都相符'],'确认名叫John Smith、是工程师，否认在该公司工作',{context:'John: “Yes, I’m John Smith.” Asked if he is the engineer, he says, “That’s right.” Asked about the Overseas Engineering Company, he says, “No, I don’t.”'}),'名字和职业相符仍不足以确认单位，不说接听者撒谎或已经换过工作。'),
q('r-line','保留进行中的动作','John最后说明自己在做什么？',choice(['正在修理Graham的电话线路','已经修好全部线路','正在替Mary准备晚餐'],'正在修理Graham的电话线路',{context:'John: “I’m John Smith the telephone engineer and I’m repairing your telephone line.”'}),'repairing保留正在修理，不擅自改成修好了。'),
q('r-result','不补传话结果或通话原因','哪条结论有原文依据？',choice(['接听者没有理解晚餐话题；未写Mary已收到消息','Mary已经收到迟到通知','已明确证明Graham按错了哪一个号码'],'接听者没有理解晚餐话题；未写Mary已收到消息',{context:'John says, “I’m afraid I don’t understand” and “I don’t know what you’re talking about.” He later explains that he is repairing Graham’s telephone line. No message delivery or dialling details are described.'}),'不能把请求传话当成已经送达，也不补原文没有说明的拨号过程。')
];
unit.questions.grammar=[
g('yesno','把是否问题放进句子','按给定开头，保留想知道的事情。',choice(['He wants to know if I am tired.','He wants to know if am I tired.','He wants to know that am I tired.'],'He wants to know if I am tired.',{context:'Tom asks me now, “Are you tired?” I describe his question now, beginning He wants to know if ... . I am the original listener.'}),'是否问题可由if引出，内部用I am的顺序，不沿用am I。','先认清现在是谁在说话。',model(['“Are you ready?” → She wants to know if you are ready.','这里仍对原来被问的人说话。'])),
g('wh','按所问信息选择疑问词','分别补好原因与时间。',ctx(fill([blank('A: I want to know','she is late.',['why','when']),blank('B: I want to know','she will arrive.',['when','why'])],['why','when']),'A asks for the reason Anna is late. B asks for her arrival time, not the reason.'),'why问原因，when问时间；疑问词不能随意互换。','题目是在问原因还是时刻？',model(['Where is Ben? → Tell me where Ben is.','where仍表示地点。'])),
g('does','保留作实义动词的do','补好Tom做作业的表达。',ctx(fill([blank('He wants to know when Tom','his homework.',['does','do'])],['does']),'Original question: “When does Tom do his homework?” Report it now, using He wants to know ... . Preserve the ordinary present habit.'),'疑问助动词does撤去，表示做的do仍需变成does；不是所有do都删除。','哪个do表示做这件事？',model(['What does she do? → I want to know what she does.'])),
g('past','一般过去的嵌入问句','保留过去动作，组织句子。',ctx(bank(['She wants to know','when','they','left','leave'],'She wants to know when they left',4),'Original question: “When did they leave?” She asks for this past departure time now. Keep the same past event.'),'撤去疑问did后，实义动词仍要用过去式left，不因现在wants改成leave。','原问句的过去时间怎样保留？',model(['When did he arrive? → Tell me when he arrived.'])),
g('progressive','保留正在做与陈述语序','仍对原来的人说话，组织请求。',ctx(bank(['Tell me','what','you','are cooking','are you cooking'],'Tell me what you are cooking',4),'You directly ask the same listener what food they are cooking now. Use Tell me ... . The listener is still you.'),'what you are cooking保持正在做；内部不倒装are you。','you与are的先后怎样安排？',model(['What are you reading? → I want to know what you are reading.'])),
g('modal','保留未来问题和情态动词','选择保留未来时间的句子。',choice(['I don’t know when he will finish.','I don’t know when will he finish.','I don’t know when he will finishes.'],'I don’t know when he will finish.',{context:'Ben (he/him) is still working. I do not know his future finishing time. The direct question is “When will he finish?” Keep will in the report.'}),'主语he放在will前，will后用原形finish；未知时间不补数字。','will前后各放什么？',model(['Where can she go? → Tell me where she can go.'])),
g('either','普通是否句中if与whether都可','这两句能怎样判断？',choice(['两句都可表达想知道是否准备好','只有if正确，whether总是错的','只有whether正确，if只能表示如果'],'两句都可表达想知道是否准备好',{context:'A: I want to know if she is ready. B: I want to know whether she is ready. Both ask the same yes-no question in a neutral everyday context.'}),'这里if和whether都合法，不能把另一个合法词做唯一错项。','它们是否都在询问未知答案？',model(['I wonder if he is at home.','I wonder whether he is at home.'])),
g('whether-to','介词后和不定式前的whether','补好尚未决定的选择。',ctx(fill([blank('We are talking about','to leave now or not.',['whether','if'])],['whether']),'The group is discussing a decision: leave now or do not leave now. The phrase after about uses a to-infinitive.'),'在这里的介词about后、to leave前用whether，不能机械把if与whether处处互换。','这里后面紧接to，前面是about。',model(['She is thinking about whether to stay.'])),
g('or-not','whether or not与if句尾or not','哪组排列都可表达是否？',choice(['whether or not she is ready；if she is ready or not','if or not she is ready；whether she is ready or not','whether is she ready；if or not is she ready'],'whether or not she is ready；if she is ready or not',{context:'Complete I want to know ... . Keep both positive and negative possibilities, and use the ordinary embedded-question word order.'}),'or not可紧跟whether；if的or not放在该从句末尾。','or not的位置是否都一样？',model(['I wonder whether or not he will come.','I wonder if he will come or not.'])),
g('connector','that省略不推广到疑问连接词','哪一种省略保留当前句子的用法？',choice(['A里的that可省；B里的where不能直接省','A和B里的连接词都能删掉','B里的where可删，A里的that绝不能省'],'A里的that可省；B里的where不能直接省',{context:'A: He says that the book is here. B: He wants to know where the book is. A reports a statement; B asks for a location.'}),'本句that可省，不表示where／why／if也可随意省去。','陈述内容和问地点，是同一种信息吗？',model(['She says (that) she is busy.','She asks where Ben is.'])),
g('pronouns','按原说话对象保留所属','以原来被问的我为视角补句。',ctx(fill([blank('He wants to know where','book',['my','his','your']),blank('','.', ['is','am'])],['my','is']),'My brother asks me, “Where is your book?” The book belongs to me. I now explain his question to Anna, using He wants to know ... . No time has passed.'),'your原来指我，因此转成my；book用is，不从职业或姓名猜归属。','书到底是谁的？',model(['Ben asks Sue, “Where is your bag?”','Sue says, “He wants to know where my bag is.”'])),
g('subject','who本身作主语','问打电话的人，不额外加一个主语。',choice(['I want to know who called.','I want to know who he called.','I want to know who did called.'],'I want to know who called.',{context:'Original question: “Who called?” The unknown person made the call. The question does not ask who another man called.'}),'who已经是called的主语；补he会变成问他打给谁，意思改变。','谁是做出打电话动作的人？',model(['Who came? → Tell me who came.'])),
g('how','距离与时长分别询问','按需要的信息补好两句。',ctx(fill([blank('A: I want to know','the station is from here.',['how far','how long']),blank('B: I want to know','the journey takes.',['how long','how far'])],['how far','how long']),'A asks for distance. B asks for the duration of the journey, not its distance.'),'how far问距离，how long问时长；所需信息不同。','回答应该是公里还是分钟？',model(['How far is it? → Tell me how far it is.','How long does it take? → Tell me how long it takes.'])),
g('unknown','不知道是否不等于已经否定','这句能证明公交车还没到吗？',choice(['不能，只说明说话人不知道是否已到','能，所有don’t know都表示事情没发生','能，而且已经知道到站时间'],'不能，只说明说话人不知道是否已到',{context:'The only statement is: “I don’t know if the bus has arrived.” There is no arrival record.'}),'don’t否定know，不直接否定arrived；未知与否定事实分开。','被否定的是知道，还是到达？',model(['I don’t know whether she is ready.','这句话本身不回答她是否准备好。'])),
g('negative','否定中的do仍保留','保留未打电话这一否定。',ctx(fill([blank('Tell me why he','me yesterday.',['didn’t call','didn’t called','not call'])],['didn’t call']),'Original question: “Why didn’t he call me yesterday?” Keep the same speaker, listener and negative past action. Only embed the question after Tell me.'),'用于构成否定的didn’t仍保留，后面用原形call；不是见did就删除。','didn’t在这里承担什么含义？',model(['Why doesn’t she come? → I wonder why she doesn’t come.'])),
g('tags','按事实回答否定问句','分别核对职业与单位。',ctx(fill([blank('A: Aren’t you an engineer? —',', I am.',['Yes','No']),blank('B: Don’t you work for that company? —',', I don’t.',['No','Yes'])],['Yes','No']),'The same person states two facts: I am an engineer. I do not work for that company.'),'职业肯定答Yes，单位否定答No；同一个人可以有不同事实回答。','分别看被问的那一条事实。',model(['Aren’t you John? 已明确叫John：Yes, I am.','否定问句的Yes／No由事实决定。'])),
g('outer','外层问句与内部语序分开','选择向对方提问的完整句子。',choice(['Do you know where she is?','Do you know where is she?','Do you know where she is.'],'Do you know where she is?',{context:'You are asking the listener a question about their knowledge of Anna’s location. Use the exact opening Do you know ... and ordinary punctuation.'}),'外层Do you know仍是问句，用问号；内部where she is保持陈述语序。','哪一层在直接向对方提问？',model(['I know where he is.','Do you know where he is?']))
];
unit.questions.apply=[
q('a-identity','用完整记录核对同名人物','哪张卡记录了要找的那位工程师？',choice(['Card A','Card B','两张卡只凭姓名就完全相同'],'Card A',{context:'Two different people are listed. Both are named Alex Lee and both are engineers. The caller needs the Alex Lee recorded at Green Engineering. Use the company information on the cards.',image:image('identity-record'),imageAlt:'两位不同的人都叫Alex Lee、都是engineer：Card A单位Green Engineering；Card B单位River Telephones'}),'姓名与职业相同不足以选人，按记录中的单位匹配。'),
q('a-finish','从记录判断能否给出结束时间','能按这张记录填出工作结束时刻吗？',choice(['不能，18:00是到达计划，工作结束仍未知','能，工作一定18:00结束','能，工作已经17:00结束'],'不能，18:00是到达计划，工作结束仍未知',{context:'Fictional record for 16 October 2026. Dan is still working at 17:00 and says he does not know when he will finish. An earlier note planned arrival at 18:00. No finishing time has been supplied.',image:image('finish-record'),imageAlt:'16 October 2026：原到达计划18:00；work ends尚未知，以问号表示'}),'到达计划不能替代工作结束记录，未知也不能擅自加一小时。'),
q('a-relay','转述给原听话人时保留you','Lee现在仍对Ben说话，应怎样转达Mia的问题？',choice(['Mia wants to know if you are ready.','Mia wants to know if I am ready.','Mia says you are already ready.'],'Mia wants to know if you are ready.',{context:'Mia asks Ben, “Are you ready?” Lee hears the question and immediately speaks to Ben, the same original listener. Ben has not answered. Lee is not the person whose readiness is being asked about.'}),'现在仍对Ben说话，you仍指Ben；不能机械改成I或把问题改成肯定答案。'),
q('a-reply','回答所问的信息而非只换句型','根据记录，选择合适的下一句。',choice(['Yes. Anna took the notebook.','No. Nobody took it.','Yes. It was at six o’clock.'],'Yes. Anna took the notebook.',{context:'You saw Anna take the notebook. Ben asks you, “Do you know who took the notebook?” He wants the person’s identity, not a time.'}),'问题询问人物；给出已知的人，而不以时间或无依据否定代替。'),
q('a-distance','把需要的信息变成间接问题','对方只需要距离，应选哪句？',choice(['Could you tell me how far the museum is from school?','Could you tell me how long the visit takes?','Could you tell me why the museum is closed?'],'Could you tell me how far the museum is from school?',{context:'A pupil is planning a route and needs the distance between the school and the museum. The pupil is not asking for a duration or a reason.'}),'how far明确询问距离，句内the museum is不倒装。'),
q('a-decision','把是否选择放在about后','组织正在讨论的选择，不宣称已决定。',ctx(bank(['They are talking about','whether','to leave now','or not','if'],'They are talking about whether to leave now or not',4),'The group is discussing the choice of leaving now or staying. No decision has been made. Use the given opening They are talking about ... .'),'这里about后、to之前用whether，保留尚未决定的含义。'),
q('a-question','转达问题而不代写答案','补好正在询问的内容。',ctx(fill([blank('Sam wants to know','Anna',['if','that']),blank('','busy.',['is','does'])],['if','is']),'Sam asks now, “Is Anna busy?” Nobody has answered. You are reporting what Sam wants to know, not stating that Anna is busy.'),'保留是否这一未知问题；that会把它改成另一种信息。'),
q('a-negative','按原问话保留否定','组织这个关于原因的请求。',ctx(bank(['Tell me','why','she','didn’t send','the message','sent'],'Tell me why she didn’t send the message',5),'Original question: “Why didn’t she send the message?” Keep the same people and the negative past action. Use Tell me ... .'),'didn’t send中的否定不能丢，也不把请求原因写成已发送。')
];
unit.questions.exam=[
q('e-words','独立识别本课词义','配好三个词。',match([['extra','额外的'],['engineering','工程'],['line','线路']]),'按本课语境区分词义。'),
q('e-be','独立使用是否句的语序','选择现在转达问题的表达。',choice(['She wants to know if they are ready.','She wants to know if are they ready.','She wants to know if they is ready.'],'She wants to know if they are ready.',{context:'Anna asks about Ben and Sue: “Are they ready?” The report is made immediately with She wants to know ... . They means Ben and Sue.'}),'if后主语they在are前，并保持复数。'),
q('e-wh','独立区分原因和时间','分别补好所问信息。',ctx(fill([blank('A: Tell me','he left.',['why','when']),blank('B: Tell me','he left.',['when','why'])],['why','when']),'A asks for the reason for Ben’s departure. B asks for the time of the same departure.'),'同一个动作可以问不同信息，why和when不互换。'),
q('e-does','独立保留实义do','组句保留想知道她做什么。',ctx(bank(['He wants to know','what','Anna','does','do'],'He wants to know what Anna does',4),'Original question: “What does Anna do?” Report it now.'),'疑问does不保留在主语前；实义do按Anna变成does。'),
q('e-past','独立保留过去动词形式','补好过去动作的嵌入问句。',ctx(fill([blank('Tell me where Ben','yesterday.',['went','go','did went'])],['went']),'Original question: “Where did Ben go yesterday?” Keep the same past day and action.'),'撤去问句did后仍用过去式went。'),
q('e-progressive','独立保留进行形式','补好他们正在读的内容。',ctx(fill([blank('I want to know what they','now.',['are reading','are read','reading are'])],['are reading']),'Original question: “What are they reading now?” Report the same ongoing action now.'),'they are reading保持正在进行且不倒装。'),
q('e-modal','独立安排情态动词位置','组句询问她能开始的时间。',ctx(bank(['I want to know','when','she','can start','can she start'],'I want to know when she can start',4),'Original question about Anna: “When can she start?” Keep can and report the question now.'),'主语she在can前，can后start用原形。'),
q('e-either','独立判断合法的是否连接词','应怎样评价这两种表达？',choice(['两句都可表达不知道是否来了','if句一定错，因为if只能表示如果','whether句一定错，因为只能用if'],'两句都可表达不知道是否来了',{context:'A: I don’t know if Ben has come. B: I don’t know whether Ben has come. Both are neutral yes-no enquiries, with no special preposition or to-infinitive pattern.'}),'在这个普通是否从句中，两种连接词都可用。'),
q('e-whether','独立选择不定式前的whether','补好还在讨论的选择。',ctx(fill([blank('She is thinking about','to stay or leave.',['whether','if'])],['whether']),'Anna has not decided between staying and leaving. Keep the given about + to-infinitive structure.'),'此结构用whether，不能无条件互换if。'),
q('e-or-not','独立核对or not的位置','补好紧接or not的连接词。',ctx(fill([blank('I want to know','or not he is ready.',['whether','if'])],['whether']),'Keep or not in its given position immediately after the connecting word.'),'or not紧接连接词时用whether；if句的or not可放从句末尾。'),
q('e-pronouns','独立核对所属和复数','向另一人转达，保留两位原听话人的归属。',ctx(fill([blank('Sam wants to know where','bags',['their','my','your']),blank('','.', ['are','is'])],['their','are']),'Sam asks Ben and Sue, “Where are your bags?” The bags belong to Ben and Sue. Lee now tells Anna what Sam wants to know. Ben and Sue are referred to as they/them.'),'your原来指两位听话人，此处转为their；bags用are。'),
q('e-subject','独立识别疑问词主语','原问句问发信人，哪句保留了这个问题？',choice(['I wonder who sent the note.','I wonder who they sent the note to.','I wonder who did sent the note.'],'I wonder who sent the note.',{context:'Original question: “Who sent the note?” The unknown person is the sender. The question is not about the recipient.'}),'who是sent的主语；问收信人是另一个问题。'),
q('e-how','独立区分距离与时长','按两种需要补好连接词。',ctx(fill([blank('A: Tell me','the library is from here.',['how far','how long']),blank('B: Tell me','the film lasts.',['how long','how far'])],['how far','how long']),'A asks for the distance to the library. B asks for the duration of the film.'),'距离和持续时间需要不同表达。'),
q('e-unknown','独立区分未知与否定','能仅凭这句话断定火车没有到吗？',choice(['不能，只知道说话人不确定是否已到','能，火车一定没到','能，已经知道火车取消了'],'不能，只知道说话人不确定是否已到',{context:'The only information is: “I don’t know whether the train has arrived.” No arrival or cancellation record is given.'}),'don’t know不等于hasn’t arrived，更不能推出取消。'),
q('e-negative','独立保留否定中的助动词','补好没有来这一事实的问句。',ctx(fill([blank('I want to know why May','yesterday.',['didn’t come','came','didn’t came'])],['didn’t come']),'Original question: “Why didn’t May come yesterday?” Preserve the negative past action.'),'didn’t构成否定要保留，后面的come用原形。'),
q('e-tags','独立按事实回应否定问句','分别根据职业和单位回答。',ctx(fill([blank('A: Aren’t you a teacher? —',', I am.',['Yes','No']),blank('B: Don’t you work at that school? —',', I don’t.',['No','Yes'])],['Yes','No']),'The speaker explicitly states: I am a teacher. I do not work at that school.'),'两问分别对应两条事实，不按问句否定形式统一回答。'),
q('e-outer','独立核对整句问号和内部顺序','选择直接询问对方的完整句子。',choice(['Do you know what he is doing?','Do you know what is he doing?','Do you know what he is doing.'],'Do you know what he is doing?',{context:'Ask the listener a direct question using Do you know ... about Ben’s current activity. Use standard punctuation.'}),'外层问句保留问号，内部主语he在is前。'),
q('e-connector','独立保留所问信息的连接词','要继续询问原因，能直接删除why吗？',choice(['不能，删除后不再表达同一个原因问题','能，所有连接词都可像that一样删除','能，why与that永远同义'],'不能，删除后不再表达同一个原因问题',{context:'Original request: “Tell me why he left.” Keep the request for the reason for leaving, not merely a statement that he left.'}),'why携带原因信息；that的可省略不能推广到所有连接词。'),
q('e-focus','独立区分是否与为什么','这两句是在问同一条信息吗？',choice(['不是，前者问是否迟到，后者问迟到原因','是，if与why意思完全一样','是，两句都已经回答了迟到原因'],'不是，前者问是否迟到，后者问迟到原因',{context:'A: I want to know if you are late. B: I want to know why you are late. Compare what information each question requests.'}),'改问原因会改变所问信息，不叫同义改写。'),
q('e-identity','独立核对姓名职业和单位','哪条记录保留了通话中的身份边界？',choice(['接听者确认姓名和工程师身份，但否认在那家公司工作','只要同名且是工程师，就证明单位也相同','接听者否认自己叫John Smith'],'接听者确认姓名和工程师身份，但否认在那家公司工作',{context:'John confirms “I’m John Smith” and that he is an engineer. When asked about the Overseas Engineering Company, he answers “No, I don’t.”'}),'部分身份信息相符，不等于所有信息已经核对。'),
q('e-result','独立保留未答问题与进行动作','哪条结尾记录有依据？',choice(['Mary是否需要帮助没有答复；John说正在修理线路','Mary已明确不需要帮助，线路已修好','Graham已给出新的到达时刻'],'Mary是否需要帮助没有答复；John说正在修理线路',{context:'Graham asks if Mary needs help and says he does not know when he will finish. John says, “I’m repairing your telephone line.” No later reply or completion is recorded.'}),'未答问题、未知时间与正在修理分别保留，不补结局。')
];
unit.learning.REFERENCE=[
'本课导学Grammar是宾语从句：陈述内容可用that，普通是否问题可用if／whether，具体信息保留what／when／why／where／how／which／who等词。连接词必须与所问的信息相符，不把“为什么”改成“是否”还称原意不变。',
'内部通常用陈述语序：where he is、what you are reading、when she can start。Do you know where he is?的外层仍是问句，用问号；I know where he is.是陈述句。不是看见嵌入问句就把整句问号全部删掉。',
'疑问助动词do／does／did不照搬到主语前，但实义动词do要保留并变化：When does Tom do his homework? → He wants to know when Tom does his homework. 用于否定的doesn’t／didn’t也不能删除，后面仍用原形。',
'本课原例用现在的wants to know／I want to know或Tell me，按当前语境保留原问句所指的时间。过去动作仍用过去式、正在做保留进行形式；不是所有间接表达都机械向过去再退一层。139课I said I would be ...另保留原文已使用的过去转述。',
'if与whether在普通是否从句里都可用，不能把另一合法表达当错项。是否从句的will谈未来合法，与137–138普通条件if的常用形式不同。本课完整学习所问的信息和内部语序，不重复上一课全部条件句。',
'在介词后、to不定式前用whether；or not可紧跟whether，而if的or not放在从句末尾。导学练习We are talking about whether to climb the hill or not保留这一结构，不把if与whether处处互换。',
'疑问词可本身作主语：Who called? → I want to know who called. 不能为了套“连接词＋主语＋谓语”再强加he。who he called则是在问他打给谁，问题改变。who／whom还要结合其实际成分，不按字面一律补同一人称。',
'本句He says (that) he is busy中的that可省；He wants to know where he is中的where携带地点信息，不能照样省略。导学My mother wondered why I fell behind in my studies保留why与内部语序。',
'导学还用how far与how long区别距离和时长，用what I saw表示我所见到的事情；不是所有wh从句都必须虚构一段先前的直接问话。按所需信息与当前句子理解，不从连接词制造未写出的事件。',
'人称随原说话人、原听话人和现在对谁说话而定。原话的you不总改I，继续对同一个人讲话时可保留you；my／your／their与物主分别核对。课本140图示参考的you按仍向原听话人说明来理解。',
'I don’t know if the bus has arrived只说明不知道是否到达，不证明车没到。Graham不知道工作结束时刻，不能拿六点原到达计划当结束时间；妻子想知道Mary是否需要帮助，不等于Mary已回答需要或不需要。',
'接听者确认John Smith这个名字和工程师身份，否认在Overseas Engineering Company工作。姓名、职业、单位分开核对；不补他说谎、曾换工作、拨错哪个号码或Mary已收到通知。正在修理也不是已经修好。',
'140A1按接听者实际姓名回答，不能因身份误会就否认他叫John Smith；A5按Graham不知道结束时间回答。否定问句和附加问句的Yes／No依据事实，不按中文附和词机械翻译。',
'140B／C／D原例各有四个输出：I want to know与Tell me各说一次是否、各说一次why／what／when。它们询问信息不同，不是四句无差别同义句。D的when句按原例把early／late／yesterday这一限定改为待询问的时间；保留原题，不漏掉一半输出。',
'extra在extra work中是额外的，engineering是工程、engineer是工程师；overseas可作形容词，也可像go overseas那样作副词。line在本篇是电话线路。by the way引出顺便说的话；Yes, speaking是电话应答。'
];
unit.learning.MODEL_TITLE='课本小参考 · 140课1–9';
unit.learning.VERB_FORMS=[['原形','do','/duː/'],['过去式','did','/dɪd/'],['过去分词','done','/dʌn/'],['原形','invite','/ɪnˈvaɪt/'],['过去式','invited','/ɪnˈvaɪtɪd/'],['过去分词','invited','/ɪnˈvaɪtɪd/']];
unit.learning.STRUCTURE_MODELS=[['原句','关注的信息','完整表达'],['Are you ready?','是否','He wants to know if you are ready.'],['Why are you late?','原因','Tell me why you are late.'],['When did Ben leave?','时间','I want to know when Ben left.'],['What does Tom do?','所做的事情','Tell me what Tom does.'],['Who called?','打电话的人','I don’t know who called.'],['I am busy.','陈述内容','She says (that) she is busy.']];
unit.learning.MODELS=[
['1 · Are you tired? Why are you tired?','你累吗？你为什么累？','tired'],
['2 · What does he want to know? What does he want to know?','他想知道什么？他想知道什么？','question'],
['3 · He wants to know if you are tired. He wants to know why you are tired.','他想知道你是否累、你为什么累。','question'],
['4 · Are you reading? What are you reading?','你正在读吗？你正在读什么？','reading'],
['5 · What does he want to know? What does he want to know?','他想知道什么？他想知道什么？','question'],
['6 · He wants to know if you are reading. He wants to know what you are reading.','他想知道你是否正在读、你正在读什么。','reading'],
['7 · Does Tom always do his homework? When does Tom do his homework?','Tom总做作业吗？Tom什么时候做作业？','homework'],
['8 · What does he want to know? What does he want to know?','他想知道什么？他想知道什么？','question'],
['9 · He wants to know if Tom always does his homework. He wants to know when Tom does his homework.','他想知道Tom是否总做作业，以及Tom什么时候做作业。','homework']
].map(([en,cn,art])=>({en,cn,image:image(art)}));
unit.learning.WRITING=[
{title:'A · 根据139课回答',answerLines:1,instruction:'每题一句，依据原文。第1题按实际接听人的姓名回答；不把同名等同于工作单位已相符。未给出的结束时间或Mary答复不补写。',examples:[],items:['Isn’t Graham Turner speaking to John Smith?','Who invited Mr. and Mrs. Turner to dinner?','What time did Graham Turner say he would be there?','Why can’t he be there at six o’clock?','Graham Turner doesn’t know when he will finish work, does he?','What does Mr. Turner’s wife want to know?']},
{title:'B · 分别询问是否与原因',answerLines:4,instruction:'每题四句，按原例使用两个开头，各表达一次是否和一次why。仍对原听话人说话，you保持不变；四条线对应四个输出。',examples:['Are you tired? Why?\nI want to know if you are tired.\nTell me if you are tired.\nI want to know why you are tired.\nTell me why you are tired.'],items:['Are you late? Why?','Are you dirty? Why?','Are you lazy? Why?','Are you busy? Why?']},
{title:'C · 分别询问是否与所做的事情',answerLines:4,instruction:'每题四句，两个开头分别表达if和what，保留正在做。仍向原听话人说话；what询问具体内容，不只重复是否问题。',examples:['Are you reading? What?\nI want to know if you are reading.\nTell me if you are reading.\nI want to know what you are reading.\nTell me what you are reading.'],items:['Are you writing? What?','Are you cooking? What?','Are you painting? What?','Are you playing? What?']},
{title:'D · 分别询问是否与时间',answerLines:4,instruction:'每题四句，两个开头分别表达if和when。if句保留原限定词；when句按原例改问时间，省去early／late／yesterday，不把问题变化称为同义改写。',examples:['Did Tom go to bed early? When?\nI want to know if Tom went to bed early.\nTell me if Tom went to bed early.\nI want to know when Tom went to bed.\nTell me when Tom went to bed.'],items:['Did Tom get up early? When?','Did Tom arrive late? When?','Did Tom do his homework yesterday? When?','Did Tom have a bath yesterday? When?']}
];
core.unit139140=unit;if(typeof document!=='undefined'&&document.documentElement.dataset.unit===unit.id)core.learningContext=unit;
})(globalThis);

// 覆盖间接疑问词、时态、人称、主语疑问和外层问句，保留未知信息辨别。
(function (core) {
  core.courseCatalog.limitRequiredQuestions(core.unit139140, {
    grammar: [
      'u139140-v1-g-yesno',
      'u139140-v1-g-wh',
      'u139140-v1-g-past',
      'u139140-v1-g-progressive',
      'u139140-v1-g-modal',
      'u139140-v1-g-whether-to',
      'u139140-v1-g-connector',
      'u139140-v1-g-pronouns',
      'u139140-v1-g-subject',
      'u139140-v1-g-unknown'
    ],
    exam: [
      'u139140-v1-e-be',
      'u139140-v1-e-does',
      'u139140-v1-e-progressive',
      'u139140-v1-e-whether',
      'u139140-v1-e-or-not',
      'u139140-v1-e-subject',
      'u139140-v1-e-unknown',
      'u139140-v1-e-outer',
      'u139140-v1-e-connector',
      'u139140-v1-e-result'
    ]
  });
})(globalThis.CanranCore);

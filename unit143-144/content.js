(function(root){
'use strict';
const core=root.CanranCore,image=name=>'/assets/unit143-144/'+name+'.svg';
const textSource='《新概念英语智慧版1》纸页290–293／PDF323–326',grammarSource='《同步导学》Grammar纸页234–235／PDF248–249；《语法练习册》纸页419–423／PDF433–437';
const rows=[['surround','包围；环绕','/səˈraʊnd/','surround'],['wood','树林（本课用法）','/wʊd/','wood'],['beauty spot','风景点','/ˈbjuːti spɒt/','beauty-spot'],['hundred','百','/ˈhʌndrəd/','hundred'],['city','城市','/ˈsɪti/','city'],['through','穿过','/θruː/','through'],['visitor','游客；来访者','/ˈvɪzɪtə/','visitor'],['tidy','整齐的','/ˈtaɪdi/','tidy'],['litter','散落的废弃物','/ˈlɪtə/','litter'],['litter basket','废物筐','/ˈlɪtə ˌbɑːskɪt/','litter-basket'],['place','放置（动词）','/pleɪs/','place'],['throw','扔；抛','/θrəʊ/','throw'],['rubbish','垃圾','/ˈrʌbɪʃ/','rubbish'],['count','数；点数','/kaʊnt/','count'],['cover','覆盖（动词）','/ˈkʌvə/','cover'],['piece','片；碎片','/piːs/','piece'],['tyre','轮胎','/ˈtaɪə/','tyre'],['rusty','生锈的','/ˈrʌsti/','rusty'],['among','在……之间','/əˈmʌŋ/','among'],['prosecute','依法起诉（本课告示用法）','/ˈprɒsɪkjuːt/','prosecute'],['refrigerator','冰箱','/rɪˈfrɪdʒəreɪtə/','refrigerator'],['sign','告示牌','/saɪn/','sign'],['tin','罐头盒；金属罐','/tɪn/','tin'],['serve','接待；服务','/sɜːv/','serve']];
const WORDS=rows.map(([en,cn,ph,art])=>({en,cn,ph,image:image(art)}));
const unit={id:'unit143-144',version:1,contentRevision:'woods-notice-v1',mode:'classroom',title:'树林里的告示牌',path:'/unit143-144/',start:'learn/words',progress:{learningKey:'canran:unit143-144:learning:v1'},objects:WORDS,learning:{WORDS,FEEDBACK:core.courseCatalog.requireCourseDefinition('lesson49').learning.FEEDBACK},stages:[
{id:'l1',title:'认识树林里的词语',activities:[['words','林间小图鉴','cards'],['listen','单词寻宝','cards']],required:['listen']},
{id:'l2',title:'读懂林间所见',activities:[['text','林间观察小剧场','book'],['roles','故事小侦探','people']],required:['text','roles']},
{id:'l3',title:'说清动作的状态',activities:[['grammar','语法小工坊','speech']],required:['grammar']},
{id:'l4',title:'核对记录与安排',activities:[['apply','林间记录站','give']],required:['apply']},
{id:'l5',title:'完成观察挑战',activities:[['exam','综合挑战','star'],['certificate','我的单元纪念卡','star']],required:['exam']}
],questions:{},storyIcon:'wood',storyQuestion:'What was so funny about the words on the sign?（牌上的文字有什么可笑之处？）',completionTitles:{listen:'林间词语认清啦！',roles:'林间所见读懂啦！',grammar:'动作状态说清啦！',apply:'记录与安排核对好啦！',exam:'观察挑战完成！'},reward:{edition:'woods-notice-v1',title:'林间观察员',lesson:'Lesson 143–144',scene:'/assets/unit143-144/keepsake-story-v1.webp',alt:'树林局部：作者、告示牌背面、空废物筐和地面杂物',color:'#778365',zones:[['listen','单词寻宝'],['roles','故事小侦探'],['grammar','语法小工坊'],['apply','林间记录站'],['exam','综合挑战']].map(([id,title])=>({id,title}))}};
unit.learning.SPEAKERS={writer:'作者',notice:'牌上的文字'};
// Ten source sentences, complete in thirteen reading steps; the notice is quoted, not enacted.
unit.learning.DIALOGUE=[
['writer','I live in a very old town which is surrounded by beautiful woods.','我住在一座被美丽树林环绕的古老小镇里。',1],
['writer','It is a famous beauty spot.','这是一个著名的风景点。',2],
['writer','On Sundays, hundreds of people come from the city to see our town and to walk through the woods.','每逢星期天，数以百计的人从城里来游览我们的小镇，并在树林中散步。',3],
['writer','Visitors have been asked to keep the woods clean and tidy.','游客们已被告知要保持树林干净整齐。',4],
['writer','Litter baskets have been placed under the trees,','树下已放置了废物筐，',5],
['writer','but people still throw their rubbish everywhere.','但人们仍然到处扔垃圾。',5],
['writer','Last Wednesday, I went for a walk in the woods.','上星期三，我到树林里散步。',6],
['writer','What I saw made me very sad.','我所见到的使我非常难过。',7],
['writer','I counted seven old cars and three old refrigerators.','我数了数，有七辆旧汽车和三台旧冰箱。',8],
['writer','The litter baskets were empty','废物筐是空的，',9],
['writer','and the ground was covered with pieces of paper, cigarette ends, old tyres, empty bottles and rusty tins.','地上却满是纸片、烟头、旧轮胎、空瓶子和生锈的罐头盒。',9],
['writer','Among the rubbish, I found a sign which said,','在垃圾堆中，我发现一块告示牌，上面写着：',10],
['notice','‘Anyone who leaves litter in these woods will be prosecuted!’','“任何在这片树林中丢弃垃圾的人都将被依法起诉！”',10]
].map(([who,text,cn,sourceSentence],i)=>({id:'u143144-line'+(i+1),who,text,cn,sourceSentence,source:textSource}));
const choice=(options,answer,extra={})=>({options,answer,...extra}),blank=(before,after,options)=>({before,after,options}),fill=(blanks,answers)=>({type:'cloze',blanks,answer:JSON.stringify(answers)}),bank=(tokens,answer,slots,suffix='.')=>({type:'wordbank',tokens,slots,answer,suffix}),match=pairs=>({type:'match',pairs:pairs.map(([en,cn],i)=>({id:String(i+1),en,cn})),answer:JSON.stringify(pairs.map((_,i)=>String(i+1)))}),model=(...lines)=>({lines}),ctx=(input,context)=>({...input,context});
const q=(id,target,prompt,input,explanation,hint='')=>{const{context:material,...view}=input;return{id:'u143144-v1-'+id,target,prompt,source:textSource,...view,...(material?{display:{title:prompt,material}}:{}),explanation,hint};};
const g=(id,target,prompt,input,rule,hint='',demo)=>({...q('g-'+id,target,prompt,input,rule,hint),source:grammarSource,workshop:{rule,...(demo?{model:demo}:{})}});
unit.questions.listen=[
q('v-place','认识树林与景点','配好三个词或词组。',match([['wood','树林'],['city','城市'],['beauty spot','风景点']]),'wood在本课指树林，不是木料。'),
q('v-action','区分环绕放置与覆盖','配好三个动作。',match([['surround','环绕'],['place','放置'],['cover','覆盖']]),'place和cover在本课按动词含义使用。'),
q('v-among','定位among的意义','点出表示“在……之间”的词。',{type:'locate',fragments:[{value:'Among'},' the rubbish, I ',{value:'found'},' a sign.'],options:['Among','found'],answer:'Among'},'among在这里表示告示牌位于垃圾之中。'),
q('v-through','理解穿过而非绕行','walk through the woods表示什么？',choice(['穿行于树林之中','只绕着树林外沿走','把树林全部围起来'],'穿行于树林之中',{context:'The visitors come “to walk through the woods”. This describes their route, not putting a fence around the woods.'}),'through表示从内部穿过，不能与环绕混为一谈。'),
q('v-objects','认识三种林间物品','配好三个词。',match([['litter basket','废物筐'],['tyre','轮胎'],['tin','罐头盒；金属罐']]),'空的是废物筐，地上有轮胎和罐头盒。'),
q('v-hundreds','区分确数与概数','补好两个不同数量表达。',ctx(fill([blank('Exactly 300 visitors: three','visitors.',['hundred','hundreds']),blank('An unspecified large number:','of visitors.',['hundreds','hundred'])],['hundred','hundreds']),'A is exactly 300. B means an unspecified number of several hundred people; it is not an exact count.'),'确数three hundred不加s；概数hundreds of不等于精确300人。'),
q('v-rusty','按本课语境理解rusty','rusty tins说明了什么？',choice(['罐头盒生锈了','所有垃圾已经清理完','废物筐已装满'],'罐头盒生锈了',{context:'The narrator sees “rusty tins” on the ground.'}),'rusty描述生锈，不自动说明其他物品或清理结果。'),
q('v-prosecute','准确理解告示用词','告示中的prosecute最接近什么？',choice(['依法提出起诉','已经判定有罪并处罚','捡起一片垃圾'],'依法提出起诉',{context:'The sign says people who leave litter “will be prosecuted”. Here prosecute has its legal meaning: bring a case against someone in court.'}),'prosecute涉及起诉，不等于已经定罪；这里是理解课文中的告示。')
];
unit.questions.roles=[
q('r-town','核对居住地点','作者住在哪里？',choice(['被美丽树林环绕的一座古老小镇','一辆停在树林里的旧车里','城市里的冰箱工厂'],'被美丽树林环绕的一座古老小镇',{context:'“I live in a very old town which is surrounded by beautiful woods.”'}),'town是居住地点，woods环绕它。'),
q('r-visitors','核对惯常来访与目的','星期天的人们为什么从城里来？',choice(['游览小镇并在树林中散步','原文说他们专门来丢弃汽车','原文说他们每天都住在树林里'],'游览小镇并在树林中散步',{context:'“On Sundays, hundreds of people come from the city to see our town and to walk through the woods.”'}),'目的由to see和to walk给出；不把所有游客都说成丢弃者。'),
q('r-request','要求不等于遵守结果','Visitors have been asked能证明什么？',choice(['保持树林整洁的要求已经传达给游客','所有游客都已经遵守要求','树林已彻底清理干净'],'保持树林整洁的要求已经传达给游客',{context:'“Visitors have been asked to keep the woods clean and tidy.” Later the writer says people still throw rubbish everywhere.'}),'已经被要求不等于已经做到。'),
q('r-baskets','区分设施与使用情况','关于废物筐，原文说了什么？',choice(['放在树下，但作者看到它们是空的','放在树上而且装满了','原文说树林从未放过废物筐'],'放在树下，但作者看到它们是空的',{context:'“Litter baskets have been placed under the trees.” During the walk, “The litter baskets were empty”.'}),'放置设施和实际使用情况是不同信息。'),
q('r-walk','核对一次观察的时间和感受','作者上星期三做了什么、感觉怎样？',choice(['在树林散步，所见使他难过','原文说他当天逮捕了游客','原文说他修好了汽车并很开心'],'在树林散步，所见使他难过',{context:'“Last Wednesday, I went for a walk in the woods. What I saw made me very sad.”'}),'这是一回有时间参照的观察，不补写执法或修理行为。'),
q('r-count','保留原文准确数量','作者数到的数量是哪一组？',choice(['七辆旧汽车和三台旧冰箱','三辆旧汽车和七台旧冰箱','十辆旧汽车，没有冰箱'],'七辆旧汽车和三台旧冰箱',{context:'“I counted seven old cars and three old refrigerators.”'}),'七和三分别对应汽车、冰箱，不能只保留总数十。'),
q('r-ground','完整识别地面杂物','哪一项完整符合原文的地面列表？',choice(['纸片、烟头、旧轮胎、空瓶子和生锈的罐头盒','新书、鲜花和整齐装好的食品','只有七辆汽车，没有其他杂物'],'纸片、烟头、旧轮胎、空瓶子和生锈的罐头盒',{context:'“the ground was covered with pieces of paper, cigarette ends, old tyres, empty bottles and rusty tins.”'}),'空筐与满地杂物形成对照，不能因筐空就说地面干净。'),
q('r-notice','告示内容与实际执行分开','这篇文章写明有人已被起诉了吗？',choice(['没有，文章引用了告示，没有给起诉记录','写明所有游客已经被判刑','写明作者就是执法人员'],'没有，文章引用了告示，没有给起诉记录',{context:'Among the rubbish the writer finds a sign: “Anyone who leaves litter in these woods will be prosecuted!” No later enforcement event is described.'}),'告示的将来表达不等于已有执行结果，也不说明作者职业。'),
q('r-irony','理解文字与现场的反差','告示的可笑之处在于什么？',choice(['严肃的告示立在垃圾之中，与现场形成反差','告示里所有单词都拼错了','废物筐已经装满，所以树林很干净'],'严肃的告示立在垃圾之中，与现场形成反差',{context:'The writer sees empty litter baskets and rubbish on the ground. Among the rubbish is a sign saying that people who leave litter will be prosecuted.'}),'反差来自现场和告示的内容，不是凭空补写谁受罚。')
];
unit.questions.grammar=[
g('perfect','现在完成时被动与单复数','从已经完成的对象开始补句。',ctx(fill([blank('The bridge','been built.',['has','have']),blank('The baskets','been placed under the trees.',['have','has'])],['has','have']),'The bridge is now complete, and several baskets are now in position. Report these present results using the present perfect passive.'),'现在完成时被动用has／have been加过去分词，has／have与主语一致。','一座桥和多个筐分别用什么形式？',model(['The letters have been posted. 已寄出。','The parcel has been sent. 已送出。'])),
g('been','完成结构中保留been','补出完成结构缺少的一部分。',ctx(fill([blank('The road has','repaired.',['been','being','be'])],['been']),'The repair is complete now. Use the present perfect passive beginning The road has ... repaired.'),'has been repaired保留have结构和被动结构；不是has being repaired。','have／has后这里需要哪种be形式？',model(['The room has been cleaned.'])),
g('participle','独立选择throw的过去分词','保留垃圾已被扔到这里的事实。',ctx(fill([blank('Rubbish has been','here.',['thrown','threw','throw'])],['thrown']),'Someone has thrown rubbish here. Begin with Rubbish has been ... and keep the same action.'),'throw—threw—thrown；被动结构使用过去分词thrown。','别把过去式直接放到been后。',model(['They have taken it away. → It has been taken away.'])),
g('already','区分已经与还没有','按两条记录选择already或yet。',ctx(fill([blank('A: The car has','been repaired.',['already','yet']),blank('B: The books haven’t been corrected','.', ['yet','already'])],['already','yet']),'A record: the car’s repair is complete before now. B record: correction of the books has not happened up to now. Use the given neutral answer patterns.'),'already表达已经；not ... yet表达到现在还没有。这里按给定回答格式，不把词的位置推广成全部语境的禁令。','分别看完成和未完成的记录。',model(['It has already been opened.','It hasn’t been opened yet.'])),
g('had','过去参照点之前已完成','用过去完成时被动组织记录。',ctx(bank(['The room','had been','cleaned','before the visitors arrived','has been'],'The room had been cleaned before the visitors arrived',4),'Yesterday cleaning finished at 08:00 and the visitors arrived at 09:00. Retell from their past arrival point, using the past perfect passive.'),'had been cleaned把已完成的清洁放在过去到访之前；不只因为句中有before就机械套时态。','过去参照点是哪一件事？',model(['The gate had been repaired before we came.'])),
g('being','过去正在进行的被动','保留昨天那时尚在进行的动作。',ctx(fill([blank('The bridge','built at 10:00 yesterday.',['was being','had been','has been'])],['was being']),'Yesterday construction ran from 09:00 to 12:00. At 10:00 workers were still building the bridge; it was not finished.'),'was being built表示过去那时正在建造；不能换成已建好。','10点是在施工过程中，还是完工之后？',model(['The windows were being cleaned when we arrived.'])),
g('must','情态动词被动与要求','从The work开始，用被动表达要求。',choice(['The work must be finished before five.','The work must been finished before five.','The work must be finish before five.'],'The work must be finished before five.',{context:'At 16:00 the supervisor states a requirement: finish the work before 17:00. Completion has not yet been recorded. Use must and passive voice.'}),'must be finished是要求；句子本身不证明工作已完成。','must后需要be加哪一种动词形式？',model(['The door must be closed at night.'])),
g('can','情态动词被动保留许可','补好允许借阅的表达。',ctx(fill([blank('These books can','borrowed by pupils.',['be','been','being'])],['be']),'The club permits pupils to borrow these books. Borrowing is allowed, not compulsory. Keep can and passive voice.'),'can be borrowed表达许可，不等于必须借或已经借出。','情态动词后的be用什么形式？',model(['This key can be used for the gate.'])),
g('ban','区分禁止与不必','按给定规定表达禁止。',choice(['The flowers must not be picked.','The flowers need not be picked.','The flowers have already been picked.'],'The flowers must not be picked.',{context:'In this fictional school garden, the rule prohibits picking flowers. Report that prohibition using passive voice.'}),'must not be picked是禁止；need not be picked只说不必，含义不同。','规定说不能做，还是没有必要做？',model(['The door must not be blocked.'])),
g('question','现在完成时被动问句','补好询问完成情况的问句。',ctx(fill([blank('','the parcel',['Has','Have']),blank('','sent yet?',['been','being'])],['Has','been']),'The parcel is singular and its sending status is unknown. Ask a present perfect passive question; do not invent the answer.'),'Has置于主语前，been仍在分词前；未知不改成已完成。','主语与完整被动结构都要核对。',model(['Have the letters been posted yet?'])),
g('reply','否定问句按完成事实回应','根据两个明确记录作答。',ctx(fill([blank('A: Hasn’t anyone repaired the car yet? —',', someone has.',['Yes','No']),blank('B: Hasn’t anyone corrected the books yet? —',', no one has.',['No','Yes'])],['Yes','No']),'A record: the car has already been repaired. B record: nobody has corrected the books up to now. Answer each original active question according to its own fact.'),'问的是anyone做过没有，肯定事实用Yes，否定事实用No；不只照中文语气回答。','先看记录，再看回应里的主语。',model(['Hasn’t anyone opened it? 已明确开过：Yes, someone has.'])),
g('future','尚未完成与将来安排分开','补好已明确给出的后续安排。',ctx(bank(['It hasn’t been repaired yet','but','it will be repaired','tomorrow','it has been repaired'],'It hasn’t been repaired yet but it will be repaired tomorrow',4),'Today is 16 October 2026. The repair has not happened yet. The stated plan is to repair it on 17 October. Report both the current status and that plan.'),'未完成状态与明日安排都来自材料；not yet本身不能推出明天一定做。','材料是否另外给出了日期安排？',model(['The letter hasn’t been sent yet. It will be sent this evening.'])),
g('goingto','be going to后的被动结构','保留已确定的放置计划。',ctx(fill([blank('New baskets are going to','placed here tomorrow.',['be','been','being'])],['be']),'A stated plan is to place new baskets here tomorrow. Keep the exact opening New baskets are going to ... and use passive voice.'),'going to后接be placed，不能漏be或改为been。','to后这部分用什么形式？',model(['A new gate is going to be built.'])),
g('reported','过去视角转述将来被动','按题目要求回移时态，保留原日期。',ctx(fill([blank('Ben said the hall','cleaned on 15 October.',['would be','would been','has be'])],['would be']),'On 13 October 2026 Ben said, “The hall will be cleaned on 15 October.” On 14 October, retell his words using past reporting and the requested tense backshift. No completion is reported.'),'would be cleaned保留从过去看将来的安排；不自动证明它已经执行。','回移的是表达视角，原日期不要随意改。',model(['She said the door would be repaired the next day.'])),
g('state','情感描述不机械等同于被动动作','哪种理解符合完整语境？',choice(['A描述感受，B明确说明接受了邀请','A证明有人正在给Sue穿衣','A和B都表示工作已完工'],'A描述感受，B明确说明接受了邀请',{context:'A: Sue is worried about the coming test. B: Sue has been invited to a party by Ben. A describes her feeling; no event of someone worrying her is specified.'}),'情感动词可以有被动用法，但孤立的-ed外形也可能是形容词；读语境，不能一概分类。','句子在描述感受，还是明确叙述接受的动作？',model(['She feels embarrassed. 描述感受。','She has been helped by Anna. 明确叙述接受帮助。'])),
g('arrive','不把不及物动词强改被动','保留寄出和到达的不同结构。',ctx(fill([blank('The letter','three days ago and it',['was posted','was arrived']),blank('','yesterday.',['arrived','was arrived'])],['was posted','arrived']),'Someone posted the letter three days ago. It arrived yesterday. Keep these completed past facts: someone posts a letter, but the letter itself arrives.'),'post有接受动作的信，arrive在这里不接宾语，不写was arrived。','哪个动作可以问“把什么寄出”？',model(['The parcel was sent on Monday. It arrived on Tuesday.'])),
g('duration','完成时不一概表示状态结束','这句说明门现在还锁着吗？',choice(['说明从星期一起一直保持锁着，直到现在','说明门已经不再锁着','说明门明天才第一次锁上'],'说明从星期一起一直保持锁着，直到现在',{context:'The record explicitly states: “The gate has been kept locked since Monday and is still locked now.” No interruption has occurred.'}),'完成时也可联系过去与现在的持续状态；是否已结束要看内容，不能只看名称。','still和未中断的记录说明什么？',model(['The room has been used as a library for years and is still used that way.']))
];
unit.questions.apply=[
q('a-now','按记录区分已完成与安排','哪一句准确描述A区废物筐的当前记录？',choice(['The baskets in Area A have been placed.','The baskets in Area A will only be placed tomorrow.','No baskets have been placed in Area A.'],'The baskets in Area A have been placed.',{context:'Fictional record at 10:00 on 16 October 2026: placing baskets in Area A finished at 09:00 today. Area B has no baskets in position yet; placement there is planned for 17 October. Report only Area A.',image:image('placement-record'),imageAlt:'16 October 2026 10:00：Area A placed，today 09:00，done；Area B not yet，17 Oct，planned'}),'把A区已完成的记录与B区尚未执行的安排分开。'),
q('a-past','核对过去参照点的动作阶段','昨天09:00，哪句符合修理记录？',choice(['The gate was being repaired at 09:00.','The gate had already been repaired before 09:00.','The gate will be repaired yesterday.'],'The gate was being repaired at 09:00.',{context:'Reporting date: 16 October 2026. Fictional record for 15 October 2026. Gate repair began at 08:30 and finished at 09:30. Room cleaning finished at 08:00. An inspection took place at 09:00. Describe the gate at the inspection time.',image:image('inspection-record'),imageAlt:'15 October 2026：gate repair 08:30–09:30；room cleaning finished 08:00；inspection 09:00'}),'09:00在修理过程之中；房间清洁已完成不能替代门的状态。'),
q('a-reply','回应当前状态与已给出的计划','选择符合记录的下一句。',choice(['No, not yet. They will be posted at 14:00.','Yes. They were posted yesterday.','Nobody will ever post them.'],'No, not yet. They will be posted at 14:00.',{context:'It is 13:00 today. The letters have not been posted. The stated plan is to post them at 14:00. Anna asks, “Have the letters been posted yet?”'}),'当前未寄出和14点安排都要保留，未做不等于永远不做。'),
q('a-report','按过去视角转述被动安排','保留原来的过去说话时间和未来日期。',ctx(fill([blank('Mia said the room','',['would be','had been']),blank('','on 20 October.',['cleaned','clean'])],['would be','cleaned']),'On 18 October Mia said, “The room will be cleaned on 20 October.” On 19 October you report this with the requested past-tense backshift. The cleaning has not yet happened.'),'从过去看将来用would be cleaned，不能写成过去那时已经清洁完。'),
q('a-requirement','要求不证明实际完成','只看这条通知，能确定工作已经完成吗？',choice(['不能，通知提出要求，没有完成记录','能，must表示已经做完','能，而且知道具体完成分钟'],'不能，通知提出要求，没有完成记录',{context:'At 16:00 a notice says, “The work must be finished before 17:00.” There is no progress or completion record.'}),'情态要求与事实完成要分别核对。'),
q('a-permission','保留许可而不改成强制','组织允许借阅这条规则。',ctx(bank(['These books','can be','borrowed','by pupils','must be'],'These books can be borrowed by pupils',4),'The club permits pupils to borrow these books, but borrowing is optional. Start with These books and report the permission in passive voice.'),'许可不能无依据改成必须，也不证明已经借出。'),
q('a-draft','保留现在还没有的被动状态','按未完成记录补好两处。',ctx(fill([blank('The sign','',['hasn’t','haven’t']),blank('','put up yet.',['been','being'])],['hasn’t','been']),'The sign is singular. It is still in the store and nobody has put it up so far. Use the present perfect passive negative.'),'hasn’t been put up yet不漏been，未完成不能被题目补成已完成。'),
q('a-evidence','一项完成不等于全部完成','哪条记录只写已经确认的事情？',choice(['废物筐已清空；地面的情况尚未检查','整个公园的地面已经全部清洁完','公园从来没有出现过垃圾'],'废物筐已清空；地面的情况尚未检查',{context:'At 10:00 a separate fictional park record says: “The baskets have been emptied.” A job log lists 09:00 as the emptying completion time. The ground has not been inspected yet, and no ground-cleaning result is available. Report only what is confirmed.'}),'筐的工作完成不自动证明地面情况，未知也不等于从未有过垃圾。')
];
unit.questions.exam=[
q('e-words','独立识别核心词义','配好三个词。',match([['rusty','生锈的'],['visitor','游客；来访者'],['rubbish','垃圾']]),'按当前语境区分属性、人物和物品。'),
q('e-hundreds','独立区分确数与概数','按记录补好数量表达。',ctx(fill([blank('Exactly 500: five','people.',['hundred','hundreds']),blank('An unspecified large crowd:','of people.',['hundreds','hundred'])],['hundred','hundreds']),'The first number is exactly 500. The second description does not provide an exact count.'),'hundreds of不是固定500，确数后hundred不加s。'),
q('e-perfect','独立核对完成被动的主语','补好现在的完成结果。',ctx(fill([blank('The bridge','been repaired.',['has','have']),blank('The letters','been sent.',['have','has'])],['has','have']),'Repair of one bridge is now complete and several letters are now sent. Use the present perfect passive.'),'has／have与主语一致，后接been和分词。'),
q('e-been','独立保留been','补好已经检查过的表达。',ctx(fill([blank('The bag has','checked.',['been','being','be'])],['been']),'The check is complete now. Use the present perfect passive, beginning The bag has ... .'),'完成结构中不可漏been。'),
q('e-participle','独立选择不规则过去分词','补好物品被拿走的记录。',ctx(fill([blank('The boxes have been','away.',['taken','took','take'])],['taken']),'Someone has taken the boxes away. Begin with The boxes have been ... and keep the same action.'),'被动结构使用taken，不用过去式took。'),
q('e-already','独立区分已经与还没有','按完成和未完成记录填词。',ctx(fill([blank('A: The gate has','been painted.',['already','yet']),blank('B: The windows haven’t been washed','.', ['yet','already'])],['already','yet']),'A’s painting is complete before now. B’s washing has not happened up to now. Use the stated neutral answer patterns.'),'分别表达已经和到现在还没有。'),
q('e-had','独立使用过去完成时被动','按过去到达点组织更早完成的事。',ctx(bank(['The gate','had been','repaired','before we arrived','has been'],'The gate had been repaired before we arrived',4),'Yesterday the gate repair finished at 08:00. We arrived at 10:00. Use the past perfect passive to describe the completed repair from that past arrival point.'),'更早完成和过去参照点都由材料给明。'),
q('e-being','独立表达过去正在被做','补好昨天那时的进行状态。',ctx(fill([blank('The windows','washed at 10:00 yesterday.',['were being','had been','have been'])],['were being']),'Yesterday washing began at 09:30 and ended at 10:30. At 10:00 the work was still in progress.'),'were being washed保留过去那时的过程。'),
q('e-must','独立使用情态被动','按要求补句，不改成完成记录。',ctx(fill([blank('The form must','filled in before the visit.',['be','been','being'])],['be']),'This is a requirement in a fictional visit procedure. No submission has happened yet. Keep must and passive voice.'),'must be filled in是要求，不表示已经填写。'),
q('e-can','独立保留被动许可','哪句表达允许使用？',choice(['The room can be used by pupils.','The room must been used by pupils.','The room has already been used by every pupil.'],'The room can be used by pupils.',{context:'Pupils have permission to use the room. Use can and passive voice; no claim about actual use is given.'}),'can be used表达许可，不补所有人已用过。'),
q('e-ban','独立区分禁止和不必','选出与规定一致的被动表达。',choice(['The gate must not be blocked.','The gate need not be blocked.','The gate has already been blocked.'],'The gate must not be blocked.',{context:'The fictional site rule explicitly prohibits blocking the gate. It does not merely say blocking is unnecessary.'}),'禁止与不必含义不同。'),
q('e-question','独立构成完成被动问句','询问这些书是否已归还。',ctx(fill([blank('','the books',['Have','Has']),blank('','returned yet?',['been','being'])],['Have','been']),'The books are plural and their return status is unknown. Ask a present perfect passive question.'),'疑问句保留Have、been和过去分词。'),
q('e-reply','独立回应否定问句','根据明确事实补好回答。',ctx(fill([blank('A: Hasn’t anyone opened the door? —',', someone has.',['Yes','No']),blank('B: Hasn’t anyone posted the letter? —',', no one has.',['No','Yes'])],['Yes','No']),'A record: the door has already been opened. B record: the letter has not been posted by anyone up to now.'),'问句语气不能覆盖记录中的肯定或否定事实。'),
q('e-future','独立结合未完成与后续安排','哪句完整保留两条信息？',choice(['It hasn’t been sent yet. It will be sent tomorrow.','It has already been sent tomorrow.','It will never be sent.'],'It hasn’t been sent yet. It will be sent tomorrow.',{context:'Today is 16 October 2026. The parcel has not been sent. The stated plan is to send it on 17 October. Report both facts.'}),'not yet和明日安排分别有材料支持。'),
q('e-goingto','独立完成going to被动','补好已给出的新建计划。',ctx(fill([blank('A new bridge is going to','built next year.',['be','been','being'])],['be']),'A plan to build a new bridge next year has been stated. Use the given going to opening and passive voice.'),'to后用be built，不是been built。'),
q('e-reported','独立保留过去视角的将来安排','按指定回移完成转述。',ctx(fill([blank('Anna said the letters','posted on 22 October.',['would be','had been','would been'])],['would be']),'On 20 October Anna said, “The letters will be posted on 22 October.” On 21 October you report it using past reporting and the requested backshift. They have not been posted yet.'),'would be posted保持过去说过的未来安排。'),
q('e-state','独立区分感受和动作事实','哪种理解有依据？',choice(['A描述感受，B说明明确的被动事件','A证明Sue被邀请了','A与B都只是时间表'],'A描述感受，B说明明确的被动事件',{context:'A: Sue feels worried about tomorrow. B: Sue has been invited by Tom. No invitation is mentioned in A.'}),'形容词感受不自动提供另一个事件。'),
q('e-arrive','独立区分主动到达与被动寄送','保留两种动作结构。',ctx(fill([blank('The parcel','on Monday and it',['was sent','was arrived']),blank('','on Tuesday.',['arrived','was arrived'])],['was sent','arrived']),'Someone sent the parcel on Monday. The parcel arrived on Tuesday. Both are completed past events; describe the same facts.'),'到达不写was arrived；寄送可用was sent。'),
q('e-duration','独立理解持续到现在的状态','该记录能说明保护已经停止了吗？',choice(['不能，明确说保护持续到现在','能，完成时一律表示状态停止','能，保护明天才开始'],'不能，明确说保护持续到现在',{context:'“These woods have been protected for years and are still protected now.” The record explicitly states that protection has continued without interruption.'}),'完成时的名称不意味着全部状态都已停止。'),
q('e-request','独立区分传达要求与实际遵守','哪一项已由原文确认？',choice(['保持整洁的要求已传达，仍有人乱扔垃圾','所有游客都已遵守要求','每一位游客都已被起诉'],'保持整洁的要求已传达，仍有人乱扔垃圾',{context:'“Visitors have been asked to keep the woods clean and tidy.” But people still throw rubbish everywhere.'}),'被要求、做到、被起诉是不同事件。'),
q('e-count','独立核对完成范围与数量','哪句保留了这份新记录的完成范围？',choice(['Five tyres have been removed; two bottles haven’t been removed yet.','Seven objects have already been removed.','Two tyres have been removed; five bottles haven’t been removed yet.'],'Five tyres have been removed; two bottles haven’t been removed yet.',{context:'This is a separate fictional update, not the story’s car and refrigerator count. Five old tyres have been removed. Two empty bottles are still waiting to be removed. Preserve both the numbers and the different completion states.'}),'数量、物品类别和已完成范围分别核对，不能把全部七件都算作已移走。'),
q('e-unknown','独立区别告示与执行结果','从这段材料能确认哪一项？',choice(['有这样的告示，但没有给出实际起诉结果','所有乱扔垃圾的人已被判刑','已经确认具体是谁丢了汽车'],'有这样的告示，但没有给出实际起诉结果',{context:'The writer finds a sign saying anyone who leaves litter will be prosecuted. No prosecution, verdict or identity of the people who left the objects is recorded.'}),'告示表达规则，不是行为人或结果记录。'),
q('e-irony','独立理解空筐与满地杂物的反差','哪种理解符合整段现场描写？',choice(['筐空不等于环境干净；告示与满地杂物形成反差','筐空证明树林已被清理完','告示证明作者已经抓到了丢垃圾的人'],'筐空不等于环境干净；告示与满地杂物形成反差',{context:'The baskets were empty, rubbish covered the ground, and a warning sign stood among that rubbish.'}),'结合多个事实判断，不能只抽取空筐这一个状态。')
];
unit.learning.REFERENCE=[
'现在完成时被动：have／has been＋过去分词。例如Visitors have been asked ...、Litter baskets have been placed ...。has／have由句首主语决定，been不能漏，动词用过去分词。完成时联系过去与现在，是否结束仍由语境决定，不把名称当作“所有动作状态都停止”。',
'过去完成时被动：had been＋过去分词，先给出过去参照点，再说明在那之前已发生的动作。导学原例The project had been finished by the end of last year.中的by表示截至时间，不是行动者；不能把句中每个by都解释为“被谁”。',
'过去进行时被动：was／were being＋过去分词，说明过去那时仍在进行。导学The bridge was being built by them at this time last year.与The bridge has been built by them.分别表达过去过程和联系现在的记录，being与been不能只按拼写互换。',
'含情态动词的被动：情态动词＋be＋过去分词。导学The work must be finished before five o’clock.是要求，不证明已完成；can be used可表达许可或可行性，must not be picked与need not be picked分别表示禁止和不必，不能混同。',
'144课标题原句：He hasn’t been served yet. He will be served soon. 先说明到现在还未得到接待，再给后续安排；not yet本身并不给具体未来时间。already／yet依事实和所给句式使用，不把某个常见位置变成全部语境的唯一合法位置。',
'本课过去完成与过去进行的比较，均给出完成时刻、进行区间和过去观察点；单独看到before、yesterday或now不能代替语境判断。需要指定过去完成时或时态回移时，题干明确指定，不能把其他有语境的合法表达说成普遍错误。',
'导学练习还涉及be going to be done、过去转述中的would be done，以及was posted ... arrived的对照。arrive在这里不接动作宾语，不写was arrived；不是所有动词都能机械套被动形式。',
'导学指出amuse、embarrass、worry等动词可用被动形式；同时，She is embarrassed.／They were worried.在描述感受时也可以是形容词用法。保留原例，按完整语境理解，不把孤立的be＋-ed外形一律当作同一种被动事件。',
'否定问句依事实回答。Hasn’t anyone opened it? 明确有人开过时答Yes, someone has；明确到现在无人开过时答No, no one has。被动问句Has it been opened?的回答主语则是it。不要把不同问句的主语直接混用。',
'throw—threw—thrown与through意义不同，虽然through和threw可同音；本课是看词形和语境。three hundred与hundreds of分别为确数和概数，hundreds of不能当作某个精确人数。wood在本课指树林，woods为其常见复数形式；木材义另按语境理解。',
'prosecute在告示中指依法起诉，课本译作依法处置；它不等于已经定罪。原文只给告示，并未给谁丢弃垃圾、谁被起诉或怎样处罚的事实。本页讨论课文词义，不把虚构材料写成当地法律规则。',
'七辆旧汽车、三台旧冰箱、空废物筐与地面五种杂物逐项保留。要求已传达不等于都已遵守，筐已放置不等于已被使用，筐空不等于树林干净。封面只是一处近景，不承担七与三的数量题证据；舞台计数图按原文完整绘制。',
'What I saw在原句中表示我所见到的事情，作主语，不是一个要翻译成倒装语序的直接问题。which said指告示牌上写着，不把牌子画成会讲话的人；Anyone who leaves ...的告示原句完整保留。',
'144B按原例假设动作已经完成，每题主动与被动各一句；144C按原例假设到现在未完成并且明天有明确安排，每题两句。这些前提在书写指令中给明，不能由同样的否定问句自行猜出正好相反的事实。'
];
unit.learning.MODEL_TITLE='课本小参考 · 144课标题与1–8';
unit.learning.VERB_FORMS=[['原形','throw','/θrəʊ/'],['过去式','threw','/θruː/'],['过去分词','thrown','/θrəʊn/'],['原形','catch','/kætʃ/'],['过去式','caught','/kɔːt/'],['过去分词','caught','/kɔːt/'],['原形','put','/pʊt/'],['过去式','put','/pʊt/'],['过去分词','put','/pʊt/'],['原形','sweep','/swiːp/'],['过去式','swept','/swept/'],['过去分词','swept','/swept/'],['原形','build','/bɪld/'],['过去式','built','/bɪlt/'],['过去分词','built','/bɪlt/'],['原形','buy','/baɪ/'],['过去式','bought','/bɔːt/'],['过去分词','bought','/bɔːt/'],['原形','take','/teɪk/'],['过去式','took','/tʊk/'],['过去分词','taken','/ˈteɪkən/'],['原形','tell','/tel/'],['过去式','told','/təʊld/'],['过去分词','told','/təʊld/']];
unit.learning.STRUCTURE_MODELS=[['表达任务','参照点','完整表达'],['目前完成记录','到现在已做完','The gate has been repaired.'],['目前未完成','到现在还没有','It hasn’t been repaired yet.'],['过去之前','在过去到达点前完成','It had been repaired before we arrived.'],['过去那时','在当时仍进行','It was being repaired at ten.'],['要求','要求做到，未给结果','It must be repaired.'],['许可','允许使用，未给使用记录','It can be used.'],['后续安排','已经说明，尚未执行','It will be repaired tomorrow.']];
unit.learning.MODELS=[
['课题 · He hasn’t been served yet. He will be served soon.','他还未得到接待。很快就会有人来接待他。','serve'],
['1 · Hasn’t anyone repaired this car yet?','还没有人修理这辆车吗？','repair'],['2 · It has already been repaired!','它已经修好了！','repair'],
['3 · Hasn’t anyone corrected these exercise books yet?','还没有人批改这些练习本吗？','exercise-books'],['4 · They have already been corrected!','它们已经批改好了！','exercise-books'],
['5 · Hasn’t anyone caught the thief yet?','还没有人抓住那个小偷吗？','thief'],['6 · He hasn’t been caught yet. He will be caught soon!','他还没有被抓住。他很快就会被抓住！','thief'],
['7 · Hasn’t anyone caught the thieves yet?','还没有人抓住那些小偷吗？','thieves'],['8 · They haven’t been caught yet. They will be caught soon!','他们还没有被抓住。他们很快就会被抓住！','thieves']
].map(([en,cn,art])=>({en,cn,image:image(art)}));
unit.learning.WRITING=[
{title:'A · 根据143课回答',answerLines:[1,2,1,1,1,1,1,2],instruction:'保留原题，依据作者叙述作答。第2题写完整来访目的，第8题完整引用告示，分别留两行。告示是原文信息，不补实际起诉、清理或处罚结局。',examples:[],items:['Where does the writer live?','Why do visitors often come from the city?','What have visitors been asked to do?','Where have litter baskets been placed?','Where did the writer go last Wednesday?','He saw a lot of rubbish, didn’t he?','What did he see among the rubbish?','What did the sign say?']},
{title:'B · 已完成的动作',answerLines:2,instruction:'每题两句，按原例分别用主动和被动回答。本组明确假设所问动作已完成；someone搭配has，复数对象改作主语用have。不能只凭否定问句就假定已经完成。',examples:['Hasn’t anyone opened the window yet?\nSomeone has opened it.\nIt has already been opened.','Hasn’t anyone opened the windows yet?\nSomeone has opened them.\nThey have already been opened.'],items:['Hasn’t anyone aired this room yet?','Hasn’t anyone cleaned these rooms yet?','Hasn’t anyone emptied this basket yet?','Hasn’t anyone sharpened this knife yet?','Hasn’t anyone turned on the taps yet?','Hasn’t anyone bought these models yet?','Hasn’t anyone swept the floor yet?','Hasn’t anyone taken them to school yet?','Hasn’t anyone invited them yet?','Hasn’t anyone told them yet?']},
{title:'C · 尚未完成与后续安排',answerLines:2,instruction:'每题两句，按原例先写尚未完成，再写明天的安排。本组明确假设动作未完成且已安排明天做；不是由yet自动推出tomorrow。单复数与完整动词短语保留。',examples:['Hasn’t anyone opened the window yet?\nIt hasn’t been opened yet.\nIt will be opened tomorrow.','Hasn’t anyone opened the windows yet?\nThey haven’t been opened yet.\nThey will be opened tomorrow.'],items:['Hasn’t anyone aired this room yet?','Hasn’t anyone cleaned these rooms yet?','Hasn’t anyone emptied this basket yet?','Hasn’t anyone sharpened this knife yet?','Hasn’t anyone turned on the taps yet?','Hasn’t anyone watered these flowers yet?','Hasn’t anyone repaired this car yet?','Hasn’t anyone dusted the cupboard yet?','Hasn’t anyone corrected these exercise books yet?','Hasn’t anyone shut the window yet?']}
];
core.unit143144=unit;if(typeof document!=='undefined'&&document.documentElement.dataset.unit===unit.id)core.learningContext=unit;
})(globalThis);

// 区分完成、进行、情态和将来被动，排除不及物动词，保留公告未说明与结尾反讽。
(function (core) {
  core.courseCatalog.limitRequiredQuestions(core.unit143144, {
    grammar: [
      'u143144-v1-g-perfect',
      'u143144-v1-g-been',
      'u143144-v1-g-already',
      'u143144-v1-g-had',
      'u143144-v1-g-being',
      'u143144-v1-g-must',
      'u143144-v1-g-ban',
      'u143144-v1-g-future',
      'u143144-v1-g-reported',
      'u143144-v1-g-arrive'
    ],
    exam: [
      'u143144-v1-e-hundreds',
      'u143144-v1-e-perfect',
      'u143144-v1-e-had',
      'u143144-v1-e-being',
      'u143144-v1-e-must',
      'u143144-v1-e-ban',
      'u143144-v1-e-future',
      'u143144-v1-e-arrive',
      'u143144-v1-e-unknown',
      'u143144-v1-e-irony'
    ]
  });
})(globalThis.CanranCore);

(function(root){
'use strict';
const core=root.CanranCore,image=name=>'/assets/unit131-132/'+name+'.svg';
const textSource='《新概念英语智慧版1》纸页266–269／PDF299–302',grammarSource='《同步导学》Grammar纸页218／PDF232；《语法练习册》纸页385–389／PDF399–403';
const rows=[['Egypt','埃及','/ˈiːdʒɪpt/','egypt'],['abroad','在国外；到国外','/əˈbrɔːd/','abroad'],['worry','担忧','/ˈwʌri/','worry'],['make up one’s mind','打定主意','/meɪk ʌp wʌnz maɪnd/','mind'],['look after','照料；照看','/lʊk ˈɑːftə/','care'],['in the end','最后；终于','/ɪn ði end/','end'],['by sea','乘船','/baɪ siː/','sea'],['by air','乘飞机','/baɪ eə/','air'],['sure','确信的','/ʃʊə/','sure'],['holiday','假期','/ˈhɒlədeɪ/','holiday'],['enjoy','享受；喜欢','/ɪnˈdʒɔɪ/','enjoy'],['house','房屋','/haʊs/','house'],['garden','花园','/ˈɡɑːdn/','garden'],['dog','狗','/dɒɡ/','dog'],['may','可能；也许（本课）','/meɪ/','may'],['might','可能；也许（本课）','/maɪt/','might'],['maybe','也许（一个词）','/ˈmeɪbi/','maybe'],['every year','每年','/ˈevri jɪə/','year']];
const WORDS=rows.map(([en,cn,ph,art])=>({en,cn,ph,image:image(art)}));
const unit={id:'unit131-132',version:1,contentRevision:'holiday-options-v1',mode:'classroom',title:'客厅里的假期计划',path:'/unit131-132/',start:'learn/words',progress:{learningKey:'canran:unit131-132:learning:v1'},objects:WORDS,learning:{WORDS,FEEDBACK:core.courseCatalog.requireCourseDefinition('lesson49').learning.FEEDBACK},stages:[
{id:'l1',title:'认识假期与照看的词语',activities:[['words','假期小图鉴','cards'],['listen','单词寻宝','cards']],required:['listen']},
{id:'l2',title:'读懂客厅里的交谈',activities:[['text','假期计划小剧场','book'],['roles','故事小侦探','people']],required:['text','roles']},
{id:'l3',title:'说清可能与不确定',activities:[['grammar','语法小工坊','speech']],required:['grammar']},
{id:'l4',title:'整理计划与线索',activities:[['apply','计划小记录员','give']],required:['apply']},
{id:'l5',title:'完成表达挑战',activities:[['exam','综合挑战','star'],['certificate','我的单元纪念卡','star']],required:['exam']}
],questions:{},storyIcon:'holiday',storyQuestion:'What’s the problem about deciding on a holiday?（决定如何度假有什么为难的地方？）',completionTitles:{listen:'假期词语认清啦！',roles:'客厅的交谈读懂啦！',grammar:'可能性的表达学会啦！',apply:'计划的线索理清啦！',exam:'表达挑战完成！'},reward:{edition:'holiday-options-v1',title:'可能性观察员',lesson:'Lesson 131–132',scene:'/assets/unit131-132/keepsake-story-v1.webp',alt:'Martin与Gary在客厅看旅行资料，商量尚未确定的假期',color:'#9b9168',zones:[['listen','单词寻宝'],['roles','故事小侦探'],['grammar','语法小工坊'],['apply','计划小记录员'],['exam','综合挑战']].map(([id,title])=>({id,title}))}};
unit.learning.SPEAKERS={martin:'Martin',gary:'Gary'};
// Original eight speaker turns are retained as sixteen reading steps; no wording is removed.
unit.learning.DIALOGUE=[
['martin','Where are you going to spend your holidays this year, Gary?','Gary，今年你打算在哪里度假？',1],
['gary','We may go abroad. I’m not sure.','我们可能到国外去。我还不确定。',2],
['gary','My wife wants to go to Egypt. I’d like to go there, too.','我妻子想去埃及。我也想去那里。',2],
['gary','We can’t make up our minds.','我们还拿不定主意。',2],
['martin','Will you travel by sea or by air?','你们会乘船还是乘飞机？',3],
['gary','We may travel by sea.','我们可能乘船去。',4],
['martin','It’s cheaper, isn’t it?','那样便宜些，不是吗？',5],
['gary','It may be cheaper, but it takes a long time.','可能便宜些，不过要花很长时间。',6],
['martin','I’m sure you’ll enjoy yourselves.','我相信你们会玩得很愉快。',7],
['gary','Don’t be so sure. We might not go anywhere.','别那么肯定。我们可能哪里也去不成。',8],
['gary','My wife always worries too much.','我妻子总是担心得太多。',8],
['gary','Who’s going to look after the dog?','谁来照看狗呢？',8],
['gary','Who’s going to look after the house?','谁来照看房子呢？',8],
['gary','Who’s going to look after the garden?','谁来照看花园呢？',8],
['gary','We have this problem every year.','我们每年都有这个问题。',8],
['gary','In the end, we stay at home and look after everything!','最后，我们待在家里照看一切！',8]
].map(([who,text,cn,sourceTurn],i)=>({id:'u131132-line'+(i+1),who,text,cn,sourceTurn,source:textSource}));
const choice=(options,answer,extra={})=>({options,answer,...extra}),blank=(before,after,options)=>({before,after,options}),fill=(blanks,answers)=>({type:'cloze',blanks,answer:JSON.stringify(answers)}),bank=(tokens,answer,slots,suffix='.')=>({type:'wordbank',tokens,slots,answer,suffix}),match=pairs=>({type:'match',pairs:pairs.map(([en,cn],i)=>({id:String(i+1),en,cn})),answer:JSON.stringify(pairs.map((_,i)=>String(i+1)))}),model=(...lines)=>({lines}),ctx=(input,context)=>({...input,context});
const q=(id,target,prompt,input,explanation,hint='')=>{const{context:material,...view}=input;return{id:'u131132-v1-'+id,target,prompt,source:textSource,...view,...(material?{display:{title:prompt,material}}:{}),explanation,hint};};
const g=(id,target,prompt,input,rule,hint='',demo)=>({...q('g-'+id,target,prompt,input,rule,hint),source:grammarSource,workshop:{rule,...(demo?{model:demo}:{})}});
unit.questions.listen=[
q('v-new','识别全部新词','配好三个新词。',match([['Egypt','埃及'],['abroad','在国外；到国外'],['worry','担忧']]),'Egypt是国家名称，abroad是地点副词，worry是担忧的动作或状态。'),
q('v-phrases','识别计划与照看表达','配好三个表达。',match([['make up one’s mind','打定主意'],['look after','照料；照看'],['in the end','最后；终于']]),'look after是照看，不是look for寻找；in the end是最后。'),
q('v-sea','按意义识别交通方式','哪个表达表示乘船？',choice(['by sea','by air','at home'],'by sea',{optionImages:{'by sea':image('sea'),'by air':image('air'),'at home':image('house')}}),'by sea表示乘船，by air表示乘飞机，不表示已经成行。'),
q('v-end','in the end的含义','In the end, we stay at home. 中in the end表示什么？',choice(['最后','每天早晨','在房屋的尽头'],'最后'),'这里谈事情的最后结果，不是房子的空间尽头。'),
q('v-worried','worry的过去词形','补好明确的过去句子。',fill([blank('Yesterday, I','about the dog.',['worried','worryed','worry'])],['worried']),'worry的过去式和过去分词是worried，辅音加y先改i再加ed。'),
q('v-locate','look after词义定位','点出表示“照看”的词组。',{type:'locate',fragments:['Who will ',{value:'look after'},' the ',{value:'garden'},'?'],options:['look after','garden'],answer:'look after'},'look after是完整词组，garden是要照看的对象。'),
q('v-enjoy','enjoy yourselves的指向','I’m sure you’ll enjoy yourselves. 是对谁说玩得愉快？',choice(['对正在听话的Gary及同行的人','只指说话人Martin自己','只指花园里的植物'],'对正在听话的Gary及同行的人',{context:'Martin is speaking to Gary about Gary and his wife: “I’m sure you’ll enjoy yourselves.”'}),'yourselves对应复数you；这是Martin的期待或确信，不证明旅行已经发生。')
];
unit.questions.roles=[
q('r-year','保留今年计划的时间范围','Martin在问哪个时候的假期？',choice(['故事中的今年','已经完成的去年假期','所有人每一年的行程'],'故事中的今年',{context:'Where are you going to spend your holidays this year, Gary?'}),'this year按故事中的时间参照，不指定真实系统年份。'),
q('r-want','愿望不等于行程确定','关于埃及，Gary说了什么？',choice(['妻子想去，他也想去，但还拿不定主意','只有Martin想去','他们已经到达埃及'],'妻子想去，他也想去，但还拿不定主意',{context:'My wife wants to go to Egypt. I’d like to go there, too. We can’t make up our minds.'}),'want／would like是意愿，后文明确还未决定；不补订票或到达。'),
q('r-sea','may保留方式的不确定','他们的交通方式确定了吗？',choice(['没有，Gary说可能乘船','确定只坐飞机','原文说已经登船'],'没有，Gary说可能乘船',{context:'Martin: Will you travel by sea or by air?\nGary: We may travel by sea.'}),'may表达可能，不能把提问里的will当成已经确定。'),
q('r-price','保留比较的限定','Gary是否无条件确认船票一定便宜？',choice(['没有，他说可能便宜，但花时间长','是，他公布了所有船票的固定价格','是，他说每条航线永远一样便宜'],'没有，他说可能便宜，但花时间长',{context:'Martin: It’s cheaper, isn’t it?\nGary: It may be cheaper, but it takes a long time.'}),'may修饰便宜的判断，but带出另一考虑；不推广成交通方式的普遍价格规律。'),
q('r-confidence','不同说话人的确定程度','哪项正确区分两人的话？',choice(['Martin很有把握，Gary提醒他别那么肯定','Gary说自己已经旅行回来','两人都确认已经买票'],'Martin很有把握，Gary提醒他别那么肯定',{context:'Martin: I’m sure you’ll enjoy yourselves.\nGary: Don’t be so sure. We might not go anywhere.'}),'保留Martin的确信与Gary的不确定，不合并成确定计划。'),
q('r-not','might not不是最终取消记录','We might not go anywhere. 能证明已经取消行程吗？',choice(['不能，只说明可能哪里也去不了','能，所有行程已经正式取消','能，他们已经搬走'],'不能，只说明可能哪里也去不了',{context:'Gary: Don’t be so sure. We might not go anywhere.'}),'可能不去不等于已经决定不去，不能补取消手续。'),
q('r-view','worries too much的评价归属','谁认为妻子担忧太多？',choice(['Gary在表达自己的评价','作者证明所有妻子都这样','妻子自己在现场作了这句评价'],'Gary在表达自己的评价',{context:'Gary: My wife always worries too much.'}),'这句话属于Gary，不当作普遍事实、诊断或妻子的自述；妻子没有本段台词。'),
q('r-care','保留三个未解决的问题','他们担心哪些东西由谁照看？',choice(['狗、房子、花园','只有一张机票','已经指定的三个看护人'],'狗、房子、花园',{context:'Who’s going to look after the dog? Who’s going to look after the house? Who’s going to look after the garden?'}),'三个问题都保留；没有给出已答应帮忙的人。'),
q('r-habit','往年概括与今年未决分开','最后一句能证明今年也已决定待在家吗？',choice(['不能，这是Gary接着每年情况作的概括，今年仍未定','能，every year就是已经办好取消','能，所有家庭都必须待在家'],'不能，这是Gary接着每年情况作的概括，今年仍未定',{context:'We may go abroad. I’m not sure.\nWe have this problem every year. In the end, we stay at home and look after everything!'}),'结合开场的不确定及every year，保留人物对常见情况的概括，不补今年最终结局。'),
q('r-opening','回应教材开场问题','决定假期时有什么为难的事？',choice(['他们还没决定安排，又担心谁照看狗、房子和花园','原文证明埃及不允许游客去','Martin已经替他们买好所有票'],'他们还没决定安排，又担心谁照看狗、房子和花园',{context:'We can’t make up our minds.\nWho’s going to look after the dog? Who’s going to look after the house? Who’s going to look after the garden?'}),'回答材料给出的实际顾虑，不补外部政策或其他人的决定。')
];
unit.questions.grammar=[
g('uncertain','可能与确定分开','哪句话保留尚未决定的可能？',choice(['We may go tomorrow.','We have definitely booked tomorrow.','We certainly went yesterday.'],'We may go tomorrow.',{context:'The trip is an option for tomorrow, but no decision or booking has been made.'}),'may说明可能，既不保证发生也不等于已经发生。','材料有没有确认计划？',model(['She may come tonight. I’m not sure.','她可能来，还没有确定。'])),
g('form','may后使用动词原形','补好状态与动作。',ctx(fill([blank('She may','at home.',['be','is','to be']),blank('They may','tomorrow.',['go','goes','to go'])],['be','go']),'The first is a possible current location. The second is a possible trip tomorrow. Both remain uncertain.'),'may后用原形be／go，不随she加s，不加to。','情态动词后面用哪种形式？',model(['He may be busy.','We may travel later.'])),
g('future','用指定may表达将来可能','按指定形式组句。',ctx(bank(['We','may','travel','by air tomorrow','will may'],'We may travel by air tomorrow',4),'Air travel tomorrow is possible but not decided. Use may, as requested in this exercise.'),'may本身可谈将来，不需要will may；might也可表达可能，本题明确指定may。','是否能把两个情态动词连在一起？',model(['She may leave next week.','指定may，不把合法might解释成普遍错误。'])),
g('not','may not的否定位置','表达可能不来。',ctx(bank(['He','may','not','come tonight','doesn’t may'],'He may not come tonight',4),'Ben has not decided whether to come tonight. Say that not coming is possible, not forbidden.'),'否定可能是may not，不写doesn’t may；本场景不是禁止。','not放在哪里？',model(['We may not stay long.','表示可能不会待很久。'])),
g('variants','may与might不规定固定概率','哪项评价准确？',choice(['两句都可表示明天可能下雨，不能仅凭词硬定百分比','might只能说过去，明天不能用','may一定是百分之百确定'],'两句都可表示明天可能下雨，不能仅凭词硬定百分比',{context:'It may rain tomorrow.\nIt might rain tomorrow.\nNo numerical forecast is given.'}),'might可以更显犹豫，但语境与重音也重要；不把合法may／might互判错或规定固定概率。','两句都在谈可能，还是都在宣布已确定？',model(['I may go. / I might go.','都可表达尚未确定的打算。'])),
g('maybe','maybe与may be的词形区别','补好两个完整句子。',ctx(fill([blank('','she is at home.',['Maybe','May be']),blank('She','at home.',['may be','maybe'])],['Maybe','may be']),'Both sentences express the same possible current location. In the first, the clause already contains is; in the second, the blank must supply may plus be.'),'Maybe是一个副词；may be是情态动词加be，不能把缺谓语的She maybe at home当完整句。','空后是否已经有is？',model(['Maybe he is busy.','He may be busy.'])),
g('ongoing','表达现在正在做的可能','按现在的可能活动组句。',ctx(bank(['He','may','be','reading','reads'],'He may be reading',4),'You hear pages turning in Ben’s room now, but cannot see him. Reading is one possible explanation. Use may and an -ing form.'),'may be reading保留现在正在做和不确定，不省be。','现在的进行形式还需要哪个词？',model(['She may be sleeping now.','可能正在睡，不代表已经核实。'])),
g('past-state','表达过去状态的可能','补好对昨天状态的猜测。',ctx(fill([blank('She may have','busy yesterday.',['been','was','be'])],['been']),'She did not answer yesterday. You do not know why; being busy is only one possible explanation.'),'may have been表达过去状态的可能，have后用been，不说原因已证实。','猜的是现在还是昨天？',model(['He may have been ill last week. I’m not sure.','过去可能的状态用have been。'])),
g('past-action','表达过去动作的可能','用may have说出一种可能。',ctx(fill([blank('He may have','our number.',['forgotten','forgot','forget'])],['forgotten']),'He has not called. You are not sure why, but forgetting the number earlier is one possibility.'),'may have后接过去分词forgotten，不把猜测写成确定记录。','forget的过去分词是什么？',model(['She may have taken the book.','take—took—taken，have后接taken。'])),
g('past-ongoing','表达过去正在做的可能','用may组织过去进行的猜测。',ctx(bank(['They','may','have been','playing','plays'],'They may have been playing',4),'A photograph from yesterday at four is unclear. Playing is a possible activity at that past moment, but you are not sure. Use may.'),'may have been playing保留过去那时正在做；不改成现在。','过去进行猜测需要哪一组结构？',model(['He may have been reading at ten last night.','I’m not sure.'])),
g('time','区分现在与过去参照','按不同的线索时刻补句。',ctx(fill([blank('Now she may','working.',['be','have been']),blank('Yesterday at ten she may','working.',['have been','be'])],['be','have been']),'The first possibility concerns her activity now. The second concerns her activity at ten yesterday. Neither is certain.'),'may be doing与may have been doing分别对应当前与过去。','可能发生在什么时间？',model(['He may be busy now.','He may have been busy yesterday.'])),
g('past-not','保留过去的否定可能','说出“可能没听见”的一种解释。',ctx(bank(['She','may not','have','heard the phone','hear the phone'],'She may not have heard the phone',4),'She did not answer last night. You cannot confirm why; not hearing the phone is one possible explanation.'),'may not have heard表示过去可能没听见，不等于已经确定没听见。','have后需要heard还是hear？',model(['He may not have seen the note.','过去否定可能不是禁止阅读。'])),
g('certainty','按把握程度选择语气','哪句适合“不确定，可能在家”？',choice(['She may be at home.','She must be at home; I am certain.','She is definitely at home.'],'She may be at home.',{context:'You have not checked her location and have no strong evidence. Home is only one possibility.'}),'此处不确定，不能把might／may的可能升级成很确信的must或确定陈述。','材料提供了足够确信的证据吗？',model(['He may be here.（一种可能）','He must be here.（很确信的推断）'])),
g('abroad','abroad前不额外加to','按本课表达组句。',ctx(bank(['They','may','go','abroad','to abroad'],'They may go abroad',4),'Going to another country is one option. Use go abroad to express that possibility.'),'abroad是副词，这里直接go abroad，不加to；去国家用go to Egypt。','abroad和Egypt的搭配一样吗？',model(['We may go abroad.','We may go to France.'])),
g('mind','make up one’s mind随主体变化','按主体补好表达。',ctx(fill([blank('We can’t make up','minds.',['our','her']),blank('She can’t make up','mind.',['her','our'])],['our','her']),'Both statements mean the people have not decided: first the group speaking as we, then one woman described as she.'),'We对应our minds，She对应her mind；不额外推出谁已经替他们决定。','谁在作决定？',model(['He has made up his mind.','They haven’t made up their minds.'])),
g('reply','132B保留过去与不确定','按指定前提回应过去身份问题。',ctx(bank(['I’m not sure.','She may','have been','Russian','be'],'I’m not sure. She may have been Russian',4),'Question: Do you think she was Finnish? Practice option: Russian is possible for that past period, but unconfirmed. Use may have been.'),'was指过去；回答仍保留I’m not sure，不改成确定是Russian或不可能Finnish。','回答要保留哪两个信息？',model(['Do you think he was a baker?','I’m not sure. He may have been a butcher.'])),
g('negative-question','有明确事实才给肯否回应','按事实回答Doesn’t it take a long time?。',ctx(fill([blank('Trip A:',' , it does.',['Yes','No']),blank('Trip B:',' , it doesn’t.',['No','Yes'])],['Yes','No']),'In this exercise, Trip A takes a long time. Trip B does not take a long time. Answer the same negative question for each trip.'),'按实际长不长回答Yes／No；若材料只说may，不强迫升级成确定的Yes。','是否已给出确定事实？',model(['Isn’t it cheap? Yes, it is.（已知便宜）','Isn’t it cheap? No, it isn’t.（已知不便宜）'])),
g('permission','may not的可能与许可分语境','两句may not意思相同吗？',choice(['不同，A是可能不来，B是没有许可','相同，任何may not都表示禁止','相同，任何may not都表示过去'],'不同，A是可能不来，B是没有许可',{context:'A: He has not decided. He may not come.\nB: A teacher states a rule: You may not enter this room.'}),'may not可依语境表示否定可能或不允许；本课假期对话采用可能性，不泛化为整个词唯一用法。','是在预测可能，还是说明许可？',model(['She may not be at home.（可能不在）','You may not open this box.（这里的规则不允许）']))
];
unit.questions.apply=[
q('a-prices','比较资料不自动决定行程','这份资料能说明哪件事？',choice(['这两条虚构方案中，乘船较便宜但用时较长','所有地方永远都是船更便宜','Gary已据此确定乘船'],'这两条虚构方案中，乘船较便宜但用时较长',{context:'Pretend trip options: SEA £120, 20 hours; AIR £180, 3 hours. These are two options for one trip; nobody has booked. Compare only this record.',image:image('travel-record'),imageAlt:'虚构行程资料：SEA费用£120用时20小时；AIR费用£180用时3小时，尚未订票'}),'只比较给定方案，不推广为普遍规律，也不代替未作出的选择。'),
q('a-plan','回复保留计划未定','按尚未决定的情况回应交通方式。',choice(['We may travel by sea. We’re not sure.','We have already booked the ship.','We definitely arrived yesterday.'],'We may travel by sea. We’re not sure.',{context:'A: Will you travel by sea or by air?\nB has not decided. Sea travel is one option, and no ticket has been booked.'}),'可能乘船与已订船票不同，保留双方问答的实际信息。'),
q('a-care','询问帮忙不等于已经答应','哪一项照看安排已经得到同意？',choice(['照看房子','照看狗','照看花园'],'照看房子',{context:'Pretend care record: DOG — Sam has been asked, but has not replied. HOUSE — Lee has agreed to help. GARDEN — no helper has been asked. Choose the arrangement that has been agreed.',image:image('care-record'),imageAlt:'照看记录：DOG asked, no reply；HOUSE agreed；GARDEN not asked'}),'只有agreed表示已同意；asked不是确认，不补人物答复。'),
q('a-now','依据当前线索表达一种可能','用may说他现在可能在看书。',ctx(bank(['He','may','be','reading now','reads now'],'He may be reading now',4),'You hear pages turning now, but cannot see the person. Reading is possible, not confirmed. Use may with the current activity.'),'保留当前、进行和不确定三项信息。'),
q('a-past','已发生但结果未知的可能','考试已结束，怎样表达可能通过？',choice(['I may have passed the exam. I’m not sure.','I may take the exam tomorrow.','I have definitely passed it.'],'I may have passed the exam. I’m not sure.',{context:'You took the exam yesterday. The results have not been announced. Passing is possible, but you do not know the result.'}),'动作已在过去发生，结果未知仍可用may have passed；不改成明天才考试。'),
q('a-not','一种解释不升级成事实','补好可能没看见的解释。',ctx(fill([blank('She may not have','the note.',['seen','saw']),blank('I’m not',' .',['sure','certainly'])],['seen','sure']),'She did not reply to a note sent yesterday. Not seeing it is one possible explanation; you have not checked what happened.'),'have后seen，仍不确定；不把未回复直接等同已证实没看见。'),
q('a-a5','132A比较问句保留原文may','根据Gary的话，哪种回答更忠实？',choice(['It may be cheaper, but it takes a long time.','Yes, every sea journey is definitely cheaper.','No, all sea journeys cost more.'],'It may be cheaper, but it takes a long time.',{context:'Question: Isn’t it cheaper to travel by sea?\nGary’s words: “It may be cheaper, but it takes a long time.”\nAnswer from his statement, not from a new price table.'}),'原文只说可能便宜，不能强迫回答无条件Yes；原句仍完整保留。'),
q('a-ending','常见结果不当作今年决定','这段话能证明今年已经决定留在家吗？',choice(['不能，今年仍未定，后面是Gary对每年情况的概括','能，所有未来年份都已经决定','能，Martin已安排好看护人'],'不能，今年仍未定，后面是Gary对每年情况的概括',{context:'We may go abroad. I’m not sure.\nWe have this problem every year. In the end, we stay at home and look after everything!'}),'habit与当前未决计划分开，不补今年是否出行的结局。')
];
unit.questions.exam=[
q('e-words','独立识别本课新词','配好三个新词。',match([['Egypt','埃及'],['abroad','在国外；到国外'],['worry','担忧']]),'保留新词的不同词义。'),
q('e-plan','独立保留愿望与决定区别','哪项忠实于这段话？',choice(['两人都想去，但还没决定','已经到达埃及','只有Martin想去'],'两人都想去，但还没决定',{context:'My wife wants to go to Egypt. I’d like to go there, too. We can’t make up our minds.'}),'意愿不等于已决定或已成行。'),
q('e-form','独立使用may后原形','补好两种可能表达。',ctx(fill([blank('He may','busy.',['be','is']),blank('We may','later.',['leave','leaves'])],['be','leave']),'The first is a possible state now; the second is a possible action later. Neither has been confirmed.'),'may后用动词原形。'),
q('e-future','独立表达将来可能','按指定may组句。',ctx(bank(['She','may','visit','tomorrow','will may'],'She may visit tomorrow',4),'Tomorrow’s visit is possible but undecided. Use may in this exercise.'),'may可表达将来，不连用will may。'),
q('e-not','独立表达否定可能','用may表达可能不出发。',ctx(bank(['We','may','not','leave today','don’t may'],'We may not leave today',4),'Leaving today is undecided, and staying is also possible. This is about possibility, not permission.'),'否定可能用may not，保留未决定。'),
q('e-variants','独立判断may与might的合法范围','哪项正确？',choice(['两句都能表示明天可能出发，不能凭词指定百分比','might只能谈昨天','may表示已经出发'],'两句都能表示明天可能出发，不能凭词指定百分比',{context:'They may leave tomorrow.\nThey might leave tomorrow.\nNo numerical probability is given.'}),'may和might都可用于未来可能，不设固定概率判错规则。'),
q('e-maybe','独立区分maybe与may be','补好两个可能句。',ctx(fill([blank('','Ben is in his room.',['Maybe','May be']),blank('Ben','in his room.',['may be','maybe'])],['Maybe','may be']),'Both express an unconfirmed current location. Keep both sentences complete.'),'前句已有is，用副词Maybe；后句需要may be。'),
q('e-ongoing','独立表达现在进行的可能','用may表达可能正在等。',ctx(bank(['They','may','be','waiting','waits'],'They may be waiting',4),'You cannot see the group now. Waiting is one possible current activity. Use may and -ing.'),'may be waiting保留当前正在做。'),
q('e-past-state','独立表达过去状态可能','补好昨天状态的可能。',ctx(fill([blank('He may have','ill yesterday.',['been','was','be'])],['been']),'His absence yesterday might have several explanations. Illness is only one possibility; it has not been confirmed.'),'have后been，不把一种解释当确定原因。'),
q('e-past-action','独立表达过去动作可能','完成过去动作的可能表达。',ctx(fill([blank('She may have','the book.',['taken','took','take'])],['taken']),'The book is not here now. Taking it earlier is one possible explanation, but her action has not been checked.'),'have后taken；现在没找到不证明就是她拿的。'),
q('e-past-ongoing','独立表达过去进行可能','按过去那时的活动组句。',ctx(bank(['He','may','have been','reading','reads'],'He may have been reading',4),'You are discussing what Ben was doing at nine last night. Reading is possible but unconfirmed. Use may.'),'过去那时可能正在读，用may have been reading。'),
q('e-time','独立区分现在与过去','按两条时间参照补句。',ctx(fill([blank('Now they may','playing.',['be','have been']),blank('At four yesterday they may','playing.',['have been','be'])],['be','have been']),'One possibility concerns now; the other concerns four yesterday. The activities are not verified.'),'保留时间和可能性，不从-ing本身决定时态。'),
q('e-past-not','独立表达过去的否定可能','按指定含义组句。',ctx(bank(['He','may not','have','heard the question','hear the question'],'He may not have heard the question',4),'He did not answer earlier. Not hearing the question is one possibility, not a confirmed cause.'),'may not have heard不等于已经证实没听见。'),
q('e-certainty','独立避免把可能升级为确信','哪句符合只有一种未核实可能的材料？',choice(['She may be at the station.','She must be there; I’m certain.','She is definitely there.'],'She may be at the station.',{context:'You have not checked where she is. The station is just one possible location, with no strong evidence.'}),'may保留不确定，不升级成must或definitely。'),
q('e-abroad','独立使用go abroad','按指定短语组句。',ctx(bank(['We','may','go abroad','go to abroad'],'We may go abroad',3),'A trip to another country is possible. Use go abroad.'),'go abroad中不加to。'),
q('e-mind','独立保持主体与mind形式','按主体补好表达。',ctx(fill([blank('They haven’t made up','minds.',['their','his']),blank('He hasn’t made up','mind.',['his','their'])],['their','his']),'The group and the man have each not decided. Keep they and he as separate subjects.'),'They对应their minds，He对应his mind。'),
q('e-reply','独立按132B保留过去不确定','选择对过去职业的适当回应。',choice(['I’m not sure. They may have been bakers.','I’m certain. They must be bakers now.','They can’t ever have had another job.'],'I’m not sure. They may have been bakers.',{context:'Do you think they were butchers? Practice option: bakers is a possible past job, but it is not confirmed.'}),'保留过去、复数和不确定，不从替换词作排他性结论。'),
q('e-yes-no','独立按事实回应否定问句','按给定事实回答Isn’t it cheap?。',ctx(fill([blank('A:',' , it is.',['Yes','No']),blank('B:',' , it isn’t.',['No','Yes'])],['Yes','No']),'For this exercise, option A is known to be cheap; option B is known not to be cheap. Answer each negative question from those facts.'),'事实明确才按Yes／No回应，不凭否定形式反转。'),
q('e-permission','独立区分否定可能与许可','哪项解释符合两个语境？',choice(['A是可能不在；B是规则不允许','两个都表示已经发生的过去','两个都表示毫无例外的禁止'],'A是可能不在；B是规则不允许',{context:'A: I’m not sure. She may not be home.\nB: The rule says: You may not enter this room.'}),'may not要结合用途，不把一处含义推广到所有情境。'),
q('e-care','独立区分已询问与已同意','Asked能证明对方已经答应照看狗吗？',choice(['不能，还没有回复','能，询问就等于同意','能，狗已经被接走'],'不能，还没有回复',{context:'Sam has been asked to look after the dog. Sam has not replied.'}),'asked与agreed是不同状态，不能替他人补答复。'),
q('e-a5','独立保留原文的may比较','哪项回应保留Gary的不确定？',choice(['It may be cheaper, but it takes a long time.','Every sea trip is certainly cheaper.','It is confirmed that they have booked.'],'It may be cheaper, but it takes a long time.',{context:'Gary says, “It may be cheaper, but it takes a long time.” The question asks whether sea travel is cheaper according to him.'}),'保留may，不能以问句形式强迫确定肯定。'),
q('e-ending','独立保留每年概括与本次状态','今年行程是否已经确定取消？',choice(['没有，课文仍保留可能与未决定','已经取消并完成退款','所有人的假期都必须取消'],'没有，课文仍保留可能与未决定',{context:'We may go abroad. I’m not sure. We can’t make up our minds.\nWe have this problem every year. In the end, we stay at home and look after everything!'}),'人物对每年情况的概括不替代今年的明确决定。')
];
unit.learning.REFERENCE=[
'may和might都可表达现在或将来的可能，未必发生；might可更显犹豫，具体把握也受情境与重音影响。不规定may是某个百分比、might是另一个百分比；两者都自然的题不能互相判错，指定练may时写明条件。',
'may／might后接动词原形：may be、may go、might go，不加s或to，不连用will may。might不是见到就当过去；We might not go anywhere谈的是尚未确定的假期。',
'本课否定可能是may not／might not；不写don’t may。may not在规则语境还可能表示不允许，如You may not enter，不能把假期里的“可能不去”泛化为所有may not的唯一含义。',
'Maybe是一个副词，意思类似perhaps：Maybe he is busy。may be是两个词：He may be busy。be可以连接状态，也可参与进行形式，不能写成He maybe busy这种缺少谓语的句子。',
'当前正在做的可能用may be + -ing；过去状态可能用may have been，过去动作可能用may have + 过去分词；过去那时正在做用may have been + -ing。先看线索指向的时刻，不只看一个时间词或-ing。',
'may not have heard表示过去可能没听见，并不证明没听见是唯一原因。may have passed既不等于确定通过，也不是考试还没发生；若考试已经结束而结果未知，仍可用这一形式。',
'must表达较有把握的推断，may／might保留一种可能；这些表达都不是核验按钮。没有强线索时，不把一种可能自动升级为must或definitely。',
'go abroad不加to；去国家用go to Egypt。make up one’s mind按主体变化：my mind、her mind、our minds、their minds；look after是照看，不是寻找。',
'132B按题中is／are与was／were分别回答may be或may have been；进行形式保留be／have been和-ing。先写I’m not sure，再表达括号给定的可能，不据此宣布另一个身份绝不可能。',
'否定问句按事实回答；132A第5题的原文依据是It may be cheaper，保留可能性，不强限为无条件Yes。第6题的it takes a long time在Gary话中是直接陈述，但不推广为所有航线的事实。',
'Gary说妻子总担心太多，是他的评价，不是妻子在现场的自述、作者的普遍判断或诊断。她想去埃及，他也想去；这不等于已决定、已订票、已到达。',
'每年遇到的问题与今年尚未确定的计划分开；In the end, we stay at home接着every year，是Gary对常见结果的概括。不补今年取消、退款、出发或替他们安排照看人。',
'worry—worried—worried；make—made—made。词卡音标是原形，课堂核对实际发音；无配音页面的选择题不等于听力或口语达标。'
];
unit.learning.MODEL_TITLE='课本小参考 · 132课1–6';
unit.learning.VERB_FORMS=[['原形','worry','/ˈwʌri/'],['过去式','worried','/ˈwʌrid/'],['过去分词','worried','/ˈwʌrid/'],['原形','make','/meɪk/'],['过去式','made','/meɪd/'],['过去分词','made','/meɪd/']];
unit.learning.STRUCTURE_MODELS=[['用途','形式','例子'],['现在或将来可能','may / might + 动词原形','He may go tomorrow.'],['现在正在做的可能','may be + 动词-ing','He may be reading.'],['过去状态可能','may have been','He may have been busy.'],['过去动作可能','may have + 过去分词','She may have taken it.'],['过去正在做的可能','may have been + 动词-ing','He may have been reading.'],['否定可能','may not / might not','We might not go.']];
unit.learning.MODELS=[['1 · Where’s Harry? He may be in his room. I’m not sure.','Harry在哪里？他可能在房间里。我不确定。','house'],['2 · Where will he go? He may go to the cinema. I’m not sure.','他会去哪里？他可能去电影院。我不确定。','cinema'],['3 · Why is he late? He may be busy. I’m not sure.','他为什么迟到？他可能很忙。我不确定。','busy'],['4 · What is he doing? He may be reading. I’m not sure.','他正在做什么？他可能正在读书。我不确定。','reading'],['5 · Why was he late? He may have been busy. I’m not sure.','他当时为什么迟到？他当时可能很忙。我不确定。','yesterday'],['6 · What was he doing? He may have been reading. I’m not sure.','他当时正在做什么？他可能当时在读书。我不确定。','reading']].map(([en,cn,art])=>({en,cn,image:image(art)}));
unit.learning.WRITING=[
{title:'A · 根据131课回答',answerLines:[1,1,1,1,1,1,2],instruction:'保留原编号回答7题。1–6各写一句，7写出未定计划及照看顾虑，留两行。回答只依据课文：第4题保留未定语气；第5题作有保留的回应，不把可能说成确定；第7题不擅自安排看护人或写成今年已取消。',examples:[],items:['Is Martin talking to Gary?','Where may Gary and his wife go this year?','Who wants to go to Egypt?','How will they travel?','Isn’t it cheaper to travel by sea?','Doesn’t it take a long time?','Why might Gary and his wife not go anywhere?']},
{title:'B · 保留时间与不确定作答',answerLines:2,instruction:'每题两句、各一行：I’m not sure.及使用may的可能表达。按题中现在／过去选择may be或may have been，进行动作保留-ing；括号是可采用的可能，不据此排除所有其他情况。',examples:['Do you think she is Danish? (Swedish) → I’m not sure. She may be Swedish.','Do you think she was Danish? (Swedish) → I’m not sure. She may have been Swedish.'],items:['Do you think they are Canadian? (Australian)','Do you think she is Finnish? (Russian)','Do you think they are Japanese? (Chinese)','Do you think they were butchers? (bakers)','Do you think she was a dentist? (doctor)','Do you think he is a sales rep? (the boss)','Do you think she is seventeen? (twenty-one)','Do you think they were five? (seven)','Do you think he was seventy-six? (over eighty)','Do you think she was fifty-five? (under fifty)','Do you think it is the 17th today? (16th)','Do you think it was Tuesday yesterday? (Wednesday)','Do you think it was the 19th yesterday? (20th)','Do you think it is cheap? (expensive)','Do you think it was easy? (difficult)','Do you think she was old? (young)','Do you think he was ill? (tired)','Do you think they are listening to the radio? (watching television)','Do you think she was retiring? (looking for a new job)','Do you think they were sitting? (standing)']}
];
core.unit131132=unit;if(typeof document!=='undefined'&&document.documentElement.dataset.unit===unit.id)core.learningContext=unit;
})(globalThis);

// 保留不确定性、允许、以往及当下的不同可能性，并以人物计划检查证据。
(function (core) {
  core.courseCatalog.limitRequiredQuestions(core.unit131132, {
    grammar: [
      'u131132-v1-g-uncertain',
      'u131132-v1-g-form',
      'u131132-v1-g-future',
      'u131132-v1-g-not',
      'u131132-v1-g-maybe',
      'u131132-v1-g-ongoing',
      'u131132-v1-g-past-state',
      'u131132-v1-g-past-ongoing',
      'u131132-v1-g-certainty',
      'u131132-v1-g-permission'
    ],
    exam: [
      'u131132-v1-e-plan',
      'u131132-v1-e-not',
      'u131132-v1-e-maybe',
      'u131132-v1-e-past-state',
      'u131132-v1-e-past-action',
      'u131132-v1-e-past-ongoing',
      'u131132-v1-e-past-not',
      'u131132-v1-e-certainty',
      'u131132-v1-e-reply',
      'u131132-v1-e-ending'
    ]
  });
})(globalThis.CanranCore);

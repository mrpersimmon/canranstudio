(function(root){
'use strict';
const core=root.CanranCore,image=name=>'/assets/unit135-136/'+name+'.svg';
const textSource='《新概念英语智慧版1》纸页274–277／PDF307–310',grammarSource='《同步导学》Grammar纸页223–224／PDF237–238；《语法练习册》纸页396–400／PDF410–414';
const rows=[['future','未来的','/ˈfjuːtʃə/','future'],['get married','结婚','/ɡet ˈmærid/','married'],['hotel','饭店；旅馆','/həʊˈtel/','hotel'],['latest','最新的','/ˈleɪtɪst/','latest'],['introduce','介绍','/ˌɪntrəˈdjuːs/','introduce'],['really','真的；确实','/ˈrɪəli/','really'],['retire','退休','/rɪˈtaɪə/','retire'],['make up one’s mind','打定主意','/meɪk ʌp wʌnz maɪnd/','mind'],['report','报道（本课名词）','/rɪˈpɔːt/','report'],['let','允许；让','/let/','let'],['husband','丈夫','/ˈhʌzbənd/','husband'],['sixth','第六','/sɪksθ/','sixth']];
const WORDS=rows.map(([en,cn,ph,art])=>({en,cn,ph,image:image(art)}));
const unit={id:'unit135-136',version:1,contentRevision:'latest-report-v1',mode:'classroom',title:'饭店里的最新消息',path:'/unit135-136/',start:'learn/words',progress:{learningKey:'canran:unit135-136:learning:v1'},objects:WORDS,learning:{WORDS,FEEDBACK:core.courseCatalog.requireCourseDefinition('lesson49').learning.FEEDBACK},stages:[
{id:'l1',title:'认识最新报道的词语',activities:[['words','报道小图鉴','cards'],['listen','单词寻宝','cards']],required:['listen']},
{id:'l2',title:'读懂饭店里的新消息',activities:[['text','最新报道小剧场','book'],['roles','故事小侦探','people']],required:['text','roles']},
{id:'l3',title:'保留原话里的语气',activities:[['grammar','语法小工坊','speech']],required:['grammar']},
{id:'l4',title:'核对人物与计划',activities:[['apply','消息核对站','give']],required:['apply']},
{id:'l5',title:'完成准确转述挑战',activities:[['exam','综合挑战','star'],['certificate','我的单元纪念卡','star']],required:['exam']}
],questions:{},storyIcon:'report',storyQuestion:'Is Karen Marsh going to retire, do you think?（你认为Karen Marsh会退休吗？）',completionTitles:{listen:'报道词语认清啦！',roles:'最新消息读懂啦！',grammar:'原话的语气保留啦！',apply:'人物与计划核对好啦！',exam:'准确转述挑战完成！'},reward:{edition:'latest-report-v1',title:'消息核对员',lesson:'Lesson 135–136',scene:'/assets/unit135-136/keepsake-story-v1.webp',alt:'Karen在饭店向记者介绍Carlos，记者用笔记本记录',color:'#6b5b7d',zones:[['listen','单词寻宝'],['roles','故事小侦探'],['grammar','语法小工坊'],['apply','消息核对站'],['exam','综合挑战']].map(([id,title])=>({id,title}))}};
unit.learning.SPEAKERS={reporter:'Reporter',marsh:'Miss Marsh',kate:'Kate',liz:'Liz'};
// Seven original turns are retained in eighteen reading steps. Carlos has no invented dialogue.
unit.learning.DIALOGUE=[
['reporter','Are you really going to retire, Miss Marsh?','Marsh小姐，您真的准备退休吗？',1],
['marsh','I may. I can’t make up my mind.','有可能。我还拿不定主意。',2],
['marsh','I will have to ask my future husband.','我将不得不问问我未来的丈夫。',2],
['marsh','He won’t let me make another film.','他不会让我再拍一部电影。',2],
['reporter','Your future husband, Miss Marsh?','您未来的丈夫，Marsh小姐？',3],
['marsh','Yes. Let me introduce him to you.','是的。让我把他介绍给你们。',4],
['marsh','His name is Carlos.','他叫Carlos。',4],
['marsh','We’re going to get married next week.','我们准备下周结婚。',4],
['kate','Look, Liz! Here’s another report about Karen Marsh.','看，Liz！这里又有一篇关于Karen Marsh的报道。',5],
['kate','Listen: ‘Karen Marsh: The latest.','听：“Karen Marsh：最新消息。',5],
['kate','At her London Hotel today Miss Marsh told reporters she might retire.','今天在她住的伦敦饭店，Marsh小姐告诉记者她可能会退休。',5],
['kate','She said she couldn’t make up her mind.','她说她还拿不定主意。',5],
['kate','She said she would have to ask her future husband.','她说她将不得不问问她未来的丈夫。',5],
['kate','She said her future husband would not let her make another film.','她说她未来的丈夫不会让她再拍电影。',5],
['kate','Then she introduced us to Carlos and told us they would get married next week.’','接着她把我们介绍给Carlos，并告诉我们他们下周将结婚。”',5],
['liz','That’s sensational news, isn’t it, Kate?','这真是轰动的消息，不是吗，Kate？',6],
['kate','It certainly is.','确实是。',7],
['kate','He’ll be her sixth husband!','他将是她的第六任丈夫！',7]
].map(([who,text,cn,sourceTurn],i)=>({id:'u135136-line'+(i+1),who,text,cn,sourceTurn,source:textSource}));
const choice=(options,answer,extra={})=>({options,answer,...extra}),blank=(before,after,options)=>({before,after,options}),fill=(blanks,answers)=>({type:'cloze',blanks,answer:JSON.stringify(answers)}),bank=(tokens,answer,slots,suffix='.')=>({type:'wordbank',tokens,slots,answer,suffix}),match=pairs=>({type:'match',pairs:pairs.map(([en,cn],i)=>({id:String(i+1),en,cn})),answer:JSON.stringify(pairs.map((_,i)=>String(i+1)))}),model=(...lines)=>({lines}),ctx=(input,context)=>({...input,context});
const q=(id,target,prompt,input,explanation,hint='')=>{const{context:material,...view}=input;return{id:'u135136-v1-'+id,target,prompt,source:textSource,...view,...(material?{display:{title:prompt,material}}:{}),explanation,hint};};
const g=(id,target,prompt,input,rule,hint='',demo)=>({...q('g-'+id,target,prompt,input,rule,hint),source:grammarSource,workshop:{rule,...(demo?{model:demo}:{})}});
unit.questions.listen=[
q('v-new','识别未来与报道新词','配好三个新词。',match([['future','未来的'],['latest','最新的'],['introduce','介绍']]),'future与latest是本课形容词，introduce是介绍的动作。'),
q('v-place','识别婚事与场所词语','配好三个词语。',match([['get married','结婚'],['hotel','饭店；旅馆'],['really','真的；确实']]),'hotel是供住宿的饭店、旅馆，不只指餐厅。'),
q('v-latest','latest与the latest的词义边界','文章标题中的The latest指什么？',choice(['最新消息','一位名叫Latest的人','比较晚到的人'],'最新消息',{context:'Kate reads the headline: “Karen Marsh: The latest.”'}),'latest本身是最新的；这里the latest在标题中指最新消息，不把latest所有用法都译成名词消息。'),
q('v-introduce','introduce词义定位','点出表示“介绍”的词。',{type:'locate',fragments:['Let me ',{value:'introduce'},' him to you. His ',{value:'name'},' is Carlos.'],options:['introduce','name'],answer:'introduce'},'introduce是介绍，name是名字。'),
q('v-future','future保留尚未成为的关系','future husband在这里表示什么？',choice(['未来的丈夫','已经在本段完成婚礼的丈夫','一位与她无关的记者'],'未来的丈夫',{context:'Miss Marsh: “I will have to ask my future husband. We’re going to get married next week.”'}),'future保留未来关系，计划结婚不等于婚礼已发生。'),
q('v-sixth','序数与人数区别','sixth表示什么？',choice(['第六','六个人同时在场','每个人各有六件物品'],'第六',{context:'Kate: “He’ll be her sixth husband!”'}),'sixth是顺序词；这句话不能推出六个人同时在场。')
];
unit.questions.roles=[
q('r-uncertain','退休仍未决定','根据她的回答，退休是否已经确定？',choice(['尚未确定，她说有可能且拿不定主意','已经正式退休','她保证一定不退休'],'尚未确定，她说有可能且拿不定主意',{context:'Reporter: Are you really going to retire?\nMiss Marsh: I may. I can’t make up my mind.'}),'回答教材开场问题时保留may，不强迫确定Yes或No。'),
q('r-ask','将要询问不等于已经获答复','她说还需要做什么？',choice(['问问未来的丈夫','宣布已经收到所有答复','把记者的姓名改掉'],'问问未来的丈夫',{context:'Miss Marsh: I will have to ask my future husband.'}),'will have to ask指接下来需要问，不证明已经问过或得到同意。'),
q('r-claim','保留人物说法的归属','“他不会让我再拍电影”是谁的话？',choice(['Marsh小姐对记者说的','Carlos在本段亲口说的','作者规定所有婚姻都必须如此'],'Marsh小姐对记者说的',{context:'Miss Marsh: He won’t let me make another film.'}),'Carlos没有本段台词；只转述她的说法，不编动机或当作普遍规范。'),
q('r-intro','介绍中的him与you','她说要把谁介绍给记者？',choice(['Carlos','Kate','Liz'],'Carlos',{context:'Miss Marsh: Yes. Let me introduce him to you. His name is Carlos.'}),'him承接Carlos，you在这次采访中指记者，不反转为把记者介绍给她自己。'),
q('r-plan','结婚计划与已发生区别','原文给出的结婚安排是什么？',choice(['他们准备下周结婚','婚礼已经举行','他们已经决定永远不见面'],'他们准备下周结婚',{context:'We’re going to get married next week.'}),'这是计划，没有写婚礼后来是否举行。'),
q('r-hotel','本次报道的地点','这篇最新报道把采访放在哪里？',choice(['London Hotel','上一课的London Airport','Kate的厨房'],'London Hotel',{context:'At her London Hotel today Miss Marsh told reporters she might retire.'}),'当前报道写伦敦饭店；不能照搬上一课机场地点。'),
q('r-us','报道中的us保持现场视角','报纸里的us指哪一组人？',choice(['现场接受介绍的记者们','Kate和Liz这两位读者','所有正在学习本课的人'],'现场接受介绍的记者们',{context:'Kate reads the report: “Miss Marsh told reporters she might retire. ... Then she introduced us to Carlos and told us they would get married next week.”'}),'us属于报道现场的记者视角，朗读者不会自动加入原来的us；本篇没有给记者署名。'),
q('r-opinion','sensational评价的说话人','谁把这条消息形容为sensational？',choice(['Liz，随后Kate表示赞同','Carlos亲口评价自己','所有记者共同发表同一句评价'],'Liz，随后Kate表示赞同',{context:'Liz: That’s sensational news, isn’t it, Kate?\nKate: It certainly is.'}),'评价有说话人，不能推广为所有人的共同判断。'),
q('r-sixth','最后一句的来源与未来含义','哪项最准确保留结尾？',choice(['Kate说他将是第六任丈夫；原文没有讲此前婚姻的细节','原文已经证实婚礼结束','原文逐一解释了此前五段婚姻的结局'],'Kate说他将是第六任丈夫；原文没有讲此前婚姻的细节',{context:'Kate: It certainly is. He’ll be her sixth husband!'}),'保留Kate的说法和will的未来含义，不补过去经历或评价人物品格。')
];
unit.questions.grammar=[
g('will','按要求转述will','按指定回移形式转述计划。',choice(['She said she would leave.','She said she had left.','She said she will would leave.'],'She said she would leave.',{context:'Anna said, “I will leave.” Use would to report her words. No later result is known.'}),'will按本题要求转为would，仍是从过去看将来，不是已经离开。','原话是在说计划还是完成结果？',model(['“I will help.” → He said he would help.','转述不会自动证明事情后来发生。'])),
g('can','can回移并保留能力','补好能力的转述。',ctx(fill([blank('He said he','read English.',['could','can could'])],['could']),'Ben said, “I can read English.” Use could with a bare verb to report his stated ability.'),'can→could，后面仍是动词原形，不加to。','情态动词后面是什么形式？',model(['“We can swim.” → They said they could swim.','保留“能够”的意思。'])),
g('may','may回移保留可能','保留未确定的可能，按要求组句。',ctx(bank(['He said','he','might','return','must'],'He said he might return',4),'Ben said, “I may return.” Use might in this report. Returning is possible, not certain.'),'may→might没有把可能升级为确定，也不单凭might证明事情在过去发生。','原话确定了吗？',model(['“She may come.” → He said she might come.','可能仍是可能。'])),
g('negative','won’t与can’t分别保留','补好两种不同的否定。',ctx(fill([blank('She said she','go.',['wouldn’t','couldn’t']),blank('He said he','swim.',['couldn’t','wouldn’t'])],['wouldn’t','couldn’t']),'Anna: “I won’t go.” She is declining the trip. Ben: “I can’t swim.” He lacks the ability. Use the corresponding backshifted forms.'),'won’t→wouldn’t保留不愿／不会去；这里can’t→couldn’t保留没有游泳能力，不能互换。','是在说不去，还是不会游泳？',model(['“I won’t answer.” → She said she wouldn’t answer.','“I can’t answer.” → He said he couldn’t answer.'])),
g('have-to','will have to的必要性','按原意转述“将不得不问”。',ctx(bank(['She said','she','would have to','ask','had already asked'],'She said she would have to ask',4),'Anna said, “I will have to ask.” Use would and keep the need to ask. The question has not yet been asked.'),'will have to→would have to，不省have to，也不写成已经问过。','必要性与已完成是一回事吗？',model(['“I will have to wait.” → He said he would have to wait.','仍保留“将需要”的意思。'])),
g('going','be going to的合法转述','这两种转述怎样理解？',choice(['都可在这个计划语境使用；不能把was going to一律判错','was going to在所有转述中都错','两句都证明婚礼已经结束'],'都可在这个计划语境使用；不能把was going to一律判错',{context:'Original plan: “I am going to get married.”\nReports: She said she was going to get married. / She said she would get married.\nBoth refer to the same planned future event, with no later outcome supplied.'}),'本课出现would转述计划；上一课was going to也合法。保留原结构或按本题指定would，不设伪错项。','两句有没有说婚礼已发生？',model(['“I’m going to leave.” → He said he was going to leave.','本课的计划也可根据语境用would表达。'])),
g('let-form','let后接动词原形','补好许可表达。',ctx(fill([blank('The teacher lets us','pencils.',['use','to use','using'])],['use']),'This classroom rule allows pupils to use pencils. Complete let + person + verb.'),'let后接对象和不带to的动词原形。','let后是否要加to？',model(['Let him sit here.','对象him后接sit。'])),
g('let-object','let的对象用宾格','先选对象，再选动词。',ctx(fill([blank('Let','introduce Carlos.',['me','I']),blank('Let her','the door.',['open','to open'])],['me','open']),'The first speaker offers to do the introduction personally. The second sentence asks permission for her to open the door.'),'let me／her中的对象用宾格，后接原形introduce／open。','谁将执行后面的动作？',model(['Let us try.','us是对象，try是原形。'])),
g('let-tense','区分lets与过去let','按明确时间补好词形。',ctx(fill([blank('Every day, Mrs Green','us read here.',['lets','let']),blank('Yesterday, she','us read here too.',['let','letted'])],['lets','let']),'Both describe permission. The first is Mrs Green’s usual rule; the second happened yesterday.'),'一般现在第三人称单数lets；let的过去式仍是let，不是letted。','是日常规则还是昨天的记录？',model(['He lets me help.','He let me help yesterday.'])),
g('let-meaning','许可与主动提出分开','两个let句子的用途是什么？',choice(['A是在主动提出帮忙，B是在说明许可','两句都命令别人退休','两句都证明任务已经完成'],'A是在主动提出帮忙，B是在说明许可',{context:'A: Ben offers, “Let me help you.”\nB: The teacher’s rule says, “I let pupils use pencils.”'}),'Let me可用来主动提出做某事；let someone do还可说明允许，不仅凭let一词推断已经完成。','先看说话情境，再看形式。',model(['Let me introduce my friend.（主动提出介绍）','She lets him play here.（说明允许）'])),
g('introduce','保留介绍的方向','按照给定关系组句。',ctx(bank(['Mia','introduces','Ben','to Sue','Sue to Ben'],'Mia introduces Ben to Sue',4),'Mia does the introduction. Ben is the person she presents. Sue is listening and meeting Ben.'),'introduce Ben to Sue中，Ben是被介绍的人，Sue是听介绍的人；不可随意调换对象。','谁在介绍，介绍谁给谁？',model(['Anna introduces Tom to Lee.','Anna介绍Tom给Lee认识。'])),
g('meaning','不同内容的确定程度分开','哪项保留两句话的区别？',choice(['退休仍是可能，结婚是她说的计划；都不是已经发生的证明','她已经退休且婚礼已经结束','只要出现would，所有事情都成了过去事实'],'退休仍是可能，结婚是她说的计划；都不是已经发生的证明',{context:'Report: She might retire. She said they would get married next week. There is no later account of what happened.'}),'同一报道中不同事情可有不同语气；might与would不自动提供实际结果。','说的是哪个行动？有没有后来结果？',model(['He might leave, but he said he would call.','离开是可能，打电话是他说的安排。'])),
g('time','时间词按参照决定','136例句保留tomorrow一定错吗？',choice(['不一定，同一天转述且仍指同一明天时可以保留','一定错，said后任何时间词都必须换','只要保留tomorrow，就证明已经出发'],'不一定，同一天转述且仍指同一明天时可以保留',{context:'At 09:00 on 10 May, Ben says, “I’ll leave tomorrow.” At 15:00 on the same 10 May, Sue reports: “He said he would leave tomorrow.” Both refer to 11 May.'}),'时间词要继续指同一天；课本原例保留tomorrow有适用语境，不机械改词。','说话日与转述日相同吗？',model(['同一天：today仍可以指今天。','隔天转述：先核对事件日期，再选时间表达。'])),
g('tag','否定附加问句按事实回应','分别回答两人的情况。',ctx(fill([blank('Anna:',' , she can’t.',['No','Yes']),blank('Sue:',' , she can.',['Yes','No'])],['No','Yes']),'Question for each: “She can’t decide, can she?” Anna cannot decide. Sue can decide. Answer from each stated fact.'),'按事实用No, she can’t／Yes, she can，不照搬中文“是／不是”。','每个人实际上能不能决定？',model(['He can’t swim, can he?','事实不会：No, he can’t.；事实会：Yes, he can.'])),
g('perfect','may have转述保留较早可能','保留过去可能的动作。',ctx(fill([blank('She said Tom','have finished his work.',['might','must']),blank('She said Tom might have','it.',['finished','finish'])],['might','finished']),'Anna said, “Tom may have finished his work.” Use might to report her uncertainty about the earlier action, and keep have + past participle.'),'may have finished→might have finished；不删have，不把猜测变成must或完成事实。','可能性与较早动作都保留了吗？',model(['“He may have left.” → She said he might have left.','不等于她已确认他离开。'])),
g('inverse','情态动词的反向还原不唯一','没有原录音，能确定原话一定用了can吗？',choice(['不能，原话can或could都可能得到这个could转述','能，任何could必定只来自can','能，could只能表示确定已经发生'],'不能，原话can或could都可能得到这个could转述',{context:'The only record is: Ben said he could help. No exact original wording is available. A report can backshift can, or keep an original could.'}),'回移不一定可逆；缺原话条件时，不把一种课堂还原写法当唯一历史事实。','有没有提供原来的词？',model(['原话may可转为might；原有might也可保持。','要还原逐字原话，需要更多证据。'])),
g('married','get married与be married','按动作和状态补好搭配。',ctx(fill([blank('They are going to','married.',['get','gets']),blank('They','married now.',['are','get'])],['get','are']),'First: a planned wedding has not happened yet. Second: a different couple are already husband and wife. Keep event and current state distinct.'),'get married表达结婚的事件，be married表达已婚状态；不把一对人的未来安排变成另一对人的现状。','这一句谈事件还是状态？',model(['They got married last year.','They are married.']))
];
unit.questions.apply=[
q('a-week','日期与计划周的参照','原话next week指哪个星期？',choice(['26 October–1 November','19–25 October','2–8 November'],'26 October–1 November',{context:'Fictional plan. Weeks run Monday to Sunday.\nOn Monday 19 October 2026: “We will meet next week.”\nThe same note is read on Thursday 29 October 2026.\nWhich week did the original speaker mean?',image:image('week-record'),imageAlt:'2026年按周一至周日排列的三周：19–25 October；26 October–1 November；2–8 November'}),'原话的下周是10月26日至11月1日，不随读笔记日期漂移，也不是只指七天后的某一天。'),
q('a-permission','得到许可与实际动作分开','现有记录能说明什么？',choice(['Ben获得开窗许可，但还没有开始开窗','只要得到许可，窗户一定已经打开','Ben已经被要求去退休'],'Ben获得开窗许可，但还没有开始开窗',{context:'The teacher has allowed Ben to open the window. Ben has not started. The window is still closed.'}),'许可不是已完成记录，不能因let／allowed补写动作已经发生。'),
q('a-direction','从关系资料确认介绍对象','Who is introduced to Sue?',choice(['Ben','Mia','Sue'],'Ben',{context:'Mia is introducing someone. Ben is the person being introduced. Sue is the listener.',image:image('introduction-record'),imageAlt:'介绍关系：Mia负责介绍，Ben是被介绍的人，Sue是听介绍的人'}),'由Mia把Ben介绍给Sue，不把主语或听话人当成被介绍对象。'),
q('a-contrast','两种能力同时转述','保留能做和不能做两部分。',ctx(fill([blank('He said he','make a dress,',['couldn’t','wouldn’t']),blank('but he','make a cake.',['could','wouldn’t'])],['couldn’t','could']),'Ben said, “I can’t make a dress, but I can make a cake.” Report both stated abilities with backshift.'),'can’t与can分别回移，but两边内容都要保留。'),
q('a-reply','根据许可原话选择回应','选出能接上的完整回应。',choice(['She told me she would let me use it.','She told me she would let I to use it.','She told me she had already used it herself.'],'She told me she would let me use it.',{context:'Anna told me, “I will let you use my book.” Later a friend asks, “What did Anna tell you?” Report her promise using would; I am the original listener.'}),'原听话人是我，let me use不加to；承诺不等于她自己已经使用。'),
q('a-earlier','转述过去可能并保留归属','按原话补好转述。',ctx(fill([blank('She said Tom','have taken',['might','must']),blank('','book.',['her','his'])],['might','her']),'Anna (she/her) said, “Tom may have taken my book.” Another person reports her uncertainty using might. The book belongs to Anna.'),'保留may的可能与Anna的书，不能因Tom可能拿过就改成Tom所有。'),
q('a-two-plans','整合不同事项的语气','哪份记录同时保留两个意思？',choice(['She might retire. They plan to get married next week.','She has retired. Their wedding is over.','They certainly cancelled every plan.'],'She might retire. They plan to get married next week.',{context:'Miss Marsh says, “I may. I can’t make up my mind.” She also says, “We’re going to get married next week.” Keep each statement attached to its own action.'}),'退休的不确定与结婚计划分别记录，不能让其中一个语气覆盖所有事情。'),
q('a-quote','转述记录不能冒充逐字引语','编辑还需要什么，才能确定原话的情态动词？',choice(['原录音或可靠的逐字记录','只看转述里的could就够了','只看人物的衣服颜色'],'原录音或可靠的逐字记录',{context:'The only note says: Sue said she could help. The editor wants to print Sue’s exact original words in quotation marks.'}),'转述可能保留或回移情态动词，缺少原话不能保证逐字引用准确。')
];
unit.questions.exam=[
q('e-words','独立识别本课新词','配好三个新词。',match([['future','未来的'],['latest','最新的'],['introduce','介绍']]),'词义与词性分清。'),
q('e-will','独立转述将来安排','回移后组句，保留原来的安排。',ctx(bank(['He said','he','would','write','might'],'He said he would write',4),'Ben said, “I will write.” Report the future arrangement using backshift. There is no later result.'),'would write不是had written。'),
q('e-can','独立转述能力','回移后补句，保留原来的能力。',ctx(fill([blank('She said she','understand English.',['could','would','might'])],['could']),'Anna said, “I can understand English.” Report the ability she described then, using backshift.'),'could后用原形understand。'),
q('e-may','独立保留可能','回移后组句，保留不确定。',ctx(bank(['They said','they','might','return','would'],'They said they might return',4),'Two people said, “We may return.” Use backshift; the return is possible, not confirmed.'),'may→might不升级为一定。'),
q('e-negative','独立保留不同否定','分别转述不愿与不能。',ctx(fill([blank('Ben said he','go.',['wouldn’t','couldn’t']),blank('Sue said she','read it.',['couldn’t','wouldn’t'])],['wouldn’t','couldn’t']),'Ben: “I won’t go.” He is declining. Sue: “I can’t read it.” She lacks the ability. Use backshift.'),'根据原话含义保留否定类型。'),
q('e-have-to','独立保留将来的必要性','转述尚需做的事情。',ctx(bank(['He said','he','would have to','wait','would'],'He said he would have to wait',4),'Ben said, “I will have to wait.” Use backshift and keep the need to wait; no completed wait is described.'),'不能丢掉have to或改成已经等过。'),
q('e-going','独立判断计划转述的变体','哪项判断合适？',choice(['两句都可转述这个计划，不能据此说已经完成','只有would合法，was going to永远错','两句都证明已经离开'],'两句都可转述这个计划，不能据此说已经完成',{context:'Original: “I am going to leave.”\nReports: He said he was going to leave. / He said he would leave.\nThe context is the same future plan; no outcome is supplied.'}),'计划语境保留合法变体和未知结果。'),
q('e-let','独立使用let对象与原形','补好对象和动作。',ctx(fill([blank('Let','help.',['her','she']),blank('Let him','here.',['sit','to sit'])],['her','sit']),'The first sentence offers permission for Sue (she/her) to help. The second allows Ben (he/him) to sit here.'),'宾格her／him，动词原形help／sit。'),
q('e-let-tense','独立区分lets与let','按日常和昨天填词。',ctx(fill([blank('Every day, he','me read here.',['lets','let']),blank('Yesterday, he','me read here.',['let','letted'])],['lets','let']),'The first describes his usual permission; the second is an explicitly past event.'),'第三人称现在用lets，过去用let。'),
q('e-let-meaning','独立区分提出与许可','怎样理解两句话？',choice(['A主动提出介绍，B说明允许；都不能只凭句式证明任务已完成','两句都命令对方结婚','let在任何句子中都只表示已经完成'],'A主动提出介绍，B说明允许；都不能只凭句式证明任务已完成',{context:'A: Anna offers, “Let me introduce Ben.”\nB: A classroom rule says, “We let pupils use pencils.”'}),'先看当前说话目的，不从let一词推出固定结果。'),
q('e-direction','独立保留介绍方向','按关系组句。',ctx(bank(['Anna','introduces','Lee','to Tom','Tom to Lee'],'Anna introduces Lee to Tom',4),'Anna does the introduction. Lee is the person she presents. Tom is the listener.'),'保留谁介绍、介绍谁、给谁认识。'),
q('e-time','独立核对保留tomorrow的条件','这次保留tomorrow是否指向同一天？',choice(['是，两次都指6 June','不是，said后必须换掉所有词','是，所以证明已经抵达'],'是，两次都指6 June',{context:'At 08:00 on 5 June: “I’ll arrive tomorrow.” At 18:00 on the same 5 June: She said she would arrive tomorrow.'}),'原话与转述同一天，tomorrow仍可指同一目标日期。'),
q('e-tag','独立按事实回应否定附加问句','分别回答两人的真实能力。',ctx(fill([blank('Ben:',' , he can’t.',['No','Yes']),blank('Tom:',' , he can.',['Yes','No'])],['No','Yes']),'For each person ask: “He can’t swim, can he?” Ben cannot swim. Tom can swim.'),'事实不会用No，事实会用Yes，不由附加问句表面决定。'),
q('e-perfect','独立转述过去可能','回移后保留过去的可能。',ctx(fill([blank('She said he','have',['might','must']),blank('','the book.',['taken','take'])],['might','taken']),'Anna said, “He may have taken the book.” Use backshift to report an uncertain earlier action.'),'might have taken保留过去可能，不是已核实动作。'),
q('e-inverse','独立识别情态动词还原歧义','可以只凭might确定原话一定是may吗？',choice(['不可以，原话可能是may，也可能已有might','可以，might绝不可能是原话','可以，原话必定已经确定结果'],'不可以，原话可能是may，也可能已有might',{context:'The only report is: He said he might return. No original recording or exact wording is available.'}),'转述不是逐字原话，不能从一个词唯一逆推。'),
q('e-married','独立区分事件与状态','按明确事实补句。',ctx(fill([blank('They plan to','married next month.',['get','are']),blank('The other couple','married now.',['are','get'])],['get','are']),'The first couple’s wedding is still planned. The other couple are already husband and wife.'),'get married是结婚事件，are married是已婚状态。'),
q('e-permission','独立区分许可与实施','可以把这条许可写成已完成吗？',choice(['不能，有许可但还没开始','可以，允许就是完成','可以，原文说窗户已经打开'],'不能，有许可但还没开始',{context:'The teacher has allowed Sue to open the window. Sue has not started; the window remains closed.'}),'许可与实际状态分别核对。'),
q('e-plan','独立保留退休与婚事的不同语气','哪项记录准确？',choice(['退休尚未定，结婚是她说的下周计划','退休和婚礼都已完成','Carlos已经在文中亲口取消全部安排'],'退休尚未定，结婚是她说的下周计划',{context:'Miss Marsh: I may. I can’t make up my mind. ... We’re going to get married next week.'}),'不能从其中一件事的安排推定另一件事已经确定或完成。'),
q('e-voice','独立保留被转述说法的来源','是谁作了这项关于Carlos的陈述？',choice(['Marsh小姐说的，Carlos没有本段台词','Carlos在本段亲口说的','作者规定每个人都必须这样'],'Marsh小姐说的，Carlos没有本段台词',{context:'Miss Marsh: He won’t let me make another film.'}),'转述人物说法，不补另一人的动机或普遍规则。'),
q('e-ending','独立保留Kate的说法与未写细节','怎样保留这句结尾？',choice(['注明Kate说他将是第六任丈夫，不补此前经历或已举行婚礼','宣布婚礼已经结束，并编出此前原因','把sixth解释为现场六个人'],'注明Kate说他将是第六任丈夫，不补此前经历或已举行婚礼',{context:'Kate: He’ll be her sixth husband!'}),'人物说法、未来关系与未写经历需要分开。')
];
unit.learning.REFERENCE=[
'本课重点是转述情态动词：按指定语境will→would、can→could、may（可能）→might；won’t→wouldn’t、can’t→couldn’t。原话的能力、意愿、可能和否定不能混换，不按一个词机械推定事件已发生。',
'will have to ask→would have to ask保留将来的必要性，不等于had asked。may have finished→might have finished仍是对较早动作的可能判断，不删have或过去分词，也不把可能当核实结果。',
'导学原例：She said, “You can start, Jim.” → She told Jim that he could start. 这里you指Jim。She said, “Tom may have finished his work.” → She said Tom might have finished his work. 两例分别保留原对象、许可或能力语境及不确定。',
'导学还给出He said, “I am going to join you.” → He told us he would join us，需明确you指us。这里是计划的转述，不意味着be going to只能改would；课本133已经有was going to retire。按本题指定结构练习，合法变体不互判为普遍错误。',
'let + 人或事物 + 动词原形，不加to：let me introduce、let her make。对象是动作执行者，代词用me／him／her／us／them。一般现在第三人称lets，过去式和过去分词都为let。',
'Let me introduce...可用于主动提出介绍；let someone do也可说明允许。是否已经完成要看事件记录，不由let单词决定。本课He won’t let me...属于Marsh的话，Carlos没有这句台词，也不把它当作家庭关系的普遍规定。',
'introduce A to B要保留对象方向。原话Let me introduce him to you是把Carlos介绍给记者；报道Then she introduced us to Carlos是记者视角的另一种介绍描述。原文两句分别保留，不能把互换A／B说成语法结构总是同义。',
'转述人称要看原说话人、原听话人和现在的叙述者；本人转述可保留I。135这篇报道没有给作者姓名，不从133的署名自动补Alan Jones；报道中的us也不因Kate朗读而变成Kate和Liz。',
'136原例保留tomorrow和this，是原时间、对象参照仍适用时的表达。同一天转述可仍说tomorrow，同一题可仍说this Maths problem。改变日期或对象时要重新核对，不因said机械换词，也不一律保留而改变实际指向。',
'next week通常指下一周，不等于固定七天后的单日。本课原文没有给具体日期；需要唯一周范围的另设题提供日期，并声明按周一至周日计算，不套用设备当前日期。',
'could可能来自can的回移，也可能是原有could；might也可能来自may或原有might。反向书写练习要按明确原词条件或接受合理多解，不凭转述创造唯一逐字引语。',
'136C原例是I can do this Maths problem，图示第4幅却是I can’t do this Maths problem，需分别保留肯定和否定。第7幅的文字说可能六点回来，不把图中钟面当成已确定的返程时刻。',
'136A2按不能决定的事实回答No, she can’t。A5按her London Hotel的教材语境回答住宿地点，不把her解释成酒店产权。D5的you在课堂按作答者作原听话人说明，再使用me，不能无前提替换。',
'get married表达结婚事件，be married表达已婚状态。future husband保留尚未来到的关系；婚事是她说的计划，退休仍未决定。Kate的sixth与Liz的sensational分别有说话人，不补过去五段经历或人物品格结论。',
'latest是“最新的”，the latest在本篇标题指最新消息；不是所有latest都单独译为消息。hotel是饭店、旅馆，不把它只解释为餐厅。无配音课堂版的阅读选择不等于听辨或口语达标。'
];
unit.learning.MODEL_TITLE='课本小参考 · 136课1–9';
unit.learning.VERB_FORMS=[['原形','introduce','/ˌɪntrəˈdjuːs/'],['过去式','introduced','/ˌɪntrəˈdjuːst/'],['过去分词','introduced','/ˌɪntrəˈdjuːst/'],['原形','let','/let/'],['过去式','let','/let/'],['过去分词','let','/let/']];
unit.learning.STRUCTURE_MODELS=[['原话','本题回移形式','保留的信息'],['will / won’t','would / wouldn’t','未来安排与否定'],['can / can’t','could / couldn’t','当前语境中的能力或许可'],['may（可能）','might','不确定的可能'],['will have to','would have to','接下来需要做'],['may have finished','might have finished','较早动作仍未核实'],['let someone do','let + 对象 + 原形','谁执行动作及许可／提出']];
unit.learning.MODELS=[['1 · I’ll leave tomorrow.','我明天将离开。','future'],['2 · What did he say? What did he tell you?','他说了什么？他告诉了你什么？','report'],['3 · He said (that) he would leave tomorrow. He told me (that) he would leave tomorrow.','他说／告诉我，他明天将离开。按同一天转述理解tomorrow。','future'],['4 · I can’t do this Maths problem.','我不会做这道数学题。','problem'],['5 · What did he say? What did he tell you?','他说了什么？他告诉了你什么？','report'],['6 · He said (that) he couldn’t do this Maths problem. He told me (that) he couldn’t do this Maths problem.','他说／告诉我，他不会做这道数学题。this仍指同一道题。','problem'],['7 · I may return at six o’clock.','我可能六点回来。','return'],['8 · What did she say? What did she tell you?','她说了什么？她告诉了你什么？','report'],['9 · She said (that) she might return at six o’clock. She told me (that) she might return at six o’clock.','她说／告诉我，她可能六点回来。','return']].map(([en,cn,art])=>({en,cn,image:image(art)}));
unit.learning.WRITING=[
{title:'A · 根据135课回答',answerLines:1,instruction:'每题一句，按本课原文回答。保留未定语气与将来计划；否定问句按事实作答，地点以本课为准。',examples:[],items:['Is Karen Marsh really going to retire, or is she still not sure?','She can’t make up her mind, can she?','What is the name of her future husband?','When will they get married?','Where is Karen Marsh staying?','Does Karen Marsh introduce Carlos to the reporters?','How does Liz describe the news?']},
{title:'B · 用would转述安排',answerLines:1,instruction:'每题一句，按原例用would。涉及tomorrow时，按同一天转述理解；保留原人称与含义。',examples:['I will leave tomorrow. — What did he say? → He said he would leave tomorrow.'],items:['Penny will open the window. — What did he say?','I will change some money. — What did she say?','It will rain tomorrow. — What did he say?','They will arrive later. — What did he say?','He will repair it. — What did she say?','I will write to him. — What did he say?']},
{title:'C · 用could转述能力',answerLines:1,instruction:'每题一句，按原例把can转为could，保留肯定能力。问句you指作答者；this仍指同一道题。',examples:['I can do this Maths problem. — What did he tell you? → He told me he could do this Maths problem.'],items:['I can understand English. — What did he tell you?','I can recognize him. — What did she tell you?','They can afford it. — What did they tell you?','I can remember him. — What did she tell you?','I can change it. — What did he tell you?','I can finish it. — What did he tell you?']},
{title:'D · 用might转述可能',answerLines:1,instruction:'每题一句，用might保留可能。第1题按同一天转述；第5题原话you明确指作答者本人。',examples:['I may go to the cinema. — What did he say? → He said he might go to the cinema.'],items:['They may arrive tomorrow. — What did they say?','I may retire. — What did he tell you?','I may telephone him. — What did she say?','I may sell it. — What did he tell you?','She may recognize you. — What did he say?','I may finish it. — What did she tell you?']}
];
core.unit135136=unit;if(typeof document!=='undefined'&&document.documentElement.dataset.unit===unit.id)core.learningContext=unit;
})(globalThis);

// 检验情态动词转述、let 的结构与用途，保留逆向还原和人物意图判断。
(function (core) {
  core.courseCatalog.limitRequiredQuestions(core.unit135136, {
    grammar: [
      'u135136-v1-g-will',
      'u135136-v1-g-may',
      'u135136-v1-g-negative',
      'u135136-v1-g-have-to',
      'u135136-v1-g-let-form',
      'u135136-v1-g-let-object',
      'u135136-v1-g-let-meaning',
      'u135136-v1-g-time',
      'u135136-v1-g-perfect',
      'u135136-v1-g-inverse'
    ],
    exam: [
      'u135136-v1-e-will',
      'u135136-v1-e-can',
      'u135136-v1-e-negative',
      'u135136-v1-e-going',
      'u135136-v1-e-let-tense',
      'u135136-v1-e-direction',
      'u135136-v1-e-time',
      'u135136-v1-e-inverse',
      'u135136-v1-e-permission',
      'u135136-v1-e-ending'
    ]
  });
})(globalThis.CanranCore);

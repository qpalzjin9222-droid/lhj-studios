/* ───────── LHJ STUDIOS 사이트 자료 ─────────
   글, 작품, 주소는 모두 이 파일에서만 바꿔요. ko = 한국어, en = 영어 */

const SITE={
  email:'qpalzjin9222@gmail.com',

  /* 조회수 소인: 숫자가 늘면 num, date 만 바꾸면 돼요 */
  views:{ko:{num:1500,unit:'만',date:'2026.12.28'},en:{num:15,unit:'M+',date:'Dec 28, 2026'}},

  /* 첫 번째가 가장 크게 보여요 */
  sns:[
    {name:'Instagram',url:'https://www.instagram.com/lhj_studios/'},
    {name:'YouTube',url:'https://www.youtube.com/@lhj_studios'},
    {name:'X',url:'https://x.com/lhj_studios'},
    {name:'Threads',url:'https://www.threads.com/@lhj_studios'}],

  /* 작품 편지. youtube 에는 유튜브 주소 끝의 영상 이름만 적어요 (https://youtu.be/ 뒤의 글자).
     비우면('') 표지를 눌렀을 때 Instagram 원본이 열려요. */
  works:[
    {id:'meters',youtube:'q6MLdeqhsLE',seal:'windows',color:'#6b1020',cover:'assets/meters.webp',
      url:'https://www.instagram.com/reel/Dhc-aiUh8vd/',song:'Charlie Puth - Beat Yourself Up',songUrl:'https://www.instagram.com/reels/audio/1395179008884185/',
      ko:{env:'5미터 너머, 너에게',title:'가장 긴 5미터 — 1화',text:'좀비로 가득한 세상. 건너편 창가의 너까지, 고작 5미터가 이렇게 멀다.'},
      en:{env:'To You, Five Meters Away',title:'The Longest 5 Meters — EP. 01',text:'In a world overrun by zombies, the five meters to your window feel like miles.'}},
    {id:'dad',youtube:'IKWW7eBMFkw',seal:'bicycle',color:'#1d2c52',cover:'assets/dad.webp',
      url:'https://www.instagram.com/reel/DhUa0Q_xxTi/',song:'She & Him - I Thought I Saw Your Face Today',songUrl:'https://www.instagram.com/reels/audio/180498306146775/',
      ko:{env:'자전거를 잡아 주던 아빠에게',title:'아빠, 언제 손 놨어?',text:'혼자 달릴 수 있게 된 날, 뒤에서 자전거를 잡아 주던 아빠를 돌아봤다.',views:'1,451만 회'},
      en:{env:'To Dad, Who Held My Bike',title:'Dad, when did you let go?',text:'The day I learned to ride on my own, I looked back for Dad.',views:'14.51M'}},
    {id:'mom',youtube:'aBuXXTkF7-M',seal:'bus',color:'#7a5520',cover:'assets/mom.webp',
      url:'https://www.instagram.com/reel/DhX3LncRm1C/',song:'She & Him - I Thought I Saw Your Face Today',songUrl:'https://www.instagram.com/reels/audio/180498306146775/',
      ko:{env:'비 내리던 밤, 엄마에게',title:'엄마, 왜 멈췄어?',text:'비가 버스 창을 두드리던 밤, 작은 손이 엄마의 옷자락을 꼭 쥐었다.',views:'53.1만 회'},
      en:{env:'To Mom, on a Rainy Night',title:'Mom, why did you stop?',text:'Rain tapped the bus window as a tiny hand held tight to Mom’s sweater.',views:'531K'}}],

  /* 의뢰받는 분야 */
  jobs:[
    {ko:['광고·제품 영상','브랜드와 제품의 이야기를 담은 AI 광고 영상 제작'],en:['Ads and product films','AI commercials that tell the story of your brand and product']},
    {ko:['릴스·숏폼','인스타그램 릴스, 유튜브 쇼츠 등 세로형 콘텐츠 제작'],en:['Reels and short-form','Vertical content for Instagram Reels, YouTube Shorts and more']},
    {ko:['AI 이미지·캐릭터','브랜드 비주얼, 캐릭터 디자인, 콘셉트 이미지 제작'],en:['AI images and characters','Brand visuals, character design and concept art']},
    {ko:['스토리 기획','감성적인 이야기, 세계관, 영상 콘텐츠 기획'],en:['Story development','Heartfelt stories, worlds and concepts for video']},
    {ko:['공동 작업','브랜드, 아티스트, 크리에이터와의 다양한 협업'],en:['Collaborations','Projects with brands, artists and creators']}]
};

const TEXT={
  ko:{
    title:'LHJ STUDIOS',hint:'봉인을 눌러 주세요',seal:'밀랍 봉인을 눌러 편지 열기',skip:'건너뛰기',skipAgain:'바로 편지 읽기',on:'소리 켬',off:'소리 끔',
    navWorks:'작품',navAsk:'문의하기',
    line:'상상을 보내면, 세계로 답장합니다.',
    letter:['안녕하세요. LHJ입니다.\n말로 다 전하지 못한 마음을 짧은 AI 애니메이션으로 만듭니다.',
      '누군가에게는 잊고 있던 기억을,\n누군가에게는 아직 만나지 못한 상상을.\n잠시 머물렀다가도 오랫동안 마음에 남는 장면을 만들고 싶습니다.',
      '세 통의 편지를 부칩니다.\n한 통쯤은 당신의 기억에 닿기를.'],
    seeWorks:'편지 열어 보기',askAd:'광고·협업 문의',askGeneral:'일반 문의',
    vTop:'뷰 돌파',vSum:'인스타그램 릴스 2편 합산',vDate:d=>d+' 기준',vGo:'작품 보러 가기',proof:(n,d)=>`인스타그램 릴스 2편 합산 ${n} 뷰 (${d} 기준)`,
    worksTitle:'당신에게 온 편지 세 통',worksNote:'마음이 가는 봉투의 봉인을 눌러 보세요.',
    openEnv:n=>n+' 봉투 열기',again1:'다시 읽기',readMark:'읽은 편지',count:(n,m)=>`열어 본 편지 ${n}/${m}`,
    order:'이런 영상 의뢰하기',origin:'Instagram에서 원본 보기',next:'다음 편지 열기',
    role:'맡은 일',roleText:'AI 영상 제작·편집',song:'음악 출처',views:'조회수',viewsNote:d=>`Instagram, ${d} 기준`,
    tube:'유튜브에서 영상 보기',goTube:'표지를 누르면 유튜브에서 영상이 소리와 함께 열려요.',goPlay:'표지를 누르면 Instagram에서 영상이 열려요.',
    close:'닫기',
    giftTitle:'답장이 한 통 더 왔어요.',giftOpen:'마지막 편지 열기',
    lastTitle:'이번에는 당신의 이야기를 들려주세요.',
    giftText:['세 통 모두 읽어 주셔서 고마워요.','당신의 브랜드와 제품에도\n누군가의 마음에 오래 남을 이야기가 있을 거예요.\n한 줄만 보내 주세요. 영상으로 답장할게요.'],
    more:'다음 편지도 받아보실래요?',
    askTitle:'어떤 장면을 함께 만들어 볼까요?',
    askText:'브랜드명과 만들고 싶은 장면, 희망 일정을 알려주세요. 아직 구체적인 기획이 없어도 괜찮습니다. 한 줄의 상상에서부터 함께 시작할 수 있어요.',
    copy:'이메일 주소 복사',copied:'복사했어요.',copyFail:'복사하지 못했어요. 위 주소를 길게 눌러 복사해 주세요.',
    mailNote:'문의 버튼을 누르면 보내는 방법을 고를 수 있어요.',
    writeTitle:'어떻게 보내시겠어요?',writeText:'제목과 적을 내용은 미리 채워 두었어요.',byGmail:'Gmail로 쓰기',byApp:'메일 앱으로 쓰기',byCopy:'주소와 양식 복사',
    pageTitle:'문의',seeFirst:'작품 먼저 보기',
    formCopied:'복사했어요. 쓰시는 메일에 붙여 넣어 보내 주세요.',appNote:'메일 앱이 열리지 않으면 ‘주소와 양식 복사’를 눌러 주세요.',
    snsTitle:'다음 이야기는 이곳에서 먼저 도착해요.',rights:'© 2026 LHJ STUDIOS. 무단 복제와 재업로드를 금지합니다.',seal2:'편지 다시 봉하기',newTab:'새 창',
    subjAd:'[LHJ STUDIOS] 광고·협업 문의',subjGeneral:'[LHJ STUDIOS] 일반 문의',
    body:ref=>['브랜드명 / 회사명 : ','담당자명 : ','연락처 : ','문의 분야 : ','제작하고 싶은 내용 : ','참고 영상 : '+ref,'희망 일정 : ','예산 범위 : ','기타 요청사항 : ']},
  en:{
    title:'LHJ STUDIOS',hint:'Press the seal',seal:'Press the wax seal to open the letter',skip:'Skip intro',skipAgain:'Go straight to the letter',on:'Sound on',off:'Sound off',
    navWorks:'Work',navAsk:'Contact',
    line:'',
    letter:['Hello, I’m LHJ.\nI make short AI animations for the feelings that never quite fit into words.',
      'For some, a memory they had forgotten.\nFor others, a dream they have yet to meet.\nI want to make scenes that pass in a moment and stay for years.',
      'I’m posting three letters.\nI hope at least one finds its way to a memory of yours.'],
    seeWorks:'Open the letters',askAd:'Ads & collaborations',askGeneral:'General inquiry',
    vTop:'VIEWS',vSum:'Across two Instagram Reels',vDate:d=>'As of '+d,vGo:'See the work',proof:(n,d)=>`${n} views across two Instagram Reels (as of ${d})`,
    worksTitle:'Three letters, addressed to you',worksNote:'Press the seal on whichever one calls to you.',
    openEnv:n=>'Open the envelope: '+n,again1:'Read it again',readMark:'Opened',count:(n,m)=>`Letters opened ${n}/${m}`,
    order:'Commission a film like this',origin:'Watch the original on Instagram',next:'Open the next letter',
    role:'Role',roleText:'AI video production and editing',song:'Song',views:'Views',viewsNote:d=>`Instagram, as of ${d}`,
    tube:'Watch on YouTube',goTube:'Press the cover to watch it with sound on YouTube.',goPlay:'Press the cover to watch it on Instagram.',
    close:'Close',
    giftTitle:'One more letter has arrived.',giftOpen:'Open the last letter',
    lastTitle:'Now, tell me your story.',
    giftText:['Thank you for reading all three.','Your brand has a story, too,\none that could stay with someone for years.\nSend me a single line. I’ll answer with a film.'],
    more:'Would you like the next letter, too?',
    askTitle:'What scene shall we make together?',
    askText:'Tell me your brand, the scene you have in mind and when you need it. It’s fine if there’s no detailed plan yet. We can start from a single line of imagination.',
    copy:'Copy email address',copied:'Copied.',copyFail:'It didn’t copy. Press and hold the address above to copy it.',
    mailNote:'Press an inquiry button to choose how you’d like to write.',
    writeTitle:'How would you like to write?',writeText:'The subject and a short form are already filled in.',byGmail:'Write in Gmail',byApp:'Use my mail app',byCopy:'Copy address and form',
    pageTitle:'Contact',seeFirst:'See the work first',
    formCopied:'Copied. Paste it into the mail service you use.',appNote:'If your mail app doesn’t open, press “Copy address and form”.',
    snsTitle:'The next story arrives here first.',rights:'© 2026 LHJ STUDIOS. All rights reserved. Please do not copy or re-upload.',seal2:'Seal the letter again',newTab:'new tab',
    subjAd:'[LHJ STUDIOS] Ad / Collaboration inquiry',subjGeneral:'[LHJ STUDIOS] General inquiry',
    body:ref=>['Brand / Company: ','Contact person: ','Phone or email: ','Type of work: ','What you’d like to make: ','Reference film: '+ref,'Preferred schedule: ','Budget range: ','Anything else: ']}
};

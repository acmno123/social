const HIS_NOTES = [
  {
    subject: 'HIS', id: 'H3-1', code: '3-1', title: '3-1 宋元時期國際的對抗與征戰', star: true,
    summary: '唐亡後進入五代十國；北宋重文輕武，先後與遼（澶淵之盟）、西夏、金對峙，靖康之禍後南宋偏安。',
    blocks: [
      {
        subtitle: '⭐ 北宋建國與「重文輕武」政策', star: true,
        html: `
          <ul class="list-disc pl-5 space-y-1.5 text-sm">
            <li><strong>建國背景</strong>：唐亡後進入五代十國，軍人掌權政局動盪。960年<span class="cloze">趙匡胤</span>（宋太祖）建北宋，定都<span class="cloze">開封</span>。</li>
            <li><strong>政策與影響</strong>：為防武人專權，採取「<span class="cloze">重文輕武</span>」（削弱武將權力、由文人指揮軍隊），雖消除內亂，卻造成軍事積弱、無力應付外族的局面。</li>
          </ul>
        `
      },
      {
        subtitle: '⭐ 宋、遼、西夏、金 國際關係與關鍵事件', star: true,
        html: `
          <div class="overflow-x-auto">
            <table class="w-full text-sm border-collapse border border-slate-200">
              <thead class="bg-amber-50 text-amber-950">
                <tr>
                  <th class="border border-slate-200 p-2 text-left">政權／族群</th>
                  <th class="border border-slate-200 p-2 text-left">關鍵事件與互動</th>
                  <th class="border border-slate-200 p-2 text-left">歷史影響（必考）</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="border border-slate-200 p-2 font-bold">遼（契丹）</td>
                  <td class="border border-slate-200 p-2">取得<span class="cloze">燕雲十六州</span>；1004年宋遼簽訂「<span class="cloze">澶淵之盟</span>」</td>
                  <td class="border border-slate-200 p-2">宋每年給遼歲幣（銀、絹），雙方以兄弟相稱，維持<span class="cloze">一百多年和平</span></td>
                </tr>
                <tr>
                  <td class="border border-slate-200 p-2 font-bold">西夏（黨項）</td>
                  <td class="border border-slate-200 p-2">盤據西北，與宋戰爭後議和</td>
                  <td class="border border-slate-200 p-2">宋每年給予歲賜，西夏向宋稱臣</td>
                </tr>
                <tr>
                  <td class="border border-slate-200 p-2 font-bold">金（女真）</td>
                  <td class="border border-slate-200 p-2">北宋聯金滅遼後，1127年金軍攻破開封，俘虜徽宗、欽宗，史稱「<span class="cloze">靖康之禍</span>」</td>
                  <td class="border border-slate-200 p-2">北宋滅亡；宋室南遷定都<span class="cloze">臨安</span>（杭州），史稱「<span class="cloze">南宋</span>」；<span class="cloze">岳飛</span>抗金留下《滿江紅》</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      }
    ]
  },
  {
    subject: 'HIS', id: 'H3-2', code: '3-2', title: '3-2 蒙古帝國與宋元時期經濟貿易', star: true,
    summary: '成吉思汗統一蒙古並西征建四大汗國；忽必烈建元朝滅南宋。宋元海外貿易發達、出現世界最早紙幣交子。',
    blocks: [
      {
        subtitle: '⭐ 蒙古崛起與元朝「種族歧視（四等人制）」', star: true,
        html: `
          <ul class="list-disc pl-5 space-y-1.5 text-sm">
            <li><strong>蒙古擴張順序</strong>：13世紀初<span class="cloze">鐵木真</span>統一蒙古被尊為「成吉思汗」 ➔ 聯宋滅金（1234年） ➔ 三次西征建立四大汗國 ➔ <span class="cloze">忽必烈</span>（元世祖）建元朝，1279年滅<span class="cloze">南宋</span>。</li>
            <li><strong>元朝種族差別待遇</strong>：由高至低分為四等：1. <span class="cloze">蒙古人</span> ➔ 2. <span class="cloze">色目人</span> ➔ 3. <span class="cloze">漢人</span> ➔ 4. <span class="cloze">南人</span>。</li>
            <li><strong>元末民變</strong>：皇位繼承紛爭、濫發紙鈔導致物價飛漲，引爆紅巾軍起事，流傳「<span class="cloze">石人一隻眼，挑動黃河天下反</span>」童謠。</li>
          </ul>
        `
      },
      {
        subtitle: '⭐ 宋元國內商業與海外貿易（市舶司、交子）', star: true,
        html: `
          <ul class="list-disc pl-5 space-y-1.5 text-sm">
            <li><strong>農業與城市</strong>：引進越南「<span class="cloze">占城稻</span>」使糧產大增；宋代都城打破唐代「坊、市」限制，出現<span class="cloze">夜市</span>。</li>
            <li><strong>貨幣革新</strong>：北宋四川地區出現世界最早的紙幣「<span class="cloze">交子</span>」。</li>
            <li><strong>海外貿易</strong>：在廣州、泉州等港口設「<span class="cloze">市舶司</span>」管理海關與稅收；元朝廣設<span class="cloze">驛站</span>，陸海貿易皆興盛。</li>
          </ul>
        `
      }
    ]
  },
  {
    subject: 'HIS', id: 'H3-3', code: '3-3', title: '3-3 宋元時期的文化交流', star: true,
    summary: '朱熹集理學大成；火藥、活字印刷、指南針西傳改變世界；伊斯蘭教隨色目人傳入。',
    blocks: [{
      subtitle: '⭐ 理學、三大科技西傳與宗教交流', star: true,
      html: `
        <ul class="list-disc pl-5 space-y-1.5 text-sm">
          <li><strong>理學形成</strong>：宋代融合佛、道思想形成「理學」，南宋<span class="cloze">朱熹</span>集大成，其《<span class="cloze">四書集注</span>》成為元、明、清科舉考試標準答案。</li>
          <li><strong>三大科技西傳</strong>：<strong>火藥</strong>經<span class="cloze">蒙古西征</span>傳入歐洲；<strong>活字印刷術</strong>由北宋<span class="cloze">畢昇</span>發明；<strong>指南針</strong>經<span class="cloze">阿拉伯人</span>傳入歐洲促成地理大發現。</li>
          <li><strong>宗教文化交流</strong>：元代交通暢通，使<span class="cloze">伊斯蘭教</span>在中國廣泛傳播（如泉州清淨寺）。</li>
        </ul>
      `
    }]
  },
  {
    subject: 'HIS', id: 'H4-1', code: '4-1', title: '4-1 明清帝國的建立與擴張', star: true,
    summary: '朱元璋建明朝廢宰相；鄭和下西洋宣揚國威；李自成滅明後吳三桂引清兵入關，清初採高壓與懷柔統治。',
    blocks: [{
      subtitle: '⭐ 明朝興亡與清初統治手段（高壓＋懷柔）', star: true,
      html: `
        <ul class="list-disc pl-5 space-y-1.5 text-sm">
          <li><strong>明朝建立與集權</strong>：1368年<span class="cloze">朱元璋</span>（明太祖）建明朝，廢除<span class="cloze">宰相</span>制度；明成祖遷都北京並派<span class="cloze">鄭和</span>七次下西洋。</li>
          <li><strong>明末民變與清兵入關</strong>：流寇<span class="cloze">李自成</span>攻陷北京，明將<span class="cloze">吳三桂</span>引清兵入關。</li>
          <li><strong>清初統治兩大手段</strong>：<strong>高壓</strong>頒布「<span class="cloze">剃髮令</span>」與大興「<span class="cloze">文字獄</span>」；<strong>懷柔</strong>禮遇明朝遺臣、續行<span class="cloze">科舉</span>。</li>
        </ul>
      `
    }]
  },
  {
    subject: 'HIS', id: 'H4-2', code: '4-2', title: '4-2 明清的經濟與全球貿易', star: true,
    summary: '朝貢貿易與海禁政策；新航路開啟後美洲白銀與玉米番薯傳入中國。',
    blocks: [{
      subtitle: '⭐ 朝貢貿易、海禁與全球經濟網絡（白銀流入）', star: true,
      html: `
        <ul class="list-disc pl-5 space-y-1.5 text-sm">
          <li><strong>朝貢貿易與海禁</strong>：明清以「天朝」自居行朝貢貿易；明初防倭寇、清初防臺灣<span class="cloze">鄭氏政權</span>皆曾實施「<span class="cloze">海禁</span>」。</li>
          <li><strong>全球經濟網絡</strong>：歐洲人用<span class="cloze">美洲白銀</span>購買中國<span class="cloze">絲綢、瓷器、茶葉</span>，白銀成為主要貨幣；美洲作物（<span class="cloze">玉米、番薯、馬鈴薯</span>）傳入緩和糧食壓力。</li>
        </ul>
      `
    }]
  },
  {
    subject: 'HIS', id: 'H4-3', code: '4-3', title: '4-3 東亞世界與西方的文化交流', star: true,
    summary: '利瑪竇西學東漸與雍正禁教（禮儀之爭）；歐洲掀起中國熱；日本鎖國時期透過長崎發展「蘭學」。',
    blocks: [{
      subtitle: '⭐ 西學東漸、禁教與日本「蘭學」', star: true,
      html: `
        <ul class="list-disc pl-5 space-y-1.5 text-sm">
          <li><strong>西學東漸與禁教</strong>：明末<span class="cloze">利瑪竇</span>與<span class="cloze">徐光啟</span>合譯《<span class="cloze">幾何原本</span>》；清初因祭祖拜孔禮儀之爭，<span class="cloze">雍正</span>下令全面<span class="cloze">禁教</span>。</li>
          <li><strong>歐洲中國熱與日本蘭學</strong>：17～18世紀歐洲掀起「<span class="cloze">中國熱</span>」；日本鎖國時期僅在<span class="cloze">長崎</span>與<span class="cloze">荷蘭</span>通商，學習西方科學稱為「<span class="cloze">蘭學</span>」。</li>
        </ul>
      `
    }]
  }
];

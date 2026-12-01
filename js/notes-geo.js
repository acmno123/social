const GEO_NOTES = [
  {
    subject: 'GEO', id: 'G3-1', code: '3-1', title: '3-1 傳統維生方式', star: true,
    summary: '以年降水量 500mm 為界分為東農西牧；東部再分南稻北麥。',
    blocks: [{
      subtitle: '⭐ 東農西牧與南稻北麥核心對照表', star: true,
      html: `
        <div class="overflow-x-auto">
          <table class="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead class="bg-sky-50 text-sky-950">
              <tr>
                <th class="border border-slate-200 p-2.5 text-left">區域</th>
                <th class="border border-slate-200 p-2.5 text-left">年降水量</th>
                <th class="border border-slate-200 p-2.5 text-left">耕作／維生</th>
                <th class="border border-slate-200 p-2.5 text-left">主要作物／畜牧特色</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="border border-slate-200 p-2.5 font-bold">東部－南方</td>
                <td class="border border-slate-200 p-2.5">&gt; <span class="cloze">750 mm</span></td>
                <td class="border border-slate-200 p-2.5">農業（多<span class="cloze">水田</span>）</td>
                <td class="border border-slate-200 p-2.5">氣溫高、降水多，作物以<span class="cloze">水稻</span>為主</td>
              </tr>
              <tr>
                <td class="border border-slate-200 p-2.5 font-bold">東部－北方</td>
                <td class="border border-slate-200 p-2.5"><span class="cloze">500～750 mm</span></td>
                <td class="border border-slate-200 p-2.5">農業（多<span class="cloze">旱田</span>）</td>
                <td class="border border-slate-200 p-2.5">氣溫低、降水少，作物以<span class="cloze">小麥、高粱</span>為主</td>
              </tr>
              <tr>
                <td class="border border-slate-200 p-2.5 font-bold">西部地區</td>
                <td class="border border-slate-200 p-2.5">&lt; <span class="cloze">500 mm</span></td>
                <td class="border border-slate-200 p-2.5">畜牧（河谷綠洲農耕）</td>
                <td class="border border-slate-200 p-2.5">草豐區：<span class="cloze">放牧</span>／乾燥新疆：<span class="cloze">逐水草游牧</span>／青藏高原：<span class="cloze">山牧季移</span>（夏天上山、秋天避冬）</td>
              </tr>
            </tbody>
          </table>
        </div>
      `
    }]
  },
  {
    subject: 'GEO', id: 'G3-2', code: '3-2', title: '3-2 人口分布與遷移', star: true,
    summary: '黑河－騰衝線分出東南多、西北少；明清東南沿海向東南亞與臺灣移民形成文化擴散。',
    blocks: [{
      subtitle: '⭐ 人口分布比例與文化擴散', star: true,
      html: `
        <ul class="list-disc pl-5 space-y-1.5 text-sm">
          <li><strong>東半部</strong>：面積占 <span class="cloze">43%</span>，人口卻占全國 <span class="cloze">94%</span>（地形平坦、季風氣候利農耕）。</li>
          <li><strong>西半部</strong>：面積占 <span class="cloze">57%</span>，人口僅占 <span class="cloze">6%</span>，集中於有水源的<span class="cloze">河谷或綠洲</span>。</li>
          <li><strong>文化擴散</strong>：<span class="cloze">明清時期</span>東南沿海因山多平原生計困難，居民大量移民至<span class="cloze">東南亞或臺灣</span>，將漢人飲食、宗教習俗帶到移居地。</li>
        </ul>
      `
    }]
  },
  {
    subject: 'GEO', id: 'G3-3', code: '3-3', title: '3-3 人口成長與問題', star: true,
    summary: '一胎化抑制人口但造成性別比失衡與高齡化；2022年起進入自然增加負成長。',
    blocks: [{
      subtitle: '⭐ 課本手寫公式＆人口結構問題', star: true,
      html: `
        <div class="bg-sky-50 border border-sky-200 rounded-xl p-3 text-sm mb-2">
          <strong>📐 手寫筆記公式：</strong> 人口成長 ＝ <span class="cloze">自然增加（出生－死亡）</span> ＋ <span class="cloze">社會增加（移入－移出）</span>
        </div>
        <ul class="list-disc pl-5 space-y-1.5 text-sm">
          <li><strong>一胎化政策（1979年）</strong>：因人口超過<span class="cloze">環境負載力</span>而實施；使自然增加率下降，並在 <span class="cloze">2022年</span> 進入負成長階段。</li>
          <li><strong>性別比失衡</strong>：傳統<span class="cloze">重男輕女</span>觀念導致男多於女（2024年新生兒性別比約 <span class="cloze">109</span>），政府推廣「生男生女一樣好」並開放二胎、三胎。</li>
          <li><strong>人口高齡化</strong>：青壯年扶養負擔加重，勞動力短缺。</li>
        </ul>
      `
    }]
  },
  {
    subject: 'GEO', id: 'G4-1', code: '4-1', title: '4-1 農業發展與轉型', star: true,
    summary: '人均耕地低於世界平均；透過專業化、機械化、生態農業轉型，並以南水北調解決缺水。',
    blocks: [{
      subtitle: '⭐ 農業轉型三大方向與「南水北調」', star: true,
      html: `
        <ul class="list-disc pl-5 space-y-1.5 text-sm">
          <li><strong>轉型方向</strong>：1. <span class="cloze">專業化生產</span>（內蒙古乳牛區）；2. <span class="cloze">機械化耕作</span>（東北平原大面積種稻）；3. <span class="cloze">永續生態農業</span>（山東太陽能誘蟲燈減少農藥）。</li>
          <li><strong>水資源問題</strong>：農業用水占全國 <span class="cloze">60%</span>。因降水量<span class="cloze">南多北少</span>，興建「<span class="cloze">南水北調</span>」工程，引<span class="cloze">長江</span>流域多餘水量至缺水的<span class="cloze">黃河下游（華北）</span>地區。</li>
        </ul>
      `
    }]
  },
  {
    subject: 'GEO', id: 'G4-2', code: '4-2', title: '4-2 工商業發展與區域差異', star: true,
    summary: '改革開放設5個經濟特區成為「世界工廠」與「世界市場」；四大經濟區因地制宜。',
    blocks: [{
      subtitle: '⭐ 區位要素與四大經濟區策略', star: true,
      html: `
        <ul class="list-disc pl-5 space-y-1.5 text-sm">
          <li><strong>原料差異</strong>：北部煤、鐵、石油多 ➔ 適合<span class="cloze">鋼鐵、石化</span>等重工業；南部礦產少 ➔ 昔日以輕工業為主。</li>
          <li><strong>經濟特區（1978年）</strong>：深圳、珠海、汕頭、廈門、海南（位於<span class="cloze">廣東、福建</span>，鄰近港澳台），靠廉價勞工土地吸引外資，成為「<span class="cloze">世界工廠</span>」。</li>
          <li><strong>四大經濟區</strong>：<strong>東部</strong>（率先發展高科技）；<strong>中部</strong>（煤糧工資低，交通樞紐如武漢）；<strong>東北</strong>（礦產枯竭設備老舊 ➔ <span class="cloze">東北振興</span>轉型新能源旅遊）；<strong>西部</strong>（資源豐富交通不便 ➔ <span class="cloze">西部大開發</span>，西氣東輸、西電東送）。</li>
        </ul>
      `
    }]
  },
  {
    subject: 'GEO', id: 'G4-3', code: '4-3', title: '4-3 經濟發展與全球關連', star: true,
    summary: '簽署 RCEP 享關稅減免；推動一帶一路消化產能，但引發開發中國家債務與主權爭議。',
    blocks: [{
      subtitle: '⭐ RCEP 與 一帶一路正反面影響', star: true,
      html: `
        <ul class="list-disc pl-5 space-y-1.5 text-sm">
          <li><strong>RCEP（2020年）</strong>：中國與東協、日、韓、澳、紐組成自由貿易區，成員國享<span class="cloze">關稅減免</span>優惠。</li>
          <li><strong>一帶一路</strong>：「一帶」為<span class="cloze">陸上絲路</span>（經中亞到歐洲）；「一路」為<span class="cloze">21世紀海上絲路</span>。</li>
          <li><strong>目的與挑戰</strong>：目的在取得穩定<span class="cloze">能源</span>與消化<span class="cloze">過剩工業產能</span>；但造成弱國背負龐大債務與主權糾紛（如2017年<span class="cloze">斯里蘭卡</span>無力償債，將漢班托塔港租借中國99年）。</li>
        </ul>
      `
    }]
  }
];

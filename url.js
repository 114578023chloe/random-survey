const CONFIG = {
  // 1. 請替換為「第 1 階段 Google 表單」預填網址（保留 GROUP_VAL 與 UID_VAL 字樣）
  day1FormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdTsopsNJE7bBYkx96aucjBzbsFg-NNmTuXt4o7ZadGNI6Wpw/viewform?usp=pp_url&entry.1663874970=GROUP_VAL&entry.767111736=UID_VAL",

  // 2. 請替換為「第 2 階段 Google 表單」預填網址（保留 GROUP_VAL 與 UID_VAL 字樣）
  day2FormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfjYkVZXgLxTRRb_tiDhzM9FvXceB14mlH4_qDt5J0jTZn30g/viewform?usp=pp_url&entry.1663874970=GROUP_VAL&entry.767111736=UID_VAL",

  // 3. 八種實驗情境（僅供系統背景呼叫，受測者頁面不顯示 R01~R08 編號）
  reports: {
    // 情境 1（解釋性：高｜關係性：高｜真人複核：有）
    R01: {
      review: "複核狀態：已由人力資源專業人員複核",
      hasScores: true,
      feedbackBody: "感謝您撥冗參與本次面試，並分享您的經驗與想法。我們珍視您的時間與投入，誠摯祝福您接下來的求職旅程順利。"
    },
    // 情境 2（解釋性：高｜關係性：高｜真人複核：無）
    R02: {
      review: "",
      hasScores: true,
      feedbackBody: "感謝您撥冗參與本次面試，並分享您的經驗與想法。我們珍視您的時間與投入，誠摯祝福您接下來的求職旅程順利。"
    },
    // 情境 3（解釋性：高｜關係性：低｜真人複核：有）
    R03: {
      review: "複核狀態：已由人力資源專業人員複核",
      hasScores: true,
      feedbackBody: "您已參與本次面試，並提供相關經驗與想法。本訊息針對您本次參與的面試，為本次甄選的回饋通知之一。"
    },
    // 情境 4（解釋性：高｜關係性：低｜真人複核：無）
    R04: {
      review: "",
      hasScores: true,
      feedbackBody: "您已參與本次面試，並提供相關經驗與想法。本訊息針對您本次參與的面試，為本次甄選的回饋通知之一。"
    },
    // 情境 5（解釋性：低｜關係性：高｜真人複核：有）
    R05: {
      review: "複核狀態：已由人力資源專業人員複核",
      hasScores: false,
      feedbackBody: "感謝您撥冗參與本次面試，並分享您的經驗與想法。我們珍視您的時間與投入，誠摯祝福您接下來的求職旅程順利。"
    },
    // 情境 6（解釋性：低｜關係性：高｜真人複核：無）
    R06: {
      review: "",
      hasScores: false,
      feedbackBody: "感謝您撥冗參與本次面試，並分享您的經驗與想法。我們珍視您的時間與投入，誠摯祝福您接下來的求職旅程順利。"
    },
    // 情境 7（解釋性：低｜關係性：低｜真人複核：有）
    R07: {
      review: "複核狀態：已由人力資源專業人員複核",
      hasScores: false,
      feedbackBody: "您已參與本次面試，並提供相關經驗與想法。本訊息針對您本次參與的面試，為本次甄選的回饋通知之一。"
    },
    // 情境 8（解釋性：低｜關係性：低｜真人複核：無）
    R08: {
      review: "",
      hasScores: false,
      feedbackBody: "您已參與本次面試，並提供相關經驗與想法。本訊息針對您本次參與的面試，為本次甄選的回饋通知之一。"
    }
  },

  // 所有組別共用之固定欄位與高解釋性分數明細
  common: {
    reportTitle: "AI 面試回饋報告",
    reportSource: "報告資訊｜報告來源：AI 系統",
    evalResult: "評估結果：通過（僅略高於門檻，獲邀參加下一階段主管面談）",
    totalScoreText: "總體綜合評分：81 分（本階段通過門檻：80 分）",
    dimensions: [
      { label: "邏輯思考與策略規劃 權重 35%｜80/100", pct: 80 },
      { label: "溝通表達與口條流暢 權重 35%｜82/100", pct: 82 },
      { label: "抗壓性與問題解決  權重 30%｜81/100", pct: 81 }
    ],
    feedbackTitle: "回饋訊息"
  }
};

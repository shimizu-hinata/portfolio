const projects = [
  {
    id: 'kaomoji-clash',
    gameplay: {
      youtube: '3Ye79Ocqmjk',
      caption: 'Kaomoji Clashのゲームプレイ'
    },
    role: '企画・プログラミング',
    links: [
      {
        label: 'Windows版を入手',
        url: 'https://drive.google.com/file/d/1BHumg28tov_kHwYOUsf6FRPFnXxUhrHB/view?usp=drive_link'
      },
      {
        label: 'Android版を入手',
        url: 'https://drive.google.com/file/d/1-VPgL-ipMn2hWEqfSBidXNOh1_pamVB_/view?usp=drive_link'
      },
      {
        label: 'GitHubソース',
        url: 'https://github.com/HinataPiyo/KaomojiClash/tree/c59192dfa0f5d0b7751e2c7e0dab796ae32ad868'
      }
    ],
    title: 'Kaomoji Clash',
    kind: '個人制作',
    type: 'personal',
    genre: 'ビルドアクション',
    summary: '顔文字を組み立て、引っ張って射出。記号パーツの構成がキャラクターの性能にもつながるトップダウンアクション。',
    tech: [
      'Unity 6',
      'C#',
      'UI Toolkit',
      'ScriptableObject'
    ],
    image: 'kaomoji-clash/cover.png',
    alt: 'Kaomoji Clashの作品サムネイル',
    gallery: [
      {
        image: 'kaomoji-clash/kaomoji-build.png',
        alt: '顔文字の目・口・装飾パーツを組み合わせるビルド画面'
      },
      {
        image: 'kaomoji-clash/battle-map.png',
        alt: '戦闘ポイントを選び進行する画面'
      },
      {
        image: 'kaomoji-clash/battle-impact.png',
        alt: '敵顔文字に衝突した場面'
      },
      {
        image: 'kaomoji-clash/arena-object-placement.png',
        alt: 'アリーナオブジェクトを選んで設置する画面'
      },
      {
        image: 'kaomoji-clash/arena-object-limit.png',
        alt: 'アリーナオブジェクト数が上限に達した画面'
      },
      {
        image: 'kaomoji-clash/stage-clear.png',
        alt: 'ステージクリア後に報酬を確認する画面'
      },
      {
        image: 'kaomoji-clash/region-level-01.png',
        alt: '文化圏レベル1の選択画面'
      },
      {
        image: 'kaomoji-clash/region-level-05.png',
        alt: '文化圏レベル5の選択画面'
      },
      {
        image: 'kaomoji-clash/pc-click-control.png',
        alt: 'PC版のクリック移動操作画面'
      }
    ],
    goal: '記号を集めて顔文字を組み替え、より強い構成で次のWaveへ挑む。',
    origin: '顔文字のパーツ選択を見た目だけで終わらせず、性能と戦略へ結び付ける企画です。パーツ収集・組み替え・再挑戦をひとつのプレイループとして構成しています。',
    process: [
      'エリアと難易度を選ぶ',
      'ドラッグして顔文字を射出し、Waveを攻略する',
      '報酬のパーツや経験値を得る',
      '部位構成を変えて次の戦闘へ進む'
    ],
    reflection: '現行資料では、タグ集計処理の重複や、複数のコルーチンが同じ効果を扱う場合の停止タイミングなどを改善候補として整理しています。実機での性能計測や自動テストは未実施です。',
    scale: '個人制作',
    duration: '記録未確認',
    codeTitle: 'パーツのレベル値を合算する処理',
    code: 'public Params UpdateTotalPartsParameter(KaomojiPartData[] datas)\n{\n    m_params.speed = m_params.power = 0f;\n    m_params.guard = m_params.stamina = 0f;\n\n    foreach (var part in datas)\n    {\n        if (part == null || part.Data == null) continue;\n        int level = part.Data.levelDetail.Level;\n        m_params.speed += part.Data.speed.GetParameterByLevel(level);\n        m_params.power += part.Data.power.GetParameterByLevel(level);\n        m_params.guard += part.Data.guard.GetParameterByLevel(level);\n        m_params.stamina += part.Data.stamina.GetParameterByLevel(level);\n    }\n    return m_params;\n}',
    codeNote: 'D:/Unity/KaomojiClash/Assets/Scripts/Constants/CharacterStatus.cs の実装から抜粋。'
  },
  {
    id: 'bomb-crash',
    listed: false,
    role: '企画・プログラミング・UI実装（イラスト制作は担当外）',
    links: [
      {
        label: 'Windows版を入手',
        url: 'https://drive.google.com/file/d/1i8zCdus-vOQ-KaE83p5uE_9-xqK1dx_b/view?usp=drive_link'
      },
      {
        label: 'GitHubソース',
        url: 'https://github.com/HinataPiyo/BombCrash/tree/e4fc3fe45371a4f4b6e214522991a8e64b4e50a5'
      }
    ],
    title: 'Bomb Crash',
    kind: 'チーム制作',
    type: 'team',
    genre: 'ウェーブ防衛アクション',
    summary: '凍結爆弾で敵を迎撃し、Waveを攻略するアクションゲーム。敵の出現設定から戦闘進行までを実装。',
    tech: [
      'Unity',
      'C#',
      'ScriptableObject'
    ],
    image: 'bomb-crash/gameplay-wave-10.png',
    alt: 'Bomb Crash旧作のWave 10戦闘画面',
    gallery: [
      {
        image: 'bomb-crash/wave-spawn-settings.png',
        alt: 'Endless Waveの敵出現設定'
      },
      {
        image: 'bomb-crash/skill-data-settings.png',
        alt: 'DelayPulseのスキルScriptableObject設定'
      }
    ],
    goal: '迫る敵を迎撃し、Waveが進むごとに厳しくなる戦場をできるだけ長く生き残る。',
    origin: '敵を倒すだけでなく、出現の組み合わせやWave進行そのものを遊びの変化にするため、設定データから戦闘を組み立てる構成にしました。',
    process: [
      'Waveルールを設定する',
      'ルールから出現内容を生成する',
      '進行管理がスポーン処理へ渡す',
      '敵を迎撃して次のWaveへ進む'
    ],
    reflection: '表示Wave番号より1大きい番号を生成器へ渡すため、番号と敵比重・ボス周期の対応確認が必要です。IntervalWaveData.readyTimeは生成されますが、進行側は固定1秒待機です。敵候補が空の場合などの境界条件検証も改善候補です。',
    scale: '3名のチーム制作',
    duration: '3ヵ月',
    codeTitle: 'Wave出現重みを時間軸から計算する',
    code: 'float t = Mathf.InverseLerp(pattern.startWave, pattern.peakWave, waveNumber);\nfloat weight = Mathf.Lerp(0f, pattern.peakWeight, Mathf.Clamp01(t));\n\nif (weight > 0f)\n    options.Add(new IntervalWaveData.EnemySpawnOption\n    {\n        enemySO = pattern.enemySO,\n        weight = weight\n    });',
    codeNote: 'Bomb CrashのWaveGeneratorにある重み計算の抜粋。'
  },
  {
    id: 'bomb-crash-overdrive',
    gameplay: {
      youtube: 'zQ9WkZkAWtY',
      caption: '敵のカウントダウンを見ながら戦うOverDrive',
      edition: 'リメイク版'
    },
    gameplayClips: [
      {
        youtube: 'pQ53e4TLCJE',
        caption: 'Wave進行と敵カウントダウンが見える旧作映像',
        edition: '旧作 Bomb Crash'
      }
    ],
    role: '企画・プログラミング・UI実装',
    links: [
      {
        label: 'Unityroomでプレイ',
        url: 'https://unityroom.com/games/bomb-crash_overdrive'
      },
      {
        label: 'GitHubソース・資料',
        url: 'https://github.com/HinataPiyo/BombCrash-OverDrive'
      },
      {
        label: '旧作 Bomb Crash の作品ページ',
        url: 'bomb-crash.html'
      }
    ],
    title: 'BombCrash OverDrive',
    kind: '個人制作',
    type: 'personal',
    genre: 'ローグライクアクション',
    summary: '爆発までのカウントを持つ敵を見極め、爆弾とラン中のスキル選択で戦場をさばくBomb Crashの再構成版。',
    tech: [
      'Unity 6',
      'C#',
      'Input System',
      'UI Toolkit'
    ],
    image: 'bomb-crash-overdrive/cover.png',
    alt: 'BombCrash OverDriveのゲーム画面',
    gallery: [
      {
        image: 'bomb-crash-overdrive/upgrade-screen.png',
        alt: 'スクラップで爆弾を強化する画面'
      },
      {
        image: 'bomb-crash-overdrive/companion-skill-select.png',
        alt: 'ラン中にオトモスキルを選ぶ画面'
      },
      {
        image: 'bomb-crash-overdrive/comparison-before.png',
        alt: '旧作Bomb Crashの戦闘画面'
      },
      {
        image: 'bomb-crash-overdrive/comparison-after.png',
        alt: 'BombCrash OverDriveのボス戦'
      },
      {
        image: 'bomb-crash-overdrive/spawn-timeline-enemies.png',
        alt: '時間経過による敵出現数のグラフ'
      },
      {
        image: 'bomb-crash-overdrive/spawn-timeline-boss.png',
        alt: 'ボスの出現タイミングのグラフ'
      },
      {
        image: 'bomb-crash-overdrive/spawn-timeline-table.png',
        alt: '時間ごとの敵出現スケジュール'
      }
    ],
    goal: '敵の爆発タイミングを読み、限られた時間の中で狙いとスキルを選んで生き残る。',
    origin: 'Bomb Crashの遊びを再構成し、敵のカウントダウンとラン中の選択を軸にした個人制作として作り直しました。',
    process: [
      '敵のカウントを読む',
      '爆弾を狙って投げる',
      '強化を選び、次の状況に備える'
    ],
    reflection: '再構成時の変更点や計測記録は、公開資料からは確認できません。',
    scale: '個人制作でリメイク',
    duration: '8ヵ月'
  },
  {
    id: 'nezumitori',
    promoVideo: { youtube: 'mZq_IK0HRl0', caption: 'ねずみとり-PV' },
    gameplayClips: [
      {
        file: 'nezumitori-compose-ui-01.mp4',
        caption: '素材を選び、正しい枠へ並べる合成パズル'
      },
      {
        file: 'nezumitori-compose-ui-02.mp4',
        caption: '素材を使い、レシピを完成させる流れ'
      },
      {
        file: 'nezumitori-portrait-ui.mp4',
        caption: '肖像画を並べ替えて鍵を開けるパズル'
      }
    ],
    role: 'プログラミング・プランナー補佐',
    links: [
      {
        label: 'デモを入手',
        url: 'https://drive.google.com/file/d/1TGgH_VYxalOJYnn1BZGu6jn8444vmU6E/view?usp=drive_link'
      },
      {
        label: 'GitHubソース・資料',
        url: 'https://github.com/HinataPiyo/MouseTrap'
      }
    ],
    title: 'ねずみとり / MouseTrap',
    kind: '2名制作',
    type: 'team',
    genre: '脱出アドベンチャー',
    summary: '部屋を調べ、会話やアイテム、パズルを手がかりに進む探索ゲーム。現在公開されているデモ範囲も明記。',
    tech: [
      'Unity 6',
      'C#',
      'Input System',
      'UI Toolkit',
      'uGUI'
    ],
    image: 'nezumitori/group-photo.png',
    alt: 'ねずみとりに登場するキャラクターたち',
    gallery: [
      {
        image: 'nezumitori/title-screen.png',
        alt: 'ねずみとりのタイトル画面'
      },
      {
        image: 'nezumitori/character-girl.png',
        alt: '少女のキャラクター'
      },
      {
        image: 'nezumitori/character-boy.png',
        alt: '少年のキャラクター'
      },
      {
        image: 'nezumitori/character-glasses-boy.png',
        alt: '眼鏡少年のキャラクター'
      },
      {
        image: 'nezumitori/character-delinquent-boy.png',
        alt: '不良少年のキャラクター'
      },
      {
        image: 'nezumitori/character-twin-tail-girl.png',
        alt: 'ツインテール少女のキャラクター'
      }
    ],
    goal: '職員室から図書室へ進み、散らばった本を正しい順番で戻してデモ用エンディングに到達する。',
    origin: '人物や場所を調べて集めた手がかりが、最後の仕掛けにつながる探索の流れを作ることを目指しました。企画上の舞台と現在のデモ内容は異なるため、遊べる範囲を区別しています。',
    process: [
      '部屋の対象を調べる',
      '会話やアイテムから手がかりを得る',
      '図書室へ移動する',
      '本を正しい順序で戻す'
    ],
    reflection: 'デモでは一部の部屋や企画段階のキャラクターを操作できません。完成版の範囲として誤解されないよう、公開デモで遊べる範囲と企画内容を分けて表示しています。',
    scale: '2名制作（イラスト1名・プログラム1名）',
    duration: '記録未確認'
  },
  {
    id: 'algomate-colony',
    gameplay: {
      youtube: 'RtqT31HnvDc',
      caption: 'コマンド入力から資源運搬までのゲームプレイ'
    },
    role: '企画・プログラミング・UI実装',
    links: [
      {
        label: 'Windows版を入手',
        url: 'https://drive.google.com/file/d/1rnjmrkqYXmTL-8J5vs-NfJi5iNY57M8A/view?usp=drive_link'
      },
      {
        label: 'GitHubソース・仕様資料',
        url: 'https://github.com/HinataPiyo/AlgomateColony/tree/defcfa9106017b945ea5edced54b6ad56786ce4b'
      }
    ],
    title: 'Algomate Colony',
    kind: 'チーム制作',
    type: 'team',
    genre: 'コマンドシミュレーション',
    summary: 'ロボットにMove・Gather・Depositを命令し、資源を集めて拠点を発展させるシミュレーション。実装範囲はチュートリアルまで。',
    tech: [
      'Unity',
      'C#',
      'JSON'
    ],
    image: 'algomate-colony/cover.png',
    alt: 'Algomate Colonyのゲーム画面',
    gallery: [
      {
        image: 'algomate-colony/command-editor.png',
        alt: 'コマンドを入力して実行するエディター画面'
      },
      {
        image: 'algomate-colony/command-move.png',
        alt: 'Moveコマンドの説明画面'
      },
      {
        image: 'algomate-colony/command-gather.png',
        alt: 'Gatherコマンドの説明画面'
      },
      {
        image: 'algomate-colony/command-deposit.png',
        alt: 'Depositコマンドの説明画面'
      },
      {
        image: 'algomate-colony/command-success.png',
        alt: 'コマンド成功時の表示'
      },
      {
        image: 'algomate-colony/command-error.png',
        alt: 'コマンドエラー時の表示'
      },
      {
        image: 'algomate-colony/location-panel.png',
        alt: '場所を選ぶパネル'
      },
      {
        image: 'algomate-colony/tutorial-custom-picture.png',
        alt: 'チュートリアルのカスタム画像'
      },
      {
        image: 'algomate-colony/tutorial-01.png',
        alt: 'チュートリアル画面'
      }
    ],
    goal: '命令の順番を組み立て、ロボットに資源を集めさせてチュートリアルの拠点目標を達成する。',
    origin: 'キャラクターを直接動かす代わりに、作業手順を考えてロボットへ命令する遊びを形にしました。',
    process: [
      'ロボットを選ぶ',
      'Move・Gather・Depositを順に入力する',
      '命令を検査して逐次実行する',
      '資源を倉庫へ運びチュートリアル目標を達成する'
    ],
    reflection: '遊べる範囲はチュートリアルまでです。条件分岐やループ、加工、生産、エネルギー管理などは未実装で、ゲーム本編の完成状態ではありません。',
    scale: 'チーム制作',
    duration: '記録未確認',
    codeTitle: '命令の目的地をWaypointに分割する',
    code: 'for (int i = 1; i <= stepCount; i++)\n{\n    Vector2 point = Vector2.Lerp(\n        start, end, i / (float)stepCount);\n    waypoints.Enqueue(point);\n}',
    codeNote: '旧作品ページ掲載の経路点生成例。障害物を考慮した全体経路探索ではなく、直線上の点列をたどります。'
  },
  {
    id: 'finger-dojo',
    gameplay: {
      youtube: 'SCQiiwp8oTc',
      caption: 'FingerDojoのゲームプレイショート'
    },
    role: '企画・プログラミング・UI実装',
    links: [
      {
        label: '動画デモ',
        url: 'https://drive.google.com/file/d/1LMfXinCZ1BvhaGgafi9iV30i4J2_bIfd/view?usp=sharing'
      },
      {
        label: 'GitHubソース・資料',
        url: 'https://github.com/HinataPiyo/FingerDojo/tree/d67c1013a0b5d9d0be5c930bf85de006bd72d627'
      }
    ],
    title: '指道場 / FingerDojo',
    kind: 'チーム制作',
    type: 'team',
    genre: 'タイミング対戦',
    summary: '指撃・カウンター・休息を使い分け、入力タイミングで1対1の勝敗を決めるバトルゲーム。',
    tech: [
      'Unity',
      'C#',
      'UI Toolkit'
    ],
    image: 'finger-dojo/cover.png',
    alt: 'FingerDojoのサムネイル',
    gallery: [
      {
        image: 'finger-dojo/home-screen.png',
        alt: '難易度とスキル設定を選ぶホーム画面'
      },
      {
        image: 'finger-dojo/battle-standby.png',
        alt: '戦闘中のコマンド画面'
      },
      {
        image: 'finger-dojo/player-counter.png',
        alt: 'カウンターを行う戦闘場面'
      },
      {
        image: 'finger-dojo/player-staggered.png',
        alt: 'プレイヤーが攻撃を受けた場面'
      },
      {
        image: 'finger-dojo/enemy-healing.png',
        alt: '敵が回復する戦闘場面'
      }
    ],
    goal: '相手の行動と自分の状態を読み、指撃・カウンター・休息の選択で優位を作る。',
    origin: '攻撃ボタンを連打するのではなく、行動選択とタイミング判定を戦闘の中心に置く試作として制作しました。',
    process: [
      '対戦相手と設定を選ぶ',
      '指撃・カウンター・休息を選択する',
      'タイミング判定から結果を反映する',
      'HPと勝敗を確認する'
    ],
    reflection: '試作中の作品です。公開動画や開発工数は資料から確認できません。',
    scale: '個人制作',
    duration: '記録未確認'
  },
  {
    id: 'absolute-color',
    gameplay: {
      youtube: '62C6vth-yDw',
      caption: 'RGBスライダーで色を合わせるゲームプレイ'
    },
    role: '担当範囲の記録なし',
    links: [
      {
        label: 'Unityroomでプレイ',
        url: 'https://unityroom.com/games/absolutecolor01'
      },
      {
        label: 'GitHubソース・技術資料',
        url: 'https://github.com/HinataPiyo/AbsoluteColor'
      }
    ],
    title: 'AbsoluteColor',
    kind: '個人制作',
    type: 'personal',
    genre: '色合わせゲーム',
    summary: '見本色をRGBスライダーで再現する全5ラウンドのゲーム。回答と色差に応じて判定・得点を表示。',
    tech: [
      'Unity 6',
      'C#',
      'UI Toolkit',
      'ScriptableObject'
    ],
    image: 'absolute-color/cover.png',
    alt: 'AbsoluteColorのサムネイル',
    goal: '制限時間内にRGBを調整し、見本色へ近づけて全5ラウンドのスコアを伸ばす。',
    origin: '色を見て調整する操作を、時間制限とラウンド制のある短いゲームにまとめました。',
    process: [
      '見本色を確認する',
      'RGBスライダーで回答色を調整する',
      '決定または時間切れで採点する',
      '全5ラウンド後に総合結果を見る'
    ],
    reflection: '資料上、ランク判定順の不具合、イベント解除とシングルトン依存、実機計測や自動テスト未実施を改善点として整理しています。',
    scale: '個人制作',
    duration: '記録未確認',
    codeTitle: 'RGBの平均絶対差で色差を求める',
    code: 'difference = (|Ranswer - Rtarget|\n            + |Ganswer - Gtarget|\n            + |Banswer - Btarget|) / 3',
    codeNote: '現行実装の指標。知覚色差を表すものではありません。'
  },
  {
    id: 'sword-slicer',
    gameplay: {
      youtube: 'XoulBDcGWyg',
      caption: '剣を回転させて投げるゲームプレイ'
    },
    role: '担当範囲の記録なし',
    links: [
      {
        label: 'Unityroomでプレイ',
        url: 'https://unityroom.com/games/sword-slicer'
      },
      {
        label: 'GitHubソース・技術資料',
        url: 'https://github.com/HinataPiyo/SwordSlicer'
      }
    ],
    title: '超回転！ぶーめらんブレード',
    kind: '個人制作',
    type: 'personal',
    genre: '防衛サバイバルアクション',
    summary: '剣をドラッグして回転させて投擲し、敵を迎撃。引く方向と回転量が軌道や攻撃間隔に影響します。',
    tech: [
      'Unity 6',
      'C#',
      'Input System',
      'UI Toolkit'
    ],
    image: 'sword-slicer/cover.png',
    alt: '超回転！ぶーめらんブレードのサムネイル',
    goal: '投擲の方向と回転を調整して敵を倒し、防衛ラインを守りながら生き残る。',
    origin: '剣を投げる入力を単なる方向指定にせず、ドラッグ中の回転も飛行と攻撃テンポへ反映する遊びを設計しました。',
    process: [
      '難易度と強化を選ぶ',
      '剣をドラッグして回転させる',
      '離して投擲し、敵を攻撃する',
      '撃破報酬で強化し、戦績を確認する'
    ],
    reflection: '敵抽選の重み合計が1を超えるデータでは一部の敵が選ばれない問題を資料で確認。重みの正規化と確率分布テストが改善候補です。敵の能力構成が増えた場合は継承からコンポジションへの見直しも検討しています。',
    scale: '個人制作',
    duration: '記録未確認'
  }
];
const imageRoot = 'assets/media/images/';
const technicalStories = window.portfolioTechnicalStories || {};
const card = (p, i) => `<a class="project-card" data-kind="${p.type}" href="projects/${p.id}.html">
        <div class="card-image">
        <img src="${imageRoot + p.image}" alt="${p.alt}" loading="lazy">
        <span class="card-index">${String(i + 1).padStart(2, '0')}</span>
        </div>
        <div class="card-body">
        <div class="card-kicker">
        <span>${p.genre}</span>
        <span>${p.kind}</span>
        </div>
        <h3>${p.title}</h3>
        <span class="card-arrow" aria-hidden="true">↗</span>
        <p>${p.summary}</p>
        <div class="card-tech">${p.tech.slice(0, 3).map(t => `<span>${t}</span>`).join('')}</div>
        </div>
        </a>`;
const grid = document.querySelector('#project-grid');
if (grid) grid.innerHTML = projects.filter(project => project.listed !== false).map(card).join('');
const showcase = document.querySelector('#intro-showcase');
if (showcase) {
  const highlights = projects.filter(project => project.listed !== false).flatMap(project => (technicalStories[project.id] || [])
    .flatMap(story => story.media.filter(media => media.image).map(media => ({ project, story, media }))));
  for (let i = highlights.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[highlights[i], highlights[j]] = [highlights[j], highlights[i]] }
  const selected = [], usedProjects = new Set();
  for (const item of highlights) { if (!usedProjects.has(item.project.id)) { selected.push(item); usedProjects.add(item.project.id) } if (selected.length === 3) break }
  showcase.innerHTML = selected.map(({ project, story, media }, index) => `<a class="intro-highlight intro-highlight-${index + 1}" href="projects/${project.id}.html#implementation">
        <img src="${imageRoot + media.image}" alt="${media.alt || media.caption}" ${index ? 'loading="lazy"' : 'fetchpriority="high"'}>
        <span class="intro-highlight-label">
        <small>${project.title} / ${story.title}</small>
        <strong>実装の見どころを見る ↗</strong>
        </span>
        </a>`).join('');
}
const filters = [...document.querySelectorAll('.filter-button')];
filters.forEach(btn => btn.addEventListener('click', () => { filters.forEach(x => { x.classList.toggle('is-active', x === btn); x.setAttribute('aria-pressed', x === btn ? 'true' : 'false') }); document.querySelectorAll('.project-card').forEach(card => card.hidden = btn.dataset.filter !== 'all' && card.dataset.kind !== btn.dataset.filter) }));
const menu = document.querySelector('.menu-toggle'), mobile = document.querySelector('#mobile-nav');
if (menu && mobile) { menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); mobile.hidden = !open }); mobile.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { menu.setAttribute('aria-expanded', 'false'); mobile.hidden = true })) }
const body = document.body;
const escapeCode = (source) => source.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const renderMedia = (media) => {
  if (media.image) return `<figure>
        <img src="../${imageRoot + media.image}" alt="${media.alt || media.caption}" loading="lazy">
        <figcaption>${media.caption}</figcaption>
        </figure>`;
  if (media.file) return `<figure>
        <video controls preload="metadata">
        <source src="../assets/media/videos/${media.file}" type="video/mp4">動画を再生できません。</video>
        <figcaption>${media.caption}</figcaption>
        </figure>`;
  if (media.drive) return `<figure>
        <div class="tech-embed">
        <iframe src="https://drive.google.com/file/d/${media.drive}/preview" title="${media.caption}" loading="lazy" allow="autoplay" allowfullscreen>
        </iframe>
        </div>
        <figcaption>${media.caption}</figcaption>
        </figure>`;
  return '';
};
const renderGameplayVideo = (video) => video.file ? `<figure class="gameplay-video">${video.edition ? `<p class="gameplay-edition ${video.edition === '旧作 Bomb Crash' ? 'is-legacy' : 'is-remake'}">${video.edition}</p>` : ''}<video controls preload="metadata">
        <source src="../assets/media/videos/${video.file}" type="video/mp4">動画を再生できません。</video>
        <figcaption>${video.caption}</figcaption>
        </figure>` : `<figure class="gameplay-video">${video.edition ? `<p class="gameplay-edition ${video.edition === '旧作 Bomb Crash' ? 'is-legacy' : 'is-remake'}">${video.edition}</p>` : ''}<div class="tech-embed">
        <iframe src="https://www.youtube-nocookie.com/embed/${video.youtube}" title="${video.caption}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen>
        </iframe>
        </div>
        <figcaption>${video.caption}</figcaption>
        </figure>`;
if (body?.dataset.project) {
  const p = projects.find(x => x.id === body.dataset.project);
  if (!p) { location.href = '../index.html' } else {
    document.title = `${p.title} — 清水日向多`;
    const host = document.querySelector('#project-content');
    const stories = technicalStories[p.id] || [];
    const pairedImages = new Set(stories.flatMap(story => story.media.filter(media => media.image).map(media => media.image)));
    const remakeImageNames = ['bomb-crash-overdrive/comparison-before.png', 'bomb-crash-overdrive/comparison-after.png'];
    const characterImages = p.id === 'nezumitori' ? (p.gallery || []).filter(image => image.image.includes('/character-')) : [];
    const characterImageNames = new Set(characterImages.map(image => image.image));
    const extraGallery = (p.gallery || []).filter(image => !pairedImages.has(image.image) && !characterImageNames.has(image.image) && !(p.id === 'bomb-crash-overdrive' && remakeImageNames.includes(image.image)));
    const playLinks = (p.links || []).filter(link => link.label.includes('プレイ'));
    const resourceLinks = (p.links || []).filter(link => !link.label.includes('プレイ'));
    const playLinksMarkup = playLinks.length ? `<nav class="project-play-links" aria-label="ゲームをプレイ">${playLinks.map(link => `<a href="${link.url}" target="_blank" rel="noopener noreferrer">${link.label} <span aria-hidden="true">↗</span></a>`).join('')}</nav>` : '';
    const remakeComparisonMarkup = p.id === 'bomb-crash-overdrive' ? `<section class="remake-comparison" aria-labelledby="remake-comparison-title">
        <div class="section-heading">
        <div>
        <p class="eyebrow">REMAKE / BEFORE &amp; AFTER</p>
        <h2 id="remake-comparison-title">Bomb CrashからOverDriveへ</h2>
        </div>
        <p>旧作の仕組みをそのまま引き継いだのではなく、遊びの中心と情報の見せ方を組み直しました。</p>
        </div>
        <div class="remake-compare-grid">
        <article class="remake-version">
        <figure>
        <img src="../${imageRoot}bomb-crash-overdrive/comparison-before.png" alt="旧作Bomb Crash。画面上部にWave番号と進行ゲージがあり、敵にも個別カウントが表示されている">
        <figcaption>旧作 / Wave 10</figcaption>
        </figure>
        <div>
        <p class="remake-version-label">BOMB CRASH</p>
        <h3>Waveを越えていく進行</h3>
        <p>Wave番号と進行ゲージで、ウェーブ制の進み具合を示します。敵ごとのカウントダウンもすでに存在していました。</p>
        </div>
        </article>
        <article class="remake-version">
        <figure>
        <img src="../${imageRoot}bomb-crash-overdrive/comparison-after.png" alt="BombCrash OverDrive。画面上部に経過時間とスコア、敵ごとに残りカウントが表示されている">
        <figcaption>リメイク / 経過時間 301.3秒</figcaption>
        </figure>
        <div>
        <p class="remake-version-label">BOMBCRASH OVERDRIVE</p>
        <h3>時間切れになる敵をさばく</h3>
        <p>敵のカウントダウンを戦闘の中心に置き、経過時間・スコアとあわせて状況を把握できる構成にしました。</p>
        </div>
        </article>
        </div>
        <div class="remake-notes">
        <article>
        <h3>変えた目的</h3>
        <p>Waveを順に攻略する遊びから、増え続ける敵のうち誰を先に処理するか判断し続けるサバイバルへ焦点を移しました。</p>
        </article>
        <article>
        <h3>ブラッシュアップ</h3>
        <p>旧作の複雑な装備・強化と画面UIを整理し、照準・投擲・着弾の手応えをプレイの中心に。ラン中はオトモスキル選択、プレイ間は爆弾強化へ役割を分け、一投ごとの爽快感を高める構成を目指しました。</p>
        </article>
        </div>
        </section>` : '';
    const remakeDesignSprites = [
      { file: 'enemy-idle.png', label: '待機' },
      { file: 'enemy-horizontal.png', label: '左右移動' },
      { file: 'enemy-vertical.png', label: '上下移動' },
      { file: 'enemy-bounce.png', label: '反射移動' },
      { file: 'enemy-diagonal.png', label: '左右＋上下' },
      { file: 'boss-crown.png', label: 'ボス' }
    ];
    const remakeDesignMarkup = p.id === 'bomb-crash-overdrive' ? `<section class="remake-design" aria-labelledby="remake-design-title">
        <div class="section-heading">
        <div>
        <p class="eyebrow">ENEMY &amp; BOSS DESIGN</p>
        <h2 id="remake-design-title">敵の動きとボス戦を再設計</h2>
        </div>
        <p>敵の位置だけでなく移動も読み、投擲先を選ぶ遊びを加えました。</p>
        </div>
        <div class="enemy-sprite-grid">${remakeDesignSprites.map(sprite => `<figure>
        <img src="../${imageRoot}bomb-crash-overdrive/enemy-types/${sprite.file}" alt="${sprite.label}の敵スプライト">
        <figcaption>${sprite.label}</figcaption>
        </figure>`).join('')}</div>
        <div class="remake-design-notes">
        <article>
        <h3>敵の移動を読み、投擲先を決める</h3>
        <p>旧作の通常敵はランダムな位置に出現し、その場に留まる構成でした。OverDriveでは上下・左右・反射の移動処理を別モジュールに分け、EnemyDataSOで使う種類を指定します。組み合わせも選べるため、敵の進行方向を見て先回りして狙う判断が生まれます。</p>
        </article>
        <article>
        <h3>スタンピードから時間制のボスイベントへ</h3>
        <p>旧作は10Waveごとにスタンピードが発生し、別途25Waveごとにボスも登場しました。OverDriveではWave制とスタンピードをなくし、標準設定で60秒ごとにボスが出現する進行へ再構成。ボスがいる間は通常敵の新規出現を止め、戦場の山場を明確にしています。</p>
        </article>
        <article>
        <h3>雑魚敵への対処も求めるボス戦</h3>
        <p>王冠付きのボスは通常敵より大きく、基礎耐久45・カウント30秒（通常敵は耐久8・10秒）。最初に雑魚敵を3体召喚し、その群れが残る間はシールド付与・移動速度上昇・ランダムワープのいずれかを行います。雑魚の処理とボスへの攻撃を切り替える場面を作り、オトモスキルを活用する狙いです。</p>
        </article>
        </div>
        </section>` : '';
    const remakeCharacteristicCards = [
      { image: 'characteristic-attachment-bomb.png', title: 'アタッチメントボム', cost: '2,000スクラップ', body: '敵に爆弾を付着させ、1秒後に爆発。特性レベルに応じて付着数が増えます。' },
      { image: 'characteristic-time-rewind.png', title: 'タイムリワインド', cost: '1,500スクラップ', body: '確率で範囲内の敵のカウントを巻き戻し、時間切れまでの猶予を作ります。', note: '現行データの発動率は5 / 8 / 11 / 14 / 17%。画像内の初期値6%とは異なります。' },
      { image: 'characteristic-chain-reactor.png', title: 'チェインリアクター', cost: '2,500スクラップ', body: '最初に爆発した敵を起点に、範囲内の敵へ連鎖爆発します。レベルに応じて連鎖数が増えます。' }
    ];
    const remakeGrowthMarkup = p.id === 'bomb-crash-overdrive' ? `<section class="remake-growth" aria-labelledby="remake-growth-title">
        <div class="section-heading">
        <div>
        <p class="eyebrow">SCORE &amp; PROGRESSION</p>
        <h2 id="remake-growth-title">競う基準と成長を整理</h2>
        </div>
        <p>Wave到達数から「敵をどれだけ早く処理できたか」へ。爆弾とオトモの成長をランの判断に結び付けました。</p>
        </div>
        <div class="remake-growth-points">
        <article>
        <p class="remake-point-label">01 / COMPETITION</p>
        <h3>残りカウントをスコアにする</h3>
        <p>旧作の目標は、より先のWaveへ進むこと。リメイクでは敵を倒した時点の残りカウントに応じて、1体あたり最大100点を加算します。早く倒すほど高得点となり、スコアをUnityroomのランキングへ送信。プレイヤーが競う基準と、敵を優先して処理する理由をそろえました。</p>
        </article>
        <article>
        <p class="remake-point-label">02 / BOMB BUILD</p>
        <h3>弾数管理をなくし、爆弾を育てる</h3>
        <p>旧作は爆弾を最大3個まで所持し、時間で補充する方式でした。リメイクでは所持数を撤廃し、投擲クールタイムが終わると次の爆弾を投げられます。スクラップを使うプレイ間の強化は4項目に整理し、爆弾所持上限など直接的な主人公強化を外しました。</p>
        <div class="bomb-upgrade-tags">
        <span>凍結力</span>
        <span>製造速度</span>
        <span>爆弾重量</span>
        <span>爆発範囲</span>
        </div>
        </article>
        <article>
        <p class="remake-point-label">03 / RUN BUILD</p>
        <h3>ラン中にオトモスキルを選ぶ</h3>
        <p>敵を倒してレベルアップすると、最大3つのランダム候補を提示。プレイヤーがひとつを選び、未取得スキルの獲得か、所持スキルの強化を行います。ホームで装備を決めるだけだった旧作から、戦況に合わせてラン中にビルドを組み立てる流れへ変更しました。</p>
        </article>
        </div>
        <div class="characteristic-heading">
        <div>
        <p class="eyebrow">BOMB CHARACTERISTICS</p>
        <h3>爆弾特性で、ランごとの個性を加える</h3>
        </div>
        <p>スクラップで解放し、出撃前にひとつ装備。装備中の特性はプレイヤーの表示レベル3・6・9…で段階的に成長します。</p>
        </div>
        <div class="characteristic-card-grid">${remakeCharacteristicCards.map(characteristic => `<article class="characteristic-card">
        <figure>
        <img src="../${imageRoot}bomb-crash-overdrive/characteristics/${characteristic.image}" alt="${characteristic.title}の解放・研究画面" loading="lazy">
        <figcaption>${characteristic.title} / 解放 ${characteristic.cost}</figcaption>
        </figure>
        <p>${characteristic.body}</p>${characteristic.note ? `<small class="characteristic-note">${characteristic.note}</small>` : ''}</article>`).join('')}</div>
        <p class="characteristic-intent">基礎強化は4項目に絞り、爆弾特性は解放コストとラン中の段階強化を通して、入手時の変化を感じられる役割にしています。</p>
        </section>` : '';
    const nezumitoriStoryMarkup = p.id === 'nezumitori' ? `<section class="nezumitori-story" aria-labelledby="nezumitori-story-title"><div class="section-heading"><div><p class="eyebrow">STORY &amp; OBJECTIVE</p><h2 id="nezumitori-story-title">迷い込んだ孤児院から、外の世界へ</h2></div><p>物語全体の設定と、デモで実際に遊べる目的を分けて紹介します。</p></div><div class="nezumitori-story-intro"><figure><img src="../${imageRoot}nezumitori/group-photo.png" alt="孤児院に集う少女たちと火の子" loading="lazy"></figure><div><span class="story-chip">STORY</span><h3>少女たちと、孤児院に残る火の子</h3><p>好奇心に導かれて孤児院へ迷い込んだ少女たち。そこで出会うのは、ずっと孤児院にひとりでいた火の子です。</p><p>部屋に灯るロウソクの火をたどり、少女たちは建物の秘密へ近づいていきます。火の子が彼女たちを外へ導く理由と、孤児院に隠された過去が物語の軸になります。</p></div></div><div class="nezumitori-goal"><div><span class="story-chip">PLAYABLE DEMO</span><h3>デモでは図書室の謎を解き、先へ進む</h3><p>現在のデモでは、職員室から図書室へ。散らばった本を正しい順番に戻し、次の部屋へ進む手がかりを得ることが目標です。</p></div><figure><img src="../${imageRoot}nezumitori/compose-ui-still.png" alt="図書室の本を正しい位置へ並べるパズル" loading="lazy"><figcaption>手がかりを集め、本の並びを完成させる</figcaption></figure></div><ol class="nezumitori-flow"><li><b>01</b><span>部屋を調べる</span><small>人物や家具を調べて情報を集める</small></li><li><b>02</b><span>手がかりをつなぐ</span><small>会話・メモ・アイテムから謎を読み解く</small></li><li><b>03</b><span>仕掛けを解く</span><small>本や肖像画など、部屋ごとの謎に挑む</small></li><li><b>04</b><span>次の場所へ</span><small>解決した謎を鍵に、探索範囲を広げる</small></li></ol><p class="notice">孤児院の過去やエンディング分岐は企画資料に記載された物語全体の構想です。公開デモで遊べる範囲とは異なります。</p></section>` : '';    const sourceDocumentMarkup = p.id === 'nezumitori' ? `<section class="source-document" aria-labelledby="source-document-title"><div class="section-heading"><div><p class="eyebrow">PROJECT OVERVIEW</p><h2 id="source-document-title">ゲーム概要資料</h2></div><a class="document-open-link" href="../assets/media/documents/ねずみとり-ゲーム概要.pdf" target="_blank" rel="noopener noreferrer">別タブで開く ↗</a></div><div class="document-viewer"><iframe src="../assets/media/documents/ねずみとり-ゲーム概要.pdf#view=FitH" title="ねずみとり ゲーム概要資料 PDF" loading="lazy"></iframe></div></section>` : '';
    const promoVideoMarkup = p.promoVideo ? `<section class="promo-video-section" aria-labelledby="promo-video-title"><div class="section-heading"><div><p class="eyebrow">PROMOTION VIDEO</p><h2 id="promo-video-title">作品紹介PV</h2></div><p>ゲームの世界観や雰囲気を映像で紹介します。</p></div><div class="promo-video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${p.promoVideo.youtube}" title="${p.promoVideo.caption}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div></section>` : '';
    const gameplayVideos = p.id === 'bomb-crash-overdrive' ? [...(p.gameplayClips || []), ...(p.gameplay ? [p.gameplay] : [])] : [...(p.gameplay ? [p.gameplay] : []), ...(p.gameplayClips || [])];
    const gameplayMarkup = gameplayVideos.length ? `<section class="gameplay-section" aria-labelledby="gameplay-title">
      <div class="section-heading">
        <div>
          <p class="eyebrow">GAMEPLAY</p>
          <h2 id="gameplay-title">プレイ動画</h2>
        </div>
        <p>${p.id === 'bomb-crash-overdrive' ? '旧作とリメイク版のプレイ映像を並べて紹介します。' : `${p.title}のルールや操作感をプレイ映像で確認できます。`}</p>
      </div>
      <div class="gameplay-video-grid">${gameplayVideos.map(renderGameplayVideo).join('')}</div>
    </section>` : '';
    const editorStories = p.id === 'kaomoji-clash' ? stories.filter(story => story.media.some(media => media.file)) : [];
    const editorMedia = editorStories.flatMap(story => story.media.filter(media => media.file));
    const editorMarkup = editorMedia.length ? `<section class="gameplay-section editor-recordings" aria-labelledby="editor-recordings-title">
      <div class="section-heading">
        <div><p class="eyebrow">UNITY CUSTOM EDITOR</p><h2 id="editor-recordings-title">カスタムエディター</h2></div>
        <p>ゲームプレイ画面とは分けて、Unity Editorでデータを設定する操作記録を紹介します。</p>
      </div>
      <div class="gameplay-video-grid">${editorMedia.map(renderMedia).join('')}</div>
    </section>` : '';
    const technicalMarkup = stories.length ? `${remakeComparisonMarkup}${remakeDesignMarkup}${remakeGrowthMarkup}<section class="tech-section" id="implementation" aria-labelledby="tech-section-title">
        <div class="section-heading">
        <div>
        <p class="eyebrow">IMPLEMENTATION</p>
        <h2 id="tech-section-title">実装の見どころ</h2>
        </div>
        <p>各カードでスクリーンショットや開発時の記録と、対応する実装を紹介します。</p>
        </div>
        <div class="tech-story-list">${stories.map((story, index) => `<article class="tech-story ${index % 2 ? 'is-reverse' : ''}">
        <div class="tech-story-copy">
        <p class="tech-story-index">TECHNICAL POINT ${String(index + 1).padStart(2, '0')}</p>
        <h3>${story.title}</h3>
        <p>${story.body}</p>${story.code && p.code ? `<details class="tech-code">
        <summary>関連コードを見る：${p.codeTitle}</summary>
        <pre class="code-frame">
        <code>${escapeCode(p.code)}</code>
        </pre>
        <p class="code-caption">${p.codeNote}</p>
        </details>` : ''}</div>
        <div class="tech-story-media ${story.media.length === 1 ? 'is-single' : ''}">${(p.id === 'kaomoji-clash' ? story.media.filter(media => !media.file) : story.media).map(renderMedia).join('')}</div>
        </article>`).join('')}</div>
        </section>` : '';
    host.innerHTML = `<div class="project-hero">
        <a class="back-link" href="../index.html#works">← 作品一覧へ戻る</a>
        <div class="project-heading">
        <div>
        <p class="eyebrow">${p.genre} / ${p.kind}</p>
        <h1>${p.title}</h1>
        </div>
        <div class="project-badges">${p.tech.map(t => `<span>${t}</span>`).join('')}</div>
        </div>
        <p class="project-lead">${p.summary}</p>${playLinksMarkup}
        <dl class="project-facts">
        <div class="project-fact">
        <dt>制作体制 / 担当</dt>
        <dd>${p.scale}<br>${p.role || '資料記載なし'}</dd>
        </div>
        <div class="project-fact">
        <dt>使用技術</dt>
        <dd>${p.tech.join(' / ')}</dd>
        </div>
        <div class="project-fact">
        <dt>開発期間</dt>
        <dd>${p.duration}</dd>
        </div>
        <div class="project-fact">
        <dt>工数</dt>
        <dd>資料記載なし</dd>
        </div>
        </dl>
        </div>
        <figure class="project-visual${p.id === 'nezumitori' ? ' project-visual--contain' : ''}">
        <img src="../${imageRoot + p.image}" alt="${p.alt}" fetchpriority="high">
        <figcaption>${p.alt}</figcaption>
        </figure>${promoVideoMarkup}${nezumitoriStoryMarkup}${sourceDocumentMarkup}${gameplayMarkup}<section class="story-grid">
        <div class="story-label">01 / 制作の背景</div>
        <div class="story-copy">
        <h2>企画の出発点</h2>
        <p>${p.origin}</p>
        <p class="notice">制作時の個人的な経緯ではなく、既存の企画・仕様・作品内容から確認できる狙いを整理しています。</p>
        </div>
        </section>${technicalMarkup}${editorMarkup}${characterImages.length ? `<section class="character-gallery"><div class="section-heading"><div><p class="eyebrow">CHARACTERS</p><h2>キャラクタービジュアル</h2></div><p>立ち絵全体が見えるよう、一覧で並べて紹介します。</p></div><div class="character-gallery-grid">${characterImages.map(image => `<figure><img src="../${imageRoot + image.image}" alt="${image.alt}" loading="lazy"><figcaption>${image.alt}</figcaption></figure>`).join('')}</div></section>` : ''}${extraGallery.length ? `<section class="project-gallery">
        <div class="section-heading">
        <div>
        <p class="eyebrow">MORE SCREENS</p>
        <h2>作品ビジュアル</h2>
        </div>
        </div>
        <div class="project-gallery-grid">${extraGallery.map(g => `<figure>
        <img src="../${imageRoot + g.image}" alt="${g.alt}" loading="lazy">
        <figcaption>${g.alt}</figcaption>
        </figure>`).join('')}</div>
        </section>` : ''}<section class="detail-sections">
        <article class="detail-block">
        <h2>ゲームの目的</h2>
        <p>${p.goal}</p>
        </article>
        <article class="detail-block">
        <h2>概要</h2>
        <p>${p.summary}</p>
        </article>
        <article class="detail-block">
        <h2>ゲームの流れ</h2>
        <ol>${p.process.map(step => `<li>${step}</li>`).join('')}</ol>
        </article>
        <article class="detail-block">
        <h2>反省点・次の改善</h2>
        <p>${p.reflection}</p>
        </article>
        </section>${resourceLinks.length ? `<section class="project-links">
        <h2>プレイ・ソース・資料</h2>
        <div class="project-link-list">${resourceLinks.map(link => `<a href="${link.url}" target="_blank" rel="noopener noreferrer">${link.label} <span aria-hidden="true">↗</span>
        </a>`).join('')}</div>
        </section>` : ''}<div class="project-end">
        <a href="../index.html#works">← ほかの作品を見る</a>
        <span class="notice">制作期間・工数は資料に記載がないため未記載です。</span>
        </div>`;
  }
}

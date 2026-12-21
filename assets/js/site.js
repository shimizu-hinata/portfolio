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
    summary: '顔文字パーツを組み替えて引っ張り、敵へ射出するトップダウンアクションを制作しました。パーツ構成は見た目と能力の両方に反映されます。',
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
    goal: '記号パーツで顔文字の見た目と能力を組み立て、Waveを突破して次のエリアへ挑む遊びを目指しました。',
    origin: '顔文字のパーツ選択を見た目だけで終わらせず、性能と戦略へ結び付ける企画です。パーツ収集・組み替え・再挑戦をひとつのプレイループとして構成しています。',
    process: [
      'エリアと難易度を選び、出撃条件を確かめてから戦闘に入れるようにしました。',
      'ドラッグ射出で敵と戦い、Waveを突破する流れを作りました。',
      '戦闘後にパーツや経験値を得て、次のビルドへつなげました。',
      'パーツ構成を変えて次の戦闘に挑み直せるようにしました。'
    ],
    experience: '選んだ記号が顔文字の姿と能力を変え、ビルドの違いを戦闘で試す面白さを体験してほしいです。',
    highlights: [
      { title: 'パーツ構成を4つの能力値へ反映', approach: 'KaomojiPartDataから装備部位ごとのレベル値を読み、Speed・Power・Guard・Staminaを合算します。未装備の部位は集計を飛ばし、パーツタグも別に数えます。', outcome: '顔文字のパーツを組み替えると、見た目だけでなく4能力とタグ由来のスキル条件が変わる構成です。' },
      { title: 'エリア・敵・パーツの設定をデータ化', approach: 'AreaDataや敵・記号パーツのScriptableObjectに個別設定を持たせ、対応するカスタムエディターから登録できるようにしています。', outcome: 'エリア条件や出現対象、パーツの数値をゲーム進行の処理から分けて調整でき、設定を再利用できます。' }
    ],
    scale: '個人制作',
    duration: '2ヵ月',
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
    summary: '3名のチームで企画・プログラミング・UI実装を担当し、凍結爆弾で敵を迎撃してWaveを生き残るアクションを制作しました。',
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
    goal: '敵の爆発カウントを読みながら迎撃対象を選び、Waveが進むほど厳しくなる戦場を生き延びる遊びを目指しました。',
    origin: '敵を倒すだけでなく、出現の組み合わせやWave進行そのものを遊びの変化にするため、設定データから戦闘を組み立てる構成にしました。',
    process: [
      'Waveごとに敵の出現候補や比率を設定できるようにしました。',
      '設定からそのWaveの出現内容を組み立てます。',
      'Wave進行と敵の抽選・生成を役割ごとの処理に分けました。',
      '爆弾で敵を迎撃し、次のWaveへ進む戦闘を用意しました。'
    ],
    experience: '敵の耐久だけでなく爆発までの残り時間も見て、限られた時間で誰を先に倒すか考える緊張を体験してほしいです。',
    highlights: [
      { title: 'Waveごとの敵構成をルールから生成', approach: 'EndlessWaveRuleに敵の登場Waveとピーク時の重みを登録し、WaveGeneratorが開始Waveからピークまでの出現重みを補間します。WaveManagerの進行処理とEnemySpawnControllerの抽選・生成も分けています。', outcome: '敵ごとの出現時期や比率をルールデータで調整でき、Waveが進むにつれて候補構成を変えられます。' },
      { title: 'スキル設定と効果素材を分離', approach: 'オトモスキルのクールタイム・コスト・発動前後のPrefab参照を設定アセットにまとめています。', outcome: 'スキルごとの数値や演出素材をInspectorで設定し、共通の発動処理から使える構成です。' }
    ],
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
    kind: 'チーム・リメイクは個人制作',
    type: 'personal',
    genre: 'ローグライクアクション',
    summary: '旧作の「カウントダウン付きの敵を爆弾で倒す」核を受け継ぎ、時間経過で戦場が変化するエンドレスサバイバルへ作り直しました。',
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
    goal: '敵ごとの残り時間を読み、爆弾の狙いとラン中のスキルを選びながら生き残るプレイを目指しました。',
    origin: 'Bomb Crashの遊びを再構成し、強化システムの導線や単調な戦闘の改善を目的とし個人制作として作り直しました。',
    process: [
      '敵ごとのカウントを見て、先に処理する相手を判断',
      '照準を合わせて爆弾を投げ、撃破し経験値とスコアを獲得',
      'レベルアップ時のスキル選択と、ホームでの爆弾強化を組み合わせ成長を実感'
    ],
    experience: '迫るカウントに応じて標的を切り替える判断と、出撃前・ラン中それぞれの成長選択を楽しんでほしいと思っています。',
    highlights: [
      { title: '残りカウントを敵の優先順位判断につなぐ', approach: '敵ごとに減るカウントダウンを戦闘中の判断材料にし、耐久値を削る対象を選ぶ遊びへ組み込みました。', outcome: '爆弾で敵を倒すだけでなく、爆発前にどの敵を処理するかが戦況を左右するループになっています。' },
      { title: '出撃前の強化とラン中の選択を分ける', approach: 'ホームではスクラップで爆弾の基礎性能・特性を育て、ラン中はレベルアップ時に候補からオトモスキルを選びます。', outcome: 'プレイをまたぐ成長と、その場の状況に合わせたビルド選択の両方を用意しています。' }
    ],
    scale: '個人制作でリメイク',
    duration: '旧作を含め5ヵ月'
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
    kind: '2名のチーム制作',
    type: 'team',
    genre: '脱出アドベンチャー',
    summary: '2名で制作した探索ゲームに、プログラミングとプランナー補佐として参加しました。部屋の調査、会話、アイテム、パズルをつなぐデモを用意しています。',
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
    goal: '職員室から図書室へ進み、散らばった本を正しい順番に戻してデモ用エンディングへ到達する探索体験を作りました。',
    origin: '人物や場所を調べて集めた手がかりが、最後の仕掛けにつながる探索の流れを作ることを目指しました。企画上の舞台と現在のデモ内容は異なるため、遊べる範囲を区別しています。',
    process: [
      '部屋の人や物を調べ、会話やアイテムから手がかりを集める流れにしました。',
      '手がかりをもとに次の場所へ進めるようにしました。',
      '図書室へ移動し、仕掛けに取り組む段階を用意しました。',
      '本を正しい順番に戻すとデモ用エンディングへ進む構成にしました。'
    ],
    experience: '部屋で得た手がかりが後の会話や仕掛けにつながり、観察と推理で次の道を開く感覚を体験してほしいです。',
    highlights: [
      { title: '調べる対象の共通条件を仕組みにまとめる', approach: 'IInteractとInteractに、利用可能状態・前提イベント・調べた後の状態を扱う共通処理をまとめています。', outcome: '部屋の人物やアイテムごとの個別イベントを、同じインタラクトの流れから実装できます。' },
      { title: 'パズルの正解時だけアイテムを消費', approach: 'レシピデータに必要な素材・正しい配置・順序条件を持たせ、全枠を埋めた後に判定します。', outcome: '順番が違うとやり直しになり、正解した場合だけ素材を消費して完成品をインベントリへ追加します。' },
      { title: '部屋移動後も調査状態を復元', approach: 'シーン名とHierarchy上の位置から対象を識別し、取得済み・イベント完了・非表示の状態をInteractStateStoreに保存します。', outcome: '同じ部屋へ戻ったときに、再取得できないアイテムや完了済みイベントの状態を引き継げます。' }
    ],
    scale: '2名制作（イラスト1名・プログラム1名）',
    duration: '8ヵ月'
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
    kind: '2名のチーム制作',
    type: 'team',
    genre: 'コマンドシミュレーション',
    summary: 'チーム制作のプロトタイプで、ロボットへのMove・Gather・Deposit命令を検査・実行する部分を作りました。公開されている実装範囲はチュートリアルまでです。',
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
    goal: '命令の順番を考えてロボットを動かし、資源を集めてチュートリアルの拠点目標を達成する体験を目指しました。',
    origin: 'キャラクターを直接動かす代わりに、作業手順を考えてロボットへ命令する遊びを形にしました。',
    process: [
      'プレイヤーがロボットを選んで作業を任せる形にしました。',
      'Move・Gather・Depositを並べて作業手順を組めるようにしました。',
      '入力内容を検査した後、命令を順番に実行する流れを用意しました。',
      '資源を運び、チュートリアルの拠点目標へつなぐところまでを試作しました。'
    ],
    experience: 'ロボットを直接動かす代わりに、作業の順番を考えて命令を組み立てるプログラミングの入口を体験してほしいです。',
    highlights: [
      { title: '命令を検査してから1行ずつ実行', approach: 'Move・Gather・Depositの命令や引数を登録済みの定義と照合し、検証結果を表示してから、実行側が各命令を順番に処理します。', outcome: 'ロボットへの操作を手順として並べて確認でき、各Move・Gather・Depositの完了後に次の命令へ進む流れになります。' },
      { title: '移動をWaypoint処理と局所回避に分ける', approach: '目的地までの直線上にWaypointを生成し、RobotMovementが順にたどります。進路の障害物はRaycastで検出し、回避方向を選びます。', outcome: '命令から目的地までの移動を段階的に実行できます。全体経路を探索する方式ではなく、直線経路と局所回避の組み合わせです。' }
    ],
    scale: '2名のチーム制作（イラスト1名・プログラム1名）',
    duration: '2ヵ月',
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
    kind: '2名のチーム制作',
    type: 'team',
    genre: 'タイミング対戦',
    summary: '指撃・カウンター・休息を選び、タイミング入力を攻撃結果へつなぐ1対1バトルを試作しました。',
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
    goal: '相手の行動と自分の状態を見て、指撃・カウンター・休息を選び分ける対戦を目指しました。',
    origin: '攻撃ボタンを連打するのではなく、行動選択とタイミング判定を戦闘の中心に置く試作として制作しました。',
    process: [
      '難易度を選んで対戦を始められるようにしました。',
      '指撃・カウンター・休息から行動を選べるようにしました。',
      'タイミング判定を攻撃ダメージへ反映しました。',
      'HPの変化と勝敗を確認して対戦を締めくくる流れにしました。'
    ],
    experience: '行動を選ぶだけでなく押すタイミングにも気を配り、読み合いの結果がダメージに変わる感覚を体験してほしいです。',
    highlights: [
      { title: 'タイミング判定を攻撃計算へ渡す', approach: '入力した瞬間にTimingBarの判定倍率を取得し、CombatCalculatorのダメージ計算へ渡します。カウンターは通常攻撃と別の計算処理にしています。', outcome: 'ボタンを押すタイミングが与えるダメージに反映され、カウンターも独立した行動として扱われます。' }
    ],
    scale: '2名のチーム制作（イラスト1名・プログラム1名）',
    duration: '2ヵ月'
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
    tech: [
      'Unity 6',
      'C#',
      'UI Toolkit',
      'ScriptableObject'
    ],
    image: 'absolute-color/cover.png',
    alt: 'AbsoluteColorのサムネイル',
    summary: '見本色にRGBスライダーで近づける全5ラウンドの色合わせゲームを作りました。回答色と見本色の差を判定と得点に反映します。',
    goal: '限られた時間の中で色を見比べ、RGBを調整して5ラウンドの得点を積み重ねる遊びを目指しました。',
    origin: '色を見て調整する操作を、時間制限とラウンド制のある短いゲームにまとめました。',
    process: [
      '毎ラウンド見本色を提示し、色合わせを始められるようにしました。',
      'R・G・Bを個別に調整して回答色を作る操作にしました。',
      '決定または時間切れで回答を採点する流れにしました。',
      '5ラウンド分の得点を最後にまとめて見られるようにしました。'
    ],
    experience: '色を目で見てRGBのつまみを動かし、結果をすぐ判定とスコアで確かめる試行錯誤を楽しんでほしいです。',
    highlights: [
      { title: '色差・判定・得点を一か所で計算', approach: '見本色と回答色のRGB各成分の絶対差を平均し、ResultDataで判定と得点を計算します。', outcome: '色の近さをラウンドごとの数値評価へ変換し、同じ結果データを各ラウンド表示と全ラウンドの合計表示に渡します。' },
      { title: '5ラウンドの進行を順番に制御', approach: 'GameManagerのコルーチンで入力時間、判定、ラウンド結果表示を順に進め、全ラウンド後に総合結果へ移ります。', outcome: '各ラウンドの回答と得点を追いながら、最後に5回分をまとめて確認できます。' }
    ],
    scale: '個人制作',
    duration: '1ヵ月',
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
    summary: '剣をドラッグして回転させてから投げる防衛アクションを作りました。引く方向と回転量が剣の軌道や攻撃間隔を変えます。',
    tech: [
      'Unity 6',
      'C#',
      'Input System',
      'UI Toolkit'
    ],
    image: 'sword-slicer/cover.png',
    alt: '超回転！ぶーめらんブレードのサムネイル',
    goal: '投げる方向と回転を調整して敵を倒し、防衛ラインを守り抜く遊びを目指しました。',
    origin: '剣を投げる入力を単なる方向指定にせず、ドラッグ中の回転も飛行と攻撃テンポへ反映する遊びを設計しました。',
    process: [
      '難易度と強化を選び、出撃前にプレイ条件を整えられるようにしました。',
      'ドラッグ方向と蓄積した回転量を入力として受け取ります。',
      '指を離すと剣が飛び、軌道に沿って敵を攻撃する動きにしました。',
      '撃破報酬を強化へつなぎ、ランの戦績を確認できるようにしました。'
    ],
    experience: '回転を大きくするか、投げる方向をどう取るかを自分で試し、剣の曲がり方と攻撃テンポを操る感覚を体験してほしいです。',
    highlights: [
      { title: 'ドラッグ中の回転を剣の飛行と攻撃間隔へ反映', approach: 'ドラッグ方向から投擲方向を決め、ドラッグ中に蓄積した回転量を飛行中のカーブと攻撃間隔の計算へ使います。攻撃間隔には下限を設けています。', outcome: 'プレイヤーの一度のドラッグ操作が、剣の飛び出す方向・軌道・連続攻撃のテンポに反映されます。' },
      { title: '敵の解放と抽選を時間・難易度データで制御', approach: '敵出現スケジュールを参照し、経過時間と難易度に応じて出現可能な敵を管理してから生成します。', outcome: '進行に応じて敵の種類が追加され、出現候補と撃破報酬・戦績更新を敵生成の流れに結び付けています。' }
    ],
    scale: '個人制作',
    duration: '1ヵ月'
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
    const playLinks = (p.links || []).filter(link => /プレイ|入手/.test(link.label));
    const resourceLinks = (p.links || []).filter(link => !/プレイ|入手/.test(link.label));
    const playLinksMarkup = playLinks.length ? `<nav class="project-play-links" aria-label="ゲームをプレイ・入手">${playLinks.map(link => `<a href="${link.url}" target="_blank" rel="noopener noreferrer">${link.label} <span aria-hidden="true">↗</span></a>`).join('')}</nav>` : '';
    const remakeComparisonMarkup = p.id === 'bomb-crash-overdrive' ? `<section class="remake-comparison" aria-labelledby="remake-comparison-title">
        <div class="section-heading">
        <div>
        <p class="eyebrow">REMAKE / BEFORE &amp; AFTER</p>
        <h2 id="remake-comparison-title">Bomb Crash（旧作）からBombCrash OverDrive(リメイク)へ</h2>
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
        <p class="remake-version-label">BOMB CRASH（旧作）</p>
        <h3>Waveを越えていく進行</h3>
        <p>Wave番号と進行ゲージで、ウェーブ制の進み具合を示します。敵ごとのカウントダウンもすでに存在していました。ただし、敵の種類は少なく単調でした。</p>
        </div>
        </article>
        <article class="remake-version">
        <figure>
        <img src="../${imageRoot}bomb-crash-overdrive/comparison-after.png" alt="BombCrash OverDrive。画面上部に経過時間とスコア、敵ごとに残りカウントが表示されている">
        <figcaption>リメイク / 経過時間 301.3秒</figcaption>
        </figure>
        <div>
        <p class="remake-version-label">BOMBCRASH OVERDRIVE（リメイク）</p>
        <h3>時間切れになる敵をさばく</h3>
        <p>敵のカウントダウンを戦闘の中心に置き、経過時間・スコアとあわせて状況を把握できる構成にしました。さらにラン中も強化できる仕組みにし、戦略性を高め単調さを減らしました。</p>
        </div>
        </article>
        </div>
        <div class="remake-notes">
        <article>
        <h3>変えた目的</h3>
        <p>単調な戦闘、複雑な強化システムだったためそれらを整理し、目的を高スコアを目指すものへと定め直し、直感的に操作できるような形に整えました。</p>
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
      { image: 'characteristic-time-rewind.png', title: 'タイムリワインド', cost: '1,500スクラップ', body: '確率で範囲内の敵のカウントを巻き戻し、時間切れまでの猶予を作ります。' },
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
    const editorStories = stories.filter(story => story.editor || (p.id === 'kaomoji-clash' && story.media.some(media => media.file)));
    const implementationStories = stories.filter(story => !editorStories.includes(story));
    const editorMarkup = editorStories.length ? `<section class="gameplay-section editor-recordings" aria-labelledby="editor-recordings-title">
      <div class="section-heading">
        <div><p class="eyebrow">UNITY CUSTOM EDITOR</p><h2 id="editor-recordings-title">カスタムエディター</h2></div>
        <p>${p.id === 'kaomoji-clash' ? 'エリア・敵・記号パーツを作成するツールと、その操作記録を紹介します。' : '敵の出現スケジュールを設定・予測するUnity Editorツールを紹介します。'}</p>
      </div>
      <div class="editor-recordings-grid">${editorStories.map(story => `<article class="editor-recording"><h3>${story.title}</h3><p>${story.body}</p><div class="editor-recording-media">${story.media.map(renderMedia).join('')}</div></article>`).join('')}</div>
    </section>` : '';
    const technicalMarkup = implementationStories.length ? `${remakeComparisonMarkup}${remakeDesignMarkup}${remakeGrowthMarkup}<section class="tech-section" id="implementation" aria-labelledby="tech-section-title">
        <div class="section-heading">
        <div>
        <p class="eyebrow">IMPLEMENTATION</p>
        <h2 id="tech-section-title">実装の見どころ</h2>
        </div>
        <p>各カードでスクリーンショットや開発時の記録と、対応する実装を紹介します。</p>
        </div>
        <div class="tech-story-list">${implementationStories.map((story, index) => `<article class="tech-story ${index % 2 ? 'is-reverse' : ''}">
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
        <div class="tech-story-media ${story.media.length === 1 ? 'is-single' : ''}">${story.media.map(renderMedia).join('')}</div>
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
        <section class="detail-sections">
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
        <h2>プレイヤーに体験してほしい要素</h2>
        <p>${p.experience}</p>
        </article>
        </section>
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
        </section>` : ''}${p.highlights?.length ? `<section class="project-highlights" aria-labelledby="project-highlights-title">
        <div class="section-heading"><div><p class="eyebrow">IMPLEMENTATION CHOICES</p><h2 id="project-highlights-title">工夫した点とその結果</h2></div><p>公開ソースや制作資料から確認できる実装上の工夫と、ゲーム内での働きを紹介します。</p></div>
        <div class="project-highlights-grid">${p.highlights.map((item, index) => `<article class="project-highlight"><p class="project-highlight-index">POINT ${String(index + 1).padStart(2, '0')}</p><h3>${item.title}</h3><p><strong>工夫：</strong>${item.approach}</p><p><strong>結果：</strong>${item.outcome}</p></article>`).join('')}</div>
        </section>` : ''}${resourceLinks.length ? `<section class="project-links">
        <h2>プレイ・ソース・資料</h2>
        <div class="project-link-list">${resourceLinks.map(link => `<a href="${link.url}" target="_blank" rel="noopener noreferrer">${link.label} <span aria-hidden="true">↗</span>
        </a>`).join('')}</div>
        </section>` : ''}<div class="project-end">
        <a href="../index.html#works">← ほかの作品を見る</a>
        <span class="notice">制作期間・工数は資料に記載がないため未記載です。</span>
        </div>`;
  }
}

const zoomableImages = [...document.querySelectorAll('main img')].filter(image => !image.closest('a'));
if (zoomableImages.length) {
  const imageLightbox = document.createElement('dialog');
  imageLightbox.className = 'image-lightbox';
  imageLightbox.setAttribute('aria-label', '画像の拡大表示');
  imageLightbox.innerHTML = '<form method="dialog"><button class="image-lightbox-close" aria-label="閉じる">閉じる ✕</button></form><figure><img alt=""><figcaption></figcaption></figure>';
  document.body.append(imageLightbox);
  const enlargedImage = imageLightbox.querySelector('img');
  const enlargedCaption = imageLightbox.querySelector('figcaption');
  zoomableImages.forEach(image => {
    image.classList.add('screenshot-zoomable');
    image.tabIndex = 0;
    image.setAttribute('role', 'button');
    image.setAttribute('aria-label', `${image.alt || '画像'}を拡大表示`);
  });
  const showImage = image => {
    enlargedImage.src = image.currentSrc || image.src;
    enlargedImage.alt = image.alt;
    enlargedCaption.textContent = image.closest('figure')?.querySelector('figcaption')?.textContent || image.alt;
    imageLightbox.showModal();
  };
  document.addEventListener('click', event => {
    const image = event.target.closest('img.screenshot-zoomable');
    if (image) showImage(image);
  });
  document.addEventListener('keydown', event => {
    const image = event.target.closest?.('img.screenshot-zoomable');
    if (image && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      showImage(image);
    }
  });
  imageLightbox.addEventListener('click', event => {
    if (event.target === imageLightbox) imageLightbox.close();
  });
}

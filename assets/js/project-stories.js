window.portfolioTechnicalStories = {
  'kaomoji-clash': [
    { title: '出撃前にエリア情報と顔文字の状態をまとめて確認', body: 'ホーム画面では文化圏レベル、平均敵レベル、顔文字密度、選択中の顔文字と4種の能力値を同時に表示します。プレイヤーが出撃前にエリアとビルドの条件を見比べられる画面です。', media: [{ image: 'kaomoji-clash/home-screen.png', caption: '選択エリアと顔文字の能力プレビュー' }] },
    { title: '装備パーツのレベルを4能力へ集計', body: '各部位のKaomojiPartDataからレベル別のSpeed・Power・Guard・Stamina値を取得して合算します。未装備の部位はスキップし、組み替えた構成を戦闘パラメーターへ反映します。部位タグも集計し、重なったタグ数を最大5段階のスキル条件へ渡します。', code: true, media: [{ image: 'kaomoji-clash/kaomoji-build.png', caption: '顔文字の部位へパーツを割り当てるビルド画面' }] },
    { title: '文化圏レベル1の出撃条件を表示', body: 'AreaInformationは選択したAreaDataから文化圏レベルを読み、平均敵レベルを算出して表示します。この画面ではレベル1・平均レベル2・顔文字密度0%が確認できます。', media: [{ image: 'kaomoji-clash/region-level-01.png', caption: 'レベル1のエリア情報（平均レベル2）' }] },
    { title: '文化圏レベル5の条件へ切り替え', body: '同じ選択UIで別レベルのAreaDataに切り替え、出現顔文字や平均レベルを更新します。ここでは文化圏レベル5・平均レベル13の条件を示しています。', media: [{ image: 'kaomoji-clash/region-level-05.png', caption: 'レベル5のエリア情報（平均レベル13）' }] },
    { title: 'ステージ進行と次の難易度をUIへ反映', body: 'StageProgressは敵の出現順に進行アイコンを配置し、難易度ごとに色を変えます。NextStageInfoは次のステージの難易度と平均レベルを表示します。', media: [{ image: 'kaomoji-clash/battle-map.png', caption: '進行状況と次ステージ情報の表示' }] },
    { title: 'タッチの引き方向・距離を射出へ反映', body: 'PlayerMovementはタッチ開始位置からのドラッグ量を制限し、短すぎる入力をキャンセルします。離した方向を射出方向、距離を速度へ反映し、敵との接触時にはBattleFlowManagerが遭遇演出を挟んで戦闘へ移します。', media: [{ image: 'kaomoji-clash/battle-impact.png', caption: '射出後に敵と接触して遭遇演出へ進む場面' }] },
    { title: '配置アイテムの価格と上限数を表示', body: 'ArenaItemDataはPrefab・価格・グレード別の最大使用回数を持ちます。配置中は合計価格と現在数／上限数を別のUIモジュールに更新します。', media: [{ image: 'kaomoji-clash/arena-object-placement.png', caption: 'アリーナアイテム選択と配置数の表示' }] },
    { title: '設置上限に達した状態を明示', body: '画面上部に設置数2/2と表示され、追加できない選択肢が無効状態になります。上限数と選択可能状態を同じ画面で確認できる設計です。', media: [{ image: 'kaomoji-clash/arena-object-limit.png', caption: '設置上限2個に達したアリーナビルド画面' }] },
    { title: '獲得記号・経験値・通貨を順番に表示', body: 'ResultUIControlは獲得パーツ、金額、経験値の表示をコルーチンで順番に進めます。報酬の種類ごとに表示処理を分け、クリア後に内容を追えるようにしています。', media: [{ image: 'kaomoji-clash/stage-clear.png', caption: 'クリア報酬と次の操作をまとめた結果画面' }] },
    { title: 'エリア設定をScriptableObjectとして管理', body: 'AreaDataCreatorでエリア名・文化圏レベル・敵候補・難易度別の出現数を設定し、出現内容のプレビューを確認してAreaDataを作成します。ゲーム進行のコードからエリアごとの設定を分けて管理できます。', media: [{ image: 'kaomoji-clash/AreaCreate_Editor.png', alt: 'エリア名、文化圏レベル、敵候補と難易度別の出現数を設定するエディター', caption: 'エリアごとの敵候補・難易度別出現数を設定するカスタムエディター' }, { file: 'kaomoji-clash-area-data.mp4', caption: 'AreaDataを設定する操作記録' }] },
    { title: '敵データベースから出現対象を管理', body: 'EnemyDataCreatorで敵の顔文字パーツ、MentalData、基礎能力、移動・行動タイミングを設定してEnemyDataを作成します。作成した敵データをエリアの候補へ登録し、出現対象として参照できます。', media: [{ image: 'kaomoji-clash/EnemyCreate_Editor.png', alt: '敵の顔文字パーツ、MentalData、基礎能力、移動設定と行動タイミングを設定するエディター', caption: '敵の顔文字構成と行動値を設定するカスタムエディター' }, { file: 'kaomoji-clash-enemy-data.mp4', caption: '敵データを登録する操作記録' }] },
    { title: '記号パーツを能力値データへ接続', body: 'KaomojiPartDataCreatorで部位・記号・ドロップ率を入力し、Speed・Power・Guard・Staminaの基準値と成長率からレベル別の能力を設定します。生成したパーツデータを顔文字の構成と能力計算に使います。', media: [{ image: 'kaomoji-clash/KaomojiPartCreate_Editor.png', alt: '記号パーツの部位、記号、成長率、4種類の能力値を設定するエディター', caption: '記号パーツの成長率と能力値を設定するカスタムエディター' }, { file: 'kaomoji-clash-symbol-data.mp4', caption: '記号パーツのデータを作成する操作記録' }] },
    { title: '現在の公開版はタッチ操作に限定', body: 'この画像は過去のPCクリック移動の試作記録です。現在のPlayerMovementはタッチ開始・移動・終了を読む実装で、PCクリック操作には対応していません。', media: [{ image: 'kaomoji-clash/pc-click-control.png', alt: 'PCクリック移動を試した旧画面', caption: '旧PC操作の試作画面。現行プレイ操作とは異なります。' }] }
  ],
  'bomb-crash': [
    { title: 'Wave番号から敵の出現構成を生成', body: 'WaveGeneratorはScriptableObjectの敵パターンを参照し、開始WaveからピークWaveまでの重みを補間します。Wave時間や出現間隔もルールから計算し、候補リストをEnemySpawnControllerへ渡します。', code: true, media: [{ image: 'bomb-crash/wave-spawn-settings.png', caption: 'Endless Waveの出現パターン設定' }] },
    { title: 'オトモスキルの設定値とPrefab参照を分離', body: 'Delay Pulseの設定アセットにクールタイム、コスト、発動前後のPrefabを割り当てています。スキルごとの値や演出素材をInspectorから調整できます。', media: [{ image: 'bomb-crash/skill-data-settings.png', caption: 'Delay PulseのScriptableObject設定' }] }
  ],
  'bomb-crash-overdrive': [
    { title: '敵ごとの残りカウントを見て処理順を判断', body: '敵は個別のカウントを持ち、0になる前に倒せないと敗北します。耐久値だけではなく残り時間も見る必要があり、敵の優先順位を判断する遊びの中心です。', media: [{ image: 'bomb-crash-overdrive/gameplay.gif', caption: '敵ごとの残りカウントが表示される戦闘' }] },
    { title: 'スクラップで爆弾の性能を強化', body: '製造速度・爆弾重量・凍結力・爆発範囲を、所持スクラップを使って強化します。UpgradeBombUIControllerは価格確認、スクラップ消費、レベル更新、表示更新をまとめて処理します。', media: [{ image: 'bomb-crash-overdrive/upgrade-screen.png', caption: 'スクラップを使う爆弾強化画面' }] },
    { title: 'レベルアップ時に3つからスキルを選択', body: '戦闘中のレベルアップでオトモスキル候補を提示し、プレイヤーが選択します。リロール回数も画面に出し、選択と引き直しの残数を明示します。', media: [{ image: 'bomb-crash-overdrive/companion-skill-select.png', caption: 'オトモスキル候補とリロール回数' }] },
    { title: '時間帯ごとの敵数と耐久倍率を試算', body: 'SpawnScheduleSOを入力にしたUnity Editor用ビジュアライザーです。時間区間ごとの推定スポーン数・出現間隔・耐久倍率を表示し、設定値の調整に使います。実プレイ結果ではなく設計用の予測表示です。', editor: true, media: [{ image: 'bomb-crash-overdrive/spawn-timeline-enemies.png', caption: '時間区間ごとの敵数・出現間隔・耐久倍率の予測' }] },
    { title: 'ボスの出現周期と耐久見込みを確認', body: '同じEditorツールでボスの予定時刻、召喚数、倍率適用後の耐久見込みを一覧化します。ボス間隔や成長係数を変えたときの影響を実装前に比較できます。', editor: true, media: [{ image: 'bomb-crash-overdrive/spawn-timeline-boss.png', caption: 'ボス出現ごとの召喚数と耐久見込み' }] },
    { title: '30秒単位のスポーン計画を表形式で追う', body: '敵候補、スポーン数、間隔、耐久倍率、到達レベルの目安を時間帯ごとに表示します。グラフで全体傾向を見た後、各区間の設定値を確認するための詳細表です。', editor: true, media: [{ image: 'bomb-crash-overdrive/spawn-timeline-table.png', caption: '時間帯ごとの敵出現スケジュール詳細' }] },
    { title: 'スキルの効果データと処理を分けて設定', body: 'Slow FieldのDataアセットから効果オブジェクトを参照し、クールタイム、持続時間、減速量、爆発範囲などを設定します。効果の処理と数値調整を分けた構成です。', media: [{ image: 'bomb-crash-overdrive/skill-data-example.png', caption: 'Slow Fieldの効果パラメーター設定' }] },
    { title: '敵編成・難易度上昇・ボス周期を一つの設定に集約', body: 'SpawnScheduleSOに敵データ、出現間隔の増減、耐久上昇、難易度変化間隔、ボスの出現周期を保持します。プレイ時間に応じた戦場の変化をInspectorから調整できます。', media: [{ image: 'bomb-crash-overdrive/spawn-schedule-settings.png', caption: 'SpawnScheduleSOの敵・成長・ボス設定' }] },
  ],
  nezumitori: [
    { title: 'レシピの要素をUI上の枠へ配置', body: 'ArrangementUIPanelはレシピデータから要素ボタンと配置先ボタンを用意します。選んだ素材と枠を記録し、必要素材が所持品にあるかを配置時にも確認します。', media: [{ image: 'nezumitori/compose-ui-still.png', caption: '素材を選び、合成枠へ配置するUI' }] },
    { title: '順序を検証してから素材を消費', body: '全枠が埋まるとCorrectPositionとRequireOrderを照合します。誤った順番なら配置を初期化してやり直せます。正解時だけ素材を消費し、完成品をインベントリへ追加します。', media: [{ image: 'nezumitori/compose-result-still.png', caption: 'レシピの完成判定と合成結果のUI' }] },
    { title: '条件を満たした調査から肖像画パズルを開く', body: 'SearchInteractObjectsは範囲内の対象が利用可能で、前提イベントを満たす場合だけ調査マークを表示します。肖像画パネルでは5枚の順序を正解配列と照合し、一致すると鍵を有効にしてイベント完了を記録します。', media: [{ image: 'nezumitori/portrait-puzzle-still.png', caption: '肖像画を並べる仕掛けのUI' }] }
  ],
  'algomate-colony': [
    { title: '入力した命令を実行前に検査', body: 'Move・Gather・Depositのコマンド名と引数をCommandHandlerで検証します。命令一覧はJSONから読み込み、知らない対象名や不正なDeposit引数を実行前に弾きます。', media: [{ image: 'algomate-colony/command-editor.png', caption: '複数の命令を入力するCommandEditor' }] },
    { title: '検証に通った入力を成功として表示', body: '入力欄に命令を並べて検査し、すべて有効なら成功状態を表示します。ここは検査結果で、ロボットの実行は別ボタンから開始します。', media: [{ image: 'algomate-colony/command-success.png', caption: '命令の検査に成功した表示' }] },
    { title: '不正な対象名を失敗として知らせる', body: '画面の例ではDepositの対象に未登録名を指定し、検査が失敗しています。無効なコマンド列を実行へ進めず、入力を直せるようにしています。', media: [{ image: 'algomate-colony/command-error.png', caption: '命令の検査に失敗した表示' }] },
    { title: 'Moveで目的地または対象物を指定', body: 'Moveの引数はlocationやrockなど、設定済みの移動対象から選びます。候補リストを命令仕様として表示し、自由入力の名前違いを防ぎます。', media: [{ image: 'algomate-colony/command-move.png', caption: 'Moveコマンドの説明と対象一覧' }] },
    { title: 'Gatherで採集対象を指定', body: 'Gatherはrock・tree・ironOreなどの登録済み資源を対象にします。対象名の検査をMoveと同じコマンド検証の流れに載せています。', media: [{ image: 'algomate-colony/command-gather.png', caption: 'Gatherコマンドの説明と資源一覧' }] },
    { title: 'Depositで資源名と数量を検証', body: 'Depositは資源名と整数の数量を受け取り、登録済み資源かどうかを確認します。画面説明にも倉庫にいる必要がある条件を表示しています。', media: [{ image: 'algomate-colony/command-deposit.png', caption: 'Depositコマンドの数量・対象条件' }] },
    { title: '拠点強化の必要素材と目標を同時に表示', body: '拠点画面ではレベルアップに必要な素材数と、現在の大目標・チュートリアル指示を一緒に表示します。条件を満たしていない素材は不足数として見分けられます。', media: [{ image: 'algomate-colony/location-panel.png', caption: '拠点レベルアップ条件とタスク表示' }] },
    { title: 'Waypointに沿って移動し、障害物を局所回避', body: 'PathfindingSystemは開始位置から目的地までを10点のWaypointに分け、RobotMovementが順にたどります。障害物を避けた全体経路探索ではなく直線経路の補間で、進路上の障害物にはRaycastで候補方向を選ぶ回避処理を加えています。', code: true, media: [{ file: 'algomate-colony-making.mp4', caption: '命令に応じてロボットが移動するデモ' }] },
    { title: 'チュートリアルの大目標と細目をデータ化', body: 'TutorialSOに大目標、表示位置、完了状態、複数の細目を持たせます。進行段階の文章や注目箇所をアセット側で編集できる構成です。', media: [{ image: 'algomate-colony/tutorial-custom-picture.png', caption: '大目標と細目を持つTutorialSO' }] },
    { title: '現在の目標と操作指示をゲーム内に表示', body: 'プレイ画面には拠点移動という大目標と、次に行うクリック操作を別段で表示します。TutorialSOに設定した段階をプレイヤーが追えるUIです。', media: [{ image: 'algomate-colony/tutorial-01.png', caption: 'ゲーム画面に表示されるチュートリアル指示' }] },
  ],
  'finger-dojo': [
    { title: '難易度・スキル設定から対戦相手を決定', body: 'タイトル画面で難易度とスキルを選び、選択データと敵Profileの難易度IDを照合してから戦闘シーンへ渡します。設定ミスを読み込み前に確認する流れです。', media: [{ image: 'finger-dojo/home-screen.png', caption: '難易度とスキルカスタムを選ぶタイトル画面' }] },
    { title: 'コマンドボタンを状態遷移へつなぐ', body: 'Attack・Counter・Refreshなどのボタン入力を各Commandクラスへ割り当て、PlayerStateControllerが行動状態を切り替えます。状態に応じてボタンの有効・無効も更新します。', media: [{ image: 'finger-dojo/battle-standby.png', caption: '戦闘待機中のコマンドUI' }] },
    { title: 'カウンターのダメージ倍率を通常攻撃と分離', body: 'CombatCalculatorはカウンター専用メソッドを持ち、攻撃力の0.25倍を相手のHP処理へ渡します。画面のCOUNTER演出は、この専用行動の発生を示します。', media: [{ image: 'finger-dojo/player-counter.png', caption: 'カウンターが成立した戦闘画面' }] },
    { title: 'QTEの判定倍率からダメージと演出を更新', body: 'PointerDown時にタイミングバーの判定値を取得し、CombatCalculatorへ渡します。判定テキストと攻撃値を表示した後、状態をIdleへ戻します。画像ではGREAT判定と30ダメージが表示されています。', media: [{ image: 'finger-dojo/player-staggered.png', alt: 'QTEでGREAT判定が出て30ダメージを与えた画面', caption: 'タイミング判定・攻撃値・判定バーの表示' }] },
    { title: '敵の回復量を時間経過でHPへ反映', body: 'EnemyHealth.Healingは回復量にdeltaTimeを掛けてHPへ加算し、最大HPを超えないようClampします。敵のRefresh行動とHP UIの変化を画面で確認できます。', media: [{ image: 'finger-dojo/enemy-healing.png', caption: '敵のRefresh行動中の画面' }] },
    { title: '攻撃・カウンター・回復を動画で確認', body: 'プレイヤーと敵の行動、QTE、HP変化を含む対戦の流れをまとめた動画です。個別の処理は各カードで説明しています。', media: [{ drive: '1LMfXinCZ1BvhaGgafi9iV30i4J2_bIfd', caption: 'FingerDojoのゲーム紹介動画' }] }
  ],
  'absolute-color': [
    { title: 'RGB各チャンネルの差からラウンド得点を算出', body: '見本色と回答色のR・G・Bそれぞれの絶対差を求め、その平均を色差として採点します。知覚上の色差ではなく、3チャンネルを同じ重みで扱う指標です。', code: true, media: [{ image: 'absolute-color/cover.png', alt: 'RGBスライダーを並べたAbsoluteColorの作品画像', caption: 'RGBチャンネルを調整するAbsoluteColorの作品画像' }] },
  ],
  'sword-slicer': [
  ]
};


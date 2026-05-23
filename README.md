# Mix Finder

Spotifyのプレイリストや再生履歴をもとに、DJ向けにBPM・キーで曲を探すためのプロトタイプです。

## できること

- プレイリスト、再生履歴、候補リストの切り替え
- 曲名、アーティスト、アルバム検索
- 初期状態ではプレイリスト内の全曲を表示
- BPMを60から200のスライダーで指定。左端まで振り切ると `-` になりBPM指定なし
- オプション内のクリックボタンで、全て / ±2 / ±4 / ±6 / ±8 / ±10 のBPM幅を指定
- キー選択が `-` の時はキー条件なし
- 基準BPMの半分/倍テンポの曲も含めたBPMマッチ
- A/B/C/D/E/F/Gの音名表記で完全一致または近いキーを表示
- おすすめ順、BPM近い順、キー近い順、最近聴いた順のソート
- ジャケット風アイコン表示
- アプリ内候補リスト作成とSpotify共有導線

## Spotify連携の注意

Spotify Web APIでは、2024年11月27日以降の新規アプリや開発モードの一部アプリで、Audio Features / Audio Analysisへのアクセスが制限されています。BPMやキーをSpotifyだけから取得できない可能性が高いため、本番化では次のどちらかが現実的です。

1. Spotifyからはプレイリスト、再生履歴、曲名、アーティスト、アルバム画像、URIを取得する
2. BPMとキーは、ユーザー編集、CSVインポート、または別の音楽解析/メタデータサービスから補完する

候補リストをSpotifyに共有する機能は、Spotifyのプレイリスト作成APIに接続すれば実装できます。

## 次に作ると良いもの

- Spotify OAuthログイン
- プレイリスト一覧と最近再生した曲の読み込み
- BPM/キーの編集UIとCSVインポート
- 候補リストの保存
- Spotifyプレイリスト作成
- キー表記をCamelot / Open Key / 音名で切り替える設定

## 再生履歴ZIPの取り込み

Spotifyの拡張再生履歴ZIPから、曲名、アーティスト、アルバム、Spotify URIだけを抽出できます。IPアドレスや端末情報などはアプリ用データに含めません。

```sh
node tools/import-spotify-history.mjs /path/to/my_spotify_data.zip spotify-history-data.js
```

生成された `spotify-history-data.js` は、再生履歴タブに追加されます。BPM/キーが未取得の曲は `-` と表示されます。

公開用のGitHubリポジトリには個人の再生履歴を入れないでください。ローカルで使う個人データは `spotify-history-data.private.js` のような名前で保存し、公開しない運用にします。

## BPM/キー補完

`BPM/キー取得` ボタンからGetSongBPM APIキーを入力すると、表示中の未取得曲を曲名＋アーティストで検索して、BPM/キーを補完します。取得結果はブラウザのローカル保存にキャッシュされます。

本番化する場合は、APIキーをブラウザに置かず、サーバー側の小さな中継API経由にするのが安全です。

ローカルで安全に試す場合:

```sh
GETSONGBPM_API_KEY=your_key_here node server.mjs
```

そのあと `http://127.0.0.1:4173` を開いて、再生履歴タブで `BPM/キー取得` を押します。

## GitHub Pagesで公開

GetSongBPMのバックリンクURLとして使う場合は、GitHub Pagesなどで公開されたURLが必要です。`file://` や `localhost` は外部から見えないため使えません。

1. GitHubで `mix-finder` などの公開リポジトリを作成
2. このフォルダをpush
3. GitHubのリポジトリ設定で Pages を有効化
4. Source を `Deploy from a branch`、branch を `main`、folder を `/ (root)` にする

公開URLは通常この形になります。

```text
https://<github-username>.github.io/mix-finder/
```

画面左下に `BPM/key data by GetSongBPM` のリンクが表示されるので、その公開URLをGetSongBPMのバックリンクURLとして使えます。

## キー表記と判定

画面には `A` や `C` のように、major/minorを分けない音名表記を出します。内部ではDJ向けの互換判定のためCamelotの対応関係を保持しています。

同じ音名が最も安全な候補です。「近いキーも含める」を有効にした場合は、5度圏で隣り合う音名を互換キーとして扱います。例: `A` なら `D` と `E` を近いキーとして表示します。

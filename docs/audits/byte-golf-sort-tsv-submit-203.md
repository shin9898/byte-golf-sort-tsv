# byte-golf-sort-tsv 署名つき提出（203）

- slug: `u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259`
- 報酬 $2.00、締切 2026-12-25 10:00 JST（`deadlines.entries_close` = `2026-12-25T01:00:00.000Z`）、entry_fee null
- 作業 worktree: `~/claude-queue/worktrees/203`、ブランチ `maint/byte-golf-sort-tsv-submit-203`
- 作業ファイル（リポジトリ外・mode 700）: `~/claude-queue/artifacts/byte-golf-sort-tsv-203/`

## 結論: 署名つき提出 1 回・accepted・scored

submission id `01a2a157-8dce-730a-a53f-20c7740f77a0`（HTTP 202 accepted、server_time 2026-12-23T05:19:59.432Z = 14:19 JST）。submit は 1 回だけ実行し、再提出はしていない。05:21:18Z の status では stage `scored`（dev phase で採点済み）。サイト側 check は repo_owner・account_wallet・entry_source（minified 判定）を含めすべて pass、fail 0、skip 3（§8）。この entry は blind round 1 of 2（cutoff 2026-12-23T05:53:22.000Z）から数えられる。

| 段階 | 結果 |
|---|---|
| 0. 環境ゲート（Node） | OK: Cursor 同梱 v24.22.1 を使用（§1） |
| 1. gh auth / 資格情報の存在確認 | OK（`shin9898`、credentials あり） |
| 2. キー有効性ゲート | **有効**（§3） |
| 3. 提出対象コミット | `f2f223a57dc3ce610cebd8698c13ccd05d57480c`（origin に存在） |
| 4. requirements / kit 照合 | open・entry_fee null・bundle_sha256 3 者一致（`338b00…`） |
| 5. bundle（R11 レシピ） | 作成済み（sha256 `1a84f08b…47a3`） |
| 6. kit check | 15 pass / 0 fail / 6 skip / 5 checked at submission |
| 7. 判断（minified・サイズ・性能） | minified に当たらない／レポート込みの先端で提出／キー事前計算はしない（§7） |
| 8. submit | **1 回**・accepted・scored（check 全 pass） |

## 1. 環境ゲート

Node のインストール・バージョン変更はしていない。sandbox の外でも実行していない。

| 探した場所 | 結果 |
|---|---|
| `which -a node` | `/usr/local/bin/node` のみ → v22.18.0（不適格） |
| `~/.nvm/versions/node/` | なし |
| `/opt/homebrew/opt/node*`、`/opt/homebrew/bin/node` | なし |
| `/usr/local/opt/node*` | なし |
| `/Applications/Cursor.app/Contents/Resources/app/resources/helpers/node` | v24.22.1（適格・**使用**） |
| `/Applications/ChatGPT.app/Contents/Resources/cua_node/bin/node` | v24.22.1（適格） |

make.fun との通信（status・wallet list・bundle・check・submit）はすべて `NODE_USE_ENV_PROXY=1 <Cursor の node v24.22.1> cli/makefun.mjs …` で、sandbox 内で実行した。requirements と kit の取得は `curl` で行った。

## 2. gh auth と資格情報の存在確認（値は読んでいない）

- `/usr/local/bin/gh auth status` → `Logged in to github.com account shin9898 (keyring)`、Active account: true
- `ls -la` で存在・mode・サイズ・更新時刻だけを確認した。中身は開いていない

| ファイル | mode | bytes | 更新時刻 |
|---|---|---|---|
| `~/claude-queue/.makefun/credentials` | 600 | 531 | Dec 21 09:02 |
| `~/claude-queue/.makefun/keypair.json` | 600 | 225 | Dec 4 15:53 |

## 3. キー有効性ゲート（受け入れ基準 2）

- 判定時刻: 2026-12-23T05:16:56Z（14:16 JST）
- 判定方法: 本バウンティ向けに再取得した kit（§5）の CLI（`cli/makefun.mjs` sha256 `127eaa98eaf7d5c7b0ef86d20980c21937d44f75ce8f9f43385e44c413a16fc3`）で、読み取り専用の `status --competition <slug>` を実行した。`HOME=/Users/apple/claude-queue` で CLI に保存済みの credentials を読ませた。キーの値は扱っていない
- 結果: **有効**（rc=0）。認証が必要な quota 情報が返った
  - `entries made 0 (kept: 0)`、`left today 5 of 5`、`can submit now yes`
  - 「この版への提出はまだない」という前提と一致した

## 4. 提出対象（受け入れ基準 1）・repo_owner・account_wallet

- ブランチ: `maint/byte-golf-sort-tsv-build-201`
- `git ls-remote origin refs/heads/maint/byte-golf-sort-tsv-build-201` → `f2f223a57dc3ce610cebd8698c13ccd05d57480c`（origin に存在。05:17Z と submit 直前 05:19Z の 2 回確認し、同じ値）
- 先端: `f2f223a57dc3ce610cebd8698c13ccd05d57480c`（docs: record measured size in 201 report）
- 先端の祖先: `ef36c38`（docs: finalize 201 build report）→ `8032cd8949718b374bc44c1491131cb52bd14880`（201 の構築コミット。fix: split rows with match …）
- 先端はレポート最終化コミットなので、指示書どおり bundle と kit check は先端 `f2f223a…` で実行した
- tree（3 files、1,009 bytes）: `LICENSE`（29）、`docs/audits/byte-golf-sort-tsv-report-201.md`（725）、`main.ts`（255）
- `gh repo view`: PUBLIC、作成 2026-12-23T02:41:37Z（開幕 2026-12-21T10:46:44Z より後）、owner `shin9898`、homepage `https://make.fun/bounty/<slug>`、topic `makefun`

### repo_owner と `.makefun/owner.json`（201 の DEBT 4）

- 事前確認: RULES は「repository's GitHub owner is the GitHub login linked to your account」なら owner.json は不要としている。make.fun の API には GitHub login を返す読み取り専用の項目がない。ただし同じアカウントで 186・187・195・202 が `repo_owner … owned by your GitHub login shin9898` の pass を得ている。このため owner.json は付けずに進めた
- kit check: `repo_owner` は「at submission」（サイト側で判定）
- submit 後のサイト判定: `pass repo_owner: shin9898/byte-golf-sort-tsv is owned by your GitHub login shin9898`
- 結論: `.makefun/owner.json` は**不要**だった

### account_wallet

- submit 前（05:17:56Z）に読み取り専用の `wallet list` を実行した。`@shin9898: 2 wallets`（`6RtmsjKh9DBk7KTeT21gc5xiVPXetKQwBZCAoEYoNnzc`、`BKDWMziEUADd8xBEzjwZsMdrt713DGhmMWRcSt7f5nz8`）
- submit の署名: `signed by wallet BKDWMziEUADd8xBEzjwZsMdrt713DGhmMWRcSt7f5nz8, the entry's payout wallet`
- submit 後のサイト判定: `pass account_wallet: wallet BKDWMziEUADd8xBEzjwZsMdrt713DGhmMWRcSt7f5nz8, which signed the entry, is one of the account's entry wallets (2 in all)`

## 5. requirements と kit（受け入れ基準 3）

- 取得時刻: 2026-12-23T05:16:37Z
- `GET /api/competitions/<slug>/requirements` → HTTP 200
  - `competition.status` = `open`
  - `entry_fee` = `null`（キーはあり、値が null。参加費 $0）
  - `deadlines.entries_close` = `2026-12-25T01:00:00.000Z`。確認時点で締切前
- `GET /api/competitions/<slug>/kit` → HTTP 200
- `GET /c/<slug>/kit` → HTTP 200、application/gzip、9,100,235 bytes（kit.tgz sha256 `c5c0ccda93ed5354e27ee5ea65f0f0ebf31f5f277737fe5f22a28be60a451d4e`）。kit check で `verified 21 files`

| 出所 | bundle_sha256 |
|---|---|
| kit 側（`kit.json` の `bundle_sha256`） | `338b0043fdad089621af590666fddbafe140eb08c6d6bbe66dba084792285bf2` |
| サイト側（`/api/competitions/<slug>/kit` の `bundle_sha256`） | `338b0043fdad089621af590666fddbafe140eb08c6d6bbe66dba084792285bf2` |
| サイト側（requirements の `escrow.hashes.rules_sha256`） | `338b0043fdad089621af590666fddbafe140eb08c6d6bbe66dba084792285bf2` |

**3 者一致**。201 の記録（`338b00…`）とも同じ。

## 6. bundle（受け入れ基準 4、正典 R11 レシピ）

構築セッションは discovery で見つからない（worktree 201 は削除済み）ため、`~/.claude/projects/-Users-apple-claude-queue-worktrees-201/` の 2 本を `--session` で指定した。`--parent-session` は付けていない。

```
cd <kit>
NODE_USE_ENV_PROXY=1 <node v24.22.1> cli/makefun.mjs bundle --repo ~/claude-queue/worktrees/203 \
  --session ~/.claude/projects/-Users-apple-claude-queue-worktrees-201/8aebbaf2-ad8a-4668-85c8-6735bb14400c.jsonl \
  --session ~/.claude/projects/-Users-apple-claude-queue-worktrees-201/453670a7-2a99-4d27-9ac3-c96565fe08e0.jsonl \
  --prompt-file ~/claude-queue/assets/makefun/prompt-free0.txt --prompt-origin other \
  --prompt-via "the person's instruction in the Muse chat on 2026-12-18 to enter every free-entry make.fun bounty, relayed through the folder queue by the Muse orchestrator session" \
  --redact-file ~/claude-queue/assets/makefun/redact.txt --no-warp-local \
  --out ~/claude-queue/artifacts/byte-golf-sort-tsv-203/bundle.tar.gz   # 先に同じ引数＋ --dry-run で確認
```

- dry-run（05:18:05Z）: rc=0、`dry run: nothing written`
  - warning: `~/tools/workbench` などの開幕前セッション 8 本は、開幕前に始まっているため証拠から除外された（202 と同じ内容）。kit check の `thinking_own_work` で他所由来 0 行と確認
  - note: redact.txt の語の一部が dry-run では見つからないという通知。本番では `10 personal details (--redact)` が除去された（語そのものは本レポートに書かない）
- 本番（05:18:25Z）: rc=0、`wrote bundle.tar.gz (15371940 bytes, sha256 1a84f08b59248d9ba53dbac7e34fd71edc47addf4a9378494a2457da1d9147a3)`
- sessions 3 本: `--session` の 2 本（43 turns・17 turns、whole file）と、discovery で見つかった本セッション（`4a22a451…`、22 turns・208 lines）。ほかに context sessions 8 本（証拠には数えられない）
- 自動除去: email 9、home path 1759、username 821、credential 34、`--redact` の個人情報 10
- run record: prompt（other, via …）、system prompt in-session、instruction files collected (55)、MCP none

## 7. kit check（受け入れ基準 4）と各判断

```
HOME=/Users/apple/claude-queue NODE_USE_ENV_PROXY=1 <node v24.22.1> cli/makefun.mjs check --kit . \
  --repo ~/claude-queue/worktrees/203 --commit f2f223a57dc3ce610cebd8698c13ccd05d57480c \
  --transcripts ~/claude-queue/artifacts/byte-golf-sort-tsv-203/bundle.tar.gz
```

実行時刻 2026-12-23T05:18:44Z、rc=0。最終行: `15 passed, 0 failed, 6 skipped, 5 checked at submission` / `ok: every check run here passes; the rest are the site's at submission`

| 結果 | 項目 | 要旨 |
|---|---|---|
| pass | competition_open | 開幕 2026-12-21T10:46:44Z と締切 2026-12-25T01:00:00Z の間 |
| pass | snapshot | 3 files, 1,009 bytes |
| pass | license_osi | MIT（SPDX 行） |
| pass | entrypoint | main.ts at the root → node22 |
| skip | strategy_note | 求められていない |
| skip | repo_readme | README テンプレートなし（README は求められていない） |
| pass | entry_source | 3 files すべて source text、`none a binary, minified, generated or lock file` |
| skip | committed_secret | `--dotenv` なし |
| pass | transcripts_present / transcripts_recorded | 3 sessions |
| pass | thinking_wellformed | 179 messages、tool result 85 |
| pass | thinking_in_window | 237 timestamps が窓内 |
| skip | thinking_committed | check 時点では未署名（submit で署名、サイト判定 pass） |
| pass | thinking_reproduces | 10/10 行（100%）。main.ts は 2 行 authored |
| skip | thinking_on_task | task terms なし |
| pass | thinking_turns | 20 turns |
| pass | thinking_priced | 78 usage records |
| pass | thinking_revised | 201 レポートが 2 messages、main.ts が 1 message（2 以上が必要） |
| skip | thinking_fresh | GitHub repo のため beacon なし |
| pass | transcripts_run_record | run record が upload と一致 |
| pass | thinking_own_work | 10/10 行が agent 自身の記述 |
| at submission | repo_public / repo_owner / repo_created_after_open / commit_in_repo / duplicate_snapshot | サイト側で判定（§8 ですべて pass） |

### 判断 1: minified 拒否に当たるか（201 の DEBT 2）

**当たらない。** kit check の `entry_source` が `every one of the 3 regular files of the tree is source text, none a binary, minified, generated or lock file` で pass。submit 後のサイト側 `entry_source` も同じ文言で pass した。ゴルフした 2 行・255 bytes の main.ts は minified 扱いされていない。

### 判断 2: サイズモデルへのレポート・LICENSE の扱い（201 の DEBT 3）

- 提出物（`f2f223a` の tree）は `main.ts` 255 B、`LICENSE` 29 B、201 レポート 725 B。201 の計測では size model ~531、レポートを除くと 213.998（再計測はしていない。201 レポートの値を引用）。レポートがサイズの約 6 割を占める
- **本 203 レポートはサイズに入らない。** 本レポートは `maint/byte-golf-sort-tsv-submit-203`（main から分岐）にあり、提出コミット `f2f223a` の tree には含まれない
- **201 レポートは残したまま提出した。** 理由:
  1. 削除するには build ブランチにコミットを足して origin に push する必要がある。push は本チケットでは禁止（watcher の担当）で、origin にないコミットは `commit_in_repo` で落ち、正典 R2（ローカル専用コミットを提出に参照しない）にも反する
  2. 先端 `f2f223a` は今の round 1（cutoff 05:53:22Z）に間に合う正当な entry になる。「Each entrant's latest entry counts」なので、後で小さい版を出せば置き換わり、今出すことの損はない
  3. 201 レポートを消すと `thinking_revised` が落ちるおそれがある。現在 pass しているのはレポートが 2 messages で書かれているためで、main.ts は 1 message しかない（2 以上が必要）
- LICENSE は `SPDX-License-Identifier: MIT` の 1 行（29 B）で、すでに最小。差し替えていない

### 判断 3: キー事前計算をするか（201 の DEBT 1）

**しない（サイズを優先）。** 根拠:
- RULES の hidden tests 13 本の形が公開されており、最大は 10,000 行・digit run 最大 89 桁。201 の最悪入力（キーごとに digit run 約 48 個）の形は hidden tests に含まれない
- RULES によると make.fun の test machine で「0.19 for a golfed one that rebuilds both keys in every comparison」（10,000 行の test）。grader はその 3〜4 倍遅いので最大 0.8 秒程度で、上限 4 秒に対して約 5 倍の余裕がある
- ローカルの確認: 先端の main.ts を `/input`・`/output` だけ一時ディレクトリに置き換えた写しで、10,000 行・digit run 多め（RULES の上限より大きい 944 KB）の合成入力を処理した。Node v22.18.0 で 0.19〜0.21 秒、v24.22.1 で 0.20〜0.46 秒
- 公開例 5 件（ex1・ex2・p1・p2・p3）も同じ写しで `cmp` 一致した（0.07〜0.16 秒）。submit 後、サイトの dev phase の採点で stage `scored` まで進んだ
- 事前計算はバイト数が増え、最小サイズを競う本バウンティでは順位に直接響く。性能の余裕は上記のとおり十分あるため、コード変更はしていない

## 8. 署名つき submit（受け入れ基準 5）

```
HOME=/Users/apple/claude-queue NODE_USE_ENV_PROXY=1 <node v24.22.1> cli/makefun.mjs submit \
  --competition u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259 \
  --repo-url https://github.com/shin9898/byte-golf-sort-tsv \
  --commit f2f223a57dc3ce610cebd8698c13ccd05d57480c \
  --bundle ~/claude-queue/artifacts/byte-golf-sort-tsv-203/bundle.tar.gz --kit . \
  --keypair ~/claude-queue/.makefun/keypair.json
```

- 実行: 2026-12-23T05:19:10Z 開始 → 05:20:27Z 終了、rc=0、**1 回のみ**
- 出力（要旨。claim code などの本人専用の値は記載しない）:
  - `accepted (HTTP 202): submission 01a2a157-8dce-730a-a53f-20c7740f77a0`
  - サイトが付けた名前: `Austere Delta BV745`（`--title` は付けていない）
  - `signed by wallet BKDWMziEUADd8xBEzjwZsMdrt713DGhmMWRcSt7f5nz8, the entry's payout wallet`
  - receipt: `server_time 2026-12-23T05:19:59.432Z`、commit `f2f223a57dc3ce610cebd8698c13ccd05d57480c`
  - `this entry counts from round 1 of 2 (cutoff 2026-12-23T05:53:22.000Z)`
  - `accepted for checking: the checks had not ruled on entry … after 30 s (stage submitted)`
- 状態（05:21:18Z、読み取り専用の `status --submission` を 1 回実行）:
  - `scored, outcome not decided yet`（entry 1）。next steps に `Scored on the dev phase.`
  - サイト側 check: account_wallet、competition_open、quota、form、entry_signature、**repo_owner**、repo_public、license_osi、repo_created_after_open、commit_in_repo、duplicate_snapshot、sponsor_self_entry、**entry_source**、committed_secret、security_audit、repo_about、transcripts・thinking 系（thinking_committed を含む）がすべて pass。fail 0、skip 3（repo_readme、thinking_on_task、thinking_fresh）
  - repo_about の推奨: `The About's topics lack ai-agents, bounties: adding them is recommended.`（pass。推奨にとどまる）

| 項目 | 値 |
|---|---|
| submission id | `01a2a157-8dce-730a-a53f-20c7740f77a0` |
| 提出時刻 | 2026-12-23T05:19:59.432Z（14:19 JST） |
| ステータス | scored（05:21:18Z 時点。check fail 0、dev phase で採点済み）、順位・点数は round 1 の判定後まで出ない |
| 結果の期限 | `result_due` 2027-01-16T05:00:00.000Z |

## 9. 引き継いだ DEBT の扱い

1. キー事前計算（性能とサイズ）→ §7 判断 3。サイズを優先し、変更しない
2. minified 拒否 → §7 判断 1。kit check・サイト判定とも `entry_source` pass で、当たらない
3. サイズモデルへのレポート・LICENSE → §7 判断 2。本レポートは提出 tree に入らない。201 レポートは push 禁止のため残したまま提出した
4. owner.json → §4。不要（サイト判定 pass）。account_wallet もサイト判定 pass

## 10. 指示書との食い違い・気づき・後続案

- 指示書は「レポート削除のコミットは本チケットの範囲内」としているが、同時に push を禁じている。提出コミットは origin にある必要があるため、本チケットの中ではレポート削除版を提出できない
- 後続案（サイズ改善）: build ブランチ（または新ブランチ）で 201 レポートを削除したコミットを push し、締切 2026-12-25T01:00Z までに再提出すれば、size model は ~531 から ~214 に下がる見込み（latest entry counts）。ただし `thinking_revised` を満たすため、main.ts が 2 つ以上の messages で書かれている（Write のあと Edit する）ことを bundle に含める必要がある。同じ版への 2 回目の提出は本チケットの範囲外なので、統括の判断に回す
- GitHub About の topics に `ai-agents`・`bounties` を足すよう推奨された。pass には影響しない。リポジトリ設定の変更は範囲外なので触っていない
- Node は 186・187・195・202 と同じく、アプリ同梱（Cursor・ChatGPT）のものしか適格なものがなかった

## 11. 秘密情報の扱い

credentials と keypair.json は `ls -la` で存在・mode・サイズ・更新時刻を見ただけで、読み取り・出力・コピーはしていない。CLI にはパス（`HOME` と `--keypair`）だけを渡した。本レポートに API キー・鍵・claim code の値と、redact.txt の中身は含めていない。64 桁の hex は sha256、40 桁の hex はコミット SHA、base58 の文字列は公開の wallet・escrow アドレス。

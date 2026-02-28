# Firebase Analytics: GA4 & BigQuery Configuration Guide

このデモアプリで収集したデータを BigQuery で確認するための設定手順です。

## 1. Google Analytics 4 (GA4) でのリアルタイム検証
アプリから送信されたイベントを即座に確認するには「DebugView」を使用します。

1. **Firebase Console** (https://console.firebase.google.com/) を開く
2. 左メニューの **プロジェクトの概要 > Analytics > DebugView** を選択
3. アプリをローカルで起動し、ボタンをクリックすると、数秒〜数十秒でブラウザ上の操作が DebugView に表示されます。

> [!TIP]
> **User Properties について**:
> `setUserProperties` で設定した値（`user_tier` など）も DebugView の「ユーザープロパティ」タブで確認できます。

## 2. BigQuery エクスポートの有効化
Firebase Analytics のデータを自動的に BigQuery へ転送する設定です。

1. **Firebase Console** の左下にある ⚙️ (**プロジェクトの設定**) > **統合** を開く
2. **BigQuery** カードの「管理」または「リンク」をクリック
3. **Google Analytics** のトグルを ON にする
4. 「設定を表示」をクリックし、以下の設定を推奨します：
   - **データのエクスポート**: ON
   - **頻度**: 「毎日」および「ストリーミング」（ストリーミングを有効にすると数分〜数時間で BigQuery に反映されます）

## 3. BigQuery でのデータ確認
エクスポートが開始されると、BigQuery コンソールに `analytics_<PROPERTY_ID>` というデータセットが作成されます。

- **`events_YYYYMMDD`**: 1日分の確定したデータ
- **`events_intraday_YYYYMMDD`**: ストリーミングで届いた本日の動的なデータ

### クエリ例 (CTAクリックの集計)
```sql
SELECT
  event_name,
  (SELECT value.string_value FROM UNNEST(event_params) WHERE key = 'button_name') as button_name,
  count(*) as count
FROM
  `your-project.analytics_123456789.events_intraday_*`
WHERE
  event_name = 'cta_click'
GROUP BY 1, 2
```

## app_property と web_property について
GA4 は「アプリ」と「ウェブ」のデータを同じスキーマで統合して管理します。
モバイルアプリ特有の `app_instance_id` などは自動付与されますが、今回 Web で実装したように `setUserProperties` を使うことで、プラットフォームを問わず任意の属性（プロパティ）を BigQuery まで届けることができます。

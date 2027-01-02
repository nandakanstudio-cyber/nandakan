(function () {
  "use strict";

  const apps = window.EVERYDAY_APPS || [];
  const introductions = window.EVERYDAY_INTRODUCTIONS || [];
  const site = window.EVERYDAY_SITE || {};
  const scriptUrl = new URL(document.querySelector('script[src*="main.js"]').src);
  const rootUrl = new URL("../../", scriptUrl);
  const body = document.body;
  const page = body.dataset.page || "home";
  const slug = body.dataset.slug || "";

  const url = (path) => new URL(path.replace(/^\//, ""), rootUrl).href;
  const favicon = document.createElement("link");
  favicon.rel = "icon";
  favicon.type = "image/svg+xml";
  favicon.href = url("assets/images/favicon.svg");
  document.head.appendChild(favicon);
  const appBySlug = (value) => apps.find((app) => app.slug === value);
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);

  function navCurrent(section) {
    if (page === "home" && section === "home") return ' aria-current="page"';
    if ((page === "apps" || page === "app") && section === "apps") return ' aria-current="page"';
    if (page === "profile" && section === "profile") return ' aria-current="page"';
    if (page === "contact" && section === "contact") return ' aria-current="page"';
    if ((page === "support" || page === "support-detail" || page === "account-deletion") && section === "support") return ' aria-current="page"';
    if ((page === "privacy" || page === "privacy-detail") && section === "privacy") return ' aria-current="page"';
    if ((page === "terms" || page === "terms-detail") && section === "terms") return ' aria-current="page"';
    return "";
  }

  function renderHeader() {
    return `
      <header class="site-header">
        <div class="container header-inner">
          <a class="brand" href="${url("")}" aria-label="なんだかん ホーム">
            <span class="brand-mark" aria-hidden="true">N</span>
            <span>なんだかん</span>
          </a>
          <button class="menu-button" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="メニューを開く"><span></span></button>
          <nav class="nav" id="site-nav" aria-label="メインナビゲーション">
            <a href="${url("apps/")}"${navCurrent("apps")}>アプリ</a>
            <a href="${url("support/")}"${navCurrent("support")}>サポート</a>
            <a href="${url("profile/")}"${navCurrent("profile")}>プロフィール</a>
            <a href="${url("contact/")}"${navCurrent("contact")}>おはなし</a>
          </nav>
        </div>
      </header>`;
  }

  function renderFooter() {
    return `
      <footer class="site-footer">
        <div class="container footer-inner">
          <div class="footer-brand">
            <div class="footer-brand-mark" aria-hidden="true">N</div>
            <span>なんだかん</span>
          </div>
          <div class="footer-links">
            <a href="${url("support/")}">サポート</a>
            <a href="${url("privacy/")}">プライバシー</a>
            <a href="${url("terms/")}">利用規約</a>
            <a href="${url("contact/")}">おはなし</a>
          </div>
          <span class="copyright">© 2026 NANDAKAN</span>
        </div>
      </footer>`;
  }

  function appIcon(app, large) {
    if (app.icon) {
      return `<img class="app-icon image ${large ? "large" : ""}" src="${url(app.icon)}" alt="" aria-hidden="true">`;
    }
    return `<div class="app-icon ${app.color}${large ? " large" : ""}" aria-hidden="true">${escapeHtml(app.mark)}</div>`;
  }

  function appCard(app) {
    return `
      <a class="app-card reveal" href="${url(`apps/${app.slug}/`)}">
        ${appIcon(app)}
        <h3>${escapeHtml(app.name)}</h3>
        <p>${escapeHtml(app.category)}</p>
        <span class="card-arrow" aria-hidden="true">くわしく →</span>
      </a>`;
  }

  function breadcrumbs(items) {
    return `<div class="breadcrumbs">${items.map((item, index) => {
      const separator = index ? " / " : "";
      return separator + (item.href ? `<a href="${url(item.href)}">${escapeHtml(item.label)}</a>` : escapeHtml(item.label));
    }).join("")}</div>`;
  }

  function renderMarquee() {
    const items = apps.map((app) => `<span>${escapeHtml(app.name)}</span><em>✦</em>`).join("");
    return `
      <div class="marquee" aria-hidden="true">
        <div class="marquee-track">${items}${items}</div>
      </div>`;
  }

  function renderHomescreen() {
    return `
      <div class="homescreen" aria-label="開発中のアプリ">
        ${apps.map((app) => `
          <a class="hs-app" href="${url(`apps/${app.slug}/`)}">
            ${appIcon(app)}
            <span>${escapeHtml(app.name)}</span>
          </a>`).join("")}
        <div class="hs-dock"><i></i>NOW DEVELOPING — ${String(apps.length).padStart(2, "0")} APPS<i></i></div>
      </div>`;
  }

  function renderHome() {
    return `
      <main>
        <section class="hero">
          <div class="container hero-grid">
            <div>
              <div class="hero-eyebrow">NANDAKAN — INDIE iOS APPS</div>
              <h1>なんだか、<br>べんり。</h1>
              <p class="hero-copy">くらしのすきまの「なんだかな〜」を、ちいさなアプリでまるっと解決。本業のかたわら、家族と自分のためにコツコツつくっています。</p>
              <div class="button-row">
                <a class="button on-blue" href="${url("apps/")}">アプリをのぞく →</a>
                <a class="button ghost-blue" href="${url("profile/")}">つくってるひと</a>
              </div>
            </div>
            ${renderHomescreen()}
          </div>
          ${renderMarquee()}
        </section>

        <section class="section">
          <div class="container">
            <div class="section-heading reveal">
              <div class="page-label">APPS — ${String(apps.length).padStart(2, "0")}</div>
              <h2>つくったアプリ</h2>
              <p>どれも「自分が使いたいから」つくった、ちいさくて素直なアプリたちです。</p>
            </div>
            <div class="app-grid">${apps.map(appCard).join("")}</div>
          </div>
        </section>

        <section class="section" style="padding-top:0">
          <div class="container">
            <div class="values-band reveal">
              <h3>つくるときに大事にしていること</h3>
              <div class="values-grid">
                <div class="value-item"><span class="value-dot" style="background:var(--coral)"></span><p>ひとつの「めんどう」だけを、まっすぐ解く。</p></div>
                <div class="value-item"><span class="value-dot" style="background:var(--green)"></span><p>説明書がいらないくらい、やさしくする。</p></div>
                <div class="value-item"><span class="value-dot" style="background:var(--blue)"></span><p>毎日ひらいても、ちょっとうれしい。</p></div>
              </div>
            </div>

            <div class="operator-card reveal">
              <div>
                <div class="page-label">OPERATOR</div>
                <h3>運営・お問い合わせ</h3>
                <p>運営者名：${escapeHtml(site.developer)}<br>お問い合わせ：<a href="mailto:${escapeHtml(site.email)}">${escapeHtml(site.email)}</a></p>
              </div>
              <a class="button primary" href="${url("support/")}">アプリサポート</a>
            </div>
          </div>
        </section>
      </main>`;
  }

  function renderApps() {
    // This app already has standalone production pages; keep their existing URLs.
    const listedApps = [...apps, {
      slug: "tottecloud", name: "撮ってクラウド", mark: "PHOTO", color: "blue",
      detailPath: "tottecloud/", storeUrl: "https://apps.apple.com/jp/app/id6815161304", icon: "assets/images/home-v31/tottecloud.svg",
      description: "アプリで撮った写真を、指定したGoogle Driveフォルダへ。用途に合わせて、撮影後の自動送信と、写真を選んで送信する方法を使い分けられます。",
      status: "公開中"
    }, ...introductions];
    const count = String(listedApps.length).padStart(2, "0");
    return `
      <main>
        <section class="page-hero">
          <div class="container">
            <div class="page-label">APPS — ${count}</div>
            <h1>アプリ一覧</h1>
            <p>どれも「自分が使いたいから」つくった、ちいさくて素直なアプリたちです。</p>
          </div>
        </section>
        <section class="section" style="padding-top:56px">
          <div class="container">
            <div class="app-list">
              ${listedApps.map((app) => `
                <div class="app-list-card reveal">
                  ${appIcon(app, true)}
                  <div class="app-list-info">
                    <h3>${escapeHtml(app.name)}</h3>
                    <p>${escapeHtml(app.description)}</p>
                    <p class="app-list-status">${escapeHtml(app.status)}</p>
                  </div>
                  <a class="button primary" href="${url(app.detailPath || `apps/${app.slug}/`)}">詳細を見る</a>
                  ${app.status === "公開中" && app.storeUrl ? `<a class="button" href="${escapeHtml(app.storeUrl)}">App Store</a>` : ""}
                </div>`).join("")}
            </div>
          </div>
        </section>
      </main>`;
  }

  function renderProfile() {
    return `
      <main>
        <section class="page-hero">
          <div class="container">
            <div class="page-label">PROFILE</div>
            <h1>つくってるひと</h1>
          </div>
        </section>
        <section class="section" style="padding-top:56px">
          <div class="container">
            <div class="profile-hero-card reveal">
              <div class="profile-avatar" aria-hidden="true">N</div>
              <div>
                <h2>なんだかん</h2>
                <p>本業のかたわら、自分と家族のために小さなiOSアプリをつくっている個人開発者です。「あったらいいな」を、ひとつずつ形にしています。</p>
              </div>
            </div>

            <div class="stats-grid">
              <div class="stat-card reveal">
                <div class="stat-number" style="color:var(--cobalt)">${apps.length}</div>
                <div class="stat-label">公開・開発中のアプリ</div>
              </div>
              <div class="stat-card reveal">
                <div class="stat-number" style="color:var(--green)">Swift</div>
                <div class="stat-label">使っている言語</div>
              </div>
              <div class="stat-card reveal">
                <div class="stat-number" style="color:var(--coral)">2026—</div>
                <div class="stat-label">活動年</div>
              </div>
            </div>

            <div class="values-band reveal">
              <h3>つくるときに大事にしていること</h3>
              <div class="values-grid">
                <div class="value-item"><span class="value-dot" style="background:var(--coral)"></span><p>ひとつの「めんどう」だけを、まっすぐ解く。</p></div>
                <div class="value-item"><span class="value-dot" style="background:var(--green)"></span><p>説明書がいらないくらい、やさしくする。</p></div>
                <div class="value-item"><span class="value-dot" style="background:var(--blue)"></span><p>毎日ひらいても、ちょっとうれしい。</p></div>
              </div>
            </div>
          </div>
        </section>
      </main>`;
  }

  function appRelatedNavigation(app, links) {
    const items = [[`apps/${app.slug}/`, "アプリの紹介"], ...links];
    return `<nav class="legal-links" aria-label="アプリの関連情報">
      ${items.map(([path, label]) => `<a class="button" href="${url(path)}">${escapeHtml(label)}</a>`).join("")}
    </nav>`;
  }

  function renderAppDetail(app) {
    if (!app) return renderNotFound();
    const released = app.status === "公開中" && Boolean(app.storeUrl);
    const features = app.detailFeatures ?? app.highlights.map(title => ({ title }));
    return `
      <main>
        <section class="detail-hero"><div class="container">
          ${breadcrumbs([{ label: "Home", href: "" }, { label: "アプリ", href: "apps/" }, { label: app.name }])}
          <div class="detail-layout">
            ${appIcon(app)}
            <div class="detail-copy">
              <span class="status">${escapeHtml(app.status)}</span>
              <h1>${escapeHtml(app.name)}</h1>
              <p class="category">${escapeHtml(app.category)} · ${escapeHtml(app.device || "iPhone向け")}</p>
              <p class="lead">${escapeHtml(app.description)}</p>
              ${released ? `<div class="button-row detail-cta"><a class="button primary" href="${escapeHtml(app.storeUrl)}">App Storeでダウンロード</a></div>` : ""}
              ${apps.includes(app) ? `<div class="legal-links">
                <a class="button" href="${url(`privacy/${app.slug}/`)}">プライバシーポリシー</a>
                <a class="button" href="${url(`terms/${app.slug}/`)}">利用規約</a>
                <a class="button" href="${url(`support/${app.slug}/`)}">サポート</a>
                ${app.hasAccount ? `<a class="button" href="${url(`account-deletion/${app.slug}/`)}">データ削除</a>` : ""}
              </div>` : ""}
            </div>
          </div>
        </div></section>
        <section class="section" style="padding:64px 0"><div class="container">
          <div class="section-heading reveal">
            <h2>${released ? "主な特徴" : "構想している使い方"}</h2>
          </div>
          <div class="feature-grid">
            ${features.map(({ title, description }) => `<div class="feature reveal">
              <h3>${escapeHtml(title)}</h3>
              ${description ? `<p>${escapeHtml(description)}</p>` : ""}
            </div>`).join("")}
          </div>
        </div></section>
        ${released ? "" : `<section style="padding:0 0 96px"><div class="container">
          <div class="cta-panel reveal"><div><h2>現在、開発を進めています</h2><p>開発中の内容を紹介しています。</p></div><a class="button on-blue" href="${escapeHtml(url("apps/"))}">アプリ一覧へ</a></div>
        </div></section>`}
      </main>`;
  }

  function renderDirectory(kind) {
    const isPrivacy = kind === "privacy";
    const title = isPrivacy ? "プライバシーポリシー" : "利用規約";
    const description = isPrivacy
      ? "アプリ内の情報の取り扱いは、各アプリの個別ページをご覧ください。このウェブサイトのアクセス解析についても以下でご案内します。"
      : "各アプリをご利用いただく際の条件をご案内します。";
    return `
      <main>
        <section class="page-hero"><div class="container">
          ${breadcrumbs([{ label: "Home", href: "" }, { label: title }])}
          <div class="page-label">${isPrivacy ? "PRIVACY" : "TERMS"}</div>
          <h1>${title}</h1><p>${description}</p>
        </div></section>
        ${isPrivacy ? `<article class="container legal" id="website-analytics">
          <section><h2>このウェブサイトのアクセス解析</h2>
          <p>NANDAKANは、このウェブサイトの使いやすさやアプリ紹介を改善するため、Google LLCのGoogle Analyticsを利用します。訪問者が「許可する」を選んだ場合にのみGoogleの解析タグを読み込み、Cookieを使用します。「許可しない」を選んでもサイトをご利用いただけます。</p>
          <p>解析対象は閲覧ページ、参照元サイト、閲覧に伴う利用状況、App Storeへのリンク操作と対象アプリです。Googleは通信に伴うIPアドレス、ブラウザ・端末等の情報を処理します。お問い合わせの入力内容、氏名、メールアドレス、URLのクエリ文字列やフラグメントを解析イベントに含めません。参照元はサイトのオリジンのみを送信し、広告向け機能やGoogleシグナルは利用しません。</p>
          <p>解析の選択はこのブラウザに180日間保存します。画面左下の「アクセス解析の設定」からいつでも変更できます。許可を取り消すと、このサイトが設定した解析Cookieを削除し、ページを再読み込みして以後の解析を停止します。ブラウザの保存が制限される場合、選択はそのページでのみ有効です。すでに送信したデータは、この操作で遡って削除されるものではありません。</p>
          <p>Googleによる情報の取り扱いは、<a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Googleのプライバシーポリシー</a>および<a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">Googleのサービスを使用するサイトやアプリから収集した情報の利用</a>をご確認ください。お問い合わせは<a href="mailto:${escapeHtml(site.email)}">${escapeHtml(site.email)}</a>へお寄せください。</p>
          <p class="legal-meta">このウェブサイトのアクセス解析に関する最終更新日：2026年10月2日</p></section>
        </article>` : ""}
        <section><div class="container directory">
          ${apps.map((app) => `<a class="directory-item" href="${url(`${kind}/${app.slug}/`)}"><div><strong>${escapeHtml(app.name)}</strong><span>${title}を読む</span></div><span class="directory-arrow" aria-hidden="true">→</span></a>`).join("")}${isPrivacy ? `
          <a class="directory-item" href="${url("privacy/tottecloud/")}"><div><strong>撮ってクラウド</strong><span>プライバシーポリシーを読む</span></div><span class="directory-arrow" aria-hidden="true">→</span></a>` : ""}
        </div></section>
      </main>`;
  }

  function privacySections(app) {
    if (app.slug === "fuufu-todo") {
      return [
        ["はじめに", "<p>NANDAKANは、夫婦TODOを提供するため、次のように情報を取り扱います。</p>"],
        ["取り扱う情報と目的",
          `<p>Appleでのログインでは、Appleの認証サービスとGoogleのFirebase Authenticationを利用します。アカウントの識別情報と、利用者が入力したニックネーム、家庭の名前、参加・招待の情報を、ログイン、共有相手の確認、不正利用の防止に使います。</p><p>タスク名、メモ、担当、予定・完了・履歴、「ありがとう」などの気持ちと添えたメッセージ、利用者設定は、保存・同期・表示に使います。共有する内容は、同じ共有に参加している相手に表示されます。通知を使う場合は、通知設定や端末への配信に必要な識別情報を使います。</p>
          <p>「利用状況の共有」に同意した場合、GoogleのFirebase Analyticsで操作の種類などを集計し、アプリの改善に役立てます。選択はアプリの設定から変更できます。</p>
          <p>無料版では、Googleの広告配信サービス「Google AdMob」で画面下に広告を表示します。広告の配信・効果測定・不正防止のため、GoogleがIPアドレスから推定されるおおよその位置、広告の表示・タップなどの情報を取得します。iOSのトラッキング要求（ATT）を許可した場合に限り、Googleが端末の広告識別子（IDFA）を取得し、パーソナライズ広告に利用することがあります。許可しない場合、この広告識別子を使ったトラッキングは行いません。無料版では広告が表示されることがあります。選択はiOSの「設定」→「プライバシーとセキュリティ」→「トラッキング」から変更できます。EEA・英国などでは、Googleの同意管理画面（UMP）で選択できます。詳しくは<a href="https://policies.google.com/technologies/partner-sites">Googleによる情報の取り扱い</a>をご覧ください。</p>
          <p>「夫婦TODO Pro」の購入はAppleのApp Storeで処理されます。NANDAKANはお支払い情報を受け取りません。購入状態の確認にはAppleのStoreKitを使います。</p>
          <p>サービスの維持や障害対応には、必要な範囲で技術的な情報（クラッシュや動作の情報など）を取り扱います。</p>`],
        ["保存先と保持", "<p>共有データはGoogleのFirebase（Cloud Firestoreの東京リージョン）に保存します。一部の下書きや表示用データは端末にも保存されます。認証・通知などではAppleやGoogleのサービスが情報を処理します。機能提供や問い合わせ対応、安全管理、法令への対応に必要な範囲で保持します。</p><p>サービスの維持や安全管理に使う運用ログの保持は30日、必須の監査ログは400日の設定です。退会後もログが保持期間中に残ることがあります。定期バックアップの作成は現在設定していません。</p>"],
        ["アカウントとデータを削除する", "<p>「設定」→「共有とアカウント」→「アカウント削除前に内容を確認」から削除を申請できます。処理が完了するとアカウント、本人のプロフィールや端末登録などを削除します。相手が残る場合は共有記録を相手に引き継ぎ、記録に書いた本文も残ります。最後の1人が退会する場合は、確認した共有記録も削除対象です。</p>"],
        ["お問い合わせ", "<p>情報の取り扱いや削除については、<a href=\"mailto:nandakan.studio@gmail.com\">nandakan.studio@gmail.com</a> までご連絡ください。重要な変更はこのページなどでお知らせします。</p>"]
      ];
    }
    if (app.slug === "fuufu-ringi") {
      return [
        ["1. 事業者名・対象アプリ", `<p>事業者名（開発者名）：${escapeHtml(site.developer)}<br>対象アプリ：${escapeHtml(app.name)}</p>`],
        ["2. 取得する情報", "<p>本アプリは、サービス提供に必要な範囲で、次の情報を取り扱います。</p><ul><li>Firebase Authenticationが発行する匿名のユーザーID</li><li>利用者がアプリ内で入力する表示名（任意の呼称）</li><li>夫婦ルームの識別子、参加情報および招待に関する情報</li><li>利用者が入力した申請、コメント、承認状況、作成・更新日時等のコンテンツ</li><li>プッシュ通知の配信に必要な端末識別子（FCM登録トークン）、通知設定およびトークン更新日時</li><li>夫婦稟議 Proの購入・復元に必要なApple署名付き取引情報（商品ID、取引ID、購入日時等）、アプリ取得情報、必要に応じた端末の確認に使う情報</li><li>広告の表示・計測・不正防止に必要な端末情報、IPアドレス、広告識別子、広告への反応、診断情報およびおおよその位置情報</li><li>同意管理画面で選択したプライバシー設定</li><li>お問い合わせ時に利用者が自ら提供する氏名、メールアドレス、対象アプリ、お問い合わせ種別および本文</li></ul><p>アプリの利用登録では、実名、住所、電話番号およびメールアドレスを求めません。お問い合わせ情報は回答およびサポートのためにのみ利用します。本アプリは端末の位置情報権限を要求せず、GPS等による正確な位置情報を独自に取得しません。</p>"],
        ["3. 端末の機能と権限", "<ul><li><strong>カメラ：</strong>招待用QRコードを読み取る場合にのみ使用します。撮影画像を保存またはサーバーへ送信しません。</li><li><strong>カレンダー：</strong>利用者が選択した予定を端末のカレンダーへ追加する場合にのみ使用します。</li><li><strong>通知：</strong>利用者が許可した場合に、Firebase Cloud MessagingおよびApple Push Notification serviceを通じた申請作成・審査結果・コメントのリモート通知と、承認希望日のリマインダー等のローカル通知を表示します。通知はアプリまたは端末の設定から無効にできます。</li></ul>"],
        ["4. 利用目的", "<ul><li>匿名認証、夫婦ルームへの参加およびデータ同期</li><li>申請、承認、コメント等の本アプリ機能の提供</li><li>夫婦稟議 Proの購入確認、権利付与および不正利用の防止</li><li>広告の表示、効果測定および不正利用の防止</li><li>利用者の同意状況に応じた広告配信</li><li>不具合調査、品質改善およびお問い合わせ対応</li></ul>"],
        ["5. 利用する外部サービス", '<p>本アプリは、Google LLCが提供する次のサービスを利用します。</p><ul><li><strong>Firebase Authentication：</strong>匿名ユーザーの認証</li><li><strong>Cloud Firestore：</strong>夫婦ルーム、表示名、申請、コメント等のデータ保存・同期</li><li><strong>Cloud Functions for Firebase：</strong>アカウント削除、申請・審査・コメント、Pro権利の検証および通知処理</li><li><strong>Firebase Cloud Messaging：</strong>プッシュ通知の配信</li><li><strong>Google AdMob：</strong>広告の配信・計測・不正防止</li><li><strong>User Messaging Platform（UMP）：</strong>広告に関する同意の取得・管理</li></ul><p>各サービスで取り扱われる情報は、<a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Googleのプライバシーポリシー</a>および各サービスの規定に従って管理されます。</p><p>また、Apple Inc.が提供するApple Push Notification serviceを通知配信に、StoreKitを通じたApp Storeのアプリ内課金機能を夫婦稟議 Proの購入・復元・権利確認に利用します。共有ルーム向けのPro権利を確認する場合、Appleが署名した取引情報やアプリ取得情報を当方のCloud Functionsへ送信し、購入の権利を検証します。以前の購入を確認する際は、必要に応じてAppleの取引履歴と端末の確認に使う情報も照合します。</p><p>確認済みの購入をアカウントに結び付け、同じ購入の二重登録を防ぐため、元の取引IDと取引環境から作成した照合用ハッシュを、アプリの認証ユーザーID（UID）と関連付けて保存します。新規購入の照合用に発行したトークンもUIDごとに保存します。この照合記録には、Apple署名付き取引情報の原文や元の取引IDそのものは保存しません。決済情報はAppleが管理し、当方はクレジットカード情報等を取得しません。</p><p>本サイトのお問い合わせフォームにはFormspree, Inc.のフォーム送信サービスを利用します。入力した氏名、メールアドレス、対象アプリ、お問い合わせ種別および本文は、問い合わせメールの配信、不正送信の防止およびサービス運用に必要な範囲で同社へ送信されます。詳しくは<a href="https://formspree.io/legal/privacy-policy/" target="_blank" rel="noopener noreferrer">Formspreeのプライバシーポリシー</a>をご確認ください。</p>'],
        ["6. 広告とトラッキング", "<p>本アプリはGoogle AdMobを利用して広告を表示します。地域や設定に応じて、UMPによる同意画面を表示する場合があります。広告識別子（IDFA）を利用する場合は、AppleのApp Tracking Transparencyの許可を事前に求め、利用者が許可しない限りIDFAを利用したトラッキングは行いません。利用者はアプリ内のプライバシー設定から、利用可能な場合に同意内容を見直せます。</p>"],
        ["7. 第三者提供", "<p>法令に基づく場合を除き、利用者の同意なく個人情報を第三者へ販売または提供しません。ただし、本ポリシーに記載した外部サービスへの送信は、機能提供、広告配信および不正防止に必要な範囲で行われます。</p>"],
        ["8. 保存期間と削除", "<p>取得した情報は、利用目的に必要な期間または法令上必要な期間保存します。アプリ内の設定画面からアカウントと関連データの削除を実行できます。</p><ul><li>Firebase Authenticationの匿名アカウントを削除し、利用者設定、FCM登録トークン、月別利用回数およびルーム参加履歴も削除します。利用者本人の下書き申請は削除します。</li><li>利用者が夫婦ルームの最後の参加者である場合は、夫婦ルームとその申請・コメントを削除します。</li><li>もう一方の参加者が残る場合、共有済みの申請・審査履歴・コメントは会話と履歴の整合性のため保持します。ただし、削除する利用者のUIDを削除または固定の匿名値へ置き換え、コメントの表示名を「削除済みユーザー」へ置き換えます。もう一方の利用者のアカウントや投稿は削除しません。</li><li>削除処理の重複実行を防ぐための削除制御記録として匿名UIDと処理状態を正常完了後7日間に限り保持し、その後自動削除します。</li><li>購入照合記録がある場合、アカウント削除時に記録から認証ユーザーID（UID）との関連付けを外し、アカウント別の購入照合トークンを削除します。同じ購入の二重登録を防ぐため、照合用ハッシュと関連付けを解除した状態の記録を保持します。</li></ul><p>アプリ内の「購入を復元」から端末上の購入を確認できます。退会前の購入と共有ルーム向けのPro権利の紐付けは、退会後に作った別のアカウントへ自動では引き継がれません。</p><p>アプリを利用できない場合の削除相談は、下記お問い合わせ先へご連絡ください。</p>"],
        ["9. 安全管理", "<p>情報への不正アクセス、漏えい、改ざんまたは滅失を防ぐため、Firebaseの認証およびアクセス制御を含む合理的な安全管理措置を講じます。</p>"],
        ["10. お問い合わせ先", `<p>本ポリシー、データの取り扱いまたは削除に関するお問い合わせは、<a href="${url("contact/")}">お問い合わせフォーム</a>または <a href="mailto:${escapeHtml(site.email)}">${escapeHtml(site.email)}</a> からご連絡ください。フォームで提供された情報は、お問い合わせへの回答およびサポートのために利用します。</p>`],
        ["11. 改定について", "<p>法令、機能または利用サービスの変更に応じて、本ポリシーを改定する場合があります。重要な変更がある場合は、本ページその他適切な方法でお知らせします。</p>"]
      ];
    }

    return [
      ["1. 事業者名・対象アプリ", `<p>事業者名（開発者名）：${escapeHtml(site.developer)}<br>対象アプリ：${escapeHtml(app.name)}</p>`],
      ["2. 取得する情報", "<p>本アプリは、機能の提供、品質改善および不具合調査に必要な範囲で、端末情報、OSバージョン、利用状況、クラッシュ情報等を取得する場合があります。氏名、住所など個人を直接特定する情報は、利用者が自ら提供しない限り取得しません。</p>"],
      ["3. 利用目的", "<ul><li>本アプリの機能およびサービスの提供</li><li>利用状況の分析と品質改善</li><li>不具合の調査およびお問い合わせ対応</li><li>不正利用の防止</li></ul>"],
      ["4. 第三者提供", "<p>法令に基づく場合を除き、利用者の同意なく取得した情報を第三者へ提供しません。外部サービスを利用する場合は、提供先、提供する情報および利用目的を本ページで明示します。</p>"],
      ["5. 広告について", "<p>本アプリは、広告配信サービスを利用する場合があります。広告を導入する際は、利用するサービス名および取り扱う情報を本ページに追記します。</p>"],
      ["6. アプリ内課金について", "<p>本アプリは、Appleが提供する決済システムを利用してアプリ内課金を提供する場合があります。決済情報はAppleにより管理され、当方がクレジットカード情報等を取得することはありません。</p>"],
      ["7. 通知について", "<p>本アプリは、利用者が許可した場合に限りプッシュ通知またはローカル通知を送信する場合があります。通知は端末の設定からいつでも無効にできます。</p>"],
      ["8. お問い合わせ先", `<p>本ポリシーに関するお問い合わせは、<a href="mailto:${escapeHtml(site.email)}">${escapeHtml(site.email)}</a> までご連絡ください。</p>`],
      ["9. 改定について", "<p>本ポリシーは、法令の変更、機能の追加または利用サービスの変更等に応じて改定する場合があります。重要な変更がある場合は、本ページその他適切な方法でお知らせします。</p>"]
    ];
  }

  function termsSections(app) {
    if (app.slug === "fuufu-ringi") {
      return [
        ["1. 本規約への同意", `<p>本利用規約は、${escapeHtml(site.developer)}（以下「当方」）が提供する「${escapeHtml(app.name)}」（以下「本アプリ」）の利用条件を定めるものです。利用者は、本アプリを利用することで本規約に同意したものとみなされます。</p>`],
        ["2. 本アプリの内容", "<p>本アプリは、夫婦や家族の相談ごとを申請・承認の形式で共有し、コメントや状況を整理するためのサービスです。本アプリ上の承認は、家族内のコミュニケーションを補助するものであり、法的な契約、許認可または専門家による判断を代替するものではありません。</p>"],
        ["3. アカウントと夫婦ルーム", "<ul><li>本アプリは、端末ごとに発行される匿名アカウントを利用します。</li><li>招待コードまたはQRコードは、信頼できる相手にのみ共有してください。</li><li>夫婦ルームへ参加すると、同じルームの利用者が申請、コメント、承認状況等を閲覧できる場合があります。</li><li>端末の紛失、アプリの削除または認証情報の消失により、データへアクセスできなくなる場合があります。</li></ul>"],
        ["4. 利用者が登録する内容", "<p>利用者は、自ら登録する申請、コメントその他の内容について責任を負います。第三者の個人情報、秘密情報、権利を侵害する内容または違法・有害な内容を登録しないでください。</p>"],
        ["5. 禁止事項", "<ul><li>法令または公序良俗に違反する行為</li><li>第三者へのなりすまし、嫌がらせまたは権利侵害</li><li>招待情報の不正取得または意図しない第三者への公開</li><li>本アプリまたは外部サービスへの不正アクセス、過度な負荷、解析、改変</li><li>広告表示や計測を不正に操作する行為</li><li>その他、当方が本アプリの運営上不適切と合理的に判断する行為</li></ul>"],
        ["6. 広告", "<p>本アプリにはGoogle AdMobによる広告が表示される場合があります。広告配信に伴う情報の取り扱いは、本アプリのプライバシーポリシーをご確認ください。広告先の商品・サービスに関する取引は、利用者と広告主との間で行われます。</p>"],
        ["7. アカウントとデータの削除", `<p>本アプリ内の設定画面からアカウントと関連データの削除を開始できます。共有中の夫婦ルームに属する情報は、他の参加者への影響を考慮し、匿名化または必要最小限の保持を行う場合があります。詳しくは<a href="${url("account-deletion/fuufu-ringi/")}">データ削除の案内</a>をご確認ください。</p>`],
        ["8. 知的財産権", "<p>本アプリ、文章、画像、プログラムその他のコンテンツに関する権利は、当方または正当な権利者に帰属します。本規約は、利用者に対してこれらの権利を譲渡するものではありません。</p>"],
        ["9. 提供内容の変更・停止・終了", "<p>当方は、保守、障害、外部サービスの変更その他運営上必要な場合に、本アプリの全部または一部を変更、停止または終了することがあります。可能な場合は、本アプリ内または本サイトでお知らせします。</p>"],
        ["10. 免責と責任の範囲", "<p>当方は、本アプリが常に利用可能であること、完全に正確であること、特定の目的に適合することを保証しません。当方の責任を制限する場合でも、消費者契約法その他の適用法令により認められる範囲に限ります。当方の故意または重大な過失による損害について、本条の制限は適用されません。</p>"],
        ["11. 本規約の変更", "<p>法令、機能または外部サービスの変更等に応じて、本規約を改定する場合があります。重要な変更は、本ページその他適切な方法でお知らせします。</p>"],
        ["12. 準拠法・管轄", "<p>本規約は日本法に準拠します。本アプリに関して紛争が生じた場合は、適用法令に従い管轄裁判所を定めます。</p>"],
        ["13. お問い合わせ", `<p>本規約または本アプリに関するお問い合わせは、<a href="mailto:${escapeHtml(site.email)}">${escapeHtml(site.email)}</a> までご連絡ください。</p>`]
      ];
    }
    return [
      ["1. 本規約への同意", `<p>本利用規約は、${escapeHtml(site.developer)}が提供する「${escapeHtml(app.name)}」の利用条件を定めるものです。利用者は、本アプリを利用することで本規約に同意したものとみなされます。</p>`],
      ["2. 利用条件", "<p>利用者は、自らの責任と費用において、本アプリを利用するために必要な端末、通信環境等を準備するものとします。未成年者は、必要に応じて保護者の同意を得たうえで利用してください。</p>"],
      ["3. 禁止事項", "<ul><li>法令または公序良俗に違反する行為</li><li>本アプリの運営を妨害する行為</li><li>不正アクセス、解析、改変その他これらに類する行為</li><li>第三者の権利または利益を侵害する行為</li><li>その他、当方が不適切と判断する行為</li></ul>"],
      ["4. アプリ内課金", app.slug === "fuufu-todo"
        ? "<p>「夫婦TODO Pro」（買い切り）を購入すると、広告が表示されなくなり、追加の機能が使えます。価格はApp Storeに表示します。購入はAppleのアカウントで行われ、返金等にはAppleの定める条件が適用されます。機種変更や再インストールの際は、設定の「購入を復元」で利用を再開できます。</p>"
        : "<p>有料機能を提供する場合、その価格、期間その他の条件はアプリ内またはApp Store上に表示します。購入、返金等にはAppleの定める条件が適用されます。</p>"],
      ["5. 広告表示", app.slug === "kinenbin"
        ? "<p>本アプリは、無料版・プレミアムともに、広告は表示しません。</p>"
        : "<p>本アプリには広告が表示される場合があります。広告の内容および広告先のサービスについて、当方はその正確性、安全性等を保証しません。</p>"],
      ["6. 免責事項", "<p>当方は、本アプリの完全性、正確性、継続性、特定目的への適合性を保証しません。本アプリの利用または利用不能から生じた損害について、当方に故意または重大な過失がある場合を除き、責任を負いません。法令上免責が認められない場合は、その法令の範囲に従います。</p>"],
      ["7. サービス内容の変更・終了", "<p>当方は、利用者への事前通知なく、本アプリの内容を変更し、または提供を一時停止・終了する場合があります。可能な場合は、本アプリ内または本サイトで事前にお知らせします。</p>"],
      ["8. 規約の変更", "<p>当方は、必要に応じて本規約を変更できます。変更後の規約は、本ページに掲載した時点から効力を生じるものとします。</p>"],
      ["9. お問い合わせ先", `<p>本規約に関するお問い合わせは、<a href="mailto:${escapeHtml(site.email)}">${escapeHtml(site.email)}</a> までご連絡ください。</p>`]
    ];
  }

  function renderLegal(kind, app) {
    if (!app) return renderNotFound();
    const isPrivacy = kind === "privacy";
    const title = isPrivacy ? "プライバシーポリシー" : "利用規約";
    if (isPrivacy && app.slug === "ato-nankai") return `
      <main><section class="page-hero"><div class="container"><h1>あと何回 プライバシーポリシー</h1></div></section>
        <article class="container legal">
          <p>「あと何回会えるか」を考え、思い出を残すためのアプリ「あと何回」（以下「本アプリ」）のデータの取扱いを説明します。</p>
          <h2>端末に保存する情報</h2>
          <p>入力した生年月日や目安の年齢、人物、イベント、記録、メモ、写真、設定は、回数の目安の計算や記録の表示などのために端末に保存します。アカウントの登録は不要です。開発者はこれらの情報をサーバーで収集しません。本アプリに開発者のサーバーを通じた端末間同期はありません。</p>
          <p>本アプリには広告や利用状況の解析による追跡機能はありません。開発者が本アプリから広告用識別子、利用履歴、診断情報を収集することはありません。</p>
          <h2>写真、ウィジェット、通知とロック</h2>
          <p>写真を追加する場合は、写真選択画面でご自身が選んだ写真だけを読み込みます。写真は端末に保存します。</p>
          <p>ウィジェットには、選んだイベントの名前、写真、回数の目安などが表示される場合があります。アプリのロックを有効にしていても、ウィジェットはホーム画面に表示されます。ウィジェットで情報を見せたくない場合は、本アプリの「設定」から「通知・ウィジェット・共有でイベント名を隠す」をオンにしてください。</p>
          <p>通知を有効にすると、端末が設定に応じて通知を表示します。通知をロック画面に表示するかどうかは、iPhoneの設定で変更できます。Face ID・Touch IDによるロック解除にはiPhoneの認証機能を利用し、本アプリが顔の画像や指紋の情報を取得することはありません。</p>
          <h2>購入と復元</h2>
          <p>Proの購入と復元にはAppleのアプリ内購入を使用します。本アプリはAppleの購入情報を確認してProを有効にします。支払い方法の情報は取得しません。Appleによる取扱いは、Appleのプライバシーポリシーをご確認ください。 <a href="https://www.apple.com/jp/legal/privacy/">Appleのプライバシーポリシー</a></p>
          <h2>バックアップ、共有、削除</h2>
          <p>バックアップには、入力した情報や記録、イベントの写真、イベントから外した人物の情報などが含まれます。共有や書き出しを選んだ場合、指定した相手・アプリ・保存先にデータが渡ります。クラウドストレージを保存先に選んだ場合は、そのサービスのデータの取扱いが適用されます。</p>
          <p>アプリ内のデータは「設定」の「データ全削除」から消去できます。イベントに使われていない人物は「登録した人物」から個別に削除できます。書き出したバックアップや共有した画像は、それぞれの保存先で管理してください。</p>
          <h2>お問い合わせ</h2>
          <p>本アプリのデータの取扱いについては、サポートページからお問い合わせください。 <a href="https://nandakanstudio-cyber.github.io/nandakan/support/ato-nankai/">あと何回 サポート</a></p>
        </article>
      </main>`;
    const sections = isPrivacy ? privacySections(app) : termsSections(app);
    const isTodo = app.slug === "fuufu-todo";
    const privacyLinks = [
      [`support/${app.slug}/`, "サポート"],
      ["privacy/#website-analytics", "このサイトのアクセス解析"]
    ];
    if (app.hasAccount) privacyLinks.push([`account-deletion/${app.slug}/`, "データ削除の案内"]);
    const draftNote = app.slug === "fuufu-ringi" || (!isPrivacy && app.slug === "kinenbin") || isTodo
      ? ""
      : '<p class="draft-note"><strong>仮文面：</strong>本ページは公開準備用のひな形です。アプリの実装・利用サービスに合わせ、公開前に内容をご確認ください。</p>';
    return `
      <main>
        <section class="page-hero"><div class="container">
          ${breadcrumbs([{ label: "Home", href: "" }, { label: title, href: `${kind}/` }, { label: app.name }])}
          <div class="page-label">${isPrivacy ? "PRIVACY POLICY" : "TERMS OF USE"}</div>
          <h1>${escapeHtml(app.name)}<br>${title}</h1>
          <p>${escapeHtml(app.name)}をご利用いただく際の${isPrivacy ? "情報の取り扱い" : "利用条件"}について記載しています。</p>
          ${isPrivacy ? appRelatedNavigation(app, privacyLinks) : ""}
        </div></section>
        <article class="container legal">
          ${draftNote}
          ${sections.map(([heading, content]) => `<section><h2>${heading}</h2>${content}</section>`).join("")}
          <p class="legal-meta">${isTodo
            ? `制定日：${isPrivacy ? "2026年12月11日" : escapeHtml(site.updated)} ／ 最終更新日：2026年12月15日`
            : isPrivacy && app.privacyEstablished
            ? `制定日：${escapeHtml(app.privacyEstablished)} ／ 最終更新日：${escapeHtml(app.privacyUpdated)}`
            : `制定日・最終更新日：${escapeHtml(isPrivacy ? (app.privacyUpdated || site.updated) : (app.termsUpdated || site.updated))}`}</p>
        </article>
      </main>`;
  }

  function renderSupportDirectory() {
    return `
      <main>
        <section class="page-hero"><div class="container">
          ${breadcrumbs([{ label: "Home", href: "" }, { label: "サポート" }])}
          <div class="page-label">SUPPORT</div>
          <h1>アプリサポート</h1>
          <p>使い方、不具合、データやプライバシーに関するご案内です。対象のアプリを選んでください。</p>
        </div></section>
        <section><div class="container directory">
          ${apps.map((app) => `<a class="directory-item" href="${url(`support/${app.slug}/`)}"><div><strong>${escapeHtml(app.name)}</strong><span>サポート情報を見る</span></div><span class="directory-arrow" aria-hidden="true">→</span></a>`).join("")}
          <a class="directory-item" href="${url("support/tottecloud/")}"><div><strong>撮ってクラウド</strong><span>サポート情報を見る</span></div><span class="directory-arrow" aria-hidden="true">→</span></a>
        </div></section>
      </main>`;
  }

  function supportSections(app) {
    if (app.slug === "fuufu-todo") {
      return [
        ["はじめに", "<p>夫婦TODOは、ふたりの家事や予定をひとつにまとめて、担当と進み具合を確認できるアプリです。</p>"],
        ["使い始める", "<p>「Appleで続ける」でサインインします。「新しく共有を作る」を選び、共有の名前とニックネームを入力して「共有を作成」を押します。ひとりでも、すぐにタスクを追加・完了できます。相手と使う場合は「相手を招待する」から招待を送り、相手は「招待で参加する」を選びます。招待は参加してほしい相手にだけ送ってください。</p>"],
        ["タスクや気持ちを共有する", "<p>「今日」の「追加」から、やること・担当・予定日などを入力します。タスクの丸を押すと完了します。「ふたり」の「気持ちを送る」からは、「ありがとう」などを送れます。共有の名前、参加情報、タスク、メモや気持ちはGoogleのFirebaseに保存され、参加している相手と同期されます。</p>"],
        ["Proと購入の復元", "<p>「夫婦TODO Pro」は買い切りです。機種変更や再インストールの後は、購入時と同じAppleのアカウントでApp Storeにサインインしてください。アプリの「設定」で「Pro にする」（購入済みの場合は「Pro（ご利用中）・テーマ」）を開き、「購入を復元」をタップしてください。</p>"],
        ["広告の同意を変更する", "<p>トラッキングの許可はiOSの「設定」→「プライバシーとセキュリティ」→「トラッキング」で変更できます。アプリの設定に「広告のプライバシー設定」が表示される場合は、そこからGoogleの同意管理画面を開けます。</p>"],
        ["共有が開けないとき", "<p>通信を確認し、「共有を開けませんでした」と表示されたら、通信が戻ってから「もう一度確認」を押してください。保存や送信の結果を確認中の場合は、操作を繰り返さず結果を確認してください。未送信の下書きがある場合は、確認が済むまでアプリの削除を控えてください。</p>"],
        ["アカウントとデータを削除する", "<p>「設定」→「共有とアカウント」→「アカウント削除前に内容を確認」で対象を確認し、画面の案内に沿って削除を申請します。共有相手が残る場合は、相手に引き継がれる記録があります。削除後に共有相手に残る内容は、申請前の画面とプライバシーポリシーで確認できます。</p>"],
        ["お問い合わせ", "<p>運営はNANDAKANです。ご質問や削除手続きのご相談は、<a href=\"mailto:nandakan.studio@gmail.com\">nandakan.studio@gmail.com</a> までご連絡ください。アプリとiOSのバージョン、画面に出た案内、操作手順を添えていただけると確認しやすくなります。画像を送るときは、氏名、メールアドレス、招待コード、共有の内容を隠してください。</p>"]
      ];
    }
    if (app.slug === "fuufu-ringi") {
      return [
        ["はじめに", `<p>夫婦稟議は、家族の相談ごとを申請・承認の形で整理するアプリです。<a href="${escapeHtml(app.storeUrl)}">App Storeでダウンロード</a>できます。使い方のご質問や不具合の報告、ご要望はこのページの窓口からお寄せください。</p>`],
        ["よくある質問", "<h3>夫婦ルームにはどう参加しますか？</h3><p>ルームを作成した方が表示する招待コードまたはQRコードを、参加する方の端末で入力・読み取ります。招待情報は信頼できる相手にだけ共有してください。</p><h3>通知が届きません</h3><p>iPhoneの「設定」→「通知」→「夫婦稟議」で通知が許可されているか確認してください。プッシュ通知を受け取るには、端末がインターネットに接続されている必要があります。</p><h3>カメラやカレンダーを許可しなくても使えますか？</h3><p>基本機能は利用できます。カメラはQRコードを読み取るとき、カレンダーは予定を追加するときだけ必要です。招待コードの手入力など、許可しない場合の代替手段も利用できます。</p><h3>端末を変更したらデータは引き継げますか？</h3><p>本アプリは匿名アカウントを利用するため、端末変更やアプリ削除の前後で自動的に同じアカウントへ戻れない場合があります。大切な情報は必要に応じて別途控えてください。</p>"],
        ["不具合を報告する", `<p>次の情報を添えて <a href="mailto:${escapeHtml(site.email)}?subject=${encodeURIComponent("【夫婦稟議】不具合・お問い合わせ")}">${escapeHtml(site.email)}</a> までご連絡ください。</p><ul><li>利用端末（例：iPhone 16）</li><li>iOSのバージョン</li><li>発生した画面と操作手順</li><li>表示されたメッセージ</li><li>可能であれば個人情報を隠したスクリーンショット</li></ul>`],
        ["アカウントとデータの削除", `<p>アカウントと関連データの削除については、<a href="${url("account-deletion/fuufu-ringi/")}">データ削除の案内</a>をご覧ください。</p>`],
        ["運営・連絡先", `<p>運営：${escapeHtml(site.developer)}<br>メール：<a href="mailto:${escapeHtml(site.email)}">${escapeHtml(site.email)}</a></p><p>通常は数営業日以内の返信に努めますが、内容により時間をいただく場合があります。</p>`]
      ];
    }
    return [
      ["サポートについて", `<p>${escapeHtml(app.name)}は開発中です。アプリに関するご質問やご要望はメールでお寄せください。</p>`],
      ["お問い合わせ時にお知らせください", "<ul><li>アプリ名</li><li>利用端末とOSバージョン</li><li>発生した画面と操作手順</li><li>可能であれば個人情報を隠したスクリーンショット</li></ul>"],
      ["連絡先", `<p>運営：${escapeHtml(site.developer)}<br>メール：<a href="mailto:${escapeHtml(site.email)}?subject=${encodeURIComponent(`【${app.name}】お問い合わせ`)}">${escapeHtml(site.email)}</a></p>`],
      ["利用規約", `<p><a href="${url(`terms/${app.slug}/`)}">利用規約を読む</a></p>`]
    ];
  }

  function renderSupportDetail(app) {
    if (!app) return renderNotFound();
    if (app.slug === "ato-nankai") return `
      <main><section class="page-hero"><div class="container"><h1>あと何回 サポート</h1></div></section>
        <article class="container legal">
          <h2>表示される回数はどう決まりますか？</h2>
          <p>設定した期間と頻度から計算した目安です。寿命の予測ではありません。「今日できた」で記録しても、残りの回数から1回ずつ引かれることはありません。記録は「思い出」で確認できます。</p>
          <h2>イベントを追加できません</h2>
          <p>無料版では保管済みを含めて2件まで登録できます。保管しても件数には含まれます。買い切りのProでは件数の上限がなくなり、中サイズのウィジェット、ウィジェットごとのイベント指定、追加の3テーマが使えます。</p>
          <h2>機種変更後にProを使うには？</h2>
          <p>購入時と同じApple Accountで「設定」から「無料版とProを比較」または「Proの利用状況」を開き、「購入を復元」を押してください。確認できない場合は再購入せず、通信と購入時のアカウントをご確認ください。購入の復元でイベントや写真は戻りません。</p>
          <h2>思い出を新しい端末に移すには？</h2>
          <p>元の端末の「設定」で「バックアップファイルを書き出す」を選び、新しい端末から開ける場所に保存します。写真や人物情報も含むため、保存先にご注意ください。新しい端末の「設定」で「バックアップファイルを読み込む」を選び、保存したファイルを開きます。「現在のデータを置き換える」を選ぶ前に、新しい端末に残したい記録があれば別のファイルに書き出してください。</p>
          <h2>ウィジェットに表示する内容を変えるには？</h2>
          <p>「設定」の「通知とウィジェット」でイベントを選びます。無料版の小サイズは複数置いても同じイベントを表示します。Proではウィジェットを長押しして「ウィジェットを編集」から個別に指定できます。変更の反映に時間がかかることがあります。</p>
          <p>アプリをロックしてもホーム画面には写真が表示されることがあります。「設定」の「通知・ウィジェット・共有でイベント名を隠す」をオンにすると、ウィジェットの写真も隠れます。</p>
          <h2>お問い合わせ</h2>
          <p><a href="mailto:nandakan.studio@gmail.com">NANDAKANにメールする</a></p>
          <p>端末の機種、iOSとアプリのバージョン、どの操作で何が起きたかをお知らせください。氏名、生年月日、写真、バックアップファイル、パスワードは送らないでください。</p>
          <p><a href="https://nandakanstudio-cyber.github.io/nandakan/privacy/ato-nankai/">プライバシーポリシー</a></p>
        </article>
      </main>`;
    return `
      <main>
        <section class="page-hero"><div class="container">
          ${breadcrumbs([{ label: "Home", href: "" }, { label: "サポート", href: "support/" }, { label: app.name }])}
          <div class="page-label">APP SUPPORT</div>
          <h1>${escapeHtml(app.name)}<br>サポート</h1>
          <p>${escapeHtml(app.name)}の使い方や不具合、データに関するご案内です。</p>
          ${appRelatedNavigation(app, [[`privacy/${app.slug}/`, "プライバシーポリシー"]])}
        </div></section>
        <article class="container legal support-article">
          ${supportSections(app).map(([heading, content]) => `<section><h2>${heading}</h2>${content}</section>`).join("")}
        </article>
      </main>`;
  }

  function renderAccountDeletion(app) {
    if (!app || !app.hasAccount) return renderNotFound();
    return `
      <main>
        <section class="page-hero"><div class="container">
          ${breadcrumbs([{ label: "Home", href: "" }, { label: "サポート", href: "support/" }, { label: app.name, href: `support/${app.slug}/` }, { label: "データ削除" }])}
          <div class="page-label">DATA &amp; ACCOUNT DELETION</div>
          <h1>${escapeHtml(app.name)}<br>アカウントとデータの削除</h1>
          <p>削除できる情報、操作方法、お問い合わせによる削除相談をご案内します。</p>
        </div></section>
        <article class="container legal">
          <section><h2>アプリ内で削除する方法</h2><ol><li>夫婦稟議を開きます。</li><li>「設定」を開きます。</li><li>「アカウントとデータを削除」を選びます。</li><li>表示される対象データと注意事項を確認します。</li><li>確認操作を完了して削除を実行します。</li></ol><p>単なるログアウトやアプリの削除だけでは、サーバー上のデータが削除されない場合があります。</p></section>
          <section><h2>削除の対象</h2><ul><li>Firebase Authenticationの匿名アカウント</li><li>そのアカウントに直接関連付けられた参加情報や設定</li><li>法令またはセキュリティ上の理由で保持する必要がない関連データ</li></ul></section>
          <section><h2>共有データについて</h2><p>夫婦ルーム内の申請やコメントには、もう一方の利用者が閲覧・利用する共有情報が含まれます。相手の利用への影響や会話の整合性を保つため、共有データの一部は削除ではなく投稿者情報の匿名化を行う場合があります。削除確認画面で対象を案内します。</p></section>
          <section><h2>アプリを操作できない場合</h2><p>端末の紛失などでアプリ内操作ができない場合は、<a href="mailto:${escapeHtml(site.email)}?subject=${encodeURIComponent("【夫婦稟議】アカウント・データ削除相談")}">${escapeHtml(site.email)}</a> へご相談ください。本人または対象データを確認できない場合、第三者のデータを守るため削除できないことがあります。パスワードや認証コードはメールに記載しないでください。</p></section>
          <section><h2>関連ページ</h2><p><a href="${url("privacy/fuufu-ringi/")}">プライバシーポリシー</a> ／ <a href="${url("terms/fuufu-ringi/")}">利用規約</a> ／ <a href="${url("support/fuufu-ringi/")}">サポート</a></p></section>
          <p class="legal-meta">最終更新日：2026年9月25日</p>
        </article>
      </main>`;
  }

  function renderContact() {
    const subject = encodeURIComponent("【お問い合わせ】アプリ名");
    const bodyText = encodeURIComponent("アプリ名：\n利用端末：\niOSバージョン：\n\nお問い合わせ内容：\n");
    const endpoint = body.dataset.contactEndpoint || "";
    const appOptions = apps.map((app) => `<option value="${escapeHtml(app.name)}"${app.slug === "fuufu-ringi" ? " selected" : ""}>${escapeHtml(app.name)}</option>`).join("");
    return `
      <main>
        <section class="page-hero">
          <div class="container">
            <div class="page-label">CONTACT</div>
            <h1>おはなししよう</h1>
            <p>ご感想・ご要望・不具合のご連絡をメールで受け付けています。通常は数営業日以内の返信に努めます。</p>
          </div>
        </section>
        <section class="section" style="padding-top:56px">
          <div class="container">
            <div class="contact-wrapper">
              <div class="contact-form-card reveal">
                <form class="form-group" id="contact-form" action="${escapeHtml(endpoint)}" method="post">
                  <div>
                    <label class="form-label" for="contact-name">おなまえ</label>
                    <input class="form-field" id="contact-name" name="name" type="text" autocomplete="name" maxlength="80" required placeholder="山田 はなこ">
                  </div>
                  <div>
                    <label class="form-label" for="contact-email">メールアドレス</label>
                    <input class="form-field" id="contact-email" name="email" type="email" autocomplete="email" inputmode="email" maxlength="254" required placeholder="hanako@example.com">
                  </div>
                  <div>
                    <label class="form-label" for="contact-app">対象アプリ</label>
                    <select class="form-field" id="contact-app" name="app" required>${appOptions}<option value="その他">その他</option></select>
                  </div>
                  <div>
                    <label class="form-label" for="contact-category">お問い合わせ種別</label>
                    <select class="form-field" id="contact-category" name="category" required><option value="" disabled selected>選択してください</option><option value="不具合">不具合</option><option value="使い方">使い方</option><option value="ご要望">ご要望</option><option value="アカウント・データ削除">アカウント・データ削除</option><option value="プライバシー">プライバシー</option><option value="その他">その他</option></select>
                  </div>
                  <div>
                    <label class="form-label" for="contact-message">お問い合わせ内容</label>
                    <textarea class="form-field textarea" id="contact-message" name="message" maxlength="5000" required placeholder="お問い合わせ内容をご入力ください。"></textarea>
                  </div>
                  <div class="contact-honeypot" aria-hidden="true"><label for="contact-website">ウェブサイト</label><input id="contact-website" name="website" type="text" tabindex="-1" autocomplete="off"></div>
                  <button class="button primary" style="align-self:flex-start" type="submit">送信する →</button>
                  <p class="form-status" data-form-status role="status" aria-live="polite"></p>
                </form>
              </div>
              <div class="contact-social">
                <a class="social-pill reveal" href="mailto:${escapeHtml(site.email)}?subject=${subject}&body=${bodyText}">フォームを送信できない場合はこちら<br>${escapeHtml(site.email)}</a>
                <a class="social-pill reveal" href="${url("support/")}">アプリサポートを見る →</a>
                <p class="contact-note">運営：${escapeHtml(site.developer)}<br>入力内容はお問い合わせへの回答とサポートのために利用し、送信処理にはFormspreeを使用します。パスワード、認証コード、クレジットカード情報は送信しないでください。</p>
              </div>
            </div>
          </div>
        </section>
      </main>`;
  }

  function renderNotFound() {
    return `<main><section class="page-hero"><div class="container"><div class="page-label">NOT FOUND</div><h1>ページが見つかりません</h1><p>URLをご確認いただくか、トップページへお戻りください。</p><div class="button-row" style="margin-top:28px;justify-content:flex-start"><a class="button primary" href="${url("")}">ホームへ</a></div></div></section></main>`;
  }

  let content;
  if (page === "home") content = renderHome();
  else if (page === "apps") content = renderApps();
  else if (page === "app") content = renderAppDetail(appBySlug(slug) || introductions.find((app) => app.slug === slug));
  else if (page === "profile") content = renderProfile();
  else if (page === "privacy") content = renderDirectory("privacy");
  else if (page === "terms") content = renderDirectory("terms");
  else if (page === "privacy-detail") content = renderLegal("privacy", appBySlug(slug));
  else if (page === "terms-detail") content = renderLegal("terms", appBySlug(slug));
  else if (page === "support") content = renderSupportDirectory();
  else if (page === "support-detail") content = renderSupportDetail(appBySlug(slug));
  else if (page === "account-deletion") content = renderAccountDeletion(appBySlug(slug));
  else if (page === "contact") content = renderContact();
  else content = renderNotFound();

  document.getElementById("site").innerHTML = renderHeader() + content + renderFooter();

  if (page === "contact" && window.NANDAKAN_CONTACT) {
    window.NANDAKAN_CONTACT.initContactForm(document.getElementById("contact-form"));
  }

  const menuButton = document.querySelector(".menu-button");
  const nav = document.querySelector(".nav");
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "メニューを閉じる" : "メニューを開く");
  });

  // Scroll reveal
  const revealTargets = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("in"));
  }
})();

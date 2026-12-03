(() => {
  'use strict';

  // All article content is original, local example content. Rendering uses textContent only.
  const articles = {
    async: {
      title: '别让等待阻塞思考：理解 JavaScript 异步',
      category: 'JavaScript', minutes: 6, tags: '异步编程 入门 Promise async await',
      blocks: [
        ['p', '假设你走进咖啡店点了一杯拿铁。收银员不会站在咖啡机前，直到你的饮品完成才接待下一个人；他会记下订单，继续工作，等饮品准备好再通知你。JavaScript 中的异步机制，也是在安排「等待期间还能做什么」。'],
        ['h3', '01 / 同步执行与异步等待'],
        ['p', 'JavaScript 的一段同步代码通常按顺序在主线程执行。网络请求、定时器等操作由运行环境提供支持；完成后，相关回调进入待处理队列。主线程空闲时，事件循环再安排它们执行。异步不是把所有代码同时运行，而是避免把等待变成无谓的阻塞。'],
        ['pre', "console.log('开始');\nsetTimeout(() => console.log('计时结束'), 0);\nPromise.resolve().then(() => console.log('微任务'));\nconsole.log('继续工作');\n\n// 通常输出：开始 → 继续工作 → 微任务 → 计时结束"],
        ['p', '即使延迟设置为 0，定时器回调也不会立即打断当前代码。当前任务结束后，运行环境先清空微任务队列，再安排后续任务。Promise 的 then 回调属于微任务；setTimeout 回调属于后续任务。计时器表示最早可调度时间，不保证精准执行时刻。'],
        ['h3', '02 / Promise 是一张未来的凭证'],
        ['p', 'Promise 表示一个尚未完成的结果。它最初处于 pending 状态，之后只能变为 fulfilled（成功）或 rejected（失败）之一。你可以用 then 接收成功结果，用 catch 处理失败。为了观察等待过程，我们先使用一个不依赖网络的示例。'],
        ['pre', "function wait(ms) {\n  return new Promise(resolve => {\n    setTimeout(() => resolve('准备好了'), ms);\n  });\n}\n\nwait(500)\n  .then(message => console.log(message))\n  .catch(error => console.error('操作失败', error));"],
        ['h3', '03 / 用 async / await 表达顺序'],
        ['p', 'async 函数始终返回 Promise。await 会暂停当前 async 函数后续部分，等待 Promise 完成，但不会暂停整个页面。为了演示错误处理，下面用一个本地对象模拟读取结果。实际请求中还要检查 HTTP 状态，因为 fetch 遇到 404 并不会自动拒绝。'],
        ['pre', "async function loadNote() {\n  try {\n    await wait(300);\n    const note = { title: '第一条笔记' };\n    console.log(note.title);\n  } catch (error) {\n    console.error('读取失败，请重试', error);\n  } finally {\n    console.log('清理加载状态');\n  }\n}\n\nloadNote();"],
        ['h3', '04 / 独立任务可以一起等待'],
        ['p', '如果两个操作没有依赖关系，先 await 第一个、再启动第二个，会让总等待时间接近两者之和。先启动它们，再交给 Promise.all，可以并发等待。Promise.all 遇到一个拒绝就会拒绝，但不会自动取消其他任务；需要分别保留每个结果时，可以考虑 Promise.allSettled。'],
        ['pre', "async function runTogether() {\n  const [first, second] = await Promise.all([\n    wait(400),\n    wait(700)\n  ]);\n  console.log(first, second);\n}\n\nrunTogether().catch(console.error);"],
        ['blockquote', '先辨认依赖，再安排等待。可读性比堆叠更多 async 更重要。'],
        ['h3', '动手试试'],
        ['p', '在浏览器控制台运行第一个例子，先预测输出，再验证。接着把 Promise.resolve 改成一个 100 毫秒的定时器，观察顺序如何变化。最后为 wait 增加一个可选的失败参数，分别用 catch 和 try / catch 接住错误。你理解的不是一套关键词，而是一种安排工作的方式。']
      ]
    },
    css: {
      title: '少一点样式，多一点秩序：CSS 的设计语言',
      category: '界面设计', minutes: 5, tags: 'CSS 设计系统 变量 响应式 布局',
      blocks: [
        ['p', '一个页面显得凌乱，往往不是因为颜色不够漂亮，而是因为每个元素都在说自己的语言：相近但不同的灰色、没有规律的留白、互相竞争的标题。与其不断添加装饰，不如先为界面建立一套小而清晰的规则。'],
        ['h3', '01 / 先定义角色，再选择数值'],
        ['p', '不要把某种绿色直接命名成「按钮颜色」。同一种颜色可能同时用于链接、选中状态与图形强调。使用背景、正文、次要文本、边框和强调色这些角色，可以让样式从具体组件中解耦，也更容易扩展浅色主题。'],
        ['pre', ':root {\n  --page: #11130f;\n  --surface: #181b15;\n  --text: #eef0e8;\n  --muted: #93998b;\n  --line: #30352a;\n  --accent: #c4f46c;\n  --space: 8px;\n}\n\n.card {\n  background: var(--surface);\n  color: var(--text);\n  border: 1px solid var(--line);\n  padding: calc(var(--space) * 3);\n}'],
        ['p', '这些 CSS 自定义属性就是最轻量的设计变量。它们不需要额外工具，也没有必须遵循的命名标准。最重要的是：一个变量代表一个稳定意图，而不是某个偶然数值。'],
        ['h3', '02 / 给间距建立节奏'],
        ['p', '可以从 4、8、12、16、24、32、48 这一组间距起步。组件内部用较小间隔，组件之间用中等间隔，章节之间用更大间隔。接近的元素会被理解为一组，因此间距不只是装饰，它也在表达信息关系。不是每个值都必须严格是 8 的倍数；规则是帮助你决策，而不是限制阅读体验。'],
        ['h3', '03 / 视觉层级不等于一味放大'],
        ['p', '先问三个问题：读者第一眼应该看到什么？接下来需要理解什么？哪些信息只是辅助？用尺寸、字重、位置和留白区分它们。强调色只留给重点；如果每个元素都醒目，就没有真正的重点。小号文字应保证足够对比度，不要用极低透明度制造所谓高级感。'],
        ['pre', '.section-title {\n  font-size: clamp(1.75rem, 4vw, 2.5rem);\n  line-height: 1.3;\n  letter-spacing: -0.03em;\n}\n\n.description {\n  max-width: 62ch;\n  font-size: 1rem;\n  line-height: 1.8;\n  color: var(--muted);\n}'],
        ['h3', '04 / 让布局响应内容，而不是设备名称'],
        ['p', '先从窄屏单列布局开始，再在内容明显拥挤或过于松散时添加断点。Grid 能以少量代码处理文章卡片。下面的 min() 可以防止最小列宽超过容器，在很窄的屏幕上仍保持单列。'],
        ['pre', '.article-grid {\n  display: grid;\n  gap: 24px;\n  grid-template-columns:\n    repeat(auto-fit, minmax(min(100%, 280px), 1fr));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  html { scroll-behavior: auto; }\n  .card { transition: none; }\n}'],
        ['h3', '05 / 把可访问性视为设计约束'],
        ['p', '按钮使用 button，导航使用 a；不要用颜色独自表达选中状态。为键盘焦点保留明显轮廓，并在浅深主题中分别检查对比度。普通文字通常应达到 WCAG AA 的 4.5:1 对比度要求，大号文字为 3:1。减少动态效果的系统偏好也值得尊重。'],
        ['blockquote', '一致性不是让所有东西相同，而是让相同意图得到相同表达。'],
        ['p', '练习：拿一个已有卡片，只允许使用两种字重、三种文字尺寸和一组间距变量重新设计。先去掉阴影和渐变，再观察结构是否依然清晰。最后只添加一个真正有意义的装饰。']
      ]
    },
    static: {
      title: '从零到上线：一个静态博客的诞生',
      category: '建站笔记', minutes: 7, tags: '静态网站 GitHub Pages HTML CSS JavaScript 部署 子路径',
      blocks: [
        ['p', '个人博客不一定需要数据库、服务端框架或复杂的构建流程。如果你的目标是分享文章、展示想法并保留完整控制权，浏览器原生支持的 HTML、CSS 和 JavaScript 已经足够。静态网站的核心优势，是你能看清从文件到页面的每一个环节。'],
        ['h3', '01 / 从最小目录开始'],
        ['pre', 'my-blog/\n├── index.html    # 结构与内容\n├── styles.css    # 视觉与响应式\n├── app.js        # 搜索、主题、阅读交互\n└── favicon.svg   # 自绘站点图标'],
        ['p', 'HTML 负责内容关系；CSS 负责呈现；JavaScript 只增强需要状态的行为。先让导航、标题和介绍在没有脚本时也可读，再增加搜索、筛选和弹窗。对于完整的无脚本阅读体验，可以进一步为每篇文章创建独立 HTML 页面。当前示例使用本地数据与弹窗，文章阅读需要 JavaScript。'],
        ['h3', '02 / 使用相对路径，照顾子目录'],
        ['p', 'GitHub Pages 项目站点通常位于「用户名.github.io/仓库名/」。以斜杠开头的路径会从域名根目录查找资源，可能跳过仓库名。因此，纯静态项目可以优先使用 ./styles.css 这样的相对路径，站内章节导航使用 #articles。文件名的大小写也必须完全一致。'],
        ['pre', '<!-- index.html 的 head 中 -->\n<link rel="stylesheet" href="./styles.css">\n<link rel="icon" href="./favicon.svg" type="image/svg+xml">\n<script src="./app.js" defer></script>'],
        ['h3', '03 / 交互从一个可靠的状态开始'],
        ['p', '文章筛选可以用一个当前分类与一条搜索关键词计算结果，而不是让多个点击处理器彼此修改对方的状态。搜索字段、按钮选中态与结果数量都应由同一组状态驱动。渲染用户输入时使用 textContent，不要把关键词直接拼接给 innerHTML。'],
        ['pre', "const normalized = query.trim().toLocaleLowerCase();\nconst visible = articles.filter(article => {\n  const matchesCategory = category === 'all'\n    || article.category === category;\n  const matchesQuery = article.title\n    .toLocaleLowerCase().includes(normalized);\n  return matchesCategory && matchesQuery;\n});\n\nstatus.textContent = `找到 ${visible.length} 篇文章`;"],
        ['h3', '04 / 本地检查与 GitHub Pages 发布'],
        ['p', '可以直接打开 index.html 检查基础效果；上线前最好再通过本地静态 HTTP 服务验证。上传到 GitHub 仓库后，在仓库 Settings → Pages 中选择从分支部署，再选择保存文件的分支和根目录。具体选项会随 GitHub 界面变化。等待部署完成，以 Pages 显示的站点地址为准，不要把仓库地址当成网站地址。'],
        ['p', '没有构建需求时不必安装依赖。你也可以在发布目录放置空白 .nojekyll 文件以明确跳过 Jekyll 处理，尤其是包含下划线开头目录时。不要在前端代码中存储令牌、密码或任何不希望公开的信息：所有静态文件都可被访客下载。'],
        ['h3', '05 / 上线不是结束，验证真实路径'],
        ['ul', ['在实际的仓库子路径下，确认 CSS、脚本与图标没有 404。', '用手机宽度浏览，检查是否出现意外横向滚动。', '只使用键盘完成导航、搜索、打开文章与关闭弹窗。', '分别测试浅深主题、空搜索结果和减少动态效果设置。', '刷新页面后确认主题保留，并在禁用存储的环境下测试容错。']],
        ['blockquote', '轻量并不等于简陋。把路径、语义与交互做好，就是一个可靠网站的起点。'],
        ['p', '下一步可以把示例昵称、关于介绍与文章替换为自己的真实内容，再考虑独立文章链接、RSS 与站点地图。先让三个文件把一件事做好，比提前引入十个工具更有价值。']
      ]
    }
  };

  const root = document.documentElement;
  const themeButton = document.getElementById('theme-toggle');
  function applyTheme(theme) {
    root.dataset.theme = theme;
    themeButton.setAttribute('aria-pressed', String(theme === 'light'));
    themeButton.setAttribute('aria-label', theme === 'dark' ? '切换到浅色模式' : '切换到深色模式');
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#11130f' : '#f4f5ed';
  }
  try {
    const saved = localStorage.getItem('nova-theme');
    if (saved === 'light' || saved === 'dark') applyTheme(saved);
  } catch (_) { /* Browsers may disable storage; the theme control still works. */ }
  themeButton.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('nova-theme', next); } catch (_) { /* Nonessential persistence. */ }
  });
  document.getElementById('current-year').textContent = String(new Date().getFullYear());

  const input = document.getElementById('article-search');
  const filters = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('.article-card')];
  const status = document.getElementById('results-status');
  let currentFilter = 'all';
  function filterArticles() {
    const query = input.value.trim().toLocaleLowerCase();
    let count = 0;
    cards.forEach(card => {
      const article = articles[card.dataset.id];
      const text = [article.title, article.category, article.tags, ...article.blocks.map(block => Array.isArray(block[1]) ? block[1].join(' ') : block[1])].join(' ').toLocaleLowerCase();
      const visible = (currentFilter === 'all' || card.dataset.category === currentFilter) && text.includes(query);
      card.hidden = !visible;
      if (visible) count += 1;
    });
    document.getElementById('empty-state').hidden = count !== 0;
    status.textContent = !query && currentFilter === 'all' ? '共 3 篇原创示例，等待你的探索' : `找到 ${count} 篇原创示例文章`;
    filters.forEach(button => {
      const active = button.dataset.filter === currentFilter;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }
  input.addEventListener('input', filterArticles);
  filters.forEach(button => button.addEventListener('click', () => {
    currentFilter = button.dataset.filter;
    filterArticles();
  }));
  document.getElementById('reset-search').addEventListener('click', () => {
    input.value = '';
    currentFilter = 'all';
    filterArticles();
    input.focus({ preventScroll: true });
  });

  const dialog = document.getElementById('article-dialog');
  let opener = null;
  function openArticle(id, button) {
    const article = articles[id];
    if (!article) return;
    opener = button;
    document.getElementById('dialog-title').textContent = article.title;
    document.getElementById('dialog-meta').textContent = `${article.category} / 约 ${article.minutes} 分钟阅读`;
    const content = document.getElementById('article-content');
    content.replaceChildren();
    article.blocks.forEach(([type, value]) => {
      const element = document.createElement(type);
      if (type === 'ul') {
        value.forEach(item => {
          const li = document.createElement('li');
          li.textContent = item;
          element.append(li);
        });
      } else if (type === 'pre') {
        const code = document.createElement('code');
        code.textContent = value;
        element.append(code);
      } else {
        element.textContent = value;
      }
      content.append(element);
    });
    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.classList.add('modal-open');
    document.getElementById('close-article').focus({ preventScroll: true });
  }
  document.querySelectorAll('[data-article]').forEach(button => {
    button.addEventListener('click', () => openArticle(button.dataset.article, button));
  });
  function closeArticle() { dialog.close(); }
  document.getElementById('close-article').addEventListener('click', closeArticle);
  document.getElementById('finish-reading').addEventListener('click', closeArticle);
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    if (opener && !opener.closest('[hidden]')) opener.focus({ preventScroll: true });
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) closeArticle();
  });

  function focusSearch() {
    if (dialog.open) return;
    document.getElementById('articles').scrollIntoView({ behavior: 'auto', block: 'start' });
    input.focus({ preventScroll: true });
  }
  document.querySelectorAll('.search-trigger').forEach(button => button.addEventListener('click', focusSearch));
  document.addEventListener('keydown', event => {
    const editing = event.target instanceof HTMLElement && (event.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName));
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      if (!dialog.open) { event.preventDefault(); focusSearch(); }
    } else if (event.key === '/' && !editing && !dialog.open && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      focusSearch();
    } else if (event.key === 'Escape' && event.target === input && input.value) {
      input.value = '';
      filterArticles();
    }
  });

  const navLinks = [...document.querySelectorAll('.nav-link')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            const active = link.getAttribute('href') === `#${entry.target.id}`;
            link.classList.toggle('active', active);
            if (active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
          });
        }
      });
    }, { rootMargin: '-10% 0px -55% 0px', threshold: 0 });
    ['home', 'articles', 'about'].forEach(id => observer.observe(document.getElementById(id)));
  }
})();

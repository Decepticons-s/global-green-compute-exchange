(() => {
  const languageKey = "gcx-language";
  const supportedLanguages = ["zh", "en"];
  const copy = {
    zh: {
      "common.nav.marketData": "市场数据",
      "common.nav.access": "算力接入",
      "common.nav.infrastructure": "基础设施",
      "common.nav.contact": "联系",
      "common.contactUs": "联系我们",
      "common.footer.summary": "算力市场数据、验证接入与结算基础设施。",
      "common.footer.platform": "平台",
      "common.footer.insights": "洞察",
      "common.footer.careers": "职业机会",
      "common.footer.trust": "信任中心",
      "common.footer.regulatory": "监管",
      "common.footer.privacy": "隐私政策",
      "common.footer.terms": "使用条款",
      "common.footer.contact": "联系",
      "common.footer.copyright": "© 2026 GreenCompute Exchange。保留所有权利。",
      "common.language.switchToEnglish": "Switch to English",
      "common.language.switchToChinese": "切换到中文",
      "common.language.nextEnglish": "EN",
      "common.language.nextChinese": "中",

      "home.title": "GreenCompute Exchange | 全球算力市场基础设施",
      "home.description": "GreenCompute Exchange 为全球算力接入提供市场数据、验证交付与结算基础设施。",
      "home.hero.eyebrow": "市场数据 · 算力接入 · 结算基础设施",
      "home.hero.title": "全球算力市场的基础设施。",
      "home.hero.lede": "我们把分散的算力容量转化为可定价、可验证、可结算的企业级接入。",
      "home.hero.secondary": "查看市场结构",
      "home.signal.reference.label": "定价基础",
      "home.signal.reference.value": "真实交易",
      "home.signal.market.label": "核心市场",
      "home.signal.market.value": "AI 算力",
      "home.signal.delivery.label": "交付方式",
      "home.signal.delivery.value": "验证接入",
      "home.intro.eyebrow": "算力正在商品化",
      "home.intro.title": "每一次工业升级，都围绕关键投入形成新的市场。",
      "home.intro.body": "今天，AI 产品、云服务、模型训练、推理和数字生产都依赖算力。这个市场需要共同的价格语言、交付标准、质量记录和风险工具。",
      "home.timeline.late": "19 世纪末",
      "home.timeline.coal": "煤、铁、棉花",
      "home.timeline.oilEra": "1900 年代 - 2000 年代",
      "home.timeline.oil": "石油和天然气",
      "home.timeline.computeEra": "2025 年及以后",
      "home.timeline.compute": "计算能力",
      "home.stack.eyebrow": "市场基础设施",
      "home.stack.title": "透明。可靠。可验证。",
      "home.stack.pricingEyebrow": "真实成交形成价格",
      "home.stack.pricingTitle": "基于真实成交的定价",
      "home.stack.pricingBody": "价格来自实际成交和交付记录，而不是网页抓取、问卷或估算。",
      "home.stack.infrastructureEyebrow": "算力与金融基础设施",
      "home.stack.infrastructureTitle": "把供给、数据和风险工具放在同一层",
      "home.stack.infrastructureBody": "让数据中心、买方和机构资本在同一个平台上完成接入、验证和结算。",
      "home.stack.settlementEyebrow": "可审计交付",
      "home.stack.settlementTitle": "从任务到结算都有凭证",
      "home.stack.settlementBody": "保留准入、SLA、任务证据和结算状态，让跨区域算力交易能被企业客户信任。",
      "home.access.eyebrow": "算力接入",
      "home.access.title": "把碎片化容量，变成企业能采购的算力。",
      "home.feature.marketTitle": "市场数据",
      "home.feature.marketBody": "展示参考价格、可用容量、利用率和交付质量，让买卖双方有同一套判断标准。",
      "home.feature.accessTitle": "算力接入",
      "home.feature.accessBody": "接入经过审核的绿色电力机房、GPU 集群和 AI 基础设施伙伴，匹配合规任务。",
      "home.feature.riskTitle": "风险转移",
      "home.feature.riskBody": "围绕预留容量、远期采购和机构化风险管理，建立未来可扩展的定价与结算模块。",
      "home.market.eyebrow": "算力背后的市场",
      "home.market.title": "为下一代大宗商品市场而建。",
      "home.market.body": "GreenCompute Exchange 连接买方、机房运营商和基础设施资本，让算力容量可以被清晰定价、稳定接入、验证交付并完成结算。",

      "contact.title": "联系 | GreenCompute Exchange",
      "contact.eyebrow": "联系",
      "contact.heading": "联系",
      "contact.body": "联系 GreenCompute Exchange",
      "contact.label.email": "你的邮箱",
      "contact.label.message": "你的留言",
      "contact.placeholder.email": "name@email.com",
      "contact.placeholder.message": "我们可以如何协助？",
      "contact.submit": "发送消息",
      "contact.formError": "请填写邮箱和留言。",
      "contact.formSuccess": "已收到，我们会尽快回复。",

      "insights.title": "洞察 | GreenCompute Exchange",
      "insights.eyebrow": "洞察",
      "insights.heading": "关于算力市场的研究。",
      "insights.body": "我们将持续发布算力参考价格、亚洲 AI 基础设施、绿色电力优势和可结算容量市场的研究。",
      "insights.item1": "算力成为大宗商品。",
      "insights.item2": "基于真实成交的参考价格。",
      "insights.item3": "绿色电力驱动的 AI 基础设施。",

      "careers.title": "职业机会 | GreenCompute Exchange",
      "careers.eyebrow": "职业机会",
      "careers.heading": "从第一天开始建设算力市场。",
      "careers.body": "我们正在准备算力运营、市场数据、安全、合规和企业合作方向的核心岗位。",
      "careers.item1": "算力基础设施和 GPU 运营。",
      "careers.item2": "市场数据和结算系统。",
      "careers.item3": "跨境企业销售与合作伙伴关系。",

      "trust.title": "信任中心 | GreenCompute Exchange",
      "trust.eyebrow": "信任中心",
      "trust.heading": "信任始于可验证的交付。",
      "trust.body": "GreenCompute Exchange 围绕许可准入、可审计任务记录、交付凭证和清晰结算状态来设计。",
      "trust.item1": "资源准入和运营商审核。",
      "trust.item2": "任务接受和数据敏感度评估。",
      "trust.item3": "SLA 记录、任务证据和结算审计轨迹。",

      "regulatory.title": "监管 | GreenCompute Exchange",
      "regulatory.eyebrow": "监管",
      "regulatory.heading": "面向许可制、企业级市场设计。",
      "regulatory.body": "GreenCompute Exchange 服务于企业级算力接入和市场数据。我们不发行公开代币，不向散户提供投资产品，也不运营匿名结算通道。",
      "regulatory.item1": "企业准入和 KYC/KYB 工作流。",
      "regulatory.item2": "受限任务和数据敏感度评估。",
      "regulatory.item3": "合规记录、交付凭证和结算审计轨迹。",

      "privacy.title": "隐私政策 | GreenCompute Exchange",
      "privacy.eyebrow": "隐私政策",
      "privacy.heading": "用户信息应该被克制地处理。",
      "privacy.body": "当前原型页面只在浏览器本地处理联系表单信息。正式服务上线前，我们会发布完整隐私政策，再收集或处理用户数据。",
      "privacy.item1": "默认最小化数据收集。",
      "privacy.item2": "明确说明数据用途和保存周期。",
      "privacy.item3": "为企业客户提供安全和合规文档。",

      "terms.title": "使用条款 | GreenCompute Exchange",
      "terms.eyebrow": "使用条款",
      "terms.heading": "请将本站内容作为初步信息。",
      "terms.body": "本原型网站的信息仅用于与潜在客户、运营商、合作伙伴和投资人讨论。它不构成法律、金融、投资或交易建议。",
      "terms.item1": "正式服务条款会在产品上线前发布。",
      "terms.item2": "市场数据产品会说明数据来源、方法和限制。",
      "terms.item3": "任何交易或接入关系都需要单独的商业协议。"
    },
    en: {
      "common.nav.marketData": "Market Data",
      "common.nav.access": "Compute Access",
      "common.nav.infrastructure": "Infrastructure",
      "common.nav.contact": "Contact",
      "common.contactUs": "Contact us",
      "common.footer.summary": "Compute market data, verified access, and settlement infrastructure.",
      "common.footer.platform": "Platform",
      "common.footer.insights": "Insights",
      "common.footer.careers": "Careers",
      "common.footer.trust": "Trust Center",
      "common.footer.regulatory": "Regulatory",
      "common.footer.privacy": "Privacy Policy",
      "common.footer.terms": "Terms of Use",
      "common.footer.contact": "Contact",
      "common.footer.copyright": "Copyright © 2026 GreenCompute Exchange. All rights reserved.",
      "common.language.switchToEnglish": "Switch to English",
      "common.language.switchToChinese": "切换到中文",
      "common.language.nextEnglish": "EN",
      "common.language.nextChinese": "中",

      "home.title": "GreenCompute Exchange | The market layer for global compute",
      "home.description": "GreenCompute Exchange builds market data, verified delivery, and settlement infrastructure for global compute access.",
      "home.hero.eyebrow": "Market data · Compute access · Settlement infrastructure",
      "home.hero.title": "The market layer for global compute.",
      "home.hero.lede": "We help buyers, operators, and capital work with compute capacity as a transparent market: priced, verified, and ready to settle.",
      "home.hero.secondary": "Explore the market",
      "home.signal.reference.label": "Reference basis",
      "home.signal.reference.value": "Transaction data",
      "home.signal.market.label": "Primary market",
      "home.signal.market.value": "AI compute",
      "home.signal.delivery.label": "Delivery model",
      "home.signal.delivery.value": "Verified access",
      "home.intro.eyebrow": "Compute is becoming a commodity",
      "home.intro.title": "Every major industrial era created a market around its critical input.",
      "home.intro.body": "AI products, cloud services, model training, inference, and digital production now depend on compute. The market needs a shared language for price, delivery, quality, and risk.",
      "home.timeline.late": "Late 19th century",
      "home.timeline.coal": "Coal, iron, cotton",
      "home.timeline.oilEra": "1900s - 2000s",
      "home.timeline.oil": "Oil and natural gas",
      "home.timeline.computeEra": "2025 and beyond",
      "home.timeline.compute": "Compute capacity",
      "home.stack.eyebrow": "Market infrastructure",
      "home.stack.title": "Transparent. Reliable. Trusted.",
      "home.stack.pricingEyebrow": "Transaction-based pricing",
      "home.stack.pricingTitle": "Pricing based on real transactions",
      "home.stack.pricingBody": "Our pricing layer is built from executed transactions and delivery records, not scraped quotes, surveys, or estimates.",
      "home.stack.infrastructureEyebrow": "Physical and financial infrastructure",
      "home.stack.infrastructureTitle": "One layer for capacity, data, and risk",
      "home.stack.infrastructureBody": "We give data centers, buyers, and infrastructure capital a shared platform for access, verification, and settlement.",
      "home.stack.settlementEyebrow": "Auditable settlement",
      "home.stack.settlementTitle": "Proof from workload to settlement",
      "home.stack.settlementBody": "Access controls, SLA records, task evidence, and settlement status make cross-region compute transactions easier for enterprise buyers to trust.",
      "home.access.eyebrow": "Compute access",
      "home.access.title": "Turn fragmented capacity into compute enterprises can use.",
      "home.feature.marketTitle": "Market Data",
      "home.feature.marketBody": "Reference prices, available capacity, utilization, and delivery quality give buyers and sellers a common way to judge the market.",
      "home.feature.accessTitle": "Compute Access",
      "home.feature.accessBody": "Access vetted green-powered data centers, GPU clusters, and AI infrastructure partners for approved workloads.",
      "home.feature.riskTitle": "Risk Transfer",
      "home.feature.riskBody": "Build toward capacity reservations, forward procurement, and institutional risk tools on top of a pricing and settlement layer.",
      "home.market.eyebrow": "The market behind compute",
      "home.market.title": "Built for the next commodity market.",
      "home.market.body": "GreenCompute Exchange connects buyers, operators, and infrastructure capital so compute capacity can be priced clearly, accessed reliably, verified in delivery, and settled with confidence.",

      "contact.title": "Contact | GreenCompute Exchange",
      "contact.eyebrow": "Contact",
      "contact.heading": "Contact",
      "contact.body": "Get in touch with GreenCompute Exchange",
      "contact.label.email": "Your email",
      "contact.label.message": "Your message",
      "contact.placeholder.email": "name@email.com",
      "contact.placeholder.message": "How can we help?",
      "contact.submit": "Send message",
      "contact.formError": "Please enter your email and message.",
      "contact.formSuccess": "Thanks. We will get back to you soon.",

      "insights.title": "Insights | GreenCompute Exchange",
      "insights.eyebrow": "Insights",
      "insights.heading": "Research for compute markets.",
      "insights.body": "We will publish research on compute reference pricing, Asian AI infrastructure, green power advantage, and settlement-ready capacity markets.",
      "insights.item1": "Compute as a commodity.",
      "insights.item2": "Transaction-based reference pricing.",
      "insights.item3": "Green-powered AI infrastructure.",

      "careers.title": "Careers | GreenCompute Exchange",
      "careers.eyebrow": "Careers",
      "careers.heading": "Build compute markets from the ground up.",
      "careers.body": "We are preparing roles across compute operations, market data, security, compliance, and enterprise partnerships.",
      "careers.item1": "Compute infrastructure and GPU operations.",
      "careers.item2": "Market data and settlement systems.",
      "careers.item3": "Cross-border enterprise sales and partnerships.",

      "trust.title": "Trust Center | GreenCompute Exchange",
      "trust.eyebrow": "Trust Center",
      "trust.heading": "Trust starts with proof of delivery.",
      "trust.body": "GreenCompute Exchange is designed around permissioned access, auditable workload records, delivery evidence, and clear settlement status.",
      "trust.item1": "Resource eligibility and operator onboarding.",
      "trust.item2": "Workload acceptance and data sensitivity review.",
      "trust.item3": "SLA records, task evidence, and settlement audit trail.",

      "regulatory.title": "Regulatory | GreenCompute Exchange",
      "regulatory.eyebrow": "Regulatory",
      "regulatory.heading": "Designed for permissioned, enterprise-grade markets.",
      "regulatory.body": "GreenCompute Exchange serves enterprise compute access and market data. We do not issue public tokens, offer retail investment products, or operate anonymous settlement rails.",
      "regulatory.item1": "Enterprise onboarding and KYC/KYB workflows.",
      "regulatory.item2": "Restricted workload and data sensitivity review.",
      "regulatory.item3": "Compliance records, delivery evidence, and settlement audit trail.",

      "privacy.title": "Privacy Policy | GreenCompute Exchange",
      "privacy.eyebrow": "Privacy Policy",
      "privacy.heading": "Information should be handled with restraint.",
      "privacy.body": "This prototype site only processes contact form information locally in the browser. A production service will publish a full privacy policy before collecting or processing user data.",
      "privacy.item1": "Minimize data collection by default.",
      "privacy.item2": "State the purpose and retention period clearly.",
      "privacy.item3": "Provide security and compliance documents for enterprise customers.",

      "terms.title": "Terms of Use | GreenCompute Exchange",
      "terms.eyebrow": "Terms of Use",
      "terms.heading": "Use this site as preliminary information only.",
      "terms.body": "The information on this prototype website is provided for discussion with prospective customers, operators, partners, and investors. It is not legal, financial, investment, or trading advice.",
      "terms.item1": "Formal service terms will be published before launch.",
      "terms.item2": "Market data products will explain sources, methodology, and limitations.",
      "terms.item3": "Any transaction or access relationship requires a separate commercial agreement."
    }
  };

  const getInitialLanguage = () => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("lang");

    if (supportedLanguages.includes(fromUrl)) {
      return fromUrl;
    }

    const storedLanguage = window.localStorage.getItem(languageKey);

    if (supportedLanguages.includes(storedLanguage)) {
      return storedLanguage;
    }

    return window.navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
  };

  let currentLanguage = getInitialLanguage();

  const translate = (key, language = currentLanguage) => copy[language]?.[key] || copy.en[key] || key;

  const setText = (selector, setter) => {
    document.querySelectorAll(selector).forEach(setter);
  };

  const applyLanguage = (language) => {
    currentLanguage = supportedLanguages.includes(language) ? language : "en";
    window.localStorage.setItem(languageKey, currentLanguage);
    document.documentElement.lang = currentLanguage === "zh" ? "zh-CN" : "en";

    setText("[data-i18n]", (element) => {
      element.textContent = translate(element.dataset.i18n);
    });

    setText("[data-i18n-placeholder]", (element) => {
      element.setAttribute("placeholder", translate(element.dataset.i18nPlaceholder));
    });

    setText("[data-i18n-aria-label]", (element) => {
      element.setAttribute("aria-label", translate(element.dataset.i18nAriaLabel));
    });

    setText("[data-i18n-alt]", (element) => {
      element.setAttribute("alt", translate(element.dataset.i18nAlt));
    });

    const page = document.body.dataset.page;
    const titleKey = `${page}.title`;
    const descriptionKey = `${page}.description`;
    const translatedTitle = translate(titleKey);
    const translatedDescription = translate(descriptionKey);
    const description = document.querySelector('meta[name="description"]');
    const toggle = document.querySelector("[data-language-toggle]");
    const toggleLabel = document.querySelector("[data-language-label]");
    const nextLanguage = currentLanguage === "zh" ? "en" : "zh";
    const toggleLabelKey = currentLanguage === "zh" ? "common.language.nextEnglish" : "common.language.nextChinese";
    const toggleAriaKey = currentLanguage === "zh" ? "common.language.switchToEnglish" : "common.language.switchToChinese";

    if (translatedTitle !== titleKey) {
      document.title = translatedTitle;
    }

    if (description && translatedDescription !== descriptionKey) {
      description.setAttribute("content", translatedDescription);
    }

    if (toggle) {
      toggle.dataset.nextLanguage = nextLanguage;
      toggle.setAttribute("aria-label", translate(toggleAriaKey));
      toggle.setAttribute("title", translate(toggleAriaKey));
    }

    if (toggleLabel) {
      toggleLabel.textContent = translate(toggleLabelKey);
    }
  };

  const start = () => {
    const toggle = document.querySelector("[data-language-toggle]");

    if (toggle) {
      toggle.addEventListener("click", () => applyLanguage(toggle.dataset.nextLanguage || "zh"));
    }

    applyLanguage(currentLanguage);
  };

  window.GCXLanguage = {
    setLanguage: applyLanguage,
    translate,
    get language() {
      return currentLanguage;
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();

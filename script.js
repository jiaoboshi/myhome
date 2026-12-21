(() => {
  const header = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");
  const navLinks = Array.from(siteNav.querySelectorAll("a"));

  const setNavOpen = (open) => {
    siteNav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "关闭导航菜单" : "打开导航菜单");
  };

  navToggle.addEventListener("click", () => {
    setNavOpen(!siteNav.classList.contains("is-open"));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => setNavOpen(false));
  });

  document.addEventListener("click", (event) => {
    if (!siteNav.classList.contains("is-open")) return;
    if (siteNav.contains(event.target) || navToggle.contains(event.target)) return;
    setNavOpen(false);
  });

  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const avatarBtn = document.getElementById("avatarBtn");
  const bubble = document.getElementById("avatarBubble");
  const bubbleLines = [
    "全网累计 10 粉丝，含你一个！",
    "年纪不小，经验不多，好奇心管够。",
    "AI 的时代，先大睡一场再说。",
    "写代码、做视频、做小产品，三线并行中。",
    "谢谢你来我的小站，随便逛逛。"
  ];
  let bubbleIndex = -1;

  avatarBtn.addEventListener("click", () => {
    bubbleIndex = (bubbleIndex + 1) % bubbleLines.length;
    bubble.textContent = bubbleLines[bubbleIndex];
    bubble.hidden = false;
    bubble.classList.remove("is-pop");
    void bubble.offsetWidth;
    bubble.classList.add("is-pop");
    avatarBtn.setAttribute("aria-expanded", "true");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    setNavOpen(false);
    if (!bubble.hidden) {
      bubble.hidden = true;
      avatarBtn.setAttribute("aria-expanded", "false");
    }
  });

  const copyBtn = document.getElementById("copyEmail");
  const copyStatus = document.getElementById("copyStatus");
  const email = copyBtn.dataset.email;
  let copyTimer = 0;

  const fallbackCopy = (text) => {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    field.remove();
    return copied;
  };

  copyBtn.addEventListener("click", async () => {
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch {
      copied = false;
    }
    if (!copied) copied = fallbackCopy(email);

    copyBtn.textContent = copied ? "已复制 ✓" : "复制邮箱";
    copyBtn.dataset.copied = String(copied);
    copyStatus.textContent = copied
      ? "邮箱已复制到剪贴板。"
      : "自动复制失败，请手动选中邮箱地址复制。";

    window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(() => {
      copyBtn.textContent = "复制邮箱";
      copyBtn.dataset.copied = "false";
      copyStatus.textContent = "";
    }, 2400);
  });

  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const linkById = new Map(
    navLinks.map((link) => [link.getAttribute("href").slice(1), link])
  );

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const active = linkById.get(entry.target.id);
          if (!active) return;
          navLinks.forEach((link) => link.classList.toggle("is-active", link === active));
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const hero = document.querySelector(".hero");
  const parallaxLayers = Array.from(hero.querySelectorAll("[data-parallax]"));

  if (finePointer && !reduceMotion && parallaxLayers.length) {
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    hero.addEventListener("pointermove", (event) => {
      const rect = hero.getBoundingClientRect();
      pointerX = (event.clientX - rect.left) / rect.width - 0.5;
      pointerY = (event.clientY - rect.top) / rect.height - 0.5;
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        parallaxLayers.forEach((layer) => {
          const depth = Number(layer.dataset.parallax) || 10;
          const offsetX = (-pointerX * depth).toFixed(1);
          const offsetY = (-pointerY * depth).toFixed(1);
          layer.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
        });
        frame = 0;
      });
    });

    hero.addEventListener("pointerleave", () => {
      parallaxLayers.forEach((layer) => {
        layer.style.transform = "";
      });
    });
  }

  document.getElementById("year").textContent = String(new Date().getFullYear());
})();

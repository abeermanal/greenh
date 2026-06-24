(() => {
  const currentFile = ((location.pathname.split("/").pop() || "index.html").toLowerCase());
  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const siteNav = document.querySelector(".site-nav");
  const revealItems = Array.from(document.querySelectorAll(".reveal"));
  const yearNode = document.querySelector("[data-year]");

  // ====== ثيم الليل والنهار ======
  const themeToggle = document.getElementById("themeToggle");
  const htmlElement = document.documentElement;
  const themeIcon = themeToggle?.querySelector(".theme-icon");

  const setTheme = (theme) => {
    if (!themeToggle) return;
    htmlElement.setAttribute("data-theme", theme);
    localStorage.setItem("site-theme", theme);
    if (themeIcon) {
      themeIcon.textContent = theme === "light" ? "☀️" : "🌙";
    }
  };

  const toggleTheme = () => {
    const current = htmlElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    setTheme(next);
  };

  // استعادة الثيم المخزن
  const savedTheme = localStorage.getItem("site-theme");
  if (savedTheme) {
    setTheme(savedTheme);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
    // إذا كان النظام مفضل للفاتح ولم يحفظ المستخدم شيئاً
    setTheme("light");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
  }

  // ====== باقي الكود السابق (مع بعض التعديلات البسيطة) ======

  if (yearNode) {
    yearNode.textContent = new Date().getFullYear();
  }

  const closeNav = () => {
    if (!menuToggle || !siteNav) {
      return;
    }
    siteNav.classList.remove("is-open");
    menuToggle.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  };

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("is-open");
      menuToggle.classList.toggle("is-open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    siteNav.addEventListener("click", (event) => {
      if (event.target instanceof HTMLAnchorElement) {
        closeNav();
      }
    });

    document.addEventListener("click", (event) => {
      if (siteNav.classList.contains("is-open") && header && !header.contains(event.target)) {
        closeNav();
      }
    });
  }

  document.querySelectorAll(".site-nav a").forEach((link) => {
    const href = new URL(link.getAttribute("href") || "", location.href).pathname.split("/").pop()?.toLowerCase() || "";
    const isCurrent = href === currentFile || (currentFile === "" && href === "index.html") || (currentFile === "index.html" && href === "index.html");
    if (isCurrent) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });

  if (revealItems.length) {
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.14,
          rootMargin: "0px 0px -40px 0px",
        },
      );

      revealItems.forEach((item) => observer.observe(item));
    } else {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    }
  }

  const systemData = {
    gas: {
      title: "كشف الغاز",
      badge: "تنبيه أمان",
      summary: "يراقب تسرب الغاز ويطلق إنذارًا صوتيًا مع فتح النافذة تلقائيًا عند الحاجة.",
      sensor: "MQ-2",
      actuators: "سيرفو + بازر",
      response: "5 - 15 ثانية",
      board: "اللوحة الداخلية",
      threshold: "تنبيه عند ارتفاع تركيز الغاز عن الحد الآمن",
      note: "يحتاج MQ-2 إلى فترة تسخين قبل إعطاء قراءة دقيقة ومستقرة.",
      steps: [
        "يرصد MQ-2 أي ارتفاع في تركيز الغاز.",
        "يحلل الأردوينو القراءة ويحدد وجود خطر.",
        "يعمل البازر لإطلاق إنذار فوري.",
        "يفتح السيرفو النافذة لتخفيف التركيز.",
      ],
      media: "أضف هنا GIF أو فيديو قصير يوضح لحظة فتح النافذة مع الإنذار.",
    },
    wash: {
      title: "حماية الغسيل من المطر",
      badge: "استجابة فورية",
      summary: "ينقل الغسيل إلى الداخل مباشرة عند نزول المطر، مع تأخير جفاف قصير بعد توقف المطر.",
      sensor: "Rain Sensor",
      actuators: "سيرفو إدخال/إخراج",
      response: "< 0.1 ثانية",
      board: "اللوحة الداخلية",
      threshold: "تأخير جفاف 2 ثانية بعد توقف المطر",
      note: "يتم التحقق من الاستقرار قبل إعادة النظام لوضعه الطبيعي.",
      steps: [
        "يكتشف حساس المطر أول قطرات على السطح.",
        "تصل الإشارة إلى الأردوينو بشكل مباشر.",
        "يحرك السيرفو ذراع الإدخال/الإخراج.",
        "يعود النظام إلى وضع الاستعداد بعد 2 ثانية.",
      ],
      media: "يمكنك إضافة صورة أو مقطع قصير لحركة السيرفو أثناء المطر.",
    },
    irrigation: {
      title: "الري الذكي",
      badge: "توفير الماء",
      summary: "يقيس رطوبة التربة ويشغل المضخة فقط عند الحاجة للحفاظ على الماء.",
      sensor: "Soil Moisture",
      actuators: "ريليه + مضخة",
      response: "فوري",
      board: "اللوحة الخارجية",
      threshold: "جاف > 700، رطب < 400، مع تأخير 2 ثانية بعد الإيقاف",
      note: "تتغير العتبة حسب نوع التربة والمجسم المستخدم في الاختبار.",
      steps: [
        "يقرأ الحساس نسبة الرطوبة في التربة.",
        "يقارن الأردوينو القراءة بالحدود المحددة.",
        "تعمل المضخة عند الجفاف فقط.",
        "تتوقف المضخة بعد الوصول للرطوبة المناسبة.",
      ],
      media: "ضع صورة لوصلة المضخة أو لقطة شاشة للكود الخاص بالعتبات.",
    },
    lighting: {
      title: "إنارة الشارع الذكية",
      badge: "توفير الطاقة",
      summary: "تضيء النقاط الأربع عند مرور شخص أو جسم، وتستمر لفترة محددة قابلة للتمديد.",
      sensor: "4 × IR",
      actuators: "4 × LED",
      response: "< 0.1 ثانية",
      board: "اللوحة الخارجية",
      threshold: "فلتر 50ms + مدة إضاءة 7 ثوانٍ قابلة للتمديد",
      note: "يساعد الفلتر على تقليل الاستجابات الكاذبة والحفاظ على ثبات القراءة.",
      steps: [
        "تلتقط الحساسات مرور الجسم على مسار الشارع.",
        "يتم تأكيد الحركة عبر فلتر 50ms.",
        "تعمل LED المناسبة أو جميعها حسب التصميم.",
        "تبقى الإضاءة فعالة لمدة 7 ثوانٍ أو أكثر عند الحاجة.",
      ],
      media: "أضف هنا صورة توزيع حساسات IR أو مشهد الإضاءة أثناء المرور.",
    },
    waste: {
      title: "الحاوية الذكية",
      badge: "تشجيع بيئي",
      summary: "يفتح الغطاء تلقائيًا ويعرض رسالة تشجيعية مع نغمة بسيطة عند التفاعل.",
      sensor: "Ultrasonic",
      actuators: "سيرفو + LCD + بازر",
      response: "0.2 - 0.3 ثانية",
      board: "لوحة الحاوية",
      threshold: "مهلة منع التكرار 2 ثانية",
      note: "تمنع المهلة تكرار الفتح المتتابع وتحافظ على استقرار العرض.",
      steps: [
        "يقيس Ultrasonic المسافة أمام الغطاء.",
        "يفتح السيرفو الحاوية عند الاقتراب.",
        "تظهر الرسالة على شاشة LCD.",
        "يصدر البازر نغمة ثم يعود للنمط العادي.",
      ],
      media: "ضع هنا لقطة لشاشة LCD أو صورة لآلية الغطاء الذكي.",
    },
  };

  const modal = document.querySelector("#system-modal");
  const modalFields = modal
    ? {
        title: modal.querySelector("[data-modal-title]"),
        badge: modal.querySelector("[data-modal-badge]"),
        summary: modal.querySelector("[data-modal-summary]"),
        sensor: modal.querySelector("[data-modal-sensor]"),
        actuators: modal.querySelector("[data-modal-actuators]"),
        response: modal.querySelector("[data-modal-response]"),
        board: modal.querySelector("[data-modal-board]"),
        threshold: modal.querySelector("[data-modal-threshold]"),
        note: modal.querySelector("[data-modal-note]"),
        steps: modal.querySelector("[data-modal-steps]"),
        media: modal.querySelector("[data-modal-media]"),
      }
    : null;
  const modalClose = modal ? modal.querySelector("[data-modal-close]") : null;
  let lastTrigger = null;

  const fillModal = (system) => {
    if (!modalFields) {
      return;
    }

    if (modalFields.title) modalFields.title.textContent = system.title;
    if (modalFields.badge) modalFields.badge.textContent = system.badge;
    if (modalFields.summary) modalFields.summary.textContent = system.summary;
    if (modalFields.sensor) modalFields.sensor.textContent = system.sensor;
    if (modalFields.actuators) modalFields.actuators.textContent = system.actuators;
    if (modalFields.response) modalFields.response.textContent = system.response;
    if (modalFields.board) modalFields.board.textContent = system.board;
    if (modalFields.threshold) modalFields.threshold.textContent = system.threshold;
    if (modalFields.note) modalFields.note.textContent = system.note;
    if (modalFields.media) modalFields.media.textContent = system.media;

    if (modalFields.steps) {
      modalFields.steps.innerHTML = system.steps.map((step) => `<li>${step}</li>`).join("");
    }
  };

  const openModal = (key, trigger) => {
    const system = systemData[key];
    if (!modal || !modalFields || !system) {
      return;
    }

    lastTrigger = trigger || document.activeElement;
    fillModal(system);
    modal.hidden = false;
    modal.classList.add("is-open");
    document.body.classList.add("modal-open");
    modalClose?.focus();
  };

  const closeModal = () => {
    if (!modal) {
      return;
    }

    modal.classList.remove("is-open");
    modal.hidden = true;
    document.body.classList.remove("modal-open");

    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  };

  document.querySelectorAll("[data-system-trigger]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openModal(trigger.dataset.systemTrigger || "", trigger);
    });
  });

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal || event.target.closest("[data-modal-close]")) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });
  }

  document.querySelectorAll("[data-upload-card]").forEach((card) => {
    const input = card.querySelector("[data-preview-input]");
    const image = card.querySelector("[data-preview-image]");
    const video = card.querySelector("[data-preview-video]");
    const placeholder = card.querySelector("[data-preview-placeholder]");
    let objectUrl = "";

    const resetPreview = () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
        objectUrl = "";
      }

      if (image) {
        image.removeAttribute("src");
        image.hidden = true;
      }

      if (video) {
        video.removeAttribute("src");
        video.hidden = true;
        video.load?.();
      }

      if (placeholder) {
        placeholder.hidden = false;
      }

      card.classList.remove("is-filled");
    };

    if (!input) {
      return;
    }

    input.addEventListener("change", () => {
      const file = input.files && input.files[0];
      if (!file) {
        resetPreview();
        return;
      }

      if (!file.type.startsWith("image/") && !file.type.startsWith("video/")) {
        resetPreview();
        return;
      }

      resetPreview();

      objectUrl = URL.createObjectURL(file);
      if (file.type.startsWith("video/") && video) {
        video.src = objectUrl;
        video.hidden = false;
        video.controls = true;
      } else if (image) {
        image.src = objectUrl;
        image.hidden = false;
      }

      if (placeholder) {
        placeholder.hidden = true;
      }

      card.classList.add("is-filled");
    });
  });

  document.querySelectorAll("[data-demo-form]").forEach((form) => {
    const status = form.querySelector("[data-form-status]");
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (status) {
        status.textContent = "تم تجهيز النموذج داخل الموقع. اربطه لاحقًا بخدمة الإرسال أو البريد الخاص بك.";
      }

      form.reset();
    });
  });

  document.querySelectorAll(".download-card[href='#']").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
    });
  });
})();
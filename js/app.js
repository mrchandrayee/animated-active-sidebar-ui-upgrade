(() => {
  const iconMarkup = {
    dashboard: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>',
    analytics: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20V12M12 20V5M19 20V9"/></svg>',
    users: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 20v-1.5a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V20M9.5 10.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM16 4a3.5 3.5 0 0 1 0 6.8M17 14.5a4 4 0 0 1 4 4V20"/></svg>',
    payments: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 9h19M6 14h4"/></svg>',
    downloads: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 17v3h16v-3"/></svg>',
    settings: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.1 1.9-2 2-1.9-1.1-.2.1-2.1.9-.5 2.1h-2.8l-.5-2.1-2.1-.9-.2-.1-1.9 1.1-2-2 1.1-1.9-.1-.2-.9-2.1L1.5 12v-2.8l2.1-.5.9-2.1.1-.2-1.1-1.9 2-2 1.9 1.1.2-.1 2.1-.9.5-2.1H13l.5 2.1 2.1.9.2.1 1.9-1.1 2 2-1.1 1.9.1.2.9 2.1 2.1.5V12l-2.1.5-.9 2.1Z" transform="translate(1.4 1.4) scale(.88)"/></svg>'
  };
  document.querySelectorAll(".menu-icon[data-icon]").forEach(node => {
    node.innerHTML = iconMarkup[node.dataset.icon] || "";
  });

  const premiumSidebar = document.querySelector("#premiumSidebar");
  const premiumMenu = premiumSidebar.querySelector(".premium-menu");
  const pill = document.querySelector("#activePill");
  const premiumItems = [...premiumMenu.querySelectorAll(".menu-item")];

  function movePill(item, animate=true) {
    const offset = item.offsetTop - premiumMenu.offsetTop;
    if (animate) {
      pill.classList.remove("is-moving");
      void pill.offsetWidth;
      pill.classList.add("is-moving");
    }
    pill.style.transform = `translateY(${offset}px)`;
  }
  function setActive(item, animate=true) {
    premiumItems.forEach(button => {
      const active = button === item;
      button.classList.toggle("active",active);
      button.setAttribute("aria-current",active?"page":"false");
    });
    movePill(item,animate);
  }
  premiumItems.forEach(item => item.addEventListener("click",()=>setActive(item)));
  requestAnimationFrame(()=>movePill(premiumMenu.querySelector(".active"),false));

  const basicMenu = document.querySelector(".basic-menu");
  basicMenu.querySelectorAll(".menu-item").forEach(item => {
    item.addEventListener("click",()=>{
      basicMenu.querySelectorAll(".menu-item").forEach(button=>button.classList.toggle("active",button===item));
    });
  });

  document.querySelectorAll(".theme-btn").forEach(button=>{
    button.addEventListener("click",()=>{
      const dark=button.dataset.theme==="dark";
      premiumSidebar.classList.toggle("dark-mode",dark);
      document.querySelectorAll(".theme-btn").forEach(themeButton=>{
        const active=themeButton===button;
        themeButton.classList.toggle("active",active);
        themeButton.setAttribute("aria-pressed",String(active));
      });
    });
  });

  document.querySelectorAll(".collapse-btn").forEach(button=>{
    button.addEventListener("click",()=>{
      const sidebar=button.closest(".sidebar");
      const collapsed=sidebar.classList.toggle("collapsed");
      button.setAttribute("aria-pressed",String(collapsed));
      button.setAttribute("aria-label",collapsed?"Expand sidebar":"Collapse sidebar");
      if(sidebar===premiumSidebar){
        requestAnimationFrame(()=>{
          const active=premiumMenu.querySelector(".menu-item.active");
          movePill(active,false);
        });
      }
    });
  });

  window.addEventListener("resize",()=>{
    const active=premiumMenu.querySelector(".menu-item.active");
    movePill(active,false);
  });
})();
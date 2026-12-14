/* 知行家 · 品牌级精绘线性与双色矢量图标库（彻底取代生硬系统 Emoji，统一绿/米色高级审美） */
window.ICO = {
  // iOS 状态栏右侧真实图标簇（信号 + Wi-Fi + 电量）
  iosSignals(dark) {
    const fg = dark ? '#F1F5F3' : '#1E2A23';
    return `
      <span class="ios-indicators" aria-hidden="true">
        <svg width="16" height="11" viewBox="0 0 16 11" fill="none">
          <rect x="0.5" y="7" width="2.4" height="3.5" rx="0.8" fill="${fg}"/>
          <rect x="4.3" y="5" width="2.4" height="5.5" rx="0.8" fill="${fg}"/>
          <rect x="8.1" y="2.8" width="2.4" height="7.7" rx="0.8" fill="${fg}"/>
          <rect x="11.9" y="0.6" width="2.4" height="9.9" rx="0.8" fill="${fg}"/>
        </svg>
        <svg width="14" height="11" viewBox="0 0 15 11" fill="none">
          <path d="M7.5 8.8a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Z" fill="${fg}"/>
          <path d="M4.6 6.8a4.2 4.2 0 0 1 5.8 0" stroke="${fg}" stroke-width="1.4" stroke-linecap="round"/>
          <path d="M2.2 4.4a7.6 7.6 0 0 1 10.6 0" stroke="${fg}" stroke-width="1.4" stroke-linecap="round"/>
        </svg>
        <svg width="24" height="11.5" viewBox="0 0 24 12" fill="none">
          <rect x="0.7" y="1" width="19.6" height="10" rx="3" stroke="${fg}" stroke-opacity="0.45" stroke-width="1.1"/>
          <rect x="2.2" y="2.5" width="15.2" height="7" rx="1.7" fill="${fg}"/>
          <path d="M21.8 4.2v3.6a1.4 1.4 0 0 0 0-3.6Z" fill="${fg}" fill-opacity="0.45"/>
        </svg>
      </span>
    `;
  },

  // 真实微信小程序右上角胶囊按钮
  wxCapsule() {
    return `
      <div class="wx-capsule" aria-label="小程序胶囊按钮">
        <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
          <circle cx="3.5" cy="7" r="1.45" fill="#1F2B24"/>
          <circle cx="9" cy="7" r="2.1" fill="#1F2B24"/>
          <circle cx="14.5" cy="7" r="1.45" fill="#1F2B24"/>
        </svg>
        <span class="sep"></span>
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="6" stroke="#1F2B24" stroke-width="1.4"/>
          <circle cx="8" cy="8" r="2.3" fill="#1F2B24"/>
        </svg>
      </div>
    `;
  },

  // 通用线性图标
  svg(name, size = 18, cls = '') {
    const paths = {
      menu: '<path d="M4 7h16M4 12h11M4 17h14"/>',
      sparkles: '<path d="M12 3l1.7 4.7L18.5 9.5l-4.8 1.8L12 16l-1.7-4.7L5.5 9.5l4.8-1.8L12 3z"/><path d="M19 3v3M20.5 4.5h-3M5 17v2.5M6.25 18.25h-2.5"/>',
      chat: '<path d="M20 11.5a7.5 7.5 0 0 1-11.2 6.5L4 19.5l1.3-4.3A7.5 7.5 0 1 1 20 11.5Z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" stroke-width="2.2"/>',
      chatFill: '<path d="M20 11.5a7.5 7.5 0 0 1-11.2 6.5L4 19.5l1.3-4.3A7.5 7.5 0 1 1 20 11.5Z" fill="currentColor" fill-opacity="0.16"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" stroke-width="2.4"/>',
      heartHand: '<path d="M12 20s-7-4.5-8.5-9A4.7 4.7 0 0 1 12 6.6 4.7 4.7 0 0 1 20.5 11C19 15.5 12 20 12 20Z"/>',
      heartFill: '<path d="M12 20s-7-4.5-8.5-9A4.7 4.7 0 0 1 12 6.6 4.7 4.7 0 0 1 20.5 11C19 15.5 12 20 12 20Z" fill="currentColor" fill-opacity="0.18"/>',
      crown: '<path d="M3.5 17.5h17l-1.2-9.5-4.3 3.5L12 6l-3 5.5-4.3-3.5-1.2 9.5Z"/><path d="M5 20.5h14"/>',
      crownFill: '<path d="M3.5 17.5h17l-1.2-9.5-4.3 3.5L12 6l-3 5.5-4.3-3.5-1.2 9.5Z" fill="currentColor" fill-opacity="0.18"/><path d="M5 20.5h14"/>',
      mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6"/>',
      image: '<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="8.5" cy="9.5" r="1.4"/><path d="M20.5 15.5l-4.5-4.5-6.5 6.5"/>',
      bolt: '<path d="M13 3L5.5 13h6L10.5 21 18.5 11h-6L13 3Z"/>',
      keyboard: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M7 9.5h.01M10.3 9.5h.01M13.7 9.5h.01M17 9.5h.01M7 13h.01M17 13h.01M9.5 15h5"/>',
      plus: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
      refresh: '<path d="M20 11a8 8 0 1 0 2 5.3"/><path d="M20 4v7h-7"/>',
      wind: '<path d="M4 9h11a2.5 2.5 0 1 0-2.5-2.5"/><path d="M4 13h14a2.5 2.5 0 1 1-2.5 2.5"/><path d="M4 17h7.5"/>',
      copy: '<rect x="9" y="9" width="11" height="11" rx="2.2"/><path d="M5 15H4.8A1.8 1.8 0 0 1 3 13.2V4.8A1.8 1.8 0 0 1 4.8 3h8.4A1.8 1.8 0 0 1 15 4.8V5"/>',
      book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5V5.5Z"/><path d="M8 7h8M8 11h6"/>',
      shield: '<path d="M12 3l7 3v5.5c0 4.6-3 8.1-7 9.5-4-1.4-7-4.9-7-9.5V6l7-3Z"/><path d="M9.2 12.2l1.9 1.9 3.9-4.1"/>',
      shieldAlert: '<path d="M12 3l7 3v5.5c0 4.6-3 8.1-7 9.5-4-1.4-7-4.9-7-9.5V6l7-3Z"/><path d="M12 8.5v4M12 15.5h.01"/>',
      users: '<circle cx="9" cy="8.5" r="3"/><path d="M3.5 18.5a5.5 5.5 0 0 1 11 0"/><circle cx="16.5" cy="9.5" r="2.3"/><path d="M16.5 14a4.2 4.2 0 0 1 4 4.5"/>',
      usersFill: '<circle cx="9" cy="8.5" r="3" fill="currentColor" fill-opacity="0.16"/><path d="M3.5 18.5a5.5 5.5 0 0 1 11 0"/><circle cx="16.5" cy="9.5" r="2.3"/><path d="M16.5 14a4.2 4.2 0 0 1 4 4.5"/>',
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3 12h2M19 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
      sunFill: '<circle cx="12" cy="12" r="4" fill="currentColor" fill-opacity="0.22"/><path d="M12 3v2M12 19v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3 12h2M19 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
      moon: '<path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10Z"/>',
      send: '<path d="M21 3L10 14"/><path d="M21 3l-6.5 18-3.8-7.7L3 9.5 21 3Z"/>',
      check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
      checkCircle: '<circle cx="12" cy="12" r="9"/><path d="M8.5 12.3l2.3 2.3 4.7-4.8"/>',
      chevronRight: '<path d="M9 6l6 6-6 6"/>',
      chevronDown: '<path d="M6 9l6 6 6-6"/>',
      lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
      bell: '<path d="M18 8.5A6 6 0 0 0 6 8.5c0 6-2 7.5-2 7.5h16s-2-1.5-2-7.5Z"/><path d="M10.2 19a2 2 0 0 0 3.6 0"/>',
      phone: '<path d="M6.5 4.5h3l1.3 3.6-1.8 1.5a11 11 0 0 0 5.4 5.4l1.5-1.8 3.6 1.3v3a1.8 1.8 0 0 1-1.8 1.8A14.5 14.5 0 0 1 4.7 6.3 1.8 1.8 0 0 1 6.5 4.5Z"/>',
      leaf: '<path d="M19.5 4.5C12 4.5 6 8.5 5 16.5c4.5 1.5 11.5 0 14.5-12Z"/><path d="M5 19.5c2-4 5.5-7.5 10.5-10"/>',
      wechat: '<path d="M9.5 4.5C5.6 4.5 2.5 7 2.5 10.2c0 1.8 1 3.4 2.6 4.4L4.4 17l2.5-1.2c.8.2 1.7.4 2.6.4"/><path d="M15 9c3.3 0 6 2.2 6 4.9 0 1.5-.8 2.8-2.1 3.7l.6 2-2.1-1a7.4 7.4 0 0 1-2.4.4c-3.3 0-6-2.2-6-4.9S11.7 9 15 9Z"/>',
      chart: '<path d="M4 19.5h16"/><path d="M7 15.5v-4M12 15.5v-8M17 15.5v-6"/>',
      sliders: '<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.2" fill="#FFF"/><circle cx="15" cy="17" r="2.2" fill="#FFF"/>',
      eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.7"/>',
      layers: '<path d="M12 3l8.5 4.5L12 12 3.5 7.5 12 3Z"/><path d="M3.5 12L12 16.5 20.5 12"/><path d="M3.5 16.5L12 21l8.5-4.5"/>',
      headphones: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3.5" y="13.5" width="3.5" height="6" rx="1.5"/><rect x="17" y="13.5" width="3.5" height="6" rx="1.5"/>',
      feather: '<path d="M20 4c-3.5.5-7 2.5-9.5 5.5L5 19l9.5-5.5C17.5 11 19.5 7.5 20 4Z"/><path d="M5 19l9-9"/>',
      alertCircle: '<circle cx="12" cy="12" r="9"/><path d="M12 8v4.5M12 16h.01"/>',
      play: '<polygon points="7 5 19 12 7 19 7 5" fill="currentColor" fill-opacity="0.18"/>',
      video: '<rect x="3" y="6" width="13" height="12" rx="2.5"/><path d="M16 10l5-3v10l-5-3v-4Z"/>',
      videoFill: '<rect x="3" y="6" width="13" height="12" rx="2.5" fill="currentColor" fill-opacity="0.18"/><path d="M16 10l5-3v10l-5-3v-4Z"/>',
      share: '<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.3 10.8l7.4-4.1M8.3 13.2l7.4 4.1"/>',
      award: '<circle cx="12" cy="8.5" r="5"/><path d="M8.5 13l-1.5 8 5-2.5 5 2.5-1.5-8"/>',
      star: '<polygon points="12 3 14.9 8.8 21.2 9.7 16.6 14.1 17.7 20.4 12 17.4 6.3 20.4 7.4 14.1 2.8 9.7 9.1 8.8 12 3"/>',
      starFill: '<polygon points="12 3 14.9 8.8 21.2 9.7 16.6 14.1 17.7 20.4 12 17.4 6.3 20.4 7.4 14.1 2.8 9.7 9.1 8.8 12 3" fill="currentColor" fill-opacity="0.22"/>',
      puzzle: '<path d="M10 4a2 2 0 1 1 4 0h3a2 2 0 0 1 2 2v3a2 2 0 1 1 0 4v3a2 2 0 0 1-2 2h-3a2 2 0 1 0-4 0H7a2 2 0 0 1-2-2v-3a2 2 0 1 0 0-4V6a2 2 0 0 1 2-2h3Z"/>'
    };
    const body = paths[name] || paths.sparkles;
    return `<svg class="ico-svg ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }
};

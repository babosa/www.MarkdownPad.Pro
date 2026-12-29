/* ==========================================================================
   MarkdownPad.Pro 官网 — 轻量 Markdown 渲染器
   与产品原型同源：解析 → 净化 → 增强。用于官网的实时预览与主题画廊。
   ========================================================================== */
(function (global) {
  'use strict';

  var ASSETS = {};
  var I18N = { zh: {}, en: {} };
  var LANG = 'zh';

  function setLang(l) { LANG = l === 'en' ? 'en' : 'zh'; }
  function setAssets(a) { ASSETS = a || {}; }
  function setDict(d) { I18N = d || { zh: {}, en: {} }; }
  function L(s) {
    var d = I18N[LANG] || {};
    return Object.prototype.hasOwnProperty.call(d, s) ? d[s] : s;
  }

  /* ---------- 原始 HTML 支持：净化、资源解析、缺失图片占位（与产品 0.5.0 同源） ---------- */
  var HTML_FORBID_TAGS = { SCRIPT:1, STYLE:1, IFRAME:1, OBJECT:1, EMBED:1, FORM:1, BUTTON:1, TEXTAREA:1, SELECT:1, TEMPLATE:1, LINK:1, META:1, BASE:1, FRAME:1, FRAMESET:1, AUDIO:1, VIDEO:1, SOURCE:1, TRACK:1 };
  var HTML_ALLOW_ATTRS = { 'class':1, id:1, title:1, align:1, width:1, height:1, open:1, colspan:1, rowspan:1, start:1, style:1, href:1, target:1, rel:1, alt:1, src:1, type:1, value:1, disabled:1, checked:1, summary:1 };
  var HTML_INLINE_TAGS = { span:1, mark:1, kbd:1, strong:1, em:1, b:1, i:1, u:1, s:1, del:1, ins:1, sub:1, sup:1, small:1, abbr:1, code:1, a:1, img:1, br:1, wbr:1, q:1, cite:1, time:1, var:1, samp:1 };
  var HTML_VOID_TAGS = { area:1, base:1, br:1, col:1, embed:1, hr:1, img:1, input:1, link:1, meta:1, param:1, source:1, track:1, wbr:1 };

  function resolveAssetSrc(src) {
    var v = String(src || '').trim();
    if (ASSETS[v]) return ASSETS[v];
    if (/^data:image\/(?:png|jpeg|gif|webp|svg\+xml);base64,/i.test(v) && v.length < 23000000) return v;
    return null;
  }
  function missingImgText(src) {
    return L('图片不可用：') + String(src || '').slice(0, 100);
  }
  function missingImgHtml(src) {
    return '<span class="missing">' + esc(missingImgText(src)) + '</span>';
  }
  function missingImgNode(src) {
    var el = document.createElement('span');
    el.className = 'missing';
    el.textContent = missingImgText(src);
    return el;
  }
  function cleanStyleValue(value) {
    return String(value || '').replace(/(^|;)\s*position\s*:\s*fixed\b[^;]*/gi, '$1').trim();
  }
  function sanitizeHtml(raw) {
    var box = document.createElement('template');
    box.innerHTML = String(raw || '');
    function walk(parent) {
      var kids = Array.prototype.slice.call(parent.childNodes);
      for (var i = 0; i < kids.length; i++) {
        var child = kids[i];
        if (child.nodeType === 8) { child.parentNode.removeChild(child); continue; }
        if (child.nodeType !== 1) continue;
        if (HTML_FORBID_TAGS[child.tagName.toUpperCase()]) { child.parentNode.removeChild(child); continue; }
        var attrs = Array.prototype.slice.call(child.attributes);
        var replaced = false;
        for (var k = 0; k < attrs.length; k++) {
          var name = attrs[k].name.toLowerCase(), value = attrs[k].value;
          if (!HTML_ALLOW_ATTRS[name] && name.indexOf('data-') !== 0 && name.indexOf('aria-') !== 0) {
            child.removeAttribute(attrs[k].name); continue;
          }
          if (name === 'style') {
            var next = cleanStyleValue(value);
            if (next) child.setAttribute('style', next); else child.removeAttribute('style');
          } else if (name === 'href') {
            if (/^\s*javascript:/i.test(value)) child.removeAttribute(attrs[k].name);
          } else if (name === 'src') {
            var real = resolveAssetSrc(value);
            if (real) child.setAttribute('src', real);
            else { child.parentNode.replaceChild(missingImgNode(value), child); replaced = true; break; }
          } else if (name === 'target' && child.tagName.toUpperCase() === 'A') {
            child.setAttribute('rel', 'noopener noreferrer');
          }
        }
        if (!replaced) walk(child);
      }
    }
    walk(box.content);
    return box.innerHTML;
  }
  function sanitizeInlineTag(slash, tag, attrStr) {
    tag = String(tag || '').toLowerCase();
    if (!HTML_INLINE_TAGS[tag]) return '';
    if (slash) return '</' + tag + '>';
    var tpl = document.createElement('template');
    tpl.innerHTML = '<' + tag + (attrStr || '') + '>';
    var el = tpl.content.firstChild;
    if (!el) return '';
    var list = Array.prototype.slice.call(el.attributes), attrs = '';
    for (var i = 0; i < list.length; i++) {
      var name = list[i].name.toLowerCase(), value = list[i].value;
      if (!HTML_ALLOW_ATTRS[name] && name.indexOf('data-') !== 0 && name.indexOf('aria-') !== 0) continue;
      if (name === 'href' && /^\s*javascript:/i.test(value)) continue;
      if (name === 'src') {
        var real = resolveAssetSrc(value);
        if (!real) return missingImgHtml(value);
        value = real;
      }
      if (name === 'style') { value = cleanStyleValue(value); if (!value) continue; }
      attrs += ' ' + name + '="' + String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '"';
      if (name === 'target' && tag === 'a') attrs += ' rel="noopener noreferrer"';
    }
    return '<' + tag + attrs + '>';
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function slugify(s) {
    return String(s).toLowerCase().trim()
      .replace(/[^\w\u4e00-\u9fa5\s-]/g, '')
      .replace(/\s+/g, '-') || 'section';
  }

  function stripInline(s) {
    return String(s).replace(/[*_`~^=+$\[\]\\]/g, '').replace(/\s+/g, ' ').trim();
  }

  function tex(raw) {
    var t = String(raw).replace(/\\ce\{([^{}]*)\}/g, '$1');
    for (var k = 0; k < 4; k++) {
      t = t.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g,
        '<span class="frac"><span class="num">$1</span><span class="den">$2</span></span>');
    }
    t = t.replace(/\\partial/g, '∂').replace(/\\alpha/g, 'α').replace(/\\beta/g, 'β')
      .replace(/\\nabla/g, '∇').replace(/\\times/g, '×').replace(/\\cdot/g, '·')
      .replace(/\\le/g, '≤').replace(/\\ge/g, '≥').replace(/\\sum/g, '∑')
      .replace(/\\int/g, '∫').replace(/\\infty/g, '∞').replace(/\\pi/g, 'π');
    t = t.replace(/\^2/g, '<sup>2</sup>').replace(/\^3/g, '<sup>3</sup>')
      .replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>')
      .replace(/_\{([^}]+)\}/g, '<sub>$1</sub>');
    return t;
  }

  var EMOJI = {
    smile: '😄', sparkles: '✨', rocket: '🚀', bulb: '💡',
    white_check_mark: '✅', warning: '⚠️', fire: '🔥', tada: '🎉', book: '📖', star: '⭐'
  };

  function inline(text, ctx) {
    var codes = [];
    text = String(text).replace(/`([^`\n]+)`/g, function (m, c) {
      codes.push(c); return '\u0001' + (codes.length - 1) + '\u0002';
    });
    var s = esc(text);
    s = s.replace(/&lt;kbd&gt;(.*?)&lt;\/kbd&gt;/g, '<kbd>$1</kbd>');
    s = s.replace(/&lt;br\s*\/?&gt;/gi, '<br>');
    // 原始行内 HTML 直接保留（经白名单净化），不再当作转义文本
    s = s.replace(/&lt;(\/?)([a-zA-Z][a-zA-Z0-9-]*)(\s(?:"[^"]*"|'[^']*'|[^'"])*?)?(\/?)&gt;/g, function (m, slash, tag, attrs) {
      return sanitizeInlineTag(slash, tag, attrs || '');
    });

    var escs = [];
    s = s.replace(/\\([\\`*_{}\[\]()#+\-.!~^=+])/g, function (m, ch) {
      escs.push(ch); return '\u0005' + (escs.length - 1) + '\u0006';
    });

    if (ctx && ctx.abbrs) {
      Object.keys(ctx.abbrs).forEach(function (k) {
        var re = new RegExp('\\b' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'g');
        s = s.replace(re, '<abbr title="' + String(ctx.abbrs[k]).replace(/"/g, '&quot;') + '">' + k + '</abbr>');
      });
    }

    s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+=\s*(\d+)(?:x(\d+))?)?(?:\s+&quot;([^&]*)&quot;)?\)/g,
      function (m, alt, src, w, h, title) {
        var real = resolveAssetSrc(src);
        if (!real) return missingImgHtml(src);
        var img = '<img src="' + real + '" alt="' + alt + '"' +
          (w ? ' width="' + w + '"' : '') + (h ? ' height="' + h + '"' : '') + ' loading="lazy">';
        return title ? '<figure>' + img + '<figcaption>' + title + '</figcaption></figure>' : img;
      });

    if (ctx && ctx.refs) {
      s = s.replace(/\[([^\]]+)\]\[([^\]]+)\]/g, function (m, label, id) {
        var r = ctx.refs[id.toLowerCase()];
        return r ? '<a href="' + r.href + '"' + (r.title ? ' title="' + r.title + '"' : '') + '>' + label + '</a>' : m;
      });
    }

    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+&quot;([^&]*)&quot;)?\)/g, function (m, label, href, title) {
      return '<a href="' + href + '"' + (title ? ' title="' + title + '"' : '') + '>' + label + '</a>';
    });

    s = s.replace(/\[\^([^\]]+)\]/g, '<sup class="fn-ref"><a href="#fn-$1" id="fnref-$1">$1</a></sup>');
    s = s.replace(/&lt;(https?:\/\/[^\s&]+)&gt;/g, '<a href="$1">$1</a>');
    s = s.replace(/\[\[([^\]]+)\]\]/g, '<kbd>$1</kbd>');
    s = s.replace(/:([a-z_]+):/g, function (m, name) { return EMOJI[name] || m; });
    s = s.replace(/\$([^$\n]+)\$/g, function (m, t) { return '<span class="math-inline">' + tex(t) + '</span>'; });

    s = s.replace(/\*\*\*([^*\n]+)\*\*\*/g, '<strong><em>$1</em></strong>');
    s = s.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/__([^_\n]+)__/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^_\w])_([^_\n]+)_(?=[^_\w]|$)/g, '$1<em>$2</em>');
    s = s.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
    s = s.replace(/~~([^~\n]+)~~/g, '<del>$1</del>');
    s = s.replace(/~([^~\s]+)~/g, '<sub>$1</sub>');
    s = s.replace(/==([^=\n]+)==/g, '<mark>$1</mark>');
    s = s.replace(/\+\+([^+\n]+)\+\+/g, '<ins>$1</ins>');
    s = s.replace(/\^([^\s^\n]+)\^/g, '<sup>$1</sup>');
    s = s.replace(/ {2,}\n|\\\n/g, '<br>');

    s = s.replace(/\u0001(\d+)\u0002/g, function (m, i) { return '<code>' + esc(codes[+i]) + '</code>'; });
    s = s.replace(/\u0005(\d+)\u0006/g, function (m, i) { return escs[+i]; });
    return s;
  }

  function highlightCode(code, lang) {
    var s = esc(code);
    if (!/^(ts|tsx|js|jsx|javascript|typescript|json|bash|sh|py|python|html|css)$/.test(lang || '')) return s;
    var store = [];
    var keep = function (html) { store.push(html); return '\u0003' + (store.length - 1) + '\u0004'; };
    s = s.replace(/(\/\/[^\n]*|#[^\n]*)/g, function (m) { return keep('<span class="c-com">' + m + '</span>'); });
    s = s.replace(/(&quot;[^\n]*?&quot;|'[^'\n]*')/g, function (m) { return keep('<span class="c-str">' + m + '</span>'); });
    s = s.split(/(\u0003\d+\u0004)/).map(function (p) {
      if (/^\u0003\d+\u0004$/.test(p)) return p;
      p = p.replace(/\b(export|function|const|let|var|return|if|else|import|from|true|false|async|await|new|type|interface|class|def|for|while)\b/g, '<span class="c-kw">$1</span>');
      p = p.replace(/\b(\d+)\b/g, '<span class="c-num">$1</span>');
      return p;
    }).join('');
    s = s.replace(/\u0003(\d+)\u0004/g, function (m, i) { return store[+i]; });
    return s;
  }

  function codeBlock(code, lang) {
    var head = lang ? '<div class="code-head"><span>' + esc(lang) + '</span></div>' : '';
    return '<div class="codeblock">' + head + '<pre><code>' + highlightCode(code, lang) + '</code></pre></div>';
  }

  var mermaidUid = 0;
  function mermaidBlock(labels) {
    var mid = 'mArrow' + (++mermaidUid);
    var nodes = '';
    for (var i = 0; i < labels.length; i++) {
      var x = 6 + i * 130, last = i === labels.length - 1;
      nodes += '<rect x="' + x + '" y="18" width="112" height="46" rx="11" style="fill:' +
        (last ? 'var(--md-accent)' : 'var(--md-accent-soft)') + ';stroke:var(--md-accent);stroke-width:1.2"/>' +
        '<text x="' + (x + 56) + '" y="46" text-anchor="middle" font-size="11.5" font-weight="600" style="fill:' +
        (last ? '#ffffff' : 'var(--md-heading)') + '">' + esc(labels[i]) + '</text>';
      if (!last) {
        var ax = x + 112;
        nodes += '<line x1="' + (ax + 3) + '" y1="41" x2="' + (ax + 15) + '" y2="41" stroke="var(--md-accent)" stroke-width="1.8" marker-end="url(#' + mid + ')"/>';
      }
    }
    return '<div class="mermaid-fig"><svg viewBox="0 0 ' + (labels.length * 130 - 6) + ' 82" xmlns="http://www.w3.org/2000/svg" role="img">' +
      '<defs><marker id="' + mid + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--md-accent)"/></marker></defs>' +
      nodes + '</svg></div>';
  }

  function buildList(items, ctx) {
    function build(arr) {
      var out = '', i = 0;
      while (i < arr.length) {
        var base = arr[i].indent, tag = arr[i].ordered ? 'ol' : 'ul';
        var hasTask = false, k;
        for (k = i; k < arr.length && arr[k].indent >= base; k++) {
          if (arr[k].indent === base && /^\[([ xX])\]\s+/.test(arr[k].text)) hasTask = true;
        }
        out += '<' + tag + (hasTask ? ' class="contains-task-list"' : '') + '>';
        while (i < arr.length && arr[i].indent === base) {
          var it = arr[i]; i++;
          var children = [];
          while (i < arr.length && arr[i].indent > base) { children.push(arr[i]); i++; }
          var content, cls = '';
          var tm = it.text.match(/^\[([ xX])\]\s+(.*)$/);
          if (tm) {
            var done = tm[1].toLowerCase() === 'x';
            content = '<input class="task-list-item-checkbox"' + (done ? ' checked=""' : '') + ' disabled="" type="checkbox"> ' + inline(tm[2], ctx);
            cls = ' class="task-list-item"';
          } else {
            content = inline(it.text, ctx);
          }
          out += '<li' + cls + '>' + content + (children.length ? build(children) : '') + '</li>';
        }
        out += '</' + tag + '>';
      }
      return out;
    }
    return build(items);
  }

  function buildToc(headings) {
    var out = '<ul>';
    headings.forEach(function (h) {
      var lv = Math.min(h.level, 4);
      out += '<li style="padding-left:' + ((lv - 1) * 15) + 'px"><a href="#' + h.id + '">' + esc(h.text) + '</a></li>';
    });
    return out + '</ul>';
  }

  function isBlockStart(l) {
    return /^\s{0,3}(#{1,6}\s|>|```|~~~|:::|\$\$\s*$|\[TOC\]\s*$|([-*+]|\d+[.)])\s+)/i.test(l)
      || /^\s{0,3}([-*_])(\s*\1){2,}\s*$/.test(l)
      || /^\s*\|/.test(l);
  }

  var ALERT_TITLES = { note: '注意', tip: '提示', important: '重要', warning: '警告', caution: '小心' };
  var MERMAID_LABELS = {
    zh: ['Markdown 源码', '解析', '净化', '增强', 'HTML'],
    en: ['Markdown source', 'Parse', 'Sanitize', 'Enhance', 'HTML']
  };

  function renderMarkdown(md, opts) {
    opts = opts || {};
    var tocOn = opts.toc !== false;
    var src = String(md).replace(/\r\n/g, '\n');
    var lines = src.split('\n');
    var ctx = { headings: [], slugCount: {}, toc: tocOn };
    var body = '', i = 0, fm = null;

    if (lines[0] !== undefined && lines[0].trim() === '---') {
      var j0 = 1;
      while (j0 < lines.length && lines[j0].trim() !== '---') j0++;
      if (j0 < lines.length) {
        fm = {};
        for (var k0 = 1; k0 < j0; k0++) {
          var m0 = lines[k0].match(/^([\w-]+):\s*(.*)$/);
          if (m0) fm[m0[1]] = m0[2];
        }
        i = j0 + 1;
      }
    }

    var defs = {}, refs = {}, abbrs = {};
    for (var k = i; k < lines.length; k++) {
      var m = lines[k].match(/^\[\^([^\]]+)\]:\s*(.+)$/);
      if (m) { defs[m[1]] = m[2]; lines[k] = ''; continue; }
      m = lines[k].match(/^\[([^\^\]][^\]]*)\]:\s*(\S+)(?:\s+"([^"]*)")?\s*$/);
      if (m) { refs[m[1].toLowerCase()] = { href: m[2], title: m[3] || '' }; lines[k] = ''; continue; }
      m = lines[k].match(/^\*\[([^\]]+)\]:\s*(.+)$/);
      if (m) { abbrs[m[1]] = m[2]; lines[k] = ''; }
    }
    ctx.refs = refs; ctx.abbrs = abbrs;

    while (i < lines.length) {
      var line = lines[i];
      if (!line.trim()) { i++; continue; }

      var fm2 = line.match(/^(\s{0,3})(`{3,}|~{3,})\s*([\w+-]*)\s*$/);
      if (fm2) {
        var fc = fm2[2].charAt(0), lang = (fm2[3] || '').toLowerCase();
        var closeRe = new RegExp('^\\s{0,3}' + fc + '{3,}\\s*$');
        var j = i + 1, buf = [];
        while (j < lines.length && !closeRe.test(lines[j])) { buf.push(lines[j]); j++; }
        i = j + 1;
        if (lang === 'mermaid') body += mermaidBlock(opts.mermaidLabels || MERMAID_LABELS[LANG]);
        else body += codeBlock(buf.join('\n'), lang);
        continue;
      }

      if (/^\s*\$\$\s*$/.test(line)) {
        var j1 = i + 1, buf1 = [];
        while (j1 < lines.length && !/^\s*\$\$\s*$/.test(lines[j1])) { buf1.push(lines[j1]); j1++; }
        body += '<div class="math-block">' + tex(buf1.join(' ')) + '</div>';
        i = j1 + 1; continue;
      }

      // 原始 HTML 块：标签未闭合时跨空行合并，再统一净化
      if (/^\s{0,3}<\/?[a-zA-Z][a-zA-Z0-9-]*[\s>]/.test(line)) {
        var voidsH = /^(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/i;
        var jh = i, depthH = 0, bufH = [];
        while (jh < lines.length) {
          var lh = lines[jh];
          var tagsH = lh.match(/<\/?([a-zA-Z][a-zA-Z0-9-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g) || [];
          tagsH.forEach(function (t) {
            var mt = t.match(/^<\/?([a-zA-Z][a-zA-Z0-9-]*)/);
            if (!mt || voidsH.test(mt[1]) || /\/>$/.test(t)) return;
            depthH += /^<\//.test(t) ? -1 : 1;
          });
          bufH.push(lh); jh++;
          if (depthH <= 0) break;
        }
        i = jh;
        var cleanH = sanitizeHtml(bufH.join('\n'));
        if (cleanH.trim()) body += cleanH;
        continue;
      }

      var cm = line.match(/^:::\s*([\w-]+)\s*(.*)$/);
      if (cm) {
        var type = cm[1].toLowerCase(), title = cm[2] || '';
        var j2 = i + 1, buf2 = [];
        while (j2 < lines.length && !/^:::\s*$/.test(lines[j2])) { buf2.push(lines[j2]); j2++; }
        var inner = renderMarkdown(buf2.join('\n'), { toc: false }).html;
        body += '<div class="callout callout-' + type + '">' +
          (title ? '<div class="callout-title">' + inline(title, ctx) + '</div>' : '') +
          '<div class="callout-body">' + inner + '</div></div>';
        i = j2 + 1; continue;
      }

      if (/^\[TOC\]\s*$/i.test(line.trim())) { body += '<!--TOC-->'; i++; continue; }

      var hm = line.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/);
      if (hm) {
        var level = hm[1].length, raw = hm[2];
        var attrId = (raw.match(/\{#([\w-]+)/) || [])[1];
        var clean = raw.replace(/\s*\{[^}]*\}\s*$/, '');
        var slug = attrId || slugify(clean);
        if (ctx.slugCount[slug]) { ctx.slugCount[slug]++; slug = slug + '-' + ctx.slugCount[slug]; }
        else ctx.slugCount[slug] = 1;
        ctx.headings.push({ level: level, text: stripInline(clean), id: slug });
        body += '<h' + level + ' id="' + slug + '">' + inline(clean, ctx) + '</h' + level + '>';
        i++; continue;
      }

      if (/^\s{0,3}([-*_])(\s*\1){2,}\s*$/.test(line)) { body += '<hr>'; i++; continue; }

      if (/^\s{0,3}>\s?/.test(line)) {
        var j3 = i, buf3 = [];
        while (j3 < lines.length && /^\s{0,3}>\s?/.test(lines[j3])) { buf3.push(lines[j3].replace(/^\s{0,3}>\s?/, '')); j3++; }
        i = j3;
        var alert = buf3[0] && buf3[0].match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*$/i);
        if (alert) {
          var at = alert[1].toLowerCase();
          var innerA = renderMarkdown(buf3.slice(1).join('\n'), { toc: false }).html;
          body += '<div class="callout callout-' + at + '"><div class="callout-title">' + L(ALERT_TITLES[at]) + '</div><div class="callout-body">' + innerA + '</div></div>';
        } else {
          body += '<blockquote>' + renderMarkdown(buf3.join('\n'), { toc: false }).html + '</blockquote>';
        }
        continue;
      }

      var next = lines[i + 1];
      if (line.indexOf('|') >= 0 && next !== undefined && /^[\s|:-]+$/.test(next) && next.indexOf('-') >= 0 && next.indexOf('|') >= 0) {
        var splitRow = function (r) {
          return r.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map(function (c) { return c.trim().replace(/\\\|/g, '|'); });
        };
        var head = splitRow(line);
        var aligns = splitRow(next).map(function (c) {
          return (c.charAt(0) === ':' && c.charAt(c.length - 1) === ':') ? 'center' : (c.charAt(c.length - 1) === ':' ? 'right' : 'left');
        });
        var j4 = i + 2, rows = [];
        while (j4 < lines.length && lines[j4].trim() && lines[j4].indexOf('|') >= 0) { rows.push(splitRow(lines[j4])); j4++; }
        var t = '<div class="table-wrap"><table><thead><tr>';
        head.forEach(function (c, kk) { t += '<th style="text-align:' + (aligns[kk] || 'left') + '">' + inline(c, ctx) + '</th>'; });
        t += '</tr></thead><tbody>';
        rows.forEach(function (r) {
          t += '<tr>';
          head.forEach(function (_, kk) { t += '<td style="text-align:' + (aligns[kk] || 'left') + '">' + inline(r[kk] || '', ctx) + '</td>'; });
          t += '</tr>';
        });
        body += t + '</tbody></table></div>';
        i = j4; continue;
      }

      if (/^\s{0,3}([-*+]|\d+[.)])\s+/.test(line)) {
        var j5 = i, items = [];
        while (j5 < lines.length) {
          var l = lines[j5];
          var lm = l.match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/);
          if (lm) {
            items.push({ indent: lm[1].length, ordered: /\d/.test(lm[2]), text: lm[3] });
            j5++;
          } else if (l.trim() && /^\s{2,}/.test(l) && items.length) {
            items[items.length - 1].text += '\n' + l.trim();
            j5++;
          } else break;
        }
        i = j5;
        body += buildList(items, ctx);
        continue;
      }

      if (/^ {4}\S/.test(line)) {
        var j6 = i, buf6 = [];
        while (j6 < lines.length && (/^ {4}/.test(lines[j6]) || !lines[j6].trim())) { buf6.push(lines[j6].replace(/^ {4}/, '')); j6++; }
        body += codeBlock(buf6.join('\n').replace(/\s+$/, ''), '');
        i = j6; continue;
      }

      if (lines[i + 1] && /^\s{0,3}:\s+/.test(lines[i + 1]) && !isBlockStart(line)) {
        var j7 = i, dl = '<dl>';
        while (j7 < lines.length) {
          var def = lines[j7 + 1] && lines[j7 + 1].match(/^\s{0,3}:\s+(.*)$/);
          if (!lines[j7].trim() || !def) break;
          dl += '<dt>' + inline(lines[j7], ctx) + '</dt><dd>' + inline(def[1], ctx) + '</dd>';
          j7 += 2;
        }
        body += dl + '</dl>';
        i = j7; continue;
      }

      var j8 = i + 1, buf8 = [line];
      while (j8 < lines.length && lines[j8].trim() && !isBlockStart(lines[j8])) { buf8.push(lines[j8]); j8++; }
      body += '<p>' + inline(buf8.join('\n'), ctx) + '</p>';
      i = j8;
    }

    var fnIds = Object.keys(defs);
    if (fnIds.length) {
      body += '<section class="footnotes"><hr><ol>';
      fnIds.forEach(function (id) {
        body += '<li id="fn-' + id + '">' + inline(defs[id], ctx) + ' <a href="#fnref-' + id + '" class="fn-back">↩</a></li>';
      });
      body += '</ol></section>';
    }

    var tocHtml = ctx.headings.length
      ? '<nav class="toc"><div class="toc-title">' + L('目录') + '</div>' + buildToc(ctx.headings) + '</nav>' : '';
    if (body.indexOf('<!--TOC-->') >= 0) {
      body = body.replace('<!--TOC-->', tocOn ? tocHtml : '');
    } else if (tocOn && tocHtml && opts.autoToc) {
      body = tocHtml + body;
    }
    return { html: body, headings: ctx.headings, fm: fm };
  }

  /* 源码高亮（用于 Hero 的编辑器示意） */
  function highlightMD(text) {
    var lines = String(text).split('\n');
    var inFence = false, inFM = false;
    return lines.map(function (line, idx) {
      var l = esc(line);
      if (idx === 0 && line.trim() === '---') { inFM = true; return '<span class="tk-meta">' + l + '</span>'; }
      if (inFM) { if (line.trim() === '---') inFM = false; return '<span class="tk-meta">' + l + '</span>'; }
      if (/^\s{0,3}(`{3,}|~{3,})/.test(line)) { inFence = !inFence; return '<span class="tk-code">' + l + '</span>'; }
      if (inFence) return '<span class="tk-code">' + l + '</span>';
      if (/^\s{0,3}#{1,6}\s/.test(line)) return '<span class="tk-h">' + l + '</span>';
      if (/^\s{0,3}([-*_])\s*(\1\s*){2,}$/.test(line)) return '<span class="tk-hr">' + l + '</span>';
      if (/^\s{0,3}&gt;/.test(l)) l = l.replace(/^(\s*)(&gt;)/, '$1<span class="tk-quote">$2</span>');
      l = l.replace(/^(\s*)([-*+]|\d+\.)(\s)/, '$1<span class="tk-marker">$2</span>$3');
      l = l.replace(/(`[^`]+`)/g, '<span class="tk-code">$1</span>')
        .replace(/(\*\*[^*]+\*\*)/g, '<span class="tk-b">$1</span>')
        .replace(/(==[^=]+==)/g, '<span class="tk-mark">$1</span>')
        .replace(/(\$[^$\n]+\$)/g, '<span class="tk-math">$1</span>')
        .replace(/(!?\[[^\]]*\]\([^)]*\))/g, '<span class="tk-link">$1</span>');
      if (/^\s*\|/.test(line)) l = '<span class="tk-table">' + l + '</span>';
      return l;
    }).join('\n');
  }

  /* 卡片包装：与产品导出一致的结构 */
  function decorateCardHtml(html) {
    var box = document.createElement('div');
    box.innerHTML = html;
    box.querySelectorAll('ol,ul').forEach(function (list) {
      var i = 0;
      Array.prototype.forEach.call(list.children, function (li) {
        if (li.tagName === 'LI') { i++; li.setAttribute('data-index', String(i)); }
      });
    });
    box.querySelectorAll('h1,h2,h3,h4,h5,h6').forEach(function (h) { h.setAttribute('data-text', h.textContent); });
    return box.innerHTML;
  }

  function cardBodyHtml(html, pageNum, pageLabel) {
    return '<section class="card-header"><section class="card-title"></section></section>'
      + '<section class="card-content"><div class="card-content-inner">' + html + '</div></section>'
      + '<section class="card-footer"><section class="card-footer-inner"><span class="page">'
      + (pageNum ? esc(pageLabel || '第 1 页') : '') + '</span></section></section>';
  }

  global.MD = {
    render: renderMarkdown,
    highlight: highlightMD,
    esc: esc,
    tex: tex,
    setLang: setLang,
    setAssets: setAssets,
    setDict: setDict,
    decorate: decorateCardHtml,
    cardBody: cardBodyHtml,
    sanitize: sanitizeHtml
  };
})(window);

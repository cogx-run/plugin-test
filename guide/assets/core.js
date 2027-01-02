/* CogX Developer Samples · 共享运行时小工具
   只依赖 window.cogx 与 Web 标准；每个示例插件都可独立拷走使用。 */
(function () {
  "use strict";

  function el(id) {
    return typeof id === "string" ? document.getElementById(id) : id;
  }

  function pretty(value) {
    if (value instanceof ArrayBuffer) {
      return "ArrayBuffer(" + value.byteLength + " bytes)";
    }
    try {
      return JSON.stringify(value, null, 2);
    } catch (_) {
      return String(value);
    }
  }

  function errText(err) {
    if (!err) return "未知错误";
    if (err.code) return err.code + " · " + (err.message || "");
    return err.message || String(err);
  }

  function stamp() {
    var d = new Date();
    function p(n) { return String(n).padStart(2, "0"); }
    return p(d.getHours()) + ":" + p(d.getMinutes()) + ":" + p(d.getSeconds());
  }

  function log(target, message, level) {
    var box = el(target);
    if (!box) return;
    var line = document.createElement("span");
    line.className = "cx-log__line" + (level ? " cx-log__line--" + level : "");
    var time = document.createElement("span");
    time.className = "cx-log__time";
    time.textContent = "[" + stamp() + "] ";
    line.appendChild(time);
    line.appendChild(document.createTextNode(message));
    box.appendChild(line);
    while (box.childNodes.length > 220) box.removeChild(box.firstChild);
    box.scrollTop = box.scrollHeight;
  }

  function clearLog(target) {
    var box = el(target);
    if (box) box.textContent = "";
  }

  function badge(target, text, kind) {
    var node = el(target);
    if (!node) return;
    node.textContent = text;
    node.className = "cx-badge" + (kind ? " cx-badge--" + kind : "");
  }

  function bind(id, handler) {
    var node = el(id);
    if (!node) return;
    node.addEventListener("click", function () {
      Promise.resolve()
        .then(handler)
        .catch(function (err) { log("cx-log", errText(err), "err"); });
    });
  }

  function bindAll(map) {
    Object.keys(map).forEach(function (id) { bind(id, map[id]); });
  }

  /* 订阅四个宿主保留事件，便于每个示例都验证推送链路。 */
  function watchHost(target, onEvent) {
    if (!window.cogx) return Promise.resolve(null);
    return window.cogx
      .on({
        event: ["visibility-change", "config-change", "instance-change", "notify-click"],
        handler: function (payload) {
          var data = payload.data;
          var text = payload.event + " ← " + payload.sender + " " + JSON.stringify(data === undefined ? null : data);
          log(target, text, "info");
          if (onEvent) onEvent(payload);
        },
      })
      .then(function (sub) {
        log(target, "已订阅宿主保留事件，订阅 id=" + sub.id, "ok");
        return sub;
      })
      .catch(function (err) { log(target, "订阅宿主事件失败 " + errText(err), "err"); });
  }

  /* 顺序执行自检项：[{ name, run: async () => string }] */
  async function runSuite(items, options) {
    var opts = options || {};
    var target = opts.log || "cx-log";
    var results = [];
    for (var i = 0; i < items.length; i += 1) {
      var item = items[i];
      try {
        var detail = await item.run();
        results.push({ name: item.name, ok: true, detail: detail || "ok" });
        log(target, "PASS  " + item.name + (detail ? " · " + detail : ""), "ok");
      } catch (err) {
        results.push({ name: item.name, ok: false, detail: errText(err) });
        log(target, "FAIL  " + item.name + " · " + errText(err), "err");
      }
      if (opts.onResult) opts.onResult(results);
    }
    var passed = results.filter(function (r) { return r.ok; }).length;
    log(target, "自检结束：" + passed + "/" + results.length + " 通过", passed === results.length ? "ok" : "warn");
    return results;
  }

  function renderSuite(target, results) {
    var box = el(target);
    if (!box) return;
    box.textContent = "";
    results.forEach(function (r) {
      var row = document.createElement("div");
      row.className = "cx-row";
      row.style.padding = "3px 0";
      var left = document.createElement("span");
      left.className = "cx-mono";
      left.textContent = (r.ok ? "✓ " : "✕ ") + r.name;
      left.style.color = r.ok ? "var(--cx-ok)" : "var(--cx-err)";
      var right = document.createElement("span");
      right.className = "cx-small cx-muted";
      right.textContent = r.detail;
      row.appendChild(left);
      row.appendChild(right);
      box.appendChild(row);
    });
  }

  /* 自动标签页：.cx-tabs 内 [data-panel] 与 .cx-panel[data-name] 对应 */
  function tabs() {
    var bar = document.querySelector(".cx-tabs");
    if (!bar) return;
    bar.querySelectorAll("[data-panel]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        bar.querySelectorAll("[data-panel]").forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        document.querySelectorAll(".cx-panel").forEach(function (p) {
          p.classList.toggle("is-active", p.getAttribute("data-name") === btn.getAttribute("data-panel"));
        });
      });
    });
  }

  function ready(fn) {
    document.addEventListener("DOMContentLoaded", function () {
      tabs();
      var banner = document.getElementById("cx-banner");
      var api = window.cogx || null;
      if (banner) banner.classList.toggle("is-on", !api);
      if (api) {
        log("cx-log", "CogX 已注入 · " + api.instance.pluginId + " · mode=" + api.instance.mode, "ok");
      }
      try { fn(api); } catch (err) { log("cx-log", "初始化失败 " + errText(err), "err"); }
    });
  }

  window.CxDemo = {
    el: el, pretty: pretty, errText: errText, log: log, clearLog: clearLog,
    badge: badge, bind: bind, bindAll: bindAll, watchHost: watchHost,
    runSuite: runSuite, renderSuite: renderSuite, ready: ready, tabs: tabs,
  };
})();

// ─── KNOWLEDGE BASE ───────────────────────────────
// ARTEWORK_KB is loaded from artework-kb.js (inline script)

// ─── TOPIC SELECTOR ──────────────────────────────
function selectTopics(query, topN) {
  topN = topN || 5;
  var q = query
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  var scored = ARTEWORK_KB.map(function (section) {
    var score = 0;
    section.keywords.forEach(function (kw) {
      var kwNorm = kw.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      if (q.includes(kwNorm)) score += 3;
      else if (
        kwNorm.split(" ").some(function (w) {
          return w.length > 2 && q.includes(w);
        })
      )
        score += 1;
    });
    return { section: section, score: score };
  });
  scored.sort(function (a, b) {
    return b.score - a.score;
  });
  var selected = scored
    .filter(function (s) {
      return s.score > 0;
    })
    .slice(0, topN)
    .map(function (s) {
      return s.section;
    });
  if (selected.length === 0) {
    return ARTEWORK_KB.filter(function (s) {
      return s.id === "overview" || s.id === "init";
    });
  }
  return selected;
}

function buildContext(query) {
  var topics = selectTopics(query);
  return topics
    .map(function (t) {
      return t.content;
    })
    .join("\n\n---\n\n");
}

// ─── HISTÓRICO DE MENSAGENS ───────────────────────
var chatHistory = [];
var isLoading = false;

// ─── RENDER ──────────────────────────────────────
function renderMessage(role, html, isThinking) {
  var welcome = document.getElementById("welcome");
  if (welcome) welcome.remove();

  var chatWindow = document.getElementById("chat-window");
  var anchor = document.getElementById("anchor");

  var msg = document.createElement("div");
  msg.className = "msg " + role;

  var avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = role === "user" ? "V" : "A";

  var bubble = document.createElement("div");
  bubble.className = "bubble";

  if (isThinking) {
    bubble.innerHTML = '<div class="thinking"><span></span><span></span><span></span></div>';
    msg.dataset.thinking = "true";
  } else {
    bubble.innerHTML = html;
  }

  msg.appendChild(avatar);
  msg.appendChild(bubble);
  chatWindow.insertBefore(msg, anchor);
  anchor.scrollIntoView({ behavior: "smooth", block: "end" });
  return msg;
}

// ─── MARKDOWN SIMPLIFICADO ────────────────────────
function mdToHtml(text) {
  // code blocks
  text = text.replace(/```(\w*)\n?([\s\S]*?)```/g, function (_, lang, code) {
    return "<pre><code>" + escHtml(code.trim()) + "</code></pre>";
  });
  // inline code
  text = text.replace(/`([^`]+)`/g, function (_, c) {
    return "<code>" + escHtml(c) + "</code>";
  });
  // bold
  text = text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  // headers
  text = text.replace(/^### (.+)$/gm, "<strong>$1</strong>");
  text = text.replace(/^## (.+)$/gm, "<strong>$1</strong>");
  text = text.replace(/^# (.+)$/gm, "<strong>$1</strong>");
  // tables
  text = text.replace(/((?:\|.+\|\n?)+)/g, function (match) {
    var rows = match
      .trim()
      .split("\n")
      .filter(function (r) {
        return r.trim();
      });
    if (rows.length < 2) return match;
    var headerCells = rows[0].split("|").filter(function (c) {
      return c.trim();
    });
    var html = '<table class="md-table"><thead><tr>';
    headerCells.forEach(function (c) {
      html += "<th>" + c.trim() + "</th>";
    });
    html += "</tr></thead><tbody>";
    for (var i = 2; i < rows.length; i++) {
      var cells = rows[i].split("|").filter(function (c) {
        return c.trim();
      });
      html += "<tr>";
      cells.forEach(function (c) {
        html += "<td>" + c.trim() + "</td>";
      });
      html += "</tr>";
    }
    html += "</tbody></table>";
    return html;
  });
  // bullets
  text = text.replace(/^[-*] (.+)$/gm, "<li>$1</li>");
  text = text.replace(/(<li>.*<\/li>\n?)+/g, function (m) {
    return "<ul>" + m + "</ul>";
  });
  // paragraphs
  var parts = text.split(/\n{2,}/);
  return parts
    .map(function (p) {
      if (p.startsWith("<pre>") || p.startsWith("<ul>") || p.startsWith("<table")) return p;
      return "<p>" + p.replace(/\n/g, "<br>") + "</p>";
    })
    .join("");
}

function escHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// ─── SEND MESSAGE ─────────────────────────────────
async function sendMessage(overrideText) {
  if (isLoading) return;
  var input = document.getElementById("user-input");
  var text = (overrideText || input.value).trim();
  if (!text) return;

  input.value = "";
  autoResize(input);
  isLoading = true;
  document.getElementById("send-btn").disabled = true;
  document.getElementById("suggestions").style.display = "none";

  renderMessage("user", "<p>" + escHtml(text) + "</p>");
  chatHistory.push({ role: "user", content: text });

  var thinkingMsg = renderMessage("ai", "", true);

  try {
    // Build context from relevant KB sections only
    var context = buildContext(text);

    var systemPrompt =
      "Você é o assistente oficial do framework Artework v0.5.0, desenvolvido pela Artefato Digital Sistemas para o TOTVS Fluig.\n\nResponda SOMENTE com base na documentação fornecida abaixo. Seja objetivo, técnico e forneça exemplos de código quando pertinente. Use blocos ```javascript ou ```html para código. Responda sempre em português brasileiro.\n\nSe a pergunta não tiver relação com o framework, informe educadamente que você só pode ajudar com o Artework.\n\n--- DOCUMENTAÇÃO RELEVANTE ---\n" +
      context +
      "\n--- FIM ---";

    // Send only last 6 messages to keep token usage low
    var recentHistory = chatHistory.slice(-6).map(function (m) {
      return { role: m.role, content: m.content };
    });

    var response = await fetch("/.netlify/functions/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: [{ role: "system", content: systemPrompt }].concat(recentHistory),
      }),
    });

    if (response.status === 401) {
      thinkingMsg.querySelector(".bubble").innerHTML =
        "<p>⚠️ API Key inválida ou expirada. Verifique a chave no código e tente novamente.</p>";
      isLoading = false;
      document.getElementById("send-btn").disabled = false;
      return;
    }

    var data = await response.json();
    var aiText =
      (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) ||
      "Não consegui gerar uma resposta. Tente novamente.";

    chatHistory.push({ role: "assistant", content: aiText });

    thinkingMsg.querySelector(".bubble").innerHTML = mdToHtml(aiText);
    thinkingMsg.dataset.thinking = "";
    document.getElementById("anchor").scrollIntoView({ behavior: "smooth", block: "end" });
  } catch (err) {
    thinkingMsg.querySelector(".bubble").innerHTML =
      "<p>⚠️ Erro ao conectar com a IA. Verifique sua conexão e tente novamente.</p>";
  } finally {
    isLoading = false;
    document.getElementById("send-btn").disabled = false;
  }
}

function sendSuggestion(btn) {
  sendMessage(btn.textContent);
}

// ─── AUTO RESIZE TEXTAREA ─────────────────────────
var textarea = document.getElementById("user-input");

function autoResize(el) {
  el.style.height = "auto";
  el.style.height = Math.min(el.scrollHeight, 140) + "px";
}

textarea.addEventListener("input", function () {
  autoResize(textarea);
});

textarea.addEventListener("keydown", function (e) {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

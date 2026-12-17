/* HubSpot Chat listener by MD Niamul - mdniamul.com */
/* Free basic version for the HubSpot live chat / chatbot widget.
   Uses HubSpot's own Conversations SDK events (window.HubSpotConversations.on)
   and pushes one dataLayer event, hubspot_chat, with chat_action:
   conversation_started (a new chat thread = your lead signal, once per thread),
   contact_associated, widget_opened, quick_reply_clicked, widget_closed and
   conversation_closed. It never sends the visitor's email, name or messages.
   Works whether GTM loads before or after the HubSpot tracking code. */
(function () {
  if (window.__mdnHubSpotChatListener) return; // tag fired twice: keep one copy
  window.__mdnHubSpotChatListener = true;
  window.dataLayer = window.dataLayer || [];

  var EVENT = 'hubspot_chat';
  var seen = {};

  function push(action, conversationId) {
    window.dataLayer.push({ event: EVENT, chat_action: action, conversation_id: conversationId || '', page_path: location.pathname });
  }
  function convId(p) { return p && p.conversation && p.conversation.conversationId ? String(p.conversation.conversationId) : ''; }
  function once(key) {
    try { if (sessionStorage.getItem('mdn_hs_chat_' + key)) return false; sessionStorage.setItem('mdn_hs_chat_' + key, '1'); } catch (e) {}
    if (seen[key]) return false;
    seen[key] = 1;
    return true;
  }

  var bound = false;
  function bind() {
    var api = window.HubSpotConversations;
    if (bound || !api || typeof api.on !== 'function') return;
    bound = true;
    api.on('conversationStarted', function (p) {
      var id = convId(p);
      if (!once('start_' + (id || new Date().getTime()))) return; // each thread once
      push('conversation_started', id);
    });
    api.on('contactAssociated', function () { if (once('contact')) push('contact_associated', ''); });
    api.on('userInteractedWithWidget', function () { if (once('open_' + location.pathname)) push('widget_opened', ''); });
    api.on('quickReplyButtonClick', function () { push('quick_reply_clicked', ''); }); // the button text is never sent
    api.on('widgetClosed', function () { push('widget_closed', ''); });
    api.on('conversationClosed', function (p) { push('conversation_closed', convId(p)); });
  }

  if (window.HubSpotConversations) bind();
  else {
    // HubSpot runs every function in hsConversationsOnReady when the chat API is ready
    window.hsConversationsOnReady = window.hsConversationsOnReady || [];
    window.hsConversationsOnReady.push(bind);
    (function wait(tries) { // backup in case the ready list was already read
      if (window.HubSpotConversations) return bind();
      if (tries < 240) setTimeout(function () { wait(tries + 1); }, 250);
    })(0);
  }
})();

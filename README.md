# HubSpot Chat GTM Event Listener

**Free Google Tag Manager listener for HubSpot chat tracking. It fires hubspot_chat when a visitor starts a new conversation in the HubSpot live chat or chatbot widget, so you can track chat leads in GA4, Google Ads and Meta.**

![HubSpot Chat GTM Event Listener](docs/banner.png)

**Full guide, install video and copy button:** https://mdniamul.com/gtm-event-listeners/hubspot-chat-gtm-listener/

---

## What it does

The HubSpot chat widget comes with HubSpot's Conversations SDK (`window.HubSpotConversations`). This listener binds to its events (`conversationStarted`, `contactAssociated`, `userInteractedWithWidget`, `quickReplyButtonClick`, `widgetClosed`, `conversationClosed`) and pushes:

```js
{
  event: 'hubspot_chat',
  chat_action: 'conversation_started',
  conversation_id: '8123456789',
  page_path: '/pricing/'
}
```

Built-in safety:

- Each conversation counts once per session, widget_opened once per page
- Works whether GTM loads before or after HubSpot (hsConversationsOnReady plus a backup check)
- One copy only when the tag fires twice
- Never sends email, name or message text

## Install in 6 steps

1. Keep the HubSpot tracking code with the chat widget on your site.
2. **GTM → Tags → New → Custom HTML.** Paste [`hubspot-chat-gtm-listener.html`](hubspot-chat-gtm-listener.html), trigger **All Pages**.
3. **Triggers → New → Custom Event**, event name `hubspot_chat`, condition `chat_action` equals `conversation_started`.
4. **Variables → New → Data Layer Variable**: `chat_action`, `conversation_id`.
5. Fire your **GA4 event**, **Google Ads conversion** or **Meta Pixel** `Contact` on that trigger.
6. **Preview**, start a test chat, check `conversation_started` fires once, then **Publish**.

## Files

| File | What it is |
|---|---|
| `hubspot-chat-gtm-listener.html` | Ready to paste into a GTM Custom HTML tag |
| `hubspot-chat-gtm-listener.js` | Same code without the `<script>` tags |
| `examples/sample-datalayer-output.json` | What the push looks like |

## Videos

- Install the free code: https://mdniamul.com/gtm-event-listeners/hubspot-chat-gtm-listener/#install-video
- What the advanced version collects: https://mdniamul.com/gtm-event-listeners/hubspot-chat-gtm-listener/#advanced

## Need more data? Advanced version

The **advanced version** adds the conversation count and first-chat flag, the clicked quick reply, unread agent replies, the `hubspotutk` cookie, UTM values, every ad click ID, first-party cookies, IP location and a unique `event_id`, ready for Google Ads Enhanced Conversions, Meta CAPI, TikTok Events API and server-side GTM.

It comes with a setup video, a PDF guide and a GTM import file in your client portal. Price on request:

- WhatsApp: https://api.whatsapp.com/send?phone=8801776485758
- Book a call: https://calendly.com/mdniamul
- All listeners: https://mdniamul.com/gtm-event-listeners/

Want another tool tracked? Try the free [form tracking listener generator](https://mdniamul.com/free-form-tracking-listener-generator/). Want it done for you? See my [Google Ads tracking specialist](https://mdniamul.com/google-ads-tracking-specialist/) and [server-side tracking service](https://mdniamul.com/server-side-tracking-service/) pages.

## Troubleshooting

- **No event:** the HubSpot chat widget is not on this page. Check `window.HubSpotConversations` in the console.
- **No contact_associated:** the visitor did not give an email in the chat.
- **See what HubSpot sends:** `['conversationStarted','widgetClosed'].forEach(n => window.HubSpotConversations.on(n, p => console.log(n, p)));`

## About

Built by **[MD Niamul](https://mdniamul.com)**, GoHighLevel & AI Agent Automation, Marketing Attribution and Server-Side Tracking Specialist. Founder of Digital Soldier Agency and official Stape partner.

[Website](https://mdniamul.com) · [Free GTM listeners](https://mdniamul.com/gtm-event-listeners/) · [Book a call](https://calendly.com/mdniamul) · [LinkedIn](https://linkedin.com/in/mdniamul)

## License

MIT. Free to use on your own and your clients' sites. See [LICENSE](LICENSE). HubSpot is a trademark of its owner. This project is not made by HubSpot.

# griefstruck
A bot for my telegram music channels: 
- https://t.me/grief_struck
- https://t.me/cheerflare

When an audio file is posted in one of the channels, the bot rewrites its caption:

- Captions from `@motreb_downloader_bot`: the downloader's tag is replaced with the
  channel's `🆔 @username`, the `#ar_` / `#tr_` / `#al_` lines get 🧑‍🎤 / 🎵 / 📀 in
  front, and the `#pl_` line is removed.
- Anything else: the caption is rebuilt from the file's performer and title tags as
  `🧑‍🎤 #ar_<performer>` and `🎵 #tr_<title>`, followed by `🆔 @username`.

The bot must be an admin in the channel with permission to edit messages.

## Hosting

The bot runs on [Telegram Serverless](https://core.telegram.org/bots/serverless):
Telegram hosts the code and manages the webhook, so there is no server to run.

- `tgcloud/handlers/channel_post.js` handles new channel posts.
- `tgcloud/lib/caption.js` builds the new caption.

## Deploying

Needs Node.js 18 or newer.

```bash
npm install
npx tgcloud login    # once; CLI access token from @BotFather → bot → Serverless → CLI Access
npx tgcloud push     # deploy
npx tgcloud webhook  # check the webhook is in sync
```

Try the handler on the platform without deploying:

```bash
npx tgcloud run handlers/channel_post '{ message_id: 1, chat: { id: 1, username: "grief_struck" }, audio: { performer: "Artist", title: "Song" } }'
```

// handlers/channel_post.js — runs on each new post in a channel where the bot
// is an admin. Rewrites the caption of audio posts.

import { api, BotApiError } from 'sdk';
import { buildCaption } from '../lib/caption.js';

export default async function (post) {
  if (!post.audio) return;

  const caption = buildCaption(post);
  if (caption === null) return;

  try {
    await api.editMessageCaption({
      chat_id: post.chat.id,
      message_id: post.message_id,
      caption,
    });
  } catch (e) {
    // The caption was already in the target form; nothing to change.
    if (e instanceof BotApiError && e.description?.includes('message is not modified')) return;
    throw e;
  }
}

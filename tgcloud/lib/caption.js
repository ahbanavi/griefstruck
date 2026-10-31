// Caption rewriting for audio posts in the music channels.
// Pure functions with no SDK imports, so they can also be tested locally in Node.

const DOWNLOADER_TAG = '@motreb_downloader_bot';

// Strip everything except letters and digits (underscores too), keeping
// non-Latin scripts such as Persian. JS's `\W` is ASCII-only, so match on
// Unicode properties instead.
export function createHashtag(text) {
  return text.replace(/[^\p{L}\p{N}]/gu, '');
}

// Returns the new caption for a channel post, or null when it can't be built
// (a channel without a public username has nothing to link to).
export function buildCaption(post) {
  const username = post.chat?.username;
  if (!username) return null;

  const idLine = `🆔 @${username}`;
  let caption = post.caption ?? '';

  if (caption.includes(DOWNLOADER_TAG)) {
    // Caption came from the downloader bot: swap its tag for the channel's
    // and decorate its hashtag lines.
    caption = caption.split(DOWNLOADER_TAG).join(idLine);
    caption = caption.replace(/(^|\n)#ar_/g, '$1🧑‍🎤 #ar_');
    caption = caption.replace(/(^|\n)#tr_/g, '$1🎵 #tr_');
    caption = caption.replace(/(^|\n)#al_/g, '$1📀 #al_');
    // Drop the playlist line.
    caption = caption.replace(/(^|\n)#pl_[^\n]*\n/g, '\n');
    return caption;
  }

  // Otherwise build the caption from the audio file's tags.
  const lines = [];
  const { performer, title } = post.audio ?? {};
  if (performer) lines.push(`🧑‍🎤 #ar_${createHashtag(performer)}`);
  if (title) lines.push(`🎵 #tr_${createHashtag(title)}`);
  lines.push(`\n${idLine}`);
  return lines.join('\n');
}

// Static sermon data, baked in from the Grok Build migrations
// (0002_sermons.sql, 0003_current_sermon.sql, 0004_december_sermons.sql).
// To add a sermon, add an entry at the top of SERMONS (newest first) and rebuild.

export type SermonShort = { id: number; title: string; url: string };

export type Sermon = {
  id: number;
  title: string;
  scripture: string;
  preacher: string;
  serviceDate: string;
  notes: string;
  mediaUrl: string;
  facebookUrl: string;
  shorts: SermonShort[];
};

const PASTOR = "Pastor Rick Thompson";

export const SERMONS: Sermon[] = [
  {
    id: 4,
    title: "The Once And Future King",
    scripture: "Matthew 26:69-75",
    preacher: PASTOR,
    serviceDate: "2026-12-06",
    notes: "",
    mediaUrl: "https://youtu.be/KjUkAMUa9hs",
    facebookUrl: "",
    shorts: [
      { id: 9, title: "Why We Don't Share the Gospel", url: "https://youtube.com/shorts/_3qjDJeYdUU" },
      { id: 10, title: "Silence Can Deny Jesus Too", url: "https://youtube.com/shorts/7TGeHX7JA3g" },
      { id: 11, title: "Jesus Can Stand Up for Himself", url: "https://youtube.com/shorts/CcL5hzzWYRU" },
      { id: 12, title: "They're Not Rejecting You, They're Rejecting Him", url: "https://youtube.com/shorts/UXggpyvkpbs" },
      { id: 13, title: "Who Is Jesus Truly to You?", url: "https://youtube.com/shorts/I-R4xqqyd5U" },
      { id: 14, title: "He Was Scourged, Nailed, and Rose for You", url: "https://youtube.com/shorts/x6KV3pZMEjU" },
      { id: 15, title: "Feel Guilty? That's Conviction, Not the End", url: "https://youtube.com/shorts/WMfzjQ-bA5k" },
      { id: 16, title: "Peter Cursed Jesus, and Jesus Called Him Back", url: "https://youtube.com/shorts/T4QmApt_PSk" },
    ],
  },
  {
    id: 5,
    title: "Trial of a King",
    scripture: "Matthew 26:57-68",
    preacher: PASTOR,
    serviceDate: "2026-11-29",
    notes: "",
    mediaUrl: "https://youtu.be/7a-smNUYuB0",
    facebookUrl: "",
    shorts: [
      { id: 17, title: "Follow From a Distance", url: "https://youtube.com/shorts/mHejXeUWbVw" },
      { id: 18, title: "Careful What You Ask For", url: "https://youtube.com/shorts/4lNYw-ilWiA" },
      { id: 19, title: "The Trial Goes Both Ways", url: "https://youtube.com/shorts/DJjqWRcDeBI" },
      { id: 20, title: "Stand Before Jesus", url: "https://youtube.com/shorts/Z3IgS42VT_w" },
      { id: 21, title: "What Is Sin?", url: "https://youtube.com/shorts/LjaSiEwD4dc" },
      { id: 22, title: "Above All Things", url: "https://youtube.com/shorts/B5U3qybzlko" },
      { id: 23, title: "No Sin Too Big", url: "https://youtube.com/shorts/0JGT0NQ9GKk" },
      { id: 24, title: "Who Are You Trying to Impress?", url: "https://youtube.com/shorts/Y_CznYgksFM" },
    ],
  },
  {
    id: 3,
    title: "The Once And Future King",
    scripture: "Matthew 26:47-56",
    preacher: PASTOR,
    serviceDate: "2026-11-22",
    notes:
      "Jesus didn't have His life taken from Him. He gave it. This week we walk through the arrest of Jesus and the three truths the cross brings into our lives: a committed life, an upside-down life, and a peaceful life.",
    mediaUrl: "https://youtu.be/06ZmvUZCMLY",
    facebookUrl: "https://www.facebook.com/reel/1805771894037778/",
    shorts: [
      { id: 1, title: "If There Were Any Other Way, Jesus Wouldn't Have Died", url: "https://youtube.com/shorts/tw1EYzop21M" },
      { id: 2, title: 'What Judas Was Really Saying: "I\'m Just as Good as You"', url: "https://youtube.com/shorts/L7lyLApDB-A" },
      { id: 3, title: "You Cannot Just Dabble in Jesus", url: "https://youtube.com/shorts/rVyX_yL7bgA" },
      { id: 4, title: "God Hung on a Cross for You", url: "https://youtube.com/shorts/s6bwuN4P8NA" },
      { id: 5, title: "He Takes What We Deserve and Gives Us His", url: "https://youtube.com/shorts/3cxw20pA73A" },
      { id: 6, title: "How Can I Please God Today?", url: "https://youtube.com/shorts/9_pF74oISvY" },
      { id: 7, title: "Peace With God, and God Wins", url: "https://youtube.com/shorts/Rje6QWitsxY" },
      { id: 8, title: "The Victor Gets to Declare the Terms", url: "https://youtube.com/shorts/LMa7xevEp-c" },
    ],
  },
  {
    id: 1,
    title: "Thankful to God for All Things",
    scripture: "1 Thessalonians 5:18",
    preacher: PASTOR,
    serviceDate: "2026-08-30",
    notes:
      "Sunday worship, August 30, 2026. Give thanks in all circumstances; for this is the will of God in Christ Jesus for you.",
    mediaUrl: "",
    facebookUrl: "",
    shorts: [],
  },
];

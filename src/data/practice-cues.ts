export const HOST_LINES = {
  "enter-0": "嚟玩啦！",
  "enter-1": "一齊識字呀。",
  "enter-2": "小島貓陪你。",
  "match-prompt": "睇圖，揀個字。",
  "match-yes": "叻喎！",
  "match-no": "唔係呢個。",
  "match-next": "再嚟一題。",
  "bingo-start": "撳兩個字，組成一個詞。",
  "bingo-pair": "連到啦！",
  "bingo-miss": "仲未成詞，再試。",
  "bingo-win": "Bingo！全部連到啦。",
  "daily-intro": "今日三個字，加一個詞。",
  "daily-word": "聽呢個詞。",
  "daily-done": "今日做齊啦！",
} as const;

export type HostId = keyof typeof HOST_LINES;

export const ENTER_HOSTS = ["enter-0", "enter-1", "enter-2"] as const;

export const PRACTICE_STINGS = ["sun", "peach", "win"] as const;
export type StingId = (typeof PRACTICE_STINGS)[number];

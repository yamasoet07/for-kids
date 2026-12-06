/**
 * questionBank.js
 * 三大主題模組化題庫：每題皆包含 id, theme, mode, promptText, displayHint, answer, distractors
 */

export const QUESTION_BANK = {
  // ===== 主題二：小小工程車救援隊（5歲弟弟｜啟蒙級）=====
  truck: {
    zhuyin: [
      { id: 'tz-1', theme: 'truck', mode: 'zhuyin', vehicle: 'excavator', promptText: 'ㄅ，爸爸的ㄅ', displayHint: '👨 爸爸', answer: 'ㄅ', distractors: ['ㄆ'] },
      { id: 'tz-2', theme: 'truck', mode: 'zhuyin', vehicle: 'excavator', promptText: 'ㄆ，泡泡的ㄆ', displayHint: '🫧 泡泡', answer: 'ㄆ', distractors: ['ㄇ'] },
      { id: 'tz-3', theme: 'truck', mode: 'zhuyin', vehicle: 'firetruck', promptText: 'ㄇ，貓咪的ㄇ', displayHint: '🐱 貓咪', answer: 'ㄇ', distractors: ['ㄈ', 'ㄉ'] },
      { id: 'tz-4', theme: 'truck', mode: 'zhuyin', vehicle: 'excavator', promptText: 'ㄈ，飛機的ㄈ', displayHint: '✈️ 飛機', answer: 'ㄈ', distractors: ['ㄇ', 'ㄅ'] },
      { id: 'tz-5', theme: 'truck', mode: 'zhuyin', vehicle: 'excavator', promptText: 'ㄉ，大象的ㄉ', displayHint: '🐘 大象', answer: 'ㄉ', distractors: ['ㄊ', 'ㄋ'] },
      { id: 'tz-6', theme: 'truck', mode: 'zhuyin', vehicle: 'firetruck', promptText: 'ㄊ，兔子的ㄊ', displayHint: '🐰 兔子', answer: 'ㄊ', distractors: ['ㄉ', 'ㄌ'] },
      { id: 'tz-7', theme: 'truck', mode: 'zhuyin', vehicle: 'excavator', promptText: 'ㄋ，牛奶的ㄋ', displayHint: '🥛 牛奶', answer: 'ㄋ', distractors: ['ㄌ', 'ㄉ'] },
      { id: 'tz-8', theme: 'truck', mode: 'zhuyin', vehicle: 'firetruck', promptText: 'ㄌ，老虎的ㄌ', displayHint: '🐯 老虎', answer: 'ㄌ', distractors: ['ㄋ', 'ㄊ'] },
      { id: 'tz-9', theme: 'truck', mode: 'zhuyin', vehicle: 'excavator', promptText: 'ㄍ，狗狗的ㄍ', displayHint: '🐶 狗狗', answer: 'ㄍ', distractors: ['ㄎ', 'ㄏ'] },
      { id: 'tz-10', theme: 'truck', mode: 'zhuyin', vehicle: 'firetruck', promptText: 'ㄎ，恐龍的ㄎ', displayHint: '🦖 恐龍', answer: 'ㄎ', distractors: ['ㄍ', 'ㄏ'] },
      { id: 'tz-11', theme: 'truck', mode: 'zhuyin', vehicle: 'excavator', promptText: 'ㄏ，花朵的ㄏ', displayHint: '🌸 花朵', answer: 'ㄏ', distractors: ['ㄍ', 'ㄎ'] },
      { id: 'tz-12', theme: 'truck', mode: 'zhuyin', vehicle: 'firetruck', promptText: 'ㄐ，積木的ㄐ', displayHint: '🧱 積木', answer: 'ㄐ', distractors: ['ㄑ', 'ㄒ'] },
      { id: 'tz-13', theme: 'truck', mode: 'zhuyin', vehicle: 'excavator', promptText: 'ㄑ，氣球的ㄑ', displayHint: '🎈 氣球', answer: 'ㄑ', distractors: ['ㄐ', 'ㄒ'] },
      { id: 'tz-14', theme: 'truck', mode: 'zhuyin', vehicle: 'firetruck', promptText: 'ㄒ，西瓜的ㄒ', displayHint: '🍉 西瓜', answer: 'ㄒ', distractors: ['ㄐ', 'ㄑ'] },
      { id: 'tz-15', theme: 'truck', mode: 'zhuyin', vehicle: 'excavator', promptText: 'ㄧ，衣服的ㄧ', displayHint: '👕 衣服', answer: 'ㄧ', distractors: ['ㄨ', 'ㄩ'] },
      { id: 'tz-16', theme: 'truck', mode: 'zhuyin', vehicle: 'firetruck', promptText: 'ㄨ，烏龜的ㄨ', displayHint: '🐢 烏龜', answer: 'ㄨ', distractors: ['ㄧ', 'ㄩ'] },
      { id: 'tz-17', theme: 'truck', mode: 'zhuyin', vehicle: 'excavator', promptText: 'ㄩ，魚兒的ㄩ', displayHint: '🐟 魚兒', answer: 'ㄩ', distractors: ['ㄧ', 'ㄨ'] },
      { id: 'tz-18', theme: 'truck', mode: 'zhuyin', vehicle: 'firetruck', promptText: 'ㄚ，鴨子的ㄚ', displayHint: '🦆 鴨子', answer: 'ㄚ', distractors: ['ㄛ', 'ㄜ'] },
      { id: 'tz-19', theme: 'truck', mode: 'zhuyin', vehicle: 'excavator', promptText: 'ㄛ，喔喔啼的ㄛ', displayHint: '🐓 公雞', answer: 'ㄛ', distractors: ['ㄚ', 'ㄜ'] },
      { id: 'tz-20', theme: 'truck', mode: 'zhuyin', vehicle: 'firetruck', promptText: 'ㄜ，白鵝的ㄜ', displayHint: '🦢 白鵝', answer: 'ㄜ', distractors: ['ㄚ', 'ㄛ'] },
      { id: 'tz-21', theme: 'truck', mode: 'zhuyin', vehicle: 'excavator', promptText: 'ㄓ，蜘蛛的ㄓ', displayHint: '🕷️ 蜘蛛', answer: 'ㄓ', distractors: ['ㄔ', 'ㄕ'] },
      { id: 'tz-22', theme: 'truck', mode: 'zhuyin', vehicle: 'firetruck', promptText: 'ㄕ，獅子的ㄕ', displayHint: '🦁 獅子', answer: 'ㄕ', distractors: ['ㄓ', 'ㄔ'] }
    ],
    english: [
      { id: 'te-1', theme: 'truck', mode: 'english', vehicle: 'excavator', promptText: 'Car', displayHint: '🚗 汽車', answer: 'CAR', distractors: ['BUS'] },
      { id: 'te-2', theme: 'truck', mode: 'english', vehicle: 'firetruck', promptText: 'Bus', displayHint: '🚌 公車', answer: 'BUS', distractors: ['DOG'] },
      { id: 'te-3', theme: 'truck', mode: 'english', vehicle: 'firetruck', promptText: 'Cat', displayHint: '🐱 貓咪', answer: 'CAT', distractors: ['APPLE'] },
      { id: 'te-4', theme: 'truck', mode: 'english', vehicle: 'excavator', promptText: 'Dog', displayHint: '🐶 狗狗', answer: 'DOG', distractors: ['STAR'] },
      { id: 'te-5', theme: 'truck', mode: 'english', vehicle: 'firetruck', promptText: 'Apple', displayHint: '🍎 蘋果', answer: 'APPLE', distractors: ['BANANA', 'CAR'] },
      { id: 'te-6', theme: 'truck', mode: 'english', vehicle: 'excavator', promptText: 'Banana', displayHint: '🍌 香蕉', answer: 'BANANA', distractors: ['APPLE', 'BUS'] },
      { id: 'te-7', theme: 'truck', mode: 'english', vehicle: 'firetruck', promptText: 'Star', displayHint: '⭐ 星星', answer: 'STAR', distractors: ['SUN', 'MOON'] },
      { id: 'te-8', theme: 'truck', mode: 'english', vehicle: 'excavator', promptText: 'Sun', displayHint: '☀️ 太陽', answer: 'SUN', distractors: ['MOON', 'STAR'] },
      { id: 'te-9', theme: 'truck', mode: 'english', vehicle: 'firetruck', promptText: 'Moon', displayHint: '🌙 月亮', answer: 'MOON', distractors: ['SUN', 'TREE'] },
      { id: 'te-10', theme: 'truck', mode: 'english', vehicle: 'excavator', promptText: 'Tree', displayHint: '🌳 大樹', answer: 'TREE', distractors: ['FISH', 'CAR'] },
      { id: 'te-11', theme: 'truck', mode: 'english', vehicle: 'firetruck', promptText: 'Fish', displayHint: '🐟 小魚', answer: 'FISH', distractors: ['BIRD', 'CAT'] },
      { id: 'te-12', theme: 'truck', mode: 'english', vehicle: 'firetruck', promptText: 'Bird', displayHint: '🐦 小鳥', answer: 'BIRD', distractors: ['BEAR', 'DOG'] },
      { id: 'te-13', theme: 'truck', mode: 'english', vehicle: 'excavator', promptText: 'Bear', displayHint: '🐻 小熊', answer: 'BEAR', distractors: ['CAT', 'FISH'] },
      { id: 'te-14', theme: 'truck', mode: 'english', vehicle: 'firetruck', promptText: 'Cake', displayHint: '🎂 蛋糕', answer: 'CAKE', distractors: ['BOOK', 'BALL'] },
      { id: 'te-15', theme: 'truck', mode: 'english', vehicle: 'excavator', promptText: 'Book', displayHint: '📘 書本', answer: 'BOOK', distractors: ['CAKE', 'BUS'] },
      { id: 'te-16', theme: 'truck', mode: 'english', vehicle: 'excavator', promptText: 'Big A, small a', displayHint: '🔤 找字母 A', answer: 'A / a', distractors: ['B / b', 'C / c'] },
      { id: 'te-17', theme: 'truck', mode: 'english', vehicle: 'firetruck', promptText: 'Big B, small b', displayHint: '🔤 找字母 B', answer: 'B / b', distractors: ['A / a', 'D / d'] },
      { id: 'te-18', theme: 'truck', mode: 'english', vehicle: 'excavator', promptText: 'Big C, small c', displayHint: '🔤 找字母 C', answer: 'C / c', distractors: ['E / e', 'A / a'] },
      { id: 'te-19', theme: 'truck', mode: 'english', vehicle: 'firetruck', promptText: 'Big D, small d', displayHint: '🔤 找字母 D', answer: 'D / d', distractors: ['B / b', 'E / e'] },
      { id: 'te-20', theme: 'truck', mode: 'english', vehicle: 'excavator', promptText: 'Big E, small e', displayHint: '🔤 找字母 E', answer: 'E / e', distractors: ['C / c', 'D / d'] }
    ]
  },

  // ===== 主題一：公主魔法舞會（7歲姊姊｜進階級）=====
  princess: {
    zhuyin: [
      { id: 'pz-1', theme: 'princess', mode: 'zhuyin', promptText: '公主', displayHint: 'crown', label: '公主', answer: ['ㄍ', 'ㄨ', 'ㄥ', 'ㄓ', 'ㄨ', 'ˇ'], distractors: ['ㄎ', 'ㄚ'] },
      { id: 'pz-2', theme: 'princess', mode: 'zhuyin', promptText: '皇冠', displayHint: 'tiara', label: '皇冠', answer: ['ㄏ', 'ㄨ', 'ㄤ', 'ˊ', 'ㄍ', 'ㄨ', 'ㄢ'], distractors: ['ˋ', 'ㄣ'] },
      { id: 'pz-3', theme: 'princess', mode: 'zhuyin', promptText: '魔法', displayHint: 'wand', label: '魔法', answer: ['ㄇ', 'ㄛ', 'ˊ', 'ㄈ', 'ㄚ', 'ˇ'], distractors: ['ㄅ', 'ㄜ'] },
      { id: 'pz-4', theme: 'princess', mode: 'zhuyin', promptText: '城堡', displayHint: 'castle', label: '城堡', answer: ['ㄔ', 'ㄥ', 'ˊ', 'ㄅ', 'ㄠ', 'ˇ'], distractors: ['ㄕ', 'ㄡ'] },
      { id: 'pz-5', theme: 'princess', mode: 'zhuyin', promptText: '星星', displayHint: 'star', label: '星星', answer: ['ㄒ', 'ㄧ', 'ㄥ', 'ㄒ', 'ㄧ', 'ㄥ'], distractors: ['ㄑ', 'ㄣ'] },
      { id: 'pz-6', theme: 'princess', mode: 'zhuyin', promptText: '蝴蝶', displayHint: 'butterfly', label: '蝴蝶', answer: ['ㄏ', 'ㄨ', 'ˊ', 'ㄉ', 'ㄧ', 'ㄝ', 'ˊ'], distractors: ['ㄊ', 'ㄟ'] },
      { id: 'pz-7', theme: 'princess', mode: 'zhuyin', promptText: '月亮', displayHint: 'moon', label: '月亮', answer: ['ㄩ', 'ㄝ', 'ˋ', 'ㄌ', 'ㄧ', 'ㄤ', 'ˋ'], distractors: ['ㄧ', 'ˇ'] },
      { id: 'pz-8', theme: 'princess', mode: 'zhuyin', promptText: '花朵', displayHint: 'flower', label: '花朵', answer: ['ㄏ', 'ㄨ', 'ㄚ', 'ㄉ', 'ㄨ', 'ㄛ', 'ˇ'], distractors: ['ㄍ', 'ˊ'] },
      { id: 'pz-9', theme: 'princess', mode: 'zhuyin', promptText: '愛心', displayHint: 'heart', label: '愛心', answer: ['ㄞ', 'ˋ', 'ㄒ', 'ㄧ', 'ㄣ'], distractors: ['ㄟ', 'ˇ'] },
      { id: 'pz-10', theme: 'princess', mode: 'zhuyin', promptText: '禮服', displayHint: 'dress', label: '禮服', answer: ['ㄌ', 'ㄧ', 'ˇ', 'ㄈ', 'ㄨ', 'ˊ'], distractors: ['ㄋ', 'ˋ'] }
    ],
    english: [
      { id: 'pe-1', theme: 'princess', mode: 'english', promptText: 'Star', displayHint: 'star', label: '星星', answer: ['S', 'T', 'A', 'R'], distractors: ['E', 'M'] },
      { id: 'pe-2', theme: 'princess', mode: 'english', promptText: 'Crown', displayHint: 'crown', label: '皇冠', answer: ['C', 'R', 'O', 'W', 'N'], distractors: ['A', 'L'] },
      { id: 'pe-3', theme: 'princess', mode: 'english', promptText: 'Dress', displayHint: 'dress', label: '禮服', answer: ['D', 'R', 'E', 'S', 'S'], distractors: ['B', 'T'] },
      { id: 'pe-4', theme: 'princess', mode: 'english', promptText: 'Magic', displayHint: 'wand', label: '魔法', answer: ['M', 'A', 'G', 'I', 'C'], distractors: ['K', 'O'] },
      { id: 'pe-5', theme: 'princess', mode: 'english', promptText: 'Heart', displayHint: 'heart', label: '愛心', answer: ['H', 'E', 'A', 'R', 'T'], distractors: ['P', 'N'] },
      { id: 'pe-6', theme: 'princess', mode: 'english', promptText: 'Castle', displayHint: 'castle', label: '城堡', answer: ['C', 'A', 'S', 'T', 'L', 'E'], distractors: ['R', 'U'] },
      { id: 'pe-7', theme: 'princess', mode: 'english', promptText: 'Moon', displayHint: 'moon', label: '月亮', answer: ['M', 'O', 'O', 'N'], distractors: ['S', 'A'] },
      { id: 'pe-8', theme: 'princess', mode: 'english', promptText: 'Fairy', displayHint: 'butterfly', label: '仙子', answer: ['F', 'A', 'I', 'R', 'Y'], distractors: ['E', 'T'] },
      { id: 'pe-9', theme: 'princess', mode: 'english', promptText: 'Rose', displayHint: 'flower', label: '玫瑰', answer: ['R', 'O', 'S', 'E'], distractors: ['L', 'I'] },
      { id: 'pe-10', theme: 'princess', mode: 'english', promptText: 'Tiara', displayHint: 'tiara', label: '小皇冠', answer: ['T', 'I', 'A', 'R', 'A'], distractors: ['C', 'N'] }
    ]
  },

  // ===== 主題三：媽媽的全壘打大賽（媽媽＆親子同樂｜混合挑戰級）=====
  baseball: {
    english: [
      { id: 'be-1', theme: 'baseball', mode: 'english', lang: 'en-US', promptText: 'Ball', displayHint: '⚾', title: 'BALL', subtitle: '選出正確中文意思', answer: '球', distractors: ['球棒', '手套', '頭盔'] },
      { id: 'be-2', theme: 'baseball', mode: 'english', lang: 'en-US', promptText: 'Bat', displayHint: '🏏', title: 'BAT', subtitle: '選出正確中文意思', answer: '球棒', distractors: ['基地', '投手', '裁判'] },
      { id: 'be-3', theme: 'baseball', mode: 'english', lang: 'en-US', promptText: 'Run', displayHint: '🏃', title: 'RUN', subtitle: '選出正確中文意思', answer: '跑', distractors: ['跳', '投', '接'] },
      { id: 'be-4', theme: 'baseball', mode: 'english', lang: 'en-US', promptText: 'Win', displayHint: '🏆', title: 'WIN', subtitle: '選出正確中文意思', answer: '勝利', distractors: ['加油', '練習', '休息'] },
      { id: 'be-5', theme: 'baseball', mode: 'english', lang: 'en-US', promptText: 'Glove', displayHint: '🧤', title: 'GLOVE', subtitle: '選出正確中文意思', answer: '手套', distractors: ['球衣', '球鞋', '記分板'] },
      { id: 'be-6', theme: 'baseball', mode: 'english', lang: 'en-US', promptText: 'Team', displayHint: '🤝', title: 'TEAM', subtitle: '選出正確中文意思', answer: '隊伍', distractors: ['觀眾', '裁判', '哨子'] },
      { id: 'be-7', theme: 'baseball', mode: 'english', lang: 'en-US', promptText: 'Jump', displayHint: '🦘', title: 'JUMP', subtitle: '選出正確中文意思', answer: '跳', distractors: ['走', '睡覺', '吃飯'] },
      { id: 'be-8', theme: 'baseball', mode: 'english', lang: 'en-US', promptText: 'Happy', displayHint: '😄', title: 'HAPPY', subtitle: '選出正確中文意思', answer: '開心', distractors: ['生氣', '緊張', '想睡'] }
    ],
    zhuyin: [
      { id: 'bz-1', theme: 'baseball', mode: 'zhuyin', lang: 'zh-TW', promptText: '全壘打', displayHint: '💥', title: '全壘打', subtitle: '選出正確注音', answer: 'ㄑㄩㄢˊ ㄌㄟˇ ㄉㄚˇ', distractors: ['ㄐㄩㄢˊ ㄌㄟˇ ㄉㄚˇ', 'ㄑㄩㄢˊ ㄌㄟˋ ㄉㄚˇ', 'ㄑㄩㄣˊ ㄌㄟˇ ㄉㄚˇ'] },
      { id: 'bz-2', theme: 'baseball', mode: 'zhuyin', lang: 'zh-TW', promptText: '加油', displayHint: '📣', title: '加油', subtitle: '選出正確注音', answer: 'ㄐㄧㄚ ㄧㄡˊ', distractors: ['ㄐㄧㄚ ㄧㄡˇ', 'ㄑㄧㄚ ㄧㄡˊ', 'ㄐㄧㄚ ㄧㄡˋ'] },
      { id: 'bz-3', theme: 'baseball', mode: 'zhuyin', lang: 'zh-TW', promptText: '棒球', displayHint: '⚾', title: '棒球', subtitle: '選出正確注音', answer: 'ㄅㄤˋ ㄑㄧㄡˊ', distractors: ['ㄆㄤˋ ㄑㄧㄡˊ', 'ㄅㄤˇ ㄑㄧㄡˊ', 'ㄅㄤˋ ㄐㄧㄡˊ'] },
      { id: 'bz-4', theme: 'baseball', mode: 'zhuyin', lang: 'zh-TW', promptText: '投手', displayHint: '🐻', title: '投手', subtitle: '選出正確注音', answer: 'ㄊㄡˊ ㄕㄡˇ', distractors: ['ㄉㄡˊ ㄕㄡˇ', 'ㄊㄡˊ ㄙㄡˇ', 'ㄊㄡˇ ㄕㄡˇ'] },
      { id: 'bz-5', theme: 'baseball', mode: 'zhuyin', lang: 'zh-TW', promptText: '勝利', displayHint: '🏆', title: '勝利', subtitle: '選出正確注音', answer: 'ㄕㄥˋ ㄌㄧˋ', distractors: ['ㄙㄥˋ ㄌㄧˋ', 'ㄕㄥ ㄌㄧˋ', 'ㄕㄥˋ ㄋㄧˋ'] },
      { id: 'bz-6', theme: 'baseball', mode: 'zhuyin', lang: 'zh-TW', promptText: '快樂', displayHint: '🥳', title: '快樂', subtitle: '選出正確注音', answer: 'ㄎㄨㄞˋ ㄌㄜˋ', distractors: ['ㄍㄨㄞˋ ㄌㄜˋ', 'ㄎㄨㄞˇ ㄌㄜˋ', 'ㄎㄨㄞˋ ㄋㄜˋ'] },
      { id: 'bz-7', theme: 'baseball', mode: 'zhuyin', lang: 'zh-TW', promptText: '跑壘', displayHint: '🏃', title: '跑壘', subtitle: '選出正確注音', answer: 'ㄆㄠˇ ㄌㄟˇ', distractors: ['ㄅㄠˇ ㄌㄟˇ', 'ㄆㄠˊ ㄌㄟˇ', 'ㄆㄠˇ ㄌㄟˋ'] },
      { id: 'bz-8', theme: 'baseball', mode: 'zhuyin', lang: 'zh-TW', promptText: '練習', displayHint: '💪', title: '練習', subtitle: '選出正確注音', answer: 'ㄌㄧㄢˋ ㄒㄧˊ', distractors: ['ㄋㄧㄢˋ ㄒㄧˊ', 'ㄌㄧㄢˋ ㄑㄧˊ', 'ㄌㄧㄢˇ ㄒㄧˊ'] }
    ]
  }
};

export function shuffleArray(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// TaroFlip tarot deck — all 78 cards with original, concise meanings.
// Meanings are written for this project; they are not copied from any source.

export interface TarotCard {
  name: string;
  upright: string;
  reversed: string;
}

export interface DrawnCard {
  name: string;
  orientation: "Upright" | "Reversed";
  meaning: string;
}

export const DECK: TarotCard[] = [
  // ---- Major Arcana (22) ----
  { name: "The Fool", upright: "A fresh start full of possibility; trust the leap and stay open to what comes next.", reversed: "Recklessness or a step taken before you are ready; pause and look before you leap." },
  { name: "The Magician", upright: "You have the tools and focus to turn an idea into something real.", reversed: "Scattered energy or untapped talent; your power is there but not yet aimed." },
  { name: "The High Priestess", upright: "Quiet knowing; listen to intuition and what is not being said.", reversed: "Ignoring your inner voice or missing a signal you already sensed." },
  { name: "The Empress", upright: "Growth, care and abundance; nurture what matters and let it flourish.", reversed: "Neglect, creative block, or giving so much you run empty." },
  { name: "The Emperor", upright: "Structure, discipline and steady authority; build something that lasts.", reversed: "Rigidity or control that has gone too far; loosen your grip." },
  { name: "The Hierophant", upright: "Tradition, guidance and shared wisdom; learn from those who came before.", reversed: "Questioning old rules or finding your own path outside convention." },
  { name: "The Lovers", upright: "A meaningful choice made from the heart; alignment between values and desire.", reversed: "Misalignment or a choice avoided; values and actions are pulling apart." },
  { name: "The Chariot", upright: "Focused willpower carries you forward; stay on course and you will arrive.", reversed: "Directionless effort or opposing pulls; regain control of the reins." },
  { name: "Strength", upright: "Gentle courage and patience; real power is calm, not forceful.", reversed: "Self-doubt or raw emotion running the show; reclaim your composure." },
  { name: "The Hermit", upright: "Time alone brings clarity; look inward for the answer you need.", reversed: "Isolation that has outlived its purpose, or refusing the insight offered." },
  { name: "Wheel of Fortune", upright: "Change is turning in your favor; cycles shift and luck moves.", reversed: "A rough patch in the cycle; what feels stuck will turn again." },
  { name: "Justice", upright: "Fairness, truth and accountability; the scales are weighing honestly.", reversed: "An unfair outcome or a truth being avoided; set the record straight." },
  { name: "The Hanged Man", upright: "Pause and see from a new angle; surrender brings the insight struggle cannot.", reversed: "Stalling or a sacrifice with no meaning; it is time to move or let go." },
  { name: "Death", upright: "An ending that clears the way for transformation; let go to grow.", reversed: "Resisting necessary change; holding on keeps the door closed." },
  { name: "Temperance", upright: "Balance, patience and the middle path; blend opposites into something workable.", reversed: "Imbalance or extremes; something needs recalibrating." },
  { name: "The Devil", upright: "A binding habit, fear or attachment; name it to loosen its hold.", reversed: "Breaking free from a pattern that once controlled you." },
  { name: "The Tower", upright: "Sudden upheaval clears a false foundation; what falls was never stable.", reversed: "A quieter shake-up, or change you are putting off that still needs to happen." },
  { name: "The Star", upright: "Hope and renewal after a hard stretch; trust that things are mending.", reversed: "Hope feels distant; reconnect with what restores your faith." },
  { name: "The Moon", upright: "Uncertainty, dreams and hidden things; not everything is as it seems.", reversed: "Confusion lifting; the fog is thinning and facts are emerging." },
  { name: "The Sun", upright: "Joy, clarity and success; things are going well, enjoy the light.", reversed: "A dimmed shine or delayed good news; the warmth is there, just muted." },
  { name: "Judgement", upright: "A call to rise, reflect and begin again with clearer eyes.", reversed: "Self-judgment or refusing the wake-up call; the verdict can wait no longer." },
  { name: "The World", upright: "Completion and wholeness; a cycle closes and you are ready for the next.", reversed: "An almost-finished chapter; one loose end still needs tying." },

  // ---- Wands (14) ----
  { name: "Ace of Wands", upright: "A spark of inspiration or a bold new beginning; act on the idea.", reversed: "A delayed start or blocked spark; the idea needs a better moment." },
  { name: "Two of Wands", upright: "Planning and looking ahead; you are choosing between paths.", reversed: "Fear of choosing, or a plan that needs rethinking." },
  { name: "Three of Wands", upright: "Your efforts are expanding; watch for the first results on the horizon.", reversed: "Delays or a narrow view; progress is slower than hoped." },
  { name: "Four of Wands", upright: "Celebration, stability and a milestone reached; enjoy solid ground.", reversed: "A milestone delayed or home life unsettled; the celebration can wait." },
  { name: "Five of Wands", upright: "Competition and clashing ideas; friction can sharpen the outcome.", reversed: "Conflict cooling down, or avoiding a fight that needs airing." },
  { name: "Six of Wands", upright: "Recognition and victory; your work is being noticed.", reversed: "A win without applause, or confidence shaken by doubt." },
  { name: "Seven of Wands", upright: "Standing your ground against challenge; hold your position.", reversed: "Feeling overwhelmed or giving ground too easily; pick your battles." },
  { name: "Eight of Wands", upright: "Fast movement and messages arriving; things are speeding up.", reversed: "Delays or miscommunication; slow down and check the details." },
  { name: "Nine of Wands", upright: "Resilience near the finish line; you are closer than you feel.", reversed: "Exhaustion or a guarded stance that has become a wall." },
  { name: "Ten of Wands", upright: "A heavy load carried alone; responsibility has piled up.", reversed: "Setting the burden down, or a load that finally lightens." },
  { name: "Page of Wands", upright: "Curiosity and a new creative spark; explore without needing a map.", reversed: "Scattered enthusiasm or an idea that fizzles before it starts." },
  { name: "Knight of Wands", upright: "Bold, fast-moving energy; charge ahead with passion.", reversed: "Impulsiveness or a charge without a plan; slow the horse down." },
  { name: "Queen of Wands", upright: "Warm confidence and magnetic energy; lead with your light.", reversed: "Jealousy, insecurity, or a light dimmed by self-doubt." },
  { name: "King of Wands", upright: "Vision, leadership and bold action; inspire others to follow.", reversed: "Overbearing control or a vision imposed instead of shared." },

  // ---- Cups (14) ----
  { name: "Ace of Cups", upright: "A new feeling, love or emotional beginning; let your heart open.", reversed: "A blocked heart or feelings held back; tend to your own cup first." },
  { name: "Two of Cups", upright: "A genuine connection or partnership; two sides meeting as equals.", reversed: "A bond strained or out of balance; honesty can restore it." },
  { name: "Three of Cups", upright: "Friendship, joy and shared celebration; lean on your people.", reversed: "A friendship fraying or joy that feels out of reach." },
  { name: "Four of Cups", upright: "Apathy or a missed opportunity; look up, something is being offered.", reversed: "A new openness; you are ready to notice what you overlooked." },
  { name: "Five of Cups", upright: "Loss and grief, but not everything is gone; two cups still stand.", reversed: "Healing and moving on; the loss no longer defines you." },
  { name: "Six of Cups", upright: "Nostalgia, kindness and simpler joys; the past offers a gift.", reversed: "Stuck in the past, or a memory that needs releasing." },
  { name: "Seven of Cups", upright: "Many options and daydreams; choose with your feet on the ground.", reversed: "Clarity cutting through illusion; the real choice is appearing." },
  { name: "Eight of Cups", upright: "Walking away to find deeper meaning; leaving is its own courage.", reversed: "Staying put, or a return after realizing what you left behind." },
  { name: "Nine of Cups", upright: "Contentment and a wish fulfilled; enjoy what you have built.", reversed: "A wish half-met, or satisfaction that feels hollow." },
  { name: "Ten of Cups", upright: "Emotional harmony and lasting happiness; a full and connected life.", reversed: "A family or bond under strain; harmony needs honest repair." },
  { name: "Page of Cups", upright: "A tender message or creative feeling; stay open to surprise.", reversed: "Emotional immaturity or a message that lands sideways." },
  { name: "Knight of Cups", upright: "Romance, charm and following the heart; a heartfelt offer arrives.", reversed: "Moodiness or promises that float away; check what is real." },
  { name: "Queen of Cups", upright: "Deep empathy and intuition; care for others without losing yourself.", reversed: "Emotional overwhelm or giving until you are drained." },
  { name: "King of Cups", upright: "Calm emotional mastery; steady in feeling and in judgment.", reversed: "Feelings suppressed or spilling out; find the middle water." },

  // ---- Swords (14) ----
  { name: "Ace of Swords", upright: "A clear idea or truth cutting through; think sharp and act.", reversed: "Confusion or a truth twisted; wait for clarity before deciding." },
  { name: "Two of Swords", upright: "A difficult choice held in balance; you cannot avoid deciding forever.", reversed: "A decision finally made, or a stalemate that keeps dragging on." },
  { name: "Three of Swords", upright: "Heartbreak and painful truth; let yourself feel it fully.", reversed: "Healing from hurt; the wound is closing, slowly but surely." },
  { name: "Four of Swords", upright: "Rest and recovery; pause before the next move.", reversed: "Restlessness or returning to action before you are ready." },
  { name: "Five of Swords", upright: "A hollow victory or a fight not worth winning; count the cost.", reversed: "Making peace or walking away from a pointless battle." },
  { name: "Six of Swords", upright: "Moving toward calmer waters; leaving trouble behind.", reversed: "Stuck in rough water, or a move that keeps getting postponed." },
  { name: "Seven of Swords", upright: "Strategy, caution, or something done in secret; watch your step.", reversed: "A secret surfacing, or a plan that needs honesty to work." },
  { name: "Eight of Swords", upright: "Feeling trapped by your own thoughts; the bars are mostly in your mind.", reversed: "Seeing the way out; freedom starts with a new thought." },
  { name: "Nine of Swords", upright: "Worry and sleepless nights; fear is louder than the facts.", reversed: "The worst of the worry passing; dawn is coming." },
  { name: "Ten of Swords", upright: "A painful ending, the worst is over; only rebuilding remains.", reversed: "Recovery from rock bottom; the turn has already begun." },
  { name: "Page of Swords", upright: "Curious and watchful; gather facts before you speak.", reversed: "Gossip, haste, or words that wound without meaning to." },
  { name: "Knight of Swords", upright: "Direct, fast and determined; charge at the problem head-on.", reversed: "Reckless words or a rush that tramples the details." },
  { name: "Queen of Swords", upright: "Clear-eyed honesty and independence; say what is true, kindly.", reversed: "Coldness or a sharp tongue; truth without warmth cuts." },
  { name: "King of Swords", upright: "Fair judgment and intellectual authority; lead with reason.", reversed: "Misused authority or rigid thinking; power needs a conscience." },

  // ---- Pentacles (14) ----
  { name: "Ace of Pentacles", upright: "A real opportunity in work or money; plant the seed.", reversed: "A missed chance or a shaky start; check the ground first." },
  { name: "Two of Pentacles", upright: "Juggling priorities with flexibility; keep the rhythm going.", reversed: "Overloaded and dropping balls; something has to give." },
  { name: "Three of Pentacles", upright: "Teamwork and skilled craft; collaboration builds quality.", reversed: "Poor teamwork or skills not yet matching the task." },
  { name: "Four of Pentacles", upright: "Holding on tight to security; protect what you have built.", reversed: "Loosening your grip, or a fear of loss that is costing you." },
  { name: "Five of Pentacles", upright: "Hard times and feeling left out; help exists if you ask.", reversed: "Recovery from hardship; the cold is passing." },
  { name: "Six of Pentacles", upright: "Giving and receiving in balance; generosity flows both ways.", reversed: "Imbalance in giving, or help with strings attached." },
  { name: "Seven of Pentacles", upright: "Patience and long-term investment; the harvest takes time.", reversed: "Impatience or a plan that needs rethinking before more effort." },
  { name: "Eight of Pentacles", upright: "Focused craft and steady work; mastery grows through practice.", reversed: "Drudgery or perfectionism; remember why you started." },
  { name: "Nine of Pentacles", upright: "Independence and quiet abundance; enjoy the fruits of your work.", reversed: "Financial worry or independence that feels lonely." },
  { name: "Ten of Pentacles", upright: "Lasting wealth, family and legacy; a solid foundation.", reversed: "Family tension over money, or a foundation with a crack." },
  { name: "Page of Pentacles", upright: "A new practical opportunity or skill; learn by doing.", reversed: "A plan without follow-through, or a lesson ignored." },
  { name: "Knight of Pentacles", upright: "Steady, reliable progress; slow and sure wins the day.", reversed: "Stuck in routine or moving too slowly to matter." },
  { name: "Queen of Pentacles", upright: "Warm practicality and care; nurture people and resources alike.", reversed: "Overextending yourself, or comfort bought at a cost." },
  { name: "King of Pentacles", upright: "Stability, success and wise stewardship; build wealth that lasts.", reversed: "Stubbornness or wealth used as control; success needs generosity." },
];

export interface Spread {
  past: DrawnCard;
  present: DrawnCard;
  future: DrawnCard;
}

function randomInt(n: number): number {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return buf[0] % n;
}

/** Draw 3 distinct cards without replacement; each is upright ~70% / reversed ~30%. */
export function drawThree(): Spread {
  const cards = [...DECK];
  for (let i = cards.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  const pick = (c: TarotCard): DrawnCard => {
    const reversed = randomInt(100) < 30;
    return {
      name: c.name,
      orientation: reversed ? "Reversed" : "Upright",
      meaning: reversed ? c.reversed : c.upright,
    };
  };
  return { past: pick(cards[0]), present: pick(cards[1]), future: pick(cards[2]) };
}

(function () {
  "use strict";

  const viewEl = document.getElementById("view");
  const titleEl = document.getElementById("headerTitle");
  const backEl = document.getElementById("appBack");
  const tabBtns = document.querySelectorAll(".tab-btn");
  const sheetEl = document.getElementById("sheet");
  const sheetScrimEl = document.getElementById("sheetScrim");
  const sheetBodyEl = document.getElementById("sheetBody");

  // ---------------------------------------------------------------------
  // Bottom sheet: generic modal used for verse actions, notes, profile edit
  // ---------------------------------------------------------------------

  function openSheet(html) {
    sheetBodyEl.innerHTML = html;
    sheetEl.hidden = false;
    sheetScrimEl.hidden = false;
    requestAnimationFrame(() => {
      sheetEl.classList.add("show");
      sheetScrimEl.classList.add("show");
    });
  }
  function closeSheet() {
    sheetEl.classList.remove("show");
    sheetScrimEl.classList.remove("show");
    setTimeout(() => {
      sheetEl.hidden = true;
      sheetScrimEl.hidden = true;
      sheetBodyEl.innerHTML = "";
    }, 200);
  }
  sheetScrimEl.addEventListener("click", closeSheet);

  // ---------------------------------------------------------------------
  // Content that mirrors wfnglobal.org (kept as small static lists here so
  // the app works fully offline; update alongside the website).
  // ---------------------------------------------------------------------

  // VERSES[0] is always TODAY's verse, shown as the Home screen's "Verse of
  // the Day" — update it (and DECLARATION below) whenever the day's content
  // changes, the same way SERMONS[0] is kept current. The rest of the array
  // is an evergreen backup pool, kept for continuity.
  //
  // IMPORTANT: the public website (index.html) no longer hand-copies this
  // text — it fetches /app/data/today.json instead, so it can't silently
  // drift the way it once did. Whenever VERSES[0], SERMONS[0]/a new sermon,
  // BIBLE_STUDY[0]/a new study, or DECLARATION changes here, copy the same
  // values into app/data/today.json too (same strings — just mirrored, not
  // reworded). For BIBLE_STUDY, today.json's "bibleStudy" needs only
  // { slug, title, ref } — ref is BIBLE_STUDY[0].verses[0].ref — since the
  // website only shows a teaser card linking into the app's full study.
  const VERSES = [
    { text: "Restore unto me the joy of thy salvation; and uphold me with thy free spirit.", ref: "Psalm 51:12" },
    { text: "The LORD bless thee, and keep thee: The LORD make his face shine upon thee, and be gracious unto thee: The LORD lift up his countenance upon thee, and give thee peace.", ref: "Numbers 6:24-26" },
    { text: "So teach us to number our days, that we may apply our hearts unto wisdom.", ref: "Psalm 90:12" },
    { text: "And thine ears shall hear a word behind thee, saying, This is the way, walk ye in it, when ye turn to the right hand, and when ye turn to the left.", ref: "Isaiah 30:21" },
    { text: "And the LORD, he it is that doth go before thee; he will be with thee, he will not fail thee, neither forsake thee: fear not, neither be dismayed.", ref: "Deuteronomy 31:8" },
    { text: "Bless the LORD, O my soul, and forget not all his benefits:", ref: "Psalm 103:2" },
    { text: "I have set the LORD always before me: because he is at my right hand, I shall not be moved.", ref: "Psalm 16:8" },
    { text: "Thanks be unto God for his unspeakable gift.", ref: "2 Corinthians 9:15" },
    { text: "God setteth the solitary in families: he bringeth out those which are bound with chains: but the rebellious dwell in a dry land.", ref: "Psalm 68:6" },
    { text: "For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.", ref: "2 Timothy 1:7" },
    { text: "It is of the LORD's mercies that we are not consumed, because his compassions fail not. They are new every morning: great is thy faithfulness.", ref: "Lamentations 3:22-23" },
    { text: "Yea, the darkness hideth not from thee; but the night shineth as the day: the darkness and the light are both alike to thee.", ref: "Psalm 139:12" },
    { text: "A man's heart deviseth his way: but the LORD directeth his steps.", ref: "Proverbs 16:9" },
    { text: "I will both lay me down in peace, and sleep: for thou, LORD, only makest me dwell in safety.", ref: "Psalm 4:8" },
    { text: "But we all, with open face beholding as in a glass the glory of the Lord, are changed into the same image from glory to glory, even as by the Spirit of the Lord.", ref: "2 Corinthians 3:18" },
    { text: "I am the LORD thy God, which brought thee out of the land of Egypt: open thy mouth wide, and I will fill it.", ref: "Psalm 81:10" },
    { text: "And of Benjamin he said, The beloved of the LORD shall dwell in safety by him; and the LORD shall cover him all the day long, and he shall dwell between his shoulders.", ref: "Deuteronomy 33:12" },
    { text: "Thou wilt keep him in perfect peace, whose mind is stayed on thee: because he trusteth in thee.", ref: "Isaiah 26:3" },
    { text: "Behold, I am the LORD, the God of all flesh: is there any thing too hard for me?", ref: "Jeremiah 32:27" },
    { text: "For we are his workmanship, created in Christ Jesus unto good works, which God hath before ordained that we should walk in them.", ref: "Ephesians 2:10" },
    { text: "Then he said unto them, Go your way, eat the fat, and drink the sweet, and send portions unto them for whom nothing is prepared: for this day is holy unto our Lord: neither be ye sorry; for the joy of the LORD is your strength.", ref: "Nehemiah 8:10" },
    { text: "Strengthen ye the weak hands, and confirm the feeble knees. Say to them that are of a fearful heart, Be strong, fear not: behold, your God will come with vengeance, even God with a recompence; he will come and save you.", ref: "Isaiah 35:3-4" },
    { text: "My flesh and my heart faileth: but God is the strength of my heart, and my portion for ever.", ref: "Psalm 73:26" },
    { text: "I am the LORD your God, which brought you forth out of the land of Egypt, that ye should not be their bondmen; and I have broken the bands of your yoke, and made you go upright.", ref: "Leviticus 26:13" },
    { text: "And all thy children shall be taught of the LORD; and great shall be the peace of thy children.", ref: "Isaiah 54:13" },
    { text: "I called upon the LORD in distress: the LORD answered me, and set me in a large place.", ref: "Psalm 118:5" },
    { text: "But now thus saith the LORD that created thee, O Jacob, and he that formed thee, O Israel, Fear not: for I have redeemed thee, I have called thee by thy name; thou art mine.", ref: "Isaiah 43:1" },
    { text: "The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.", ref: "Psalm 34:18" },
    { text: "I have fought a good fight, I have finished my course, I have kept the faith:", ref: "2 Timothy 4:7" },
    { text: "Thy shoes shall be iron and brass; and as thy days, so shall thy strength be.", ref: "Deuteronomy 33:25" },
    { text: "Trust in him at all times; ye people, pour out your heart before him: God is a refuge for us. Selah.", ref: "Psalm 62:8" },
    { text: "Thou crownest the year with thy goodness; and thy paths drop fatness.", ref: "Psalm 65:11" },
    { text: "Therefore if any man be in Christ, he is a new creature: old things are passed away; behold, all things are become new.", ref: "2 Corinthians 5:17" },
    { text: "Now the God of hope fill you with all joy and peace in believing, that ye may abound in hope, through the power of the Holy Ghost.", ref: "Romans 15:13" },
    { text: "Bear ye one another's burdens, and so fulfil the law of Christ.", ref: "Galatians 6:2" },
    { text: "There is therefore now no condemnation to them which are in Christ Jesus, who walk not after the flesh, but after the Spirit.", ref: "Romans 8:1" },
    { text: "O give thanks unto the LORD, for he is good: for his mercy endureth for ever.", ref: "Psalm 107:1" },
    { text: "God is our refuge and strength, a very present help in trouble.", ref: "Psalm 46:1" },
    { text: "He healeth the broken in heart, and bindeth up their wounds.", ref: "Psalm 147:3" },
    { text: "When thou passest through the waters, I will be with thee; and through the rivers, they shall not overflow thee: when thou walkest through the fire, thou shalt not be burned; neither shall the flame kindle upon thee.", ref: "Isaiah 43:2" },
    { text: "For his anger endureth but a moment; in his favour is life: weeping may endure for a night, but joy cometh in the morning.", ref: "Psalm 30:5" },
    { text: "The LORD is my light and my salvation; whom shall I fear? the LORD is the strength of my life; of whom shall I be afraid?", ref: "Psalm 27:1" },
    { text: "Let thine eyes look right on, and let thine eyelids look straight before thee.", ref: "Proverbs 4:25" },
    { text: "But thou, O LORD, art a shield for me; my glory, and the lifter up of mine head.", ref: "Psalm 3:3" },
    { text: "The blessing of the LORD, it maketh rich, and he addeth no sorrow with it.", ref: "Proverbs 10:22" },
    { text: "And we know that all things work together for good to them that love God, to them who are the called according to his purpose.", ref: "Romans 8:28" },
    { text: "He giveth power to the faint; and to them that have no might he increaseth strength.", ref: "Isaiah 40:29" },
    { text: "And I will restore to you the years that the locust hath eaten, the cankerworm, and the caterpiller, and the palmerworm, my great army which I sent among you.", ref: "Joel 2:25" },
    { text: "Not by might, nor by power, but by my spirit, saith the LORD of hosts.", ref: "Zechariah 4:6" },
    { text: "Cast thy burden upon the LORD, and he shall sustain thee: he shall never suffer the righteous to be moved.", ref: "Psalm 55:22" },
    { text: "For the vision is yet for an appointed time, but at the end it shall speak, and not lie: though it tarry, wait for it; because it will surely come, it will not tarry.", ref: "Habakkuk 2:3" },
    { text: "For by thee I have run through a troop; and by my God have I leaped over a wall.", ref: "Psalm 18:29" },
    { text: "Heal me, O LORD, and I shall be healed; save me, and I shall be saved: for thou art my praise.", ref: "Jeremiah 17:14" },
    { text: "Thy word is a lamp unto my feet, and a light unto my path.", ref: "Psalm 119:105" },
    { text: "Declare his glory among the heathen; his marvellous works among all nations.", ref: "1 Chronicles 16:24" },
    { text: "For the hope which is laid up for you in heaven, whereof ye heard before in the word of the truth of the gospel; which is come unto you, as it is in all the world; and bringeth forth fruit, as it doth also in you, since the day ye heard of it, and knew the grace of God in truth.", ref: "Colossians 1:5-6" },
    { text: "Though he slay me, yet will I trust in him: but I will maintain mine own ways before him.", ref: "Job 13:15" },
    { text: "For the Son of man is not come to destroy men's lives, but to save them.", ref: "Luke 9:56" },
    { text: "Blessed be the Lord, who daily loadeth us with benefits, even the God of our salvation.", ref: "Psalm 68:19" },
    { text: "Moreover by them is thy servant warned: and in keeping of them there is great reward.", ref: "Psalm 19:11" },
    { text: "Search me, O God, and know my heart: try me, and know my thoughts:", ref: "Psalm 139:23" },
    { text: "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.", ref: "Isaiah 41:10" },
    { text: "For the word of God is quick, and powerful, and sharper than any twoedged sword, piercing even to the dividing asunder of soul and spirit, and of the joints and marrow, and is a discerner of the thoughts and intents of the heart.", ref: "Hebrews 4:12" },
    { text: "He has delivered us from the power of darkness and conveyed us into the kingdom of the Son of His love,", ref: "Colossians 1:13 NKJV" },
    { text: "Praying always with all prayer and supplication in the Spirit, and watching thereunto with all perseverance and supplication for all saints;", ref: "Ephesians 6:18 KJV" },
    { text: "Blessed is the man who endures temptation; for when he has been approved, he will receive the crown of life which the Lord has promised to those who love Him.", ref: "James 1:12 NKJV" },
    { text: "For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.", ref: "Jeremiah 29:11" },
    { text: "The heavens declare the glory of God; and the firmament sheweth his handywork.", ref: "Psalm 19:1" },
    { text: "Let nothing be done through strife or vainglory; but in lowliness of mind let each esteem other better than themselves.", ref: "Philippians 2:3" },
    { text: "Pray without ceasing. Continue earnestly in prayer, being vigilant in it with thanksgiving.", ref: "1 Thessalonians 5:17; Colossians 4:2" },
    { text: "The LORD is my shepherd; I shall not want. He maketh me to lie down in green pastures: he leadeth me beside the still waters.", ref: "Psalm 23:1-2" },
    { text: "For the word of God is living and powerful, and sharper than any two-edged sword, piercing even to the division of soul and spirit, and of joints and marrow, and is a discerner of the thoughts and intents of the heart.", ref: "Hebrews 4:12" },
    { text: "For God is not unrighteous to forget your work and labour of love, which ye have shewed toward his name, in that ye have ministered to the saints, and do minister.", ref: "Hebrews 6:10" },
    { text: "If any of you lack wisdom, let him ask of God, that giveth to all men liberally, and upbraideth not; and it shall be given him.", ref: "James 1:5" },
    { text: "Commit thy works unto the LORD, and thy thoughts shall be established.", ref: "Proverbs 16:3" }
  ];

  // Today's Declaration, shown on the Prayer page — kept current the same
  // way as VERSES[0] and SERMONS[0].
  // Short, punchy declaration lines — written to be read aloud, shared, and
  // saved to a phone, not read as one long paragraph. An empty string is a
  // stanza break (a blank line in the layout), not a line of its own.
  const DECLARATION = {
    lines: [
      "Father, I declare today that my failure is not my final word!",
      "The same Jesus who met Peter by the fire of coals has come down to my shore!",
      "He did not cancel me; He called me to come and dine!",
      "",
      "Every denial of last year is answered by His love today!",
      "I will not go back to the boat, and I will not go back to my old name!",
      "Lord, You know all things; You know that I love You!",
      "",
      "You prayed for me that my faith would not fail, and it shall not fail!",
      "Restore unto me the joy of Your salvation, and uphold me with Your free spirit!",
      "I receive my assignment again; I will feed Your sheep and strengthen my brethren!",
      "",
      "Save this. Speak it over your house today. I am restored, I am recommissioned, and I am sent! In Jesus' mighty name, amen!"
    ],
    ref: "John 21:15-17; Psalm 51:12"
  };


  // Night Prayer, shown on Home stacked behind the Verse of the Day card —
  // kept current every day (by 8pm) the same way as VERSES[0], SERMONS[0],
  // and DECLARATION above.
  const NIGHT_PRAYER = {
    text: "Father, thank You for telling me tonight that I have dwelt long enough in whatever mountain held me through this first day of the year, the same word You spoke over Israel camped at Horeb. Tonight I hand You the fear that the land ahead is bigger than the faith I carried through today, the old excuses I keep using to stay camped where You already finished speaking to me, and the doubt that a year that began like every other one could still end in ground I have never possessed before — You are able enough to settle all three before I sleep. Let me wake tomorrow with my face already turned and my feet already moving, certain that the same LORD who set the land before Israel has set this whole year before me to go in and possess it.",
    amen: "In Jesus' name, amen."
  };

  // Fire Prayer Against Dream Attacks — a DAILY-refreshed prayer (updated
  // every midnight, same convention as VERSES[0]/SERMONS[0]/DECLARATION),
  // separate from the evergreen "Dreams & Discernment" support page
  // (viewDreams() below). Where the Dreams & Discernment page stays
  // permanent and calming, this prayer is deliberately fiery, prophetic,
  // Mountain-of-Fire-style spiritual warfare — a yoke-breaking shield
  // prayer anyone can pray along with regardless of what they actually
  // dreamed, since we can never know that. Written generically on
  // purpose: never about one specific dream scenario, always a general
  // covering. points[] renders as numbered prayer points, no markdown.
  const DREAM_FIRE_PRAYER = {
    title: "I Bear No Mark But His",
    date: "January 2, 2027",
    intro: "Tonight's shield prayer is not about one hand, one number, or one brand you remember from a dream — it covers every invisible mark, tag, stamp, or seal any power in the dream realm tries to press onto your body, your name, or your destiny while you sleep, every attempt to number you, register you, or claim you as property that was never theirs to claim. Whatever chamber marked you between midnight and morning, only one Name and one Seal decide who you belong to, and that claim was settled long before this night began, in Jesus' name.",
    points: [
      "Heavenly Father, Your Word in Ezekiel 9:4 declares, \"And the LORD said unto him, Go through the midst of the city, through the midst of Jerusalem, and set a mark upon the foreheads of the men that sigh and that cry for all the abominations that be done in the midst thereof.\" Before any power marks my forehead in a dream tonight, You have already marked me as one who sighs and cries against evil — I carry Your mark of mercy before any other hand can touch me, in Jesus' name!",
      "O Lord, Your Word in Revelation 13:16-17 declares, \"And he causeth all, both small and great, rich and poor, free and bond, to receive a mark in their right hand, or in their foreheads: And that no man might buy or sell, save he that had the mark, or the name of the beast, or the number of his name.\" Every dream altar that tried to press a foreign mark, number, or brand into my hand or my forehead tonight is exposed and rejected — I refuse that mark, I refuse that number, I refuse that name, in the mighty name of Jesus!",
      "Father, Your Word in Exodus 28:36 declares, \"And thou shalt make a plate of pure gold, and grave upon it, like the engravings of a signet, HOLINESS TO THE LORD.\" Whatever mark darkness engraved on me in my sleep, I replace it now with Your engraving — HOLINESS TO THE LORD is written over my forehead, my hands, and my destiny, and no other inscription stands, in Jesus' name!",
      "Lord, Your Word in Numbers 6:27 declares, \"And they shall put my name upon the children of Israel; and I will bless them.\" I reject every name, code, or tag assigned to me in a dream tonight that was not Yours — only Your name is put upon me, and where Your name rests, the blessing follows, not the curse, in Jesus' name!",
      "Father, Your Word in Isaiah 49:16 declares, \"Behold, I have graven thee upon the palms of my hands; thy walls are continually before me.\" No witchcraft needle, no dream-market stamp, no enemy signet can out-engrave what You have already graven on Your own palms — I am carved into Your hands before I was ever marked by any other, in Jesus' name!",
      "O Lord, Your Word in Ephesians 1:13 declares, \"In whom ye also trusted, after that ye heard the word of truth, the gospel of your salvation: in whom also after that ye believed, ye were sealed with that holy Spirit of promise.\" I am already sealed, Father — sealed before darkness ever convened its session, sealed with the Holy Spirit of promise, and a sealed vessel cannot be reassigned in the dream realm, in Jesus' name!",
      "Father, Your Word in Revelation 7:3 declares, \"Saying, Hurt not the earth, neither the sea, nor the trees, till we have sealed the servants of our God in their foreheads.\" Heaven holds back every plague until Your servants are sealed — I stand as one already sealed in my forehead, and no power assigned to hurt me tonight can move until it reckons with Your seal first, in Jesus' name!",
      "Lord, Your Word in Galatians 6:17 declares, \"From henceforth let no man trouble me: for I bear in my body the marks of the Lord Jesus.\" I decree over my own body and spirit: from henceforth let no power trouble me, for I bear only the marks of the Lord Jesus — every other brand, tattoo, or scar darkness tried to leave on me in a dream is erased by that one true mark, in the mighty name of Jesus!",
      "Father, Your Word in 2 Timothy 2:19 declares, \"Nevertheless the foundation of God standeth sure, having this seal, The Lord knoweth them that are his. And, let every one that nameth the name of Christ depart from iniquity.\" No foundation darkness builds under me in a dream can outlast the foundation that already stands sure — the Lord knows who is His, and I depart from every iniquity assigned to my sleep, in Jesus' name!",
      "O Lord, Your Word in Haggai 2:23 declares, \"In that day, saith the LORD of hosts, will I take thee... and will make thee as a signet: for I have chosen thee, saith the LORD of hosts.\" You did not make me a number to be bought or sold — You made me Your signet, chosen and held close to Your own hand, and no dream transaction can undo a choosing that came from the LORD of hosts, in Jesus' name!",
      "Father, Your Word in Jeremiah 31:3 declares, \"The LORD hath appeared of old unto me, saying, Yea, I have loved thee with an everlasting love: therefore with lovingkindness have I drawn thee.\" I was not drawn into that dream chamber by chance — I was drawn by lovingkindness long before that night began, and a love that old cannot be overwritten by a mark pressed on me in a few hours of sleep, in Jesus' name!",
      "Lord, Your Word in Song of Solomon 8:6 declares, \"Set me as a seal upon thine heart, as a seal upon thine arm: for love is strong as death...\" I ask You now, set me as a seal upon Your heart and upon Your arm — let Your seal of love be stronger than every death-dealing mark the enemy pressed on me in the dream realm tonight, in the mighty name of Jesus!",
      "Father, Your Word in Revelation 3:12 declares, \"Him that overcometh will I make a pillar in the temple of my God, and he shall go no more out... and I will write upon him my new name.\" I am an overcomer, not a casualty of that dream court — You write Your new name over me, and every old name, tag, or number the enemy tried to call me by tonight has no claim on a pillar in Your temple, in Jesus' name!",
      "Lord, Your Word in Revelation 14:1 declares, \"And I looked, and, lo, a Lamb stood on the mount Sion, and with him an hundred forty and four thousand, having his Father's name written in their foreheads.\" I take my place among that company tonight — the only name permitted on my forehead is my Father's name, and every substitute mark pressed there in a dream is wiped off by the Lamb who stands on the mount, in Jesus' name!",
      "Father, I close this shield prayer standing on Revelation 22:4, \"And they shall see his face; and his name shall be in their foreheads.\" I decree that I carry no mark but His — no tag, no brand, no number, no false seal survives this prayer. His name is in my forehead, His seal is over my life, and I rise this morning washed, sealed, and claimed only by Him, in the mighty, all-consuming name of Jesus Christ, amen! 🔥"
    ]
  };

  // Command the Morning: a fresh morning warfare prayer, written nightly at
  // 11:37pm Toronto time for the NEXT morning (Oladapo, Dec 1, 2026). Same
  // style as DREAM_FIRE_PRAYER: 10-15 fiery numbered points, each built on
  // one KJV verse quoted exactly, about the day ahead (going out and coming
  // in, favour, provision, protection, direction, evil counsel scattered).
  // Mirrored into app/data/today.json "morning" and archived, newest first,
  // in app/data/morning-archive.json. Shown at #/morning in the app.
  const MORNING_PRAYER = {
    "title": "Cast the Net on the Right Side",
    "date": "January 2, 2027",
    "intro": "Some of you toiled all night and caught nothing: the long shift, the applications with no reply, the shop that sold little, the year that ended empty-handed. But morning has come, and Jesus is standing on the shore. Before you go out today, hear His instruction, cast where He says, and command this day to bring in what the night refused to give.",
    "points": [
      "Heavenly Father, Your Word declares in John 21:3-4, “…that night they caught nothing. But when the morning was now come, Jesus stood on the shore…” I decree that my night of catching nothing is over! Every season of empty nets, wasted effort and fruitless toil ends this morning, because the morning has come and Jesus is standing on the shore of my life. I step into this day under His eyes, in Jesus’ name!",
      "O Lord, according to John 21:5, “Then Jesus saith unto them, Children, have ye any meat? They answered him, No.” I will not hide my empty net from You or pretend before men. You did not ask to shame them; You asked to fill them. Every spirit of shame, pretence and silent suffering over my lack is broken now, and I bring my empty places to the One who fills them, in Jesus’ name!",
      "By the authority in John 21:6—“Cast the net on the right side of the ship, and ye shall find”—I declare that I will not spend this day casting on the wrong side! Every habit of labouring where God has not spoken, every wrong door, wrong deal and wrong direction is exposed and abandoned. Today I cast at His word and I find, in the mighty name of Jesus!",
      "Father, Your Word in Isaiah 48:17 says, “I am the LORD thy God which teacheth thee to profit, which leadeth thee by the way that thou shouldest go.” Teach my hands to profit today! At the office, in the market, on the road and in the exam hall, lead me by the way I should go. Every confusion, guesswork and trial-and-error assigned to waste my day is canceled, in Jesus’ name!",
      "Every bag with holes is sewn shut by fire, according to Haggai 1:6—“Ye have sown much, and bring in little… and he that earneth wages earneth wages to put it into a bag with holes.” I decree that what I earn today will stay! Every leak in my finances, every sudden bill that swallows my salary, every emergency sent to drain my account is blocked, and my wages stop running out before the month ends, in Jesus’ name!",
      "Lord, Psalm 127:2 declares, “It is vain for you to rise up early, to sit up late, to eat the bread of sorrows: for so he giveth his beloved sleep.” I reject the bread of sorrows! Every cycle of rising early, sleeping late and still having nothing to show for it is broken. To every brother and sister on the night shift and the double shift: your labour is no longer in vain, for the Lord gives His beloved rest, in Jesus’ name!",
      "In the name of Jesus, I cancel every curse of wasted labour, as declared in Isaiah 65:23—“They shall not labour in vain, nor bring forth for trouble; for they are the seed of the blessed of the LORD, and their offspring with them.” Whatever I put my hands to today will not bring forth trouble. I am the seed of the blessed, and my children are covered with me, in Jesus’ name!",
      "Father, as Ecclesiastes 11:6 commands—“In the morning sow thy seed, and in the evening withhold not thine hand: for thou knowest not whether shall prosper, either this or that…”—I sow my seed this morning in faith! The application I send, the customer I serve, the stall I open, the call I make and the proposal I submit will not fall to the ground. Let this or that prosper, and let both alike be good, in Jesus’ name!",
      "O Lord, according to Genesis 39:3, “And his master saw that the LORD was with him, and that the LORD made all that he did to prosper in his hand.” Let my supervisor, my manager and my customers see the Lord with me today! Every plot to hide my work, steal my credit or turn my boss against me is scattered. What I do prospers in my hand, in Jesus’ name!",
      "Every evil meeting fixed against me today is scattered, according to Isaiah 8:10—“Take counsel together, and it shall come to nought; speak the word, and it shall not stand: for God is with us.” Every boardroom conspiracy, every family meeting convened against my progress, every counsel taken to deny my visa and every whisper in the staff room comes to nought. God is with me, in the mighty name of Jesus!",
      "Father, Your Word in John 21:11 says, “…full of great fishes, an hundred and fifty and three: and for all there were so many, yet was not the net broken.” I decree that my breakthrough will not break me! Every attack waiting to tear my net just as the blessing comes—sickness, quarrel, accident or betrayal—is canceled. My health holds, my home holds, my marriage holds and my net holds, in Jesus’ name!",
      "By the word of Job 8:7—“Though thy beginning was small, yet thy latter end should greatly increase”—I declare over this second morning of the year that small beginnings will not mock me! The little shop, the first contract, the small salary and the few members are seeds of great increase. Every spirit that despises my beginning is put to silence, in Jesus’ name!",
      "Lord, as John 21:9 declares, “As soon then as they were come to land, they saw a fire of coals there, and fish laid thereon, and bread.” You prepare provision before I arrive! I decree that the rent, the school fees, the bills and the money to send home are met today by the One who had breakfast ready on the shore. Every spirit of lack waiting at my destination meets the fire of coals already burning, in Jesus’ name!",
      "Father, according to Joel 2:26, “And ye shall eat in plenty, and be satisfied, and praise the name of the LORD your God, that hath dealt wondrously with you: and my people shall never be ashamed.” I will eat in plenty this year and I will not be put to shame! Every mockery over my delay is turned into testimony, for God is dealing wondrously with me, in Jesus’ name!",
      "And now, O Lord, I seal this morning with John 21:12—“Jesus saith unto them, Come and dine.” The night of toil is over, the net is full and the table is set. I command this day to feed me and not to fight me, to add to me and not to drain me. I cast at His word, I haul in by His power, and I sit down at His table. It is done, in the mighty name of Jesus Christ, amen! ☀️"
    ]
  };


  const SERMONS = [
    { slug: "lovest-thou-me", title: "Lovest Thou Me?", ref: "John 21:15-17", date: "January 2, 2027", excerpt: "Peter denied Jesus three times beside a fire of coals. Weeks later, on a cold shore at dawn, Jesus lit another fire of coals, cooked him breakfast, and asked him three times: lovest thou me? Not to shame him, but to undo every denial and hand him back his assignment: feed my sheep. If last year ended with you ashamed of what you did, the risen Christ has not cancelled you. He is calling you back by the fire." },
    { slug: "ye-have-dwelt-long-enough", title: "Ye Have Dwelt Long Enough", ref: "Deuteronomy 1:6-8", date: "January 1, 2027", excerpt: "Israel camped at the foot of Mount Horeb for almost a year. It was holy ground, the mountain of fire, law and covenant, and still God said: ye have dwelt long enough in this mount. Turn you, and take your journey. Behold, I have set the land before you: go in and possess it. On the first day of a new year, God is not asking you to camp where you were once blessed. He is telling you to move toward what He promised." },
    { slug: "tomorrow-the-lord-will-do-wonders", title: "Tomorrow the LORD Will Do Wonders", ref: "Joshua 3:4-5", date: "December 31, 2026", excerpt: "Israel camped three days on the bank of a Jordan in flood, staring at a river they had never crossed and a land they had never seen. Then came two instructions: keep your eyes on the ark, because you have not passed this way before, and sanctify yourselves, because tomorrow the LORD will do wonders among you. On the last day of the year, God is not asking whether you know the road. He is asking whether you are ready for the wonder." },
    { slug: "this-one-thing-i-do", title: "This One Thing I Do", ref: "Philippians 3:12-14", date: "December 30, 2026", excerpt: "Paul was in chains when he wrote it, an old apostle with a past full of bloodshed and a long list of credentials, and he said he had not arrived. Then he gave away the secret of his whole life in four words: this one thing I do. Forget what is behind. Reach for what is before. Press toward the mark. With this year almost spent, it is time to stop dragging yesterday into tomorrow and lay hold of the very thing Christ laid hold of you for." },
    { slug: "ye-shall-see-them-again-no-more", title: "Ye Shall See Them Again No More", ref: "Exodus 14:13-15", date: "December 29, 2026", excerpt: "Israel had just walked out of Egypt, and Egypt came after them: six hundred chosen chariots behind, the Red Sea in front, and nowhere left to run. Moses told the people to stand still and see the salvation of the LORD. Then God told Moses to stop crying and tell the people to go forward. That night the sea opened, and the army that had ruled them for generations was never seen again. Whatever has chased you into the end of this year, hear the promise: ye shall see them again no more for ever." },
    { slug: "hitherto-hath-the-lord-helped-us", title: "Hitherto Hath the LORD Helped Us", ref: "1 Samuel 7:10-12", date: "December 28, 2026", excerpt: "Twenty years after Israel lost the ark in a crushing defeat near a place called Ebenezer, the Philistines came against them again. This time Israel repented, cried out, and the LORD thundered from heaven. When the battle was over, Samuel set up a stone and named it Ebenezer, the stone of help: hitherto hath the LORD helped us. With this year almost gone, it is time to raise your stone. Count the help, not just the hurt, because the God who helped you this far is not finished helping you." },
    { slug: "i-see-the-heavens-opened", title: "I See the Heavens Opened", ref: "Acts 7:55-56", date: "December 26, 2026", excerpt: "It is the day after Christmas, and the church has long remembered it as the feast of Stephen, the first man to die for the Child born in Bethlehem. With stones in the air and hatred all around him, Stephen looked up and saw what no one else in that crowd could see: the heavens opened, and Jesus standing at the right hand of God. If your life feels like a hailstorm right now, this word is for you. Look up. Heaven is not closed, and Jesus is not sitting this one out." },
    { slug: "unto-you-is-born-this-day", title: "Unto You Is Born This Day", ref: "Luke 2:10-11", date: "December 25, 2026", excerpt: "It is Christmas morning, and the first announcement of the first Christmas went to a few tired shepherds on the night shift. The angel did not say unto Rome or unto the temple. He said, unto you is born this day a Saviour, which is Christ the Lord. Heaven put your name on the tag. Before the wrapping paper is cleared away, this word asks one question: have you opened the gift that was sent to you?" },
    { slug: "no-room-for-them-in-the-inn", title: "No Room for Them in the Inn", ref: "Luke 2:6-7", date: "December 24, 2026", excerpt: "It is Christmas Eve, and Luke tells the whole story of the first one in a single sentence: she laid him in a manger, because there was no room for them in the inn. The Son of God arrived to a closed door, and God did not cancel the plan. He came anyway, out back, among the animals. If you know what it is to be shut out, overlooked or squeezed to the margins, this word is for you. He was turned away so you would be let in." },
    { slug: "he-took-part-of-the-same", title: "He Took Part of the Same", ref: "Hebrews 2:14-15", date: "December 23, 2026", excerpt: "Two days before Christmas, Hebrews tells you why the manger mattered: because the children are flesh and blood, He also Himself took part of the same. God did not shout a rescue from heaven. He put on skin, walked into death and made the devil powerless from the inside, to deliver everyone who has lived all their lifetime in bondage to fear. The baby in Bethlehem came to set the frightened free." },
    { slug: "thy-raiment-waxed-not-old", title: "Thy Raiment Waxed Not Old", ref: "Deuteronomy 8:2-4", date: "December 22, 2026", excerpt: "Standing at the edge of the Promised Land, Moses told a generation born in the desert: remember all the way the LORD thy God led thee. The hunger had a purpose. The manna came every morning. And for forty years of sand and sun, their clothes never wore out and their feet never swelled. Before this year closes, stop counting only what you lost and count what God kept. Hitherto hath the LORD helped us." },
    { slug: "thou-art-with-me", title: "Thou Art With Me", ref: "Psalm 23:4-5", date: "December 21, 2026", excerpt: "Tonight is the longest night of the year, and for some of you it has felt like a whole year of night: an empty chair at the table, a diagnosis, a valley you never chose. David never said the valley wasn't real. He said he was walking through it, that it was only a shadow, and that thou art with me. In the dark, God stops being someone you talk about and becomes Someone you talk to. And on the far side of your enemies, He has already set a table." },
    { slug: "while-he-thought-on-these-things", title: "While He Thought on These Things", ref: "Matthew 1:19-21", date: "December 20, 2026", excerpt: "Joseph had a plan: a quiet, decent way to end things without shaming anyone, because the life he'd planned had just fallen apart. But while he thought on these things, God stepped into his overthinking and said, fear not. He woke up and obeyed, and the child he took in was named Jesus. Before you walk away from what broke your plan, let God speak. Your broken plan may be the doorway to His." },
    { slug: "from-whence-cometh-my-help", title: "From Whence Cometh My Help", ref: "Psalm 121:1-3", date: "December 19, 2026", excerpt: "The pilgrims sang it on the road up to Jerusalem, staring at hills where robbers hid and false gods had their altars. Where does my help come from? Not from the hills. From the LORD who made them. He will not let your foot slip, and the One who keeps you never dozes off. Somebody has to stay awake over your life tonight. It doesn't have to be you." },
    { slug: "be-ye-transformed", title: "Be Ye Transformed", ref: "Romans 12:1-2", date: "December 18, 2026", excerpt: "Before Paul gave one command in Romans, he spent eleven chapters on mercy. Then he wrote: be not conformed to this world, but be ye transformed by the renewing of your mind. The world presses you into its mould from the outside. God changes you from the inside, with the same word used when Jesus was transfigured. You were never meant to fit the mould. You were meant to be changed." },
    { slug: "borrow-not-a-few", title: "Borrow Not a Few", ref: "2 Kings 4:2-3", date: "December 17, 2026", excerpt: "A prophet's widow had a creditor at the door and two sons about to be taken as slaves. All she had left was one pot of oil. Elisha told her to borrow empty vessels from every neighbour, borrow not a few, shut the door and pour. The oil kept flowing until there was not a vessel more. Heaven never ran out. She ran out of room." },
    { slug: "upon-his-shoulder", title: "Upon His Shoulder", ref: "Isaiah 9:6-7", date: "December 16, 2026", excerpt: "Galilee was the first region Assyria crushed, a people walking in darkness with a yoke on their shoulder. Then Isaiah saw a child born and a son given, and wrote: the government shall be upon his shoulder. The weight moved. Whatever you have carried alone this year was always meant to rest on the Wonderful Counsellor, the mighty God, the Prince of Peace." },
    { slug: "sufficient-unto-the-day", title: "Sufficient Unto the Day", ref: "Matthew 6:33-34", date: "December 15, 2026", excerpt: "Jesus looked at a crowd worried about bread, clothes and tomorrow, and told them to look at the birds. Then He drew a line around the day: Take no thought for the morrow. Sufficient unto the day is the evil thereof. Worry borrows tomorrow's trouble and spends today's strength on it. Seek Him first, and carry only what today hands you." },
    { slug: "take-ye-away-the-stone", title: "Take Ye Away the Stone", ref: "John 11:39-40", date: "December 14, 2026", excerpt: "Lazarus had been dead four days, and Martha said what everybody was thinking: Lord, by this time he stinketh. Jesus didn't argue with the smell. He gave an order: Take ye away the stone. Before the dead man walked out, somebody had to move what they had sealed shut. What you buried is not too far gone for the Resurrection and the Life." },
    { slug: "he-made-it-again", title: "He Made It Again", ref: "Jeremiah 18:3-4", date: "December 13, 2026", excerpt: "Jeremiah went down to the potter's house and watched a vessel go wrong right in the potter's hands. The potter didn't throw it away. He didn't set it aside. He pressed it back into clay and made it again, another vessel, as seemed good to him. Your crack didn't happen outside God's grip, and it doesn't get the final word." },
    { slug: "yet-i-will-rejoice", title: "Yet I Will Rejoice", ref: "Habakkuk 3:17-18", date: "December 12, 2026", excerpt: "Habakkuk could see Babylon coming, and he listed everything he was about to lose: the figs, the grapes, the olives, the harvest, the flocks, the herds. Then he wrote one word that turned the whole prayer around. Yet. Yet I will rejoice in the LORD. Joy that waits for the harvest is just weather. Joy in the God of your salvation is a decision." },
    { slug: "his-hands-were-steady", title: "His Hands Were Steady", ref: "Exodus 17:11-12", date: "December 11, 2026", excerpt: "Joshua fought in the valley, but the battle was decided on the hill. Every time Moses' arms came down, Amalek prevailed, and Moses' arms were heavy. So Aaron and Hur put a stone under him and held up his hands, one on each side, and they stayed steady until the going down of the sun." },
    { slug: "we-faint-not", title: "We Faint Not", ref: "2 Corinthians 4:16-18", date: "December 10, 2026", excerpt: "Paul had been whipped five times, stoned once and shipwrecked three times, and he still called it light affliction. Not because it didn't hurt, but because he had put it on a scale next to eternity. Your outward man may be wearing out, but your inward man is being renewed day by day. We faint not." },
    { slug: "made-straight", title: "Made Straight", ref: "Luke 13:11-13", date: "December 9, 2026", excerpt: "Eighteen years bent double, staring at the synagogue floor, she could not lift herself an inch. She never asked for anything. Jesus saw her anyway, called her out of the crowd, said one sentence and laid His hands on her, and immediately she was made straight." },
    { slug: "as-for-me-and-my-house", title: "As for Me and My House", ref: "Joshua 24:14-15", date: "December 8, 2026", excerpt: "Joshua was a hundred and ten, the battles were won, and Israel was settling into a land full of other people's gods. He gathered the nation at Shechem and refused to let them drift: choose you this day whom ye will serve. Then he went first: as for me and my house, we will serve the LORD." },
    { slug: "the-lord-hath-made-room", title: "The Lord Hath Made Room", ref: "Genesis 26:20-22", date: "December 7, 2026", excerpt: "Isaac sowed in a famine and reaped a hundredfold, and his neighbours answered with dirt. Every well he dug, somebody fought him for. He named the fights Contention and Hatred, kept digging anyway, and struck the well where God had already made room." },
    { slug: "i-will-not-let-thee-go", title: "I Will Not Let Thee Go", ref: "Genesis 32:26-28", date: "December 6, 2026", excerpt: "Twenty years of running ended at a river in the dark. Jacob sent everything he owned across the Jabbok, got left alone, and found himself wrestling God until the breaking of the day. He came out limping, holding on, and wearing a new name." },
    { slug: "beauty-for-ashes", title: "Beauty for Ashes", ref: "Isaiah 61:3", date: "December 5, 2026", excerpt: "God doesn't ask you to pretend the fire never happened. He walks into the ashes and makes a trade nobody else would make — beauty for ashes, joy for mourning, praise for heaviness — and then He plants you so deep the next storm can't move you." },
    { slug: "lay-aside-every-weight", title: "Lay Aside Every Weight", ref: "Hebrews 12:1-2", date: "December 4, 2026", excerpt: "You're not slow because you're weak. You're slow because you're carrying what God never packed. Hebrews 12 hands every tired runner the same instruction: drop the weight, deal with the sin, fix your eyes on Jesus — and finish." },
    { slug: "give-me-this-mountain", title: "Give Me This Mountain", ref: "Joshua 14:10-12", date: "December 3, 2026", excerpt: "Forty-five years after God promised him Hebron, an eighty-five-year-old Caleb stepped forward and asked for the hardest hill in the land — the one with the giants that had scared a whole generation. The promise hadn't expired. Neither had he." },
    { slug: "groanings-which-cannot-be-uttered", title: "Groanings Which Cannot Be Uttered", ref: "Romans 8:26-27", date: "December 2, 2026", excerpt: "Some nights you kneel down and nothing comes out — no words, just a sigh. Paul says that isn't failed prayer. The Spirit Himself takes hold of the other end of your burden and prays for you with groanings which cannot be uttered." },
    { slug: "from-this-day-will-i-bless-you", title: "From This Day Will I Bless You", ref: "Haggai 2:18-19", date: "December 1, 2026", excerpt: "They worked harder than ever and kept pouring their wages into a bag with holes. Then they put God's house first again — and before one seed came up, God named the date: from this day will I bless you." },
    { slug: "behold-i-will-do-a-new-thing", title: "Behold, I Will Do a New Thing", ref: "Isaiah 43:18-19", date: "November 30, 2026", excerpt: "Israel sat in exile rehearsing the Red Sea like it was the last good thing God would ever do. Then God told them to stop staring at yesterday — even His own yesterday: Behold, I will do a new thing; now it shall spring forth — a way in the wilderness, and rivers in the desert." },
    { slug: "unless-i-had-believed", title: "Unless I Had Believed", ref: "Psalm 27:13-14", date: "November 29, 2026", excerpt: "His own family had walked away, liars were breathing out cruelty against his name, and David admits he nearly collapsed. One stubborn belief held him up — that he would see the goodness of the LORD in the land of the living — and one command he preached to his own heart: wait, I say, on the LORD." },
    { slug: "when-jesus-saw-their-faith", title: "When Jesus Saw Their Faith", ref: "Mark 2:3-5", date: "November 28, 2026", excerpt: "The house was packed and the door was jammed, so four friends climbed onto the roof, broke it open, and let a paralyzed man down at Jesus' feet. Mark records one line that should change how you pray for the people you love: when Jesus saw their faith." },
    { slug: "thou-shalt-eat-bread-at-my-table", title: "Thou Shalt Eat Bread at My Table", ref: "2 Samuel 9:7-8", date: "November 27, 2026", excerpt: "He was dropped at five, raised in hiding in Lo-debar, and expected the king's knock to be a sword. Instead David said, Fear not — thou shalt eat bread at my table continually. Mephibosheth called himself a dead dog. The king called him to the family table." },
    { slug: "where-are-the-nine", title: "Where Are the Nine?", ref: "Luke 17:15-17", date: "November 26, 2026", excerpt: "Ten lepers cried for mercy, and all ten were cleansed on the road. Only one turned back to fall at Jesus' feet — and Jesus asked a question that still stings: were there not ten cleansed? but where are the nine?" },
    { slug: "but-if-not", title: "But If Not", ref: "Daniel 3:17-18", date: "November 25, 2026", excerpt: "The music played, the whole empire bowed, and three Hebrew men stayed standing. They told the king their God was able to deliver them — then added three words that fireproof a faith: but if not, we will not bow." },
    { slug: "wilt-thou-be-made-whole", title: "Wilt Thou Be Made Whole?", ref: "John 5:6-8", date: "November 24, 2026", excerpt: "Thirty-eight years by the pool, and somebody always reached the water first. Jesus stood over his mat and asked a question that sounds almost rude — wilt thou be made whole? — then bypassed the water entirely: Rise, take up thy bed, and walk." },
    { slug: "master-carest-thou-not", title: "Master, Carest Thou Not?", ref: "Mark 4:38-40", date: "November 23, 2026", excerpt: "The storm was filling the boat and Jesus was asleep on a pillow. The disciples woke Him with the question every frightened heart has asked — Master, carest thou not that we perish? He answered the sea with three words: Peace, be still." },
    { slug: "he-shall-doubtless-come-again", title: "He Shall Doubtless Come Again", ref: "Psalm 126:5-6", date: "November 22, 2026", excerpt: "In a lean year the seed in the farmer's hand was his children's supper, so he walked into the field crying — and planted it anyway. Heaven wrote one word over his harvest that no drought can cancel: doubtless." },
    { slug: "they-that-be-with-us-are-more", title: "They That Be With Us Are More", ref: "2 Kings 6:15-17", date: "November 21, 2026", excerpt: "The servant opened the door at dawn and saw an army around the city. Elisha saw the same army and never flinched — because he saw something else too. One short prayer, LORD, open his eyes, and the mountain was full of horses and chariots of fire." },
    { slug: "i-cannot-come-down", title: "I Cannot Come Down", ref: "Nehemiah 6:2-4", date: "November 20, 2026", excerpt: "The wall was half built when the invitations started — a friendly meeting in the plain of Ono, four times, same offer. Nehemiah saw the trap behind the courtesy and gave the same answer every time: I am doing a great work, so that I cannot come down." },
    { slug: "when-i-fall-i-shall-arise", title: "When I Fall, I Shall Arise", ref: "Micah 7:8-9", date: "November 19, 2026", excerpt: "The enemy laughed when you went down, and some of the fall was your own fault. Micah doesn't deny either one — he just refuses to stay on the floor: when I fall, I shall arise; when I sit in darkness, the LORD shall be a light unto me." },
    { slug: "nevertheless-at-thy-word", title: "Nevertheless at Thy Word", ref: "Luke 5:4-6", date: "November 18, 2026", excerpt: "Peter fished all night with every skill he had and came home with empty nets. Then a Carpenter told the fisherman where to throw — and one word of obedience, nevertheless at thy word, filled two boats until they began to sink." },
    { slug: "but-god-meant-it-unto-good", title: "But God Meant It Unto Good", ref: "Genesis 50:19-21", date: "November 17, 2026", excerpt: "His brothers sold him, a liar framed him, and a prison forgot him. Years later Joseph looked at the very people who did it and spoke the sentence that heals families: ye thought evil against me; but God meant it unto good." },
    { slug: "when-the-thorn-stays", title: "When the Thorn Stays", ref: "2 Corinthians 12:8-10", date: "November 16, 2026", excerpt: "Paul prayed three times for the thorn to leave, and it stayed. But heaven's answer wasn't silence — it was grace enough to carry it, and the power of Christ resting on the very place he felt weakest." },
    { slug: "can-these-bones-live", title: "Can These Bones Live?", ref: "Ezekiel 37:3-5", date: "November 15, 2026", excerpt: "The valley was full, the bones were very dry, and nobody was praying about it anymore. God asked the prophet one question — can these bones live? — then told him to preach to what was dead until breath came back into it." },
    { slug: "what-is-that-in-thine-hand", title: "What Is That in Thine Hand?", ref: "Exodus 4:2-4", date: "November 14, 2026", excerpt: "Moses had a list of reasons he couldn't go. God didn't argue with one of them. He asked a question — what is that in thine hand? — and turned an old shepherd's stick into the rod of God." },
    { slug: "trade-your-yoke", title: "Trade Your Yoke", ref: "Matthew 11:28-30", date: "November 13, 2026", excerpt: "Jesus never told the weary to stop carrying everything. He told them to come and trade — your yoke for His, your heavy for His light — and find a rest that reaches all the way down to the soul." },
    { slug: "go-again-seven-times", title: "Go Again Seven Times", ref: "1 Kings 18:43-44", date: "November 12, 2026", excerpt: "Six times the servant looked toward the sea and came back with the same report: there is nothing. Elijah never argued with the report — he just said, go again. The seventh time, a cloud like a man's hand, and the prophet told the king to get his chariot ready." },
    { slug: "pursue-overtake-recover-all", title: "Pursue, Overtake, Recover All", ref: "1 Samuel 30:6, 8", date: "November 11, 2026", excerpt: "Ziklag was ashes, the families were gone, and his own men picked up stones. David didn't start with a counterattack — he encouraged himself in the LORD, asked first, and heard heaven say: pursue, and without fail recover all." },
    { slug: "fear-not", title: "Fear Not: Why Heaven Keeps Saying It", ref: "Genesis 3:10; Matthew 28:5-6", date: "November 11, 2026", excerpt: "Every time heaven shows up in Scripture, it opens with the same two words. Here's why, where fear first crept in, why David said “I will not be afraid,” and how an empty tomb ended the hiding." },
    { slug: "if-i-may-but-touch", title: "If I May But Touch", ref: "Mark 5:27-29", date: "November 10, 2026", excerpt: "Twelve years of doctors, twelve years of shame, and a whole crowd between her and Jesus. She didn't wait for the crowd to clear — she pressed in, reached for the hem, and straightway the fountain dried up." },
    { slug: "the-lawful-captive-shall-go-free", title: "The Lawful Captive Shall Go Free", ref: "Isaiah 49:24-25", date: "November 9, 2026", excerpt: "Some captivity looks legal — you signed for it, you walked into it, the enemy has the paperwork. Heaven's answer is still the same: I will contend with him that contendeth with thee, and I will save thy children." },
    { slug: "possess-your-possessions", title: "Possess Your Possessions", ref: "Obadiah 1:17-18", date: "November 8, 2026", excerpt: "Deliverance gets you out. Holiness keeps you out. But possession is where you finally walk into what God already gave you on paper — and the fire that burns Esau's stubble is the same fire He has put in you." },
    { slug: "the-supremacy-of-christ", title: "The Supremacy of Christ", ref: "Colossians 1:15-17", date: "November 7, 2026", excerpt: "Before there was a throne, a power, or a problem, there was Christ. Everything you're afraid of was created by Him, answers to Him, and is held together by Him — which means nothing in your life outranks the One you pray to." },
    { slug: "think-on-these-things", title: "Think On These Things", ref: "Philippians 4:8", date: "November 6, 2026", excerpt: "Peace doesn't arrive because the anxious thought finally leaves on its own. It arrives because you evict it — and hand the empty room to something true, lovely, and worth rehearsing instead." },
    { slug: "approved-not-ashamed", title: "Approved, Not Ashamed", ref: "2 Timothy 2:15", date: "November 5, 2026", excerpt: "Paul doesn't tell Timothy to perform for a room — he tells him to study for an audience of One. The approval that frees you from shame was never coming from the crowd." },
    { slug: "planted-by-the-rivers", title: "Planted by the Rivers", ref: "Psalm 1:1-3", date: "November 4, 2026", excerpt: "Blessing in Psalm 1 was never a feeling the wind blew in. It's a posture — what you refuse to walk in, stand in, and sit in, long before it's ever about what you're planted beside." },
    { slug: "little-by-little-not-all-at-once", title: "Little by Little, Not All at Once", ref: "Deuteronomy 7:19, 21-23", date: "November 3, 2026", excerpt: "God never promised Israel an instant Canaan — He promised a mighty hand, a God among them, and a deliverance that would come by little and little." },
    { slug: "in-the-beginning-was-the-word", title: "In the Beginning Was the Word", ref: "John 1:1-3, 5", date: "November 2, 2026", excerpt: "Before anything was made, the Word already was — with God, and was God. Everything that exists came through Him, and no darkness that has ever risen has been able to put His light out." },
    { slug: "patient-in-spirit-not-proud", title: "Patient in Spirit, Not Proud in Spirit", ref: "Ecclesiastes 7:7-9", date: "October 31, 2026", excerpt: "Oppression can make a wise man act like a fool, and a bribe can quietly undo a good heart. Ecclesiastes names a steadier way to stand — patient in spirit, slow to anger, and willing to wait for the end before judging the beginning." },
    { slug: "thoughts-of-peace-not-evil", title: "Thoughts of Peace, Not Evil", ref: "Jeremiah 29:11", date: "October 30, 2026", excerpt: "Judah heard seventy years before they heard home — and God still called the plan peace. If He can call that peace, He can call whatever you're walking through right now by its true name too." },
    { slug: "nobody-lives-to-himself", title: "Nobody Lives to Himself", ref: "Romans 14:7-9", date: "October 30, 2026", excerpt: "You didn't just get saved from something. You got bought by Someone. Your life, your death, your Monday morning — none of it is yours to run anymore." },
    { slug: "not-that-kind-of-fire", title: "Not That Kind of Fire", ref: "Luke 9:51-55", date: "October 29, 2026", excerpt: "James and John wanted lightning for a village that said no. Jesus wanted mercy. What you ask God to burn down says more about your spirit than theirs." },
    { slug: "potential-in-the-holy-ghost", title: "Potential in the Holy Ghost", ref: "Acts 1:8", date: "October 28, 2026", excerpt: "You are not waiting on power. Power moved in the day you got saved and has been waiting on you to act like it." },
    { slug: "the-crown-on-the-other-side", title: "The Crown on the Other Side", ref: "James 1:12", date: "October 28, 2026", excerpt: "Endurance isn't what you survive before the blessing — it's what qualifies you for it. The crown of life was never promised to the untested." },
    { slug: "grace-gets-the-last-word", title: "Grace Gets the Last Word", ref: "Romans 5:19-21", date: "October 27, 2026", excerpt: "One man's fall wrote sin into the human story in permanent ink. One Man's obedience picked up the same pen — and wrote something stronger over it." },
    { slug: "wise-as-serpents-harmless-as-doves", title: "Wise as Serpents, Harmless as Doves", ref: "Matthew 10:16", date: "October 26, 2026", excerpt: "Jesus never promised you a safe world. He promised you a sharp mind, a soft heart, and a Sender who goes into the room first." },
    { slug: "consider-the-work-of-god", title: "Consider the Work of God", ref: "Ecclesiastes 7:11-14", date: "October 25, 2026", excerpt: "Wisdom is a defence on a good day. But what do you do on a crooked one? Solomon's answer isn't to fix it — it's to consider it." },
    { slug: "trust-in-the-lord-with-all-thine-heart", title: "Trust in the Lord With All Thine Heart", ref: "Proverbs 3:5-6", date: "October 24, 2026", excerpt: "Why surrendering your own understanding isn't a leap in the dark — it's the one condition guaranteed to make your path straight." },
    { slug: "his-mercies-are-new-every-morning", title: "His Mercies Are New Every Morning", ref: "Lamentations 2 & 3", date: "October 23, 2026", excerpt: "The same prophet who wept over the ruins of Zion also wrote, \"Great is thy faithfulness\" — a study on how hope survives the worst chapter." },
    { slug: "when-you-pray-why-worry", title: "When You Pray, Why Do You Still Worry?", ref: "Philippians 4", date: "October 22, 2026", excerpt: "Prayer and anxiety can't occupy the same heart for long — one of them has to go." },
    { slug: "show-up-for-your-people", title: "Show Up for Your People", ref: "Ruth 1", date: "October 22, 2026", excerpt: "Ruth didn't just say the words. She stayed — a study on what it means to actually show up." },
    { slug: "ye-ask-amiss", title: "Ye Ask, and Receive Not", ref: "James 4", date: "October 21, 2026", excerpt: "Not every unanswered prayer is a closed door. Some are a mirror — a study on asking amiss." },
    { slug: "the-word-is-living-and-powerful", title: "The Word Is Living and Powerful", ref: "Hebrews 4", date: "October 20, 2026", excerpt: "Sharper than any two-edged sword — it does not just inform you. It divides, exposes, and discerns." },
    { slug: "come-boldly-to-the-throne-of-grace", title: "Come Boldly to the Throne of Grace", ref: "Hebrews 4", date: "October 19, 2026", excerpt: "You were never meant to approach God with fear. A study on mercy, grace, and the boldness we have in Christ." },
    { slug: "remember-the-sabbath", title: "Remember the Sabbath Day, to Keep It Holy", ref: "Exodus 20", date: "October 18, 2026", excerpt: "Six days you labor and do all your work, but the seventh belongs to the Lord." },
    { slug: "what-shall-we-say-then", title: "What Shall We Say Then?", ref: "Romans 6", date: "October 17, 2026", excerpt: "Shall we continue in sin, that grace may abound? God forbid." },
    { slug: "the-word-faith-and-prayer", title: "The Word, Faith, and Prayer", ref: "Foundational", date: "October 16, 2026", excerpt: "Our founding teaching — why Word and Faith Network exists." }
  ];

  // BIBLE_STUDY[0] is always TODAY's study, newest-first — kept current the
  // same way as SERMONS[0]. Written daily (by 7am) in a deliberately
  // distinct voice from the sermon/prayer content: an apostolic teacher who
  // preaches like an orator, lands a point like a great public speaker,
  // isn't afraid to be funny and conversational, and brings real
  // theological sharpness — not a Sunday-school summary. Spontaneous
  // topics: parables, a single verse unpacked, a character study, a
  // doctrine, whatever is alive that day. Every study must use 2-3 related
  // Bible passages (verses[]) that actually build the teaching, not one
  // isolated verse — this is what makes it a *study*, not a quote card.
  // body[] is an array of full paragraphs rendered as-is (no markdown) in
  // the in-app reader. Optional poster/posterAlt: a 4:5 stop-to-scroll poster
  // (assets/posters/study/<slug>.jpg, source in social/posters/) shown right
  // under the title in viewStudyDetail; the daily task makes one each day.
  const BIBLE_STUDY = [
    {
      slug: "he-called-it-a-piece-of-brass",
      poster: "/assets/posters/study/he-called-it-a-piece-of-brass.jpg",
      posterAlt: "Bible study poster: a weathered wooden pole rises from a darkened desert camp, a coiled brass serpent glowing amber near its top against a deep indigo night sky strewn with stars, faint serpent shapes in the sand below and a scatter of dying campfires in the distance. He Called It a Piece of Brass, Numbers 21:4-9.",
      title: "He Called It a Piece of Brass",
      verses: [
        { ref: "Numbers 21:5-9", text: "And the people spake against God, and against Moses, Wherefore have ye brought us up out of Egypt to die in the wilderness? for there is no bread, neither is there any water; and our soul loatheth this light bread. And the LORD sent fiery serpents among the people, and they bit the people; and much people of Israel died. Therefore the people came to Moses, and said, We have sinned, for we have spoken against the LORD, and against thee; pray unto the LORD, that he take away the serpents from us. And Moses prayed for the people. And the LORD said unto Moses, Make thee a fiery serpent, and set it upon a pole: and it shall come to pass, that every one that is bitten, when he looketh upon it, shall live. And Moses made a serpent of brass, and put it upon a pole, and it came to pass, that if a serpent had bitten any man, when he beheld the serpent of brass, he lived." },
        { ref: "John 3:14-15", text: "And as Moses lifted up the serpent in the wilderness, even so must the Son of man be lifted up: That whosoever believeth in him should not perish, but have eternal life." },
        { ref: "2 Kings 18:4", text: "He removed the high places, and brake the images, and cut down the groves, and brake in pieces the brasen serpent that Moses had made: for unto those days the children of Israel did burn incense to it: and he called it Nehushtan." }
      ],
      date: "January 2, 2027",
      excerpt: "God once told a dying nation to look at a bronze image of the very thing killing them and live — and seven hundred years later, His own king had to smash that same object to pieces, because somewhere along the way, Israel started praying to the cure instead of the Healer.",
      body: [
        "Let's be honest about Israel for a second, because I think we sanitize this nation in our heads until they sound like a Sunday school filmstrip, and they were nothing like that. They have seen the Red Sea split like a curtain. They have eaten bread that fell out of the sky every single morning for months. They have drunk water out of a literal rock. And in Numbers chapter twenty-one, walking the long way around Edom because Edom wouldn't let them through the short way, they do what this particular generation does best: they complain. Not about starvation — they have manna falling outside their tents on schedule. They complain about the menu. \"Our soul loatheth this light bread.\" Read that in your head the way it actually sounds, which is a crowd of people fed by a miracle every morning of their lives, griping that the miracle is getting boring. I want you to sit with how familiar that is before you judge them too hard, because most of us have done the exact same thing with blessings we stopped noticing were blessings at all.",
        "And watch how fast heaven answers that particular complaint, because this is not a gentle correction. \"The LORD sent fiery serpents among the people, and they bit the people; and much people of Israel died.\" No lecture first. No three warnings. The same God who had been feeding them bread from heaven every morning now sends something that burns like fire moving low along the ground, and Scripture doesn't soften the body count — much people of Israel died. Here's what I need you to notice before we go one verse further, because it's the whole engine of this story: the judgment wasn't some foreign plague dropped on them out of nowhere. It was a picture of exactly what their own mouths had been doing the entire journey — striking low, leaving a wound that poisons from the inside, working quietly toward death while the victim keeps walking and talking like everything's fine. Venom and complaint are honestly the same substance. One just takes longer to kill you.",
        "So they run to Moses — not to God directly yet, notice that, they still need a mediator even in their confession — and they actually name it correctly for once: \"We have sinned, for we have spoken against the LORD, and against thee.\" No excuse about the food, no blaming the wilderness, no blaming Edom for blocking the easy road. Just: we sinned, we spoke against God. That is the fastest, cleanest confession in the whole book of Numbers, and it's worth noticing that it only arrived once the poison was already in their bloodstream. Some of us only get honest with God at the exact moment the bite starts to burn. I'm not going to pretend that's the ideal way to repent. I am going to tell you it still works.",
        "Now here comes the part of this story that should stop you cold if you've ever actually pictured it instead of just reading past it, because God's remedy is genuinely strange. He doesn't say, build an altar and sacrifice something, which is the normal grammar of this whole book. He says, \"Make thee a fiery serpent, and set it upon a pole: and it shall come to pass, that every one that is bitten, when he looketh upon it, shall live.\" Moses makes it out of brass, lifts it on a pole above the camp, and the instruction to a dying nation is: look at the shape of the very thing that is killing you, hanging in plain sight, and you will live. Not run from the image. Not avert your eyes from it in horror. Look straight at it. If you were designing a religion from scratch, you would never write that scene, because it sounds backwards on purpose — the cure looks exactly like the disease.",
        "And notice precisely what God did not ask for. He didn't ask them to suck the venom out themselves. He didn't ask for a payment, a pilgrimage, a vow, a sacrifice of bulls and goats, a seven-day ritual administered by a priest with his hands in the blood. One instruction, the easiest physical act a dying man can still perform: look. A person bitten by a fiery serpent in that camp, already losing strength, already half-blind with fever, could still turn his head. That's the only qualification this cure had. Here's my real question for you today: how much of your own faith right now is quietly built on the assumption that you have to do something impressively hard to earn your healing, when the text in front of us says the dying only had to turn their head? Some of you have spent years trying to out-work a wound that was only ever asking you to look up.",
        "Now fast-forward roughly fourteen hundred years, to a nighttime conversation between Jesus and a Pharisee named Nicodemus, a man who came in the dark because he wasn't ready to be seen asking his questions in daylight. And Jesus, teaching a man who knew his Torah cold, reaches back for exactly this scene: \"And as Moses lifted up the serpent in the wilderness, even so must the Son of man be lifted up: that whosoever believeth in him should not perish, but have eternal life.\" Sit with the audacity of that comparison for a second, because Jesus does not compare Himself to the lamb here, which would have been the safe, expected, comfortable image for a Messiah to borrow. He compares Himself to the serpent on the pole — the bronze likeness of the very curse that was killing the camp. Paul will later write it even more bluntly: \"He hath made him to be sin for us, who knew no sin.\" On that cross, Jesus was not merely dying near our sin. He was hanging there in the shape of it, lifted up in full public view as the exact image of the curse, so that anyone dying of that same poison could look straight at Him and live. The pole in the wilderness was never really about a snake. It was a fourteen-hundred-year-old rehearsal for Calvary.",
        "And the instruction never changed. Whosoever believeth — not whosoever performs, not whosoever climbs the pole, not whosoever manufactures enough tears to prove their sincerity — whosoever believeth in Him should not perish, but have eternal life. Look and live was never retired as a doctrine; it just got a cross where the pole used to stand. Here's my real question for you a second time today, because I think it deserves asking twice: if a dying Israelite only had to turn his head to live, what exactly do you think you're still trying to earn?",
        "But I can't leave you there, because this story isn't finished, and the ending is the part most of us were never taught in Sunday school. Turn the page nearly seven hundred years forward to a king named Hezekiah, doing the hard, unglamorous work of tearing down everything in Judah that had quietly become an idol. \"He removed the high places, and brake the images, and cut down the groves, and brake in pieces the brasen serpent that Moses had made: for unto those days the children of Israel did burn incense to it: and he called it Nehushtan.\" Read that slowly, because it is one of the strangest sentences in the entire Old Testament. The exact object God Himself commanded Moses to build, the very instrument through which a plague of fiery serpents was turned back and a whole camp of dying people was healed — that object survived in Israel for seven centuries, got a shrine, got its own incense, got people bowing down and burning offerings to a piece of bronze their ancestors had once simply looked at. And Hezekiah, to his eternal credit, doesn't preserve it as a historic relic or a museum piece of national heritage. He smashes it, and then he strips it of even its dignity in the retelling — he calls it Nehushtan, which is a Hebrew pun that basically means, with no ceremony whatsoever, \"a mere piece of brass.\"",
        "Here is the doctrine hiding inside that demolition, and it is one of the sharpest warnings in all of Scripture for people exactly like us: the very method God uses to save you can become the thing that finally damns you, the moment you start worshipping the method instead of the One who commanded it. The bronze snake did not stop being a legitimate miracle. It became an idol the day Israel stopped looking through it to God and started looking at it instead. So here's my real question for you a third and final time, and I want you to actually let it land instead of skimming past it toward the amen: what is your Nehushtan? Maybe it's a denomination's glory days forty years back that you've turned into a shrine instead of a memory. Maybe it's the exact altar call, the exact worship set, the exact prayer language of your one great spiritual high, and you've quietly decided God only shows up in that specific format now. Maybe it's your own testimony, polished and retold so many times it has started to compete with the Savior it was supposed to point toward. God is not opposed to the method. He invented the method. He is opposed to anyone burning incense to brass when the living God who commanded the brass to be made is standing right there, still waiting to be looked at directly.",
        "So here is the whole sermon in one motion: whatever bronze serpent is currently hanging in the center of your faith, whatever past deliverance you have quietly started worshipping instead of remembering, let Hezekiah's hammer fall on it today, not because the miracle wasn't real, but because the miracle was never the Messiah. Turn your head past the method, past the memory, past the relic, and look straight at Him — lifted up, made to be sin who knew no sin, exactly the way that serpent was lifted up over a dying camp fourteen hundred years before the cross had a name. You do not have to climb anything. You do not have to earn anything. The venom is already in you and you already know it. Look and live. In Jesus' name, amen."
      ]
    },
    {
      slug: "where-is-the-lord-god-of-elijah",
      poster: "/assets/posters/study/where-is-the-lord-god-of-elijah.jpg",
      posterAlt: "Bible study poster: Elisha stands alone at dusk on the bank of the Jordan, Elijah's folded mantle raised in one hand as he strikes the glowing teal water, while far above him a fiery chariot and horses of flame dissolve upward into swirling storm clouds. Where Is the LORD God of Elijah?, 2 Kings 2:9-14.",
      title: "Where Is the LORD God of Elijah?",
      verses: [
        { ref: "1 Kings 19:19-21", text: "So he departed thence, and found Elisha the son of Shaphat, who was plowing with twelve yoke of oxen before him, and he with the twelfth: and Elijah passed by him, and cast his mantle upon him. And he left the oxen, and ran after Elijah, and said, Let me, I pray thee, kiss my father and my mother, and then I will follow thee. And he said unto him, Go back again: for what have I done to thee? And he returned back from him, and took a yoke of oxen, and slew them, and boiled their flesh with the instruments of the oxen, and gave unto the people, and they did eat. Then he arose, and went after Elijah, and ministered unto him." },
        { ref: "2 Kings 2:9-12", text: "And it came to pass, when they were gone over, that Elijah said unto Elisha, Ask what I shall do for thee, before I be taken away from thee. And Elisha said, I pray thee, let a double portion of thy spirit be upon me. And he said, Thou hast asked a hard thing: nevertheless, if thou see me when I am taken from thee, it shall be so unto thee; but if not, it shall not be so. And it came to pass, as they still went on, and talked, that, behold, there appeared a chariot of fire, and horses of fire, and parted them both asunder; and Elijah went up by a whirlwind into heaven. And Elisha saw it, and he cried, My father, my father, the chariot of Israel, and the horsemen thereof. And he saw him no more: and he took hold of his own clothes, and rent them in two pieces." },
        { ref: "2 Kings 2:13-15", text: "He took up also the mantle of Elijah that fell from him, and went back, and stood by the bank of Jordan; And he took the mantle of Elijah that fell from him, and smote the waters, and said, Where is the LORD God of Elijah? and when he also had smitten the waters, they parted hither and thither: and Elisha went over. And when the sons of the prophets which were to view at Jericho saw him, they said, The spirit of Elijah doth rest on Elisha. And they came to meet him, and bowed themselves to the ground before him." }
      ],
      date: "January 1, 2027",
      excerpt: "On the day after the mentor is gone, Elisha stands alone at the same river with nothing but a borrowed coat in his hand and asks the one question every new year quietly demands of all of us: is the God who did it then still doing it now?",
      body: [
        "Happy New Year. By the time the sun goes down today, a respectable number of the resolutions made at midnight will already be limping, and I say that with love, because I have buried a few of my own by January 3rd. But I want to hand you a story out of 2 Kings instead of a list, because it has nothing to do with willpower and everything to do with what actually happens the day after the person who carried you is gone and you are the one left standing at the river by yourself. It starts years earlier, in the middle of a field, with a man who never asked to be a prophet.",
        "Elisha was plowing. Not praying in a cave, not fasting on a mountain — plowing, with twelve yoke of oxen strung out in front of him, dirt under his nails, doing the most ordinary Tuesday of his life. And Elijah walks by and, without a sermon, without an altar call, without so much as clearing his throat, throws his own coat over the man's shoulders and keeps walking. That is the shortest job interview in the entire Bible, and Elisha did not even get a job description before he accepted it. But watch what he does next, because this is the part we skip past. He asks to go kiss his parents goodbye, gets permission, and then — instead of just walking off — he takes a yoke of oxen, kills them, burns the plowing equipment for the fire, and cooks the town a farewell dinner. He did not simply leave the field. He made sure there was no field left to come back to. That is what it actually looks like to put your hand to the plow and not look back: not a feeling, a fire.",
        "Fast forward years. Elijah knows this is his last day on earth, though he never says so out loud, and instead he runs Elisha through a quiet, repeated test. At Gilgal he says, 'tarry here, I pray thee.' Elisha answers, 'As the LORD liveth, and as thy soul liveth, I will not leave thee.' They walk to Bethel. Same line, same answer. They walk to Jericho. Same line, same answer. Three times Elijah opens a door marked you could stop here and nobody would blame you, and three times Elisha closes it behind him. Here is my real question for you on the first morning of this year: most of us do not lose our inheritance at one dramatic crisis. We lose it at the three quiet exits offered beforehand, the ones we talk ourselves into taking because staying costs more than we planned on paying.",
        "Then they cross the Jordan together, and Elijah finally asks him outright: 'Ask what I shall do for thee, before I be taken away from thee.' And Elisha says the line people love to misquote as some kind of spiritual power-up, as if he asked for 'double the anointing' the way you'd ask for extra cheese. That is not what he asked for. 'A double portion' is inheritance law, straight out of Deuteronomy — the legal share reserved for the firstborn son, the one who carries the family name forward. Elisha was not asking to out-perform his mentor. He was asking, in front of fifty watching sons of the prophets, to be named the legitimate heir of this entire prophetic household. That is a costly, public, nameable claim with his whole reputation attached to it. No wonder Elijah's first word back is 'thou hast asked a hard thing.'",
        "And notice the condition Elijah attaches to it: 'if thou see me when I am taken from thee, it shall be so unto thee; but if not, it shall not be so.' The inheritance is tied to witness, not to wanting. Not to how badly Elisha wished for it, not to how long he'd followed, not to sentiment. He had to be present, watching, awake, when the moment actually came. There is a sober word in that for anyone hoping a blessing will simply find them while they are distracted somewhere else. Some portions are only released to people who stayed close enough, long enough, to actually see the thing happen.",
        "And then it happens: a chariot of fire, horses of fire, a whirlwind, and Elijah is gone. Elisha's response is the most human verse in the whole account — he cries out 'my father, my father, the chariot of Israel, and the horsemen thereof,' and tears his own clothes in grief, the way any son tears his clothes over a father's grave. And then, in the very same breath, in the very same verse, Scripture says he 'took up also the mantle of Elijah that fell from him.' Read that twice. He is still mid-mourning, his robe is still torn, his eyes are presumably still wet, and he bends down and picks the coat up off the ground. Grief did not excuse him from the inheritance. Nobody else was going to lift that mantle for him. Sometimes you will have to pick up what God dropped in your path on the very same day you are burying what you lost to get it.",
        "So he walks back to the Jordan — alone now, for the first time in this whole story, no Elijah walking ahead of him to test whether he'd leave — and he takes the very mantle that fell, strikes the water with it, and says the sentence that makes this whole passage worth preaching on New Year's Day: 'Where is the LORD God of Elijah?' Read the grammar carefully. That is a question, not a boast. He does not know yet whether it will work. He has never done this before in his life. That is what real faith actually looks like the first time you try it — not certainty performed for an audience, but obedience risked out loud at a river that has not yet decided to move for you. And when the water parts exactly the way it did the day Elijah struck it, heaven settles an old argument without saying another word: it was never Elijah's personality, Elijah's beard, Elijah's forty years of reputation. It was always the God of Elijah. The name does not transfer from one man to the next. The address does.",
        "Here is my real question for you this morning, and I want you to actually sit with it instead of skimming past it on your way to brunch: what mantle fell near you that you have kept folded in a drawer as a keepsake instead of carrying down to your own river? Maybe it is a mother's prayer life, a pastor who discipled you and has since moved on, or gone home to glory, or the faith of a church whose founding generation is quietly aging out while you watch from the back row. A mantle you only display has never been tested. A mantle you only grieve has never been used. The year does not need you to frame it. It needs you to swing it.",
        "And watch how the recognition comes at the very end, because it tells you everything about how inheritance actually gets confirmed. The sons of the prophets did not vote Elisha in beforehand, and they did not take his word for it. They said, 'the spirit of Elijah doth rest on Elisha,' only after they saw the water part — evidence first, recognition after. Nobody ratifies what God has given you by taking a survey. They recognize it by what it does when you actually use it. So here is what I am asking you to do before this first day of the year is over: name whatever double portion is legitimately yours to inherit, pick up whatever has fallen near you that you have been stepping around, walk down to your own Jordan, and ask the question out loud even if your voice shakes on the way out — Where is the LORD God of Elijah? He has not moved an inch. Strike the water. In Jesus' name, amen."
      ]
    },
    {
      slug: "the-old-is-better",
      poster: "/assets/posters/study/the-old-is-better.jpg",
      posterAlt: "Bible study poster: in a warm, firelit stone wine cellar at midnight, an old cracked wineskin lies split open with dark wine pooling across the floor beside a full, taut new wineskin standing upright and glowing with golden light. The Old Is Better, Luke 5:36-39.",
      title: "The Old Is Better",
      verses: [
        { ref: "Luke 5:36-39", text: "And he spake also a parable unto them; No man putteth a piece of a new garment upon an old; if otherwise, then both the new maketh a rent, and the piece that was taken out of the new agreeth not with the old. And no man putteth new wine into old bottles; else the new wine will burst the bottles, and be spilled, and the bottles shall perish. But new wine must be put into new bottles; and both are preserved. No man also having drunk old wine straightway desireth new: for he saith, The old is better." },
        { ref: "2 Corinthians 5:17", text: "Therefore if any man be in Christ, he is a new creature: old things are passed away; behold, all things are become new." },
        { ref: "Ephesians 4:22-24", text: "That ye put off concerning the former conversation the old man, which is corrupt according to the deceitful lusts; And be renewed in the spirit of your mind; And that ye put on the new man, which after God is created in righteousness and true holiness." }
      ],
      date: "December 31, 2026",
      excerpt: "On the last night of the year, Jesus' hardest word on resolutions isn't about willpower at all — it's a parable about a torn garment and a burst wineskin, ending on a punchline that names exactly why so many of us never actually change: we have already quietly decided the old is better.",
      body: [
        "Somewhere tonight, in roughly four hours, a few hundred million people are going to make the same promise at almost the same moment: this is the year it's different. New gym membership. New budget spreadsheet. New verse-a-day app downloaded and never opened past January 9th. I want to tell you something before you write your own list, because Jesus already addressed New Year's resolutions two thousand years before anybody invented them, and He didn't do it with a pep talk. He did it with a parable about a patch of cloth and a bag of goatskin, and if you actually let it land, it will explain more about why you failed last year's list than any productivity book ever could.",
        "Here's how we got here. John's disciples and the Pharisees' disciples were fasting on schedule, doing religion the way religion had always been done, and they come to Jesus with a complaint dressed as a question: why do Your disciples eat and drink, while everybody else's are fasting? They wanted Him to tighten His followers into the old shape, the familiar discipline, the system everyone already recognized as devout. Jesus doesn't argue the merits of fasting. He answers with two pictures and then adds a third line that nobody asked for, and that third line is the one that actually diagnoses the room. \"No man putteth a piece of a new garment upon an old; if otherwise, then both the new maketh a rent, and the piece that was taken out of the new agreeth not with the old.\" Unshrunk cloth sewn onto a worn, already-shrunk garment doesn't sit there politely. The first time it gets wet, the new patch contracts, and because it's stronger and tighter than the tired fabric around it, it doesn't just come loose — it rips clean through, tearing a bigger hole than the one you started with. You didn't save the old coat. You destroyed it faster by dressing it up with something new.",
        "Here's my real question for you tonight, before you write one more resolution on a sticky note: how many Januaries have you spent sewing a brand-new patch onto a coat you had no intention of actually replacing? A new prayer habit stitched onto an unchanged schedule. A new diet patched onto an unexamined relationship with comfort. A new budget pinned onto the same old fear about money that's been running the show the whole time. Jesus isn't warning you that change is hard. He's warning you that a small, cosmetic change bolted onto an unchanged structure doesn't produce improvement — it produces a bigger tear, in a more frustrating spot, usually right around February.",
        "Then He moves to the picture everyone actually remembers, and it's not really about beverages. \"And no man putteth new wine into old bottles; else the new wine will burst the bottles, and be spilled, and the bottles shall perish. But new wine must be put into new bottles; and both are preserved.\" First-century wine bottles were skins, not glass — a whole goat, tanned and sewn shut, flexible when new, because new wine was still fermenting, still producing gas, still expanding as it worked. A new skin could stretch with it. An old skin had already stretched once, dried out, gone brittle and rigid in its final shape, with no give left in it anywhere. Pour new, still-fermenting wine into that old skin, and the gas has nowhere to go. It doesn't ease out. It blows the container apart — and here's the detail Jesus wants you to sit with — you lose both things at once. Not just a ruined coat this time. A burst bottle and spilled wine, total loss on both sides, because the container could not hold what the contents demanded of it.",
        "That is not a lesson about wine. That is a lesson about you. New grace, new fire, new conviction, real repentance that actually expands and presses outward the way the Holy Ghost always does in a surrendered life — none of that is engineered to sit quietly inside an unchanged heart. If you try to keep the same old grudges, the same old appetites, the same old operating assumptions about who you are and what you're entitled to, and just pour a fresh encounter with God on top of all of it like syrup over a stale pancake, don't be shocked when the whole thing blows apart by March. The gas was never the problem. The skin was always too old to hold it.",
        "And then Jesus adds the line that turns this from a parable into an interrogation, and it's the funniest, most quietly devastating sentence in the whole passage, because He's basically reading the room's mind out loud: \"No man also having drunk old wine straightway desireth new: for he saith, The old is better.\" Think about what He just did. He told two pictures about containers that physically cannot survive without changing, and then He named the actual reason most people never let them change: it isn't that the new wine tastes bad. It's that the old wine tastes familiar, and familiar, to a tired palate, gets mistaken for better every single time. Nobody at that table was arguing on the merits. They were defending the old wine because it was theirs, because they knew exactly what to expect from it, because new wine asks something of you that old wine never will — it asks you to actually be a new skin, not just a patched-up old one wearing a fresh label.",
        "Here's my real question for you tonight, and I want you to actually answer it instead of nodding past it the way you nodded past the fig tree last week and the dove the week before: what old wine have you quietly decided is better, simply because you've had more practice drinking it? The grudge that's been aged so long it almost feels like loyalty now. The cynicism you call realism. The relationship you keep choosing out of habit over the healthier one God's been dangling in front of you for two years. Comfortable sin ages exactly like comfortable wine — the first few sips were bitter, and five years in, your mouth has forgotten what sober tasted like. \"The old is better\" is not a theological argument. It's an addiction talking in a very calm voice.",
        "This is exactly why Paul never tells the Corinthian church to patch their behavior. He goes straight for the container: \"Therefore if any man be in Christ, he is a new creature: old things are passed away; behold, all things are become new.\" New creature there is the Greek kaine ktisis — new creation, the same phrase the Septuagint uses for the original act of God speaking a universe into being out of nothing. Paul is not telling you to tidy up the old man. He's telling you God has already built an entirely new wineskin, from scratch, the moment you got into Christ, one that was engineered from the beginning to hold exactly the kind of expanding, fermenting, Spirit-filled life Jesus was describing in that parable. And look at the word sitting right in the middle of the verse, doing all the heavy lifting: behold. Not eventually. Not once you've earned it. Behold — as if Paul is grabbing you by the collar and pointing at something already finished, right now, that you keep walking past because the old wine is still open on the counter.",
        "So Paul doesn't leave it there as a status update. He hands you the actual instructions for living like the new skin you already are: \"That ye put off concerning the former conversation the old man, which is corrupt according to the deceitful lusts; And be renewed in the spirit of your mind; And that ye put on the new man, which after God is created in righteousness and true holiness.\" Put off. Be renewed. Put on. Notice he's using the exact image Jesus used with the garment — not a patch sewn onto the old coat, but the old coat removed entirely and a new one put on in its place. And notice the word corrupt isn't modifying your actions, it's modifying the man — the whole structure, the whole container, gone rotten according to deceitful lusts that lied to you the same way \"the old is better\" lies to a tired palate. This was never going to be solved with a resolution patched onto an unrenewed mind. It required a genuinely new man, created, Paul says, in true holiness — true, as opposed to the performed, cosmetic, New-Year's-Eve kind that lasts exactly as long as the motivation does.",
        "So here's what I actually want from you in these last hours of this year, and it isn't another list. Don't write one more resolution destined to be a new patch on an old coat. Ask God, honestly, before midnight, to deal with the skin, not just the wine — the actual structure of your heart, your appetites, your long-aged grudges, the comfortable sins you've started calling character. Let Him put off the old man instead of you trying to iron him. Let Him renew the actual spirit of your mind instead of you memorizing a new verse to recite over an unchanged heart. And when the old wine whispers that it's better, because it's familiar, because it's yours, because change is going to cost you something real — remember that Jesus never once argued that old wine tastes worse. He just told you plainly what it does to anyone who refuses to put it down: it keeps you exactly the shape you already are, while something new and alive and expanding waits outside you, looking for a container strong enough to actually hold it. Don't cross into the new year carrying an old skin. Let Him make you new, and let the new wine stretch you as far as it needs to. In Jesus' name, amen."
      ]
    },
    {
      slug: "he-took-him-by-the-throat",
      poster: "/assets/posters/study/he-took-him-by-the-throat.jpg",
      posterAlt: "Bible study poster: a forgiven servant kneels in golden throne-room light with broken chains falling from his wrists, while his own cast shadow on the floor grips an unseen throat in a dark crimson silhouette, a king's torn debt-scroll dissolving into light above him. He Took Him by the Throat, Matthew 18:23-35.",
      title: "He Took Him by the Throat",
      verses: [
        { ref: "Matthew 18:23-27", text: "Therefore is the kingdom of heaven likened unto a certain king, which would take account of his servants. And when he had begun to reckon, one was brought unto him, which owed him ten thousand talents. But forasmuch as he had not to pay, his lord commanded him to be sold, and his wife, and children, and all that he had, and payment to be made. The servant therefore fell down, and worshipped him, saying, Lord, have patience with me, and I will pay thee all. Then the lord of that servant was moved with compassion, and loosed him, and forgave him the debt." },
        { ref: "Matthew 18:28-30", text: "But the same servant went out, and found one of his fellowservants, which owed him an hundred pence: and he laid hands on him, and took him by the throat, saying, Pay me that thou owest. And his fellowservant fell down at his feet, and besought him, saying, Have patience with me, and I will pay thee all. And he would not: but went and cast him into prison, till he should pay the debt." },
        { ref: "Matthew 18:32-35", text: "Then his lord, after that he had called him, said unto him, O thou wicked servant, I forgave thee all that debt, because thou desiredst me: Shouldest not thou also have had compassion on thy fellowservant, even as I had pity on thee? And his lord was wroth, and delivered him to the tormentors, till he should pay all that was due unto him. So likewise shall my heavenly Father do also unto you, if ye from your hearts forgive not every one his brother their trespasses." }
      ],
      date: "December 30, 2026",
      excerpt: "A king forgave a servant a debt he could not have repaid in a hundred lifetimes, and before the ink was even dry the same man had his own debtor by the throat over an amount he could have earned back in a season — if that story makes you uncomfortable, that is exactly why Jesus told it.",
      body: [
        "Right about now, with two days left on the calendar, a lot of people are doing a quiet audit of the year — who still owes them an apology, who never paid them back, who hurt them in March and never even said sorry by December. I want to put a number in front of you before you finish that audit, because Jesus already ran it, and His math is going to embarrass all of ours. Peter walked up to Him with what he thought was a generous offer: Lord, how oft shall my brother sin against me, and I forgive him? till seven times? Peter thought he was being extravagant. Rabbis of the day taught three times and you were done. Peter doubled it, added one for good measure, and waited to be praised. Jesus answered, I say not unto thee, Until seven times: but, Until seventy times seven — and then, before Peter could even do the arithmetic on four hundred and ninety, Jesus told him a story that makes the number itself look small.",
        "Here's my real question for you today, before we get one verse further: are you still keeping a ledger on somebody, counting the offenses, waiting to see if they cross some private limit you set and never told them about? Because Jesus is about to show you a ledger so large it cannot be kept, and a King who tore His copy up anyway.",
        "\"Therefore is the kingdom of heaven likened unto a certain king, which would take account of his servants. And when he had begun to reckon, one was brought unto him, which owed him ten thousand talents.\" I need you to actually sit with that number instead of letting it slide past you the way it slides past most readers. A single talent was roughly twenty years of an ordinary labourer's wages. Ten thousand of them is not a debt — it's a number the ancient world didn't really have a word for, the largest figure Greek math commonly used, attached to the largest unit of money in circulation. Bible scholars have run the math a dozen different ways and they all land in the same place: this man owed more than the entire annual tax revenue of a Roman province. Jesus picked the biggest number His listeners could even picture and then multiplied it by a unit they couldn't picture at all. He is not describing a debt you work your way out of. He is describing a debt that exists purely to prove a point: some holes cannot be dug out of. They can only be forgiven out of.",
        "\"But forasmuch as he had not to pay, his lord commanded him to be sold, and his wife, and children, and all that he had, and payment to be made. The servant therefore fell down, and worshipped him, saying, Lord, have patience with me, and I will pay thee all.\" Watch the comedy hiding inside the tragedy here, because Jesus is funnier than we give Him credit for. The man asks for patience and time, as if a few extra months of overtime could ever dent ten thousand talents. It's the equivalent of someone owing more than a small country's budget and saying, \"just give me till Friday.\" He has no plan. He has no possible plan. He is simply saying words that sound responsible while standing in a hole with no bottom. And watch what the king does with that empty promise — not take him up on it, not set a new payment schedule, not even just reduce the sentence. \"Then the lord of that servant was moved with compassion, and loosed him, and forgave him the debt.\" Forgave. Not postponed. Not restructured. The whole ten thousand talents, gone, on the strength of a promise everyone in the room including the servant knew was fiction. That is not leniency. That is a king choosing to eat a loss the size of a small nation so one man could walk out free.",
        "Now, if the parable ended there, it would already be the best news most of us have ever heard about our own sin — and it is, so don't let the next part steal that from you before it's done its work. But Jesus keeps the camera rolling, and this is where the story turns from comforting to convicting in a single sentence: \"But the same servant went out, and found one of his fellowservants, which owed him an hundred pence: and he laid hands on him, and took him by the throat, saying, Pay me that thou owest.\" A hundred pence was roughly a hundred days' wages — real money, the kind that could genuinely hurt a household budget, but a sum a working man could plausibly pay back within a season if given room to breathe. Here's the detail that should stop you cold: this man had just walked out of the throne room still smelling the king's mercy, and before the sun went down on the very same day, he found somebody who owed him lunch money by comparison and grabbed him by the throat in the street. Not a lawsuit. Not a stern letter. His actual hands, on an actual neck. Jesus doesn't let you read past that detail quietly. He wants you to feel the choke-hold.",
        "\"And his fellowservant fell down at his feet, and besought him, saying, Have patience with me, and I will pay thee all.\" Read that sentence again and notice something: it is word for word, nearly syllable for syllable, the exact plea the forgiven man had used on the king one scene earlier. Jesus is not being lazy with His script. He's holding up a mirror and daring the man — and daring you — not to notice. The very words that moved a king to tears were ignored, cold, by the man they had just rescued. \"And he would not: but went and cast him into prison, till he should pay the debt.\" He had just been forgiven an unpayable fortune and refused to extend patience on a payable debt. That is not two different stories. That is the same sentence, spoken by the same mouth, to two different ears, with two opposite outcomes — and the only variable that changed was which side of the mercy he happened to be standing on.",
        "Word travels fast in a king's household, and \"when his fellowservants saw what was done, they were very sorry, and came and told unto their lord all that was done.\" The king doesn't quietly revise the paperwork. He calls the man back in and says the one sentence that should be tattooed on the inside of every grudge any of us are nursing right now: \"O thou wicked servant, I forgave thee all that debt, because thou desiredst me: Shouldest not thou also have had compassion on thy fellowservant, even as I had pity on thee?\" Notice the king doesn't say you should have forgiven him because it's a nice thing to do. He says you should have forgiven him because of what was just done to you. Mercy received and not reproduced isn't just ingratitude. In the mouth of this King, it's treason — a direct contradiction of the very transaction that saved you, replayed in reverse on somebody smaller than you.",
        "\"And his lord was wroth, and delivered him to the tormentors, till he should pay all that was due unto him.\" And then Jesus closes the door Himself, in His own voice, no longer inside the parable: \"So likewise shall my heavenly Father do also unto you, if ye from your hearts forgive not every one his brother their trespasses.\" I'm not going to soften that sentence for you, because Jesus didn't soften it for Peter. Unforgiveness doesn't just wound the person you're withholding it from — it hands you over to tormentors of your own making. You know exactly what those tormentors look like, because you've met them at two in the morning: the replayed argument, the rehearsed comeback you'll never actually get to deliver, the way one name can still spike your blood pressure years after the person who owns it has forgotten the whole thing ever happened. That's not the other person's prison. That's yours, and you built the walls yourself, brick by rehearsed brick, every time you refused to tear up a bill that was never as large as the one you'd already been forgiven.",
        "So here's what I actually want from you before this year closes its books: Paul finishes the thought Jesus started, and he does it in the same breath as the cross — \"forgiving one another, even as God for Christ's sake hath forgiven you\" — not as general advice, but as arithmetic. Your ten thousand talents got cancelled at Calvary. Whatever hundred pence somebody else owes you — the apology that never came, the betrayal that never got acknowledged, the sentence that still stings when you replay it — put it next to the cross and measure it honestly. I'm not telling you the hurt wasn't real; the man in the parable really was owed that hundred pence, fair and square. I'm telling you that you were owed infinitely more, and the King tore up your paper anyway. So before midnight finishes out this year, name the one you're still gripping by the throat in your memory — in a text never sent, in a conversation you keep winning in the shower — and let it go, not because they earned it, but because you didn't either, and Someone forgave you first. Colossians says it plainest of all: forbearing one another, and forgiving one another, if any man have a quarrel against any: even as Christ forgave you, so also do ye. Open your hand. Drop the throat. Walk into the new year with empty fists and a clean ledger, the same way the King left yours. In Jesus' name, amen."
      ]
    },
    {
      slug: "teach-us-to-number-our-days",
      poster: "/assets/posters/study/teach-us-to-number-our-days.jpg",
      posterAlt: "Bible study poster: an elderly shepherd silhouette stands atop a windswept desert ridge at the hinge of night and dawn, fine sand streaming like an hourglass past his sandals into a shadowed valley below, while a single bright star burns on the horizon ahead of him. So Teach Us to Number Our Days, Psalm 90:10-12.",
      title: "So Teach Us to Number Our Days",
      verses: [
        { ref: "Psalm 90:1-6", text: "LORD, thou hast been our dwelling place in all generations. Before the mountains were brought forth, or ever thou hadst formed the earth and the world, even from everlasting to everlasting, thou art God. Thou turnest man to destruction; and sayest, Return, ye children of men. For a thousand years in thy sight are but as yesterday when it is past, and as a watch in the night. Thou carriest them away as with a flood; they are as a sleep: in the morning they are like grass which groweth up. In the morning it flourisheth, and groweth up; in the evening it is cut down, and withereth." },
        { ref: "Psalm 90:10-12", text: "The days of our years are threescore years and ten; and if by reason of strength they be fourscore years, yet is their strength labour and sorrow; for it is soon cut off, and we fly away. Who knoweth the power of thine anger? even according to thy fear, so is thy wrath. So teach us to number our days, that we may apply our hearts unto wisdom." },
        { ref: "James 4:13-15", text: "Go to now, ye that say, To day or to morrow we will go into such a city, and continue there a year, and buy and sell, and get gain: Whereas ye know not what shall be on the morrow. For what is your life? It is even a vapour, that appeareth for a little time, and then vanisheth away. For that ye ought to say, If the Lord will, we shall live, and do this, or that." }
      ],
      date: "December 29, 2026",
      excerpt: "Moses, the only man in Scripture who personally buried an entire generation, didn't pray for more years when he got old — he prayed for the sense to count the ones he already had, and two days before this year closes, that's still the only resolution worth making.",
      body: [
        "Everybody around you right now is writing next year's name on something — a goal sheet, a vision board, a gym membership they will keep for exactly seventeen days. There is nothing wrong with planning. But before you write one more word about 2027, I want to put you in a room with the one man in the entire Bible who had earned the right to write about time, because he had spent forty years doing something none of us would survive emotionally: burying his own congregation, one funeral at a time, in the sand. Psalm 90 carries a title most people skip right past — \"A Prayer of Moses the man of God\" — and it is the oldest psalm in the whole book, written centuries before David ever picked up a harp. Here's my real question for you today, before we go one verse further: are you willing to let the man who buried an entire generation teach you how to count the days of your own?",
        "Here's why Moses is qualified to write this and nobody else in Scripture is. He led a nation out of Egypt that God had promised could walk straight into Canaan. They refused to go in — ten spies talked a whole congregation out of its own inheritance at Kadesh-barnea — and the sentence that fell was brutal arithmetic: a year for every day the spies had scouted the land, forty years, until that entire generation of grown adults, every single one of them, was dead in the wilderness. Moses didn't read about that sentence. He administered it. For four decades he watched his peers, the people he'd walked out of Egypt holding hands with, die in the desert one by one, while the promise sat forty years away and never got any closer for them. If anyone on earth had the standing to write honestly about how fast a life ends, it's the man who spent four decades digging graves for people who should have already been home.",
        "So listen to how he opens, because he doesn't start with the funerals. He starts with the one fact that makes the funerals bearable to even look at: \"LORD, thou hast been our dwelling place in all generations. Before the mountains were brought forth, or ever thou hadst formed the earth and the world, even from everlasting to everlasting, thou art God.\" Before the mountains. Before the earth had a shape to it. From everlasting to everlasting. Moses puts God on the timeline first, stretching back further than geology and forward further than you can imagine, because you cannot understand how short your life is until you've first stood next to something that has no end at all. You don't measure a candle against another candle. You measure it against the sun.",
        "And then, having set God against eternity, he turns the same sentence around and sets man against it too, and it is not gentle: \"Thou turnest man to destruction; and sayest, Return, ye children of men. For a thousand years in thy sight are but as yesterday when it is past, and as a watch in the night.\" A thousand years, to the God who has no beginning, is a single watch — a few hours of a soldier's night shift, gone before he's finished rubbing his eyes. And then the line that should stop every one of us mid-scroll: \"Thou carriest them away as with a flood; they are as a sleep: in the morning they are like grass which groweth up. In the morning it flourisheth, and groweth up; in the evening it is cut down, and withereth.\" Grass that's green at sunrise and hay by sunset. Moses isn't being morbid for effect. He's reporting what he personally watched happen to an entire generation, in real time, for forty straight years. He is the only writer in Scripture with a body count attached to this poem.",
        "Then he does the math out loud, and I need you to actually read the number instead of skimming past it the way you skim past every birthday card that says the same thing: \"The days of our years are threescore years and ten; and if by reason of strength they be fourscore years, yet is their strength labour and sorrow; for it is soon cut off, and we fly away.\" Seventy years. Eighty if your body cooperates, and even then it's labor and sorrow, not a victory lap. And then three words that undercut every long-term plan you've ever made with total confidence: we fly away. Not we fade, not we gradually wind down — fly away, the same verb you'd use for a bird that was sitting on the branch one second and gone from sight the next. Here's my real question for you today, and I want you to actually do the arithmetic instead of letting the sentence wash over you: if you've got seventy or eighty years, how many have you already spent, and were you planning on getting all of the remaining ones, or just assuming you would?",
        "Now here's the turn that keeps this psalm from being a funeral dirge, and it's the verse everybody quotes without noticing what it's actually asking for: \"So teach us to number our days, that we may apply our hearts unto wisdom.\" Read that request carefully, because Moses does not ask God for more days. A man who had just finished thirty-nine extra years of wilderness math could have asked for that, and God would have understood the request. He asks instead for the ability to count correctly the days he already has — and notice the goal isn't the counting itself, it's what the counting produces: hearts applied unto wisdom. Numbering your days isn't an accounting exercise for people who like spreadsheets. It's the one math problem in the universe that, worked correctly, turns into character. Get the number right and the heart follows it.",
        "And eleven hundred years later, a very different writer picks up the identical argument and aims it at a room full of people who sound suspiciously like a group of modern entrepreneurs opening their 2027 planners: \"Go to now, ye that say, To day or to morrow we will go into such a city, and continue there a year, and buy and sell, and get gain: Whereas ye know not what shall be on the morrow. For what is your life? It is even a vapour, that appeareth for a little time, and then vanisheth away.\" James isn't rebuking ambition — he names a city, a year, buying, selling, getting gain, which is just first-century language for a five-year business plan. What he rebukes is the casual confidence baked into the sentence, the assumption that tomorrow is a line item you're entitled to before it's ever been issued. A vapor doesn't announce when it's leaving. It's just there, and then it isn't, and nobody saw the exact moment of the transition. If you've ever watched your own breath disappear on a cold morning, you've already seen James 4:14 performed in front of your face.",
        "So what's the alternative — do you cancel the plan, burn the goal sheet, refuse to write 2027 on anything because the vapor might vanish before January is over? James already answers that, and it's not fatalism dressed up as spirituality: \"For that ye ought to say, If the Lord will, we shall live, and do this, or that.\" Plan the city. Plan the year. Plan the gain. Just plan it with an open hand instead of a clenched fist, with \"if the Lord will\" written in ink over every line of it, not as a superstitious phrase you tack onto the end of a prayer, but as the honest acknowledgment that the days you're budgeting were never actually yours to guarantee in the first place. That is the difference between presumption and faith: presumption plans as if it owns tomorrow; faith plans just as hard, and then holds the plan loosely enough that God can rearrange it without the whole thing shattering in your hands.",
        "So here is what I actually want from you in the two days this year has left, and I'm not asking you to feel sad about it — Moses didn't stop at the grass and the vapor either. Read what he prays for next, in the very same psalm: \"O satisfy us early with thy mercy; that we may rejoice and be glad all our days... and let the beauty of the LORD our God be upon us: and establish thou the work of our hands upon us; yea, the work of our hands establish thou it.\" The man who buried a generation in the wilderness ends his meditation on mortality asking for gladness and for his work to be established, not despite how short life is, but because he'd finally numbered the days correctly and it produced wisdom instead of panic. So don't spend your last forty-eight hours of this year writing resolutions you'll abandon by the seventeenth of January. Number the days you were actually given this year — the ones you wasted, the ones you wielded well, the ones you nearly didn't survive — and let the number do what Moses asked it to do: apply your heart unto wisdom. Then open your hands over whatever 2027 holds, say if the Lord will and mean it, and ask the same God who has been a dwelling place in every generation before yours to establish the work your numbered hands are about to do. In Jesus' name, amen."
      ]
    },
    {
      slug: "she-refused-to-be-comforted",
      poster: "/assets/posters/study/she-refused-to-be-comforted.jpg",
      posterAlt: "Bible study poster: a lone mother's silhouette kneels at a low stone wall on a dark hillside above sleeping Bethlehem, a small lamp beside her, as a narrow band of rose-gold dawn light breaks through heavy grey clouds on the horizon. She Refused to Be Comforted, Matthew 2:16-18.",
      title: "She Refused to Be Comforted",
      verses: [
        { ref: "Matthew 2:16-18", text: "Then Herod, when he saw that he was mocked of the wise men, was exceeding wroth, and sent forth, and slew all the children that were in Bethlehem, and in all the coasts thereof, from two years old and under, according to the time which he had diligently enquired of the wise men. Then was fulfilled that which was spoken by Jeremy the prophet, saying, In Rama was there a voice heard, lamentation, and weeping, and great mourning, Rachel weeping for her children, and would not be comforted, because they are not." },
        { ref: "Jeremiah 31:15-17", text: "Thus saith the LORD; A voice was heard in Ramah, lamentation, and bitter weeping; Rahel weeping for her children refused to be comforted for her children, because they were not. Thus saith the LORD; Refrain thy voice from weeping, and thine eyes from tears: for thy work shall be rewarded, saith the LORD; and they shall come again from the land of the enemy. And there is hope in thine end, saith the LORD, that thy children shall come again to their own border." },
        { ref: "Revelation 21:3-4", text: "And I heard a great voice out of heaven saying, Behold, the tabernacle of God is with men, and he will dwell with them, and they shall be his people, and God himself shall be with them, and be their God. And God shall wipe away all tears from their eyes; and there shall be no more death, neither sorrow, nor crying, neither shall there be any more pain: for the former things are passed away." }
      ],
      date: "December 28, 2026",
      excerpt: "Three days after the angels sang over Bethlehem, Herod's soldiers rode into the same town with swords, and Matthew refuses to cut away to a commercial — he makes you stand in Rachel's grief before he lets you get to the resurrection.",
      body: [
        "The decorations are coming down this week. You can feel it in the air before anyone says it out loud — the tree looks slightly embarrassed still being up, the inbox is filling back up with ordinary business, and the whole culture has quietly agreed that Christmas is over and it's time to move on to whatever comes next. The church calendar disagrees with you, and it disagrees on purpose. Today, December 28th, is the day the ancient church set aside to remember the Holy Innocents — the baby boys of Bethlehem, Jesus' own age-mates, murdered by a frightened king three days after the angels finished singing. Here's my real question for you today, before we go one verse further: are you willing to let the Bible finish a story it tells you is part of Christmas, even the part nobody puts on a card?",
        "Matthew is the one who makes you do this. He's the writer who gave you the star, the magi, the gold and frankincense and myrrh — and he is also the only Gospel writer who tells you what happened next. \"Then Herod, when he saw that he was mocked of the wise men, was exceeding wroth, and sent forth, and slew all the children that were in Bethlehem, and in all the coasts thereof, from two years old and under.\" No soft landing. No verse in between to let you catch your breath. The same chapter that gave you wise men kneeling with treasure gives you soldiers riding into a small town with orders to kill every boy under two, because one outmaneuvered, humiliated king could not stand the thought of a throne he didn't control. If your Christmas theology has no room for this verse, I'd gently suggest your Christmas theology is smaller than Matthew's.",
        "And then Matthew does something even stranger than including the massacre — he stops the narrative cold to quote a seven-hundred-year-old funeral poem over it: \"Then was fulfilled that which was spoken by Jeremy the prophet, saying, In Rama was there a voice heard, lamentation, and weeping, and great mourning, Rachel weeping for her children, and would not be comforted, because they are not.\" Rachel has been dead for a very long time by the time Herod's soldiers do their work — she died giving birth to Benjamin on the road near Bethlehem, centuries before Jeremiah, let alone Matthew, ever picked up a pen. Matthew isn't telling you a ghost literally wept on that specific afternoon. He's telling you that this particular grief is old. Bethlehem has heard this exact sound before.",
        "So go find out where Jeremiah got the line, because this is where the study actually turns, and it's the kind of detail a Sunday-school summary skips right past. Jeremiah 31 isn't a massacre poem. It's an exile poem — Rachel, buried near Ramah, cast as weeping for her descendants being marched off to Babylon, a nation watching its children disappear over the horizon in chains. \"A voice was heard in Ramah, lamentation, and bitter weeping; Rahel weeping for her children refused to be comforted for her children, because they were not.\" Same woman. Same road. A different king, centuries apart, doing the same thing to the same children for the same reason: a throne that felt threatened by the next generation. Herod didn't invent this kind of cruelty. He just took his turn standing in a very old line of men who tried to secure their crowns by emptying a mother's arms.",
        "Here's what should stop you, though, and it's the part even most preachers skip, because Matthew only quotes half the lament on purpose. Jeremiah doesn't end at \"because they were not.\" He keeps going, in the very next breath, with the voice of God Himself answering the weeping He just recorded: \"Thus saith the LORD; Refrain thy voice from weeping, and thine eyes from tears: for thy work shall be rewarded, saith the LORD; and they shall come again from the land of the enemy. And there is hope in thine end, saith the LORD, that thy children shall come again to their own border.\" A first-century reader who knew their Scripture — and Matthew's first readers did — would hear \"Rachel weeping for her children\" and their mind would keep running the tape, straight into \"there is hope in thine end.\" Matthew quotes the wound and trusts you to remember the promise was already stitched onto it. That's not sloppy citation. That's a man who expects you to actually know your Bible.",
        "But don't rush past the wound to get to the stitches, because I need to say something plainly before we go any further: Scripture never once tells those mothers in Bethlehem that it was fine. It doesn't say God needed their sons for a greater plan and they should be at peace about it. It doesn't hand them a silver lining in verse nineteen. It records a grief that \"would not be comforted,\" full stop, and then lets that sentence stand as true. I've sat through sermons that try to tie a bow on every tragedy in the text before the ink is dry, as if unresolved grief were a theological error to be corrected rather than a real wound to be honored, and I want you to notice that the Holy Spirit did not write this passage that way. Some weeping is allowed to simply be weeping. If you're carrying a loss nobody around you will let you finish grieving — because they're uncomfortable, because it's inconvenient, because it's been long enough already — Rachel is your permission slip. Refuse the comfort that isn't real comfort. Hold out for the kind that actually answers the wound.",
        "And here's where the whole nativity turns out to run straight into the resurrection, because the child those soldiers were hunting for didn't escape Herod by accident — Joseph was warned in a dream and fled to Egypt that same night — and he didn't escape death forever either. He grew up, walked toward a cross on purpose, and let a different set of soldiers do to Him exactly what Herod's men did to Bethlehem's sons: take an innocent life by the authority of a threatened throne. Hebrews says He \"took part of the same\" flesh and blood precisely so He could absorb, once and for everyone who never got to escape, the very death the babies of Bethlehem couldn't outrun. He didn't just dodge the slaughter. He eventually walked into a worse one, on behalf of everyone the first one ever happened to.",
        "Which is exactly why John gets to hand you the final answer, the one Jeremiah could only promise and Bethlehem could only wait for: \"And I heard a great voice out of heaven saying, Behold, the tabernacle of God is with men, and he will dwell with them, and they shall be his people, and God himself shall be with them, and be their God. And God shall wipe away all tears from their eyes; and there shall be no more death, neither sorrow, nor crying, neither shall there be any more pain: for the former things are passed away.\" Not refrain thy voice from weeping as an instruction this time — wipe away all tears as an act, performed by God's own hand, on the exact grief Rachel refused to let anyone talk her out of. Herod sent soldiers to make mothers weep. Heaven sends itself, in person, to end weeping altogether. That is not a different God showing up in Revelation than the one who let Jeremiah record the lament without editing it down. It's the same God, finishing what He promised the moment He promised it.",
        "So here is what I actually want from you this quiet week between Christmas and the new year, while everyone else is taking down lights and moving on: don't let anyone — including yourself — rush you past whatever your own Ramah has been. Name the grief that would not be comforted. Don't dress it up, and don't apologize for how long it's taken you. But don't camp there either, because the same chapter that records the weeping also records the promise, and the same God who let Rachel's cry stand uncorrected for two thousand years is the God who is coming, in person, with His own hand out, to wipe every last tear from the eyes of everyone who held on long enough to let Him. Hope in thine end. That's not a greeting-card line. That's the LORD's own sentence, standing guard over every unfinished grief you've ever carried. In Jesus' name, amen."
      ]
    },
    {
      slug: "rich-toward-god",
      poster: "/assets/posters/study/rich-toward-god.jpg",
      posterAlt: "Bible study poster: under a cold midnight-blue sky, a lone silhouette stands before three towering new barns stacked with golden grain, as a shaft of pale silver light breaks open directly above him. Rich Toward God, Luke 12:16-21.",
      title: "Rich Toward God",
      verses: [
        { ref: "Luke 12:16-21", text: "And he spake a parable unto them, saying, The ground of a certain rich man brought forth plentifully: And he thought within himself, saying, What shall I do, because I have no room where to bestow my fruits? And he said, This will I do: I will pull down my barns, and build greater; and there will I bestow all my fruits and my goods. And I will say to my soul, Soul, thou hast much goods laid up for many years; take thine ease, eat, drink, and be merry. But God said unto him, Thou fool, this night thy soul shall be required of thee: then whose shall those things be, which thou hast provided? So is he that layeth up treasure for himself, and is not rich toward God." },
        { ref: "Proverbs 11:24-25", text: "There is that scattereth, and yet increaseth; and there is that withholdeth more than is meet, but it tendeth to poverty. The liberal soul shall be made fat: and he that watereth shall be watered also himself." },
        { ref: "1 Timothy 6:17-19", text: "Charge them that are rich in this world, that they be not highminded, nor trust in uncertain riches, but in the living God, who giveth us richly all things to enjoy; That they do good, that they be rich in good works, ready to distribute, willing to communicate; Laying up in store for themselves a good foundation against the time to come, that they may lay hold on eternal life." }
      ],
      date: "December 26, 2026",
      excerpt: "A farmer had such a good harvest he ran out of storage, so he built bigger barns and told his own soul to retire — the same night God asked him a question his barns couldn't answer: then whose shall those things be?",
      body: [
        "Today the stores reopen with their biggest sale of the season, half of you are measuring the exact dimensions of a new shelf or a bigger closet to fit everything that came home with you this week, and somewhere in a garage right now a man is standing in front of a storage unit doing math about whether he needs a second one. I want to tell you about another man who ran that exact math two thousand years ago, except his storage problem was a good harvest instead of a good Christmas, and Jesus told his story not as a cautionary tale about farming but as the single most pointed thing He ever said about what to do with abundance. Here's my real question for you today, on the one day of the year built entirely around figuring out where to put what you now own: is your solution ever anything other than a bigger barn?",
        "The whole thing starts with somebody trying to drag Jesus into a family inheritance dispute, the first-century version of asking Him to settle an argument over a parent's will: \"Master, speak to my brother, that he divide the inheritance with me.\" Jesus refuses to be anybody's probate lawyer — \"Man, who made me a judge or a divider over you?\" — and then does something far more useful than taking sides. He names the actual disease underneath the argument: \"Take heed, and beware of covetousness: for a man's life consisteth not in the abundance of the things which he possesseth.\" Say that sentence out loud and notice how fast some part of you wants to argue with it. We will nod along to \"money can't buy happiness\" as a greeting-card sentiment while living every single decision of our calendar year as if the opposite were gospel truth. Jesus didn't say abundance was evil. He said your life was never actually made out of it, and then He told a story to prove the point with a man none of us would have pegged as the villain.",
        "\"The ground of a certain rich man brought forth plentifully.\" Notice what this man did not do. He did not cheat anyone. He did not oppress a worker or rig a scale, the way plenty of Jesus's other villains do. The text doesn't even say he worked especially hard — the ground brought forth plentifully, an honest blessing on an honest harvest. If this parable were only about ill-gotten gain, half of us could relax immediately. It isn't. Jesus picked a success story on purpose, because the danger He's naming was never limited to crooks. It's available to anyone whose barns just got fuller than their plans.",
        "Now listen to what happens next, because Luke lets you overhear the man's entire internal monologue, and it is one of the most quietly devastating passages in the Gospels if you actually count the pronouns: \"And he thought within himself, saying, What shall I do, because I have no room where to bestow my fruits? And he said, This will I do: I will pull down my barns, and build greater; and there will I bestow all my fruits and my goods. And I will say to my soul, Soul, thou hast much goods laid up for many years; take thine ease, eat, drink, and be merry.\" Count them with me: I, my, I, my, my, I, my, my soul. In four short sentences this man has a complete strategic planning meeting about his own future and invites exactly one attendee — himself. Not his family. Not the neighbors his plentiful harvest could have fed. Not God, who grew the crop in the first place. He pulls down barns and builds greater ones in a conversation that never once leaves the inside of his own skull, and then, in a line that should make you laugh before it makes you wince, he turns and starts giving a pep talk to his own soul like a retirement planner addressing a client: Soul, you're set. Take thine ease. Eat, drink, be merry. He is, as far as I can tell, the only man in Scripture who ever gave himself a gold watch and a retirement party in the same sentence he decided on it.",
        "And that is the precise moment God finally speaks into the story, and when He does, He does not negotiate with the man's plan — He interrupts it mid-sentence, with a single line that is funnier and more terrifying than anything else in the parable: \"But God said unto him, Thou fool, this night thy soul shall be required of thee: then whose shall those things be, which thou hast provided?\" Thou fool is about as blunt as Scripture ever gets, and notice what earns the title. Not cruelty. Not theft. Planning decades of comfort around a night he didn't actually have. He budgeted for \"many years\" and was handed an expiration date of this night — the same night he was congratulating his own soul on a job well done. He built storage for a future that had already quietly ended while he was still drafting the blueprints.",
        "\"Then whose shall those things be, which thou hast provided?\" Sit in that question, because it is the whole sermon compressed into eight words. This man spent his entire internal monologue on the word mine — my barns, my fruits, my goods, my soul's comfort — and God's one and only question is: whose, now? Not his. He planned an elaborate system for owning his harvest forever and died owning none of it by morning. Everything he pulled down a barn to protect went instantly to someone who never lifted a hand to grow it. That is the quiet joke buried under the tragedy: the man who refused to share his harvest while he was alive ended up involuntarily giving away all of it the moment he died, to whoever happened to be standing closest to the will.",
        "\"So is he that layeth up treasure for himself, and is not rich toward God.\" Jesus doesn't end the story with a lecture on generosity. He ends it with a definition, and the definition is worth memorizing: rich toward God is not a synonym for poor. It's a different direction for the same abundance. Solomon had already mapped exactly how that direction works, centuries earlier, in one proverb that reads like a paradox until you've lived long enough to watch it prove true: \"There is that scattereth, and yet increaseth; and there is that withholdeth more than is meet, but it tendeth to poverty. The liberal soul shall be made fat: and he that watereth shall be watered also himself.\" Scattering isn't loss. Hoarding isn't safety. The rich fool built a system to withhold more than was meet, and it tended, exactly as Solomon warned, straight to the poverty of a soul required of him with nothing stored up anywhere that actually counted.",
        "So Paul takes the same warning and turns it into an actual instruction for anyone who, like most of you reading this on Boxing Day with money in your pocket and bargains in every window, finds themselves with something worth protecting: \"Charge them that are rich in this world, that they be not highminded, nor trust in uncertain riches, but in the living God, who giveth us richly all things to enjoy; That they do good, that they be rich in good works, ready to distribute, willing to communicate; Laying up in store for themselves a good foundation against the time to come, that they may lay hold on eternal life.\" Notice Paul never tells rich believers to feel guilty about the harvest or hand back the barn. He tells them to keep building — just in a different account. Ready to distribute. Willing to communicate. Laying up in store, the exact phrase the rich fool used for his own barns, except this storehouse is one no thief or deadline can touch.",
        "So here's what I actually want from you today, while the receipts are still warm and the stores are shouting about their biggest markdowns of the year: before you build one more barn for what's already overflowing, ask the fool's question in advance instead of after the fact — then whose shall those things be? Call the storage unit what it actually is if that's all it's become. Let this Boxing Day be the one day you scatter instead of the one day you shop. Somebody needs what's sitting unused in your closet, your account, your garage, your calendar, and Heaven has never once been confused about which kind of rich actually lasts. Lay not up for yourself tonight. Lay up toward God. In Jesus' name, amen."
      ]
    },
    {
      slug: "though-he-was-rich",
      poster: "/assets/posters/study/though-he-was-rich.jpg",
      posterAlt: "Bible study poster: a radiant golden crown and robe lie set aside on a marble step at the top of a long dark stairway, while a plain wooden cradle sits glowing with warm light at the very bottom, beside a single star visible through a low window. Though He Was Rich, Philippians 2:6-8 and 2 Corinthians 8:9.",
      title: "Though He Was Rich",
      verses: [
        { ref: "Philippians 2:5-8", text: "Let this mind be in you, which was also in Christ Jesus: Who, being in the form of God, thought it not robbery to be equal with God: But made himself of no reputation, and took upon him the form of a servant, and was made in the likeness of men: And being found in fashion as a man, he humbled himself, and became obedient unto death, even the death of the cross." },
        { ref: "2 Corinthians 8:9", text: "For ye know the grace of our Lord Jesus Christ, that, though he was rich, yet for your sakes he became poor, that ye through his poverty might be rich." },
        { ref: "Philippians 2:9-11", text: "Wherefore God also hath highly exalted him, and given him a name which is above every name: That at the name of Jesus every knee should bow, of things in heaven, and things in earth, and things under the earth; And that every tongue should confess that Jesus Christ is Lord, to the glory of God the Father." }
      ],
      date: "December 25, 2026",
      excerpt: "Two thousand years before anyone ever argued about who got the better gift this morning, Paul already settled the only trade that actually matters: though he was rich, yet for your sakes he became poor, that ye through his poverty might be rich.",
      body: [
        "Somewhere in your house right now there is a quiet little audit happening. Nobody announces it. Nobody says it out loud over coffee. But somebody is doing the math — who gave more, who gave less, whether the gift matched the relationship, whether your sister-in-law's present came in a bag that cost more than what you spent on her. Christmas morning runs on wrapping paper and a very old human habit underneath it: keeping score. I'm not scolding you for it. I've done the math too. I just want to tell you, before the day gets much further along, about one gift exchange from two thousand years ago that makes every ledger in your living room look like pocket change.",
        "Here's my real question for you this Christmas morning, before you get back to the bows and the receipts: do you actually know what Christmas cost? Not what it cost the stores. Not what it cost you. What it cost Heaven.",
        "Paul answers it from a prison cell, writing to a church in Philippi he loved, and he opens with an instruction before he ever gets to the theology: \"Let this mind be in you, which was also in Christ Jesus.\" Whatever is about to follow, Paul says, isn't just a doctrine to admire from a safe distance. It's a mind you're supposed to put on like a garment. So pay attention to what that mind actually did.",
        "\"Who, being in the form of God, thought it not robbery to be equal with God.\" Sit with that phrase before you rush past it, because it is doing something very specific. It is not saying Jesus wanted to be God and reached for a title that wasn't His. It's saying the opposite — equality with God was already, legitimately, eternally His, and holding onto it would never have been theft. He had the one title in the entire universe that was actually, rightfully His to keep with both hands and no apology. Most of us clutch status we were never entitled to in the first place. He let go of the one claim that was airtight.",
        "\"But made himself of no reputation, and took upon him the form of a servant, and was made in the likeness of men.\" Run the staircase with me, because it only preaches if you feel every step of it: form of God to form of a servant. Worshipped by angels to wrapped by a teenager in borrowed cloth. A name above every name to no reputation at all — a carpenter's boy from a town nobody respected, with a birth certificate the neighbors whispered about for the rest of His life. And He didn't stumble down that staircase. He walked it. On purpose. With His eyes open.",
        "\"And being found in fashion as a man, he humbled himself, and became obedient unto death, even the death of the cross.\" Watch the verb do its work twice in one sentence — humbled himself, and then humbled himself again, all the way down to a Roman execution reserved for slaves and rebels. The manger was never a separate, cozier event from the cross. It was the first step of the same descent. The straw and the nails were one trip, not two. Every nativity scene you'll walk past today is secretly also a cross, if you know how to read it.",
        "Now watch Paul hand the same truth to a church across the Aegean, in fewer words and with a bill attached: \"For ye know the grace of our Lord Jesus Christ, that, though he was rich, yet for your sakes he became poor, that ye through his poverty might be rich.\" He said it to loosen their grip on their own wallets — he's in the middle of taking up an offering, telling them about believers in Macedonia so poor they begged for the privilege of giving beyond their means — and his whole argument is simply: look at the trade you already benefited from. Nobody held a gun to Jesus' head. He looked at everything He owned by right and signed it over for people who hadn't asked Him to and couldn't have paid Him back. That's not a Christmas card sentiment. That's the actual, literal shape of the gospel: though he was rich, yet for your sakes he became poor, that ye through his poverty might be rich.",
        "So here's what I need you to notice about your own living room floor this morning, buried under paper and bows: every gift under that tree is a small, blurry photocopy of 2 Corinthians 8:9, and that's not something to feel guilty about — it's something to actually get right. Gift-giving isn't unspiritual. It's an echo. The trouble is most of us only ever play the giver, keeping that quiet little audit running, when the actual math of Christmas has you on the receiving end of the only truly uneven trade in history. He didn't give you something out of His abundance while keeping plenty for Himself. He gave until there was nothing of earthly reputation left to give. You are not the generous one in this story. You are the poor man who just got made rich, and the only appropriate response to that is to stop counting and start kneeling.",
        "And that is exactly why the staircase doesn't end at the bottom. \"Wherefore God also hath highly exalted him, and given him a name which is above every name: That at the name of Jesus every knee should bow... And that every tongue should confess that Jesus Christ is Lord.\" Wherefore — because He went all the way down, God took Him all the way back up, higher than the throne He'd set aside in the first place, with a name now too big for any reputation He ever gave up. That's the law written into this whole story, and it still runs the universe today: the way up is down. Every time you had to take the lower seat this year — the apology you gave first, the job that felt beneath you but fed your family, the position you lost without an explanation, the pride you finally set down because somebody needed you more than you needed to be right — you weren't failing. You were walking the oldest road in existence, the one Jesus walked first and walked furthest.",
        "So before this day is done, somewhere between the dishes and the family and the last of the wrapping paper, stop and say the whole trade out loud, because a truth this large deserves to leave your mouth and not just sit in your head: though he was rich, yet for your sakes he became poor, that I through his poverty might be rich. Thank Him for the staircase. Thank Him for walking every step of it on purpose, with nothing forcing His hand but love. And then let this mind be in you too — ready to go lower than feels fair, because you follow a King who proved the bottom of that staircase is never the end of the story. In Jesus' name, amen."
      ]
    },
    {
      slug: "in-the-cloudy-and-dark-day",
      poster: "/assets/posters/study/in-the-cloudy-and-dark-day.jpg",
      posterAlt: "Bible study poster: a small lamb stands on a stone ledge high in a foggy mountain night, wrapped in a warm peach light that has come searching for it.",
      title: "In the Cloudy and Dark Day",
      verses: [
        { ref: "Ezekiel 34:4-6", text: "The diseased have ye not strengthened, neither have ye healed that which was sick, neither have ye bound up that which was broken, neither have ye brought again that which was driven away, neither have ye sought that which was lost; but with force and with cruelty have ye ruled them. And they were scattered, because there is no shepherd: and they became meat to all the beasts of the field, when they were scattered. My sheep wandered through all the mountains, and upon every high hill: yea, my flock was scattered upon all the face of the earth, and none did search or seek after them." },
        { ref: "Ezekiel 34:11-12", text: "For thus saith the Lord GOD; Behold, I, even I, will both search my sheep, and seek them out. As a shepherd seeketh out his flock in the day that he is among his sheep that are scattered; so will I seek out my sheep, and will deliver them out of all places where they have been scattered in the cloudy and dark day." },
        { ref: "Ezekiel 34:15-16", text: "I will feed my flock, and I will cause them to lie down, saith the Lord GOD. I will seek that which was lost, and bring again that which was driven away, and will bind up that which was broken, and will strengthen that which was sick: but I will destroy the fat and the strong; I will feed them with judgment." },
        { ref: "Ezekiel 34:23", text: "And I will set up one shepherd over them, and he shall feed them, even my servant David; he shall feed them, and he shall be their shepherd." }
      ],
      date: "December 24, 2026",
      excerpt: "After Jerusalem fell, God looked at the leaders who had fed themselves and left His flock scattered, and He said, \"I, even I, will both search my sheep, and seek them out.\" If you feel lost, pushed out, broken or worn down this Christmas Eve, there is a promise in Ezekiel 34 with your name in it, and a Shepherd from Bethlehem who came looking.",
      body: [
        "Some of you didn't leave church. Church left you.",
        "Nobody called when you stopped coming. The friend who said \"I'm always here\" got busy. The leader who should have checked on you was building something bigger. Somewhere this year you looked around and realised nobody was looking for you.",
        "And now it's Christmas Eve, a night made for gathering, and you feel scattered.",
        "I want to take you to a riverbank in Babylon.",
        "The Day the City Fell",
        "Ezekiel was a priest who never got to serve in the temple. He was carried off to Babylon with thousands of others and lived among the exiles by a river called Chebar. For years he warned that Jerusalem would fall. Then one day a survivor stumbled into the camp with four words of news: \"The city is smitten\" (Ezekiel 33:21).",
        "The temple was gone. The king was gone. Home was gone.",
        "And God's first word after that disaster wasn't aimed at the people. It was aimed at their leaders.",
        "\"...Woe be to the shepherds of Israel that do feed themselves! should not the shepherds feed the flocks?\"",
        "Then He reads out the charge sheet, and listen to how specific it is.",
        "\"The diseased have ye not strengthened, neither have ye healed that which was sick, neither have ye bound up that which was broken, neither have ye brought again that which was driven away, neither have ye sought that which was lost...\"",
        "The sick, left sick. The broken, left broken. The pushed out, left outside. The lost, left lost. And then the saddest line in the chapter: \"my flock was scattered upon all the face of the earth, and none did search or seek after them.\"",
        "None did search.",
        "You know that feeling. You weren't only hurt. You were hurt, and nobody came looking.",
        "I, Even I",
        "Now watch God's answer. He doesn't hire better shepherds. He doesn't form a committee. He comes Himself.",
        "\"For thus saith the Lord GOD; Behold, I, even I, will both search my sheep, and seek them out.\"",
        "I, even I. You can almost hear Him push back His chair. Enough. I'll go.",
        "And He tells you exactly where He's going to look: \"...and will deliver them out of all places where they have been scattered in the cloudy and dark day.\"",
        "That cloudy and dark day was the day Jerusalem burned. Every sheep had a different story about where it was standing when the smoke came. Some ran. Some were dragged. Some just wandered off in the confusion and never found the way back.",
        "You have a cloudy and dark day too. The day the scan came back. The day the marriage ended. The day the call came from the police, or the bank, or the school. The day you stopped praying because it felt like talking to the ceiling.",
        "God says: I know the day. I know where you were standing. And I'm coming to that exact spot.",
        "Four Promises With Your Name in Them",
        "Then God takes the charge sheet and turns every line into a promise.",
        "\"I will seek that which was lost, and bring again that which was driven away, and will bind up that which was broken, and will strengthen that which was sick...\"",
        "Read it slowly. That isn't one kind of sheep. It's four.",
        "The lost. Nobody pushed you. Life got loud, one missed Sunday became twenty, and now you don't know how to walk back in. He says: I will seek.",
        "The driven away. Somebody pushed you. A leader who used you. A family that closed ranks. A church that made you feel like too much or not enough. He says: I will bring you again.",
        "The broken. You never left. You're still in the fold, limping and smiling for the photos. He says: I will bind you up. A shepherd in that world would splint a broken leg and carry the lamb until it healed. He doesn't leave the limping one behind. He carries it.",
        "The sick. Tired in your body, tired in your soul. He says: I will strengthen.",
        "Find yourself in that list. You're in there. Every kind of hurting sheep has a verb with its name on it.",
        "Then comes the line I love most: \"I will feed my flock, and I will cause them to lie down, saith the Lord GOD.\" Sheep don't lie down when they're afraid. They lie down when someone they trust is standing watch.",
        "One Shepherd, From Bethlehem",
        "There's one more promise, and on Christmas Eve it lands differently.",
        "\"And I will set up one shepherd over them, and he shall feed them, even my servant David...\"",
        "David had been dead for about four hundred years when Ezekiel wrote that. So which David? Jewish and Christian readers have long heard it as a promise of a coming shepherd king from David's own line.",
        "The prophet Micah had already named the town that ruler would come from, Bethlehem, David's hometown, and said of him: \"And he shall stand and feed in the strength of the LORD, in the majesty of the name of the LORD his God...\" (Micah 5:4).",
        "So it's no accident who heard the news first on the night Jesus was born. Not priests. Not kings. Shepherds, out in the fields with their flocks. Heaven told the shepherds first that the Shepherd had come.",
        "Tonight the \"I, even I\" of Ezekiel 34 has a cradle. God didn't send someone else to look for you. He came Himself.",
        "Coming Home on Christmas Eve",
        "Peter knew what it was to wander off and be found. He wrote: \"For ye were as sheep going astray; but are now returned unto the Shepherd and Bishop of your souls\" (1 Peter 2:25).",
        "Returned. Not dragged back. Not lectured. Returned.",
        "So here's what I'd love you to do tonight, wherever you're spending it.",
        "First, name your cloudy and dark day. Say it to God out loud. He already knows the spot, but something loosens in you when you say it.",
        "Second, find your verb. Lost, driven away, broken or sick? Tell Him which, then pray His promise back to Him: Lord, You said You would seek me. You said You would bring me again. You said You would bind me up. You said You would make me strong.",
        "Third, if you know someone who got scattered this year, be the one who searches. One text tonight: \"Thinking about you. Merry Christmas.\" You don't have to fix anything. You only have to be the first person in months who came looking.",
        "The shepherds in Ezekiel's day fed themselves. Don't be one of them. And don't spend one more Christmas believing nobody is looking for you.",
        "He is. He has been the whole time.",
        "Lord Jesus, Good Shepherd, I've been scattered. Here is my cloudy and dark day. Come to the exact place I'm standing. Seek me, bring me again, bind me up and make me strong. Let me lie down tonight, because You are standing watch. In Jesus' name, Amen."
      ]
    },
    {
      slug: "every-one-into-his-own-city",
      poster: "/assets/posters/study/every-one-into-his-own-city.jpg",
      posterAlt: "Bible study poster: by torchlight, a Roman scribe's hand presses an imperial wax seal onto an unrolled decree scroll in the foreground, while in the lamplit distance two small traveler silhouettes lead a donkey along a winding road toward a star-lit hill town. Every One Into His Own City, Luke 2:1-5.",
      title: "Every One Into His Own City",
      verses: [
        { ref: "Luke 2:1-5", text: "And it came to pass in those days, that there went out a decree from Caesar Augustus, that all the world should be taxed. (And this taxing was first made when Cyrenius was governor of Syria.) And all went to be taxed, every one into his own city. And Joseph also went up from Galilee, out of the city of Nazareth, into Judaea, unto the city of David, which is called Bethlehem; (because he was of the house and lineage of David:) To be taxed with Mary his espoused wife, being great with child." },
        { ref: "Micah 5:2", text: "But thou, Bethlehem Ephratah, though thou be little among the thousands of Judah, yet out of thee shall he come forth unto me that is to be ruler in Israel; whose goings forth have been from of old, from everlasting." },
        { ref: "Proverbs 21:1", text: "The king's heart is in the hand of the LORD, as the rivers of water: he turneth it whithersoever he will." }
      ],
      date: "December 24, 2026",
      excerpt: "Caesar Augustus signed a tax form to count his empire, never asked anybody's permission, and never knew he'd just bought a pregnant teenager a four-day walk straight into a prophecy written seven hundred years before he was born.",
      body: [
        "Somewhere in a marble office in Rome, the most powerful human being on the face of the earth picked up a pen to solve a boring administrative problem — he needed an accurate head count of his empire so he could tax it properly — and in doing so, without reading a word of Hebrew prophecy or consulting a single rabbi, he became an unpaid courier for the God of Israel. \"And it came to pass in those days, that there went out a decree from Caesar Augustus, that all the world should be taxed.\" Caesar Augustus. Octavian. The man who ended a century of Roman civil war, who was so convinced of his own greatness that cities across the empire built temples to worship him while he was still alive. Luke doesn't even bother making him the main character of his own sentence — he's background noise, a date stamp, the guy whose signature happened to be on the form. Here's my real question for you today: how many forms, memos, layoff notices, lease non-renewals and bureaucratic headaches have landed on your desk this year that felt like meaningless paperwork, while heaven was quietly using the ink to move you exactly where it had already decided you needed to stand?",
        "Don't let the word \"decree\" sound tidy, because there was nothing tidy about what it cost the two people actually living inside it. A Roman census meant you traveled to the city of your ancestral tribe to be counted and taxed there — not where you lived, not where it was convenient, but where your family line was registered — and \"all went to be taxed, every one into his own city.\" For Joseph, that meant packing up and walking roughly ninety miles from Nazareth down to Bethlehem, over hill country, with his espoused wife \"being great with child,\" which is Scripture's calm, clinical way of saying she was about as pregnant as a woman gets. Nobody in Rome held a meeting about her due date. Nobody at the regional tax office asked whether this was good timing for a delivery. An emperor who never met either of them, writing policy for reasons that had nothing to do with either of them, rearranged the entire physical geography of their lives — and Scripture records their obedience to it without one word of complaint from either Mary or Joseph about the unfairness of the timing. Some of you are being moved by a decree right now that has your name nowhere on it. A transfer. A diagnosis that rewrote the calendar. A system that doesn't know you exist and doesn't care that it's inconvenient. Watch this story before you spend the move resenting the mover.",
        "Because seven hundred years before Caesar Augustus was born, before Rome was more than a rumor of a village on seven hills, the prophet Micah had already filed the one detail that made this whole decree matter: \"But thou, Bethlehem Ephratah, though thou be little among the thousands of Judah, yet out of thee shall he come forth unto me that is to be ruler in Israel; whose goings forth have been from of old, from everlasting.\" Bethlehem Ephratah — so small it didn't even rate a mention among the \"thousands,\" the standard administrative clans of Judah, the ancient equivalent of not showing up on a map that bothers to label every town with a gas station. Rome could count heads from Spain to Syria. Rome could not count Bethlehem as anything worth naming. And that is precisely the address God had locked into prophecy seven centuries earlier as the only place His Son would be born. Micah didn't say the Messiah would come from wherever was biggest. He said the Messiah would come from the place too small for anyone else's attention — because God has never once needed a town to be important before He decided to be born in it.",
        "Here's the part of this story most people read straight past without blinking: Caesar Augustus never once asked permission to move Joseph and Mary to Bethlehem. He didn't know Micah existed. He didn't know Bethlehem existed, not really, not as anything but a line item in a provincial tax roll. And it didn't matter, because of a doctrine Solomon had already written down centuries earlier: \"The king's heart is in the hand of the LORD, as the rivers of water: he turneth it whithersoever he will.\" Picture a river for a second — water doesn't argue about which direction it flows, it simply follows whatever channel the ground, or the engineer, has already cut for it. Solomon says a king's heart, the very seat of his will, his decrees, his signature on the parchment, moves the same way in God's hand. Augustus thought he was the one steering the empire. He was the water. God was the riverbed. The emperor who believed he ruled the known world was, on this one afternoon, nothing more than the channel God had already cut to get one carpenter and his very pregnant wife exactly where Micah said they needed to be.",
        "And if you think that's a coincidence too convenient to preach, go back further and watch God run the exact same play on a pagan king named Nebuchadnezzar's own dream, interpreted by a captive Hebrew boy: \"he removeth kings, and setteth up kings\" (Daniel 2:21). Not advises kings. Not influences kings from a respectful distance. Removes and sets up, like a man rearranging furniture in a room he already owns the lease to. Augustus got to keep his throne, his legions, his marble, his flattering biographers. He never once found out that on one particular afternoon, his own pen had been borrowed for about thirty seconds to fulfill a promise God made before Rome existed. There is something almost funny about it, if you let yourself laugh: the most powerful man alive, convinced he was managing an empire, was actually running an errand. I want you to sit with how little that emperor understood about what he was actually doing, because some of you are in the middle of your own decree right now, equally convinced you understand exactly what's happening to you.",
        "Even the road itself was part of the setup. Augustus is remembered, among other things, for the roads — a genuine engineering marvel, solid paved highways stitched across the empire so Rome could move its armies and its tax collectors efficiently from province to province. The same infrastructure built to extract money from conquered peoples is the same infrastructure a tired carpenter and his laboring wife walked down to reach the city of David on schedule. Caesar built the road to serve Caesar. God used the road to serve the promise. That is how providence usually operates — not by canceling the systems of this world, but by quietly commandeering them, using the very apparatus of an empire's ambition to deliver the one thing that empire could never have intended or understood. The decree that counted the world for taxes ended up, incidentally, counting the Son of God into the exact zip code prophecy required.",
        "So here's my real question for you today, the one I actually want you to sit with instead of nodding past: what decree has rearranged your life this year that you have only ever experienced as inconvenience? The company restructured, and you got moved to a department you didn't ask for. The lease fell through, and you ended up in a building you'd never have chosen. The court date landed on the one week you couldn't afford to lose. A diagnosis rewrote your whole calendar without consulting your plans for the year. None of those decrees had your name attached to any divine purpose when they arrived. Caesar's didn't either. He signed a tax form. God used it to write Christmas. You don't have to understand the decree to be standing exactly inside the plan it was quietly written to serve.",
        "That is the whole weight of this study, and I don't want you to leave it as a nice historical footnote about Roman bureaucracy. God does not need your cooperation to fulfill His word — He only needs your address to be reachable by whatever decree is already in motion. He moved an emperor who never prayed to Him, down a road that emperor built for his own glory, to count a woman the emperor never knew was carrying the most important baby in the history of the world, into the one small town seven centuries of prophecy had already reserved for exactly this night. If He can steer Caesar Augustus without Caesar Augustus ever noticing the hand on the river, He can steer the HR department, the embassy, the judge, the landlord, and the diagnosis currently rearranging your December. Stop waiting for the decree to feel holy before you trust that it might be. Some of the most important travel of your entire life is going to be booked by people who never once said your name in prayer.",
        "So on this Christmas Eve, hold both halves at once: a town too small for Caesar's attention was never too small for God's calendar, and a king who never bowed his knee to the God of Israel still bent his whole empire into position to deliver the Son of God to Bethlehem on schedule. Whatever decree is moving you right now — the one with no mercy in its wording, the one that didn't ask how you felt about the timing — may be the very channel God has already cut to get you exactly where a promise has been waiting for you long before you ever read it. Stop fighting the river. The King of kings was born because a king who didn't know Him signed exactly what heaven needed signed. In Jesus' name, amen."
      ]
    },
    {
      slug: "no-rest-for-the-sole-of-her-foot",
      poster: "/assets/posters/study/no-rest-for-the-sole-of-her-foot.jpg",
      posterAlt: "Bible study poster: a white dove with an olive leaf flies over grey floodwater at evening toward the lit window of a wooden ark, a coral sky low on the horizon.",
      title: "No Rest for the Sole of Her Foot",
      verses: [
        { ref: "Genesis 8:6-9", text: "And it came to pass at the end of forty days, that Noah opened the window of the ark which he had made: And he sent forth a raven, which went forth to and fro, until the waters were dried up from off the earth. Also he sent forth a dove from him, to see if the waters were abated from off the face of the ground; But the dove found no rest for the sole of her foot, and she returned unto him into the ark, for the waters were on the face of the whole earth: then he put forth his hand, and took her, and pulled her in unto him into the ark." },
        { ref: "Genesis 8:11-12", text: "And the dove came in to him in the evening; and, lo, in her mouth was an olive leaf pluckt off: so Noah knew that the waters were abated from off the earth. And he stayed yet other seven days; and sent forth the dove; which returned not again unto him any more." },
        { ref: "John 1:32", text: "And John bare record, saying, I saw the Spirit descending from heaven like a dove, and it abode upon him." }
      ],
      date: "December 23, 2026",
      excerpt: "After the flood, Noah opened the window and sent out a dove. She flew over a drowned world, found nowhere to land, and came back empty, and he reached out his hand and pulled her in. Some of you have spent this whole year looking for a place to put your feet down. The window is still open, and the hand is still out.",
      body: [
        "Some of you have been flying all year.",
        "Not on a plane. In your head. From one worry to the next, with nowhere to land. The new job that never felt like home. The relationship you hoped would be the place you could finally rest. The city you moved to. The church you tried for a few months. You landed on a lot of things this year, and every one of them moved under your feet.",
        "Now it's two days before Christmas, and you're tired in a way sleep doesn't fix. It's the tiredness of a bird that hasn't found a branch.",
        "I want to tell you about a dove.",
        "A Window After Forty Days",
        "\"And it came to pass at the end of forty days, that Noah opened the window of the ark which he had made\".",
        "The rain had stopped, but the world was still underwater. Inside the ark it was dark, loud, and smelled exactly the way you'd expect a floating zoo to smell after more than a month at sea. Noah had no idea how much of the world was left. All he had was a window.",
        "So he sent a raven first. Ravens are tough. They'll eat almost anything and perch on almost anything. The Bible says the raven \"went forth to and fro, until the waters were dried up\". Many readers think it never came back because it could settle on whatever was floating by. The text doesn't say exactly why. It just tells you the raven never needed the ark.",
        "Then Noah sent a dove.",
        "The Bird That Couldn't Land on Just Anything",
        "Doves are different. A dove lives on seed and needs a clean, dry place to set her feet. And there wasn't one.",
        "\"But the dove found no rest for the sole of her foot, and she returned unto him into the ark, for the waters were on the face of the whole earth\".",
        "Picture her. Wings burning. Grey water to the horizon in every direction. The tops of drowned trees just under the surface, close enough to see and too deep to stand on. She circles. She tries again. Nothing holds her.",
        "The Bible uses that picture again later. Moses warned a people who would one day be scattered among the nations: \"neither shall the sole of thy foot have rest\" (Deuteronomy 28:65). Jeremiah, weeping over Jerusalem, said of her, \"she findeth no rest\" (Lamentations 1:3). In Scripture, no rest for your feet is what life feels like far from home.",
        "Maybe that's your year. You tried to land, and nothing held.",
        "Here's what I need you to hear. The dove's restlessness wasn't a failure. It was her design doing its job. She was made for something cleaner than what the flood left behind. The fact that you can't settle for what's rotten isn't proof that something is wrong with you. It may be the most God-shaped thing about you.",
        "He Put Forth His Hand",
        "Now watch what she does. She doesn't keep flying until she drops into the water. She goes back to the one dry place she knows.",
        "And watch what Noah does. \"Then he put forth his hand, and took her, and pulled her in unto him into the ark.\"",
        "Three verbs. Put forth. Took. Pulled in.",
        "He didn't wait for her to find the window on her own. He didn't scold her for coming back with nothing. There's no line about how she should have tried harder. A worn-out bird flutters against the side of a boat, and a hand comes out of the window and brings her home.",
        "That's what refuge looks like. Not a place you have to break into. A hand that's already out the window.",
        "Some of you are coming back to God this Christmas empty-handed. You went out with big plans, and you're flying home with nothing in your beak. You're afraid He'll say, \"So where have you been?\" Read the verse again. He put forth His hand.",
        "An Olive Leaf at Evening",
        "Noah waited seven more days and let her go again. Then this: \"And the dove came in to him in the evening; and, lo, in her mouth was an olive leaf pluckt off\".",
        "In the evening. Not at sunrise. Late in the day, when you'd almost stopped watching the window. And she came back with something green.",
        "It was one leaf. It didn't prove the whole earth was dry. It proved that somewhere out there, something was growing again. \"So Noah knew that the waters were abated from off the earth.\"",
        "Some of you don't need a whole new life this week. You need an olive leaf. One green thing. A test result that's a little better. A text from your son. A small raise. A morning you didn't cry. Don't look down on a leaf because it isn't a forest. When God sends you a leaf, it means the water is going down.",
        "And notice when it came. Evening. Late in the day, late in the year, maybe late in life. December 23 is still on God's calendar.",
        "Then the last line: after seven more days she \"returned not again unto him any more.\" Not because she ran away. Because the earth finally had somewhere to land. The God who pulled her in also knew the day to send her out.",
        "The Dove Finally Rests",
        "Thousands of years later, at a river in Judea, a man named John watched the sky open over Jesus. And he said, \"I saw the Spirit descending from heaven like a dove, and it abode upon him.\"",
        "Abode. Stayed. Settled. Made its home.",
        "Do you see it? In Genesis, the dove flew over the whole world and found nowhere to rest. At the Jordan, heaven's dove found a place. It came down on Jesus and stayed.",
        "That's why the baby in the manger matters two days from now. He is where the presence of God finally lands and stays. And He's where you can land too. Every branch you tried this year moved under your feet. He won't.",
        "Where to Land This Week",
        "Stop calling your restlessness a flaw. You were never made to rest on what's rotten.",
        "Fly back. Whatever window you left by, go back to it: prayer, the Word, a church pew, a quiet corner of your bedroom. Even a sparrow found a home at God's altar: \"Yea, the sparrow hath found an house, and the swallow a nest for herself... even thine altars, O LORD of hosts\" (Psalm 84:3).",
        "Expect a hand, not a lecture. God pulls tired doves in.",
        "Look for the leaf. Write down one green thing God has shown you this month, and thank Him for it out loud.",
        "Don't despise the evening. A late answer is still an answer.",
        "Somebody Is Still Circling",
        "Somebody reading this is still out over the water. Your wings ache. You've tried every branch. And you're too proud, or too ashamed, to fly back with nothing.",
        "Hear me. The window is open. The hand is already out. And the God of Noah still says what He said through Hosea about His scattered people: \"and I will place them in their houses, saith the LORD.\"",
        "Come in from the water. There is rest for the sole of your foot, and His name is Jesus."
      ]
    },
    {
      slug: "his-name-is-john",
      poster: "/assets/posters/study/his-name-is-john.jpg",
      posterAlt: "Bible study poster: at first light on a Judean hillside, the priest Zacharias stands with both arms raised as golden dawn light bursts from him and a line of doves takes flight overhead, a writing tablet glowing faintly in the grass beside him. His Name Is John, Luke 1:64.",
      title: "His Name Is John",
      verses: [
        { ref: "Luke 1:18-20", text: "And Zacharias said unto the angel, Whereby shall I know this? for I am an old man, and my wife well stricken in years. And the angel answering said unto him, I am Gabriel, that stand in the presence of God; and am sent to speak unto thee, and to shew thee these glad tidings. And, behold, thou shalt be dumb, and not able to speak, until the day that these things shall be performed, because thou believest not my words, which shall be fulfilled in their season." },
        { ref: "Luke 1:62-64", text: "And they made signs to his father, how he would have him called. And he asked for a writing table, and wrote, saying, His name is John. And they marvelled all. And his mouth was opened immediately, and his tongue loosed, and he spake, and praised God." },
        { ref: "Luke 1:76-79", text: "And thou, child, shalt be called the prophet of the Highest: for thou shalt go before the face of the Lord to prepare his ways; To give knowledge of salvation unto his people by the remission of their sins, Through the tender mercy of our God; whereby the dayspring from on high hath visited us, To give light to them that sit in darkness and in the shadow of death, to guide our feet into the way of peace." }
      ],
      date: "December 23, 2026",
      excerpt: "A priest doubted an angel to his face and lost his voice for nine months — but the instant he agreed in writing with what God had already said, his tongue was loosed and his first words out were prophecy.",
      body: [
        "Somewhere outside Jerusalem, in the hill country of Judea, there lived a priest and his wife who were, in the Bible's own blunt words, \"well stricken in years\" — old enough that their neighbors had stopped bringing up grandchildren at dinner, old enough that Elisabeth had made peace with being called barren instead of just \"not yet.\" Then came the one week of Zacharias's whole career that actually mattered. Priests served in rotating divisions, and the lot to burn incense inside the Holy Place — not the courtyard, not the outer room, the actual sanctuary, alone, before the veil — came up maybe once in a lifetime, if it ever came up at all. It came up for Zacharias. And while the whole congregation prayed outside, not knowing a word of what was happening twenty feet away, an angel stepped out from beside the altar of incense, and the Bible records the single most consistent reaction in the whole book whenever heaven shows up uninvited: fear fell upon him. Every time. Shepherds, prophets, priests, soldiers — nobody in Scripture ever meets an angel and thinks, how lovely. They all assume it's the last thing they're going to see.",
        "Gabriel gets straight to it: your prayer is heard, your wife will bear a son, call him John, and he will be great in the sight of the Lord, filled with the Holy Ghost from his mother's womb, and he will turn many of the children of Israel to the Lord their God, going before Him in the spirit and power of Elijah. That's not a baby announcement. That's a job description for the man who would introduce the Messiah to Israel. And Zacharias — a priest, a man who had spent his entire adult life standing in the presence of a God he could not see, asking for exactly this — responds the way a lot of us respond when the thing we prayed for finally shows up wearing a strange face: \"Whereby shall I know this? for I am an old man, and my wife well stricken in years.\" Translation: prove it. He wanted a sign for the sign that was standing right in front of him.",
        "And Gabriel does not let that slide. \"I am Gabriel, that stand in the presence of God; and am sent to speak unto thee, and to shew thee these glad tidings.\" Read the weight in that sentence. Zacharias did not doubt a rumor. He did not doubt a stranger on the road. He doubted a named angel who identifies himself by his address — that stand in the presence of God — sent specifically, personally, to him. And then comes the sentence that turns a birth announcement into a doctrine: \"behold, thou shalt be dumb, and not able to speak, until the day that these things shall be performed, because thou believest not my words, which shall be fulfilled in their season.\" Notice what God does not do. He does not cancel the promise. The promise gets fulfilled whether Zacharias believes it or not — which shall be fulfilled in their season, regardless of his opinion about it. What gets shut down is not the plan. It's the mouth that argued with the plan.",
        "Here's my real question for you today: how many promises have you already talked yourself out of before God even finished giving them to you? Zacharias is not a villain in this story. He is every believer who has prayed so long for a thing that when the answer finally walks through the door, the first word out of their mouth is a cross-examination instead of an amen. Unbelief rarely sounds like outright denial. It usually sounds exactly like Zacharias — reasonable, polite, well-informed about your own limitations. \"I am an old man.\" \"My wife is stricken in years.\" \"You don't know my situation.\" All true. All completely beside the point, because the angel wasn't asking him to evaluate the biology. He was asking him to believe the Word. And when your mouth keeps answering God's promises with your own math, don't be surprised if heaven eventually just lets you keep your math and takes back the microphone for a season.",
        "So for the better part of a year, the man goes home and lives it. Elisabeth conceives and hides herself five months rejoicing in secret, and somewhere in that house is a priest of the order of Abia who used to lead the congregation in prayer and benediction and now cannot say a single word out loud — not to his wife, not to his neighbors, not even over his own meals. I want you to sit with how strange that household must have been. A trained speaker, a man whose whole vocation was blessing people with his mouth, reduced to writing tablets and hand signals for nine straight months while the most important pregnancy in his family's history grew in complete silence next door. If you've ever wondered whether God can accomplish something enormous in your life during a season where you feel completely unable to speak about it, explain it, or defend it to anybody — Zacharias is your proof text. The promise was growing exactly on schedule while the promiser couldn't say a word.",
        "Then comes the eighth day, the day of circumcision, and with it the most family-WhatsApp-group moment in the whole Gospel of Luke. The neighbors and cousins gather, as was the custom, to name the child — and they all assume he'll be Zacharias Jr., because that's what you do, that's tradition, that's what everybody expects. Elisabeth breaks the pattern first: \"Not so; but he shall be called John.\" And the room does what rooms always do when a woman says something that contradicts the family's assumptions — they argue with her. \"There is none of thy kindred that is called by this name.\" Nobody in your bloodline is named that. Who are you to rename the family line. So, having overruled the mother, they go around her straight to the one man in the room who can't even argue back: they make signs to his father, how he would have him called.",
        "And Zacharias asks for a writing table. No committee. No vote. No nine-month backlog of opinions finally getting aired. He writes one sentence: \"His name is John.\" Four words that overrule an entire neighborhood's expectations, and he didn't need his voice to do it — he only needed to agree, in ink, with what the angel had already said in the temple months before anyone else in that house had heard a syllable of it. \"And they marvelled all.\" And then watch the very next clause, because this is the whole sermon in one verse: \"And his mouth was opened immediately, and his tongue loosed, and he spake, and praised God.\" Not opened by nine months finally running out. Not opened because enough time had passed to earn it back. Opened the instant he agreed in writing with what God had already said. His tongue wasn't loosed by the calendar. It was loosed by agreement. The exact thing that had shut his mouth — unbelief — was the exact opposite of the thing that opened it: obedient agreement with what God already spoke. Paul would later write that with the heart man believes, and with the mouth confession is made. Zacharias is Exhibit A for the order those two things come in. Belief first. Agreement in writing if you have to. The voice follows.",
        "And look at what he does with his voice the second he gets it back, because it tells you something about what nine months of forced silence had actually built in him. He doesn't spend his first sentence complaining about the year he lost. He doesn't demand an apology from Gabriel. \"He spake, and praised God\" — and then he looks at his eight-day-old son and prophesies over him with a precision that no amount of ordinary preaching could have produced: \"And thou, child, shalt be called the prophet of the Highest: for thou shalt go before the face of the Lord to prepare his ways; To give knowledge of salvation unto his people by the remission of their sins, Through the tender mercy of our God; whereby the dayspring from on high hath visited us, To give light to them that sit in darkness and in the shadow of death, to guide our feet into the way of peace.\" Nine months of nobody hearing a word from Zacharias, and the first full speech out of him is one of the sharpest pieces of prophecy in the New Testament. Some people get their voice back and waste it relitigating who wronged them. Zacharias got his voice back and used it to name the dayspring.",
        "So hear this plainly, because some of you reading this have been quiet a long time — not cursed, not forgotten, just in a season where your own unbelief said something it shouldn't have, and heaven, in mercy, let your mouth catch up to your faith instead of letting your mouth keep running ahead of it. If God could let a trained priest go nine months without preaching one sermon, your two-year silence is not a crisis to Him. It's a construction site. Stop asking God for a sign to go with the sign He already gave you. Stop letting your neighbors, your family, your own track record talk you out of the name God already spoke over your situation. Ask for the writing table instead. Put it in ink before you ever feel ready to say it out loud: this sickness is leaving. This marriage is healing. This business is coming back. This child is coming home. Write what God said, agree with it on paper if your voice hasn't caught up yet, and watch how fast heaven loosens what unbelief bound. His name is John. Write it down. Your tongue is next."
      ]
    },
    {
      slug: "hid-in-the-house-of-the-lord",
      poster: "/assets/posters/study/hid-in-the-house-of-the-lord.jpg",
      posterAlt: "Bible study poster: a cedar temple chamber at night, a single bronze lamp burning beside a stone ledge where a small gold crown waits in the dark.",
      title: "Hid in the House of the LORD",
      verses: [
        { ref: "2 Kings 11:2", text: "But Jehosheba, the daughter of king Joram, sister of Ahaziah, took Joash the son of Ahaziah, and stole him from among the king's sons which were slain; and they hid him, even him and his nurse, in the bedchamber from Athaliah, so that he was not slain." },
        { ref: "2 Kings 11:3", text: "And he was with her hid in the house of the LORD six years. And Athaliah did reign over the land." },
        { ref: "2 Kings 11:12", text: "And he brought forth the king's son, and put the crown upon him, and gave him the testimony; and they made him king, and anointed him; and they clapped their hands, and said, God save the king." },
        { ref: "Isaiah 49:2", text: "And he hath made my mouth like a sharp sword; in the shadow of his hand hath he hid me, and made me a polished shaft; in his quiver hath he hid me;" }
      ],
      date: "December 22, 2026",
      excerpt: "One night in Jerusalem, a queen tried to wipe out the whole royal line of David, and the promise of a Messiah came down to one baby boy. His aunt stole him out of the room of death and hid him in the house of the LORD for six years. Hidden is not the same as forgotten. Sometimes it is how God keeps the crown safe until the seventh year.",
      body: [
        "Some of you have disappeared this year.",
        "Not on purpose. You just went quiet. You stopped posting. You stopped going to the things you used to go to. You took the night shift, or the smaller apartment, or the job nobody asks about at dinner. You moved back in with your parents at thirty-four. You spent the year in treatment, or in court, or in the back room of somebody else's business, doing good work with no name on it.",
        "And somewhere along the way a thought moved in and unpacked its bags: \"Everybody has forgotten me. Maybe God has too.\"",
        "I want to tell you about a baby who spent six years in a back room. Because the Bible doesn't say he was forgotten. It says he was hid.",
        "The Worst Night in the Palace",
        "The story opens with one of the darkest sentences in the Old Testament: \"And when Athaliah the mother of Ahaziah saw that her son was dead, she arose and destroyed all the seed royal.\"",
        "Read it slowly. Her son, the king, has just been killed. And her first move is not to grieve. It's to grab the throne. To do that, she has to get rid of everyone with a better claim to it. And the people with a better claim are her own grandchildren.",
        "Athaliah was Ahab's daughter, raised in the palace of Israel's most wicked king, and she brought that house's taste for power south to Jerusalem. That night she wasn't only killing princes. She was trying to kill a promise.",
        "Because God had sworn to David that his throne would not end. Just three chapters earlier the Bible says the LORD spared Judah \"as he promised him to give him alway a light, and to his children\" (2 Kings 8:19). A light. A lamp burning in David's house, generation after generation, until the King of kings would come from it.",
        "On this night, that lamp was down to one flame. One little boy, probably not yet walking. If he died, the line of David died with him, and with it the line that would one day run to Bethlehem.",
        "That's how close it got. The whole Christmas story hung on one baby, in one room, on one terrible night.",
        "The Aunt Nobody Preaches About",
        "Then comes the word every hurting person needs to learn to look for. \"But.\"",
        "\"But Jehosheba, the daughter of king Joram, sister of Ahaziah, took Joash the son of Ahaziah, and stole him from among the king's sons which were slain\".",
        "Stole him. That's the Bible's own word. While the killing was going on, while the bodies of his cousins were still being counted, an aunt walked into that room and walked out with a baby in her arms. She grabbed his nurse too, and hid them both in a bedchamber, \"so that he was not slain.\"",
        "Chronicles tells us one more thing about her: she was \"the wife of Jehoiada the priest\" (2 Chronicles 22:11). Think about that. The palace had a murderer on the throne, and God had already placed a woman in the family who was married to the man with the keys to the temple.",
        "God's rescue was in position before the danger arrived.",
        "You may never know her name, but you have had a Jehosheba. The teacher who noticed. The neighbour who called at the right time. The nurse who stayed late. The stranger who paid for your groceries. The friend who drove you to the hospital and didn't ask questions. God hides people inside people. And sometimes the one He's placed to carry you out of the worst room of your life is the one nobody else would think to thank.",
        "Six Years in the Back Room",
        "Now here's the verse I want you to live in today: \"And he was with her hid in the house of the LORD six years. And Athaliah did reign over the land.\"",
        "Two sentences. Two thrones.",
        "In the first sentence, the rightful king is hiding in a back room of the temple, learning to walk on cold stone floors, falling asleep to the sound of the priests singing. In the second sentence, the wrong person is wearing the crown, giving the orders, signing the papers, sitting in the big chair.",
        "Some of you have been living in that verse for a while. Something wrong is reigning over your land. A diagnosis. A debt. A boss who takes credit for your work. An addiction in someone you love. A divorce settlement. And the real you, the one God promised to raise up, feels like it's been stuck in a back room for years.",
        "Here's what that verse is telling you. Athaliah reigned. But Athaliah never found him.",
        "She had the palace, the army and six whole years, and she couldn't find one little boy who was living in the most obvious building in Jerusalem. Why? Because he wasn't just hidden from her. He was hidden in the house of the LORD. Isaiah would later put words to it: \"in the shadow of his hand hath he hid me, and made me a polished shaft; in his quiver hath he hid me\".",
        "An arrow in a quiver isn't lost. It's kept. It's being polished in the dark for a day when it will be pulled out and sent.",
        "Those six years were not wasted on Joash either. The Bible says he did right \"all his days wherein Jehoiada the priest instructed him\" (2 Kings 12:2). He grew up inside the sound of worship. He learned the law before he learned politics. The hidden years were a school.",
        "Your hidden season may be the same. God is not ignoring you in the back room. He's raising you there.",
        "The Seventh Year",
        "Then the story turns on three words: \"And the seventh year\".",
        "Jehoiada calls in the captains and the guards, makes them swear an oath in the house of the LORD, \"and shewed them the king's son.\" You can almost hear the room go silent. Soldiers who thought David's line was finished are looking at a seven-year-old boy who is very much alive.",
        "And then there's a detail I love. To arm the guards around the boy, the priest hands out \"king David's spears and shields, that were in the temple of the LORD\" (2 Kings 11:10). Old weapons. Old promises. They had been hanging on the temple wall for generations, and on the day of the crowning they were taken down and put back to work.",
        "God's old promises over your life are not decorations. They are weapons waiting for their day.",
        "\"And he brought forth the king's son, and put the crown upon him, and gave him the testimony; and they made him king, and anointed him; and they clapped their hands, and said, God save the king.\"",
        "Six years of hiding. One morning of crowning. And the Bible adds a line that should make every tired heart breathe out: \"the city was in quiet\" (2 Kings 11:20).",
        "The Same Story at Christmas",
        "Hundreds of years later, it happened again.",
        "Another baby from David's line. Another ruler on the throne who would kill children to keep his crown. And once again, God hid the boy. An angel woke Joseph in the night: \"Arise, and take the young child and his mother, and flee into Egypt, and be thou there until I bring thee word: for Herod will seek the young child to destroy him\" (Matthew 2:13).",
        "Jesus spent His earliest years hidden in Egypt, and almost thirty years after that hidden in a carpenter's shop in a town people joked about. The King of kings knows what a hidden season feels like from the inside. And He was not forgotten for one day of it.",
        "The lamp of David didn't go out in Athaliah's palace, and it didn't go out in Herod's Bethlehem. It won't go out in your back room either.",
        "What to Do While You're Hidden",
        "Stop reading hidden as forgotten. Joash was the most protected child in Jerusalem, and he was also the one nobody saw.",
        "Look for your Jehosheba. Thank the person God used to carry you out. If you can, tell them this week.",
        "Stay close to the house of the LORD. Joash was hidden in the temple, not in a cave in the hills. Keep praying, keep reading, keep showing up to worship, even when it feels small.",
        "Let the hidden years be school. Learn what you'll need on the day you're shown.",
        "Don't fight Athaliah for the crown. She had the throne for six years and lost it in one morning. God set the date. You don't have to force it.",
        "Take down the old promises. The word God spoke over you years ago is still hanging on the wall. Say it out loud again.",
        "The Seventh Year Is Coming",
        "Somebody reading this has been in the back room a long time. You've watched the wrong things reign. You've heard the singing through the wall and wondered if your name would ever be called.",
        "Hear me. The God who hid a baby in His own house for six years has not lost track of you. He knows which room you're in. He knows how long you've been there. And He has already written the words \"and the seventh year\" over your story.",
        "You are not forgotten. You are hidden in the shadow of His hand. And hidden things in God's house have a way of coming out wearing a crown."
      ]
    },
    {
      slug: "let-it-alone-this-year-also",
      poster: "/assets/posters/study/let-it-alone-this-year-also.jpg",
      posterAlt: "Bible study poster: on a sunlit terraced hillside vineyard at golden hour, a kneeling vinedresser silhouette digs a mattock into the terracotta soil around a sparse, fruitless fig tree while a second silhouette stands at a distance with arms folded, warm amber and sage-green light washing the terraces. Let It Alone This Year Also, Luke 13:6-9.",
      title: "Let It Alone This Year Also",
      verses: [
        { ref: "Luke 13:1-5", text: "There were present at that season some that told him of the Galilaeans, whose blood Pilate had mingled with their sacrifices. And Jesus answering said unto them, Suppose ye that these Galilaeans were sinners above all the Galilaeans, because they suffered such things? I tell you, Nay: but, except ye repent, ye shall all likewise perish. Or those eighteen, upon whom the tower in Siloam fell, and slew them, think ye that they were sinners above all men that dwelt in Jerusalem? I tell you, Nay: but, except ye repent, ye shall all likewise perish." },
        { ref: "Luke 13:6-9", text: "He spake also this parable; A certain man had a fig tree planted in his vineyard; and he came and sought fruit thereon, and found none. Then said he unto the dresser of his vineyard, Behold, these three years I come seeking fruit on this fig tree, and find none: cut it down; why cumbereth it the ground? And he answering said unto him, Lord, let it alone this year also, till I shall dig about it, and dung it: And if it bear fruit, well: and if not, then after that thou shalt cut it down." },
        { ref: "2 Peter 3:9", text: "The Lord is not slack concerning his promise, as some men count slackness; but is longsuffering to us-ward, not willing that any should perish, but that all should come to repentance." }
      ],
      date: "December 22, 2026",
      excerpt: "Jesus answered two headline tragedies with a parable about a fig tree that hadn't produced in three straight years — and the mercy it got wasn't a pardon, it was a shovel and a wheelbarrow of manure.",
      body: [
        "Somebody walks up to Jesus with breaking news, the way somebody always does, and the news is horrific: Pilate had murdered a group of Galilean worshippers right in the middle of their own temple sacrifice, so that their blood literally mixed with the blood of the animals they were offering. In the same breath, somebody else brings up the other story everyone in Jerusalem was already talking about — eighteen people crushed when a tower by the pool of Siloam collapsed on them, no villain, no soldier, no motive, just bad construction and worse timing. Two tragedies, two totally different causes — one a tyrant's cruelty, one a dead building's failure — and the crowd brings Jesus both of them fishing for the same answer. They want Him to tell them why. More precisely, they want Him to tell them why it was those people and not these people, because that question, asked just right, lets you walk away feeling a little safer than you were five minutes ago. Here's my real question for you today: when the news breaks, are you actually grieving, or are you running the same math everyone in that crowd was running — looking for the detail that proves it couldn't happen to you?",
        "Jesus refuses the bait, twice, in nearly identical sentences, which tells you He wants you to notice the repetition. \"Suppose ye that these Galilaeans were sinners above all the Galilaeans, because they suffered such things? I tell you, Nay.\" And then, word for word the same structure applied to the tower: \"think ye that they were sinners above all men that dwelt in Jerusalem? I tell you, Nay.\" Twice He says no to the idea that tragedy is a scoreboard of relative sinfulness, and twice He follows the no with the same hard left turn: \"but, except ye repent, ye shall all likewise perish.\" Notice what He does not do. He does not defend Pilate. He does not explain the engineering failure at Siloam. He does not offer a single word of commentary on why those eighteen people and not eighteen others. He takes a question about somebody else's tragedy and turns it, without apology, into a question about your own readiness. Every headline is an appointment you didn't schedule, reminding you that your own clock is still running.",
        "\"He spake also this parable\" — and that little word \"also\" is doing more theological work than most commentaries give it credit for, because it tells you the parable isn't a change of subject. It's the same sermon, told a second way, in case the first way didn't land. \"A certain man had a fig tree planted in his vineyard; and he came and sought fruit thereon, and found none.\" Notice the placement first: a fig tree, planted inside a vineyard, which was not standard horticulture — you don't normally tuck a fig tree into a grape operation unless somebody specifically wanted it there, specifically made room for it, specifically expected something from it. This was not a tree that wandered in on its own. It was planted on purpose, in a prime spot, by an owner with real expectations. And then comes the detail most readers skate right past: \"these three years I come seeking fruit on this fig tree, and find none.\" Under the law this owner would have known by heart, a new fruit tree's first three years of fruit were forbidden to eat — uncircumcised, the text calls it — the fourth year's fruit belonged entirely to the Lord, and only in the fifth year could the owner finally eat from it himself. Which means this owner has already done everything right, for years, before he ever started counting. He kept the whole law. He waited his turn. He is not an impatient man demanding an unfair harvest. He is a patient man who followed every rule and still has nothing three years running to show for it.",
        "\"Cut it down; why cumbereth it the ground?\" Sit with that verb for a second, because it is sharper than it sounds in English. The tree is not simply failing to help. It is actively taking up the one thing every other plant in that vineyard needed to live — soil, water, root space, the dresser's attention — while giving nothing back in return. A fruit tree that bears no fruit is not a neutral tree quietly minding its own business. It is a tree that has been, for three straight years, consuming resources that a fruitful tree could have used instead. That is the part of this parable we like to skip, because it's uncomfortable: your own fruitlessness was never a victimless condition. Somewhere, some soil, some sunlight, some portion of somebody's attention that could have fed something that actually produced has been quietly spent keeping you standing instead. Barrenness has a bill, and other things in the vineyard have been paying it.",
        "And here is where the parable stops being a warning and becomes something closer to a love letter. The dresser does not argue the owner's math. He does not say the tree deserves another chance, does not claim it's actually fine, does not ask for an open-ended extension with no terms attached. He asks for one specific year, with one specific plan: \"Lord, let it alone this year also, till I shall dig about it, and dung it.\" Two verbs, and neither of them is gentle. Digging around a fig tree's roots in that soil meant breaking up ground that had gone hard and compacted, cutting through the very dirt the roots had gotten comfortable sitting in, disturbing the one thing in the tree's world that had never once been disturbed. And \"dung it\" means exactly what it sounds like — raw manure, worked into the ground by hand, the least glamorous substance in the ancient world, applied directly to the roots of something the owner was ready to destroy. Here is the whole sermon in one sentence: the mercy this tree received was not a pause. It was an intervention, and it was not pleasant. If you are still standing after a season that nearly finished you, go back and look honestly at what got dug up in you and what got spread around your roots that didn't smell like blessing at the time. Some of what you called a setback this year was the dresser, on his knees, in the dirt, working for your fruit before anybody signed off on cutting you down.",
        "But don't soften the ending into something it isn't, because the text won't let you: \"And if it bear fruit, well: and if not, then after that thou shalt cut it down.\" The dresser never asks for forever. He asks for one dated, specific, honest extension, and he names the deadline out loud in the same breath he asks for the mercy. That is not a technicality — that is the whole difference between grace and permission. Grace that never requires anything and never ends stops being grace at all; it becomes an excuse with better branding. The dresser's intercession is real, costly, and generous, and it still has a next inspection written into it. God's patience with you has never meant God has forgotten there's a harvest due.",
        "Centuries after this parable, Peter would write the doctrine plainly to a church getting restless about a Christ who hadn't returned yet to settle every score: \"The Lord is not slack concerning his promise, as some men count slackness; but is longsuffering to us-ward, not willing that any should perish, but that all should come to repentance.\" Read that next to the parable and watch the two pictures snap into focus as one. Peter's audience wanted the axe to fall immediately, on somebody else's account, the same way the crowd in Luke 13 wanted Pilate's victims and the tower's victims to be guiltier than themselves. God's answer in both places is the same unglamorous mercy: not slackness, not forgetfulness, not indifference — a Dresser still on His knees in the dirt around every unfruitful life He has not yet given up on, buying time with real work instead of empty delay.",
        "Here's my real question for you today, because we have nine days left on this year's calendar and I want you to actually sit in the discomfort of it instead of skimming past it the way you skimmed past the fig tree's three silent years: has this past year been your \"let it alone this year also\"? And if it has — if you are standing here on December the twenty-second having survived the digging and the dunging, having survived the correction, the loss, the door that slammed, the friend who finally told you the truth you didn't ask for — what have you actually produced with the extra season you were given? An extension is not a trophy. It was never issued so you could coast quietly to the next inspection looking exactly like you looked at the last one. The owner is coming back. He was always coming back. The only question this parable leaves open is what he finds when he does.",
        "So hear the whole study the way it was meant to land: two tragedies that weren't about who deserved what, and one parable that was never really about a tree. The axe has not swung yet. The soil around your roots has already been broken up on purpose, and whatever got spread on you that smelled like manure may yet turn out to be exactly what made this the year you finally bore something real. There is still time to let it count. Produce the fruit the Dresser has been digging for. Don't let another year close the way this one almost did. In Jesus' name, amen."
      ]
    },
    {
      slug: "thou-wicked-and-slothful-servant",
      poster: "/assets/posters/study/thou-wicked-and-slothful-servant.jpg",
      posterAlt: "Bible study poster: under a rising moon and a deep indigo dusk sky, a lone silhouette kneels on a desert mound raising a shovel over a half-buried glowing coin pouch, a lit marketplace glimmers far on one horizon and a departing camel caravan recedes toward the other. Thou Wicked and Slothful Servant, Matthew 25:14-30.",
      title: "Thou Wicked and Slothful Servant",
      verses: [
        { ref: "Matthew 25:14-18", text: "For the kingdom of heaven is as a man travelling into a far country, who called his own servants, and delivered unto them his goods. And unto one he gave five talents, to another two, and to another one; to every man according to his several ability; and straightway took his journey. Then he that had received the five talents went and traded with the same, and made them other five talents. And likewise he that had received two, he also gained other two. But he that had received one went and digged in the earth, and hid his lord's money." },
        { ref: "Matthew 25:24-29", text: "Then he which had received the one talent came and said, Lord, I knew thee that thou art an hard man, reaping where thou hast not sown, and gathering where thou hast not strawed: And I was afraid, and went and hid thy talent in the earth: lo, there thou hast that is thine. His lord answered and said unto him, Thou wicked and slothful servant, thou knewest that I reap where I sowed not, and gather where I have not strawed: Thou oughtest therefore to have put my money to the exchangers, and then at my coming I should have received mine own with usury. Take therefore the talent from him, and give it unto him which hath ten talents. For unto every one that hath shall be given, and he shall have abundance: but from him that hath not shall be taken away even that which he hath." },
        { ref: "1 Peter 4:10", text: "As every man hath received the gift, even so minister the same one to another, as good stewards of the manifold grace of God." }
      ],
      date: "December 21, 2026",
      excerpt: "The one-talent servant never lost a cent of his master's money — he buried it, kept it perfectly safe, and found out at the reckoning that safe was never the assignment.",
      body: [
        "Somewhere around the sixteenth century, the word \"talent\" quietly changed jobs. In Jesus' story it's a unit of weight — silver or gold so heavy that one talent equaled roughly twenty years of a day-laborer's wages, which means the servant who got five talents was handed what today would be a small fortune, not a gold star on a chart. By the time English translators and then several centuries of preachers got through with it, \"talent\" had drifted into meaning your gift for the tambourine, your knack for watercolors, your decent singing voice. That drift did real damage. It shrank a parable about managing a fortune you did not earn into a pep talk about not hiding your light under a bushel. I need you to forget the pep talk for the next few minutes, because Jesus was not talking about your hobbies. He was talking about everything that was ever placed into your hands that you did not create and do not own.",
        "Here is the scene, plainly. A man is leaving the country, maybe for a long time — nobody tells the servants when he's coming back — and before he goes he calls three of them and hands each a staggering sum of someone else's money. Not equal amounts. Five talents to one, two to another, one to the last, \"to every man according to his several ability.\" Sit in that detail before you rush past it, because it offends something in us. We would prefer God hand out identical portions so nobody has grounds for comparison. He doesn't. He grades the gift to the carrier, not the carrier to some average out there. And here's my real question for you today: have you spent more energy measuring your one talent against somebody else's five than you have spent doing a single thing with the one you were actually given?",
        "Two of the three servants do not hold a meeting about it. They do not form a committee to study market conditions in a far country whose owner might not even come back. Verse sixteen says the first one \"went and traded with the same,\" and the word behind \"straightway\" means immediately, same day, no delay. No waiting for permission that had already been given at the moment the money touched his hand. No waiting for a feeling of readiness that was never coming. He and the second servant both doubled what they were given, and Scripture gives their obedience exactly one sentence each — because faithfulness that starts the day it's entrusted rarely needs a paragraph to explain itself. It's usually the stalling that needs the paragraph.",
        "The third servant needed an entire paragraph, and it is the most quietly devastating speech in the whole parable. He does not simply say, \"I was scared, so I buried it.\" He builds a doctrine first: \"I knew thee that thou art an hard man, reaping where thou hast not sown, and gathering where thou hast not strawed.\" Notice the order of operations. He doesn't start with his own fear. He starts by putting the master on trial, in absentia, for a character flaw the master never once displayed in the story — because plain disobedience sounds indefensible said out loud, but disobedience dressed up as a correct opinion about a harsh God can sound almost responsible. I have heard this same speech in a hundred different outfits: \"God doesn't really bless people like me,\" \"I'd rather not step out than step out and fail Him,\" \"I'm just being a good steward by not risking it.\" Every excuse for sitting on what you were given eventually needs to recruit a theology to back it up, and it is almost always a theology that quietly slanders the Giver.",
        "Watch how the master answers him, because he doesn't even argue the theology. He takes the servant's own accusation and turns it into the very reason the man had no excuse: \"Thou wicked and slothful servant, thou knewest that I reap where I sowed not, and gather where I have not strawed... thou oughtest therefore to have put my money to the exchangers.\" Read that bar again, because it is almost comically low. The master is not demanding the one-talent servant triple his money in some risky venture. He is saying: you could have walked three streets over and handed it to a banker for safekeeping interest, and I would have called that faithful. This man was not condemned for failing an ambitious assignment. He was condemned for refusing the easiest possible one, because fear had convinced him that doing absolutely nothing was the one truly safe option on the table.",
        "\"For unto every one that hath shall be given, and he shall have abundance: but from him that hath not shall be taken away even that which he hath.\" That line sounds like a riddle until you notice all three servants \"had\" something at the start — the difference by the end is what each one did with what he had. The two who put their talents to work are described as men with abundance. The one who buried his is described, astonishingly, as a man who \"hath not,\" even though his talent is still down there in the dirt exactly where he left it, untouched, unscratched, perfectly preserved. Here is the whole sermon in one sentence: buried money is not saved money. It is lost money with a known address. Whatever you have buried out of fear this year is not safely stored. It is simply misplaced somewhere you happen to remember.",
        "Peter picks up this exact architecture years later and widens it past money into everything: \"As every man hath received the gift, even so minister the same one to another, as good stewards of the manifold grace of God.\" He is writing to believers scattered across five Roman provinces, some of them already catching real persecution for their faith — people with every reasonable excuse to bury what they'd been given until the climate improved. Peter doesn't tell them to wait for safer conditions. He tells them the gift was never issued for storage. A steward, by definition, manages someone else's property for someone else's benefit, on a timetable the steward does not control. That is not a job description for the specially gifted few. That is the job description for every believer reading this sentence.",
        "We have ten days left in this year, and I promise you some of you have an unopened gift buried in the backyard of 2026 — a call you keep explaining away with good theology, a relationship you keep postponing repair on, a business, a book, a ministry, an apology, an obedience you keep telling yourself you're protecting by not touching it. You have convinced yourself this is wisdom. The parable calls it by its real name: wickedness wearing the costume of caution. The master was never going to be impressed by what you preserved. He is coming back for what you multiplied, and the digging has to happen before the reckoning does, not after.",
        "Here is the detail that should undo any fear still holding you back from digging: the master said the identical sentence to the five-talent servant and the two-talent servant. Not \"well done\" to the big number and \"adequate\" to the small one. \"Well done, good and faithful servant\" — word for word, to both of them — because the commendation was never sized to the sum, it was sized to the faithfulness. You do not need five talents' worth of courage to hear those words. You need a one-talent willingness to stop digging holes and start taking risks with what is already in your hand. Go dig it up today, whatever it is. Put it to work before the year, and the account, close. And when you finally hear that sentence, let it be because you traded, not because you preserved. In Jesus' name, amen."
      ]
    },
    {
      slug: "they-went-home-another-way",
      poster: "/assets/posters/study/they-went-home-another-way.jpg",
      posterAlt: "Bible study poster: under a radiant star pouring a shaft of gold light onto a small glowing house on a dark desert ridge, a line of camel and traveler silhouettes crosses the dunes toward it in the dusk. They Went Home Another Way, Numbers 24:17 and Matthew 2:1-12.",
      title: "They Went Home Another Way",
      verses: [
        { ref: "Numbers 24:17", text: "I shall see him, but not now: I shall behold him, but not nigh: there shall come a Star out of Jacob, and a Sceptre shall rise out of Israel, and shall smite the corners of Moab, and destroy all the children of Sheth." },
        { ref: "Matthew 2:1-12", text: "Now when Jesus was born in Bethlehem of Judaea in the days of Herod the king, behold, there came wise men from the east to Jerusalem, Saying, Where is he that is born King of the Jews? for we have seen his star in the east, and are come to worship him. When Herod the king had heard these things, he was troubled, and all Jerusalem with him. And when he had gathered all the chief priests and scribes of the people together, he demanded of them where Christ should be born. And they said unto him, In Bethlehem of Judaea: for thus it is written by the prophet, And thou Bethlehem, in the land of Juda, art not the least among the princes of Juda: for out of thee shall come a Governor, that shall rule my people Israel. Then Herod, when he had privily called the wise men, enquired of them diligently what time the star appeared. And he sent them to Bethlehem, and said, Go and search diligently for the young child; and when ye have found him, bring me word again, that I may come and worship him also. When they had heard the king, they departed; and, lo, the star, which they saw in the east, went before them, till it came and stood over where the young child was. When they saw the star, they rejoiced with exceeding great joy. And when they were come into the house, they saw the young child with Mary his mother, and fell down, and worshipped him: and when they had opened their treasures, they presented unto him gifts; gold, and frankincense, and myrrh. And being warned of God in a dream that they should not return to Herod, they departed into their own country another way." },
        { ref: "Isaiah 60:1-3", text: "Arise, shine; for thy light is come, and the glory of the LORD is risen upon thee. For, behold, the darkness shall cover the earth, and gross darkness the people: but the LORD shall arise upon thee, and his glory shall be seen upon thee. And the Gentiles shall come to thy light, and kings to the brightness of thy rising." }
      ],
      date: "December 20, 2026",
      excerpt: "Wise men followed a star across a desert for years to find a toddler in a rented house, not a king on a throne — and the moment they finally bowed, heaven gave them one more instruction: go home, but never the way you came.",
      body: [
        "Nobody in this story is actually a king, and only tradition ever said there were three of them. Matthew doesn't count them and doesn't crown them — he just calls them magoi, a word that meant something closer to court astrologer-priest than royalty: men trained in Babylon or Persia to read the sky the way your pastor reads a text, men from the same region Daniel had once run an entire department of four hundred years earlier. Which means these were not wandering tourists who happened to glance up one night and feel spiritual. These were professionals, from a guild with a long institutional memory, and something in their own archives told them a particular star meant a particular king had been born in a particular, unglamorous province of Rome. Here's my real question for you today, before we go one verse further: have you ever stopped to consider that God might be speaking to you right now in the one language you already know fluently — your trade, your training, your actual expertise — long before He ever hands you a verse?",
        "That language didn't start with a telescope. It started with a very reluctant pagan prophet named Balaam, hired by a frightened king to curse Israel and unable to get a curse out of his own mouth no matter how many altars he built. Four separate times he opened his mouth to curse and blessing came out instead, and buried in the last of those oracles is this: \"I shall see him, but not now: I shall behold him, but not nigh: there shall come a Star out of Jacob, and a Sceptre shall rise out of Israel.\" A star and a scepter, a sign in the sky and a king on the ground, spoken by a man from the same eastern guild the magi would belong to a thousand years later. I can't prove Balaam's oracle is the literal file the magi were working from, and plenty of godly scholars would stop short of that claim too — but somebody in that part of the world kept telling that story long enough and faithfully enough that it was still live tradition when a star finally did something worth noticing. God planted that seed a thousand years before anyone would need to harvest it. Write that down, because some of you are praying for a harvest on a seed you don't even remember planting, and heaven has a longer memory than you do.",
        "Watch where the information actually lands first, because the order is almost comic. The magi show up in Jerusalem — not Bethlehem, Jerusalem, the obvious wrong guess, the capital, because even foreigners assume a king gets born near a throne — and ask one simple question: \"Where is he that is born King of the Jews?\" And Matthew tells you the reaction in one sentence that ought to stop you cold: \"When Herod the king had heard these things, he was troubled, and all Jerusalem with him.\" Troubled. Not curious. Not hopeful. Troubled — the whole capital, the city that had been praying for Messiah in its liturgy for centuries, hears that He might have actually arrived and reacts like a bomb threat. Meanwhile the men who traveled the farthest, who had the least religious stake in a Jewish king, who worshipped under a completely different sky their whole lives, are the only characters in the chapter who are glad about the news. Proximity to the promise has never been the same thing as readiness for it.",
        "Herod does the one competent thing he does in this whole account: he calls a Bible study. He gathers the chief priests and scribes and asks them where the Christ should be born, and they answer instantly, correctly, with chapter and verse — Bethlehem of Judaea, they say, because the prophet wrote it down generations earlier. These men could recite the geography of the Messiah with their eyes closed. And not one of them saddles a donkey. Bethlehem is a two-hour walk from Jerusalem — closer than some of you drive to church on a Sunday — and the men who had the Scripture memorized let a caravan of foreign astrologers go check it out instead. That is the most quietly terrifying verse in the whole chapter, and it is worth sitting in the discomfort of it: you can have the right doctrine, the right proof text, the right answer ready for anyone who asks, and still never once get up and go see for yourself. Information is not the same thing as encounter. Some of you have known the right answer about Jesus since you were seven years old and you still haven't gone to Bethlehem.",
        "So Herod sends the magi off with a lie dressed as devotion — \"bring me word again, that I may come and worship him also,\" he says, the single most dishonest sentence in the chapter — and the star that had apparently gone quiet for a season picks back up the moment they leave Jerusalem and head toward the little town the Scriptures named: \"lo, the star, which they saw in the east, went before them, till it came and stood over where the young child was.\" Notice they're looking for a paidion now, a young child, in an oikia, a house — not a brephos, an infant, in a stable. The timeline most nativity scenes compress into one night likely stretched out over as much as two years, which is exactly why Herod's murderous order a few verses later targets boys two years old and under. These men didn't make a quick side trip. They crossed a desert, possibly for the better part of two years, following one light that could have gone out, could have been a trick of the atmosphere, could have led them to the wrong house in the wrong town for all the certainty they had along the way. \"When they saw the star, they rejoiced with exceeding great joy\" — four words stacked on top of each other in the Greek for emphasis, because men who have spent years chasing one point of light into the dark know exactly how much relief lives inside the moment it finally stands still.",
        "And what do they do once it stands still over the right house? \"They fell down, and worshipped him: and when they had opened their treasures, they presented unto him gifts; gold, and frankincense, and myrrh.\" This is not a polite gesture from men who happened to be passing through. Opening your treasury in the ancient world was a political act — it is what you did before a king, and these men had been traveling with their treasury strapped shut for two years, saving it for exactly this moment in exactly this house. The gifts preach their own sermon if you let them: gold for a king, frankincense for a priest whose worship would rise like incense before God, myrrh for the embalming of a body that hadn't died yet. Gentile star-readers who had never once sat under a Hebrew prophet somehow handed the infant Jesus a more theologically complete gift set than most of us manage in a lifetime of church attendance — because real worship, the kind that costs you something you were saving, will always say more true things about Jesus than our vocabulary usually can.",
        "But the sermon isn't finished with the gifts, and this is where the whole study turns: \"being warned of God in a dream that they should not return to Herod, they departed into their own country another way.\" Here's my real question for you today, and I want you to actually sit with it instead of nodding past it: when was the last time an actual encounter with Jesus rerouted your whole itinerary? These men had a plan. The plan was reasonable, polite, and already agreed to — go back through Jerusalem, report to the king, close the loop. Worship broke the plan. You cannot kneel down in front of the real thing and then calmly resume the route that was taking you back to Herod. If Bethlehem didn't change your road home, some of you need to ask honestly whether you ever actually made it to the house, or whether you just admired the star from a safe, unworshipping distance and called that enough.",
        "This is not a one-time miracle with an expiration date; it's the shape the gospel keeps taking everywhere Isaiah said it would. Centuries before the magi ever saddled a camel, the prophet had already written the invitation they would eventually answer: \"Arise, shine; for thy light is come, and the glory of the LORD is risen upon thee... And the Gentiles shall come to thy light, and kings to the brightness of thy rising.\" Outsiders drawn by a light they didn't fully understand yet, arriving to find a glory they weren't born into, going home changed by it — that is not a footnote to the gospel, that is the gospel, running the exact same pattern from Isaiah's scroll to a dusty road outside Bethlehem to whatever room you're sitting in reading this right now. You were never too far east, too foreign, too outside the religious system to be the one a star gets sent for.",
        "So here is the whole study, brought home to wherever your own caravan currently sits. Maybe you've been reading the sky of your own life for years — a longing you couldn't name, a restlessness that wouldn't resolve, a light that kept appearing and disappearing just when you were ready to give up on it — and you've wondered whether any of it actually led anywhere. It led to a house. It always leads to a house, to a real and specific encounter with a real and specific Christ, if you're willing to keep walking after the easy stop in Jerusalem stops making sense. And once you get there — once you actually fall down instead of just admiring the star from the ridge — don't be surprised when heaven hands you a new route home. The old road went past Herod's palace, past the people and patterns that only ever wanted a status report on where Jesus was so they could manage Him. The new road goes another way entirely. With eleven days left in this year, some of you already know exactly which road you've been defaulting back to out of habit. Worship Him today the way these strangers did — treasury open, nothing held back — and then do what they did next. Don't go back through Herod's palace. Go home another way. In Jesus' name, amen."
      ]
    },
    {
      slug: "the-scarlet-line",
      poster: "/assets/posters/study/the-scarlet-line.jpg",
      posterAlt: "Bible study poster: a lit arched window in a cracked stone wall at dusk, with a red twisted cord hanging from its sill, as the wall around it stands against a crimson sky.",
      title: "The Scarlet Line",
      verses: [
        { ref: "Joshua 2:15", text: "Then she let them down by a cord through the window: for her house was upon the town wall, and she dwelt upon the wall." },
        { ref: "Joshua 2:18", text: "Behold, when we come into the land, thou shalt bind this line of scarlet thread in the window which thou didst let us down by: and thou shalt bring thy father, and thy mother, and thy brethren, and all thy father's household, home unto thee." },
        { ref: "Joshua 2:21", text: "And she said, According unto your words, so be it. And she sent them away, and they departed: and she bound the scarlet line in the window." },
        { ref: "Joshua 6:25", text: "And Joshua saved Rahab the harlot alive, and her father's household, and all that she had; and she dwelleth in Israel even unto this day; because she hid the messengers, which Joshua sent to spy out Jericho." }
      ],
      date: "December 19, 2026",
      excerpt: "Everybody in Jericho knew what Rahab was. Her house sat in the wall, the most exposed address in a city about to fall. Then she tied one red cord in her window, and when the wall came down, her window stood. This is the study for everyone who has been introduced by their worst season.",
      body: [
        "Some people never get introduced by their name. They get introduced by their story. \"That's the one who got divorced.\" \"That's the one who went to prison.\" \"That's the one whose husband left.\" \"That's the one who had the baby at sixteen.\" You walk into a room and your past walks in half a step ahead of you and shakes everybody's hand first. If that's you, I want you to meet a woman the Bible introduces the same way, over and over, for hundreds of years. Rahab the harlot. Joshua calls her that. Hebrews calls her that. James calls her that. The label never comes off in the text. And yet she ends up in the family tree of Jesus. So let's find out how a woman with the worst reputation in Jericho ended up with the safest window in the world.",
        "Start with her address. \"Her house was upon the town wall, and she dwelt upon the wall.\" Think about what that means. The wall is the edge of the city. It's where the trouble hits first. Rahab didn't live in the nice quarter near the palace. She lived where the city met the outside world, in a house built into the very thing that was about to come down. Some of you know exactly what that feels like. You don't live in the center of things. You live on the edge. One paycheque from the street. One bad report from the doctor. One argument from the end of the marriage. Your whole life is built into a wall that's already shaking.",
        "Then two strangers knock. Joshua has sent two spies across the Jordan, and of all the doors in Jericho they walk through hers. Maybe because nobody asks questions at a house like that. The king hears about it and sends his men. And Rahab hides the spies under stalks of flax on her roof and sends the soldiers off in the wrong direction. Let's be honest about the text: she lies. The Bible doesn't hide that, and I won't either. God didn't wait for her to have perfect morals before He met her. He met her in the middle of a mess, with a lie still on her lips, and started working from there. That should give some of you hope this morning. You keep thinking you have to clean up before you come. Rahab didn't. She just picked a side.",
        "Because listen to what she says to those two men on the roof. \"I know that the LORD hath given you the land... for the LORD your God, he is God in heaven above, and in earth beneath.\" Where did a woman like that learn theology? Not in a synagogue. Not from a priest. She heard the news. Forty years earlier God had split the Red Sea, and the story was still going around Jericho. Everybody heard the same headlines. Everybody's heart melted. But only one person in the whole city turned that fear into faith. The king heard it and locked the gate. Rahab heard it and opened her door. Same news, two different responses. Here is the truth: you don't need a perfect past to recognise God. You just need to stop pretending your wall is strong enough.",
        "So she makes a deal. \"...swear unto me by the LORD... and give me a true token.\" She asks for something she can hold. And the spies give her a strange answer. Tie this line of scarlet thread in the window, the same window you let us down through. Bring your family inside. Stay in the house. When we come, we'll see the line, and everyone under your roof will live.",
        "Now here is a detail I love. The Hebrew word for this cord is tikvah. In most of its other appearances in the Old Testament, that same word is translated \"hope.\" Many teachers have pointed out that Rahab literally hung hope out of her window. To be fair, the writer may simply mean a rope. But it's hard to miss. The woman everybody had given up on tied hope to the outside of her house where the whole city could see it.",
        "And notice the colour. Scarlet. Long before Jericho, Israel had painted the blood of a lamb on their doorposts in Egypt, and death passed over every house with the mark. Jewish and Christian readers have compared those two scenes for centuries: a mark on a house, a family gathered inside, judgment walking past. Isaiah later used the same colour for the thing we all carry: \"though your sins be as scarlet, they shall be as white as snow.\" Rahab's sin was scarlet. Her rescue was tied to a scarlet line. The very colour of her shame became the colour of her covering.",
        "Then look at verse 21, because it's easy to rush past. \"And she bound the scarlet line in the window.\" When? Right away. The spies left that night. Israel didn't show up for days. They still had to cross the Jordan. Then they marched around the city once a day for six days in total silence. Imagine Rahab, every morning, looking out of that window at an army walking around her city, and seeing her red cord still hanging there. Her neighbours could see it too. They probably laughed. A red rope on a stone wall is not much of a defence. But she didn't take it down. Some of you tied your line to God a long time ago and nothing has happened yet. The army is still circling. The wall is still standing. People are still talking. Leave the line in the window.",
        "On the seventh day the trumpets sounded, the people shouted, and the wall fell. The whole wall, the thing Rahab's house was built into. And yet Joshua turns to the same two spies and says, go into the harlot's house and bring her out, and everything she has, as you swore to her. The wall came down. Her window held. Everyone under her roof walked out alive. The Bible doesn't tell us how her part of the wall stood, and I won't pretend to know. It just tells us the promise held.",
        "Now watch how the story ends, because it doesn't end at the rescue. \"She dwelleth in Israel even unto this day.\" The outsider became an insider. And Matthew, opening the life of Jesus, writes a family tree that most people skip. Right there in the middle: \"Salmon begat Booz of Rachab.\" Most scholars take that Rachab to be our Rahab. If they're right, the woman Jericho knew as a harlot became the mother of Boaz, the great-great-grandmother of King David, and part of the line that leads to Jesus Christ. God didn't just save her from the wall. He wrote her into the Messiah's story.",
        "So what does this mean for you this weekend?",
        "First, your address is not your identity. Rahab lived on the wall, the most exposed place in the city, and God still found her there. You don't have to move to a better neighbourhood of life before God can reach you. He climbs walls.",
        "Second, your label doesn't cancel your covering. Even in Hebrews 11, the great hall of faith, she's still \"the harlot Rahab.\" God didn't erase her story. He covered it. \"By faith the harlot Rahab perished not with them that believed not.\" The label stayed in the record so that every person with a label would know there's room for them too.",
        "Third, faith ties something to the window and leaves it there. Faith isn't a feeling you get once. It's a line you hang and refuse to take down while the army circles and the neighbours laugh.",
        "So here's my question for you today: what are you known for? Write it down if you have to. The divorce. The addiction. The time you failed. Then picture Rahab's window. Your past might be the whole city's favourite story about you. But the scarlet line has a better one. Jesus shed His blood so that your worst season wouldn't be your final address. Tie your hope to Him. Bring your family under the roof. And when the walls of this season come down, watch your window stand.",
        "Let's pray. \"Lord, You know what people call me. You know what I call myself on the bad days. I'm tired of my past walking into rooms before me. Today I tie my hope to the blood of Jesus, like a scarlet line in my window. Cover me and everyone under my roof. When the walls around me shake, keep my window standing. And write my name into Your story, not just my mistakes. In Jesus' name. Amen.\""
      ]
    },
    {
      slug: "more-than-they-all",
      poster: "/assets/posters/study/more-than-they-all.jpg",
      posterAlt: "Bible study poster: inside a dim temple colonnade lit by a shaft of golden window-light, a plainly-robed widow's silhouette reaches to drop a single bright coin into the mouth of a tall bronze trumpet-shaped treasury chest, while two richly-robed men stand further back amid a scatter of silver coin-flecks from their own loud offering. More Than They All, Mark 12:41-44.",
      title: "More Than They All",
      verses: [
        { ref: "Mark 12:41-44", text: "And Jesus sat over against the treasury, and beheld how the people cast money into the treasury: and many that were rich cast in much. And there came a certain poor widow, and she threw in two mites, which make a farthing. And he called unto him his disciples, and saith unto them, Verily I say unto you, That this poor widow hath cast more in, than all they which have cast into the treasury: For all they did cast in of their abundance; but she of her want did cast in all that she had, even all her living." },
        { ref: "1 Kings 17:12-16", text: "And she said, As the LORD thy God liveth, I have not a cake, but an handful of meal in a barrel, and a little oil in a cruse: and, behold, I am gathering two sticks, that I may go in and dress it for me and my son, that we may eat it, and die. And Elijah said unto her, Fear not; go and do as thou hast said: but make me thereof a little cake first, and bring it unto me, and after make for thee and for thy son. For thus saith the LORD God of Israel, The barrel of meal shall not waste, neither shall the cruse of oil fail, until the day that the LORD sendeth rain upon the earth. And she went and did according to the saying of Elijah: and she, and he, and her house, did eat many days. And the barrel of meal wasted not, neither did the cruse of oil fail, according to the word of the LORD, which he spake by Elijah." },
        { ref: "2 Corinthians 8:1-5", text: "Moreover, brethren, we do you to wit of the grace of God bestowed on the churches of Macedonia; How that in a great trial of affliction the abundance of their joy and their deep poverty abounded unto the riches of their liberality. For to their power, I bear record, yea, and beyond their power they were willing of themselves; Praying us with much entreaty that we would receive the gift, and take upon us the fellowship of the ministering to the saints. And this they did, not as we hoped, but first gave their own selves to the Lord, and unto us by the will of God." }
      ],
      date: "December 19, 2026",
      excerpt: "Two mites couldn't buy a loaf of bread, and Jesus called it more than every rich man's offering combined — because the math He runs isn't about what you gave, it's about what you had left.",
      body: [
        "Mark sets the scene with more precision than most readers notice: \"Jesus sat over against the treasury, and beheld how the people cast money into the treasury.\" He didn't wander past it on His way somewhere else. He sat down across from it, on purpose, and watched. The treasury in question sat in the Court of the Women, lined with thirteen trumpet-shaped metal chests — the Jews called them shofarot, because the narrow brass necks actually looked like ram's horns — and every coin dropped in rang out loud enough for the whole court to hear exactly how much was coming in and from whom. It was, by design, a place where generosity could be heard before it could be judged. \"Many that were rich cast in much,\" Mark says, and you can almost hear it: handful after handful of silver clattering down those metal throats, a small public symphony of wealth announcing itself to anyone standing close enough to be impressed. Here's my real question for you today, before we even get to the woman this story is actually about: when was the last time you let God watch what you give, instead of making sure somebody else heard it first?",
        "Then comes the interruption nobody in that courtyard would have noticed if Jesus hadn't pointed it out: \"there came a certain poor widow, and she threw in two mites, which make a farthing.\" A mite — the Greek lepton, meaning literally \"thin one\" — was the smallest coin in circulation in first-century Judea, worth somewhere around a sixty-fourth of a single day's wage. Two of them together didn't even add up to the smallest Roman coin a merchant would be legally required to accept. If the rich men's silver rang like a bell going into those brass-throated chests, her two lepta didn't so much clatter as whisper — barely enough sound to call a transaction, barely enough metal to call a gift. And Jesus, who had just finished watching wealthy men make an audible production of their religion, stopped everything to make sure His disciples didn't miss a sound too small for anyone else in that courtyard to register.",
        "\"Verily I say unto you, That this poor widow hath cast more in, than all they which have cast into the treasury.\" Read that as the outrageous math it actually is, because by any honest ledger it is false — in absolute terms, she gave two lepta and they gave bars of silver, and no accountant on earth would sign off on her number being bigger. Jesus isn't doing accounting. He's doing arithmetic of the heart, and He hands us the formula Himself in the next verse: \"For all they did cast in of their abundance; but she of her want did cast in all that she had, even all her living.\" That last phrase is worth sitting with, because the Greek word translated \"living\" there is bios — the same word you'd use for someone's entire life, their whole means of existence. She didn't give God some of her money. She gave God her bios. The rich gave from a reservoir that refilled itself whether they gave or not. She gave the entire reservoir, with nothing behind it for tomorrow's meal.",
        "If that sounds like an unreasonable thing for heaven to let a desperate woman do, go back a few centuries and watch heaven ask for the exact same thing from another widow in another famine. \"I have not a cake, but an handful of meal in a barrel, and a little oil in a cruse,\" the widow of Zarephath tells Elijah, \"and, behold, I am gathering two sticks, that I may go in and dress it for me and my son, that we may eat it, and die.\" This is not a woman running low. This is a woman standing over her own grave, doing the final domestic chore of her life, about to cook her last meal with her last son before the famine finishes what it started. And Elijah's instruction to her is, on paper, close to monstrous: \"Fear not; go and do as thou hast said: but make me thereof a little cake first, and bring it unto me, and after make for thee and for thy son.\" First. Not alongside. Not after she's confirmed there's enough for her own household. First, to the prophet, out of a barrel she has already told him is nearly empty.",
        "Here's my real question for you today: what has God asked you to give first, while every number on your own kitchen table said you couldn't afford to? Because notice exactly where the miracle shows up in this story — not before her obedience, as a reward for faith she hadn't shown yet, but strictly after it. \"She went and did according to the saying of Elijah: and she, and he, and her house, did eat many days. And the barrel of meal wasted not, neither did the cruse of oil fail, according to the word of the LORD.\" God didn't top off her barrel before she baked the first cake so that giving would feel safe. He let her bake it on a true handful of meal and an actual last measure of oil, and the miracle met her exactly where her obedience ran out and her faith had nothing left to stand on but His word. That is the order heaven runs on, every single time, whether it's a widow's barrel in Zarephath or a widow's two coins in Jerusalem: the giving comes first, on nothing, and the overflow follows the giving — never the other way around, however much we'd prefer to negotiate the sequence.",
        "Paul takes this exact pattern and turns it into doctrine for the whole Church, writing about churches he'd never let brag about their bank balances, because they didn't have any: \"in a great trial of affliction the abundance of their joy and their deep poverty abounded unto the riches of their liberality.\" Sit with that sentence, because it is not a typo — deep poverty, abounding into riches of liberality. These Macedonian believers were, by Paul's own description, in the middle of a great trial of affliction, and somehow that affliction didn't shrink their giving, it enlarged it. \"For to their power, I bear record, yea, and beyond their power they were willing of themselves\" — not guilt-tripped into it, not pressured by a pledge card, willing of themselves, past the point their own resources could technically justify. And then Paul hands us the real engine underneath all of it, the verse that explains the widow of Zarephath and the widow at the treasury and the Macedonians all at once: \"they did, not as we hoped, but first gave their own selves to the Lord.\" First. That word keeps showing up for a reason.",
        "Because here is the joke most of us are living without laughing at it: we've rearranged Elijah's instruction into something far more comfortable, and we call the rearrangement wisdom. Make me a little cake last, once the bills clear, once the emergency fund hits its target, once this month stops being tight — somehow it's never not tight, have you noticed that? We give God the lint at the bottom of the pocket and call it faith, then wonder why the barrel never seems to multiply the way it did for a widow who had nothing left to budget around. The two women in this study weren't operating on a surplus system. They were operating on a surrender system — give first, trust second, watch the barrel after, never before. And Paul's Macedonians prove it wasn't a one-time Old Testament miracle with an expiration date. It's just how the economy of heaven has always worked, for broke widows and bankrupt churches alike, for anyone who gives the thing being asked before they've confirmed they can afford to.",
        "So here's the whole study, brought home to whatever your own barrel looks like right now. Maybe it's money. Maybe it's time you've been hoarding against your own exhaustion, or a gift you've been sitting on until it's convenient, or simply yourself — your plans, your calendar, your actual self — kept just out of reach of total surrender because total feels like too much to risk on a God you can't see the balance sheet of. Two mites, which make a farthing, outweighed a treasury full of silver because of what they cost her, not what they were worth. A handful of meal fed a household for the rest of a famine because she baked the cake first and let heaven handle the rest. A poverty-stricken church became the generosity Paul held up to the whole New Testament because they gave themselves before they ever reached for their wallets. Stop waiting for your barrel to feel full enough to justify the gift. Give first. Trust the word, not the ledger. And when the barrel doesn't waste and the cruse doesn't fail — and it won't — don't be surprised. That has always been the deal. In Jesus' name, amen."
      ]
    },
    {
      slug: "glory-to-god-in-the-highest",
      poster: "/assets/posters/study/glory-to-god-in-the-highest.jpg",
      posterAlt: "Bible study poster: on a dark hillside pasture outside Bethlehem, a cluster of shepherd silhouettes and startled sheep kneel beneath a blinding shaft of golden-white light breaking through a night sky crowded with winged silhouettes, a small lit stable glowing warmly in the distant valley below. Glory to God in the Highest, Luke 2:8-20.",
      title: "Glory to God in the Highest",
      verses: [
        { ref: "Luke 2:8-20", text: "And there were in the same country shepherds abiding in the field, keeping watch over their flock by night. And, lo, the angel of the Lord came upon them, and the glory of the Lord shone round about them: and they were sore afraid. And the angel said unto them, Fear not: for, behold, I bring you good tidings of great joy, which shall be to all people. For unto you is born this day in the city of David a Saviour, which is Christ the Lord. And this shall be a sign unto you; Ye shall find the babe wrapped in swaddling clothes, lying in a manger. And suddenly there was with the angel a multitude of the heavenly host praising God, and saying, Glory to God in the highest, and on earth peace, good will toward men. And it came to pass, as the angels were gone away from them into heaven, the shepherds said one to another, Let us now go even unto Bethlehem, and see this thing which is come to pass, which the Lord hath made known unto us. And they came with haste, and found Mary, and Joseph, and the babe lying in a manger. And when they had seen it, they made known abroad the saying which was told them concerning this child. And all they that heard it wondered at those things which were told them by the shepherds. But Mary kept all these things, and pondered them in her heart. And the shepherds returned, glorifying and praising God for all the things that they had heard and seen, as it was told unto them." },
        { ref: "Micah 5:2", text: "But thou, Bethlehem Ephratah, though thou be little among the thousands of Judah, yet out of thee shall he come forth unto me that is to be ruler in Israel; whose goings forth have been from of old, from everlasting." },
        { ref: "1 Corinthians 1:26-29", text: "For ye see your calling, brethren, how that not many wise men after the flesh, not many mighty, not many noble, are called: But God hath chosen the foolish things of the world to confound the wise; and God hath chosen the weak things of the world to confound the things which are mighty; And base things of the world, and things which are despised, hath God chosen, yea, and things which are not, to bring to nought things that are: That no flesh should glory in his presence." }
      ],
      date: "December 18, 2026",
      excerpt: "Heaven's biggest announcement in human history was handed first to night-shift shepherds a Jewish court wouldn't even let testify — because that has always been God's preferred guest list.",
      body: [
        "If you were planning the greatest press release in the history of the universe — the day the Creator of heaven and earth pulled on human skin and moved into the neighborhood — who would you brief first? Common sense says the Sanhedrin. Common sense says Herod's palace, or at minimum somebody with a title, a scroll, and a working relationship with the prophets they'd been quoting their whole career. Common sense says you send the angel to Jerusalem, five miles up the road, where the men who could actually recognize a Messiah when they heard about one were sitting in the Temple that very night doing their jobs. Instead, Luke tells us exactly where the announcement landed: \"there were in the same country shepherds abiding in the field, keeping watch over their flock by night.\" Not scribes annotating a scroll. Not priests burning incense. Shepherds. Outside. At night. Doing the one job in first-century Judea that came with about as little status and as bad a reputation as any trade you could name. Here's my real question for you today, before we go one verse further: if God's own angel skipped the guest list you would have written, what does that tell you about the guest list He actually keeps?",
        "Let's not sanitize who these men actually were, because two thousand years of nativity sets with porcelain shepherds smiling sweetly at a manger have done this story no favors. Jewish teaching from this period did not regard shepherding as a noble, pastoral calling — it was ranked among the trades a mother was warned against letting her son take up, right alongside tax collectors and dung sweepers. Because flocks grazed on other men's land and shepherds couldn't be reliably supervised, they were presumed dishonest by default, the ancient equivalent of a trade nobody trusted with their spare key — and rabbinic law actually barred their testimony from being accepted in a court, not because every shepherd was necessarily a liar, but because a shepherd's word, as a category, wasn't treated as reliable testimony about anything. Sit with that for a second, because it hands us the whole punchline of this study early: the very men legally disqualified from testifying in an earthly court were the ones heaven handpicked to be the first witnesses, first preachers, and first evangelists of the birth of the Son of God. Before Peter ever preached a sermon. Before Paul ever planted a church. Before the New Testament had one verse written down. The first gospel message ever preached on planet earth was preached by men the courts of their own nation wouldn't let take the stand.",
        "Watch how the angel breaks the fear before the news gets delivered, because the order matters: \"the angel of the Lord came upon them, and the glory of the Lord shone round about them: and they were sore afraid. And the angel said unto them, Fear not: for, behold, I bring you good tidings of great joy, which shall be to all people.\" Not good tidings for the worthy. Not great joy reserved for the qualified. \"To all people\" — and on this particular night, \"all people\" showed up first in the form of men nobody would trust to vouch for their own sheep, let alone the Messiah's arrival. Then comes the sign, and notice how deliberately unglamorous it is: \"Ye shall find the babe wrapped in swaddling clothes, lying in a manger.\" No throne. No army. No comet splitting the sky over the Temple. A feeding trough, in an animal shelter, holding the eternal Son of God wrapped in strips of cloth like every poor baby born in Bethlehem that year. Heaven didn't have to tone down the glory to reach these particular men. It toned down the glory to reach anybody at all — because that is what the incarnation is, start to finish: God lowering Himself to the level where the lowest of us can actually find Him.",
        "Here is where the scholarship gets genuinely interesting, so stay with me. A long-standing Jewish tradition, reflected in the Mishnah's discussion of Temple sacrifice and connected by later writers to the \"tower of the flock\" — Migdal Eder — that the prophet Micah names only a few verses from our next text, held that the fields immediately surrounding Bethlehem were where the flocks destined for sacrifice on the Jerusalem altar were raised and lambed. If that tradition reflects what was actually happening on this hillside, these were not random shepherds minding random sheep. These may well have been men whose whole profession was raising spotless lambs for the Temple — and newborn lambs marked for sacrifice were customarily wrapped immediately in strips of cloth, the very detail the angel names as the sign: swaddling clothes, in a feeding trough, in sacrificial-lamb country. I'm not asking you to build a whole doctrine on a tradition we can't fully verify from the text alone, but I am asking you to notice how perfectly the pieces fit if it's true. The men who spent their careers wrapping lambs for the altar may have been the first to find the Lamb, already wrapped, already spotless, already destined for an altar of His own. John wouldn't say it out loud for another thirty years — \"Behold the Lamb of God, which taketh away the sin of the world\" — but the shepherds of Bethlehem may have been looking straight at the fulfillment of their own job description on the night He was born.",
        "None of this was heaven improvising on the spot, either. Seven hundred years earlier, the prophet Micah had already filed the location: \"But thou, Bethlehem Ephratah, though thou be little among the thousands of Judah, yet out of thee shall he come forth unto me that is to be ruler in Israel; whose goings forth have been from of old, from everlasting.\" Read that twice, because Micah doesn't apologize for Bethlehem's size — he builds the whole prophecy on it. Little among the thousands of Judah. Not despite the smallness — through it. God decided, seven centuries in advance, that His Son would be born in the town nobody ranked and announced to the people nobody trusted, because littleness and lowliness were never accidents in this story. They were the address Heaven had been mailing the promise to the entire time. Here's my real question for you today: how much of your own life have you quietly written off as too small, too overlooked, too far outside the thousands that matter — without once considering that \"little among the thousands\" is exactly the kind of address Heaven has always preferred to use?",
        "Paul would eventually turn this into doctrine, decades later, writing to a church in Corinth that had somehow managed to get snobbish about spiritual gifts while still meeting in somebody's living room: \"For ye see your calling, brethren, how that not many wise men after the flesh, not many mighty, not many noble, are called: But God hath chosen the foolish things of the world to confound the wise; and God hath chosen the weak things of the world to confound the things which are mighty; And base things of the world, and things which are despised, hath God chosen, yea, and things which are not, to bring to nought things that are: That no flesh should glory in his presence.\" Paul isn't describing a nice exception God occasionally makes for underdogs. He's describing God's standard operating procedure, and the shepherds of Bethlehem are Exhibit A, filed three decades before Paul ever picked up a pen to name the pattern. God doesn't choose the overlooked because He's short on better options. He chooses the overlooked on purpose, every time, specifically so that nobody standing in the winner's circle afterward can take credit for getting there on his own resume. That is not a consolation prize for people who didn't make the cut. That has always been the method.",
        "And watch what these legally-untrustworthy, professionally-despised men actually do with the one assignment heaven gave them: \"Let us now go even unto Bethlehem, and see this thing which is come to pass, which the Lord hath made known unto us. And they came with haste.\" Not eventually. Not once the flock was properly handed off to somebody else's shift. With haste — they left sheep, income, and reputation sitting in a field in the middle of the night because something heaven said was worth moving for immediately. And once they had seen it with their own eyes, Luke tells us exactly what they did next: \"they made known abroad the saying which was told them concerning this child. And all they that heard it wondered.\" The men nobody would let testify in a courtroom became the first missionaries in the history of the Church, and the text says it worked — people wondered. Luke even slips in Mary's private reaction, tucked right between two verses about shepherds talking: she \"kept all these things, and pondered them in her heart.\" The mother of God was moved by a testimony that a Jewish court of law would have thrown out on credibility grounds alone. That is what obedience from the overlooked can do when heaven stands behind it.",
        "So here is the whole study, brought home to wherever you're reading this. Maybe you've spent years assuming God's biggest assignments go to people with better credentials than yours — cleaner reputations, more trusted names, a seat closer to the people who matter. The shepherds of Bethlehem would like a word. The first sermon ever preached on the birth of Christ was preached by men a judge wouldn't swear in. The first missionaries to announce \"God with us\" were men whose own neighbors assumed, as a professional stereotype, that they couldn't be trusted with somebody else's sheep. If He can trust news like that to men like that, stop disqualifying yourself from an assignment He never actually revoked. Go with haste toward whatever He has shown you, even if nobody important signed off on you going. Make it known abroad anyway. Let people wonder. And when the glory finds you — in whatever field, at whatever hour, however far beneath the thousands you've counted yourself to be — answer the way the whole sky answered over Bethlehem that night: \"Glory to God in the highest, and on earth peace, good will toward men.\" Not because you earned the announcement. Because He has never once required that you did. In Jesus' name, amen."
      ]
    },
    {
      slug: "found-not-returned",
      poster: "/assets/posters/study/found-not-returned.jpg",
      posterAlt: "Bible study poster: inside a dim windowless one-room stone house, a woman's silhouette kneels on a swept dirt floor holding up a small oil lamp, its warm gold light catching a single silver coin half-buried in scattered dust and straw in a dark corner, deep indigo-grey shadows filling the rest of the room. Found, Not Returned, Luke 15:8-10.",
      title: "Found, Not Returned",
      verses: [
        { ref: "Luke 15:8-10", text: "Either what woman having ten pieces of silver, if she lose one piece, doth not light a candle, and sweep the house, and seek diligently till she find it? And when she hath found it, she calleth her friends and her neighbours together, saying, Rejoice with me; for I have found the piece which I had lost. Likewise, I say unto you, there is joy in the presence of the angels of God over one sinner that repenteth." },
        { ref: "Genesis 1:27", text: "So God created man in his own image, in the image of God created he him; male and female created he them." },
        { ref: "1 Peter 1:18-19", text: "Forasmuch as ye know that ye were not redeemed with corruptible things, as silver and gold, from your vain conversation received by tradition from your fathers; But with the precious blood of Christ, as of a lamb without blemish and without spot." }
      ],
      date: "December 17, 2026",
      excerpt: "Luke 15 tells the same story three times — a sheep that ran, a son who left, and a coin that did absolutely nothing — and the one nobody preaches on is the one that proves grace doesn't wait for you to come to yourself.",
      body: [
        "Luke fifteen is not one parable. It is the same verdict delivered three separate times, back to back, in the same breath, to the same unimpressed audience — because the Pharisees had just finished muttering that Jesus \"receiveth sinners, and eateth with them,\" and instead of defending Himself, He told them a story. Then another one. Then a third. A shepherd loses a sheep. A woman loses a coin. A father loses a son. Same courtroom, three witnesses. And if you have sat in enough churches long enough, you already know which two of those three get preached constantly and which one barely gets mentioned at all. Everybody wants the prodigal son — the far country, the pigs, the ring on the finger, the fatted calf, the robe. Preachers have built whole ministries on that boy. The lost sheep does fine too — bleating, wandering, a shepherd slinging it over his shoulders, good visual, good hymn material. But stand up on a Sunday and announce you're preaching on the lost coin, and watch the room brace itself for filler. Here's my real question for you today before we even open the text: why does the one story in that trilogy where the main character does absolutely nothing keep getting skipped — and what if that's exactly the reason it's the most important one of the three?",
        "Here is what actually happens in verses eight through ten: \"Either what woman having ten pieces of silver, if she lose one piece, doth not light a candle, and sweep the house, and seek diligently till she find it? And when she hath found it, she calleth her friends and her neighbours together, saying, Rejoice with me; for I have found the piece which I had lost.\" Ten silver coins was not loose change rattling around a first-century Galilean kitchen. Most scholars agree this was very likely her dowry — ten drachmas, commonly strung together and worn across the forehead like a small crown, a woman's entire visible wealth and her entire marriageable identity sewn onto a headband she wore every day of her life. Lose one, and you weren't simply nine-tenths as rich as you used to be. You were walking around with a gap in your own crown that everyone in the village could see. It wasn't a financial inconvenience. It was a public, permanent-looking hole in who she was.",
        "Now compare what the other two in this trilogy could do that the coin could not. The sheep, at minimum, wandered off under its own power — foolish, dangerous, but active; it could bleat, it could be tracked by its own bad decisions, and once found, it could at least be carried. The son is the most active character in the whole chapter — he asked for his inheritance, he spent it, he fed pigs, and Luke tells us the turning point in his own words: \"he came to himself.\" He decided. He got up. He walked home rehearsing a speech on the road. Whatever else that story is, it's a story about a will that changed its own mind. The coin did none of that. A coin cannot wander off in rebellion. A coin cannot come to itself in a pigpen and decide to go home. It fell, or it rolled, or it slipped through a crack in the floorboards while she wasn't looking, and from that moment forward it did exactly what coins do in the dark: nothing. No effort, no repentance, no decision, no movement of its own toward being found. If the sheep's story is about going astray and the son's story is about ingratitude, the coin's story is about something far more uncomfortable to sit with — being lost without ever having chosen anything at all.",
        "Here's my real question for you today, and I want you to actually sit with it instead of skimming past it: have you been waiting to feel like the prodigal son before you'll believe God is looking for you? Waiting for your own version of the pigpen, your own dramatic bottom, your own moment of \"coming to yourself,\" as if grace only goes looking for people who ran away loud enough to deserve the search? Some of you didn't run anywhere. You didn't rebel, you didn't backslide in some scandalous, storyworthy way. You just got misplaced. Life happened the slow, ordinary, unglamorous way it happens to most people — a dropped habit, a season that swallowed another season — until one day you looked up and realized you were lying in the dark corner of your own house and couldn't quite say how you got there. You don't even feel qualified to call it a testimony, because nothing happened to you, you just stopped being where you were supposed to be. Friend, that is not a disqualification from this parable. That is this parable.",
        "Look again at what she actually did to find one coin she couldn't see and couldn't hear. First-century Galilean homes for people of her social class were typically one windowless room with a hard dirt or stone floor, so even broad daylight outside left the inside in a permanent dim grey — which is why \"she light a candle\" is not a throwaway detail about the time of day. She had to manufacture light in her own house in the middle of the day just to have any chance of seeing a small silver disc buried in dust and straw. Then she swept — not a light tidy, but a deliberate, disruptive search across every inch of a floor that had probably not needed sweeping that thoroughly in months, moving furniture, raising dust, making a mess in the process of finding the thing that would end the mess. That is not a gentle picture. That's a woman tearing her own house apart on purpose. If you've ever wondered why your life suddenly got noisy and uncomfortable right around the same time you started sensing God was doing something in you — the conviction, the restlessness, the sudden light thrown on rooms you'd learned to live with in the dark — this is your answer. The Holy Ghost does not quietly glance around for you. He lights the lamp and sweeps the house.",
        "And here's why she never once considered declaring that coin a loss and keeping the other nine. It wasn't the silver content that made the search worth the trouble — a coin like this was stamped on its face with an image, and whatever dust and grime had collected on it in the dark did not erase that stamp one millimetre. The coin's value was never determined by how clean it looked lying on her floor; it was fixed the moment the mint pressed an image into it, and nothing that happened to it afterward could unmake that. Genesis chapter one, verse twenty-seven, told you the same thing about yourself long before this parable ever did: \"So God created man in his own image, in the image of God created he him.\" You were stamped before you were ever dropped. Whatever corner of the dark you're currently lying in, however much dust of bad decisions or bad luck or nobody's fault at all has collected on top of you, the image pressed into you at creation is still legible to the only Eyes that were ever qualified to read it. She didn't sweep her house looking for a coin that might still be worth something. She swept it already knowing exactly whose image was on it.",
        "But don't let the silver in this story lull you into thinking your worth is a market calculation, because the gospel takes this parable's own currency and quietly overturns it. Peter writes it plainly: \"Forasmuch as ye know that ye were not redeemed with corruptible things, as silver and gold... but with the precious blood of Christ, as of a lamb without blemish and without spot.\" Read that against the parable you just heard and feel the weight of what it's actually saying. The woman searched for silver with a candle and a broom. Heaven searched for you with the blood of the Son of God. If a lost coin was worth that much trouble to a woman with nine others still in her hand, what does it say about what you're worth to a God who had no other Son to spare, and spent Him anyway? You were never recovered because you were cheap enough to be worth the effort. You were recovered at a price so far beyond silver that silver can only function here as a child's picture of something too costly to picture any other way.",
        "Now here is the line that should stop you, the one most people read straight past: \"there is joy in the presence of the angels of God over one sinner that repenteth.\" Say that slowly next to the story you just heard, because a coin cannot repent. A coin has no will to turn, no mind to change, no moment of coming to itself in the dust. And yet Jesus takes a story where the lost object does nothing whatsoever and calls the finding of it exactly what He called the son's decision to walk home: repentance. However you want to work out that tension in your own theology, don't let yourself miss what it's protecting — heaven's joy was never rationed out according to how much effort the lost thing contributed to its own recovery. The sheep got carried. The son walked, but on a road his father had been scanning for him the whole time. The coin got found while doing precisely nothing. All three end up in the same place: inside the house, in the Shepherd's arms, on the father's shoulders — found, not because of what they did, but because Somebody went looking and did not stop until the search was finished.",
        "So hear this plainly before you go: you do not have to produce a prodigal's testimony to qualify for a father's joy. You do not have to prove you wandered dramatically enough to deserve a search party. If all you can say for yourself today is that you got lost the quiet way — misplaced, covered over, forgotten in your own house — then say this instead, out loud, right where you are: \"I was stamped with Your image before I was ever dropped, and no dust has made me illegible to You.\" Stop apologizing for not having a better story. Let Him light the candle. Let Him sweep the room, even the parts of the room you'd rather He left alone. He is not looking for a coin that impressed Him on the way down. He is looking for the one He already owns, already paid for in blood, already calling by name in the dark — and He will not stop sweeping until the whole house is called together to rejoice over you being found. In Jesus' name, amen."
      ]
    },
    {
      slug: "mine-eyes-have-seen-thy-salvation",
      poster: "/assets/posters/study/mine-eyes-have-seen-thy-salvation.jpg",
      posterAlt: "Bible study poster: inside a dim stone temple colonnade, an elderly silhouetted man stands with an infant lifted high in his upraised arms beneath a single shaft of golden morning light breaking through a high window, an aged widow kneeling in prayer among the pillars nearby, warm amber lamplight against cool dawn-blue stone. Mine Eyes Have Seen Thy Salvation, Luke 2:25-38.",
      title: "Mine Eyes Have Seen Thy Salvation",
      verses: [
        { ref: "Luke 2:25-32", text: "And, behold, there was a man in Jerusalem, whose name was Simeon; and the same man was just and devout, waiting for the consolation of Israel: and the Holy Ghost was upon him. And it was revealed unto him by the Holy Ghost, that he should not see death, before he had seen the Lord's Christ. And he came by the Spirit into the temple: and when the parents brought in the child Jesus, to do for him after the custom of the law, Then took he him up in his arms, and blessed God, and said, Lord, now lettest thou thy servant depart in peace, according to thy word: For mine eyes have seen thy salvation, Which thou hast prepared before the face of all people; A light to lighten the Gentiles, and the glory of thy people Israel." },
        { ref: "Luke 2:36-38", text: "And there was one Anna, a prophetess, the daughter of Phanuel, of the tribe of Aser: she was of a great age, and had lived with an husband seven years from her virginity; And she was a widow of about fourscore and four years, which departed not from the temple, but served God with fastings and prayers night and day. And she coming in that instant gave thanks likewise unto the Lord, and spake of him to all them that looked for redemption in Jerusalem." },
        { ref: "Habakkuk 2:3", text: "For the vision is yet for an appointed time, but at the end it shall speak, and not lie: though it tarry, wait for it; because it will surely come, it will not tarry." }
      ],
      date: "December 16, 2026",
      excerpt: "Two old saints had waited decades in the same building for the same promise, and when it finally walked in, it weighed eight pounds and couldn't hold up its own head — here's what it costs to actually recognize God when He shows up smaller than you prayed.",
      body: [
        "Nobody tells you, when you start waiting on God for something, how long the waiting is actually going to run. Simeon didn't get a countdown. He got one line from the Holy Ghost — that he would not see death before he had seen the Lord's Christ — and then, as far as we can tell, decades of absolutely nothing else. No update. No angel check-in. No burning bush to confirm the schedule was still on. Luke describes him in exactly four words that have to carry the whole wait: \"just and devout.\" That's it. That's what he had to show for however many years this took — not a testimony yet, not a breakthrough yet, just a man who kept being just and devout on a promise he could not rush and was not allowed to abandon. Here's my real question for you today: if God gave you one true word twenty years ago and nothing since, would \"just and devout\" still be an accurate description of you right now, or has the silence quietly talked you out of it?",
        "And watch what he was actually looking at when the moment came, because this is where the story stops being sentimental and starts being almost comic. Mary and Joseph weren't arriving like royalty expecting a king. Two chapters earlier the law required a lamb for this purification offering, and if you couldn't afford the lamb, you brought two turtledoves instead — the poor family's substitute, the \"we'll take whatever's cheaper\" option. That's what Joseph is holding when he walks in: the receipt for the discount sacrifice. Simeon had spent a lifetime waiting for \"the consolation of Israel,\" the hope of a nation, the Lord's Christ — and what showed up was a carpenter, a teenage mother, and a pair of birds bought because a lamb was out of budget. If you have ever felt a little embarrassed handing God your actual, unimpressive situation instead of the polished version you wish you had, take comfort: the Messiah's own parents walked into the temple with the poor people's offering, and nobody there mistook that for a sign He wasn't real.",
        "\"Then took he him up in his arms, and blessed God, and said, Lord, now lettest thou thy servant depart in peace, according to thy word.\" Read that word \"now\" slowly, because an entire lifetime is loaded into it. Every other day of Simeon's life up to this one had been \"not yet.\" Not yet today, not yet this year, not yet after that disappointment, not yet after that funeral, not yet after he stopped expecting it to be today at all. And then one ordinary morning, in the middle of the regular temple traffic, holding somebody else's baby, it was finally \"now.\" He doesn't ask for more time with the child. He doesn't ask for proof. He asks to be released, because the one thing he'd been staying alive to see, he had just finished seeing: \"mine eyes have seen thy salvation.\" Not heard about. Not believed for. Seen — with the same eyes that had watched the promise fail to arrive on every single day before this one.",
        "He wasn't the only witness, either, and that detail is not decoration. \"And she coming in that instant\" — Anna shows up at the exact moment Simeon is still holding the child, an eighty-four-year-old widow who, Luke tells us, \"departed not from the temple, but served God with fastings and prayers night and day.\" Under the law that this whole scene is operating inside, a single witness could be dismissed; it takes two mouths to establish a thing. God didn't leave this to one old man's private feeling. He had a second witness already stationed, already faithful, already on post, so that the first public announcement of the Messiah in Jerusalem came from two people the city had probably stopped noticing years earlier. Heaven's timing is precise enough to coordinate two separate elderly saints to the same minute. Try telling me again that your delay means you've been forgotten.",
        "Sit with Anna's résumé for a second, because we tend to skip straight to her one good scene and miss the forty-some years that made it possible. A widow at a young age. No children mentioned. No remarriage. No headline ministry. Just one building, one routine, decade after decade — fastings, prayers, showing up when nobody was checking attendance and nothing was happening that a camera would have wanted to film. That is what faithfulness mostly looks like while you're living it: not a platform, a post. And the post is exactly where she was standing when salvation walked through the door. Nobody discovers the thing they'd quietly stopped actually showing up for. If you want to be the one in the room when it finally happens, you have to still be in the room.",
        "Habakkuk had already told us why the wait is never wasted time, even when it feels like dead time: \"the vision is yet for an appointed time, but at the end it shall speak, and not lie: though it tarry, wait for it; because it will surely come, it will not tarry.\" Read that twice, because it sounds like it's arguing with itself and it isn't. Though it tarry — from where you're sitting, yes, it is taking forever. It will not tarry — from where God is standing, it is arriving exactly on schedule, to the appointed hour, not one day late. Both halves are true at the same time, about the same promise, and the only thing that changes between them is whose clock you're reading it on. Simeon and Anna lived their entire wait on Habakkuk's second half while every circumstance around them was shouting the first half louder.",
        "And here's the detail that should genuinely unsettle the religiously comfortable among us: the men who actually had the credentials missed this completely. The chief priests could quote you the prophecy about Bethlehem from memory a few chapters later, when Herod asks them where the Christ should be born — they knew the text cold. They were standing in that same temple complex that very day, some of them, performing the exact duties that required them to be there. And two private, unranked, unfunded nobodies recognized the Messiah on sight while the professionals walked right past Him holding the paperwork. Knowing the Scriptures and being ready to receive what the Scriptures promised turned out to be two entirely different disciplines. One is information. The other is a life spent waiting devoutly enough to still be watching when the ordinary moment turns out to be the one.",
        "So don't let the length of your wait convince you to stop watching for the ordinary moment. That's the real danger in a delay this long — not that you'll lose your faith outright, but that you'll quietly downgrade your expectation until you wouldn't recognize the answer even if it walked in holding two turtledoves. Keep your post like Anna kept hers. Keep your word like Simeon kept his. And when it finally comes — smaller, humbler, later than you budgeted for, nothing like the version you pictured — have the sense God gave two old saints in a temple to call it by its right name instead of waiting for a better-looking one.",
        "Say this over whatever you are still standing watch for: Lord, now lettest thou thy servant depart in peace, according to thy word — for mine eyes have seen thy salvation. Not someday. Not eventually. Say it like a man who expects to actually say it, this side of the grave, because the vision is for an appointed time, and it will not tarry. In Jesus' name, amen."
      ]
    },
    {
      slug: "be-it-unto-me",
      poster: "/assets/posters/study/be-it-unto-me.jpg",
      posterAlt: "Bible study poster: in a humble lamplit room in Nazareth, a young woman's silhouette kneels with one hand pressed to her chest as a towering winged figure wreathed in golden light leans down through a shaft of radiance breaking in the window, scattered stars visible in the deep indigo night outside. Be It Unto Me, Luke 1:26-38.",
      title: "Be It Unto Me",
      verses: [
        { ref: "Luke 1:26-38", text: "And in the sixth month the angel Gabriel was sent from God unto a city of Galilee, named Nazareth, To a virgin espoused to a man whose name was Joseph, of the house of David; and the virgin's name was Mary. And the angel came in unto her, and said, Hail, thou that art highly favoured, the Lord is with thee: blessed art thou among women. And when she saw him, she was troubled at his saying, and cast in her mind what manner of salutation this should be. And the angel said unto her, Fear not, Mary: for thou hast found favour with God. And, behold, thou shalt conceive in thy womb, and bring forth a son, and shalt call his name JESUS. He shall be great, and shall be called the Son of the Highest: and the Lord God shall give unto him the throne of his father David: And he shall reign over the house of Jacob for ever; and of his kingdom there shall be no end. Then said Mary unto the angel, How shall this be, seeing I know not a man? And the angel answered and said unto her, The Holy Ghost shall come upon thee, and the power of the Highest shall overshadow thee: therefore also that holy thing which shall be born of thee shall be called the Son of God. And, behold, thy cousin Elisabeth, she hath also conceived a son in her old age: and this is the sixth month with her, who was called barren. For with God nothing shall be impossible. And Mary said, Behold the handmaid of the Lord; be it unto me according to thy word. And the angel departed from her." },
        { ref: "Luke 1:46-55", text: "And Mary said, My soul doth magnify the Lord, And my spirit hath rejoiced in God my Saviour. For he hath regarded the low estate of his handmaiden: for, behold, from henceforth all generations shall call me blessed. For he that is mighty hath done to me great things; and holy is his name. And his mercy is on them that fear him from generation to generation. He hath shewed strength with his arm; he hath scattered the proud in the imagination of their hearts. He hath put down the mighty from their seats, and exalted them of low degree. He hath filled the hungry with good things; and the rich he hath sent empty away. He hath holpen his servant Israel, in remembrance of his mercy; As he spake to our fathers, to Abraham, and to his seed for ever." },
        { ref: "Galatians 4:4-5", text: "But when the fulness of the time was come, God sent forth his Son, made of a woman, made under the law, To redeem them that were under the law, that we might receive the adoption of sons." }
      ],
      date: "December 15, 2026",
      excerpt: "She was poor, unmarried, and from a town nobody respected, and heaven handed her the eternal throne of David to carry in her own body — her answer, not the angel's announcement, is the most revolutionary sentence in the whole story.",
      body: [
        "For four hundred years heaven had said nothing official. No prophet, no scroll, no burning bush, no voice out of a whirlwind — four centuries of a silence so total that by the time it finally broke, nobody in Israel was still holding their breath for it. And when the silence does break, it doesn't break over Jerusalem, and it doesn't break over the Temple, and it doesn't break over a king. \"The angel Gabriel was sent from God unto a city of Galilee, named Nazareth, To a virgin espoused to a man whose name was Joseph... and the virgin's name was Mary.\" Four hundred years of quiet, and God spends His first sentence back on a teenage girl in a town so small and so unimpressive that one of her own future disciples would later ask, with a straight face, \"Can there any good thing come out of Nazareth?\" Here's my real question for you today, right out of the gate: have you been scanning the sky for God to speak again, waiting for something as loud as the silence has been long — when He might already be standing in your actual living room, addressing you by name, about something you'd never have picked as the place He'd show up?",
        "Watch what the greeting does to her before you watch anything else. Gabriel doesn't lead with the assignment. He leads with an identity: \"Hail, thou that art highly favoured, the Lord is with thee: blessed art thou among women.\" And Luke tells you exactly what that did to a girl who hadn't done a single thing yet to earn a word of it — \"she was troubled at his saying, and cast in her mind what manner of salutation this should be.\" Not troubled by the angel. Troubled by the compliment. She's turning the sentence over like a coin she isn't sure is real, trying to work out what kind of favor gets handed to somebody with her address. If you have ever flinched at being told you're loved, chosen, enough — before anyone had asked a single thing of you yet — you have more in common with Mary in verse twenty-nine than you do with any hero she becomes by verse thirty-eight. Grace troubles people before it ever uses them. That's not a flaw in the plan. That's usually the first sign the plan is real.",
        "Then comes the actual news, and it is not small news dressed up in gentle language. \"Thou shalt conceive in thy womb, and bring forth a son, and shalt call his name JESUS. He shall be great, and shall be called the Son of the Highest: and the Lord God shall give unto him the throne of his father David: And he shall reign over the house of Jacob for ever; and of his kingdom there shall be no end.\" Every promise God ever made to David about an eternal throne, every line the prophets spent centuries writing about a kingdom that would outlast every other kingdom — Gabriel just backed the whole weight of it up to the door of one unmarried girl's house and unloaded it onto her own body. This was never a private spiritual experience tucked away for one person's devotional life. It was the entire covenant arriving to take up residence.",
        "And here's where Mary says something that should not be rushed past, because Luke puts a nearly identical question in two different mouths in this same chapter and lets them land in two completely different places. A few verses earlier, an old priest named Zacharias hears his own impossible promise — a son in his old age — and asks, \"Whereby shall I know this? for I am an old man.\" Gabriel strikes him mute on the spot for it. Mary hears a promise far stranger than his and asks almost the identical question — \"How shall this be, seeing I know not a man?\" — and gets an answer instead of a punishment. Same angel. Same chapter. Same basic shape of question. Here's the difference worth sitting with: Zacharias's question was doubt looking for an exit. Mary's question was faith looking for a method. One was asking whether. One was only asking how. God has never once struck anybody mute for a sincere how.",
        "So the angel answers her properly: \"The Holy Ghost shall come upon thee, and the power of the Highest shall overshadow thee... For with God nothing shall be impossible.\" And He hands her evidence she can actually go check for herself — her cousin Elisabeth, written off as barren for an entire lifetime, already six months along. God rarely asks you to believe Him on nothing. He usually hands you a named, checkable, walking-around miracle in somebody else's life first, as if to say: I already did this exact impossible thing once this year — go look, then come back and tell Me again what you think I can't do in yours.",
        "Then comes the sentence this whole story has been building toward, nine words that moved more weight than any army ever has: \"Behold the handmaid of the Lord; be it unto me according to thy word.\" No negotiation. No counteroffer. No request for a better explanation of how a scandal this size was going to play in a town small enough that everyone could count months on their fingers. She said yes to a plan that would get her whispered about for the rest of her life, carried by a God she could not see, toward a cost she could not calculate, and she said it before a single detail had been arranged for her comfort. Here's my real question for you today: what has God asked you to say \"be it unto me\" to, that you've instead been negotiating with for months, waiting for the details to arrive before you'll hand Him your actual yes?",
        "Paul, writing decades later to a church in Galatia that had gotten tangled up trying to earn what grace had already finished, reaches back for this exact moment to explain why none of it was rushed, and none of it was late: \"But when the fulness of the time was come, God sent forth his Son, made of a woman, made under the law, To redeem them that were under the law, that we might receive the adoption of sons.\" The fulness of the time — not a moment early, not a moment late, four hundred silent years and several thousand years of promise all converging on one specific yes from one specific girl in one specific month. Mary didn't just agree to a pregnancy. She agreed to be the hinge the fulness of time turned on. And if God can run a clock that precise across four centuries of total silence and still arrive exactly on schedule at a peasant girl's door, here's what that should do to your own sense of timing: whatever season feels late to you right now is not proof God has misplaced His watch.",
        "And watch what the yes produces once it actually lands, because Mary doesn't go quiet after Gabriel leaves — she goes and sings, and the song is not gentle. \"He hath shewed strength with his arm; he hath scattered the proud in the imagination of their hearts. He hath put down the mighty from their seats, and exalted them of low degree. He hath filled the hungry with good things; and the rich he hath sent empty away.\" This is not a lullaby. This is a declaration of war on every proud throne, every full table that forgot the hungry, every mighty seat about to be rearranged by a baby who hadn't even been born yet. A frightened teenage girl, months from giving birth in a stranger's stable, sings the most revolutionary verse in the New Testament, and she sings it in the past tense — \"he hath\" — as though the whole reversal was already as good as finished the moment she said yes. That is what one surrendered \"be it unto me\" can set in motion before a single visible thing has changed.",
        "So here's the whole study, and I want you to carry the weight of it past this Advent and into whatever you're actually facing: the silence you've been sitting in is not proof God has gone quiet forever — it may simply be the fulness of time still filling. The trouble you feel when grace finally speaks to you is not disqualification; it's usually the first honest sign the word is real. Ask your honest hows without shame — God answers those. But stop stalling your yes behind a request for a better explanation, because Mary never got one, and she still said be it unto me according to thy word. Say it over whatever impossible thing He has told you this week, however small your Nazareth, however unfinished your details. Say it, and then go sing like the reversal already happened — because for everyone who has ever actually said yes to Him on His timetable instead of their own, it always, eventually, does. In Jesus' name, amen."
      ]
    },
    {
      slug: "good-for-us-to-be-here",
      poster: "/assets/posters/study/good-for-us-to-be-here.jpg",
      posterAlt: "Bible study poster: atop a mountain wrapped in a blinding white-gold cloud, the radiant silhouette of Jesus stands between the ghostly forms of Moses and Elijah while Peter, James and John fall face-down in the blaze of light, and far below in the indigo valley a father kneels beside his afflicted son at the mountain's foot. Good for Us to Be Here, Matthew 17:1-8.",
      title: "Good for Us to Be Here",
      verses: [
        { ref: "Matthew 17:1-8", text: "And after six days Jesus taketh Peter, James, and John his brother, and bringeth them up into an high mountain apart, And was transfigured before them: and his face did shine as the sun, and his raiment was white as the light. And, behold, there appeared unto them Moses and Elias talking with him. Then answered Peter, and said unto Jesus, Lord, it is good for us to be here: if thou wilt, let us make here three tabernacles; one for thee, and one for Moses, and one for Elias. While he yet spake, behold, a bright cloud overshadowed them: and behold a voice out of the cloud, which said, This is my beloved Son, in whom I am well pleased; hear ye him. And when the disciples heard it, they fell on their face, and were sore afraid. And Jesus came and touched them, and said, Arise, and be not afraid. And when they had lifted up their eyes, they saw no man, save Jesus only." },
        { ref: "2 Peter 1:16-18", text: "For we have not followed cunningly devised fables, when we made known unto you the power and coming of our Lord Jesus Christ, but were eyewitnesses of his majesty. For he received from God the Father honour and glory, when there came such a voice to him from the excellent glory, This is my beloved Son, in whom I am well pleased. And this voice which came from heaven we heard, when we were with him in the holy mount." },
        { ref: "Matthew 17:14-20", text: "And when they were come to the multitude, there came to him a certain man, kneeling down to him, and saying, Lord, have mercy on my son: for he is lunatick, and sore vexed: for ofttimes he falleth into the fire, and oft into the water. And I brought him to thy disciples, and they could not cure him. Then Jesus answered and said, O faithless and perverse generation, how long shall I be with you? how long shall I suffer you? bring him hither to me. And Jesus rebuked the devil; and he departed out of him: and the child was cured from that very hour. Then came the disciples to Jesus apart, and said, Why could not we cast him out? And Jesus said unto them, Because of your unbelief: for verily I say unto you, If ye have faith as a grain of mustard seed, ye shall say unto this mountain, Remove hence to yonder place; and it shall remove; and nothing shall be impossible unto you." }
      ],
      date: "December 14, 2026",
      excerpt: "Peter wanted to pitch three tents on the mountain of glory; down in the valley, nine other disciples couldn't cast out a devil they had cast out before — one chapter, two failures, and neither one was really about demons.",
      body: [
        "Six days earlier Peter had made the single greatest confession in the Gospels — \"Thou art the Christ, the Son of the living God\" — and gotten a blessing for it. Then Jesus told him what being the Christ was actually going to cost, and Peter, fresh off his theology degree, tried to rebuke the Son of God for talking about a cross. That's the man God takes up a mountain six days later. Not the version of Peter you'd pick for the job. The only version God had. Keep that in your back pocket, because by the end of this study you're going to need the reminder that God routinely hands His glory to people who, a week earlier, were still getting corrected.",
        "\"And was transfigured before them: and his face did shine as the sun, and his raiment was white as the light.\" This is not a parable, not a vision in the night, not a dream Peter will have to interpret for the others in the morning. Three fishermen watched the same face they ate breakfast with start shining like the sun with their own open eyes, in real time, on an ordinary afternoon. And then the guest list arrives: Moses, who represents the entire Law, and Elijah, who represents the whole prophetic line, both of them gone from this earth for centuries, both of them standing there talking with Jesus like old colleagues comparing notes. Here's the detail worth sitting with before you move on: the Law and the Prophets didn't show up to upstage Jesus or share the stage with Him. They showed up to confirm Him. Everything Moses wrote and everything Elijah thundered had been pointing at this man the entire time, and for one unrepeatable afternoon on a mountain, the whole Old Testament got to stand next to the thing it had been prophesying about and finally say, yes, this is Him.",
        "And this is exactly where Peter — bless him — opens his mouth. \"Lord, it is good for us to be here: if thou wilt, let us make here three tabernacles; one for thee, and one for Moses, and one for Elias.\" Luke, writing with a little more mercy on his friend, adds the detail that saves this whole moment from being embarrassing and makes it merely human: Peter said this \"not knowing what he said.\" Three tents. One for Jesus, one for Moses, one for Elijah — equal billing, equal real estate, a nice little shrine on the mountain where this feeling could just stay forever. Here's my real question for you today: how much of your own spiritual life has been an attempt to build a tabernacle around a moment God never meant you to live in permanently? The worship night that moved you. The conference where you cried in the parking lot. The season when prayer felt easy. We are all, by instinct, tent-builders. We would all rather memorialize a glory we once felt than walk in obedience to a God we currently hear, and Peter is simply the first man honest enough, in the actual presence of the glory, to say the quiet part out loud.",
        "God does not let him finish the sentence. \"While he yet spake, behold, a bright cloud overshadowed them: and behold a voice out of the cloud, which said, This is my beloved Son, in whom I am well pleased; hear ye him.\" Notice what Heaven corrects and what it doesn't. God doesn't rebuke Peter's awe — awe was the right response. God interrupts the architecture. Peter wanted to build something to contain the glory. God wanted him to obey a voice. No tent gets pitched. No shrine gets built. Moses and Elijah simply are not mentioned again — the text says plainly that when the disciples lifted their eyes, \"they saw no man, save Jesus only.\" The Law gave way. The Prophets gave way. The only instruction left standing on that mountain, for Peter and for you, was two words: hear him. Not relive him. Not build around him. Hear him — present tense, ongoing, the same voice still giving instruction long after the brightness fades off the mountain and you're back down in traffic.",
        "Now fast-forward with me, because this is where the study gets its real weight. Decades later, an old man, writing near the very end of his life, sits down and defends the entire gospel he has preached by reaching back for exactly this memory: \"For we have not followed cunningly devised fables, when we made known unto you the power and coming of our Lord Jesus Christ, but were eyewitnesses of his majesty... And this voice which came from heaven we heard, when we were with him in the holy mount.\" That's Peter. Same man. Decades of preaching, storms of his own, a cross waiting for him just around the corner of church history, and when he needs the one memory sturdy enough to hold up the whole weight of his testimony, he doesn't reach for a sermon he preached or a miracle he performed. He reaches for the mountain. So don't let anybody talk you out of the value of a genuine encounter with God's glory — it marked Peter for the rest of his life. The mountain was real. It mattered. The only thing Peter got wrong in the moment was trying to live there instead of carrying it with him.",
        "Which brings us straight down the mountain, because Matthew will not let this story end on a high note, and neither will I. \"And when they were come to the multitude, there came to him a certain man, kneeling down to him, and saying, Lord, have mercy on my son: for he is lunatick, and sore vexed: for ofttimes he falleth into the fire, and oft into the water. And I brought him to thy disciples, and they could not cure him.\" Read that sentence slowly, because it is the whole sermon in one line. While three men were up a mountain watching glory, nine men were down in the valley failing in public. A desperate father. A son who keeps falling into fire and water because nobody can get the torment out of him. And the very men who had already been given authority to cast out devils — Matthew 10 says so in plain language, this was not new territory for them — stood there and could not do it. Here's my real question for you today, and I want you to actually feel the whiplash of it: have you ever noticed that the valley never waits politely for you to come down off your mountain before it hands you a problem bigger than your current level of obedience?",
        "Jesus doesn't diagnose the demon as unusually strong. He diagnoses the disciples. \"O faithless and perverse generation, how long shall I be with you? how long shall I suffer you? bring him hither to me.\" And when the boy is healed in a single sentence — no ceremony, no struggle, \"the child was cured from that very hour\" — the disciples pull Jesus aside, privately, probably a little stung, and ask the only honest question left: \"Why could not we cast him out?\" His answer should be tattooed on the inside of every believer's memory: \"Because of your unbelief: for verily I say unto you, If ye have faith as a grain of mustard seed, ye shall say unto this mountain, Remove hence to yonder place; and it shall remove; and nothing shall be impossible unto you.\" He didn't say their faith was too small in quantity. A mustard seed is the smallest seed there is — He is saying the smallest genuine faith outperforms the largest performed faith every single time. These were not powerless men. They had done this exact miracle before. What they didn't have, in that valley, on that day, was a faith currently alive enough to do it again.",
        "So here is the whole study laid end to end, and I need you to let both halves land at the same time instead of picking your favorite one. Three men had an unforgettable encounter with the glory of God and immediately tried to turn it into real estate. Nine men had access to the same authority and couldn't produce it when a terrified father needed it most. Both groups had a Jesus problem that wasn't really about Jesus — one group wanted to contain Him, the other group had quietly stopped depending on Him between miracles. Mountaintop encounters that never leave the mountain become souvenirs. Authority you were given once but haven't stayed hungry for becomes a story you tell about what you used to be able to do. Neither one heals the boy in the valley. Only a faith that is small, genuine and currently alive does that.",
        "So let me leave you with the actual charge of this text, because a study on the Transfiguration that stops at \"wasn't that beautiful\" has missed the entire second half of the chapter. Stop building tabernacles around the last time God moved in your life, and stop assuming that because you've cast this mountain down before, you don't need living faith to do it again today. The glory you saw was real — carry it the way Peter carried it, all the way to his last letter, as proof, not as a place to live. And the valley waiting for you after this devotional ends has a father in it, kneeling, asking you for the one thing a mountaintop memory cannot give him: mustard-seed faith, exercised right now, on the thing standing in front of you. Come down off the mountain. Hear Him — not the echo of what He said to you last year, Him, today. And when you get to the boy still falling into the fire, don't reach for the testimony of what you used to do. Reach for the faith you actually have right now, however small, and speak to the mountain. It will move. In Jesus' name, amen."
      ]
    },
    {
      slug: "so-great-faith",
      poster: "/assets/posters/study/so-great-faith.jpg",
      posterAlt: "Bible study poster: in golden daylight on a dusty Capernaum street beside the shimmering Sea of Galilee, a Roman centurion's silhouette bows with one fist to his chest before Jesus' robed silhouette, whose hand is raised toward a distant glowing window where a sick servant rises healed from his mat. So Great Faith, Matthew 8:5-10, 13.",
      title: "So Great Faith",
      verses: [
        { ref: "Matthew 8:5-10, 13", text: "And when Jesus was entered into Capernaum, there came unto him a centurion, beseeching him, And saying, Lord, my servant lieth at home sick of the palsy, grievously tormented. And Jesus saith unto him, I will come and heal him. The centurion answered and said, Lord, I am not worthy that thou shouldest come under my roof: but speak the word only, and my servant shall be healed. For I am a man under authority, having soldiers under me: and I say to this man, Go, and he goeth; and to another, Come, and he cometh; and to my servant, Do this, and he doeth it. When Jesus heard it, he marvelled, and said to them that followed, Verily I say unto you, I have not found so great faith, no, not in Israel. ... And Jesus said unto the centurion, Go thy way; and as thou hast believed, so be it done unto thee. And his servant was healed in the selfsame hour." },
        { ref: "Luke 7:6-9", text: "Then Jesus went with them. And when he was now not far from the house, the centurion sent friends to him, saying unto him, Lord, trouble not thyself: for I am not worthy that thou shouldest enter under my roof: Wherefore neither thought I myself worthy to come unto thee: but say in a word, and my servant shall be healed. For I also am a man set under authority, having under me soldiers, and I say unto one, Go, and he goeth; and to another, Come, and he cometh; and to my servant, Do this, and he doeth it. When Jesus heard these things, he marvelled at him, and turned him about, and said unto the people that followed him, I say unto you, I have not found so great faith, no, not in Israel." },
        { ref: "Psalm 107:20", text: "He sent his word, and healed them, and delivered them from their destructions." }
      ],
      date: "December 13, 2026",
      excerpt: "A Roman officer with a hundred men under his own command asked Jesus for nothing but a word — and Jesus called it the greatest faith He had found in anyone, Jew or Gentile.",
      body: [
        "Capernaum had already watched Jesus do more miracles than any other town could claim — fevers broken with a touch, unclean spirits cast out with a word, the sick carried in from every direction and carried home well. None of it made Him marvel. Not once. Then a Roman centurion walks up — a career officer serving the very empire occupying his own land — and in about four sentences does something nobody else in the Gospels manages: he makes the Son of God stop in the street and say, I have not found anything like this, not anywhere, not in Israel. Here's my real question for you today: if the greatest faith Jesus ever publicly praised came from a man with every religious reason to have none, what exactly do you think disqualifies you from the same compliment?",
        "Start with who's asking and who he's asking for, because both details matter more than we usually let them. \"There came unto him a centurion, beseeching him, And saying, Lord, my servant lieth at home sick of the palsy, grievously tormented.\" A centurion commanded somewhere around a hundred soldiers — not Rome's top brass, but a man with real authority over real lives, the kind of officer who gave an order and watched it obeyed without a flicker of hesitation. And he isn't here for himself. He isn't even here for a son or a wife. He is here, publicly, begging a Jewish rabbi on behalf of a servant — property, by the legal definition of his own world, replaceable, beneath the dignity of a public plea. Before this man says one word about faith, Luke tells you the kind of man he already was: the local elders show up ahead of him just to vouch for his character, saying \"he loveth our nation, and he hath built us a synagogue.\" He spent his own money on a house of worship for a God that wasn't even officially his. Faith like this doesn't start the day you need a miracle. It's been showing up quietly for years before anyone ever needed proof of it.",
        "Jesus answers the way you'd expect the most generous man who ever lived to answer: \"I will come and heal him.\" No hesitation, no interrogation about the servant's worth, no comment on the fact that walking into a Gentile centurion's house would make a Jewish rabbi ceremonially unclean by every rule the religious establishment lived and died by. Jesus offers to cross a line the whole system told Him not to cross, before anyone even finished asking Him to cross it. Sit with that for a second — the Author of the law was never once trapped by the fences other people built around it.",
        "And this is where the centurion does something that should startle you every time you read it: he talks Jesus out of coming. \"Lord, I am not worthy that thou shouldest come under my roof: but speak the word only, and my servant shall be healed.\" Read the shape of that sentence carefully, because it is the whole gospel compressed into one breath. He does not say, I'm not worthy, so I'll withdraw the request. He says, I'm not worthy — and here is what I need anyway. Here's my real question for you today: how much of your own prayer life has quietly collapsed into the first half of that sentence and never made it to the second? Plenty of us know exactly how unworthy we are. Far fewer of us keep asking boldly while we know it.",
        "Now watch him build the actual argument, because this is where a Roman soldier accidentally becomes one of the sharpest theologians in the New Testament. \"For I am a man under authority, having soldiers under me: and I say to this man, Go, and he goeth; and to another, Come, and he cometh; and to my servant, Do this, and he doeth it.\" Notice the logic: he isn't even claiming his own authority. He's a man under authority — a mid-ranking officer who answers to someone else — and even that borrowed, delegated sliver of command is enough to move men instantly, with no debate, with nothing but the word itself. So if a chain of command that thin can move soldiers on a syllable, he reasons, what do you think a word from the top of every chain of command that has ever existed can do to a fever? He never asks Jesus to touch anyone. He never asks Him to show up. He treats sickness itself like a private under orders — which, if Jesus really is who this soldier suspects He is, happens to be exactly what it already was.",
        "Here's the detail I need you to actually catch: the Gospels only record Jesus marveling twice in His entire earthly ministry, and the two moments are a study in themselves. Here, He marvels at faith — bold, undeserved, borrowed faith, from a Gentile soldier who had known Him for the length of one conversation. Later, in His own hometown, surrounded by people who had watched Him grow up, people who knew His mother and His brothers by name, Mark tells us plainly, \"he marvelled because of their unbelief.\" Set those two sentences side by side and let the irony do its work. Proximity to Jesus never once guaranteed faith in Jesus. The people standing closest to Him geographically produced the least of it on record, and a man with no religious business even approaching Him produced the most. Here's my real question for you today: has a lifetime of nearness to church, nearness to the Bible, nearness to people who talk about Jesus all day made you more like Nazareth, or more like this centurion?",
        "Luke's version of this same scene hands you one more phrase worth lingering on: \"say in a word, and my servant shall be healed.\" Not a touch. Not a house call. Not even eye contact — a word, spoken from a distance, doing the entire work by itself. And that was never a new idea Jesus introduced to Israel that afternoon. The psalmist had already written the pattern centuries earlier, describing exactly how God dealt with His own people in their worst distress: \"He sent his word, and healed them, and delivered them from their destructions.\" The word was always the delivery method, long before a Roman centurion ever showed up in Capernaum to prove it still worked on a Tuesday. You have access to that same mechanism right now, wherever you're reading this. You do not need Jesus to physically walk into your situation to believe your situation can still change. You need to actually believe the word He already sent.",
        "So here is the whole study, and I want you to carry it further than admiration for a story you've heard before. This man never once appealed to his worthiness, his rank, his money spent on that synagogue, or his good standing with the local elders. He appealed to authority — Jesus' authority, never his own — and that is the exact posture faith is supposed to take. Stop trying to get worthy enough to ask. Get specific enough to ask, and bold enough to keep asking while you remember exactly how unworthy you are. Speak the word over the thing that is grievously tormenting your household right now — not a vague hope, a specific word, the way this soldier named a specific need and trusted a specific authority to handle it without supervision. \"And his servant was healed in the selfsame hour.\" Not next week. Not once the circumstances cooperated. The selfsame hour. Say it out loud wherever you are: speak the word only. Then go your way, the way he did, and watch it be done unto you exactly as you believed. In Jesus' name, amen."
      ]
    },
    {
      slug: "stand-therefore",
      poster: "/assets/posters/study/stand-therefore.jpg",
      posterAlt: "Bible study poster: beneath a storm-torn night sky cracked open by a beam of gold dawn light, an armored warrior's silhouette plants his feet on a dark rocky ridge and raises a glowing shield against a volley of fiery darts streaking in from the darkness, a sword held low and ready in his other hand. Stand Therefore, Ephesians 6:10-18.",
      title: "Stand Therefore",
      verses: [
        { ref: "Ephesians 6:10-13", text: "Finally, my brethren, be strong in the Lord, and in the power of his might. Put on the whole armour of God, that ye may be able to stand against the wiles of the devil. For we wrestle not against flesh and blood, but against principalities, against powers, against the rulers of the darkness of this world, against spiritual wickedness in high places. Wherefore take unto you the whole armour of God, that ye may be able to withstand in the evil day, and having done all, to stand." },
        { ref: "Ephesians 6:14-18", text: "Stand therefore, having your loins girt about with truth, and having on the breastplate of righteousness; And your feet shod with the preparation of the gospel of peace; Above all, taking the shield of faith, wherewith ye shall be able to quench all the fiery darts of the wicked. And take the helmet of salvation, and the sword of the Spirit, which is the word of God: Praying always with all prayer and supplication in the Spirit, and watching thereunto with all perseverance and supplication for all saints;" },
        { ref: "2 Corinthians 10:3-5", text: "For though we walk in the flesh, we do not war after the flesh: (For the weapons of our warfare are not carnal, but mighty through God to the pulling down of strong holds;) Casting down imaginations, and every high thing that exalteth itself against God, and bringing into captivity every thought to the obedience of Christ;" }
      ],
      date: "December 12, 2026",
      excerpt: "Paul doesn't end his most doctrinally rich letter with a benediction. He ends it arming you for a fight you've probably been aiming at the wrong opponent your whole life.",
      body: [
        "Paul doesn't end the book of Ephesians with a benediction and a potluck sign-up sheet. He ends it arming you. Read the word that opens this whole passage and don't rush past it: \"Finally, my brethren.\" Finally — after three chapters on who you are in Christ, chosen before the foundation of the world, seated with Him in heavenly places, and three more chapters on how to walk that out in your marriage, your household, your workplace, Paul's closing move is not a summary. It's a weapons briefing. If the most doctrinally loaded letter in the New Testament ends at a battlefield, here's my real question for you today: what made you think your Christian life was supposed to end anywhere quieter than that?",
        "\"Be strong in the Lord, and in the power of his might.\" Watch the grammar before you watch the armor, because Paul hands you something most of us skip past in our hurry to get to the sword and the shield. He doesn't say be strong — full stop, like it's a personality trait you either have or don't. He says be strong in the Lord. Borrowed strength. Strength you're being strengthened into, not strength you're required to manufacture out of your own nerve. That distinction matters, because half of us have spent years trying to grit our way through spiritual warfare like it's a gym routine, and we keep wondering why we're the most exhausted Christians in the room. You were never told to be strong. You were told to be strong in a power that was never yours to begin with, and you don't need to audition for it. You just need to plug into it.",
        "Then comes the sentence that should rearrange how you've been diagnosing your own life: \"For we wrestle not against flesh and blood, but against principalities, against powers, against the rulers of the darkness of this world, against spiritual wickedness in high places.\" Flesh and blood — that's your mother-in-law. That's the coworker who takes credit for your work. That's the landlord, the ex, the committee that keeps voting against you, the body that won't cooperate with the diagnosis you were just handed. Paul isn't saying those people and problems aren't real. He's saying they are not the whole file. Behind the visible name on your grievance list there's an invisible rank you've never once addressed directly, and you've spent years fighting the wrong defendant in the wrong courtroom while the actual adversary sat untouched in the back row, perfectly content, delighted you never once called his name.",
        "So Paul does not tell you to simply feel strong. He tells you to put something on. \"Wherefore take unto you the whole armour of God, that ye may be able to withstand in the evil day, and having done all, to stand.\" Notice that phrase — the evil day — singular, specific, not every day, which means God isn't telling you your whole life is a war zone. He's telling you there will be a day, you don't get to pick which one, and the only people still standing on it will be the ones who already had the armor on before it arrived. You don't suit up during the ambush. You suit up on the ordinary Tuesday that looked like nothing, so that whatever day finally earns the word evil finds you dressed instead of undone.",
        "Walk through the pieces slowly, because Paul lists them like a quartermaster, not a poet, and every single one is doing a specific job. \"Having your loins girt about with truth\" — the belt, the one piece that holds everything else in place, which tells you plainly that if truth isn't cinched down first, the rest of the outfit is just decoration that falls apart the moment you have to move fast. \"The breastplate of righteousness\" — not your righteousness, which has holes in it you could drive a truck through on your best day, but the righteousness you were given the day you got saved, covering the one organ in your chest the enemy would most love a clean shot at. \"Feet shod with the preparation of the gospel of peace\" — Roman soldiers wore spiked sandals so they could hold ground on wet terrain without sliding backward, and Paul is telling you that peace, real gospel peace, is not what you feel once the fight is over. It's what keeps your footing while the ground underneath you is actively trying to take it.",
        "\"Above all, taking the shield of faith, wherewith ye shall be able to quench all the fiery darts of the wicked.\" Sit with that word all, because most of us have quietly rewritten this verse in our own heads to say some of the fiery darts — the ones we feel strong enough to deflect, while we just absorb the rest and call the burn marks character. Paul didn't write it that way. All. Every flaming accusation, every shame-soaked thought that shows up uninvited at two in the morning, every you'll-always-be-this-way whispered just loud enough to sound like your own voice — faith, held up correctly, puts those fires out before they ever reach the skin. And then \"the helmet of salvation,\" guarding the one place the enemy would love unrestricted access to most: your mind, your identity, the running commentary you believe about yourself when nobody else is in the room. Most spiritual collapses I have ever watched up close did not start with a moral failure. They started with an unguarded head.",
        "Now notice something almost comedic once you line the pieces up: belt, breastplate, shoes, shield, helmet — five pieces of defense, and exactly one item in the whole kit that can actually reach out and touch something. \"The sword of the Spirit, which is the word of God.\" One offensive weapon, and Paul won't even let you claim ownership of it — it's the sword of the Spirit, on loan, which means the only effective attack available to you in this entire war was never your cleverness, your willpower, or your best comeback in an argument. It's Scripture, spoken, the same weapon Jesus Himself reached for three separate times in a wilderness when the enemy came at Him personally, and He never improvised a single original line — He quoted Deuteronomy back at the devil until the devil had nowhere left to stand. If the Son of God needed the written word to win that fight, here's my real question for you today: what makes you think you'll out-argue hell with your own opinions?",
        "And right after the sword, before Paul even lets the sentence breathe, comes the piece most of us quietly forget is armor at all: \"Praying always with all prayer and supplication in the Spirit, and watching thereunto with all perseverance and supplication for all saints.\" Not a separate activity tacked onto the end of a list. The oil in the joints of everything you just put on. A belt that's never been prayed over is just a fashion choice. A sword that's never been prayed with is just a quote you memorized for decoration. Paul describes this same war to the Corinthians in almost identical terms: \"For though we walk in the flesh, we do not war after the flesh: for the weapons of our warfare are not carnal, but mighty through God to the pulling down of strong holds; casting down imaginations, and every high thing that exalteth itself against God, and bringing into captivity every thought to the obedience of Christ.\" Strongholds. Imaginations. High things that exalt themselves in your own head against what you already know to be true. That's where this war is actually being fought — not on a battlefield you could point to on a map, but between your own two ears, in the three seconds before you decide whether to believe the accusation or answer it.",
        "So here's my real question for you today, and I need you to actually answer it instead of nodding past it: who have you been fighting? Be honest with yourself for a second. Have you spent this past year swinging at your spouse, your boss, your bank account, your own reflection in the mirror — flesh and blood, every single time — while the actual rulers of darkness behind the scene got to watch you burn yourself out on the wrong opponent, completely unchallenged? Paul isn't telling you to stop dealing with people. He's telling you to stop mistaking people for the whole war. Pick up the belt of truth before you pick up another argument. Pray before you retaliate. Quote the word before you quote your feelings. And when the evil day finally does show up — not if, when — you will not be caught looking for a place to hide. You will already be dressed, already standing, already holding a shield that has put out worse fire than whatever is currently headed your way. Stand therefore. Not because the fight is small. Because the Armour was never small to begin with. In Jesus' name, amen."
      ]
    },
    {
      slug: "avenge-me-of-mine-adversary",
      poster: "/assets/posters/study/avenge-me-of-mine-adversary.jpg",
      posterAlt: "Bible study poster: at night, a widow's silhouette stands on the stone steps of a grand judgment hall pounding her fist on a great shut door, torches burning on either side, crooked scales of justice hanging nearby, while the indifferent judge sits lit in a window above and a crescent moon hangs over the rooftops. Avenge Me of Mine Adversary, Luke 18:1-8.",
      title: "Avenge Me of Mine Adversary",
      verses: [
        { ref: "Luke 18:1-8", text: "And he spake a parable unto them to this end, that men ought always to pray, and not to faint; Saying, There was in a city a judge, which feared not God, neither regarded man: And there was a widow in that city; and she came unto him, saying, Avenge me of mine adversary. And he would not for a while: but afterward he said within himself, Though I fear not God, nor regard man; Yet because this widow troubleth me, I will avenge her, lest by her continual coming she weary me. And the Lord said, Hear what the unjust judge saith. And shall not God avenge his own elect, which cry day and night unto him, though he bear long with them? I tell you that he will avenge them speedily. Nevertheless when the Son of man cometh, shall he find faith on the earth?" },
        { ref: "Luke 11:5-10", text: "And he said unto them, Which of you shall have a friend, and shall go unto him at midnight, and say unto him, Friend, lend me three loaves; For a friend of mine in his journey is come to me, and I have nothing to set before him? And he from within shall answer and say, Trouble me not: the door is now shut, and my children are with me in bed; I cannot rise and give thee. I say unto you, Though he will not rise and give him, because he is his friend, yet because of his importunity he will rise and give him as many as he needeth. And I say unto you, Ask, and it shall be given you; seek, and ye shall find; knock, and it shall be opened unto you. For every one that asketh receiveth; and he that seeketh findeth; and to him that knocketh it shall be opened." },
        { ref: "Galatians 6:9", text: "And let us not be weary in well doing: for in due season we shall reap, if we faint not." }
      ],
      date: "December 11, 2026",
      excerpt: "A widow with no money, no lawyer, and no name wore down a judge who feared nobody and answered to nothing. Jesus didn't tell that story to teach you about judges. He told it to ask one question: if that worked on him, what do you think it does to a Father who already loves you?",
      body: [
        "Luke hands you the point of the parable before he hands you the parable, which almost never happens and should make you sit up: \"he spake a parable unto them to this end, that men ought always to pray, and not to faint.\" Not a mystery to decode. Not a riddle for seminary. A stated purpose, printed in the margin before the story even starts, because Jesus knew exactly who He was talking to that day and knows exactly who's reading this today — a room full of people whose praying has a shelf life. We'll pray hard for a week. We'll pray hard for a month, if the need is sharp enough. And then the silence sets in, and we quietly reclassify the prayer as \"answered no\" just so we have permission to stop carrying it. Here's my real question for you today: what did you stop asking God for, not because you got an answer, but because you got tired of not having one?",
        "So picture the judge first, because Jesus draws him in exactly two phrases and wants you to feel the chill of both: \"a judge, which feared not God, neither regarded man.\" That's not neutral. That's a man with no ceiling above him and no accountability beside him — no fear of a holy God to restrain his power, no concern for public opinion to restrain his ego. In a culture where judges were supposed to be bound by both, this one answered to nothing and nobody. He is, by design, the worst possible candidate to ask for a favor. Jesus isn't warming you up with a kind king or a generous father in this one. He's starting you in the coldest room in the building on purpose, because that's the whole argument — watch what happens even here.",
        "Into that room walks a widow with exactly one line: \"Avenge me of mine adversary.\" No name. No property. No husband to speak for her, no son to stand behind her, which in that world meant no leverage of any kind — a woman the system was built to overlook, walking up to a man who'd already told you he doesn't care what anyone thinks of him. And she doesn't have an argument. She doesn't have evidence we're told about, a bribe, a connection, a clever legal angle. She has one sentence and the willingness to say it again. Some of you reading this today are in that exact position — you're not walking into this season with leverage, you're walking in with one request and a refusal to go quiet about it. Don't let the lack of leverage convince you that you also lack a case.",
        "Watch the judge's own confession, because Jesus lets him testify against himself: \"though I fear not God, nor regard man; Yet because this widow troubleth me, I will avenge her, lest by her continual coming she weary me.\" Read what actually moved him. Not pity. Not justice. Not a late-arriving conscience. Fatigue. I want to be honest with you here instead of pious — I don't know a single human being who hasn't, at some point, given somebody exactly what they wanted purely to make them stop asking. A toddler at a checkout line has figured out this entire parable without reading a word of it. The point isn't that persistence is a manipulation tactic you should run on God. The point is so much better than that: if a man with zero love in him can be moved by mere repetition, Jesus is building toward a God who has all the love in Him and none of the annoyance — \"shall not God avenge his own elect, which cry day and night unto him?\" That's not the same mechanism. That's the opposite character producing a far surer result.",
        "Now Luke had already handed you this logic once before, back in chapter eleven, and if you only know \"ask, seek, knock\" as a wall plaque you've never actually felt the scandal of the story it's attached to. A man's friend shows up at midnight needing bread, and he knocks on a neighbor's door at the worst possible hour. \"Trouble me not: the door is now shut, and my children are with me in bed; I cannot rise and give thee.\" That's a reasonable man giving a reasonable no. And then the line that does all the work: \"though he will not rise and give him, because he is his friend, yet because of his importunity he will rise and give him as many as he needeth.\" Importunity — a wonderful old word for being too persistent to be polite about it. Friendship alone wasn't enough to get him out of bed. Shameless, repeated asking was. And straight out of that scene, with no transition, Jesus says: \"ask, and it shall be given you; seek, and ye shall find; knock, and it shall be opened unto you.\" He puts that command directly beside a story about a grumpy man in his pajamas on purpose. If importunity works on reluctant neighbors and unjust judges, what exactly are you assuming it won't work on your Father?",
        "Notice the progression Jesus builds into those three verbs, because it's not decoration, it's an escalation: asking is the posture of a request, seeking is the posture of a search, knocking is the posture of someone who intends to get in. Most of us stop at asking once, politely, and then quietly file the request under \"well, if it's God's will.\" That's not always humility — sometimes that's just a more spiritual-sounding way to faint. The widow didn't ask once and walk away satisfied with having registered her complaint. She came back. And back. And back, until \"continual coming\" became the only phrase anybody needed to describe her. Here's my real question for you today: is what you call \"leaving it with God\" actually trust, or is it a dignified exit from a fight you got tired of showing up for?",
        "But don't skip past the part of the parable that keeps this honest instead of cheap: \"shall not God avenge his own elect, which cry day and night unto him, though he bear long with them?\" That phrase — though he bear long with them — is Jesus telling you up front that the speed of the answer and the certainty of the answer are two different promises. He does not say you'll never wait. He says the wait is not the same thing as a no, and the waiting is not evidence that nobody's listening on the other side of the door. That's exactly the hinge Paul grabs in Galatians when he tells a tired church, \"let us not be weary in well doing: for in due season we shall reap, if we faint not.\" Due season — not your season, not the season your patience runs out, a season that was already scheduled before you got desperate enough to start counting days. The widow's case had a due season too. She just didn't get to see the calendar.",
        "And then Jesus ends the whole parable with a question so sharp I think most of us would rather He hadn't asked it: \"Nevertheless when the Son of man cometh, shall he find faith on the earth?\" After telling you God avenges speedily, after proving even a corrupt judge eventually breaks, He still wonders aloud whether He'll find anyone still knocking by the time He arrives. That's not a contradiction. That's Him naming the actual danger in this story, and it was never the judge's hardness — it was always going to be your fatigue. The door being slow to open has ended more prayer lives than the door being shut forever ever has.",
        "So here is the whole study, and I want you to actually take it with you instead of just nodding at it: you are not more patient than God, and you are not more invested in your own case than He is in it. If a judge with no fear of God and no regard for man can be worn into justice by one woman's refusal to disappear, stop assuming the silence on your end of this prayer means no on His. Go back to that door. Ask again. Seek again. Knock again, loud enough and long enough that heaven starts recognizing your knock the way that judge learned to recognize hers. He bears long, but He does not bear forever, and He does not avenge slowly — He avenges speedily, the moment the due season arrives, and not one day before it was always going to. Say it with me, out loud, right where you are: I will not faint. In Jesus' name, amen."
      ]
    },
    {
      slug: "weep-not",
      poster: "/assets/posters/study/weep-not.jpg",
      posterAlt: "Bible study poster: at the stone gate of a hill town at dawn, a funeral bier carried by silhouetted men stops still as a robed figure reaches out to touch it, a grieving widow's silhouette standing beside it with her hand to her chest, pale morning light breaking through the gate arch behind them. Weep Not, Luke 7:11-17.",
      title: "Weep Not",
      verses: [
        { ref: "Luke 7:11-17", text: "And it came to pass the day after, that he went into a city called Nain; and many of his disciples went with him, and much people. Now when he came nigh to the gate of the city, behold, there was a dead man carried out, the only son of his mother, and she was a widow: and much people of the city was with her. And when the Lord saw her, he had compassion on her, and said unto her, Weep not. And he came and touched the bier: and they that bare him stood still. And he said, Young man, I say unto thee, Arise. And he that was dead sat up, and began to speak. And he delivered him to his mother. And there came a fear on all: and they glorified God, saying, That a great prophet is risen up among us; and, That God hath visited his people. And this rumour of him went forth throughout all Judaea, and throughout all the region round about." },
        { ref: "Psalm 68:5", text: "A father of the fatherless, and a judge of the widows, is God in his holy habitation." },
        { ref: "James 1:27", text: "Pure religion and undefiled before God and the Father is this, To visit the fatherless and widows in their affliction, and to keep himself unspotted from the world." }
      ],
      date: "December 10, 2026",
      excerpt: "Nobody sent for Him. A widow who had already buried a husband was walking behind her only son's coffin when Jesus met the funeral at the city gate, stopped the whole procession with two words, and put a living boy back in his mother's arms.",
      body: [
        "Start with the collision, because Luke sets this up like a director blocking a scene, two crowds walking straight at each other through the same narrow gate. \"He went into a city called Nain; and many of his disciples went with him, and much people.\" That's one crowd, moving toward the gate, full of momentum, following a Teacher whose last recorded miracle was healing a Roman centurion's servant from a distance with a single word. And \"now when he came nigh to the gate of the city, behold, there was a dead man carried out.\" That's the second crowd, moving the opposite direction, out through the same gate, carrying a coffin. Life walking in. Death walking out. Nobody arranged this meeting. Nobody sent word ahead. Two funeral processions — one for a miracle nobody had seen yet, one for a boy nobody could save — arrived at the same sixteen feet of stone archway at the same hour of the same morning. Here's my real question for you today: how many times has what looked like rotten timing in your life actually been God arriving at your gate at the exact minute He always intended to?",
        "Luke doesn't let you rush past who's in that coffin. \"The only son of his mother, and she was a widow.\" Read the stacking of loss in that one clause. She has already buried a husband. Now she buries the one human being left on earth obligated to feed her, defend her, and keep her name on a deed somewhere. In that world, a widow with no son had no income, no legal standing, no guaranteed roof — this funeral wasn't only grief, it was the quiet erasure of a woman's entire future, witnessed by \"much people of the city\" who had come to walk her into a life with nothing left in it. Some of you reading this today are not grieving one loss. You are grieving the second or third loss stacked on top of losses that never finished healing, and you have gotten very good at letting a crowd watch you carry it with a straight face.",
        "\"And when the Lord saw her, he had compassion on her, and said unto her, Weep not.\" Notice everything that did not happen before that sentence. She didn't send a messenger, the way Jairus did. She didn't fight through a crowd to touch His hem, the way the woman with the issue of blood did. She didn't have friends bold enough to tear open a roof. There is no recorded faith, no recorded request, not one word out of her mouth in the entire account. The text simply says He saw her. That is the whole mechanism of this miracle, and I want you to actually let it land: some of the greatest moves of God in your life are not going to be released by your faith statement. They are going to be released by the fact that He was already walking toward your gate before you knew enough to ask Him to.",
        "Now sit with the command itself, because \"weep not\" is either the cruelest thing you could ever say to a grieving widow, or it's the single most loaded sentence in the entire Gospel of Luke — and which one it is depends entirely on who's saying it. If I walked up to a funeral procession today and told the mother to stop crying, that would be, at minimum, bad manners, and at worst, somebody calling security. We don't get to say \"weep not\" to people in pain. We don't have the authority to back it up, so in our mouths it's just a demand for someone else's comfort. In His mouth, it's a promise with the power already loaded behind it. He never tells anyone to stop grieving unless He's about to make the grief obsolete in the next three verses. That's the difference between a platitude and a prophecy — and here's my real question for you today: when you've told somebody not to cry, were you actually carrying power to back it up, or were you just uncomfortable with their tears?",
        "\"And he came and touched the bier: and they that bare him stood still.\" Understand what a devout Jewish man was risking with that touch. The law was explicit — contact with a corpse, or with anything carrying one, made you ceremonially unclean for seven days, cut off from temple worship, required to go through purification rites before you could approach God again. Every rabbi walking in that crowd would have known to keep their distance from that bier on reflex. Jesus walks straight up and puts His hand on it. This is the same pattern you watch Him run over and over across the Gospels — He touches the leper instead of catching leprosy, He lets the woman with the issue of blood touch Him instead of catching her uncleanness, and now He touches a corpse instead of catching death. Every other contact with defilement in human history runs one direction: the clean thing gets contaminated. Jesus reverses the current every time He shows up. Death touched Him, and death is the one that didn't survive the contact.",
        "\"And he said, Young man, I say unto thee, Arise.\" Four words, spoken directly to a body that, by every medical and legal definition available in that century, could not hear them. That's the detail I need you to actually sit with instead of skimming past on your way to the miracle: Jesus talks to dead things as though they are still capable of obeying Him. Not pleading. Not praying over the body for an hour. A command, addressed personally — young man — to someone the whole watching crowd had already filed under finished. \"And he that was dead sat up, and began to speak. And he delivered him to his mother.\" Watch that last clause, because Luke didn't have to include it and chose to anyway. The miracle isn't finished at \"sat up.\" It isn't finished at \"began to speak.\" It's finished when the boy is physically placed back into the one relationship this whole scene was always about. Jesus didn't perform a resurrection and let the crowd handle logistics. He delivered him to his mother with His own hands, because the point was never the spectacle. The point was giving her son back.",
        "Now put this next to a promise God had already made about Himself long before Nain ever had a funeral to interrupt: \"A father of the fatherless, and a judge of the widows, is God in his holy habitation.\" That's not a verse improvised for this occasion. That's a job description written centuries earlier in the Psalms, and what happened at that gate was not a spontaneous act of kindness — it was God keeping a promise He'd put in writing long before this particular widow was born. Every time you read about Jesus stopping for an overlooked widow, an orphaned child, a beggar nobody else would acknowledge, you are not watching Him improvise compassion. You are watching Him enforce His own job description, verse by verse, gate by gate, century after century, right on schedule.",
        "And that is exactly why James will not let pure religion stay theoretical: \"Pure religion and undefiled before God and the Father is this, To visit the fatherless and widows in their affliction, and to keep himself unspotted from the world.\" Not correct doctrine recited well. Not a worship set that moves the room. Visiting. Showing up, in person, at somebody's affliction, the way Jesus showed up at a funeral He wasn't invited to. Here's my real question for you today: when is the last time your religion actually walked up to somebody's bier instead of just admiring the story of the One who did? There is a widow in your church directory, a fatherless kid in your neighborhood, a grieving coworker at the next desk, and pure religion was never going to be measured by how well you can preach this chapter. It's measured by whether you'll touch what everyone else keeps a respectful distance from.",
        "Watch what the crowd does once the boy sits up: \"there came a fear on all: and they glorified God, saying, That a great prophet is risen up among us; and, That God hath visited his people.\" Read that last phrase slowly, because it's the real headline of the whole chapter, bigger than the resurrection itself: God hath visited his people. Not merely performed a miracle for them. Visited them. Showed up in their grief without being summoned, the same way He's capable of showing up in yours. Some of you are walking behind your own coffin today — a marriage you buried, a business you buried, a diagnosis that read like a death sentence, a dream you've already started grieving in past tense. You didn't send for Him. You don't have to. He has a habit of arriving at exactly the gate where the funeral is leaving, and He is not intimidated by what's in the casket. Let Him touch whatever bier you're carrying. Let Him say to the thing in you that everyone else has already filed under finished: I say unto thee, arise. He still delivers sons back to their mothers, dreams back to their owners, and breath back to what the world already buried. In Jesus' name, amen."
      ]
    },
    {
      slug: "because-he-believed-in-his-god",
      poster: "/assets/posters/study/because-he-believed-in-his-god.jpg",
      posterAlt: "Bible study poster: inside a dark stone den, a shaft of rose-gold dawn light pours through a jagged crack in the rock ceiling onto a lone kneeling silhouette in prayer, flanked by two lions lying calm with their mouths sealed shut. Because He Believed in His God, Daniel 6.",
      title: "Because He Believed in His God",
      verses: [
        { ref: "Daniel 6:10", text: "Now when Daniel knew that the writing was signed, he went into his house; and his windows being open in his chamber toward Jerusalem, he kneeled upon his knees three times a day, and prayed, and gave thanks before his God, as he did aforetime." },
        { ref: "Daniel 6:16-23", text: "Then the king commanded, and they brought Daniel, and cast him into the den of lions. Now the king spake and said unto Daniel, Thy God whom thou servest continually, he will deliver thee. And a stone was brought, and laid upon the mouth of the den; and the king sealed it with his own signet, and with the signet of his lords; that the purpose might not be changed concerning Daniel. Then the king went to his palace, and passed the night fasting: neither were instruments of musick brought before him: and his sleep went from him. Then the king arose very early in the morning, and went in haste unto the den of lions. And when he came to the den, he cried with a lamentable voice unto Daniel: and the king spake and said to Daniel, O Daniel, servant of the living God, is thy God, whom thou servest continually, able to deliver thee from the lions? Then said Daniel unto the king, O king, live for ever. My God hath sent his angel, and hath shut the lions' mouths, that they have not hurt me: forasmuch as before him innocency was found in me; and also before thee, O king, have I done no hurt. Then was the king exceeding glad for him, and commanded that they should take Daniel up out of the den. So Daniel was taken up out of the den, and no manner of hurt was found upon him, because he believed in his God." },
        { ref: "Psalm 34:7", text: "The angel of the LORD encampeth round about them that fear him, and delivereth them." }
      ],
      date: "December 9, 2026",
      excerpt: "They combed an old man's whole career for one flaw and came up empty, so they made his prayers illegal instead — and the only thing that walked into that den with him was a habit nobody was watching, kept three times a day for years before anyone made it a crime.",
      body: [
        "Open to Daniel chapter six and meet a man with nothing left to confess. By this point Daniel is well past eighty, the last survivor of a generation deported out of Jerusalem as a teenager, and he has just been set over the entire Persian empire by a king who liked what he saw in him: \"an excellent spirit was in him.\" So the other presidents and princes went looking for ammunition — some scandal, some skimmed tax, some forged contract — and Scripture tells you plainly how that search ended: \"they could find none occasion nor fault; forasmuch as he was faithful, neither was there any error or fault found in him.\" Read that twice. A lifetime under a microscope, decades inside a pagan government that ran on bribery and backstabbing, and the only verdict his enemies could return was clean. Here's my real question for you today: if the people who wanted you gone spent a year combing through your whole life for one crack, what would they actually find?",
        "Since they couldn't attack the man, they attacked the one thing they knew he wouldn't bend on. \"We shall not find any occasion against this Daniel, except we find it against him concerning the law of his God.\" So they flattered a vain king into signing a thirty-day decree — no prayer to any god or man but Darius, on pain of the lions' den — and handed him a law he didn't realize was a trap built for exactly one old man. It's almost funny, if it weren't so familiar: the fastest way to corner a righteous person is rarely to attack their character. It's to make their devotion illegal and call it policy, then stand back and let the policy do what the accusations never could.",
        "\"Now when Daniel knew that the writing was signed, he went into his house.\" Watch what he does not do. He does not call an emergency council. He does not lawyer up, petition the court, or quietly suspend his habits for thirty days until the heat dies down — which, let's be honest, every one of us would call \"wisdom\" if we did it ourselves. He goes home, \"and his windows being open in his chamber toward Jerusalem, he kneeled upon his knees three times a day, and prayed, and gave thanks before his God, as he did aforetime.\" As he did aforetime. Not a new performance staged for the crisis — the plain continuation of an old, unglamorous discipline that nobody had been watching until a law made it visible. Here's my real question for you today: what do you keep doing in private, when nothing is forcing you to, that you'd quietly let slide the day it got expensive? Daniel's courage at the den was not improvised. It had already been rehearsed, three times a day, for decades, in a room nobody was checking.",
        "They catch him exactly where they expected to, and the machinery moves fast. \"Then the king commanded, and they brought Daniel, and cast him into the den of lions.\" Darius, to his credit, is sick about it — he spends the whole day, the text says, trying to find a legal way out, and can't, because he's signed a law of the Medes and Persians, which altereth not. So they bring \"a stone\" and lay it \"upon the mouth of the den; and the king sealed it with his own signet, and with the signet of his lords; that the purpose might not be changed concerning Daniel.\" Notice the overkill — not one seal but two, the king's own ring stacked on top of his nobles', security piled on security against the chance that anyone, even the king himself, might lose his nerve in the night. They weren't just sealing a stone. They were trying to seal an outcome.",
        "And then the king goes home to the strangest night of his reign: \"he passed the night fasting: neither were instruments of musick brought before him: and his sleep went from him.\" Sit with that for a second. The man who signed the death warrant is the one who can't eat, can't be entertained, can't sleep — while the man he condemned is, as far as the text ever tells us, perfectly at rest on a stone floor surrounded by hungry lions. That is not a detail the Holy Spirit wants you to skim past. Obeying God can put you in a den. Betraying your own conscience can put you in a sleepless palace with the music turned off. I'll let you decide for yourself which room you'd rather be sealed into for the night.",
        "\"Then the king arose very early in the morning, and went in haste unto the den of lions.\" Not a servant sent to check for him. The king himself, at dawn, running. \"And when he came to the den, he cried with a lamentable voice unto Daniel: O Daniel, servant of the living God, is thy God, whom thou servest continually, able to deliver thee from the lions?\" Read that question again and notice who's actually asking it. A pagan emperor, standing over a sealed pit, shouting the exact question every skeptic eventually asks in their own version of the dark — is your God really able? Most people only ever ask that question once they're standing exactly where Darius was standing. Some of you reading this today are standing there right now, and you already know it.",
        "The answer comes back up out of the pit, unhurried, almost courteous: \"O king, live for ever.\" Then the line this whole chapter has been building toward: \"My God hath sent his angel, and hath shut the lions' mouths, that they have not hurt me: forasmuch as before him innocency was found in me; and also before thee, O king, have I done no hurt.\" Not an empty den. Not tame lions, not a miracle of appetite — real lions, with a real angel sent to physically shut real jaws. And this was never a one-off rescue improvised at midnight; it's a standing policy heaven had already named long before Daniel ever saw the inside of that pit: \"The angel of the LORD encampeth round about them that fear him, and delivereth them.\" The angel wasn't dispatched in a panic. He was already stationed. Daniel simply became the specific address he was sent to that particular night.",
        "And then comes the sentence this entire chapter has been walking toward, the one line of commentary Scripture bothers to add after the rescue: \"no manner of hurt was found upon him, because he believed in his God.\" Not because he was innocent of the charges — he was, but notice that's not the stated reason. Not because he was too valuable to lose. Not because Darius had grown fond of him. Because he believed. Faith is named as the operating cause here, not status, not character references, not even the spotless record. And the chapter refuses to leave that verdict vague: the same men who framed him are thrown into that same den with their wives and children, \"and the lions had the mastery of them, and brake all their bones in pieces or ever they came at the bottom of the den.\" Same pit. Same lions. Same night, more or less. Entirely different outcome — because the den was never actually the variable in this story. The man walking into it always was.",
        "So here is the whole study in one line, and I want you to actually hear it before you close this page: you do not decide who you'll be in the den. You decide that now, with the windows open and nobody checking, long before any stone gets rolled across your life. Some of you are living under your own version of that thirty-day decree right now — a season, a job, a family, a culture that has quietly made your devotion inconvenient and is simply waiting to see if you'll pull the windows shut to survive it. Don't. Keep kneeling toward whatever your Jerusalem is. Keep the hours nobody applauds and nobody audits. Let them seal the stone if they insist on it — a sealed stone has never once been a real problem for the God who already has an angel standing by, assigned to you, before you ever needed him. He shut the lions' mouths for a man who simply kept doing, under threat of death, what he had always done in secret, for free, when it cost him nothing but the discipline. He has not grown slower since Babylon, and He has not run out of angels. In Jesus' name, amen."
      ]
    },
    {
      slug: "why-didst-thou-doubt",
      poster: "/assets/posters/study/why-didst-thou-doubt.jpg",
      posterAlt: "Bible study poster: on a storm-tossed, moonlit sea at night, Peter's silhouette reaches one hand toward Jesus, who stands calm and glowing atop the water with his own hand outstretched to catch him, lightning flashing in the distance and the disciples' small boat waiting behind. Why Didst Thou Doubt?, Matthew 14:22-33.",
      title: "Why Didst Thou Doubt?",
      verses: [
        { ref: "Matthew 14:25-31", text: "And in the fourth watch of the night Jesus went unto them, walking on the sea. And when the disciples saw him walking on the sea, they were troubled, saying, It is a spirit; and they cried out for fear. But straightway Jesus spake unto them, saying, Be of good cheer; it is I; be not afraid. And Peter answered him and said, Lord, if it be thou, bid me come unto thee on the water. And he said, Come. And when Peter was come down out of the ship, he walked on the water, to go to Jesus. But when he saw the wind boisterous, he was afraid; and beginning to sink, he cried, saying, Lord, save me. And immediately Jesus stretched forth his hand, and caught him, and said unto him, O thou of little faith, wherefore didst thou doubt?" },
        { ref: "Psalm 107:23-30", text: "They that go down to the sea in ships, that do business in great waters; These see the works of the LORD, and his wonders in the deep. For he commandeth, and raiseth the stormy wind, which lifteth up the waves thereof. They mount up to the heaven, they go down again to the depths: their soul is melted because of trouble. They reel to and fro, and stagger like a drunken man, and are at their wits' end. Then they cry unto the LORD in their trouble, and he bringeth them out of their distresses. He maketh the storm a calm, so that the waves thereof are still. Then are they glad because they be quiet; so he bringeth them unto their desired haven." },
        { ref: "Isaiah 43:2", text: "When thou passest through the waters, I will be with thee; and through the rivers, they shall not overflow thee: when thou walkest through the fire, thou shalt not be burned; neither shall the flame kindle upon thee." }
      ],
      date: "December 8, 2026",
      excerpt: "Eleven men stayed dry in the boat and watched one man ask to get out. He walked on actual water, started sinking the moment he traded his eyes for the wind, and got corrected only after the same hand had already caught him — that's the whole doctrine of faith in one verse.",
      body: [
        "Start with the detail everybody skips past on the way to the miracle: the disciples were in that boat because Jesus put them there. \"Jesus constrained his disciples to get into a ship, and to go before him unto the other side\" — constrained, not suggested. This was not a detour from obedience. This was obedience, in real time, and it sailed them straight into a headwind in the middle of the night with no Jesus in sight. Somewhere up a mountain, alone, He was praying — not absent, not distracted, not unaware, just not visible yet. Here is the first thing this story needs to correct in you before it corrects Peter: doing exactly what God told you to do has never once been a guarantee against wind. Some of your worst storms did not arrive because you disobeyed. They arrived because you obeyed, and the obedience came with weather nobody warned you about.",
        "And look how long He let it run. \"The fourth watch of the night\" — somewhere between three and six in the morning, which means these men had already been fighting that sea since sundown. Hours of rowing nowhere. Hours of arms burning and sails useless, with the wind, Matthew says plainly, \"contrary\" — not absent, not light, actively against them the entire time. The psalmist has stood in this exact boat before: \"they reel to and fro, and stagger like a drunken man, and are at their wits' end.\" Not frightened sailors. Drunk-looking sailors, out of options, out of technique, out of the version of themselves that had a plan. Notice what it takes to get there — not the first wave, not the first hour. Here's my real question for you today: how many hours of your own strength do you usually have to burn through before you get honest enough to actually cry out? Because the psalm is specific about the order — \"then they cry unto the LORD in their trouble\" — the crying out is not the first move. It is usually the last one, and heaven, strangely, is in no hurry to rush you past the hours that finally produce it.",
        "So into the fourth watch, into the exhaustion, walks something that should have been pure relief and instead produced pure terror. \"When the disciples saw him walking on the sea, they were troubled, saying, It is a spirit; and they cried out for fear.\" Think about what just happened. The Man who could have ended this storm with a sentence shows up walking on top of the very thing trying to drown them, and the response is not worship — it's a scream. They had a category for drowning. They had no category for a Savior who strolls across the problem like it's solid ground, so they filed Him under ghost story instead. I find that both tragic and, if we're honest, extremely us. We ask God for deliverance and then panic when it doesn't arrive dressed the way we expected. A door closes and we call it abandonment instead of protection. A friend's hard word lands and we call it betrayal instead of rescue. Jesus has to correct the terror before He can even get to the miracle: \"Be of good cheer; it is I; be not afraid.\" Sometimes the first deliverance you need is simply recognizing that the thing walking toward you across your impossible water is Him, and not one more threat to catalogue.",
        "Now watch who speaks next, because this is where the story stops being about ten men and starts being about one. \"Peter answered him and said, Lord, if it be thou, bid me come unto thee on the water.\" Ten other disciples are in that boat hearing the exact same voice, watching the exact same impossible sight, and not one of them asks for anything. They'll settle for a Savior who calms the sea from a comfortable distance. Peter is the only man in the boat reckless enough, or hungry enough, to ask for an invitation onto the very water that had been trying to kill him an hour ago. I want to be fair to the other ten — staying in the boat and believing is still believing. But let's not pretend it's the same category of faith as the man who said, essentially, if that's really You, don't just fix my storm, let me walk on it. Most of us have trained ourselves to admire Peter's sinking and skip right past the part where, for a few impossible seconds, that man did the one thing nobody else in human history had ever done outside of Jesus Himself. Don't let the correction at the end of this story erase the miracle in the middle of it.",
        "\"And he said, Come. And when Peter was come down out of the ship, he walked on the water, to go to Jesus.\" Read that slowly, because we tend to rush straight to the sinking and skip the part where it actually worked. The water held him. Not symbolically — actually, physically held a full-grown man's weight, step after step, across a surface that had been heaving the boat around for six straight hours. Here's my real question for you today: when was the last time you let yourself fully register the moments your faith actually worked, instead of only remembering the moment it wobbled? Peter walked on water. That happened. The text does not let a single verse go by before telling you something went wrong, but it also doesn't erase that it was, for a stretch of real time, genuinely true. If the only part of your story you've memorized is the part where you started sinking, you have been editing out your own miracle.",
        "Then comes the hinge the whole account turns on, one plain little clause doing more theological work than most entire sermons: \"But when he saw the wind.\" Not when the wind got worse — Matthew never says the storm intensified. Peter's circumstances did not change. His sightline did. He had been walking toward a Person; now he is staring at a problem. That is the entire mechanism of every spiritual collapse I have ever watched up close, including my own: not new weather, just a redirected gaze. The wind that was blowing the whole time he was walking fine suddenly became unbearable the moment it became the main thing he was looking at, instead of the side detail underneath where he was actually headed. You do not need worse news to go under. You just need to trade your eyes.",
        "\"He was afraid; and beginning to sink, he cried, saying, Lord, save me.\" Three words. No theology, no apology, no explanation of how he got himself into this — just the rawest, most reduced prayer in the entire New Testament, shouted by a man who, ten seconds earlier, had been doing the impossible. And watch the response time: \"immediately Jesus stretched forth his hand, and caught him.\" Not after a lecture. Not after Peter swam the rest of the way to prove he meant it. Immediately. There was no probationary period between the cry and the catch, no fine print, no \"let's see how serious you are about this\" — just a hand, already moving before the water finished closing over his ankles. I need somebody reading this today to hear that the three-word prayer you're embarrassed to pray out loud — Lord, save me, nothing fancier than that — is not too small for an immediate answer. It is, apparently, exactly the size heaven responds to fastest.",
        "And only then, after the hand has already caught him, after he is already safe, does the correction come: \"O thou of little faith, wherefore didst thou doubt?\" Notice the order, because we preach this backwards constantly. Jesus does not make Peter's rescue conditional on first passing a faith inspection. He catches him, and corrects him, in that order, while Peter is still dripping, already held, already secure in the grip of the very hand he doubted could reach him. That is the doctrine most of us never fully believe about ourselves: God can hold you and correct you in the very same motion. He is not waiting for you to get your doubt sorted out before He'll catch you, and He is not going to pretend your doubt didn't happen just because He caught you anyway. Grace gets there first. Honesty comes right after, spoken by Someone whose hand is already under you.",
        "And the storm doesn't just stop for Peter — it stops for everybody once he's back in the boat with the rest of them. \"When they were come into the ship, the wind ceased.\" One man's sinking moment becomes the whole crew's calm. And watch what comes out of eleven mouths that had called Him a ghost a few minutes earlier: \"Of a truth thou art the Son of God.\" Not merely a miracle worker. Not merely a teacher who can do unusual things with weather. The Son of God — the highest confession any of them had spoken yet, produced not by the parts of the story that went smoothly, but by the parts that nearly drowned a man. Put this next to Isaiah's old promise and watch it click into place: \"When thou passest through the waters, I will be with thee; and through the rivers, they shall not overflow thee.\" Not around the waters. Through them. The promise was never a guarantee of dry weather. It was a guarantee of company in wet weather, and a hand fast enough to reach you before the water finishes what it started.",
        "So here is the charge, and I want to be plain about which half of this story most of us actually need. Some of you have never once gotten out of the boat — you've spent your whole walk with God admiring other people's water-walking from a safe, dry, theologically correct distance, and it is time to ask for your own invitation: Lord, if it be Thou, bid me come. But some of you got out, started sinking the moment the wind got loud in your ears, and have spent years since then too ashamed of verse thirty to remember that verse twenty-nine actually happened to you. Stop rehearsing only your sinking. Go back and reclaim the steps you actually took on water that should have swallowed you. And whichever half you're in today, say the prayer that needs no polishing and no apology: \"Lord, save me.\" Say it exactly that plain. Because the same hand that was already moving before Peter's foot ever touched bottom is not slower for you, and the same Voice that corrected him only after He caught him is not waiting for you to clean up before He'll reach you. Get out of the boat. Keep your eyes on the Man, not the wind. And if you feel yourself going under anyway, you already know the only three words this whole account was ever building toward. He maketh the storm a calm. He always has. In Jesus' name, amen."
      ]
    },
    {
      slug: "bless-me-indeed",
      poster: "/assets/posters/study/bless-me-indeed.jpg",
      posterAlt: "Bible study poster: at sunrise, a lone silhouetted figure stands beside a broken boundary stone — one half dark, one half catching the light — with an arm lifted toward a vast golden-green field opening out to the horizon, birds rising overhead. Oh That Thou Wouldest Bless Me Indeed, 1 Chronicles 4:9-10.",
      title: "Oh That Thou Wouldest Bless Me Indeed",
      verses: [
        { ref: "1 Chronicles 4:9-10", text: "And Jabez was more honourable than his brethren: and his mother called his name Jabez, saying, Because I bare him with sorrow. And Jabez called on the God of Israel, saying, Oh that thou wouldest bless me indeed, and enlarge my coast, and that thine hand might be with me, and that thou wouldest keep me from evil, that it may not grieve me! And God granted him that which he requested." },
        { ref: "Genesis 35:16-18", text: "And they journeyed from Bethel; and there was but a little way to come to Ephrath: and Rachel travailed, and she had hard labour. And it came to pass, when she was in hard labour, that the midwife said unto her, Fear not; thou shalt have this son also. And it came to pass, as her soul was in departing, (for she died) that she called his name Benoni: but his father called him Benjamin." },
        { ref: "James 4:2-3", text: "Ye lust, and have not: ye kill, and desire to have, and cannot obtain: ye fight and war, yet ye have not, because ye ask not. Ye ask, and receive not, because ye ask amiss, that ye may consume it upon your lusts." }
      ],
      date: "December 7, 2026",
      excerpt: "Jabez gets two verses in nine chapters of pure genealogy, a mother who named him Sorrow at birth, and the shortest answered prayer in the whole Bible. If a name like that could be overruled, so can yours.",
      body: [
        "Open your Bible to 1 Chronicles chapter 4 and brace yourself, because for the better part of nine chapters this book is doing exactly one thing: it is begetting. So-and-so begat so-and-so, who begat so-and-so, who begat a man whose entire existence most of us know only because his name appears once between two other names nobody has ever preached a sermon about. It is, by any honest literary standard, the least exciting reading material in the whole canon of Scripture — until, without warning, right there in the middle of verse nine, the genealogy just stops. The Holy Spirit, who had been perfectly content to let hundreds of names fly by without a word of commentary, suddenly hits the brakes on one man long enough to tell us something about him. That is not an accident. That is an editor making a decision. And if God thought this man's two verses were worth interrupting a nine-chapter list for, I would suggest you and I owe him the same courtesy.",
        "Here is what earns him the interruption: \"his mother called his name Jabez, saying, Because I bare him with sorrow.\" Jabez, in the Hebrew, is built on the word for pain — his own mother looked at this newborn and named him Sorrow, Pain, Trouble, take your pick of the translation, and that name followed him into every introduction for the rest of his life. Every time somebody called out across a field or a market, they were not just making a sound — they were saying, \"Hey, Sorrow, over here.\" Imagine carrying that into every room you ever walked into. Some of you do not have to imagine it. You were named — maybe not on a birth certificate, but somewhere just as permanent — by somebody's worst day. A father's disappointment. A mother's exhaustion. A diagnosis. A failure you had years ago that somehow became the headline of who people decided you were. You have been answering to a name you never agreed to for longer than you'd like to admit.",
        "Scripture actually hands us the exact same scene from the other side a few books earlier, and it is worth setting them side by side. Rachel is dying in childbirth on the road to Ephrath — the text does not soften it, it says plainly, \"as her soul was in departing, (for she died)\" — and with the last breath she has, in the worst moment of her entire life, she names her son Ben-oni. Son of my sorrow. That is the name a dying woman's grief wrote over a newborn baby, and if nobody had stepped in, that child carries \"son of my sorrow\" into every day of his life, the same as Jabez did. But somebody did step in. \"His father called him Benjamin\" — son of the right hand. Same child. Same hard labour. Same devastating morning. Two completely different names, because one parent's grief got the final word and the other parent's faith got the final word instead. That is the whole doctrine in a single verse: the name spoken over you in your hardest hour is real, but it does not automatically get to be the name you keep.",
        "Here's my real question for you today: who is doing the renaming in your life right now — your sorrow, or your God? Because Jabez never got a Jacob standing over his cradle to rename him on the spot. Nobody rescued his paperwork. So he had to do something far harder than receive a new name from somebody else — he had to go over his own mother's head, straight to the God of Israel, and ask for one himself. Listen to the shape of this prayer, because it is a masterclass in asking: \"Oh that thou wouldest bless me indeed, and enlarge my coast, and that thine hand might be with me, and that thou wouldest keep me from evil, that it may not grieve me!\" Four requests, stacked like steps. Bless me indeed — not the thin, technical, box-checking kind of blessing, but the real thing, the kind that actually changes a life. Enlarge my coast — give me more territory than my sorrow left me standing on. Let thine hand be with me — do not just bless the ground and walk away, stay present in it. And keep me from evil, that it may not grieve me — protect the harvest so the next sorrow does not come back and undo what you just gave. That is not a timid man whispering a polite request between two apologies. That is a man named Pain, demanding, on the authority of covenant, to be blessed indeed.",
        "And can we be honest about how we actually pray compared to that? Most of us pray like we are trying not to wake God up. Lord, if it's not too much trouble, and only if it's convenient, and I don't want to be greedy, but if you have a spare moment somewhere between galaxies. Jabez did not pray that prayer. He prayed like a man who had decided the name on his birth record was not getting the last word. Now, before you turn this into permission to demand anything your flesh has ever wanted, James hands us the other half of the doctrine, and it is not optional: \"Ye have not, because ye ask not. Ye ask, and receive not, because ye ask amiss, that ye may consume it upon your lusts.\" So there are two ways to fail at this. You can fail by never asking — sitting quietly inside the name your sorrow gave you, assuming boldness is for other people. Or you can fail by asking for the wrong thing entirely, dressing up appetite as prayer and wondering why heaven never answers. Jabez threads the needle perfectly. Look again at what he actually asked for — territory, presence, protection. Not revenge on the brothers who outranked him. Not comfort. Not an easier life. He asked God to enlarge him, not to shrink the assignment.",
        "Then comes one of the shortest, heaviest sentences in the entire Bible: \"And God granted him that which he requested.\" Seven words. No drawn-out account of a famine survived or a battle won — the text does not even bother, because the sentence itself is the whole point. A man named Sorrow asked God, specifically and boldly, to overrule the name he had been given, and God simply said yes. Not eventually. Not with conditions buried in fine print. Granted. If you only remember one sentence from a book of genealogies most people skip entirely, let it be that one.",
        "So put Jabez and Benjamin next to each other one more time, because together they are preaching the same sermon from two different directions. One baby got rescued from his mother's grief by a father who spoke faith over him before the child ever opened his mouth. The other baby had no one to rescue him, so he grew up, found his own voice, and went over everybody's head to rename himself in prayer. Both of them prove the exact same thing: the name sorrow gives you at your lowest moment is real, but it is never final. Somebody can speak over you. Or, when nobody does, you can learn to speak for yourself, straight to the God who is still listening long after the room that named you has gone quiet.",
        "So here is the charge. Stop introducing yourself with the name your worst season gave you. Stop answering to Broke, to Left Behind, to Not Enough, to Too Far Gone, as if that is the entry in the family record that gets to stand. You have the same God Jabez had, and he has not gotten any smaller or any stingier since Chronicles was written. So pray like Jabez prayed — out loud, specifically, without apologizing for wanting more room than your pain left you standing on. Say it right now: \"Oh that thou wouldest bless me indeed, and enlarge my coast, and that thine hand might be with me, and that thou wouldest keep me from evil, that it may not grieve me.\" Say it like you mean it, because the last time somebody prayed that prayer and meant it, the very next sentence in the Bible was, \"And God granted him that which he requested.\" He is not done granting. In Jesus' name, amen."
      ]
    },
    {
      slug: "set-the-singers-before-the-army",
      poster: "/assets/posters/study/set-the-singers-before-the-army.jpg",
      posterAlt: "Bible study poster: at dawn in the wilderness of Tekoa, a line of white-robed singers with lifted hands and small cymbals stands at the front of Judah's silhouetted army on a high red-rock ridge, facing a vast enemy camp far below already breaking apart in distant smoke and disorder, lit in deep rose, terracotta, and gold. Set the Singers Before the Army, 2 Chronicles 20:17, 21-22.",
      title: "Set the Singers Before the Army",
      verses: [
        { ref: "2 Chronicles 20:3-4, 12", text: "And Jehoshaphat feared, and set himself to seek the LORD, and proclaimed a fast throughout all Judah. And Judah gathered themselves together, to ask help of the LORD: even out of all the cities of Judah they came to seek the LORD. ... O our God, wilt thou not judge them? for we have no might against this great company that cometh against us; neither know we what to do: but our eyes are upon thee." },
        { ref: "2 Chronicles 20:15, 17", text: "Thus saith the LORD unto you, Be not afraid nor dismayed by reason of this great multitude; for the battle is not yours, but God's. ... Ye shall not need to fight in this battle: set yourselves, stand ye still, and see the salvation of the LORD with you, O Judah and Jerusalem: fear not, nor be dismayed; to morrow go out against them: for the LORD will be with you." },
        { ref: "2 Chronicles 20:21-22", text: "And when he had consulted with the people, he appointed singers unto the LORD, and that should praise the beauty of holiness, as they went out before the army, and to say, Praise the LORD; for his mercy endureth for ever. And when they began to sing and to praise, the LORD set ambushments against the children of Ammon, Moab, and mount Seir, which were come against Judah; and they were smitten." }
      ],
      date: "December 6, 2026",
      excerpt: "Three armies marched on Jehoshaphat with more men than Judah could count, and his battle plan put no soldier in the front line — he sent the choir out first, and watched God win a war that Judah never got close enough to fight.",
      body: [
        "Here's how the message reached Jehoshaphat: there cometh a great multitude against thee. Not a raiding party. A coalition — Moabites, Ammonites, and the men of Mount Seir, three nations that normally couldn't agree on anything, suddenly perfectly united around the one project of erasing Judah off the map. And the text doesn't make Jehoshaphat into some fearless action hero who shrugs this off. It says, plainly, in four words that every honest believer should be grateful made it into Scripture: \"Jehoshaphat feared.\" Not Jehoshaphat strategized. Not Jehoshaphat calculated troop ratios. He feared — and then, in the very same sentence, before the fear had time to finish doing its damage, he did the one thing fear almost never lets a man do quickly: he set himself to seek the LORD. Let that order register, because it's the whole doctrine of the chapter in miniature. He didn't wait to stop being afraid before he turned to God. He brought God the fear itself, fresh, while it was still shaking in his hands.",
        "So he calls the whole nation to Jerusalem — every city of Judah emptied into one courtyard, which tells you this was not a private crisis he intended to manage quietly on his own. And when he finally opens his mouth to pray in front of all of them, listen to how the prayer ends, because it is not the ending a king is supposed to give his own army the night before a battle: \"O our God, wilt thou not judge them? for we have no might against this great company that cometh against us; neither know we what to do: but our eyes are upon thee.\" Read that twice. The king just stood in front of his own soldiers and announced, out loud, on the record, that he had no plan. No strategy. Not even a theory. In an era when a king's entire job description was projecting confidence his army could borrow, Jehoshaphat looks at the single greatest threat his kingdom has ever faced and says the one sentence that sounds the least like leadership: we don't know what to do. And then he says the sentence that actually is leadership: but our eyes are upon thee. Here's my real question for you today — when you genuinely don't know what to do, is your honest answer closer to Jehoshaphat's prayer, or are you still out there pretending you've got a plan nobody handed you?",
        "And notice who answers him. Not a general. Not a prophet with a famous résumé. \"Jahaziel the son of Zechariah... a Levite,\" a man who gets exactly one verse of biography in the whole Bible and then disappears from the record forever, stands up in the middle of that congregation and says words that didn't come from his own courage, because by every account the man had none to speak of until the Spirit of the LORD came upon him in that exact moment: \"Be not afraid nor dismayed by reason of this great multitude; for the battle is not yours, but God's.\" Sit with that sentence, because it is doing something most of us never actually let it do: it is taking the battle out of Jehoshaphat's hands entirely. Not lightening his load. Not promising him backup. Transferring ownership. The fight Jehoshaphat thought belonged to him, the fight that had him afraid enough to call a national fast, was never actually his fight to win or lose in the first place. It had just been misfiled under his name.",
        "Then comes the instruction that should stop you cold if you've ever actually tried to follow it: \"Ye shall not need to fight in this battle: set yourselves, stand ye still, and see the salvation of the LORD with you.\" Stand still. In front of three invading armies. That is not a phrase this story invented out of nowhere — centuries earlier, with Pharaoh's chariots closing in and the Red Sea standing in front of them with no visible way through, Moses told a terrified nation almost the identical sentence: \"Fear ye not, stand still, and see the salvation of the LORD... The LORD shall fight for you, and ye shall hold your peace.\" Two completely different generations, two completely different enemies, water in one case and an army in the other, and heaven gives the exact same battle plan both times. That is not a coincidence buried in the text. That is a pattern God apparently isn't embarrassed to repeat, because it keeps working: there is a category of fight you were never built to win by trying harder, and the only move available to you in it is the one move most of us consider the least spiritual-sounding — stillness.",
        "Now watch the actual war council the next morning, because I need you to picture this properly. Jehoshaphat gathers his commanders to finalize the plan before they march out to face three armies, and somewhere in that meeting somebody has to have asked the obvious logistical question: alright, who goes first? And the answer that came back was not the infantry. Not the archers. Not even the king's own guard. \"He appointed singers unto the LORD... as they went out before the army.\" A choir. In robes. Marching at the very front of a nation about to meet the largest enemy force it had ever faced, armed with nothing but a single repeated line — \"Praise the LORD; for his mercy endureth for ever\" — while every soldier with an actual weapon walked safely behind them. If you'd been standing on that ridge that morning with no idea how the story ends, you would have assumed Judah's generals had lost their minds. That is exactly the kind of plan faith writes when it has actually believed verse seventeen instead of just quoting it.",
        "And here's the part of the story most sermons rush past, because it's almost too strange to preach slowly: Judah never swung a single sword. \"When they began to sing and to praise, the LORD set ambushments against the children of Ammon, Moab, and mount Seir... and they were smitten.\" The three armies that had marched in perfect alliance against Judah turned, in the chaos of that valley, and started destroying each other — Ammon and Moab rising up against the men of Mount Seir, and then, once that enemy was gone, turning on one another until there was nothing left standing. By the time Judah's watchmen reached the high ground overlooking the battlefield, there was no battlefield left to fight. Just bodies, and abandoned riches it took three full days to carry away. The choir sang. The ambush wasn't Judah's. The casualties weren't Judah's. The victory still belonged entirely to Judah, and they would later name that valley Berachah — which means, simply, blessing — because that is the only honest word for a war you win by standing still and singing while someone else does the fighting.",
        "So here is the doctrine underneath all of it, and I want you to hear how practical it actually is: praise was never the celebration after the victory in this story. Praise was the weapon that opened it. Judah didn't win the battle and then throw a party. They threw the party first, walked out singing it before a single outcome was visible, and the Lord moved while the song was still in their mouths. That is not emotional manipulation dressed up as theology. That is the actual sequence the text records. Most of us have the order backwards our entire lives — we wait to feel like praising God until the report comes back good, until the test clears, until the number in the account looks the way we need it to look — and then we treat praise like a reward we hand God once He's earned it from us. Judah sang into the unresolved middle of the story, before the ambush, before the outcome, before there was anything visible to be grateful for yet. And that is precisely the moment the ambush was set.",
        "So here is the charge, as plainly as Jahaziel gave it: stop sending your fear out to the front line of your own life and calling it strategy. You have been putting your anxiety, your worst-case planning, your rehearsed arguments with people who aren't even in the room, out there ahead of everything else — as if worry were the scout that keeps you safe. Fire that scout. Set your singers out front instead. Your declared confession over the thing you can't fix, the verse you keep repeating out loud when the evidence hasn't changed yet, the praise you offer before the ambush is visible — that is not naivety, and it was never decoration. It is the vanguard. It is the unit God has always moved first on behalf of. Jehoshaphat's confession never changed: we have no might against this great company; neither know we what to do; but our eyes are upon thee. Say that over whatever is marching toward you right now, and then do the one thing this whole chapter keeps insisting actually works — stand still, and watch what moves on your behalf while you're still singing. The battle was never yours. It never will be. In Jesus' name, amen."
      ]
    },
    {
      slug: "blessed-are-they-that-have-not-seen",
      poster: "/assets/posters/study/blessed-are-they-that-have-not-seen.jpg",
      posterAlt: "Bible study poster: inside a shadowed, lamplit upper room with a bolted door, Thomas's silhouette kneels with one hand reaching toward the risen Christ's scarred hand, a soft cool-silver resurrection glow spilling from the wound across the dark slate-blue room. Blessed Are They That Have Not Seen, John 20:24-29.",
      title: "Blessed Are They That Have Not Seen",
      verses: [
        { ref: "John 20:24-29", text: "But Thomas, one of the twelve, called Didymus, was not with them when Jesus came. The other disciples therefore said unto him, We have seen the Lord. But he said unto them, Except I shall see in his hands the print of the nails, and put my finger into the print of the nails, and thrust my hand into his side, I will not believe. And after eight days again his disciples were within, and Thomas with them: then came Jesus, the doors being shut, and stood in the midst, and said, Peace be unto you. Then saith he to Thomas, Reach hither thy finger, and behold my hands; and reach hither thy hand, and thrust it into my side: and be not faithless, but believing. And Thomas answered and said unto him, My Lord and my God. Jesus saith unto him, Thomas, because thou hast seen me, thou hast believed: blessed are they that have not seen, and yet have believed." },
        { ref: "John 20:30-31", text: "And many other signs truly did Jesus in the presence of his disciples, which are not written in this book: But these are written, that ye might believe that Jesus is the Christ, the Son of God; and that believing ye might have life through his name." },
        { ref: "1 Peter 1:8", text: "Whom having not seen, ye love; in whom, though now ye see him not, yet believing, ye rejoice with joy unspeakable and full of glory:" }
      ],
      date: "December 5, 2026",
      excerpt: "Nine men told Thomas they'd seen the Lord, and he set terms a courtroom would recognize — then Jesus walked through a locked door eight days later, met every one of them word for word, and handed the real blessing to everyone who'd never get that chance.",
      body: [
        "Thomas wasn't in the room. That's the whole crisis, right there, before a single word of dialogue gets spoken. Ten men are gathered behind a locked door on the evening of the resurrection, trembling, and into the middle of their fear walks the risen Christ Himself — hands scarred, side opened, alive — and says, \"Peace be unto you.\" And Thomas missed it. Not because he was unfaithful. Not because he'd wandered off to sulk. John doesn't tell us where he was, which means it genuinely doesn't matter — he could have been buying bread, burying his grief somewhere private, doing something completely ordinary while the single greatest event in human history happened one room over. And when the other nine ran to tell him — \"We have seen the Lord!\" — he didn't get the moment. He got the message. Here's the first thing this story wants you to know before it says a word about doubt: sometimes you miss the breakthrough not because your faith failed, but simply because you weren't standing where it happened. That's not a character flaw. That's just what it costs to be a body in one place at a time.",
        "Now listen to the terms Thomas sets, because they are not casual: \"Except I shall see in his hands the print of the nails, and put my finger into the print of the nails, and thrust my hand into his side, I will not believe.\" That is not a man idly shrugging off good news. That is a man drafting a legal deposition. He doesn't just want to see Jesus — half of Jerusalem could have produced a man who resembled Jesus from thirty feet in a dim room. He wants the wounds, specifically, by name — the nail prints, the spear mark — because grief had already taught him exactly how far hope is willing to lie to a broken man to make him feel better for an afternoon. He watched this Man die. He may have helped carry that report to people who loved Him. You don't talk a man like that out of his sorrow with an excited rumor passed hand to hand. If Thomas was going to believe the impossible, he was going to need evidence as specific as the tragedy that broke him — which, as it turns out, is exactly the kind of mercy he was about to be handed.",
        "And here's what almost nobody preaches about this story: Jesus makes him wait eight days. Eight days of sitting in a room with nine men who keep talking about a sight he didn't see. Eight days of either politely nodding along or arguing out loud that it couldn't possibly be true. Eight days of being the one skeptic at a party where everybody else has already decided the miracle happened. Here's my real question for you today: have you ever had to sit inside your own unanswered doubt while everyone around you had already received their answer? Everybody else's prayer got settled on schedule. Everybody else's testimony is already being passed around the room. And you're still standing in the one corner where the resurrection hasn't landed yet. Notice something before we go further, though: Jesus doesn't rush back in to fix Thomas's doubt in an emergency session the very next morning. Heaven, apparently, was not panicking about Thomas's timeline the way Thomas was panicking about his own.",
        "Then, on the eighth day, the exact same scene repeats itself almost beat for beat — doors shut, disciples inside, and suddenly Jesus stood in the midst. Same locked door. Same impossible entrance no hinge or bolt could explain. Same first words: \"Peace be unto you.\" And then He turns, specifically, to the one man in the room who had announced his conditions out loud for over a week, and does something almost scandalous in its precision: He quotes Thomas back to Thomas, nearly word for word. \"Reach hither thy finger, and behold my hands; and reach hither thy hand, and thrust it into my side.\" He didn't walk in and rebuke the demand. He didn't make an example of the doubter in front of the other nine, didn't say, after everything I've already shown you people, this is what it takes? He simply met the man exactly where the man had said, out loud, he needed to be met — because grace has never once been embarrassed to answer a specific, pointed question with a specific, pointed answer, even when the question was born out of weakness.",
        "And watch what actually comes out of Thomas's mouth the instant the evidence lands — not \"you're alive,\" not even \"I was wrong\" — but \"My Lord and my God.\" Stop and let that land, because it is, word for word, the single highest confession of Christ's deity spoken by anyone in all four Gospels, and it comes not from Peter, not from John who had leaned on His chest at supper, not from the women who first found the empty tomb — it comes from the one disciple the church has spent two thousand years nicknaming \"Doubting.\" The man with the least faith in the room produced the clearest creed in the book. That is not an accident the Gospel writer let slip past the editor's desk. That is the whole doctrine of grace compressed into four words: the depth of your doubt has never once set a ceiling on the height of your eventual confession. Some of the sharpest worship you will ever offer God is going to come out of the exact doubt you are currently ashamed of.",
        "But Jesus doesn't let the scene end on Thomas's confession, because Thomas was never the only person this conversation was actually for. \"Thomas, because thou hast seen me, thou hast believed: blessed are they that have not seen, and yet have believed.\" Say that sentence slowly, because the camera just moved. It moved off a room in Jerusalem in the first century and landed directly on you, reading this on whatever ordinary device just interrupted your ordinary day. You were never going to get Thomas's terms. You were never going to get the nail prints under your own fingers, the spear wound under your own hand. And Jesus looked straight past every believer who would ever live after that locked door closed and called you blessed — not lesser, not second-tier, not some disappointing later generation that only got a book instead of a body. Blessed. And John makes sure you don't miss why he even bothered recording this conversation at all: \"These are written, that ye might believe that Jesus is the Christ, the Son of God; and that believing ye might have life through his name.\" This whole Gospel — the wedding at Cana, the woman at the well, Lazarus's grave, every single sign in it — was assembled on paper specifically so that people who would never stand in that room could still end up believing exactly what Thomas believed. You are not reading a secondhand account of somebody else's faith. You are standing inside the very reason the book exists.",
        "And Peter, writing decades later to believers scattered across Asia Minor who had never once laid eyes on Jesus in the flesh, hands us the only honest description of what that unseen faith actually feels like from the inside: \"Whom having not seen, ye love; in whom, though now ye see him not, yet believing, ye rejoice with joy unspeakable and full of glory.\" Read that carefully, because it does not describe a diminished faith making do with less evidence. It describes joy that cannot even be fully spoken, full of glory, produced in people with strictly less physical proof than Thomas had standing right in front of him in that room. However that works — and I will not pretend to fully understand how it works, only that it does — not having the nail prints under your own finger has never once been a disadvantage in the economy of heaven. Love was never going to require proximity. It never did.",
        "So here is the charge, and I want to put it as plainly as Thomas put his own demand: stop auditioning your doubt out loud to everyone else in the room before you've even brought it to God Himself. Thomas announced his terms to nine other men a full week before he ever got the chance to say them to Jesus directly — and I promise you, your coworkers, your group chat, and your comment section are not the jury qualified to settle whatever you're currently unsure of. Take the demand straight to the only Person who can actually meet it. And when He does — however quietly, however long after everyone else's answer already arrived — don't let your relief curdle into an apology tour for the week you doubted. Thomas never once got rebuked for asking. He got answered. Grace met his exact question with his exact evidence, and then turned around and handed the greater blessing to every single person who was never even going to get that much.",
        "Say it the way Thomas finally said it — not because you touched anything, but because you believed the testimony of people who did: My Lord, and my God. Not a theory about Him. Not a rumor passed secondhand through a locked door. Yours — claimed, confessed, out loud, the same four words that turned the most forensic skeptic in the upper room into the clearest preacher in it. You were never going to get the nail prints. You were never meant to need them. Blessed are they that have not seen, and yet have believed — and that is not heaven's consolation prize for showing up two thousand years late. That is heaven's own description of you. In Jesus' name, amen."
      ]
    },
    {
      slug: "not-as-other-men",
      poster: "/assets/posters/study/not-as-other-men.jpg",
      posterAlt: "Bible study poster: inside a grand twilight temple court of tall indigo stone columns, a Pharisee's silhouette stands tall and radiant under a blazing hanging lamp in the foreground, arms lifted in public prayer, while far back in a shadowed corner a small bowed silhouette strikes his own chest, caught in a single soft rose-gold beam falling from a high window. God, I Thank Thee That I Am Not as Other Men, Luke 18:9-14.",
      title: "God, I Thank Thee That I Am Not as Other Men",
      verses: [
        { ref: "Luke 18:9-14", text: "And he spake this parable unto certain which trusted in themselves that they were righteous, and despised others: Two men went up into the temple to pray; the one a Pharisee, and the other a publican. The Pharisee stood and prayed thus with himself, God, I thank thee, that I am not as other men are, extortioners, unjust, adulterers, or even as this publican. I fast twice in the week, I give tithes of all that I possess. And the publican, standing afar off, would not lift up so much as his eyes unto heaven, but smote upon his breast, saying, God be merciful to me a sinner. I tell you, this man went down to his house justified rather than the other: for every one that exalteth himself shall be abased; and he that humbleth himself shall be exalted." },
        { ref: "Isaiah 64:6", text: "But we are all as an unclean thing, and all our righteousnesses are as filthy rags; and we all do fade as a leaf; and our iniquities, like the wind, have taken us away." },
        { ref: "Romans 3:23-24", text: "For all have sinned, and come short of the glory of God; Being justified freely by his grace through the redemption that is in Christ Jesus:" }
      ],
      date: "December 4, 2026",
      excerpt: "Two men went up to the same temple and prayed two completely different prayers — and the one who brought God a résumé went home exactly as lost as he arrived.",
      body: [
        "Two men walk up to the temple to pray, and Jesus tells us before either of them opens his mouth who this story is actually aimed at: \"certain which trusted in themselves that they were righteous, and despised others.\" Not sinners. Not the openly wicked. This parable has a very specific target, and it is the respectable crowd — the ones who have their attendance records in order, their giving up to date, their Instagram bio clean. So watch the Pharisee take his position, because the posture alone is the whole sermon before a word is spoken: \"The Pharisee stood and prayed thus with himself.\" Stood — not knelt, not bowed, stood, the posture of a man addressing a room, not a man approaching a throne. And prayed with himself — which, if you read it slowly, means the prayer never actually left the building. He is the one praying, and by the sound of it, he is also the one being prayed to.",
        "Now listen to what he actually says, because I need you to hear how smoothly a prayer can turn into a performance review of everybody else in the building: \"God, I thank thee, that I am not as other men are, extortioners, unjust, adulterers, or even as this publican. I fast twice in the week, I give tithes of all that I possess.\" Count the pronouns before you count the sins. I thank thee. I am not. I fast. I give. Four sentences, four self-references, and God's actual presence in the room gets about as much attention as the ceiling tiles. This is, technically, the single most impressive résumé anybody brings to this temple that day — fasting twice a week when the law only required it once a year on the Day of Atonement, tithing on everything he owns down to the herbs in his garden — and somehow, with all that material to work with, he still manages to spend the entire prayer talking about a man he hasn't even bothered to look at. \"Or even as this publican,\" he says, close enough to point, too proud to actually look. Comparison is a strange kind of worship. It lets you feel holy without ever once having to get honest.",
        "Now turn and look at the other man, because Luke draws him with a completely different camera. \"The publican, standing afar off, would not lift up so much as his eyes unto heaven, but smote upon his breast, saying, God be merciful to me a sinner.\" Afar off — he doesn't even feel qualified to stand close. Eyes down — he can't bring himself to look up at the God he's about to ask for mercy. Fist to his own chest — not pointing outward at anybody else's sin, striking the one chest he actually has jurisdiction over. And then seven words, no resume, no comparison, no list: \"God be merciful to me a sinner.\" In the Greek it's even sharper than our English lets on — not \"a sinner\" among other sinners, but \"the sinner,\" as if, for one honest moment, he forgot every other name on the tax rolls and remembered only his own. He didn't bring God an argument for why he deserved to be there. He brought God the one thing that's never once failed to reach heaven: the truth about himself, said out loud, with nobody else dragged into it.",
        "Here's my real question for you today: when was the last time your own prayer life quietly turned into a comparison instead of a confession? You didn't say \"Pharisee\" out loud, of course — nobody does anymore. You said it in the modern dialect. Thank God I'm not still with that ex. Thank God my kids turned out better than theirs. Thank God I'm not as far gone as that cousin, that coworker, that whole category of person you've quietly decided you're better than. You scroll a feed full of other people's worst decisions the same way the Pharisee scanned the temple court for a publican to stand next to, and you walk away feeling strangely devotional about it, as if watching someone else fall were the same thing as standing yourself. It isn't. It was never going to be. And Jesus told this story specifically so you'd catch yourself doing it.",
        "And now the verdict lands, and it is the single most reversal-shaped sentence in the whole parable: \"I tell you, this man went down to his house justified rather than the other: for every one that exalteth himself shall be abased; and he that humbleth himself shall be exalted.\" Sit with how scandalous that would have sounded in that room. A publican was not a misunderstood man with a complicated job. He was a collaborator, a man who grew rich squeezing his own countrymen on behalf of Rome, the kind of person decent families crossed the street to avoid. And the Pharisee was, by every visible measure available to that culture, the finish line — the standard everybody else was being measured against. Jesus takes the gold standard and the universally despised man, puts them side by side in front of God, and sends the traitor home justified while the pillar of the community goes home exactly as unjustified as when he walked in, except now with the added problem of thinking otherwise. Grace does not grade on a curve. It isn't even curious about your curve.",
        "And here's why that verdict isn't arbitrary — Scripture had already told us the real math centuries earlier, and the Pharisee simply never bothered to check it against his own ledger: \"We are all as an unclean thing, and all our righteousnesses are as filthy rags.\" Not our sins, notice — our righteousnesses. His best deeds. His fasting, his tithing, every disciplined, sincere religious act he performed that week, run through heaven's own audit and returned as filthy rags, the actual phrase meaning something closer to a soiled cloth you'd be ashamed to be caught holding. That is not an insult aimed at the wicked. That is the ceiling on the very best that human effort can produce, and the Pharisee built his entire prayer on the assumption that his ceiling was heaven's floor. You cannot out-fast that verse. You cannot out-tithe it either. If your own goodness is filthy rags on your best day, it was never going to be the currency that got you justified in the first place — which means the publican, empty-handed and certain of it, was closer to the truth than the man who thought he'd brought something to spend.",
        "So what does get you justified, if not the resume? Paul answers it in one breath, and it's the only answer that ever actually worked for anybody standing in that temple, Pharisee or publican: \"For all have sinned, and come short of the glory of God; being justified freely by his grace through the redemption that is in Christ Jesus.\" All have sinned — no exemption clause for the ones who fast twice a week. Justified freely — not earned, not negotiated, not purchased with tithes, freely, the way a gift is free, which is the one word the Pharisee's whole prayer had no room for. The publican didn't go home justified because his sin was smaller than the Pharisee's. Tax collectors and adulterers were not competing for last place that day. He went home justified because he was the only man in the building who stopped trying to win the comparison and simply asked for mercy he knew he couldn't earn — and mercy, unlike approval, was actually available in the room the whole time.",
        "So here is the charge, as plain as a fist on a chest: stop auditing other people's lives to feel better about your own. Burn the mental scoreboard where you keep rating yourself against everyone you've decided is worse off than you. Your fasting is good. Your tithing is good. Keep doing both. But stop presenting them to God like a transcript and start presenting yourself like the publican did — honestly, afar off if that's as close as your conscience will let you stand, eyes down if you have to, with nothing in your hands but the truth. Say his prayer, word for word, because it is still the shortest road to being justified that anybody has ever found: God, be merciful to me, a sinner. Not a comparison. Not a résumé. Just mercy, asked for honestly, from the only person you actually have standing to speak for. He that humbleth himself shall be exalted — not eventually, not someday, but the same day, same temple, same visit, going down the steps justified before he's even finished walking out the door. In Jesus' name, amen."
      ]
    },
    {
      slug: "it-is-enough",
      poster: "/assets/posters/study/it-is-enough.jpg",
      posterAlt: "Bible study poster: in the amber hush of first light over a bare wilderness, a collapsed silhouette lies beneath a lone broom tree while a luminous angel kneels beside him with a small glowing cake and water jar, the sand stretching out in warm ochre and rose toward a pale dawn horizon. It Is Enough, 1 Kings 19:3-13.",
      title: "It Is Enough",
      verses: [
        { ref: "1 Kings 19:3-8", text: "And when he saw that, he arose, and went for his life, and came to Beersheba, which belongeth to Judah, and left his servant there. But he himself went a day's journey into the wilderness, and came and sat down under a juniper tree: and he requested for himself that he might die; and said, It is enough; now, O LORD, take away my life; for I am not better than my fathers. And as he lay and slept under a juniper tree, behold, then an angel touched him, and said unto him, Arise and eat. And he looked, and, behold, there was a cake baken on the coals, and a cruse of water at his head. And he did eat and drink, and laid him down again. And the angel of the LORD came again the second time, and touched him, and said, Arise and eat; because the journey is too great for thee. And he arose, and did eat and drink, and went in the strength of that meat forty days and forty nights unto Horeb the mount of God." },
        { ref: "1 Kings 19:9-13", text: "And he came thither unto a cave, and lodged there; and, behold, the word of the LORD came to him, and he said unto him, What doest thou here, Elijah? And he said, I have been very jealous for the LORD God of hosts: for the children of Israel have forsaken thy covenant, thrown down thine altars, and slain thy prophets with the sword; and I, even I only, am left; and they seek my life, to take it away. And he said, Go forth, and stand upon the mount before the LORD. And, behold, the LORD passed by, and a great and strong wind rent the mountains, and brake in pieces the rocks before the LORD; but the LORD was not in the wind: and after the wind an earthquake; but the LORD was not in the earthquake: And after the earthquake a fire; but the LORD was not in the fire: and after the fire a still small voice. And it was so, when Elijah heard it, that he wrapped his face in his mantle, and went out, and stood in the entering in of the cave. And, behold, there came a voice unto him, and said, What doest thou here, Elijah?" },
        { ref: "Psalm 42:5, 11", text: "Why art thou cast down, O my soul? and why art thou disquieted in me? hope thou in God: for I shall yet praise him for the help of his countenance... Why art thou cast down, O my soul? and why art thou disquieted within me? hope thou in God: for I shall yet praise him, who is the health of my countenance, and my God." }
      ],
      date: "December 3, 2026",
      excerpt: "Twenty-four hours after calling fire down on Mount Carmel, Elijah was lying under a bush asking God to kill him — proof that your biggest breakthrough can bill you for it just as fast as your worst defeat.",
      body: [
        "Let's start with the timeline, because the timeline is the whole sermon. The day before Elijah is lying under a bush begging God to kill him, he stood alone on Mount Carmel against four hundred and fifty prophets of Baal, called fire down out of a dry sky on command, watched an entire backslidden nation fall on its face and cry, \"The LORD, he is the God,\" personally executed every false prophet at the brook Kishon, and then outran King Ahab's chariot the whole way to Jezreel on foot — the hand of the LORD literally girding up his loins for the sprint. That is, by any measure you want to use, the single greatest day of ministry that man ever had. And then a letter arrives. Not an army at the gate. Not even a king's own hand. A messenger from Jezebel, informing him that by this time tomorrow she intends to make his life as the life of one of the prophets he just killed. And the man who out-prayed four hundred and fifty false prophets and outran a royal chariot reads one woman's threat and does something nobody saw coming: he runs for his life into the wilderness. Sit with that before we go one sentence further, because it is the whole study in one sentence — the fire on Carmel didn't break Elijah. The silence after the fire did.",
        "Here's my real question for you today: has your biggest breakthrough ever been followed, almost immediately, by your worst collapse? Not a slow decline — a crash, same week, sometimes same day as the victory. If that has ever happened to you, I need you to hear this before anything else: that is not evidence that the victory was fake, and it is not evidence that you are secretly weak underneath all your faith. It is evidence that you are a human being who just spent everything you had. Carmel cost Elijah something Scripture doesn't bother itemizing because it doesn't have to — the fasting, the public exposure, the mocking of Baal's prophets all morning long, the relentless noise of eight hundred and fifty combined voices against his one, the slaughter he carried out himself afterward, the ten-mile run on no sleep. Adrenaline is not the same thing as strength, and when adrenaline finally drains out of a man who has been running on it for days, it does not drain out slowly. It drops him exactly where he happens to be standing. For Elijah, that was a juniper tree in the middle of nowhere. For you, it might be the Monday after the wedding, the week after the promotion, the morning after the project finally shipped. Victory does not vaccinate you against the crash. Sometimes victory is the very thing that bills you for it.",
        "Now look at what he actually says under that tree, because it is not what a defeated man says — it's what an exhausted one says, and the Bible is careful to let us hear the difference. \"It is enough; now, O LORD, take away my life; for I am not better than my fathers.\" He doesn't say I have failed You. He doesn't say I have sinned too greatly to be used again. He says, essentially, I am tired in exactly the same ordinary way every prophet before me eventually got tired, and I would like to stop now. That is not rebellion. That is a man quietly resigning from a job he's convinced he's the only one still doing, which, as we're about to find out, was never actually true. And can we admit there's something almost comic about the scene, the way Scripture itself seems to let us smile at it without mocking the man in it? Twenty-four hours after personally proving, out loud, in front of a nation, that the God of Israel is not dead, the same man is now lying under a shrub asking that same God to kill him. The prophet who just settled the biggest theological argument of his generation can't currently settle his own nervous system. That's not a contradiction in his character. That's just what a body does after it has been asked to carry more fire than it was built to carry alone.",
        "So watch, carefully, what God does next, because this is where the whole doctrine of the passage is hiding in plain sight. God does not show up and argue with Elijah's theology. He does not remind him of Carmel, does not recite the miracle back to him as proof he has no right to feel this way, does not even mention Jezebel's name. An angel touches him — not a trumpet blast, not a vision, just a hand on a sleeping man's shoulder — and says two words: \"Arise and eat.\" There is a cake already baked on the coals and a jar of water already sitting at his head, provided before he even asked for it, while he was still asleep and still wanting to die. Here's the detail that should undo every religious instinct you've ever had about how God deals with a despairing believer: the first move heaven makes toward a suicidal prophet is not a sermon. It's breakfast. Before there is a single word of correction, there is food, and rest, and more food. God is apparently not in any hurry to fix Elijah's theology until He has first made absolutely sure Elijah's body isn't the thing lying to him.",
        "And He does it twice, which is the part most people skip past. Elijah eats, lies back down, and the angel of the LORD comes again the second time — not annoyed, not impatient, not wondering why the first meal didn't fix him — and says, \"Arise and eat; because the journey is too great for thee.\" That line alone is worth the whole study. God doesn't tell him the journey is too great, full stop, as though Elijah has overestimated his own calling. He says the journey is too great for thee, acknowledging the size of the road without once questioning whether Elijah was ever meant to walk it. Grace doesn't shrink the assignment. It supplies strength sized to the distance. And on the strength of that second meal alone, no third feeding mentioned, Elijah walks forty days and forty nights to Horeb, the mountain of God. One meal, properly given, carried a suicidal man forty days into his healing. Never let anyone tell you that rest and food are small, unspiritual things to offer a person who is drowning. Sometimes they are the entire first half of their deliverance.",
        "Now he reaches the cave, and God finally speaks, and even then He opens with a question, not a verdict: \"What doest thou here, Elijah?\" And Elijah gives his answer, the same answer, almost word for word, that he is going to give again a few verses later after the whole spectacle that's about to happen: \"I have been very jealous for the LORD God of hosts: for the children of Israel have forsaken thy covenant, thrown down thine altars, and slain thy prophets with the sword; and I, even I only, am left; and they seek my life, to take it away.\" Notice what's happening in that sentence, because it is exactly what despair always does to an honest report: every clause in it is true, and the conclusion built on top of it is not. The altars were thrown down, true. The prophets were slain, true. They seek my life, true. I, even I only, am left, false, provably false, and God is about to prove it to him directly a few verses later with seven thousand names Elijah never knew existed. Despair doesn't usually lie to you about the facts. It lies to you about the math you build on top of the facts. Elijah had real evidence for everything except the one conclusion he actually believed, and that one conclusion was the only part of his testimony God bothered to correct.",
        "So God tells him to go stand on the mount, and sends a wind so strong it tears the mountains and shatters the rocks, and the LORD was not in the wind. Then an earthquake, and the LORD was not in the earthquake. Then a fire, and the LORD was not in the fire. I want you to feel the weight of that third one in particular, because fire is exactly how God showed up for Elijah the last time anybody was watching. Carmel was fire. Carmel was the spectacular, public, undeniable kind of God that makes a whole nation fall on its face. And here, on Horeb, with no audience left to impress, God walks straight past the very method He used to win His last battle and shows up instead in a still small voice — some translations render it the sound of a gentle whisper, or even more literally, a sound of thin silence. Here's my real question for you today: are you still waiting for God to show up the same spectacular way He showed up the last time, when He may already be speaking to you in the only form He actually chose for this particular season, quiet, close, and easy to miss if you're still straining your ears for thunder?",
        "And this is exactly where the psalmist meets Elijah, centuries apart but diagnosing the same disease. \"Why art thou cast down, O my soul? and why art thou disquieted in me? hope thou in God: for I shall yet praise him for the help of his countenance.\" Notice the psalmist doesn't argue with his circumstances, he argues with his own soul, out loud, on purpose, the exact thing Elijah never thought to do under that juniper tree. He interrogates his own despair instead of simply believing whatever it tells him. And he does it twice in the same psalm, verse five and verse eleven, because apparently even a man of God has to preach to his own insides more than once before it sticks, which should comfort every one of you still fighting the same discouragement you thought you had already defeated last month. So here is the charge, as plain as bread on hot coals: stop treating exhaustion like it's the same thing as unfaithfulness. If you are under your own juniper tree today, worn out from a fight that actually went well, let God feed you before you demand He explain you. Tell Him the true parts of your complaint honestly, the way Elijah did, but don't trust the conclusion despair builds on top of them, because you are almost never as alone as that conclusion wants you to believe. And when the wind tears and the ground shakes and the fire roars and none of it is Him, stop waiting for noise and start listening for the whisper. Ask your own soul the question the psalmist asked his: why art thou cast down? Then answer it the only way that has ever actually worked. Hope thou in God. In Jesus' name, amen.",
      ]
    },
    {
      slug: "can-a-man-be-born-when-he-is-old",
      poster: "/assets/posters/study/can-a-man-be-born-when-he-is-old.jpg",
      posterAlt: "Bible study poster: on a moonlit Jerusalem rooftop terrace, a Pharisee's silhouette in long robes crosses toward a seated figure beside a single glowing oil lamp, the sleeping city and the dark silhouette of the Temple spread below under a deep indigo, star-scattered sky. Can a Man Be Born When He Is Old?, John 3:1-10.",
      title: "Can a Man Be Born When He Is Old?",
      verses: [
        { ref: "John 3:1-10", text: "There was a man of the Pharisees, named Nicodemus, a ruler of the Jews: The same came to Jesus by night, and said unto him, Rabbi, we know that thou art a teacher come from God: for no man can do these miracles that thou doest, except God be with him. Jesus answered and said unto him, Verily, verily, I say unto thee, Except a man be born again, he cannot see the kingdom of God. Nicodemus saith unto him, How can a man be born when he is old? can he enter the second time into his mother's womb, and be born? Jesus answered, Verily, verily, I say unto thee, Except a man be born of water and of the Spirit, he cannot enter into the kingdom of God. That which is born of the flesh is flesh; and that which is born of the Spirit is spirit. Marvel not that I said unto thee, Ye must be born again. The wind bloweth where it listeth, and thou hearest the sound thereof, but canst not tell whence it cometh, and whither it goeth: so is every one that is born of the Spirit. Nicodemus answered and said unto him, How can these things be? Jesus answered and said unto him, Art thou a master of Israel, and knowest not these things?" },
        { ref: "Ezekiel 36:25-27", text: "Then will I sprinkle clean water upon you, and ye shall be clean: from all your filthiness, and from all your idols, will I cleanse you. A new heart also will I give you, and a new spirit will I put within you: and I will take away the stony heart out of your flesh, and I will give you an heart of flesh. And I will put my spirit within you, and cause you to walk in my statutes, and ye shall keep my judgments, and do them." },
        { ref: "Titus 3:4-5", text: "But after that the kindness and love of God our Saviour toward man appeared, Not by works of righteousness which we have done, but according to his mercy he saved us, by the washing of regeneration, and renewing of the Holy Ghost;" },
      ],
      date: "December 2, 2026",
      excerpt: "Nicodemus came by night with a compliment and a question he never got to finish — because Jesus answered the one he hadn't asked, and told a master teacher of Israel he needed a second birth, not a better grade.",
      body: [
        "Nicodemus comes to Jesus by night, and I need you to sit in that detail before we go one sentence further, because John doesn't waste ink on weather reports. This is not a man without credentials slipping in under cover of darkness out of general shyness. This is a Pharisee, a ruler of the Jews, a seated member of the Sanhedrin — in our terms, a sitting judge with a named chair and a title people stood up for when he walked into a room. And he comes at night. Not because he was busy during the day. Because a man with that much reputation cannot afford to be seen standing in a daylight line of curious peasants outside a carpenter's meetings. He opens, gracefully, with a compliment: \"Rabbi, we know that thou art a teacher come from God: for no man can do these miracles that thou doest, except God be with him.\" Notice the royal \"we\" — he's not alone in this opinion, just alone in having the nerve to say it out loud, and even that nerve only shows up after sundown. Here's the first thing this story wants you to know, and it has nothing yet to do with being born again: respectability's favorite hiding place has always been the dark. Not because respectable people don't believe. Because believing, in public, in daylight, costs something a title doesn't want to spend.",
        "Jesus does not respond to the compliment. He doesn't say thank you, doesn't ask how the family's doing, doesn't even acknowledge the flattering part of the sentence at all. He answers the question underneath the question — the one Nicodemus came all that way in the dark to ask but didn't quite have the nerve to phrase: Rabbi, how does a man like me actually get in? \"Verily, verily, I say unto thee, Except a man be born again, he cannot see the kingdom of God.\" That's it. No partial credit for the compliment, no bonus points for showing up at all, no acknowledgment of forty years of Torah scholarship on the other end of the conversation. Jesus is not grading Nicodemus's theology exam. He's telling him he's using the wrong kind of eyes to even read the questions on it. Here's my real question for you today: how much of your spiritual life has been spent trying to earn a better grade on an exam Jesus already told you nobody passes by studying harder? You don't improve your way into the kingdom. You don't get admitted on a strong transcript. You have to be born into it, and nobody has ever been born by trying hard enough at being born.",
        "And now Scripture gives us one of the most quietly hilarious verses in the whole New Testament, and I think we're allowed to laugh, because the Bible clearly isn't embarrassed to let a brilliant man say a ridiculous thing out loud. \"How can a man be born when he is old? can he enter the second time into his mother's womb, and be born?\" Picture it: a dignified elder statesman of Israel, robes and all, standing in front of the Son of God, doing the actual physical math on re-entering a womb he exited decades earlier. It is a genuinely funny image, and Nicodemus deserves our sympathy more than our mockery, because he's not being stupid — he's doing exactly what every serious, disciplined person does with grace. He's trying to force a spiritual reality into a physical category he can manage with effort. New diet, new year, new resolve, new leaf, new version of yourself launched every January by sheer force of will — all of it is Nicodemus's question wearing a gym membership. Here's my real question for you today: how many times this year alone have you tried to climb back into your own mother's womb and relaunch yourself by willpower? It has never once worked. It is not going to start working this time either.",
        "So Jesus clarifies, and the clarification is not a brand-new doctrine invented on a rooftop at midnight — it's a callback, and a sharp one. \"Except a man be born of water and of the Spirit, he cannot enter into the kingdom of God... that which is born of the flesh is flesh; and that which is born of the Spirit is spirit.\" Now hold that next to what God had already said, centuries earlier, through Ezekiel, to this exact nation: \"Then will I sprinkle clean water upon you, and ye shall be clean... A new heart also will I give you, and a new spirit will I put within you: and I will take away the stony heart out of your flesh, and I will give you an heart of flesh.\" Water. Spirit. A new heart replacing an old one. Jesus is not introducing Nicodemus to a foreign religion. He is quoting Nicodemus's own required reading back to him and watching him fail to recognize it. Which is exactly why the conversation ends the way it does — not with Jesus softening the blow, but with one of the most lovingly brutal lines in the Gospels: \"Art thou a master of Israel, and knowest not these things?\" Translation: you have a doctorate in this book, and the book just walked up and introduced itself, and you didn't know its face.",
        "Then Jesus reaches for an illustration a fisherman could have handed him, and it still works on every one of us: \"The wind bloweth where it listeth, and thou hearest the sound thereof, but canst not tell whence it cometh, and whither it goeth: so is every one that is born of the Spirit.\" Nobody has ever filed a formal complaint against the wind for refusing to explain its travel itinerary. You don't demand the breeze produce a route map before you'll admit the curtain moved. You see the tree bend, you feel the temperature change, you watch the dust lift off the road, and that is evidence enough for anyone with functioning senses. Yet somehow we expect the new birth to behave like it owes us paperwork — a feeling we can chart, a formula we can repeat, a mechanism we can explain at a dinner party before we'll believe it happened to us or to anyone else. Here's the truth under the metaphor: you were never going to be able to explain exactly how it happened. You were only ever going to be able to show what moved that used to be still.",
        "Now go back to that phrase in Ezekiel, because it carries more weight than most people give it on a casual read: \"I will take away the stony heart out of your flesh, and I will give you an heart of flesh.\" Read it slowly and notice what it does not say. It does not say God will soften the stone. It does not say He'll polish it, warm it under a lamp, decorate it with better behavior until it starts to resemble flesh from a distance. He says He will take it away and give something else — a different heart, made of different material, doing a job the old one was never built to do. This is the whole argument, standing right there in one verse, against every religion of self-improvement ever preached from a stage: you cannot behave a stone into flesh. Stone does not get softer the harder you try. It gets replaced, or it stays exactly what it has always been, no matter how sincerely you polish it on Sunday.",
        "Which brings the whole case to its verdict, in a single sentence Paul hands Titus as if he'd been listening to this very midnight conversation on the rooftop: \"Not by works of righteousness which we have done, but according to his mercy he saved us, by the washing of regeneration, and renewing of the Holy Ghost.\" Read the verbs. Washed. Regenerated. Renewed. Every one of them is something done to you, not something you perform for an audience. Grace was never a gym membership you pay into and grind out results on your own machines. It is a delivery room, and you do not deliver yourself. Nicodemus wanted to know how an old man climbs back into a womb; Paul's answer, decades later, is that you were never meant to climb back into anything — you were meant to be born out of something entirely new, by Someone whose mercy did the labor you could never have done for yourself.",
        "So here is the charge, as plain as I can make it: stop trying to re-enter a womb you already outgrew, whatever disguise your effort is wearing this year — more discipline, more rules, more willpower, more shame dressed up as motivation. None of it gives birth to anything. Come instead, even if, like Nicodemus, you can only manage to come by night the first time — ashamed, half-convinced, full of compliments you're using to stall the real question. That is still further than most people ever get. And look at what night-visit eventually grew into: this same Nicodemus stands up for Jesus before the very council that wanted Him silenced, and later shows up at the cross with seventy-five pounds of myrrh and aloes to bury a dead body he still believed in, in the open daylight, in front of everyone who could ever report him for it. Seed planted in the dark broke ground in the light. So ask for the birth only God can give — water and Spirit, a new heart for the old stone one, mercy instead of merit — and stop grading your own exam. The One who wrote the questions already provided the only passing answer, and it was never going to come from trying harder. In Jesus' name, amen.",
      ]
    },
    {
      slug: "the-giant-wasnt-his-first-fight",
      poster: "/assets/posters/study/the-giant-wasnt-his-first-fight.jpg",
      posterAlt: "Bible study poster: in the pale blue-grey light of early morning over the Valley of Elah, a small shepherd-boy silhouette swings a sling beside a brook of smooth stones, while across the ravine a massive armored giant's silhouette looms on the far ridge with spear raised, dwarfing the rows of soldiers lining both hillsides. The Giant Wasn't His First Fight, 1 Samuel 17.",
      title: "The Giant Wasn't His First Fight",
      verses: [
        { ref: "1 Samuel 17:28-29", text: "And Eliab his eldest brother heard when he spake unto the men; and Eliab's anger was kindled against David, and he said, Why camest thou down hither? and with whom hast thou left those few sheep in the wilderness? I know thy pride, and the naughtiness of thine heart; for thou art come down that thou mightest see the battle. And David said, What have I now done? Is there not a cause?" },
        { ref: "1 Samuel 17:34-37", text: "And David said unto Saul, Thy servant kept his father's sheep, and there came a lion, and a bear, and took a lamb out of the flock: And I went out after him, and smote him, and delivered it out of his mouth: and when he arose against me, I caught him by his beard, and smote him, and slew him. Thy servant slew both the lion and the bear: and this uncircumcised Philistine shall be as one of them, seeing he hath defied the armies of the living God... The LORD that delivered me out of the paw of the lion, and out of the paw of the bear, he will deliver me out of the hand of this Philistine. And Saul said unto David, Go, and the LORD be with thee." },
        { ref: "1 Samuel 17:45-47", text: "Then said David to the Philistine, Thou comest to me with a sword, and with a spear, and with a shield: but I come to thee in the name of the LORD of hosts, the God of the armies of Israel, whom thou hast defied. This day will the LORD deliver thee into mine hand; and I will smite thee... that all the earth may know that there is a God in Israel. And all this assembly shall know that the LORD saveth not with sword and spear: for the battle is the LORD's, and he will give you into our hands." }
      ],
      date: "December 1, 2026",
      excerpt: "Everyone remembers the five smooth stones; almost nobody remembers the lion and the bear David killed when no one was watching — and that's exactly why the giant never stood a chance.",
      body: [
        "Before there was a giant, there was a brother, and I need you to sit with that order because this whole story gets preached backwards if you skip it. Goliath doesn't speak first. Eliab does. David shows up with bread and cheese for his brothers, asks one innocent question about the fight everybody else is too terrified to fight, and his own flesh and blood turns on him before the Philistine ever opens his mouth: \"Why camest thou down hither? and with whom hast thou left those few sheep in the wilderness? I know thy pride, and the naughtiness of thine heart; for thou art come down that thou mightest see the battle.\" Translate that out of the King James and into your own house: you're nothing, you've always been nothing, go back to the sheep where you belong, you little show-off. Here's the first thing this story wants you to know, and it isn't about courage yet — it's about sequence. David's first enemy that day wasn't nine feet tall. He was David's own size, shared David's own blood, and spoke before anyone official ever gave him a microphone. Family can hand you a verdict before the real enemy says a word, and if you drink that verdict down, you will never even make it to the valley to find out whether it was true.",
        "Now watch how David answers him, because it is one of the most underrated lines of self-defense in the whole Bible: \"What have I now done? Is there not a cause?\" That's it. He doesn't build a case. He doesn't list his accomplishments or defend his motives or remind Eliab who watched the sheep alone at night while big brother slept safe in the army's shadow of Saul's tent doing absolutely nothing about the giant himself. He asks one short question and keeps walking toward the fight. Here's my real question for you today: how much of your calling have you spent arguing with an Eliab instead of walking past him? Some insults were never issued a reply in heaven's court, and you are not required to argue every verdict spoken over you by someone who has never once gone out to meet what you're about to meet. Is there not a cause. Say it, and keep walking.",
        "So he keeps walking, all the way to Saul's own tent, and offers to go fight a professional killer the entire trained army of Israel has been too afraid to face for forty straight days. Saul, not unreasonably, points out that David is a youth and Goliath has been a man of war since his youth. And this is where the story quietly hands you the whole engine underneath everything that's about to happen, if you're paying attention: David doesn't answer with bravado. He answers with a résumé nobody in that camp had ever heard, because nobody in that camp had ever been there to see it. \"Thy servant kept his father's sheep, and there came a lion, and a bear, and took a lamb out of the flock: and I went out after him, and smote him, and delivered it out of his mouth: and when he arose against me, I caught him by his beard, and smote him, and slew him.\" No crowd. No commentary. No reward waiting at the end of it, no harp lessons, no prophetic anointing oil on his head that day — just a boy, a flock that wasn't even fully his, and two apex predators he fought with his bare hands because it was simply his job to protect what had been put in his care.",
        "This is the paragraph I most want you to carry out of this study, because it is the whole theology of the chapter compressed into one sentence: the fight nobody saw is the fight that wins the fight everybody is watching. David did not become brave in the valley of Elah. He became brave in a pasture with no witnesses, defending sheep that weren't even going to be remembered by name, and the valley simply collected on a faith that had already been fully paid for in the dark. You want the kind of courage that stands still while a nine-foot man curses you by his gods in front of two armies? Stop praying for it to fall on you in public. Go kill the lion nobody's filming. Go be faithful in the obscure, thankless, small-flock assignment God actually gave you, and let the giant-fight, whenever it comes, simply be the place where everyone finally finds out what you already knew about yourself.",
        "And look at the one word David uses to make the whole comparison legal: \"this uncircumcised Philistine shall be as one of them.\" Not a new category. The same category, in a bigger body. That is an act of violent, holy reclassification, and it is available to you right now over whatever is currently roaring at you. Your giant has a name you're terrified to say out loud — the diagnosis, the debt, the marriage, the addiction, the assignment that's been mocking you for forty days while the rest of the camp just watches and shakes. David looked at the biggest threat of his young life and said, in effect: I've fought you before, you just wore fur that time. \"The LORD that delivered me out of the paw of the lion, and out of the paw of the bear, he will deliver me out of the hand of this Philistine.\" Testimony is not nostalgia. Testimony is legal precedent, filed in heaven's own court, and you are allowed to cite it against whatever is currently roaring your name.",
        "Now let's have a little fun with the giant himself before we get to the climax, because Scripture does, and I think we're allowed to laugh at a man this loud. Goliath looks at David — a ruddy teenage shepherd with a staff and a sling, no armor, no sword — and he is, the text says, offended. Personally offended. \"Am I a dog, that thou comest to me with staves?\" He curses David by his gods, which is a strange flex from a man about to be killed by the God he just insulted, and promises to feed David's flesh to the birds, as if logistics were the thing standing between him and victory. Forty days of trash talk, armor that reportedly weighed more than most of us lift in a year, a spearhead like a weaver's beam — and it all gets undone by a kid who never once raised his voice. Pride doesn't need an actual threat to feel insulted. It just needs something small enough that it can't explain why it's suddenly so afraid.",
        "Here's the line, though, the one this whole study was actually written to get to: \"Thou comest to me with a sword, and with a spear, and with a shield: but I come to thee in the name of the LORD of hosts, the God of the armies of Israel, whom thou hast defied.\" David doesn't say he has better aim. He doesn't say five stones beat one spear. He names an entire inventory of steel on the other side and matches it, point for point, with a Name. That is the actual weapon in this story, and it was never the sling — the sling just carried it. LORD of hosts. The God of armies. The commander of every rank heaven has ever fielded, walking a shepherd boy down into a ravine against a man built like a small building. Here's my real question for you today: when you finally get to the valley with your own giant, what are you bringing — your resume, your five years of experience, your own nerve — or a Name big enough to make the size of the problem completely beside the point?",
        "And then comes the reason any of this ever happened at all, the line that turns a local skirmish into a doctrine: \"that all the earth may know that there is a God in Israel... for the battle is the LORD's, and he will give you into our hands.\" The giant was never really about Goliath. The giant was a stage, built forty days in advance, so that a watching world could see exactly who fights for people who have already fought their lions in private. So hear the charge plainly: stop waiting for the stone before you've fought the bear. Be faithful with the flock nobody's watching, answer the Eliabs with one sentence and your feet already moving, call your giant by its old animal name, and walk down into whatever valley is waiting on you today carrying nothing but a Name that has never once lost a fight. The battle was never yours to win. It was only ever yours to show up to. In Jesus' name, amen."
      ]
    },
    {
      slug: "lovest-thou-me-more-than-these",
      poster: "/assets/posters/study/lovest-thou-me-more-than-these.jpg",
      posterAlt: "Bible study poster: at first dawn light on the Sea of Galilee, a silhouetted risen Christ stands beside a small glowing charcoal fire on the shore, while a second figure wades toward Him through the shallows from a fishing boat anchored offshore, the sky overhead washed in pink, coral, and gold. Lovest Thou Me More Than These?, John 21:15-17.",
      title: "Lovest Thou Me More Than These?",
      verses: [
        { ref: "John 21:15-17", text: "So when they had dined, Jesus saith to Simon Peter, Simon, son of Jonas, lovest thou me more than these? He saith unto him, Yea, Lord; thou knowest that I love thee. He saith unto him, Feed my lambs. He saith to him again the second time, Simon, son of Jonas, lovest thou me? He saith unto him, Yea, Lord; thou knowest that I love thee. He saith unto him, Feed my sheep. He saith unto him the third time, Simon, son of Jonas, lovest thou me? Peter was grieved because he said unto him the third time, Lovest thou me? And he said unto him, Lord, thou knowest all things; thou knowest that I love thee. Jesus saith unto him, Feed my sheep." },
        { ref: "John 18:17-18, 25-27", text: "Then saith the damsel that kept the door unto Peter, Art not thou also one of this man's disciples? He saith, I am not. And the servants and officers stood there, who had made a fire of coals; for it was cold: and they warmed themselves: and Peter stood with them, and warmed himself... And Simon Peter stood and warmed himself. They said therefore unto him, Art not thou also one of his disciples? He denied it, and said, I am not... Peter then denied again: and immediately the cock crew." },
        { ref: "Luke 22:31-32, 34", text: "And the Lord said, Simon, Simon, behold, Satan hath desired to have you, that he may sift you as wheat: but I have prayed for thee, that thy faith fail not: and when thou art converted, strengthen thy brethren... And he said, I tell thee, Peter, the cock shall not crow this day, before that thou shalt thrice deny that thou knowest me." }
      ],
      date: "November 30, 2026",
      excerpt: "Jesus didn't rebuild Peter by a lakeside sunrise or a gentle speech — He rebuilt him beside a charcoal fire, the one detail in the whole scene that wasn't an accident.",
      body: [
        "Here is a detail almost every sermon on this passage skips right past, and I want you to sit in it before we go one verse further: John tells you, with a precision that should stop you cold, that the fire Jesus built on the beach that morning was a fire of coals. Anthrakia. The exact same word, the only other time it appears anywhere in John's gospel, describing the fire Peter warmed his hands at in the high priest's courtyard the night he denied knowing the Lord three times. Coincidence doesn't write like that. Jesus could have healed Peter's shame with a sunrise, a hug, a word of knowledge whispered on the water. Instead He lit a fire that smelled exactly like the worst night of Peter's life, and then He stood next to it and waited for him to come close enough to smell it too. That is either the cruelest thing Jesus ever did to a broken man, or it is the single clearest picture in Scripture of how God actually heals you — not by deleting the scene of the crime, but by walking you back into it and redeeming the air itself.",
        "Let's get the comedy of this man on the record before we get to the correction, because Peter deserves both. The disciples have gone back to fishing — Peter announced it flatly, I go a fishing, the sound of a man trying to out-walk his own guilt with his hands — and they catch nothing all night, same as the first time Jesus ever called him, because apparently some lessons God is willing to teach you twice if you insist on forgetting them once. A stranger on the shore tells them to try the right side of the boat, the nets fill past capacity, and John — always the first to notice, never the first to move — says simply, it is the Lord. Peter's response is the most Peter thing in the entire New Testament: he does not wait for the boat. He puts his fisherman's coat back ON, which makes no practical sense whatsoever, and throws himself into the water to get to Jesus faster than a hundred-yard net full of fish and a perfectly good boat could carry him. Here's my real question for you today: has your shame ever made you so desperate for Jesus that you did something that embarrassing just to get to Him faster? Because if it has, I need you to know that's not a character flaw the text is mocking you for. That's the correct response to grace. Swim weird. Just come.",
        "So he comes up dripping onto the sand, and there it is — a fire of coals already laid, fish already on it, bread already warm — and Jesus doesn't open with a single word about the denial. He opens with breakfast. Come and dine, He says, as plainly as any host who's ever fed a guest he loves. I want you to notice how much restraint that took, because most of us, if we had the standing to confront somebody who'd publicly disowned us three times in one night, would lead with the confrontation. Grace does not lead with the confrontation. Grace feeds you first. It lets you sit by the fire with a full stomach before it ever asks you a single hard question, because God has never once been interested in correcting a man He hasn't first made sure is fed.",
        "Now watch the question itself, because the number three is not decoration — it is surgery. Three denials, by that same kind of fire, to strangers who didn't even matter to him. Three questions now, by this fire, from the only One who ever did. \"Simon, son of Jonas, lovest thou me more than these?\" And here the original language is worth a moment, because it's not just repetition, it's an argument happening underneath the English. The first two times, Jesus asks with the word agape — the love that gives without needing anything back, the love of the cross itself. Peter, chastened now, won't reach that high; he answers both times with phileo — the warmer, more modest word for the love of a true friend, as if to say, Lord, I can't promise You agape anymore, I burned that promise down myself three denials ago, but I can still tell You I'm Your friend. And on the third question, watch what Jesus does — He drops all the way down to Peter's own word. Simon, son of Jonas, phileis thou me? He meets Peter exactly where his failure left him standing, instead of making Peter climb back up to a height he'd just proven he couldn't hold. That is the gospel in one grammatical move: God will always rather meet you at your honest word than wait for you to fake a love you can't yet deliver.",
        "Grieved is the word John uses for Peter at that third question, and I don't think it's only grief over being asked again — I think it's the particular grief of a man finally hearing his own failure counted out loud, three for three, with no digit left to dispute. But notice what Peter does with that grief, because it's the whole hinge of his restoration: he doesn't defend himself, and he doesn't collapse either. \"Lord, thou knowest all things; thou knowest that I love thee.\" He stops arguing his own case and simply hands the verdict to the only Judge whose opinion was ever going to matter. Here's my real question for you today, the one this whole study is actually named for: when the evidence of your own failure gets laid out in front of you, three denials, three relapses, three broken promises, whatever your number is — do you argue, do you flee, or do you do what Peter finally learned to do, and just say, Lord, You know all things, You know I love You, even though I can't currently point to a single thing in my recent behavior that proves it?",
        "And three times, matching the wound exactly, Jesus hands him back his job. Feed my lambs. Tend my sheep. Feed my sheep. Three different verbs doing three different kinds of work — feed the new and the young first, shepherd the whole flock through the dangerous middle, then feed them again once they're grown, because mature sheep still need to eat. This is not a man being let off with a warning. This is a man being handed back the one thing his failure should have disqualified him from ever touching again — the care of Christ's own people — by the very Person he'd failed worst. Forgiveness that doesn't come with a commission is just relief. What Peter got at that fire was restoration, and restoration always, eventually, puts a job back in your trembling hands.",
        "Now go back before the fire, before the rooster, before any of it, because Luke hands you the part of this story that should undo you completely if you let it: Jesus saw the fall coming and prayed Peter through it in advance. \"Simon, Simon, behold, Satan hath desired to have you, that he may sift you as wheat: but I have prayed for thee, that thy faith fail not.\" Not a prayer that Peter wouldn't fall — Jesus already knew he would, and told him so in the next breath. A prayer that the fall wouldn't be the final word. \"And when thou art converted, strengthen thy brethren.\" Read that charge again: when, not if, you turn back — and notice Jesus doesn't say if you manage to avoid ever failing again. He assumes the comeback and assigns Peter a job inside it before the failure has even happened. Your worst night was not a surprise to heaven. The prayer covering you was filed before the sin was ever committed.",
        "This is the doctrine sitting under the whole beach: God does not restore you by pretending the fire never happened. He restores you by building a new one in the same style, at the same hour, and asking you to stand in it long enough to let it mean something different this time. Shame wants you to stay away from anything that smells like your failure for the rest of your life — avoid the fire, avoid the water, avoid the people who watched you fall. Grace does something far braver: it walks you right back to the coals and lets the warmth become evidence instead of accusation. If Peter had refused to come ashore that morning, if he'd kept swimming past the fire out of sheer humiliation, he would have missed the only conversation in the New Testament that turned a denier into the man who preached three thousand souls into the kingdom at Pentecost seven weeks later. The apostle who couldn't survive a servant girl's question became the apostle who stood down a hostile crowd without blinking — because somebody met him at a fire and refused to let the worst night of his life be the last chapter of his story.",
        "So here's the charge, plain as bread on hot coals: stop running from whatever still smells like your failure. If it's a relationship you ruined, a ministry you walked away from in shame, a version of yourself you've sworn never to look at again — Jesus is not asking you to forget the fire. He's asking you to let Him rebuild it, with Him standing on the other side of it this time, asking you one honest question you can actually answer. Lovest thou me? Not lovest thou the version of yourself that never failed. Not lovest thou me more than you love your own shame's version of the story. Just — do you love Him, now, today, with whatever word you've got left after your own worst night. Answer that honestly, let Him hand you back the sheep, and go feed somebody who is exactly as sure they're disqualified as you were this morning. In Jesus' name, amen."
      ]
    },
    {
      slug: "is-thine-eye-evil",
      poster: "/assets/posters/study/is-thine-eye-evil.jpg",
      posterAlt: "Bible study poster: inside a sunlit golden-hour vineyard, a silhouetted landowner presses a coin into the hand of a worker at the front of a line, while sunburnt labourers near the back cross their arms and glare at the men who clearly just arrived, long grapevine rows stretching to a warm amber horizon. Is Thine Eye Evil, Because I Am Good?, Matthew 20:1-16.",
      title: "Is Thine Eye Evil, Because I Am Good?",
      verses: [
        { ref: "Matthew 20:1-7", text: "For the kingdom of heaven is like unto a man that is an householder, which went out early in the morning to hire labourers into his vineyard. And when he had agreed with the labourers for a penny a day, he sent them into his vineyard. And he went out about the third hour, and saw others standing idle in the marketplace, and said unto them; Go ye also into the vineyard, and whatsoever is right I will give you. And they went their way. Again he went out about the sixth and ninth hour, and did likewise. And about the eleventh hour he went out, and found others standing idle, and saith unto them, Why stand ye here all the day idle? They say unto him, Because no man hath hired us. He saith unto them, Go ye also into the vineyard; and whatsoever is right, that shall ye receive." },
        { ref: "Matthew 20:8-16", text: "So when even was come, the lord of the vineyard saith unto his steward, Call the labourers, and give them their hire, beginning from the last unto the first. And when they came that were hired about the eleventh hour, they received every man a penny. But when the first came, they supposed that they should have received more; and they likewise received every man a penny. And when they had received it, they murmured against the goodman of the house, saying, These last have wrought but one hour, and thou hast made them equal unto us, which have borne the burden and heat of the day. But he answered one of them, and said, Friend, I do thee no wrong: didst not thou agree with me for a penny? Take that thine is, and go thy way: I will give unto this last, even as unto thee. Is it not lawful for me to do what I will with mine own? Is thine eye evil, because I am good? So the last shall be first, and the first last: for many be called, but few chosen." },
        { ref: "Luke 15:28-32", text: "And he was angry, and would not go in: therefore came his father out, and intreated him. And he answering said to his father, Lo, these many years do I serve thee, neither transgressed I at any time thy commandment: and yet thou never gavest me a kid, that I might make merry with my friends: but as soon as this thy son was come, which hath devoured thy living with harlots, thou hast killed for him the fatted calf. And he said unto him, Son, thou art ever with me, and all that I have is thine. It was meet that we should make merry, and be glad: for this thy brother was dead, and is alive again; and was lost, and is found." }
      ],
      date: "November 29, 2026",
      excerpt: "A landowner paid the men who worked one hour the exact same wage as the men who broke their backs since dawn — and the only people in the whole story with a complaint were the ones who got precisely what they were promised.",
      body: [
        "Of all the parables Jesus ever told, this is the one churched people like least, and I want you to notice that reaction before we even get into the text, because it tells on us. We'll gladly sing about the prodigal coming home. We'll happily preach the lost sheep and the lost coin. But hand us the laborers in the vineyard and something in us quietly tightens up, because this is the one parable where grace isn't aimed at somebody far away in a foreign country — it's aimed at the person standing next to you in the pew who didn't earn what you worked yourself ragged for. Jesus knew exactly what He was doing when He told it. This isn't a parable about how to get saved. It's a parable about how to feel, once everybody around you gets saved on the exact same terms you did.",
        "Walk through the hiring first, because the timeline is the whole engine of the story. A householder goes out at dawn, finds men, agrees with them for a penny a day — a fair, full day's wage, negotiated and settled before anybody picks up a tool. He goes back out at the third hour, the sixth, the ninth, each time finding more idle men and sending them in with nothing but a promise: whatsoever is right I will give you. Then, at the eleventh hour — an hour before quitting time, a token shift if it's a shift at all — he finds a last group still standing there and asks them the question the whole parable turns on: why stand ye here all the day idle? Their answer is not an excuse. It's a wound: because no man hath hired us. Nobody picked them. Not laziness — exclusion. Here's my real question for you today: how long have you been standing somewhere, fully willing to work, simply because nobody with the authority to hire you ever walked past and noticed you were there? That's not a flaw in your character. Sometimes it's just the truth about the marketplace you were born into.",
        "Now watch the payout, because the householder doesn't let this happen by accident. He tells his steward to pay beginning from the last unto the first — meaning the eleventh-hour men get their penny first, in plain view of everyone, and the dawn crew is made to watch it happen before they ever collect their own wage. That's not sloppy management. That's a setup, deliberate as a sermon illustration, engineered to put one uncomfortable question in front of men who thought they already knew the answer: what will you do when you see somebody else get what you have, without paying what you paid for it?",
        "And they fail the test almost instantly. \"These last have wrought but one hour, and thou hast made them equal unto us, which have borne the burden and heat of the day.\" Notice what they're not saying. They're not saying I was shorted. They can't say that — they got exactly, to the coin, what they agreed to that morning. What they're actually saying, underneath the complaint, is: I didn't mind the deal until I saw who else got it. That is the oldest math in the human heart, and it never once runs on what you actually received. It runs entirely on who's standing next to you when you receive it.",
        "The landowner's answer is one of the most quietly devastating lines in all of Scripture: \"Friend, I do thee no wrong: didst not thou agree with me for a penny? Take that thine is, and go thy way.\" Friend — not a rebuke, a term of real affection, aimed at a man actively insulting him. I do thee no wrong. Nobody breached your contract. Nobody shorted your envelope. Your grievance isn't with what you got; it's with what somebody else got, and those have never been the same complaint no matter how similar they feel in your chest at the time. Here's my real question for you today: when was the last time somebody else's blessing made you recount your own, as if their good news had quietly subtracted something from your account? Because if your joy can be audited by somebody else's harvest, it was never really joy in what you had — it was just relief that you were still ahead.",
        "Then comes the line this whole study is named for: \"Is it not lawful for me to do what I will with mine own? Is thine eye evil, because I am good?\" That phrase — evil eye — isn't superstition, it's a known Hebrew idiom for envy, a jealousy sharp enough to actually warp what the eye reports back to the brain. An evil eye doesn't see less generosity in the world. It sees the exact same generosity and reports it as a personal injury. Somebody else's raise doesn't touch your paycheck. Somebody else's miracle doesn't shrink your own testimony down by one inch. And yet half of every church disagreement that has ever started in a parking lot starts exactly here — not with God being unfair, but with God being generous somewhere we didn't expect Him to be, toward somebody we hadn't yet approved.",
        "Now walk next door, because Jesus told almost this identical story twice, in two different costumes, and the second one has a face you already know: the older brother, standing outside his own father's party, refusing to go in. \"Lo, these many years do I serve thee, neither transgressed I at any time thy commandment: and yet thou never gavest me a kid, that I might make merry with my friends: but as soon as this thy son was come, which hath devoured thy living with harlots, thou hast killed for him the fatted calf.\" Strip away the robe and the ring and the music and it's the exact same sentence the dawn laborers said at the pay table — I bore the burden and the heat of the day, and this man, this one-hour man, this prodigal, got a party he never worked for. Same disease, two different parables, because apparently Jesus thought we'd need to hear it twice before it had a chance of landing once.",
        "Listen to how the father actually answers him, because it's not a correction of the son's math — it's a correction of what he never counted in the first place: \"Son, thou art ever with me, and all that I have is thine.\" The older brother was arguing over a kid goat for a party, while standing, the entire time, inside an inheritance of everything the father owned. He felt poor in the one house where he had never once been poor. That's what an evil eye does to a man — it can make you tally up the one thing you didn't get loudly enough to drown out the thousand things you've had the whole time and simply stopped noticing, the way the all-day laborers stopped noticing that being hired first, at dawn, by name, was itself a mercy they never had to earn either.",
        "So here's the whole doctrine sitting underneath both stories, plain enough to preach to a child and sharp enough to correct a grown man: grace was never a wage, and it was never going to run on a clock. Paul will put precise language on it later — to him that worketh is the reward not reckoned of grace, but of debt; but to him that worketh not, but believeth, his faith is counted for righteousness — and he'll say it again even more bluntly, that you are saved by grace, through faith, not of works, lest any man should boast. Heaven does not run on seniority. It does not grade on a curve weighted toward whoever showed up earliest or suffered longest or served hardest, however real that labor was and however much it is seen and loved by the One who assigned it. The dawn workers were not wrong to work since dawn. They were wrong to think the dawn earned them a bigger grace than the eleventh hour received for free.",
        "So examine your own eye today, because that's the only instrument this parable actually hands you. Where have you quietly kept score of a grace that was never yours to meter out? Who is the eleventh-hour person in your life — the sibling who came back, the coworker who got the promotion, the new believer who seems to be getting everything you prayed twenty years for — that you cannot celebrate without first doing the math on what it cost you to still be standing here? Remember your own hour of hiring. Most of us like to imagine we were dawn laborers, first in line, first in line in Jesus, first in line in integrity — but if you go back far enough in your own story, there was a day nobody had hired you either, and somebody looked at you standing idle in the marketplace of your own life and said, go ye also into the vineyard, for no better reason than that He is good. You did not earn that call. Stop auditing somebody else's. Go in to the party. Rejoice with those who are rejoicing, even when the music playing for them is a tune you never once got to dance to yourself — because the father is not shrinking your portion to pay for theirs, and the vineyard was never running out of pennies. In Jesus' name, amen."
      ]
    },
    {
      slug: "why-sit-we-here-until-we-die",
      poster: "/assets/posters/study/why-sit-we-here-until-we-die.jpg",
      posterAlt: "Bible study poster: four silhouetted lepers crouch at a stone city gate at twilight, looking out over a sprawling abandoned military camp of empty tents, loose horses, and glinting treasure in the valley below, the starving walled city rising behind them. Why Sit We Here Until We Die?, 2 Kings 7:3-11.",
      title: "Why Sit We Here Until We Die?",
      verses: [
        { ref: "2 Kings 7:3-4", text: "And there were four leprous men at the entering in of the gate: and they said one to another, Why sit we here until we die? If we say, We will enter into the city, then the famine is in the city, and we shall die there: and if we sit still here, we die also. Now therefore come, and let us fall unto the host of the Syrians: if they save us alive, we shall live; and if they kill us, we shall but die." },
        { ref: "2 Kings 7:5-8", text: "And they rose up in the twilight, to go unto the camp of the Syrians: and when they were come to the uttermost part of the camp of Syria, behold, there was no man there. For the Lord had made the host of the Syrians to hear a noise of chariots, and a noise of horses, even the noise of a great host: and they said one to another, Lo, the king of Israel hath hired against us the kings of the Hittites, and the kings of the Egyptians, to come upon us. Wherefore they arose and fled in the twilight, and left their tents, and their horses, and their asses, even the camp as it was, and fled for their life. And when these lepers came to the uttermost part of the camp, they went into one tent, and did eat and drink, and carried thence silver, and gold, and raiment, and went and hid it; and came again, and entered into another tent, and carried thence also, and went and hid it." },
        { ref: "2 Kings 7:9-11", text: "Then they said one to another, We do not well: this day is a day of good tidings, and we hold our peace: if we tarry till the morning light, some mischief will come upon us: now therefore come, that we may go and tell the king's household. So they came and called unto the porter of the city: and they told them, saying, We came to the camp of the Syrians, and, behold, there was no man there, neither voice of man, but horses tied, and asses tied, and the tents as they were. And he called the porters; and they told it to the king's house within." }
      ],
      date: "November 28, 2026",
      excerpt: "Four dying lepers did the math on their own hopeless situation and discovered something braver than faith — desperation with nothing left to lose — and what they found on the other side of their fear turned them into the first preachers a starving city ever had.",
      body: [
        "Before you meet the four men this study is named for, you need to know exactly how bad it had gotten inside those walls, because the Bible does not let you skip the horror to get to the miracle. Samaria was under siege so total that a donkey's head — the worst, cheapest, most unclean cut of meat available to anyone — was selling for eighty pieces of silver, and a small handful of dove's dung for five. The king himself, walking the wall, is stopped by a woman who tells him, to his face, that she and her neighbor made a pact to eat their own sons, one this week and one the next, and she's come to collect on the deal because the other woman hid her boy once his turn arrived. The king tears his clothes when he hears it. That is the city these four men are sitting outside of. I am not giving you that context to upset you for its own sake — I am giving it to you because you cannot appreciate how low a situation has to get before total strangers start calculating survival in exactly the terms you're about to watch these lepers use. Some of you reading this are closer to that wall than you've told anybody, and I want you to know the Bible isn't afraid of your actual math.",
        "Now meet the four men: \"And there were four leprous men at the entering in of the gate.\" Lepers, by law, could not live inside the city, so they were parked permanently at its edge — too unclean to be helped, too close to starvation to be ignored, belonging fully to neither the city nor the enemy camp beyond it. If anybody in this entire story had a right to simply lie down and wait to die with dignity, it was these four. Nobody was coming to rescue them specifically. No prophet had spoken a word over their particular situation. And yet it is these four outcasts, not the king, not the captains, not the prophet's own circle, who end up breaking the siege. Here is a pattern you will find all over Scripture and should stop being surprised by: God rarely starts the turnaround in the throne room. He starts it at the gate, with the people everybody else has already stopped counting.",
        "Listen to the actual reasoning that gets them moving, because it is not faith the way we usually preach faith — no vision, no angel, no burning conviction. It is just honest math, spoken out loud: \"Why sit we here until we die? If we say, We will enter into the city, then the famine is in the city, and we shall die there: and if we sit still here, we die also.\" Follow their logic all the way through. Every single option they can name ends in death except one — falling into the hands of the enemy — and even that option, worst case, is no worse than the death they already have scheduled by doing nothing. \"If they save us alive, we shall live; and if they kill us, we shall but die.\" Read that sentence again, because it is one of the most liberating pieces of logic in the whole Bible: when the worst-case outcome of moving is identical to the guaranteed outcome of staying still, you have run out of excuses not to move. Here's my real question for you today — what have you been sitting outside of, refusing to risk it, telling yourself you're being cautious, when the honest truth is that staying still is already costing you everything moving might cost you? Caution only makes sense when standing still is actually safer. For a lot of you, it quietly stopped being safer months ago, and you haven't done the math out loud yet.",
        "So they get up in the twilight — not at noon with an audience, but in the fading light, the way most real risks actually get taken, quietly, half-hoping nobody's watching in case it doesn't work — and they walk toward the Syrian camp expecting swords. Instead: \"behold, there was no man there.\" Empty. Every tent standing, every horse and donkey still tied, silver and gold and clothing left exactly where it sat, and not a single soldier anywhere to defend it. Here's the twist that should make you laugh a little before it humbles you: \"For the Lord had made the host of the Syrians to hear a noise of chariots, and a noise of horses, even the noise of a great host.\" God didn't send an army against Syria. He sent a sound effect. A whole professional military fled an empire's worth of equipment because of a noise with nothing behind it — and four starving, diseased men who couldn't have fought off a single guard walked in afterward and inherited the entire camp for free. You do not always need the strength to win the battle. Sometimes you just need to still be standing, and still willing to walk forward, after God has already handled the fight you never even saw happen.",
        "And look at what the lepers do first, because this part is painfully, wonderfully human, and nobody preaches it honestly enough. They don't run to tell the city. They eat. They drink. They go tent to tent gathering silver and gold and clothing and hiding it, then come back for more. I want you to notice Scripture doesn't scold them for this — it just records it plainly, the way it records most things people actually do when they finally get access to abundance after years of having nothing. You would have done the same thing. I would have done the same thing. There is nothing uniquely sinful about four forgotten, starving men filling their own pockets first after a lifetime of having none. But watch how quickly their own conscience catches up with them, because this is where the story actually turns from a treasure hunt into a sermon.",
        "\"Then they said one to another, We do not well: this day is a day of good tidings, and we hold our peace.\" Nobody rebuked them. No prophet showed up to correct them. They corrected themselves, in the dark, with nobody watching, which is exactly where real conviction usually happens. And notice precisely what convicted them — it wasn't greed in general, it was good news kept to themselves while other people were still starving one gate away. \"If we tarry till the morning light, some mischief will come upon us.\" They understood something that should unsettle every person reading this who has ever received a genuine answer to prayer and then gone quiet about it: sitting on good news you were never meant to keep is not a neutral choice. It has a cost attached, and the cost lands on somebody besides you. Isaiah said it centuries earlier and these four men lived it out without ever having read the verse: \"How beautiful upon the mountains are the feet of him that bringeth good tidings, that publisheth peace.\" Jesus said it with more force still: \"Go ye into all the world, and preach the gospel to every creature.\" Four diseased outcasts, hoarding stolen silver in the dark, somehow arrived at the same conclusion on their own, by conscience alone, before either of those verses was ever written down. That ought to tell you something about how deeply this instinct is wired into anyone who has genuinely tasted deliverance.",
        "Here's my real question for you today, and I want you to actually sit in it rather than nodding past it: what day of good tidings have you been personally quiet about? Maybe it's not treasure in a tent. Maybe it's the marriage God turned around that you've never told anyone struggling in theirs. Maybe it's the diagnosis that came back clear, the addiction that finally broke, the prayer that got answered in a way you still can't fully explain — and you've been sitting on it, hiding it like silver in a tent, while somebody one gate over is still rationing dove's dung and wondering if God even hears people like them anymore. You do not need a pulpit to do what these four men did. You need a porter to call to, somebody standing at whatever gate is nearest you, and the nerve to say out loud what you already know to be true: there was no man there. It worked. He did it. Come and see for yourself.",
        "Now set this next to the officer who never leaves the gate at all, because the Bible places his ending right beside theirs on purpose. Before any of this happened, Elisha had already prophesied that by this same time tomorrow, flour and barley would be selling for almost nothing at this very gate — and a lord the king leaned on, a man with rank, proximity, and every reason to believe a prophet who'd never once been wrong, answered him with contempt: \"if the LORD would make windows in heaven, might this thing be?\" Elisha told him plainly he would see it happen with his own eyes and still never taste it. And that is exactly what happened — the king set that same officer to guard the gate once the famine broke, and the starving crowd, rushing out for the free grain the lepers' testimony had unlocked, trampled him to death in the very gateway where he'd mocked the word that was about to save everyone else. Sit with the contrast as long as you need to: four diseased outsiders moved on a prophecy they'd never even heard, out of pure desperation, and became the first evangelists of their own deliverance — while one well-positioned insider, standing closer to the promise than anybody, died underfoot in unbelief, close enough to see the miracle and too proud to ever receive it. Proximity to the word has never been the same thing as faith in it.",
        "So here is the whole charge the gate at Samaria leaves you with this morning. Stop sitting where sitting still guarantees the exact death you're afraid moving might bring you — do the honest math, the way these four men did, and go. Do not be ashamed that your first instinct, once the miracle comes, is to gather some of it for yourself before you ever think of anyone else; that's not disqualifying, it's just human, and it was theirs too. But do not stay in that tent forever. Let your own conscience catch up with you in the dark the way theirs did, and say it out loud before morning: we do not well. Somebody near you is still rationing fear one gate over, certain the camp is still full of soldiers, when you already know it's been empty for a while now. Go and tell the king's household. This day is a day of good tidings. Don't you dare hold your peace. In Jesus' name, amen."
      ]
    },
    {
      slug: "are-not-abana-and-pharpar-better",
      poster: "/assets/posters/study/are-not-abana-and-pharpar-better.jpg",
      posterAlt: "Bible study poster: a silhouetted Syrian general kneels waist-deep in the muddy Jordan River at dusk, his ornate chariot and horses waiting on the bank behind him, while the glittering towers of distant Damascus glow faintly on the horizon across the water. Are Not Abana and Pharpar Better?, 2 Kings 5:9-14.",
      title: "Are Not Abana and Pharpar Better?",
      verses: [
        { ref: "2 Kings 5:1-5", text: "Now Naaman, captain of the host of the king of Syria, was a great man with his master, and honourable, because by him the LORD had given deliverance unto Syria: he was also a mighty man in valour, but he was a leper. And the Syrians had gone out by companies, and had brought away captive out of the land of Israel a little maid; and she waited on Naaman's wife. And she said unto her mistress, Would God my lord were with the prophet that is in Samaria! for he would recover him of his leprosy. And one went in, and told his lord, saying, Thus and thus said the maid that is of the land of Israel. And the king of Syria said, Go to, go, and I will send a letter unto the king of Israel." },
        { ref: "2 Kings 5:9-12", text: "So Naaman came with his horses and with his chariot, and stood at the door of the house of Elisha. And Elisha sent a messenger unto him, saying, Go and wash in Jordan seven times, and thy flesh shall come again to thee, and thou shalt be clean. But Naaman was wroth, and went away, and said, Behold, I thought, He will surely come out to me, and stand, and call on the name of the LORD his God, and strike his hand over the place, and recover the leper. Are not Abana and Pharpar, rivers of Damascus, better than all the waters of Israel? may I not wash in them, and be clean? So he turned and went away in a rage." },
        { ref: "2 Kings 5:13-14", text: "And his servants came near, and spake unto him, and said, My father, if the prophet had bid thee do some great thing, wouldest thou not have done it? how much rather then, when he saith to thee, Wash, and be clean? Then went he down, and dipped himself seven times in Jordan, according to the saying of the man of God: and his flesh came again like unto the flesh of a little child, and he was clean." }
      ],
      date: "November 27, 2026",
      excerpt: "A mighty general came for a miracle with his horses, his chariot, and his pride all parked at the prophet's door — and nearly left clean of nothing but his temper, because the cure was too plain for a great man to accept.",
      body: [
        "Read the first verse of this story slowly, because the whole sermon is sitting inside one small word. \"Naaman, captain of the host of the king of Syria, was a great man with his master, and honourable, because by him the LORD had given deliverance unto Syria: he was also a mighty man in valour, but he was a leper.\" Great man. Honourable. Mighty in valour. And then the word that erases every title before it: but. You can stack up a man's résumé as high as you want — his rank, his wins, his reputation, the whole nation's debt to him — and one but can come along at the end of the sentence and recolor everything in front of it. Naaman had Syria's respect and heaven's quarantine on him at the same time. That's not a contradiction the Bible is embarrassed about. That's the opening move of nearly every real deliverance story in Scripture: God doesn't wait for your resume to stop impressing people before He starts working on what's actually wrong with you.",
        "Now notice who actually diagnoses the solution, because Scripture loves putting the truth in the mouth nobody in the room would have picked. Not a general. Not a priest. Not even Naaman's wife, who presumably loved him. It's a little girl, stolen in a raid, enslaved in a foreign house, with every earthly reason to hate the man she's serving — and instead of nursing that grudge, she says, \"Would God my lord were with the prophet that is in Samaria! for he would recover him of his leprosy.\" Read that compassion again and let it embarrass you a little. A kidnapped child wished healing on her captor. If a slave girl can carry that much mercy toward the man who tore her from her family, what exactly is your excuse for the grudge you're still feeding against somebody who merely cut you off in traffic or hurt your feelings in a group chat? The gospel has always traveled best through people with the least obvious reason to share it.",
        "Watch what happens once that word reaches the top, because kings have a gift for turning a simple miracle into a diplomatic incident. Naaman's king fires off a letter to the king of Israel as if healing a man were a matter of state, loaded with ten talents of silver, six thousand pieces of gold, and ten changes of clothing — practically a down payment on a miracle. The king of Israel reads it and panics, certain it's a setup for war, because earthly power only knows how to receive a need for God as a problem to be managed. Elisha hears about the uproar from his own house and sends one message that should calm every anxious king who's ever lived: just send him to me, and he will know there is a prophet in Israel. No committee. No treaty. No fee. Heaven doesn't need gold to move — it was never the price heaven was negotiating over. It was Naaman's pride, and that bill hadn't even been presented yet.",
        "So picture the scene that actually unfolds, because it's almost comedy before it's correction. Naaman arrives at Elisha's door with his horses and his chariot — the ancient equivalent of pulling up with a motorcade and a film crew — expecting a performance to match the entrance. And Elisha doesn't even come outside. He sends a servant to the door with a message six words long: go and wash in Jordan seven times. No ceremony. No name called over him. No hand waved dramatically across the wound. Just an errand, delivered secondhand, to a man who brought an entire war chest expecting a spectacle. If you've ever built up a crisis in your mind so large that you assumed God's answer would have to match its size — a sign, a thunderclap, something worthy of how hard you've had it — sit with this a minute, because Naaman is about to show you exactly how that assumption behaves when it doesn't get its way.",
        "\"But Naaman was wroth.\" Furious. Offended, in his own words, that Elisha didn't come out personally, stand over him, call on the name of the Lord, and wave his hand over the leprosy like a magician closing a trick. And then comes the line that gives this whole study its name, the sentence of a proud man comparing his own familiar rivers to the plain brown water God actually pointed him toward: \"Are not Abana and Pharpar, rivers of Damascus, better than all the waters of Israel? may I not wash in them, and be clean?\" Here's what's almost funny if it weren't so common: Naaman is standing one obedience away from a miracle, and he's litigating river quality. Abana and Pharpar were genuinely nicer — clearer, more famous, closer to home, exactly the kind of waters a great man would prefer to be seen wading into. God never promised him a nicer river. God promised him a clean body. Those turned out to be two different arguments, and Naaman, like most of us at least once, tried to have the second one by winning the first.",
        "This offense didn't retire with Naaman. Centuries later, Jesus stood up in His own hometown synagogue and reached straight back into this same chapter to make a point that nearly got Him thrown off a cliff before lunch: \"Many lepers were in Israel in the time of Eliseus the prophet; and none of them was cleansed, saving Naaman the Syrian.\" The congregation that day wanted a hometown miracle, performed on their terms, for their comfort — and Jesus told them plainly that grace has always gone where it's received, not where it's merely expected, even if that means it walks right past the insiders to reach an outsider who'll actually take it as instructed. That sermon didn't win Him applause. Luke tells you the whole synagogue rose up and drove Him to the edge of a hill to throw Him off. Grace offended people in Nazareth for the identical reason it offended a general at the Jordan: it refuses to negotiate its terms with anybody's pride, however religious or however decorated that pride happens to be.",
        "It takes Naaman's own servants — men with less rank and apparently more sense — to talk their furious boss down off his high horse, quite literally: \"My father, if the prophet had bid thee do some great thing, wouldest thou not have done it? how much rather then, when he saith to thee, Wash, and be clean?\" Sit with the diagnosis buried in that question, because it's aimed at more of us than it's comfortable to admit. We will fast forty days, fly across the world on a mission trip, give away a fortune, and call it radical obedience — all of which is good — while quietly refusing the small, plain, undramatic instruction sitting right in front of us: forgive the person, apologize first, go to the altar, read the chapter, say the sentence out loud. Here's my real question for you today: is there a Jordan you've been avoiding because it isn't impressive enough to count as faith? Something you've been told to just do, plainly, without a stage or an audience — and you've been holding out for a harder assignment because a harder assignment would at least let you feel like the hero of your own healing.",
        "He went down. That's the whole turn of the story in three words — not up to the mountain, not back to Damascus, but down, into an ordinary river, to do an ordinary thing seven ordinary times. \"Then went he down, and dipped himself seven times in Jordan, according to the saying of the man of God: and his flesh came again like unto the flesh of a little child, and he was clean.\" Like a little child — not merely healed but renewed, the leprosy not just halted but reversed back to infancy, the way new birth always runs backward through everything that hardened you before it starts you forward again. A proud religious man standing in a dark room once heard an equally offensive instruction from Jesus Himself — except a man be born again, he cannot see the kingdom of God — and asked, how can a man be born when he is old? Nicodemus wanted the theology to be more complicated than it was, same as Naaman wanted the water to be nicer than it was. Grace keeps insisting on being simple, and proud, capable people keep being the ones most insulted by that.",
        "So here's the charge, plain as the instruction Naaman nearly refused: stop auditioning for a harder test and go wash in the river you were actually told to wash in. God resisteth the proud, but giveth grace unto the humble — not because humility earns the miracle, but because pride is the only thing in the room still arguing with instructions simple enough to have already worked by now. Whatever your Jordan is — the apology, the surrender, the small daily discipline that feels beneath the size of your problem — stop comparing it to Abana and Pharpar. Stop ranking God's plain instruction against what your pride thinks you deserve. Go down. Dip as many times as you're told, even the seventh time when nothing visible has changed yet after the first six. The water was never the miracle. The obedience was always the Jordan heaven was actually asking you to cross. In Jesus' name, amen."
      ]
    },
    {
      slug: "and-at-midnight-they-sang",
      poster: "/assets/posters/study/and-at-midnight-they-sang.jpg",
      posterAlt: "Bible study poster: inside a cracked stone Roman prison cell lit only by moonlight through a barred slit, two silhouetted men sit with their feet locked in wooden stocks, heads lifted in song, as golden fault-lines of light split the dungeon walls around them. And at Midnight They Sang, Acts 16:25-26.",
      title: "And at Midnight They Sang",
      verses: [
        { ref: "Acts 16:22-25", text: "And the multitude rose up together against them: and the magistrates rent off their clothes, and commanded to beat them. And when they had laid many stripes upon them, they cast them into prison, charging the jailor to keep them safely: Who, having received such a charge, thrust them into the inner prison, and made their feet fast in the stocks. And at midnight Paul and Silas prayed, and sang praises unto God: and the prisoners heard them." },
        { ref: "Acts 16:26-31", text: "And suddenly there was a great earthquake, so that the foundations of the prison were shaken: and immediately all the doors were opened, and every one's bands were loosed. And the keeper of the prison awaking out of his sleep, and seeing the prison doors open, he drew out his sword, and would have killed himself, supposing that the prisoners had been fled. But Paul cried with a loud voice, saying, Do thyself no harm: for we are all here. Then he called for a light, and sprang in, and came trembling, and fell down before Paul and Silas, And brought them out, and said, Sirs, what must I do to be saved? And they said, Believe on the Lord Jesus Christ, and thou shalt be saved, and thy house." },
        { ref: "Psalm 34:1-3", text: "I will bless the LORD at all times: his praise shall continually be in my mouth. My soul shall make her boast in the LORD: the humble shall hear thereof, and be glad. O magnify the LORD with me, and let us exalt his name together." }
      ],
      date: "November 26, 2026",
      excerpt: "Their backs were torn open and their feet were locked in stocks, and at midnight Paul and Silas didn't pray for an exit — they threw a worship service. The earthquake didn't start the praise. The praise is what the earthquake was answering.",
      body: [
        "Everybody reads this story starting with the earthquake, because the earthquake is the special effect and we're trained to skip to the special effect. Foundations shaking, doors flying open, chains falling off every prisoner in the building — it's the kind of scene a movie would put on the poster. But if you start there, you've already missed the actual miracle, because by the time the ground moved, the real supernatural event had already happened and nobody needed an earthquake to notice it. Two men had just been publicly stripped, beaten with rods until the skin came up in strips, and locked feet-first into a device built to make sitting unbearable — and instead of groaning, cursing, or plotting, they held a worship service. The earthquake isn't the miracle in this story. The earthquake is just God's applause for a miracle that had already happened an hour earlier, in the dark, where nobody was supposed to be watching.",
        "Look at what actually happened to these two men before midnight, because Luke doesn't soften a single detail. \"The magistrates rent off their clothes, and commanded to beat them. And when they had laid many stripes upon them, they cast them into prison.\" Many stripes — not a warning, not a formality, a Roman beating meant to leave a mark on the body for weeks. Then came the instructions to the jailer: keep them safely. So he didn't just lock them in a cell, he \"thrust them into the inner prison,\" the windowless pit reserved for the worst offenders, and \"made their feet fast in the stocks\" — and historians will tell you Roman stocks weren't a gentle piece of furniture, they had multiple holes so a guard could force a prisoner's legs apart well past comfortable, pure cruelty built into the carpentry. That is the condition of the two men you're about to watch sing. Not recovering. Not comfortable. Bleeding, cramping, in the dark, with no court date and no lawyer and no reason on earth to expect morning to bring anything better than tonight did.",
        "And then comes the sentence that should stop you cold every time you read it: \"And at midnight Paul and Silas prayed, and sang praises unto God: and the prisoners heard them.\" Midnight — not daybreak, not after the swelling went down, not once they'd had a little time to process it. Midnight, the exact hour pain is loudest and hope is quietest, the hour everybody else in that prison was almost certainly moaning or sleeping off exhaustion or rehearsing resentment in the dark. And notice the order Luke gives you: prayed, and sang. Not sang, then prayed once the mood improved. Prayer first, because they were still talking to God about it, and then praise — not because the pain had lifted, but because talking to God about pain has always been able to turn into praising God in the middle of it, without waiting for the facts to change first. Here's my real question for you today: what does your mouth default to at midnight? Not at church, not in the good season, not once the diagnosis clears or the check clears — at midnight, in the stocks, with the stripes still raw. Because that's the only place this story can actually be tested, and it's the only place yours can be too.",
        "This wasn't improvised theology. Centuries earlier, a king running for his life wrote the blueprint Paul and Silas were apparently working from. Psalm 34 was composed while David was hiding from Saul in enemy territory, so humiliated and desperate he had to fake insanity in front of a Philistine king just to survive the week — and out of that exact humiliation came the line, \"I will bless the LORD at all times: his praise shall continually be in my mouth.\" Not at good times. At all times. That's not a mood, it's a decision made in advance, the way you decide to tell the truth before you're ever tempted to lie. \"My soul shall make her boast in the LORD: the humble shall hear thereof, and be glad.\" David wrote that a watching, listening world would be encouraged by someone else's praise in a hard place — and four hundred years later, in a Philippian dungeon, that's exactly what happened: \"the prisoners heard them.\" Somebody in that jail cell had the lowest night of his life rearranged just by overhearing two bruised men refuse to be silent about God.",
        "Then: \"And suddenly there was a great earthquake, so that the foundations of the prison were shaken: and immediately all the doors were opened, and every one's bands were loosed.\" Read that last clause again, because it's easy to fly past it — every one's bands. Not just Paul's. Not just Silas's. Every prisoner in that building woke up free, chains off, doors open, a clean shot at the street in the middle of the night with nobody watching. If you were writing this story, this is where it ends — the heroes walk out, roll credits. Instead, Luke gives you the detail that actually makes this a gospel story instead of a prison-break story: nobody ran. A worship service at midnight had done something to that whole cell block that an open door couldn't undo. Praise hadn't just cracked the foundations. It had rearranged what the prisoners wanted badly enough to use their freedom for.",
        "Now watch the man who put them in those stocks a few hours earlier. \"The keeper of the prison awaking out of his sleep, and seeing the prison doors open, he drew out his sword, and would have killed himself, supposing that the prisoners had been fled.\" Under Roman law, a guard who lost his prisoners paid with his own life, so this wasn't theater — he genuinely preferred a quick death by his own hand to the one Rome would give him. And the voice that stops the blade isn't an angel's. It's Paul's — the back he personally ordered whipped a few hours earlier — shouting into the dark, \"Do thyself no harm: for we are all here.\" We are all here. The man who tortured them is about to die by his own sword, and the two men with the freshest wounds in the building are the ones who stop him, at the cost of the very escape they'd just been handed. That's not a nice ending tacked onto a miracle story. That's the miracle finishing the job the singing started — mercy toward your torturer is what praise eventually produces in you, if you let it run long enough.",
        "And that's the moment the jailer finally asks the only question that ever actually matters: \"Sirs, what must I do to be saved?\" Not after a sermon. Not after an argument. After a song he couldn't un-hear, an earthquake he couldn't explain, and a mercy he didn't deserve from the two men he'd just abused. \"Believe on the Lord Jesus Christ, and thou shalt be saved, and thy house\" — and Luke tells you a few verses later that this same man, hours after beating them, washed their stripes with his own hands and fed them at his own table. The gospel didn't just open a door that night. It turned a torturer into a host, in the space of one midnight hour, and the hinge the whole thing swung on wasn't the earthquake — it was two men who sang before they had any evidence the night was going to end well.",
        "Here's my real question for you today, the second one, and I want you to actually sit in this one instead of nodding past it: what's your inner prison right now, and what are you doing with your mouth inside it? Maybe nobody beat you with rods, but something has left marks — a diagnosis, a betrayal, a bank account, a marriage, a grief that locked your feet into a position you didn't choose and can't get comfortable in. The devil is not worried about your theology. He's worried about your midnight playlist. Complaint at midnight rehearses the chain and describes it in more and more detail until it's the only thing you can see. Praise at midnight does something the complaint never can — it reaches down into the foundations of the actual building you're locked in and starts shaking things loose that your strategy, your lawyer, and your five-year plan never could.",
        "So don't wait for the earthquake to decide whether you're going to sing. David didn't wait for Saul to stop hunting him. Paul and Silas didn't wait for the stocks to loosen or the stripes to heal. They blessed the LORD at all times, continually, while the facts on the ground were still exactly as bad as they'd been an hour before — and heaven answered that kind of praise with a shaking that freed an entire prison and saved a man's whole household in one night. Open your mouth in the dark. Sing before you see the door move. Let the people within earshot of your worst night hear something out of you besides a groan, because somebody chained up next to you right now might be one verse away from being set free themselves. Magnify the Lord with me, and let us exalt His name together — at midnight, in the stocks, before the ground has moved an inch. In Jesus' name, amen."
      ]
    },
    {
      slug: "doest-thou-well-to-be-angry",
      poster: "/assets/posters/study/doest-thou-well-to-be-angry.jpg",
      posterAlt: "Bible study poster: beneath a merciless blazing sun, a lone silhouette stands on a barren hillside with one fist raised in protest toward the sky, a wilting vine drooping behind him, while the spared walled city of Nineveh glows faintly in the valley below. Doest Thou Well to Be Angry?, Jonah 4.",
      title: "Doest Thou Well to Be Angry?",
      verses: [
        { ref: "Jonah 1:1-3", text: "Now the word of the LORD came unto Jonah the son of Amittai, saying, Arise, go to Nineveh, that great city, and cry against it; for their wickedness is come up before me. But Jonah rose up to flee unto Tarshish from the presence of the LORD, and went down to Joppa; and he found a ship going to Tarshish: so he paid the fare thereof, and went down into it, to go with them unto Tarshish from the presence of the LORD." },
        { ref: "Jonah 3:10-4:4", text: "And God saw their works, that they turned from their evil way; and God repented of the evil, that he had said that he would do unto them; and he did it not. But it displeased Jonah exceedingly, and he was very angry. And he prayed unto the LORD, and said, I pray thee, O LORD, was not this my saying, when I was yet in my country? Therefore I fled before unto Tarshish: for I knew that thou art a gracious God, and merciful, slow to anger, and of great kindness, and repentest thee of the evil. Therefore now, O LORD, take, I beseech thee, my life from me; for it is better for me to die than to live. Then said the LORD, Doest thou well to be angry?" },
        { ref: "Jonah 4:6-11", text: "And the LORD God prepared a gourd, and made it to come up over Jonah, that it might be a shadow over his head, to deliver him from his grief. So Jonah was exceeding glad of the gourd. But God prepared a worm when the morning rose the next day, and it smote the gourd that it withered. And it came to pass, when the sun did arise, that God prepared a vehement east wind; and the sun beat upon the head of Jonah, that he fainted, and wished in himself to die, and said, It is better for me to die than to live. And God said to Jonah, Doest thou well to be angry for the gourd? And he said, I do well to be angry, even unto death. Then said the LORD, Thou hast had pity on the gourd, for the which thou hast not laboured, neither madest it grow; which came up in a night, and perished in a night: And should not I spare Nineveh, that great city, wherein are more than sixscore thousand persons that cannot discern between their right hand and their left hand; and also much cattle?" }
      ],
      date: "November 25, 2026",
      excerpt: "Jonah survived a storm, three days inside a fish, and the single biggest revival in the Old Testament — and the only thing that nearly broke him was watching God be merciful to people he'd already decided didn't deserve it.",
      body: [
        "Everybody thinks the book of Jonah is a fish story. It isn't. The fish is the most obedient character in the entire book — it goes exactly where it's sent, holds exactly as long as it's told, and lets go right on schedule. If you want the actual antagonist of Jonah, stop looking in the water and look at the man sitting on a hillside outside Nineveh a few chapters later, sulking under a dying plant because God had just been too merciful to people Jonah had already decided didn't deserve it. That's the real plot of this book. The storm, the lots, the sailors, the three days in the dark — all of it is just the detour God took to drag a reluctant prophet to the sermon that actually mattered, and that sermon was never for Nineveh. It was for Jonah. Honestly, it still is, for a lot of us.",
        "Start where the book starts, because the opening verse already tells you everything you need to know about the man you're dealing with. \"Arise, go to Nineveh, that great city, and cry against it; for their wickedness is come up before me.\" One sentence. One assignment. Nothing vague about it. And Jonah's response isn't confusion, isn't a request for clarification, isn't even an argument on the spot — \"But Jonah rose up to flee unto Tarshish from the presence of the LORD.\" Look at the geography for a second, because it's doing more work than it looks like: Nineveh was east, near modern-day Mosul in Iraq. Tarshish was almost certainly west, out past Gibraltar — the furthest point on the known map in the opposite direction a man could physically buy passage to. Jonah didn't take a scenic detour. He purchased the maximum available planet between himself and one city. And notice this isn't a coward's flight — this same man will later stand alone in the middle of a hostile capital and preach judgment to its face with nothing but his own voice. Jonah wasn't afraid of Nineveh. Jonah was afraid of what God might do for Nineveh, and we find out exactly why two chapters from now, straight from his own mouth.",
        "Skip the storm, skip the lots the sailors cast, skip the three days in the fish's belly — not because they don't matter, but because all they actually change is Jonah's longitude, not his heart. The prayer he prays in the fish is desperate, not repentant, and you can tell, because the moment he's back on dry land God gives him the exact same assignment, word for word, like a teacher handing a student the homework he tried to skip. This time Jonah goes. He walks into the city and preaches eight words in the Hebrew — the shortest, least enthusiastic sermon in the whole of Scripture, no altar call, no invitation, not even a mention of mercy — and the entire city, from the king on his throne down to the livestock in the field, repents in sackcloth and ashes before he's even finished clearing his throat. \"And God saw their works, that they turned from their evil way; and God repented of the evil, that he had said that he would do unto them; and he did it not.\" Read that as what it is: the single largest, fastest, most complete revival recorded anywhere in the Old Testament, bigger than anything Elijah or Elisha ever witnessed, produced by a prophet who didn't even want the job. The fish obeyed the first time it was told. It took Jonah two tries. And he's still the one we remember as the reluctant one, which tells you something about how low the bar for obedience actually is.",
        "Now watch what the most statistically successful preacher in the Old Testament does the moment his sermon works, because this is where the book stops being a children's story and starts being a mirror you don't especially want held up. \"But it displeased Jonah exceedingly, and he was very angry.\" Not mildly disappointed — exceedingly displeased. The revival of a lifetime, the kind of result most preachers would trade their whole ministry for, and Jonah is furious about it. Then listen to what he actually prays, because it might be the strangest prayer in the entire Bible — he doesn't confess, he doesn't give thanks, he files a complaint: \"I pray thee, O LORD, was not this my saying, when I was yet in my country? Therefore I fled before unto Tarshish: for I knew that thou art a gracious God, and merciful, slow to anger, and of great kindness, and repentest thee of the evil.\" Read that confession again slowly, because Jonah just told God, two chapters later, the real reason he ran from Nineveh back in chapter one — and it wasn't fear of the Assyrians. It was theology. Jonah knew exactly who God was: gracious, merciful, slow to anger. He loved every one of those attributes when they covered his own disobedience in the belly of a fish. He hated every one of them the moment they might cover his enemies in the streets of their own city.",
        "And God's response to all that fury is not a lecture. It's a question — four words that are going to come back twice before this book is finished: \"Doest thou well to be angry?\" No rebuke, no argument, just a question Jonah refuses to answer, and his silence is itself an answer. He storms out of the city, builds himself a booth on the east side, and sits down to watch — presumably still hoping God will torch Nineveh on a technicality, forty days not being quite up yet. Here's my real question for you today, and I need you to actually sit in it instead of reading past it toward the gourd: has somebody else's forgiveness ever genuinely offended you? Not their sin — their forgiveness. The relative who got the apology you never got. The coworker who got the second chance you weren't given. The person your heart has already sentenced, who then goes and gets mercy from God anyway, mercy that costs you nothing and still somehow manages to make you furious. If that's never happened to you, you've never really understood grace. Mercy toward you feels like relief. Mercy toward your enemy feels, if you're honest, like an injustice done to you personally — and that feeling is exactly what had Jonah sitting in a self-built booth, sulking at the edge of the very revival he'd just produced.",
        "So God, with what I can only describe as a sense of humor sharp enough to double as surgery, prepares a plant to grow up over Jonah's booth, \"that it might be a shadow over his head, to deliver him from his grief.\" Jonah is \"exceeding glad of the gourd\" — the first unqualified joy recorded anywhere in this whole book, and it's over a houseplant. Then, right on schedule, God prepares a worm to kill it overnight and a scorching east wind to finish the job by morning, and Jonah — a man who has already survived a shipwreck, a storm, and three days inside a fish — is now ready to die over a wilted vine. \"It is better for me to die than to live,\" he says, for the second time in two chapters, and both times it's over something that cost him nothing and belonged to him for less than a day. God asks him again, this time naming the object plainly: \"Doest thou well to be angry for the gourd?\" And Jonah, somehow still missing the whole point of his own book, doubles down: \"I do well to be angry, even unto death.\" Then comes the line that should end every sermon on comfortable religion for the rest of church history: \"Thou hast had pity on the gourd, for the which thou hast not laboured, neither madest it grow; which came up in a night, and perished in a night: and should not I spare Nineveh, that great city, wherein are more than sixscore thousand persons that cannot discern between their right hand and their left hand; and also much cattle?\" Jonah grieved a plant he didn't plant, didn't water, and didn't own, for exactly one day — and resented God for sparing a hundred and twenty thousand image-bearers. That's not an ancient problem. That's Tuesday for most of us: more compassion for our own comfort than for people we've already decided don't count.",
        "Here's my real question for you today, and this time I actually want you to name it, not just nod at it: who is your Nineveh? Who is the person, the family, the political tribe, the whole category of people that, if you heard God had forgiven them completely, wiped the slate, blessed their house, answered their prayer — your honest first reaction wouldn't be joy, it would be something closer to outrage? Maybe it's the parent who hurt you and never apologized and somehow still prospers. Maybe it's a whole group of people your community taught you to write off before you ever met one of them personally. Maybe it's simpler and more private than either of those — somebody who wronged you specifically, by name, and you have quietly, respectably, been hoping God takes His time with them. Jonah's problem was never a lack of theology. He had better theology than most of us — he could quote God's own attributes back to Him word for word. His problem was that he didn't actually want those attributes to apply past the border of his own comfort.",
        "And here's the detail that should unsettle you the most, because this book does something almost no other book in Scripture does: it ends on a question, and Jonah never answers it. God asks, \"should not I spare Nineveh, that great city,\" and the text simply stops. No recorded reply. No note on whether Jonah repented of his anger, forgave the city, came down off the hillside, or just sat there resentful until the sun went down on him too. The author leaves it open on purpose, because the real audience of that final question was never just one sulking prophet on a hill outside an ancient capital — it's everybody who's ever read this book since, including you, today, with whatever Nineveh you've been quietly hoping God would judge a little harder and a little slower than He judged you. So let me put God's own question to you the way He left it hanging over Jonah: doest thou well to be angry? Is your fury at somebody else's mercy actually righteous, or is it just old pride wearing theology as a disguise? Come down off the hillside. Let the gourd die if it has to die. Let God be as gracious to your Nineveh as He already was to you in your own fish, your own storm, your own flight in the opposite direction — because if He'd kept score on you the way you're keeping it on them, neither one of you would still be standing here. Answer the question He never got an answer to. Go and love what He loves, even the people it costs you something to forgive. In Jesus' name, amen."
      ]
    },
    {
      slug: "buy-your-own-oil",
      poster: "/assets/posters/study/buy-your-own-oil.jpg",
      posterAlt: "Bible study poster: at midnight on a moonlit road, five wise virgins stand with tall golden lamps burning bright beside a lit wedding house in the distance, while five foolish virgins kneel in the dark with dim, smoking lamps, their oil flasks empty on the ground beside them. Buy Your Own Oil, Matthew 25:1-13.",
      title: "Buy Your Own Oil",
      verses: [
        { ref: "Matthew 25:1-4", text: "Then shall the kingdom of heaven be likened unto ten virgins, which took their lamps, and went forth to meet the bridegroom. And five of them were wise, and five were foolish. They that were foolish took their lamps, and took no oil with them: But the wise took oil in their vessels with their lamps." },
        { ref: "Matthew 25:6-12", text: "And at midnight there was a cry made, Behold, the bridegroom cometh; go ye out to meet him. Then all those virgins arose, and trimmed their lamps. And the foolish said unto the wise, Give us of your oil; for our lamps are gone out. But the wise answered, saying, Not so; lest there be not enough for us and you: but go ye rather to them that sell, and buy for yourselves. And while they went to buy, the bridegroom came; and they that were ready went in with him to the marriage: and the door was shut. Afterward came also the other virgins, saying, Lord, Lord, open to us. But he answered and said, Verily I say unto you, I know you not." },
        { ref: "1 Thessalonians 5:4-6", text: "But ye, brethren, are not in darkness, that that day should overtake you as a thief. Ye are all the children of light, and the children of the day: we are not of the night, nor of darkness. Therefore let us not sleep, as do others; but let us watch and be sober." }
      ],
      date: "November 24, 2026",
      excerpt: "All ten virgins had lamps. All ten fell asleep. Only five had anything in reserve when the cry came at midnight — and nobody could lend the other five what they'd failed to buy in advance.",
      body: [
        "Start with the detail everybody skips because it ruins the tidy version of this story: all ten of them were virgins. All ten were invited. All ten had lamps, and all ten walked out to meet the bridegroom with what looked, from the outside, like identical faith. This was never a parable about five godly women and five scandalous ones. It's about ten people who showed up to church, so to speak — ten people doing the exact same religious activity, holding the exact same equipment, waiting on the exact same promise. The split in this story isn't between the people who believed and the people who didn't. It's between the people who believed and planned like it, and the people who believed and never got around to the planning part.",
        "And here's the detail that should honestly make you laugh before it convicts you: \"while the bridegroom tarried, they all slumbered and slept.\" Not the foolish five. All ten. Jesus did not write a parable where the wise virgins stayed up all night in intense prayer while the foolish ones partied and dozed off. Everybody fell asleep. The delay wore out the wise and the foolish in exactly the same way, because waiting on God is tiring for the real believers too — nobody gets a pass on fatigue just because their theology is sound. The difference between the two groups was never decided at midnight, in the panic, under pressure. It was decided earlier, quietly, before anybody was tired, in the boring unglamorous errand of filling a flask nobody was watching you fill.",
        "Then comes the cry, and it comes at the worst possible hour for anybody caught unprepared: \"at midnight there was a cry made, Behold, the bridegroom cometh.\" No warning shot, no grace period, no gentle nudge an hour beforehand so the foolish five could scramble in time. Midnight — the hour nothing is open, nothing is convenient, nothing can be fixed quickly. \"Then all those virgins arose, and trimmed their lamps,\" and that's the moment the foolish five finally discovered what they'd actually been carrying for all those hours: five lamps with nothing left to burn. Not empty on purpose. Not sabotaged by an enemy. Just never filled past what looked fine in the daylight, because a dry wick and a full one look exactly the same until you actually need the light.",
        "So they do the only thing that makes sense to a person in a genuine emergency — they ask to borrow. \"Give us of your oil; for our lamps are gone out.\" And the wise virgins say something that sounds cold on first read and is actually the most loving true thing anybody says in this entire parable: \"Not so; lest there be not enough for us and you: but go ye rather to them that sell, and buy for yourselves.\" That is not five selfish women hoarding supplies while their sisters go dark. That's five women telling the truth about a spiritual law the foolish five badly needed to hear a lot earlier: oil cannot be transferred at the door. Your mother's prayer life cannot be poured into your flask at midnight. Your pastor's anointing was never meant to cover for the devotion you skipped. Your spouse's faith, however strong, cannot be subdivided and handed to you in a crisis. Whatever relationship with God you actually have when everything is calm is the exact relationship you will be standing on when everything is not.",
        "Watch what happens next, because this is the part of the story that should put the fear of God in you in the best possible sense: \"while they went to buy, the bridegroom came; and they that were ready went in with him to the marriage: and the door was shut.\" The door was shut. Not locked for an hour. Not cracked for latecomers with a good excuse. Shut, final, while five virgins were still out running an errand they should have run weeks earlier. \"Afterward came also the other virgins, saying, Lord, Lord, open to us. But he answered and said, Verily I say unto you, I know you not.\" Read that title again — Lord, Lord. These weren't strangers banging on a door they'd never approached. These were five women who had worn the same outfit, carried the same lamp, used the same vocabulary as the five who got in. And the Bridegroom's answer wasn't \"you're a little late.\" It was \"I know you not\" — the single most terrifying sentence in the entire New Testament, because it isn't aimed at an obvious enemy. It's aimed at somebody who looked, right up until midnight, exactly like family.",
        "Paul takes this same picture and turns it into instruction instead of warning, because the church at Thessalonica was asking the same question we ask — when is He coming back? — and Paul redirects the whole conversation: \"But ye, brethren, are not in darkness, that that day should overtake you as a thief. Ye are all the children of light, and the children of the day... Therefore let us not sleep, as do others; but let us watch and be sober.\" Notice Paul doesn't tell them to stop sleeping — he already knows, same as Jesus' parable already told you, that everybody gets tired in the waiting. He tells them to be sober, which is a different instruction entirely. You can be asleep and still have oil in the flask. You cannot be sober and still be unprepared, because sober is a decision you keep making in the daylight hours, long before anyone sounds the midnight cry.",
        "Here's my real question for you today, and I need you to actually sit in the discomfort of it instead of assuming it's for somebody else: is your relationship with God currently running on your own oil, or somebody else's? Maybe you grew up in church and the faith in the room has always just felt like ambient light — your grandmother prayed, your parents believed, the whole house ran on devotion you never personally had to produce. That's a beautiful inheritance and a dangerous substitute, because inherited light runs out exactly when you need it most, and nobody in that family line can lend you theirs at the door. Maybe it's not inheritance — maybe it's just momentum. You went through a season once where your walk with God was real and full and burning, and you've been quietly running on the memory of that season for longer than you'd like to admit. A memory is not oil. A testimony from five years ago will not light tonight's lamp.",
        "So don't wait for the midnight cry to go shopping, because the parable is brutally clear about what happens to the people who do: they run the errand at exactly the wrong hour, and the door is shut while they're still out running it. Buy your own oil now, in the boring ordinary daylight, while the shops are open and nobody's watching and there's no applause for it. That means your own prayer, not just the prayers said over you. Your own time in the Word, not just the sermon you heard secondhand. Your own obedience, your own repentance, your own relationship with the Bridegroom that doesn't collapse the moment the people who've been carrying you get tired of carrying you. Nobody is coming to subdivide their walk with God and hand you a share of it in a crisis — go ye rather to them that sell, and buy for yourselves, today, while today is still called today.",
        "So trim your lamp now, while it costs you nothing but a little discipline nobody's clapping for. Fill the flask before you're tired, not after. Let your light be your own, your oil be your own, your readiness be your own, so that whenever the cry comes — and it will come, at an hour none of us get to schedule — you're not out running an errand you should have finished long ago. You're already inside, the door already open, the Bridegroom already saying your name instead of the sentence that ends every excuse: I know you not. Watch, and be sober, and be found ready. In Jesus' name, amen."
      ]
    },
    {
      slug: "she-loved-much",
      poster: "/assets/posters/study/she-loved-much.jpg",
      posterAlt: "Bible study poster: in the warm lamplight of a Pharisee's banquet hall, a woman in a plain dark robe kneels at Jesus' feet with her hair unbound, weeping and pouring ointment from a broken alabaster box, while Simon the Pharisee and his guests recline stiffly at a low table in judgmental shadow behind her. She Loved Much, Luke 7:36-50.",
      title: "She Loved Much",
      verses: [
        { ref: "Luke 7:37-39", text: "And, behold, a woman in the city, which was a sinner, when she knew that Jesus sat at meat in the Pharisee's house, brought an alabaster box of ointment, And stood at his feet behind him weeping, and began to wash his feet with tears, and did wipe them with the hairs of her head, and kissed his feet, and anointed them with the ointment. Now when the Pharisee which had bidden him saw it, he spake within himself, saying, This man, if he were a prophet, would have known who and what manner of woman this is that toucheth him: for she is a sinner." },
        { ref: "Luke 7:44-47", text: "And he turned to the woman, and said unto Simon, Seest thou this woman? I entered into thine house, thou gavest me no water for my feet: but she hath washed my feet with tears, and wiped them with the hairs of her head. Thou gavest me no kiss: but this woman since the time I came in hath not ceased to kiss my feet. My head with oil thou didst not anoint: but this woman hath anointed my feet with ointment. Wherefore I say unto thee, Her sins, which are many, are forgiven; for she loved much: but to whom little is forgiven, the same loveth little." },
        { ref: "Romans 5:8", text: "But God commendeth his love toward us, in that, while we were yet sinners, Christ died for us." }
      ],
      date: "November 23, 2026",
      excerpt: "Simon gave Jesus a seat at his table and nothing else. A woman the whole town had a name for gave Him her tears, her hair, and her last shred of reputation — and only one of them actually loved Him.",
      body: [
        "Start with what Simon didn't do, because the omission is the whole sermon before anyone says a word. He invited Jesus to dinner — bold move, give him that — but Luke tells you three separate things Simon left undone: no water for the dust on his guest's feet, no kiss of greeting at the door, no oil for his head. None of those three were luxuries in that culture; they were the bare minimum, the stuff you didn't even have to think about for a guest you actually wanted in your house. Simon skipped all three on purpose or by sheer indifference — Scripture doesn't say which, and honestly it doesn't matter, because both add up to the same verdict: he wanted Jesus close enough to examine, not close enough to touch.",
        "Then a woman nobody invited let herself in, and Luke doesn't soften the introduction one bit: \"a woman in the city, which was a sinner.\" No name, no biography, just a reputation that apparently preceded her through the whole town, because the second she walks in, Simon doesn't think \"who is this,\" he thinks \"I already know exactly who this is.\" \"This man, if he were a prophet, would have known who and what manner of woman this is that toucheth him: for she is a sinner.\" Notice the logic — Simon isn't wrong about her file. He's wrong about what a prophet is supposed to do with it. He assumes holiness means keeping your distance from a mess like her. Jesus, who actually was the Prophet, knew her file better than Simon did and let her keep touching Him anyway.",
        "Look at what she actually does, because it costs her everything she has left to lose. She stands behind Him weeping — not a polite, controlled tear, but enough of them to wash dusty feet. She wipes them with her hair, which in that world was not a hairstyle, it was a scandal; a woman let her hair down in public for exactly one kind of audience, and it was never a room full of Pharisees at dinner. She kisses His feet, and she empties out an alabaster box of ointment that likely cost her more than Simon's whole table setting. This is a woman with nothing left to protect — no reputation left to ruin, no dignity left to spend — pouring the only currency she had left onto a pair of feet nobody else in that house would even touch.",
        "Jesus answers Simon's silent judgment with a two-sentence story, because sometimes a parable lands where an argument never could. Two men owed a moneylender — one owed five hundred pence, the other fifty, and neither one of them could pay back a cent of it. The creditor forgave them both outright, wiped both ledgers clean, no payment plan, no probation. \"Tell me therefore,\" Jesus says, \"which of them will love him most?\" And Simon, without realizing he's about to indict himself, gives the correct answer: \"I suppose that he, to whom he forgave most.\" Thou hast rightly judged, Jesus tells him — and then turns Simon around to watch the parable walk itself around the room in real time.",
        "\"Seest thou this woman?\" — four words that should stop every reader cold, because Simon had been staring at her all night and genuinely never seen her. \"I entered into thine house, thou gavest me no water for my feet: but she hath washed my feet with tears, and wiped them with the hairs of her head. Thou gavest me no kiss: but this woman since the time I came in hath not ceased to kiss my feet. My head with oil thou didst not anoint: but this woman hath anointed my feet with ointment.\" Three omissions, three extravagances, laid side by side so nobody in that room could pretend the math was close. Simon gave Jesus a seat. She gave Him everything she owned and everything she was ashamed of, in the same motion.",
        "Then comes the verse that gets misquoted in every direction except the right one: \"Her sins, which are many, are forgiven; for she loved much: but to whom little is forgiven, the same loveth little.\" Read that wrong and you'll think she earned her forgiveness by crying hard enough, loving extravagantly enough, performing devotion impressively enough — as if tears are currency and she simply paid more than Simon did. That's backwards. Her sins are forgiven, already, a settled fact by the time she walks through that door weeping. She isn't loving her way into pardon. She's weeping her way out of gratitude for a pardon she already has. Simon's problem was never that his sin tally was actually lower than hers — it's that he never believed he had much of a tally to begin with, so forgiveness landed on him like a small kindness instead of a rescue, and a small kindness produces a small love every single time.",
        "Here's my real question for you today, and I need you to actually answer it instead of filing it under \"interesting sermon point\": are you loving Jesus like Simon, or like the woman? Simon's version shows up on time, keeps its manners, never once gets dirt under its fingernails, and privately keeps score of everybody else's mess because it has long since stopped noticing its own. Her version shows up uninvited, weeping, unconcerned with who's watching, because somewhere along the way she actually grasped what she'd been forgiven for. You cannot manufacture her kind of love by trying harder to look devoted. You can only receive it, the way you receive a debt you genuinely could not pay being genuinely cancelled — and then watch what that does to your Monday mornings, your prayer life, your willingness to be seen loving Him loudly in a room full of people still keeping score.",
        "Paul says in one sentence what this whole dinner party took an evening to demonstrate: \"But God commendeth his love toward us, in that, while we were yet sinners, Christ died for us.\" Not after we cleaned up. Not once we qualified. While. The cross was never a reward for the people who kept their nose clean enough to deserve it — if it were, Simon would've been first in line and the woman wouldn't have made the guest list at all. Instead heaven ran the math the exact opposite way the Pharisee did: the five-hundred-pence debtor and the fifty-pence debtor both got the same zero balance, which is either wildly unfair or it's the gospel, and it is not the first one.",
        "So stop auditing her and start checking your own guest list for Jesus. Have you let Him close enough to actually touch, or just close enough to seat at your table and study from a safe, respectable distance? Whatever reputation you're carrying that makes you think you don't belong this close to Him — the city already knew hers, and He let her stay anyway. Come weeping if you have to. Come uninvited if that's the only way you'll come. Bring whatever's left in your alabaster box, because the posture that's never once impressed heaven is Simon's composed hospitality, and the posture that silenced a whole room was one broken woman who finally understood how much she'd been forgiven. Go and love much, because you were forgiven much. In Jesus' name, amen."
      ]
    },
    {
      slug: "both-sons-were-lost",
      poster: "/assets/posters/study/both-sons-were-lost.jpg",
      posterAlt: "Bible study poster: outside a warmly lit farmhouse at dusk, a father in a flowing robe runs with arms outstretched toward a ragged, kneeling young son on a dusty road, while an older son in work clothes stands rigid and alone in a shadowed doorway as torchlight and music spill from the windows behind him. Both Sons Were Lost, Luke 15:20-32.",
      title: "Both Sons Were Lost",
      verses: [
        { ref: "Luke 15:20-24", text: "And he arose, and came to his father. But when he was yet a great way off, his father saw him, and had compassion, and ran, and fell on his neck, and kissed him. And the son said unto him, Father, I have sinned against heaven, and in thy sight, and am no more worthy to be called thy son. But the father said to his servants, Bring forth the best robe, and put it on him; and put a ring on his hand, and shoes on his feet: And bring hither the fatted calf, and kill it; and let us eat, and be merry: For this my son was dead, and is alive again; he was lost, and is found. And they began to be merry." },
        { ref: "Luke 15:25-32", text: "Now his elder son was in the field: and as he came and drew nigh to the house, he heard music and dancing. And he called one of the servants, and asked what these things meant. And he said unto him, Thy brother is come, and thy father hath killed the fatted calf, because he hath received him safe and sound. And he was angry, and would not go in: therefore came his father out, and intreated him. And he answering said to his father, Lo, these many years do I serve thee, neither transgressed I at any time thy commandment: and yet thou never gavest me a kid, that I might make merry with my friends: But as soon as this thy son was come, which hath devoured thy living with harlots, thou hast killed for him the fatted calf. And he said unto him, Son, thou art ever with me, and all that I have is thine. It was meet that we should make merry, and be glad: for this thy brother was dead, and is alive again; and was lost, and is found." },
        { ref: "Romans 8:15", text: "For ye have not received the spirit of bondage again to fear; but ye have received the Spirit of adoption, whereby we cry, Abba, Father." }
      ],
      date: "November 22, 2026",
      excerpt: "Everybody cheers for the son who came home from the far country — Jesus spends just as long on the one who never left and was, somehow, the more lost of the two.",
      body: [
        "Start by fixing the title, because the title has been lying to you for centuries. We call this the parable of the prodigal son, as if one man's bad decision is the whole plot, and once he gets his robe and his ring and his fatted calf, the story's basically over — roll credits, cue the worship song. Except Jesus never stopped talking. He kept going, into a second half almost nobody quotes at parties, about a brother who never touched a far country, never wasted a dime, never set foot near a pigpen — and somehow ends the story standing outside his own father's house, in the dark, refusing to come in. Two sons. One father. One roof the whole time. And by the end of Luke 15, both of them needed to be found — the difference is only one of them knew it.",
        "Let's give the famous half its due, because it earns it. \"When he was yet a great way off, his father saw him, and had compassion, and ran.\" Stop right there — a grown man in that culture, in those robes, with that kind of standing, did not run. Running meant hiking up your garment in front of the whole village, baring your legs like a servant, looking exactly as undignified as a man can look in public. Dignity said: wait on the porch, let him walk the long road of shame alone, make him earn every step. Love did not consult dignity. Love saw a shape on the horizon it couldn't even identify yet, and ran toward it before it had proof. The boy had a whole speech memorized — two verses earlier he rehearsed it in the pigpen: \"I will say unto him, Father, I have sinned... make me as one of thy hired servants.\" He never finished the pitch. The father cut him off with a robe before he could downgrade himself to staff.",
        "Notice what the father does with the leftovers of a wasted inheritance: not a lecture, not a probation period, not a \"we'll see how this goes.\" Best robe. A ring — the signet kind, the kind that signs documents and spends money in your name. Shoes, because slaves in that house went barefoot and sons did not. And a calf fattened for exactly one occasion, killed the same day the kid walked back in reeking of a far country. \"Let us eat, and be merry: for this my son was dead, and is alive again; he was lost, and is found.\" The father doesn't argue the theology of what the boy deserves. He simply declares what's now true: dead, alive; lost, found. That sentence alone is the whole gospel in miniature, and if the parable stopped right there, it would already be one of the best things Jesus ever said.",
        "But He kept going, and this is where the story stops being cozy. \"Now his elder son was in the field.\" Working. Doing exactly what a good son does, exactly what he'd always done, exactly what nobody ever had to remind him to do. He comes back from an honest day's labor, hears a party he wasn't told about, and instead of walking straight into his own father's house to ask what happened, he stops at the door and interrogates a servant. That's the first clue something is wrong with this son that has nothing to do with his resume: a man who has lived his whole life under his father's roof is now getting secondhand news about his own family from the hired help, standing outside like a guest checking in at a hotel he doesn't quite trust.",
        "And when he finds out, he doesn't get sad. He gets furious, and the sentence he says next is the key to this man's whole soul, so read it slowly: \"Lo, these many years do I serve thee, neither transgressed I at any time thy commandment: and yet thou never gavest me a kid, that I might make merry with my friends.\" Serve. Not \"live with you.\" Not \"be your son.\" Serve — the same word you'd use for a hired hand clocking hours. This man has been sleeping under his father's roof, eating his father's bread, standing to inherit his father's entire estate, and somewhere along the way he quietly reclassified himself from son to employee, and nobody noticed, including him. He never ran off to a far country. He built one right there in the front yard, out of resentment and a ledger he'd apparently been keeping since nobody can remember when.",
        "Here's my real question for you today, and I need you to actually sit with it instead of skating past it to the next line: which son are you? Maybe you've never wasted a dime in a far country — you tithe, you show up, you haven't missed a Sunday in years, and that is genuinely good. But has it quietly turned into a transaction? Do you feel a flicker of irritation when God is lavish with somebody who clearly didn't \"pay their dues\" the way you did? That flicker is the elder brother in you, standing at the door, doing the math on grace like it's a budget line somebody else is overdrawing. You can keep every rule in the house and still be living there like staff instead of family. Obedience without sonship is just a longer, more respectable way of running away.",
        "Watch what the father actually diagnoses him with, because it isn't anger and it isn't jealousy — those are only symptoms. \"Son, thou art ever with me, and all that I have is thine.\" Everything the younger son had to beg his way back into, the older son already owned and never once enjoyed. That's the real tragedy buried in this story: a man standing one doorframe away from everything he'd ever wanted, too busy keeping score to walk in and take it. Paul names the actual disease centuries later, writing to people who kept slipping back into this exact posture with God: \"For ye have not received the spirit of bondage again to fear; but ye have received the Spirit of adoption, whereby we cry, Abba, Father.\" A spirit of bondage will serve God faithfully for decades and never once relax into being loved by Him. A spirit of adoption runs home filthy from a pigpen, or walks in off a hard day in the field — either way, it walks in.",
        "And don't miss the one move the father makes for both sons, because it's the real heartbeat of this whole parable: he goes out to both of them. \"While he was yet a great way off... he ran.\" \"He was angry, and would not go in: therefore came his father out, and intreated him.\" Same father, same love, two completely different postures, because lostness doesn't always look the same. One son needed to be run to. The other needed to be pleaded with. Heaven does not issue one generic rescue for every kind of distance — it has a Father who will sprint to meet you however far you wandered, and who will also walk out into your front-yard resentment and beg you, personally, to come enjoy what was already yours.",
        "So wherever this finds you — reeking of a far country you're ashamed to name, or standing rigid at the door of a house you've lived in your whole life without ever actually moving in — the invitation is the same, and it is still open. Drop the speech about becoming a hired servant; the robe is already out, the ring is already warming up, somebody is killing the calf as you read this sentence. Put down the ledger you've been keeping on everyone who got grace you think they didn't earn; you were never a servant here, you were a son the entire time, and all that He has is already yours. Stop rehearsing your unworthiness, and stop auditing everybody else's. Go in. The music is for you too. In Jesus' name, amen."
      ]
    },
    {
      slug: "go-and-do-thou-likewise",
      poster: "/assets/posters/study/go-and-do-thou-likewise.jpg",
      posterAlt: "Bible study poster: at dusk on the Jericho road, a Samaritan in a rust-colored robe kneels over a wounded traveler lying in the dust, pouring glowing oil and wine onto his wounds, his donkey waiting nearby and two small silhouettes of a priest and a Levite walking away into the distance under a deep violet-and-amber sunset sky. Go, and Do Thou Likewise, Luke 10:30-37.",
      title: "Go, and Do Thou Likewise",
      verses: [
        { ref: "Luke 10:30-37", text: "And Jesus answering said, A certain man went down from Jerusalem to Jericho, and fell among thieves, which stripped him of his raiment, and wounded him, and departed, leaving him half dead. And by chance there came down a certain priest that way: and when he saw him, he passed by on the other side. And likewise a Levite, when he was at the place, came and looked on him, and passed by on the other side. But a certain Samaritan, as he journeyed, came where he was: and when he saw him, he had compassion on him, And went to him, and bound up his wounds, pouring in oil and wine, and set him on his own beast, and brought him to an inn, and took care of him. And on the morrow when he departed, he took out two pence, and gave them to the host, and said unto him, Take care of him; and whatsoever thou spendest more, when I come again, I will repay thee. Which now of these three, thinkest thou, was neighbour unto him that fell among thieves? And he said, He that shewed mercy on him. Then said Jesus unto him, Go, and do thou likewise." },
        { ref: "Leviticus 19:18", text: "Thou shalt not avenge, nor bear any grudge against the children of thy people, but thou shalt love thy neighbour as thyself: I am the LORD." },
        { ref: "1 John 3:17-18", text: "But whoso hath this world's good, and seeth his brother have need, and shutteth up his bowels of compassion from him, how dwelleth the love of God in him? My little children, let us not love in word, neither in tongue; but in deed and in truth." }
      ],
      date: "November 21, 2026",
      excerpt: "A lawyer tried to shrink the word \"neighbour\" down to a size he could manage. Jesus answered with a beaten man on a dangerous road — and let an enemy be the hero.",
      body: [
        "Start with the question underneath the question, because the lawyer in this story was not actually confused. Luke tells you flat out why he opened his mouth — he wanted to \"tempt\" Jesus, and when that first exchange didn't work, he tried a second one \"willing to justify himself.\" He already knew the answer to eternal life; he recited it back to Jesus perfectly, word for word out of his own Bible: \"Thou shalt love the Lord thy God with all thy heart, and with all thy soul, and with all thy strength, and with all thy mind; and thy neighbour as thyself.\" Jesus even tells him, \"Thou hast answered right: this do, and thou shalt live.\" Case closed, you'd think. But a man who has already been told he's right will sometimes keep talking anyway, because what he actually wants isn't an answer — he wants an exit. So he asks the one question every one of us has asked in some version, usually right after we've been caught not loving somebody: \"And who is my neighbour?\" Translation: how small can I legally make this circle?",
        "Jesus does not hand him a definition. He hands him a dying man on the side of a road, because some questions only a story can actually answer. \"A certain man went down from Jerusalem to Jericho, and fell among thieves, which stripped him of his raiment, and wounded him, and departed, leaving him half dead.\" That road was no polite metaphor — it was a seventeen-mile drop through bare limestone and blind switchbacks, famous in that world for exactly this, robbers working it like a trade. Jesus's first listeners didn't hear \"once upon a time.\" They heard a headline. A man beaten, stripped, and left to die in the sun, breathing but not for much longer, on a road everybody in that crowd had either traveled or avoided for this exact reason.",
        "Here comes help. Twice. \"And by chance there came down a certain priest that way: and when he saw him, he passed by on the other side. And likewise a Levite, when he was at the place, came and looked on him, and passed by on the other side.\" Read that twice, because Luke wants you to feel the repetition land like a second gut-punch in the same spot as the first. Not one failure of mercy — two, back to back, and not from strangers to holiness but from its own staff. The priest ran the temple. The Levite assisted him in it. These were the two men in the entire story most professionally qualified to define mercy, and both of them looked at a dying man and did math instead — time, ceremonial defilement, the cost of being late, whatever the excuse was that morning — and the math came out in favor of the other side of the road. Funny how often religion can walk right past the exact person it was built to serve, as long as it's wearing the right robe while it does it.",
        "And then the twist nobody in that crowd wanted. \"But a certain Samaritan, as he journeyed, came where he was: and when he saw him, he had compassion on him.\" A Samaritan. To a first-century Jewish audience, that word didn't mean neighbor, it meant enemy — a people they wouldn't worship with, wouldn't eat with, wouldn't even walk through the same town as if they could help it. Jesus could have made the hero a layman, an off-duty soldier, anybody acceptable. He picked the one man in the parable this crowd had already written off as incapable of mercy, and made him the only one who had any. Let that sit on you for a second, because it still lands the same way today: the person you've decided is too far outside your theology, your politics, your respectable circle to teach you anything about God — that might be exactly who God is using to show you what you've been missing.",
        "Now watch what mercy actually costs when it stops being a feeling and starts being a verb, because this is the part we skip past to get to the moral. \"And went to him, and bound up his wounds, pouring in oil and wine, and set him on his own beast, and brought him to an inn, and took care of him. And on the morrow when he departed, he took out two pence, and gave them to the host, and said unto him, Take care of him; and whatsoever thou spendest more, when I come again, I will repay thee.\" Count what he spent: his oil, his wine, his own transportation — he put the dying man on the animal and walked — his time, his cash, and an open-ended promise to cover whatever the bill came to after he was long gone. He didn't glance, sigh, and keep moving with a prayer for the guy. He stopped, poured his own resources into a stranger's wound, and left a blank check behind him on a road where he himself was still the suspicious outsider. That's the whole difference between feeling sorry for somebody and actually being their neighbor.",
        "So Jesus flips the lawyer's question back at him, and the flip is the whole sermon. \"Which now of these three, thinkest thou, was neighbour unto him that fell among thieves?\" Notice what Jesus did there — the lawyer asked who qualifies as my neighbor, a noun, a category, a fence he could build and then stand safely inside of. Jesus answers with a verb. He never tells him who counts. He asks who acted like one. You cannot locate your neighbor by drawing the right boundary around your compassion; you can only become one by crossing a boundary with it. The lawyer wanted a smaller list of people he owed love to. Jesus handed him back a bigger definition of what love actually does.",
        "And none of this was new material, which is the part that should really humble you. Centuries before this road, before this priest, before this Samaritan, the law the lawyer had already memorized said it plainly: \"Thou shalt not avenge, nor bear any grudge against the children of thy people, but thou shalt love thy neighbour as thyself: I am the LORD.\" Jesus isn't introducing a doctrine that morning. He's holding up a mirror to a command this man had been reciting his whole life and never once applied to a bleeding stranger on a dangerous road. That's usually how conviction actually works on us too — not new information, just an old verse finally catching up to an old excuse.",
        "And in case anybody wants to keep this safely filed away as a nice story about a nice Samaritan, the apostle John comes along later and nails the application down in plain economic terms, no parable required: \"But whoso hath this world's good, and seeth his brother have need, and shutteth up his bowels of compassion from him, how dwelleth the love of God in him? My little children, let us not love in word, neither in tongue; but in deed and in truth.\" In word, neither in tongue. John is not impressed by your prayer for someone you watched suffer and did nothing about. He asks the Samaritan's question in letter form: you had the oil and the wine and the beast and the two pence — did you stop, or did you just feel bad while you kept walking?",
        "Here's my real question for you today, and I want you to actually name the road and the person, not just nod at the general principle: who have you already built a theological, cultural, or just plain convenient excuse to pass by on the other side of? Maybe it's a family member who embarrasses you. Maybe it's the coworker whose politics make your skin crawl. Maybe it's the stranger at the light with the sign, and you've got six good reasons memorized for why that one's not your problem. The priest and the Levite had good reasons too. Scripture didn't bother recording a single one of them, because on that road, reasons for not stopping don't make it into the Book of Life — only the stopping does.",
        "So here's how the story actually ends, and it's not a moral, it's a command: \"Go, and do thou likewise.\" Not go and feel something. Not go and agree in principle. Go — and do. Pour your own oil on somebody else's wound this week. Spend your own two pence on somebody who can't repay you and never will. Love in deed and in truth, not in word, neither in tongue, because the whole Book has already told you what you are when you don't — and it's not an unfortunate theological technicality, it's a mirror with your name already in it. Stop walking past the bleeding man looking for a cleaner definition of neighbor. Become one. In Jesus' name, amen."
      ]
    },
    {
      slug: "make-haste-and-come-down",
      poster: "/assets/posters/study/make-haste-and-come-down.jpg",
      posterAlt: "Bible study poster: a small silhouette of Zacchaeus sits among the sunlit green canopy of a sycamore tree while a white-robed figure of Jesus stands at its trunk below with one hand raised in a daytime call, a loose crowd of onlookers waiting at a distance and the rooftops of Jericho along the horizon under a hazy midday sun. Make Haste, and Come Down, Luke 19:1-10.",
      title: "Make Haste, and Come Down",
      verses: [
        { ref: "Luke 19:1-10", text: "And Jesus entered and passed through Jericho. And, behold, there was a man named Zacchaeus, which was the chief among the publicans, and he was rich. And he sought to see Jesus who he was; and could not for the press, because he was little of stature. And he ran before, and climbed up into a sycomore tree to see him: for he was to pass that way. And when Jesus came to the place, he looked up, and saw him, and said unto him, Zacchaeus, make haste, and come down; for to day I must abide at thy house. And he made haste, and came down, and received him joyfully. And when they saw it, they all murmured, saying, That he was gone to be guest with a man that is a sinner. And Zacchaeus stood, and said unto the Lord, Behold, Lord, the half of my goods I give to the poor; and if I have taken any thing from any man by false accusation, I restore him fourfold. And Jesus said unto him, This day is salvation come to this house, forsomuch as he also is the son of Abraham. For the Son of man is come to seek and to save that which was lost." },
        { ref: "Luke 15:1-7", text: "Then drew near unto him all the publicans and sinners for to hear him. And the Pharisees and scribes murmured, saying, This man receiveth sinners, and eateth with them. And he spake this parable unto them, saying, What man of you, having an hundred sheep, if he lose one of them, doth not leave the ninety and nine in the wilderness, and go after that which is lost, until he find it? And when he hath found it, he layeth it on his shoulders, rejoicing. And when he cometh home, he calleth together his friends and neighbours, saying unto them, Rejoice with me; for I have found my sheep which was lost. I say unto you, that likewise joy shall be in heaven over one sinner that repenteth, more than over ninety and nine just persons, which need no repentance." },
        { ref: "1 Timothy 1:15", text: "This is a faithful saying, and worthy of all acceptation, that Christ Jesus came into the world to save sinners; of whom I am chief." }
      ],
      date: "November 20, 2026",
      excerpt: "A rich, hated little man climbed a tree just to catch a glimpse of Jesus — and ended up getting called down by name, into dinner, into a story Jesus still tells about who He actually came for.",
      body: [
        "Start with the math nobody in Jericho wanted to do out loud, but everybody had already done in private: Zacchaeus was rich, and Zacchaeus was a thief, and most of the town considered those two facts to be the same fact stated twice. Luke doesn't bury the description — he puts it right up front, \"the chief among the publicans, and he was rich,\" which in first-century Jericho was not a compliment, it was an indictment with a job title attached. Tax collectors in that system got rich by overcharging their own countrymen, with Rome's muscle standing behind every collection. Zacchaeus hadn't just done that — he'd climbed to the top of doing it, chief among the publicans, meaning every other tax collector in the district answered to the one man in town everybody already despised the most. That's the résumé walking toward the crowd the day Jesus came through Jericho.",
        "And here's what that résumé bought him: nothing, when it actually mattered. \"He sought to see Jesus who he was; and could not for the press, because he was little of stature.\" Money had built Zacchaeus a house, a staff, probably a seat near the front of every other gathering in that city, because money generally does buy you a seat near the front. It could not buy him three extra inches, and it could not buy him a single friend in that crowd willing to let a man they despised squeeze in beside them for a better view. So the chief tax collector of Jericho, a man who could likely have bought most of that crowd outright, did the one thing his money and his title couldn't do for him: he ran — Luke actually bothers to tell us he ran, which from a dignified rich man in long robes was its own kind of scandal — and he climbed a sycamore tree like a boy half his age, just to see a Rabbi walk by. Here's my real question for you today: what's the one thing in your life right now that your money, your title, and your reputation absolutely cannot buy you access to — and are you still too dignified to run and climb for it?",
        "Jesus does not simply glance up and smile at the strange sight of a rich man in a tree. He stops, He looks up, and He says the one thing in this entire Gospel I think Zacchaeus never saw coming: his own name. \"Zacchaeus, make haste, and come down; for to day I must abide at thy house.\" Not \"you up there.\" Not \"sir.\" Zacchaeus — a name Jesus had never once used before that moment, in a town He was only passing through, called out loud enough for the whole murmuring crowd to hear it. And notice the verb isn't a suggestion — \"make haste.\" Jesus doesn't tell him to come down whenever it's convenient. Grace, when it finally finds you, is rarely leisurely about it. It doesn't knock politely and wait for a better hour. It calls your actual name in front of everybody who's already decided who you are, and it tells you to hurry.",
        "And the crowd does exactly what crowds in Luke's Gospel always do when grace reaches past their approval rating: they murmur. \"They all murmured, saying, That he was gone to be guest with a man that is a sinner.\" Catch how precise that complaint is — not \"a man who does sinful things,\" but \"a sinner,\" the label, the whole identity reduced to one category. This is nearly the same complaint, almost word for word, that opens a parable a few chapters earlier in the same Gospel: \"Then drew near unto him all the publicans and sinners for to hear him. And the Pharisees and scribes murmured, saying, This man receiveth sinners, and eateth with them.\" Same crowd, same murmur, same math — they can tally up exactly who Jesus should be eating with, and Zacchaeus's name was never going to make that list. So Jesus answers the murmur the same way both times: not with an argument, but with a story about what He actually went looking for.",
        "\"What man of you, having an hundred sheep, if he lose one of them, doth not leave the ninety and nine in the wilderness, and go after that which is lost, until he find it?\" That parable isn't background information sitting beside Zacchaeus's story — it's the operating manual for it. The shepherd doesn't send a memo to the lost sheep asking it to find its own way back to acceptable behavior and then rejoin the flock on its own merit. He goes after it, into whatever ditch or bramble or sycamore tree it climbed into, and when he finds it, Luke says he \"layeth it on his shoulders, rejoicing.\" Rejoicing — not relieved, not merely satisfied the math is fixed, rejoicing, the way heaven apparently feels every single time this exact scene repeats itself. Jesus walked into Jericho that day already carrying the shepherd's math in His chest: ninety-nine respectable people found is not better than one chief tax collector found. Both scenes end in a party nobody comfortable was invited to throw.",
        "Watch what repentance actually looks like once it shows up in Zacchaeus, because it is not a feeling, and it is not a speech about how sorry he is. \"Behold, Lord, the half of my goods I give to the poor; and if I have taken any thing from any man by false accusation, I restore him fourfold.\" Fourfold — the law only required him to repay what he'd stolen plus a fifth; Zacchaeus volunteers four times the amount, which tells you he wasn't negotiating a settlement, he was emptying a conscience. This is the test every quiet, private \"I've changed\" eventually needs to pass: does it ever reach your ledger? Zacchaeus didn't just feel differently about Jesus by the time he climbed down from that tree — he reached for his own account books before Jesus even asked him to. That's not works-righteousness buying its way into favor; that's what grace looks like the moment it actually lands on a man who was genuinely found.",
        "And Jesus's verdict over him is the whole sermon in one sentence: \"This day is salvation come to this house, forsomuch as he also is the son of Abraham. For the Son of man is come to seek and to save that which was lost.\" Not \"reward that which reformed itself first.\" Seek and save that which was lost — the same shepherd, the same hunt, the same rejoicing shoulders, now landing on one specific little rich man who thought a sycamore tree would be as close as he'd ever get. And if you want to know how far this reaches past Jericho, listen to a man named Saul of Tarsus, decades later, no longer persecuting churches but planting them, writing to a young pastor named Timothy about his own math: \"This is a faithful saying, and worthy of all acceptation, that Christ Jesus came into the world to save sinners; of whom I am chief.\" Chief. The exact word Luke used for Zacchaeus — chief among the publicans — Paul uses on himself: chief of sinners. Two men, two entirely different résumés of guilt, the same title, the same Shepherd, the same ending.",
        "So here's my real question for you today, and I need you to actually sit in it instead of skating past it to the next paragraph: what tree are you still up in, hoping for a glimpse of something you've convinced yourself you're too disqualified to actually meet? Maybe it's not a literal tree. Maybe it's a title you've built that everyone secretly resents you for. Maybe it's a reputation so thoroughly ruined in your own town that you genuinely believe the best you can hope for is to watch from a distance and go home unseen. Zacchaeus climbed that tree expecting a glimpse. He was planning to look at Jesus's back as He walked on, the way every other rich sinner in that crowd got to do, undisturbed, anonymous, safe. He was not expecting to be called by name in front of the exact people most delighted to watch him lose everything.",
        "But that's the whole scandal of this Gospel, repeated so many times you should stop being surprised by it: Jesus does not wait for you to climb down on your own schedule, clean yourself up, and walk over respectably. He stops mid-stride under your tree, says your actual name, and tells you to hurry up and come down, because today — not eventually, today — He's coming to your house. The ninety-nine in the wilderness can wait. The crowd can murmur all it wants. Heaven has already decided that one found sinner is worth throwing a party over, and it has never once asked your hometown's permission first. Come down off whatever you're hiding behind. He already called your name. Make haste — He is not planning on waiting at the bottom of that tree all day. In Jesus' name, amen."
      ]
    },
    {
      slug: "too-loud-to-be-ignored",
      poster: "/assets/posters/study/too-loud-to-be-ignored.jpg",
      posterAlt: "Bible study poster: a lone blind beggar kneels at the dusty gate of Jericho with his cast-off cloak crumpled beside him, one arm lifted toward a robed, hand-raised silhouette of Jesus who has stopped mid-stride while a loose crowd keeps walking on into a blazing gold haze, dusty rose and amber light pouring over the city walls and palm trees behind them. Too Loud to Be Ignored, Mark 10:46-52.",
      title: "Too Loud to Be Ignored",
      verses: [
        { ref: "Mark 10:46-52", text: "And they came to Jericho: and as he went out of Jericho with his disciples and a great number of people, blind Bartimaeus, the son of Timaeus, sat by the highway side begging. And when he heard that it was Jesus of Nazareth, he began to cry out, and say, Jesus, thou Son of David, have mercy on me. And many charged him that he should hold his peace: but he cried the more a great deal, Thou Son of David, have mercy on me. And Jesus stood still, and commanded him to be called. And they call the blind man, saying unto him, Be of good comfort, rise; he calleth thee. And he, casting away his garment, rose, and came to Jesus. And Jesus answered and said unto him, What wilt thou that I should do unto thee? The blind man said unto him, Lord, that I might receive my sight. And Jesus said unto him, Go thy way; thy faith hath made thee whole. And immediately he received his sight, and followed Jesus in the way." },
        { ref: "John 9:1-7", text: "And as Jesus passed by, he saw a man which was blind from his birth. And his disciples asked him, saying, Master, who did sin, this man, or his parents, that he was born blind? Jesus answered, Neither hath this man sinned, nor his parents: but that the works of God should be made manifest in him. I must work the works of him that sent me, while it is day: the night cometh, when no man can work. As long as I am in the world, I am the light of the world. When he had thus spoken, he spat on the ground, and made clay of the spittle, and he anointed the eyes of the blind man with the clay, And said unto him, Go, wash in the pool of Siloam, (which is by interpretation, Sent.) He went his way therefore, and washed, and came seeing." },
        { ref: "Hebrews 12:1-2", text: "Wherefore seeing we also are compassed about with so great a cloud of witnesses, let us lay aside every weight, and the sin which doth so easily beset us, and let us run with patience the race that is set before us, Looking unto Jesus the author and finisher of our faith; who for the joy that was set before him endured the cross, despising the shame, and is set down at the right hand of the throne of God." }
      ],
      date: "November 19, 2026",
      excerpt: "A whole crowd told a blind beggar to hush — and the only thing that finally stopped Jesus in His tracks was a man who got louder instead of quieter.",
      body: [
        "Start at the edge of Jericho, because the edge is where this whole story almost doesn't happen. Jesus is not walking into the city — He is walking out of it, with His disciples and, Mark tells us, \"a great number of people,\" the kind of procession that has its own momentum, its own schedule, its own exits already mapped. Sitting by that road, exactly where a crowd leaving a city would have to pass him, is a blind man named Bartimaeus, a beggar, which in that economy meant a man with no trade, no standing, and no vote in whether the Teacher of Nazareth stopped for anyone. He has one asset in this story: a working set of ears. And the moment he hears that the noise moving past him is Jesus of Nazareth, he does the only thing available to a man who can't walk toward anything — he opens his mouth.",
        "What comes out of that mouth is better theology than half the people with working eyes in that crowd had managed all week: \"Jesus, thou Son of David, have mercy on me.\" Son of David — a messianic title, a throne claim, the exact confession the religious leaders in Jerusalem were about to crucify a man for making. A blind beggar on the side of a dusty road out-diagnosed the seminary. He never saw a miracle. He never watched a sermon. He heard a name and recognized a King. Here's my real question for you today: how much of your spiritual sight is actually eyesight dressed up as discernment, and how much of it would survive if you went blind tomorrow and had nothing left but what you'd actually believed?",
        "Now watch what the crowd does, because this is the part we skip past too fast: \"many charged him that he should hold his peace.\" Not demons. Not Pharisees. Just people — ordinary people walking with Jesus, embarrassed by a loud beggar making a scene on their nice procession. They are not trying to keep Bartimaeus from Jesus on purpose. They're just managing the optics, and managing the optics is costing a blind man his miracle in real time. The crowd between you and your healing is rarely the enemy's crowd. It's usually a room full of people who love decorum more than they love your deliverance, and they will shush you in the name of good manners every single time, if you let them.",
        "And Bartimaeus does the one thing that actually works against a crowd like that: he refuses to lower the volume. \"He cried the more a great deal.\" Not a little more — a great deal more. Every voice telling him to be quiet became fuel for a louder cry, and that is the difference between a man who wanted a miracle and a man who merely wanted to be left alone. Most of us test the crowd's patience for about one rebuke and then apologize for the inconvenience of our own need. Bartimaeus heard \"shut up\" and translated it as \"you're getting closer.\" Somebody needs to hear that today: the opposition to your prayer is not proof you're praying wrong. Sometimes it's proof you're finally praying loud enough to be worth stopping for.",
        "And Jesus stops. Not for the disciplined. Not for the quiet, dignified believer walking three rows back with perfect theology and zero volume. \"Jesus stood still.\" For one loud, socially inconvenient man the crowd had already voted to ignore. Heaven has a strange habit of interrupting the whole procession for the person everyone else wanted to keep moving past. And when Jesus asks him the question — \"What wilt thou that I should do unto thee?\" — notice He does not assume the request. He makes Bartimaeus say it out loud, specifically, with his own mouth: \"Lord, that I might receive my sight.\" Not \"help me.\" Not \"bless me.\" Sight. Named. Precise. Faith that gets specific gets answered specifically — vague prayers tend to get vague miracles, if they get any at all.",
        "Now walk a few chapters back in the same Gospel tradition, to a man in John 9 who never cried out anything, because he didn't even know Jesus was walking by. The disciples find him first, and instead of helping him, they debate him — right over his head, as if he's a case study and not a person: \"Master, who did sin, this man, or his parents, that he was born blind?\" This man asked for nothing. He wasn't shouting a confession, he wasn't naming a title, he was just sitting there being theorized about by men with better eyesight and worse manners than Bartimaeus's crowd. And Jesus overrules the whole debate in one sentence: \"Neither hath this man sinned, nor his parents: but that the works of God should be made manifest in him.\" Then He spits in the dirt, makes mud, and puts it on a stranger's eyes who never asked Him to.",
        "Sit with how undignified that is for a second, because the Gospel writers clearly aren't embarrassed by it and neither should you be. One blind man got his sight because he screamed for it over an entire disapproving crowd. The other got his sight because Jesus, unprompted, unasked, decided a silent man sitting in the dust was going to be the proof of something that day, and used spit and mud to do it. Two totally different doors into the exact same miracle. If you've been waiting for your Bartimaeus moment — the loud breakthrough you fought the crowd for — and what you got instead was quiet, undramatic, almost embarrassing in how ordinary it looked, don't downgrade it. Mud on your face is still sight by sundown.",
        "Here's my real question for you today, and I want you to actually answer it instead of nodding at it: which door is God working through in your life right now — the Bartimaeus door, where you have to get louder than the voices telling you to hush, or the John 9 door, where the miracle shows up while you're still sitting in the dust, not even consulted, with something uncomfortable smeared on you before you understand why? Both men ended up in the same place. Bartimaeus \"followed Jesus in the way.\" The man born blind, after the Pharisees threw him out of the synagogue for telling the truth, found Jesus again and worshipped him. Different roads, same destination. Stop arguing with God about which door He's using on you and start walking through the one you're actually standing in.",
        "And whichever door got you there, Hebrews tells you what to do with the sight once you have it: \"seeing we also are compassed about with so great a cloud of witnesses, let us lay aside every weight, and the sin which doth so easily beset us, and let us run with patience the race that is set before us, looking unto Jesus the author and finisher of our faith.\" Bartimaeus got his eyes back and immediately used them to look at one thing — the One who healed him — and follow Him down the same dusty road he used to beg beside. That's the whole aim of regained sight: not better vision of your circumstances, but a fixed, unblinking look at Jesus, while every weight that doesn't belong in a race gets laid down at the starting line.",
        "So however your sight comes — screamed for over a crowd that wanted you quiet, or handed to you in the dirt while you were still being talked about instead of talked to — take it and do what both men did with it: follow Him, worship Him, and keep your eyes fixed on Him for the rest of the race. The crowd that told you to hold your peace does not get the final word over your miracle. Jesus stood still for one loud man on the side of the road, and He is standing still right now for you. Open your mouth. Name what you need. He already asked the question. In Jesus' name, amen."
      ]
    },
    {
      slug: "make-me-a-cake-first",
      poster: "/assets/posters/study/make-me-a-cake-first.jpg",
      posterAlt: "Bible study poster: a widow kneels at a small clay hearth in a drought-cracked Zarephath courtyard, feeding her last handful of flour into a glowing cake over the coals as a prophet's mantled silhouette watches beside a weathered stone barrel and an oil cruse rimmed in warm amber light, parched brown hills fading into a dusky copper sky behind them. Make Me a Cake First, 1 Kings 17.",
      title: "Make Me a Cake First",
      verses: [
        { ref: "1 Kings 17:8-16", text: "And the word of the LORD came unto him, saying, Arise, get thee to Zarephath, which belongeth to Zidon, and dwell there: behold, I have commanded a widow woman there to sustain thee. So he arose and went to Zarephath. And when he came to the gate of the city, behold, the widow woman was there gathering of sticks: and he called to her, and said, Fetch me, I pray thee, a little water in a vessel, that I may drink. And as she was going to fetch it, he called to her, and said, Bring me, I pray thee, a morsel of bread in thine hand. And she said, As the LORD thy God liveth, I have not a cake, but an handful of meal in a barrel, and a little oil in a cruse: and, behold, I am gathering a few sticks, that I may go in and dress it for me and my son, that we may eat it, and die. And Elijah said unto her, Fear not; go and do as thou hast said: but make me thereof a little cake first, and bring it unto me, and after make for thee and for thy son. For thus saith the LORD God of Israel, The barrel of meal shall not waste, neither shall the cruse of oil fail, until the day that the LORD sendeth rain upon the earth. And she went and did according to the saying of Elijah: and she, and he, and her house, did eat many days. And the barrel of meal wasted not, neither did the cruse of oil fail, according to the word of the LORD, which he spake by Elijah." },
        { ref: "1 Kings 17:17-24", text: "And it came to pass after these things, that the son of the woman, the mistress of the house, fell sick; and his sickness was so sore, that there was no breath left in him. And she said unto Elijah, What have I to do with thee, O thou man of God? art thou come unto me to call my sin to remembrance, and to slay my son? And he said unto her, Give me thy son. And he took him out of her bosom, and carried him up into a loft, where he abode, and laid him upon his own bed. And he cried unto the LORD, and said, O LORD my God, hast thou also brought evil upon the widow with whom I sojourn, by slaying her son? And he stretched himself upon the child three times, and cried unto the LORD, and said, O LORD my God, I pray thee, let this child's soul come into him again. And the LORD heard the voice of Elijah; and the soul of the child came into him again, and he revived. And Elijah took the child, and brought him down out of the chamber into the house, and delivered him unto his mother: and Elijah said, See, thy son liveth. And the woman said to Elijah, Now by this I know that thou art a man of God, and that the word of the LORD in thy mouth is truth." },
        { ref: "Luke 4:25-26", text: "But I tell you of a truth, many widows were in Israel in the days of Elias, when the heaven was shut up three years and six months, when great famine was throughout all the land; But unto none of them was Elias sent, save unto Sarepta, a city of Sidon, unto a woman that was a widow." }
      ],
      date: "November 18, 2026",
      excerpt: "Elijah showed up in a famine and asked a widow down to her last handful of flour to feed him first — and the miracle that finally convinced her wasn't the flour staying full, it was her son coming back from the dead.",
      body: [
        "Start in a famine, because that is where every detail here gets its weight. Elijah has just spent months by a brook called Cherith, fed by ravens on a schedule nobody could draw up a budget for, and now the brook has done what brooks do in a drought: it has dried up completely. So the word of the Lord sends him somewhere no sane strategist would choose — not deeper into Israel where the covenant people live, but out past the border to Zarephath, a town that belongs to Zidon, pagan territory, and tells him God has \"commanded a widow woman there to sustain thee.\" She has not been told. Nobody has handed her a memo. When Elijah finds her at the city gate she is doing the smallest, saddest chore in the Bible — gathering two sticks — to cook the last meal she and her son will ever eat before they starve. That is the entire resume of the woman God is about to use to keep His prophet alive.",
        "Watch the order of Elijah's request, because the order is the whole sermon. He asks for water first — fine, reasonable, any traveler would ask that. Then he asks for bread, and when she tells him the truth about her pantry, he does not back off. He doubles down: \"Fear not; go and do as thou hast said: but make me thereof a little cake first, and bring it unto me, and after make for thee and for thy son.\" First. Not after you've fed your boy. Not after you've secured your own house. First, to a stranger, out of the last handful of flour you own. Here's my real question for you today: when the barrel is almost empty, who gets fed first in your house — you, or the word God just put in front of you? Elijah isn't testing her generosity for sport. He's showing her, before she can see it any other way, that obedience is the only door this miracle has.",
        "Notice she doesn't lie to make herself sound more faithful, and she doesn't exaggerate to make herself sound more desperate either. She just tells the prophet exactly what she has: \"I have not a cake, but an handful of meal in a barrel, and a little oil in a cruse.\" That's it. That's the whole inventory. She names the math of her own funeral out loud — gathering sticks \"that we may eat it, and die\" — and then, in the very next verse, with that math still true, she goes and does it anyway. \"And she went and did according to the saying of Elijah.\" The miracle had not happened yet when she obeyed. The flour had not multiplied yet when she baked. Faith, in this story, is not a feeling that shows up after the evidence arrives. Faith is lighting the fire under an empty-looking pot because a man of God told you to, before you've seen a single extra spoonful.",
        "And then heaven starts paying out exactly the way it said it would — not in a lump sum, but on a schedule. \"The barrel of meal wasted not, neither did the cruse of oil fail, according to the word of the LORD.\" Read the tense carefully: this isn't one dramatic refill. It's \"she, and he, and her house, did eat many days\" — morning after morning, the same jar, somehow never quite empty. God did not drop a warehouse of grain on her doorstep and let her manage the surplus. He kept doing the miracle daily, which, if you think about it, requires more of Him than one big check would have, and more trust from her than one windfall ever could. Most of us pray for the windfall. God, more often, is in the business of the barrel that just never quite runs out — a much better test of whether you actually believe Him, because you have to come back to that jar hungry every single day.",
        "Just when the story looks finished, it turns, and it turns hard. The boy she just watched God keep alive through a famine gets sick and dies in her arms — \"his sickness was so sore, that there was no breath left in him.\" And this woman who obeyed instantly with her last handful of flour does not respond to this with calm, composed faith. She turns on the prophet: \"What have I to do with thee, O thou man of God? art thou come unto me to call my sin to remembrance, and to slay my son?\" That is grief talking, not doctrine, and I love her for it. Scripture doesn't sand down her honesty to make her a better poster for faith — it lets her accuse the very man whose instructions kept her fed. You can obey God with your last handful of flour and still, months later, be furious at Him with your whole chest. Both of those are true of the same woman in the same chapter.",
        "Elijah doesn't argue with her grief and doesn't rebuke it. He just takes the boy. He carries him up to the loft, lays him on his own bed, and does something that should slow you down: he cries out to the Lord, then stretches himself over the child's body — not once, but three times — and asks God for one specific thing: \"let this child's soul come into him again.\" Three times he presses his own body over a dead child's body, like a man physically refusing to let go until heaven answers. And \"the LORD heard the voice of Elijah; and the soul of the child came into him again, and he revived.\" This is the same prophet who, one chapter earlier, kept a jar of flour going for weeks. Apparently sustaining a widow's pantry and raising her son from the dead both came out of the same obedience — he just didn't know in advance which miracle a given day would require of him.",
        "Here is the sentence that tells you which miracle actually converted her: not the flour — the resurrection. \"And the woman said to Elijah, Now by this I know that thou art a man of God, and that the word of the LORD in thy mouth is truth.\" Now. After weeks of a barrel that never ran dry, she still needed this. I don't think that's a knock on her — I think it's just how we're built. A sustaining miracle, the kind that quietly keeps your lights on and your fridge stocked, gets filed under relief, maybe gratitude, rarely revelation. It takes a resurrection-grade miracle — the thing that was supposed to be permanent getting reversed — before most of us say out loud, now I know. If God has been keeping your barrel full for months and you still haven't said it, don't feel behind. The bigger miracle you're waiting to say it over might already be on its way up the stairs.",
        "Now step into a synagogue in Nazareth, thirty-some generations later, and watch Jesus hand His own hometown a sentence they did not come to hear. He reminds them whose daughter this story really belongs to: \"many widows were in Israel in the days of Elias, when the heaven was shut up three years and six months, when great famine was throughout all the land; but unto none of them was Elias sent, save unto Sarepta, a city of Sidon, unto a woman that was a widow.\" Sit in that for a second. There were other widows. In Israel. In the covenant. In the very same famine. Hungry the same way, entitled by birth the same way — and Elijah was sent to exactly none of them, only to the one woman outside the fence who baked the cake first. Jesus's hometown liked Him fine until that sentence. By the end of the chapter they are trying to throw Him off a cliff. Nothing enrages a comfortable room faster than finding out the miracle was never about proximity.",
        "So here's my real question for you today, the one this whole chapter is actually asking: are you one of the many widows sitting inside Israel, close to the covenant, close to the prophet, close to everything you think should qualify you — and still waiting? Or are you willing to be the one outside the fence who gets the cake made first, the flour that never runs out, and eventually the dead raised, simply because you obeyed a hard word before you saw a single reason to? God was never rationing His miracles by your zip code, your church attendance, or how long you've been sitting in the building. He was watching for who would bake the cake first. Take your handful of meal, your little oil, your situation that looks good for one last meal and nothing more, and do exactly what the word says before you do anything else with it. Your barrel is not too empty for Him. It was never about how much you had. It was always about whether you would go and do according to the saying, in Jesus' name, amen."
      ]
    },
    {
      slug: "they-thought-she-was-drunk",
      poster: "/assets/posters/study/they-thought-she-was-drunk.jpg",
      posterAlt: "Bible study poster: a lone woman kneels in silent prayer at a torch-lit stone doorpost of the tabernacle at Shiloh in the dusk, her lips parted with no sound, while an old priest's silhouette watches from a seat nearby, warm terracotta and rose-gold light spilling from the sanctuary doorway behind her. They Thought She Was Drunk, 1 Samuel 1.",
      title: "They Thought She Was Drunk",
      verses: [
        { ref: "1 Samuel 1:9-18", text: "So Hannah rose up after they had eaten in Shiloh, and after they had drunk. Now Eli the priest sat upon a seat by a post of the temple of the LORD. And she was in bitterness of soul, and prayed unto the LORD, and wept sore. And she vowed a vow, and said, O LORD of hosts, if thou wilt indeed look on the affliction of thine handmaid, and remember me, and not forget thine handmaid, but wilt give unto thine handmaid a man child, then I will give him unto the LORD all the days of his life, and no razor shall come upon his head. And it came to pass, as she continued praying before the LORD, that Eli marked her mouth. Now Hannah, she spake in her heart; only her lips moved, but her voice was not heard: therefore Eli thought she had been drunken. And Eli said unto her, How long wilt thou be drunken? put away thy wine from thee. And Hannah answered and said, No, my lord, I am a woman of a sorrowful spirit: I have drunk neither wine nor strong drink, but have poured out my soul before the LORD. Count not thine handmaid for a daughter of Belial: for out of the abundance of my complaint and grief have I spoken hitherto. Then Eli answered and said, Go in peace: and the God of Israel grant thee thy petition that thou hast asked of him. And she said, Let thine handmaid find grace in thy sight. So the woman went her way, and did eat, and her countenance was no more sad." },
        { ref: "1 Samuel 2:1-2", text: "And Hannah prayed, and said, My heart rejoiceth in the LORD, mine horn is exalted in the LORD: my mouth is enlarged over mine enemies; because I rejoice in thy salvation. There is none holy as the LORD: for there is none beside thee: neither is there any rock like our God." },
        { ref: "Acts 2:13-15", text: "Others mocking said, These men are full of new wine. But Peter, standing up with the eleven, lifted up his voice, and said unto them, Ye men of Judaea, and all ye that dwell at Jerusalem, be this known unto you, and hearken to my words: For these are not drunken, as ye suppose, seeing it is but the third hour of the day." }
      ],
      date: "November 17, 2026",
      excerpt: "Eli took one look at a woman pouring out her soul in silence and diagnosed her as drunk — the same mistake a Jerusalem crowd would make a thousand years later, watching men talk to God like He was actually listening.",
      body: [
        "Start at the table, not at the altar, because the table is where the wound actually gets reopened every single year. Hannah is married to a man who loves her — the text never once suggests otherwise — but he has a second wife named Peninnah who has children and Hannah does not, and Peninnah makes sure Hannah never forgets it, especially on feast days, especially at Shiloh, especially when everyone else's children are running around the tabernacle courtyard. So this particular year, after supper, Hannah does something she apparently hasn't done in quite this way before: she gets up while the family is still eating, walks to the tabernacle, and prays — not politely, not quietly composed, but \"in bitterness of soul,\" weeping, making a vow. Eli the priest is sitting by the doorpost, the same seat he's probably sat in for decades, and he watches a grown woman come undone in front of the sanctuary of the living God. His conclusion, remarkably, is not \"this woman is in pain.\" His conclusion is \"this woman is drunk.\"",
        "Look at what actually produced that diagnosis, because it isn't malice, it's just bad data: \"Hannah, she spake in her heart; only her lips moved, but her voice was not heard.\" No words came out. Just moving lips and a silence everyone could see but nobody could hear. That is prayer with every ornament stripped off — no eloquence, no King James cadence, not even an audible sentence, just a woman's whole case laid before God with nothing left to perform it with. Here's my real question for you today: when was the last time you prayed that honestly — so reduced, so wordless, so entirely between you and God — that a bystander would have had no category for what they were watching? Most of us pray loud enough to be understood by the room. Hannah prayed quiet enough that the room completely misread her.",
        "Eli says it to her face: \"How long wilt thou be drunken? put away thy wine from thee.\" A priest, trained his whole career to recognize the presence of God in that building, looks at the realest thing happening in it all week and calls it public drunkenness. I want you to notice Hannah's comeback, because it's a masterclass in how to answer somebody who has completely misjudged you: she doesn't get defensive, she doesn't storm out, she doesn't even argue theology. She just tells him the truth, plainly: \"No, my lord, I am a woman of a sorrowful spirit: I have drunk neither wine nor strong drink, but have poured out my soul before the LORD.\" One sentence. No wine, no strong drink — only grief, poured out where grief belongs. You don't have to win every misreading with an argument. Sometimes you just tell the truth once, calmly, and let it stand.",
        "Eli recovers fast and does the one thing he actually has the authority to do: he blesses her. \"Go in peace: and the God of Israel grant thee thy petition that thou hast asked of him.\" And here's the detail that should stop you cold if you've ever waited on an answer that hadn't arrived yet: \"the woman went her way, and did eat, and her countenance was no more sad.\" Read that again. No baby yet. No test result, no visible change, nothing anyone else in that tabernacle courtyard could point to. Her face changed before her circumstances did. That is not denial — that is what it actually looks like when a prayer lands in heaven before it shows up on earth. Faith doesn't wait for the evidence to smile first.",
        "Fast-forward past the birth, past the weaning, past the morning Hannah hands her toddler to the very priest who once accused her of drunkenness and tells him the boy belongs to the house of the Lord now — and listen to what comes out of the same mouth that once made no sound at all: \"My heart rejoiceth in the LORD, mine horn is exalted in the LORD: my mouth is enlarged over mine enemies; because I rejoice in thy salvation. There is none holy as the LORD.\" Mine mouth is enlarged. The lips that moved without a sound are now producing a song so theologically loaded that a teenage girl named Mary would reach for its structure a thousand years later to write her own. Same woman. Same mouth. Completely different volume — because the thing that kept the sound trapped inside her had finally been answered.",
        "Now jump thirty-some generations forward to an upper room in Jerusalem, where a very different kind of noise is happening. A hundred and twenty believers, freshly filled with the Holy Ghost, are speaking in tongues they never learned, loud enough and strange enough that a crowd gathers outside wondering what on earth — or in heaven — is going on. And a watching world, faced with people genuinely overtaken by the presence of God, reaches for the exact same diagnosis Eli reached for a thousand years earlier: \"Others mocking said, These men are full of new wine.\" Sit with the comedy of that for a second, because it's almost too neat to be an accident. Eli misread quiet prayer as drunkenness. Jerusalem misread loud praise as drunkenness. Same wrong verdict, opposite volume — which tells you the real problem was never the decibel level. The real problem is a watching world with no category left for people who are actually, uncut, in contact with God.",
        "Peter's answer is Hannah's answer grown all the way up. He doesn't get embarrassed, he doesn't tone it down to make the crowd comfortable, and he doesn't skip the obvious joke sitting right there in the text: \"these are not drunken, as ye suppose, seeing it is but the third hour of the day.\" Nine in the morning. Nobody — not even the most dedicated Jerusalem partygoer — is drunk by nine in the morning. Peter names the absurdity of the accusation and then does what Hannah didn't yet have the Scriptures to do: he opens the book and shows them this is Joel's prophecy landing exactly on schedule. Hannah answered with one true sentence about her own grief. Peter answers with one true sentence about his own joy, backed by the whole counsel of God. Same move. Bigger library.",
        "Put the two scenes side by side and you've got a doctrine, not just a coincidence: real, unfiltered contact with God — whether it comes out as Hannah's silent travail or as a hundred and twenty people speaking in tongues at nine in the morning — will always look a little bit insane to a room that has never personally pressed its own anguish or its own joy all the way up to heaven. That's not a flaw in your prayer life. That's some of the oldest evidence there is that something actually happened. Nobody ever accused a comfortable, well-performed, three-minute prayer of being drunkenness. They only reach for that word when the thing in front of them is too real to file anywhere else.",
        "So here's my real question for you today, and I want an honest answer, not a church answer: which one do you actually need right now — the courage to pray as honestly as Hannah did, even knowing the nearest Eli in your life might completely misread it, or the boldness to praise as loudly as that upper room did, even knowing somebody nearby is going to reach for \"new wine\" instead of new wine from heaven? Don't let either verdict talk you out of your own encounter. Hannah didn't argue Eli out of his opinion — she just kept pouring out her soul, and let heaven settle the matter later. Let it settle yours too.",
        "God was never confused, not for one second, by either woman's volume, or by that whole room full of men speaking in tongues. He heard Hannah's unheard prayer as clearly as He heard Peter's sermon at the top of his voice, and He answered both the same way — with something the watching world couldn't have predicted and couldn't take credit for: a son named Samuel, which means \"asked of God,\" and a church born in a single afternoon that has not stopped growing since. So pray how you need to pray today, even if it comes out as silence with moving lips. Praise how you need to praise today, even if somebody nearby thinks you've had too much. Heaven has never once mistaken either one for drunkenness. In Jesus' name, amen."
      ]
    },
    {
      slug: "the-woman-who-left-her-waterpot",
      poster: "/assets/posters/study/the-woman-who-left-her-waterpot.jpg",
      posterAlt: "Bible study poster: a lone stone well glows amber under a blazing noon sun, a Samaritan woman's silhouette walking away toward a distant city with one arm raised, a water jar left tipped over in the dust beside a seated, weary traveler, cool blue-white shafts of living water rising out of the well's mouth into the heat. The Woman Who Left Her Water Pot, John 4.",
      title: "The Woman Who Left Her Water Pot",
      verses: [
        { ref: "John 4:7-18", text: "There cometh a woman of Samaria to draw water: Jesus saith unto her, Give me to drink. (For his disciples were gone away unto the city to buy meat.) Then saith the woman of Samaria unto him, How is it that thou, being a Jew, askest drink of me, which am a woman of Samaria? for the Jews have no dealings with the Samaritans. Jesus answered and said unto her, If thou knewest the gift of God, and who it is that saith to thee, Give me to drink; thou wouldest have asked of him, and he would have given thee living water. The woman saith unto him, Sir, thou hast nothing to draw with, and the well is deep: from whence then hast thou that living water? Art thou greater than our father Jacob, which gave us the well, and drank thereof himself, and his children, and his cattle? Jesus answered and said unto her, Whosoever drinketh of this water shall thirst again: But whosoever drinketh of the water that I shall give him shall never thirst; but the water that I shall give him shall be in him a well of water springing up into everlasting life. The woman saith unto him, Sir, give me this water, that I thirst not, neither come hither to draw. Jesus saith unto her, Go, call thy husband, and come hither. The woman answered and said, I have no husband. Jesus said unto her, Thou hast well said, I have no husband: For thou hast had five husbands; and he whom thou now hast is not thy husband: in that saidst thou truly." },
        { ref: "John 4:25-30", text: "The woman saith unto him, I know that Messias cometh, which is called Christ: when he is come, he will tell us all things. Jesus saith unto her, I that speak unto thee am he. And upon this came his disciples, and marvelled that he talked with the woman: yet no man said, What seekest thou? or, Why talkest thou with her? The woman then left her waterpot, and went her way into the city, and saith to the men, Come, see a man, which told me all things that ever I did: is not this the Christ? Then they went out of the city, and came unto him." },
        { ref: "John 7:37-38", text: "In the last day, that great day of the feast, Jesus stood and cried, saying, If any man thirst, let him come unto me, and drink. He that believeth on me, as the scripture hath said, out of his belly shall flow rivers of living water." }
      ],
      date: "November 16, 2026",
      excerpt: "She came to Jacob's well at noon to avoid every eye in Samaria — and left without the one thing she came for, because she'd just found the one thing she actually needed.",
      body: [
        "Start with the clock, because the clock is the whole sermon before anybody says a word. John tells you it was \"about the sixth hour\" — noon, the hottest stretch of a Judean day, the hour nobody with a choice in the matter went anywhere near a well. Women drew water in the cool of the morning or the cool of the evening, in groups, the way an errand doubles as community when you've got nothing to hide. This woman comes alone, at noon, under a sun nobody sane walks into voluntarily. That is not a scheduling detail. That is a woman who has done the math on which hour has the fewest witnesses and built her whole routine around avoiding people. Here's my real question for you today: what hour have you rearranged your life around, just so fewer people would see you?",
        "Into that carefully engineered solitude walks the one person she did not plan for. \"There cometh a woman of Samaria to draw water: Jesus saith unto her, Give me to drink.\" Four words, and He has already broken two laws nobody wrote down but everybody kept: a Jewish rabbi does not speak to a Samaritan — \"the Jews have no dealings with the Samaritans,\" the text says flatly, like a jurisdiction notice — and a man does not open a conversation alone with a woman he's never met at a well, of all places, the oldest meet-cute location in the whole Old Testament. Jesus ignores both fences in a single sentence. He doesn't ask her theology first. He doesn't ask about the five marriages first. He asks for water, which means He opens the relationship not by handing her a verdict, but by putting Himself in the position of a man who needs something from her. Grace, as a rule, does not lead with your file. It leads with a request you can actually say yes to.",
        "She answers on the only level she has access to — logistics. \"Thou hast nothing to draw with, and the well is deep: from whence then hast thou that living water?\" Fair question, asked by a woman standing at a well her ancestor Jacob dug, pointing out the obvious bucket problem to a stranger with no rope. Jesus doesn't correct her math. He redirects her thirst. \"Whosoever drinketh of this water shall thirst again: but whosoever drinketh of the water that I shall give him shall never thirst; but the water that I shall give him shall be in him a well of water springing up into everlasting life.\" Sit with the diagnosis buried in that sentence: she is not actually thirsty for water. Nobody risks the noon sun and the whole town's opinion over water — there were other wells, closer ones, with better hours. She's thirsty for something water has never once fixed, and she keeps showing up at the same well expecting a different result, which is either the definition of insanity or the definition of most of our Tuesdays.",
        "Then comes the sentence that turns a theology lecture into a confrontation: \"Go, call thy husband, and come hither.\" Notice the order. He doesn't open with this. He builds trust, offers a gift, lets her ask the questions, and only then — once she's leaning in, not backing away — does He put His finger on the exact spot. \"I have no husband,\" she says, which is technically true and functionally a dodge, the kind of sentence that's accurate enough to survive a polygraph and dishonest enough to end a conversation. Jesus doesn't let it end the conversation. \"Thou hast well said, I have no husband: for thou hast had five husbands; and he whom thou now hast is not thy husband: in that saidst thou truly.\" Five marriages, and a sixth man she hasn't bothered marrying — in a culture where a woman didn't usually get to initiate that many divorces, which means some of those five almost certainly initiated against her. This is not a résumé of promiscuity. This is a résumé of abandonment, repeated until she stopped expecting anything to stay. And Jesus names every line of it without once raising His voice or losing her in the room. That's a skill most of us who call ourselves prophetic still haven't learned — how to tell somebody the truth about themselves and have them stay for the next sentence instead of running.",
        "Watch what she does next, because it is the most human move in the whole chapter: she changes the subject to doctrine. \"Our fathers worshipped in this mountain; and ye say, that in Jerusalem is the place where men ought to worship.\" Translation — can we please argue about Gerizim versus Jerusalem instead of my marriage history? I have met this woman in a hundred church hallways. Somebody gets close to the actual wound, and suddenly it's a debate about denominational distinctives, end-times timelines, or whether a particular translation is more accurate. Jesus lets her change the subject and still manages to answer the deeper question underneath it: true worship was never going to be a geography contest, because \"God is a Spirit: and they that worship him must worship him in spirit and in truth.\" He takes her deflection and uses it to tell her something truer than the thing she was deflecting from. Even your evasions become doorways, if the One talking to you is patient enough.",
        "Then she says the one honest thing left in the whole exchange: \"I know that Messias cometh, which is called Christ: when he is come, he will tell us all things.\" And Jesus answers her with words He almost never says so plainly to anyone else in the entire Gospel of John: \"I that speak unto thee am he.\" Read the Pharisees' chapters. Read Nicodemus' chapter — a respected teacher who came by night and still got parables instead of plain speech. Jesus makes His most direct, unqualified Messianic announcement in the whole book not to a synagogue, not to a council, not to a single credentialed man — to a five-times-divorced Samaritan woman drawing water alone at noon because she couldn't stand to be seen. Here's my real question for you today: who told you that you had to clean up before He'd tell you who He is? Because the record says otherwise. He told her first.",
        "And then the detail that should stop you every time you read it: \"The woman then left her waterpot, and went her way into the city.\" She forgot the water. The entire reason she walked out into that killing noon heat, the one errand this whole trip was built around, and she left it sitting in the dust next to the well. Not because Jesus told her to leave it. Because she found what the water was always standing in for, and the jar suddenly had nothing left to do. Notice what she didn't do — she didn't go home first to process this in private, she didn't wait for a more respectable hour, she didn't ask whether the town that knew her history would actually listen to her. She ran straight into the same streets she'd spent years avoiding and said, \"Come, see a man, which told me all things that ever I did: is not this the Christ?\" The woman who built her whole schedule around not being seen became the first person in that town to stand in broad daylight and point straight at her own history in public. That is what an actual encounter with Jesus does to shame. It doesn't just forgive it. It turns it into testimony.",
        "And it worked — many of that city believed on Him because of her word, before He had even preached them a sermon of His own. The woman everyone in that town had a story about became the reason that town met the Messiah. Years later, standing in the temple on the last and greatest day of a feast, Jesus throws the same offer open to everybody listening: \"If any man thirst, let him come unto me, and drink. He that believeth on me, as the scripture hath said, out of his belly shall flow rivers of living water.\" That is not a new offer invented for a bigger crowd. That is the same well He opened for one woman at noon, now open to \"any man\" — no biography required, no number of husbands disqualifying, no mountain of shame too high to still count as thirsty.",
        "So before you walk back out to whatever well you've been drawing from — the job, the relationship, the applause, the next thing you tell yourself will finally be enough — ask the question this chapter is actually asking you: are you thirsty for water, or are you thirsty for the One who can look at your whole history in one sentence and not walk away? She came to that well planning to stay hidden and left it with a waterpot nobody picked back up, because she'd finally found a thirst that water was never going to fix. Leave your jar in the dust today if you have to. Go tell somebody. He already told you who He is — now you get to say it out loud too, in the same streets you used to avoid, in Jesus' name, amen."
      ]
    },
    {
      "slug": "where-are-thine-accusers",
      "poster": "/assets/posters/study/where-are-thine-accusers.jpg",
      "posterAlt": "Bible study poster: a dawn-lit temple courtyard where a receding line of accusers' silhouettes walks away between tall stone columns, stones dropped and never thrown scattered across the flagstones, a lone stooped figure tracing a finger through the dust at the left, and a woman's silhouette standing alone in a column of warm golden light. Where Are Thine Accusers?, John 8.",
      "title": "Where Are Thine Accusers?",
      "verses": [
            {
                  "ref": "John 8:3-11",
                  "text": "And the scribes and Pharisees brought unto him a woman taken in adultery; and when they had set her in the midst, They say unto him, Master, this woman was taken in adultery, in the very act. Now Moses in the law commanded us, that such should be stoned: but what sayest thou? This they said, tempting him, that they might have to accuse him. But Jesus stooped down, and with his finger wrote on the ground, as though he heard them not. So when they continued asking him, he lifted up himself, and said unto them, He that is without sin among you, let him first cast a stone at her. And again he stooped down, and wrote on the ground. And they which heard it, being convicted by their own conscience, went out one by one, beginning at the eldest, even unto the last: and Jesus was left alone, and the woman standing in the midst. When Jesus had lifted up himself, and saw none but the woman, he said unto her, Woman, where are those thine accusers? hath no man condemned thee? She said, No man, Lord. And Jesus said unto her, Neither do I condemn thee: go, and sin no more."
            },
            {
                  "ref": "Romans 2:1-3",
                  "text": "Therefore thou art inexcusable, O man, whosoever thou art that judgest: for wherein thou judgest another, thou condemnest thyself; for thou that judgest doest the same things. But we are sure that the judgment of God is according to truth against them which commit such things. And thinkest thou this, O man, that judgest them which do such things, and doest the same, that thou shalt escape the judgment of God?"
            },
            {
                  "ref": "Romans 8:1-2",
                  "text": "There is therefore now no condemnation to them which are in Christ Jesus, who walk not after the flesh, but after the Spirit. For the law of the Spirit of life in Christ Jesus hath made me free from the law of sin and death."
            }
      ],
      "date": "November 15, 2026",
      "excerpt": "They brought stones for a woman's sin, got convicted by their own conscience one by one, and the only man left standing with the right to throw one laid it down instead.",
      "body": [
            "Picture the setup before you picture the sin, because the setup is the real crime scene. John 8 opens with scribes and Pharisees parading a woman into the temple court, \"taken in adultery, in the very act,\" and setting her in the midst where the whole crowd that had gathered to hear Jesus teach could get a good look. They weren't actually interested in her. The text says it outright: \"This they said, tempting him, that they might have to accuse him.\" She is not the target. She is the bait. Moses' law did carry a death sentence for adultery, so on paper they're holding the moral high ground and the legal high ground at the same time, and they know it. Here's my real question for you today: how many times have you watched somebody else's sin get weaponized by people who never once cared about the sinner, only about the argument she could win them?",
            "Watch what Jesus does with a room full of people demanding an immediate verdict: nothing, on purpose. \"Jesus stooped down, and with his finger wrote on the ground, as though he heard them not.\" He lets the silence sit there until it gets uncomfortable, because silence is its own kind of answer to a trap question. Everybody wants to know what He wrote — preachers have guessed everything from a list of the accusers' own sins to a single verse of the law — but the text doesn't tell you, because the content was never the point. The posture was the point: a stooped, unhurried, unpanicked response to a mob that expected Him to either condemn a woman on the spot or discredit the law of Moses on the spot. He refused both doors they built for Him. Sometimes the most powerful thing you can do when somebody hands you a trap question is simply not answer it on their timeline.",
            "Then He stands up and gives them exactly the verdict format they asked for, except He attaches a qualifier that turns their own weapon back on them: \"He that is without sin among you, let him first cast a stone at her.\" That is not Jesus abolishing the law. That is Jesus enforcing the part of the law they conveniently forgot to mention — a charge like this required witnesses who could stand in genuine innocence of what they were accusing, not just witnesses with good eyesight. Paul writes the commentary on exactly this move in Romans: \"Therefore thou art inexcusable, O man, whosoever thou art that judgest: for wherein thou judgest another, thou condemnest thyself; for thou that judgest doest the same things.\" Every accuser standing in that courtyard had just volunteered, by picking up a stone, to be judged by the exact standard they were about to apply to somebody else. That is the most dangerous math a self-righteous person can do, and most of them never see it coming until the verdict lands on their own head.",
            "\"And they which heard it, being convicted by their own conscience, went out one by one, beginning at the eldest, even unto the last.\" I want you to sit with the order of departure, because it's funnier and more damning than most sermons let it be. The eldest leave first. Not the youngest, still green, still working out their theology. The eldest — the ones with seniority, the ones with the longest résumé in the religion business, the ones who had been keeping score on other people's sins the longest. Apparently a longer career gives you a longer list of your own. Conscience didn't need a sermon to do its job in that courtyard; it just needed one sentence and some quiet. One by one, oldest to youngest, every stone-carrying hand in that crowd found a reason to be somewhere else, and nobody had to drag a single one of them out.",
            "\"And Jesus was left alone, and the woman standing in the midst.\" Read that sentence slowly, because it's the whole gospel compressed into nine words: the only man in the building actually qualified to throw the stone is the only man left standing, and He's the one who doesn't pick it up. \"When Jesus had lifted up himself, and saw none but the woman, he said unto her, Woman, where are those thine accusers? hath no man condemned thee?\" And her answer is the shortest, most stunned line in the whole chapter: \"No man, Lord.\" Every voice that had come to destroy her had already left the room. The only voice that stayed had every legal right to finish what they started, and chose not to.",
            "\"And Jesus said unto her, Neither do I condemn thee: go, and sin no more.\" This is where people get the gospel half right and miss the better half. Jesus did not say the sin wasn't real — He named it in the very next clause, which only makes sense if there was something real to stop doing. Grace was never Jesus pretending the stone wasn't deserved. Grace was Jesus being the only person in that courtyard with the standing to throw it, and laying it down anyway. Paul writes the theology of that exact moment four chapters into Romans: \"There is therefore now no condemnation to them which are in Christ Jesus... For the law of the Spirit of life in Christ Jesus hath made me free from the law of sin and death.\" Not no condemnation because the law got rewritten. No condemnation because the Judge became the one who absorbs the sentence instead of handing it down.",
            "Here's my real question for you today, and I need you to actually answer it instead of skimming past it: in this story, which hand are you? Are you the one holding a stone, keeping a private list of somebody else's failures while conveniently forgetting the inventory of your own? Romans 2 already told you how that ends — you condemn yourself the moment you condemn someone for the thing you also do, just more quietly, in rooms nobody audits. Or are you the woman standing in the middle of the courtyard, certain the verdict is already written, flinching for a stone that never comes, because the only person with the right to throw it decided mercy was the better use of His authority?",
            "Notice what the story doesn't give you: a woman who argues her innocence, a Jesus who pretends the sin away, or a crowd that gets a cheap redemption arc. It gives you dropped stones on temple flagstones, an empty courtyard where a lynching was supposed to happen, and one sentence that still has enough weight to hold up two thousand years later — go, and sin no more. Not stay as you were. Not feel better about what you were. Go, in a new direction, carrying a verdict of no condemnation instead of the stone you were braced for. That's not a loophole in the law. That's the law's whole debt getting paid by somebody else so you could walk out of the courtyard standing instead of buried under it.",
            "So before you pick up the next stone for somebody else's sin, remember whose courtyard you're actually standing in. The accusers walked in with the law on their side and walked out convicted by their own conscience before Jesus ever opened His mouth against them. The woman walked in expecting to die and walked out with a sentence of mercy she never asked for and did not deserve by the letter of the law she broke. That is the gospel in one courtyard: the guilty walking free, and the self-righteous walking out quietly embarrassed, one by one, beginning at the eldest. Put the stone down. Go, and sin no more. In Jesus' name, amen."
      ]
},
    {
      slug: "he-kept-his-window-open",
      poster: "/assets/posters/study/he-kept-his-window-open.jpg",
      posterAlt: "Bible study poster: a lone stone tower rises into a violet dusk, a high arched window glowing warm gold with a kneeling silhouette inside, while below in the foreground a sealed stone lid covers a lions' den, glowing amber eyes peering from the narrow gap it didn't cover. He Kept His Window Open, Daniel 6.",
      title: "He Kept His Window Open",
      verses: [
        { ref: "Daniel 6:4-10", text: "Then the presidents and princes sought to find occasion against Daniel concerning the kingdom; but they could find none occasion nor fault; forasmuch as he was faithful, neither was there any error or fault found in him. Then said these men, We shall not find any occasion against this Daniel, except we find it against him concerning the law of his God. Then these presidents and princes assembled together to the king, and said thus unto him, King Darius, live for ever. All the presidents of the kingdom, the governors, and the princes, the counsellors, and the captains, have consulted together to establish a royal statute, and to make a firm decree, that whosoever shall ask a petition of any God or man for thirty days, save of thee, O king, he shall be cast into the den of lions. Now, O king, establish the decree, and sign the writing, that it be not changed, according to the law of the Medes and Persians, which altereth not. Wherefore king Darius signed the writing and the decree. Now when Daniel knew that the writing was signed, he went into his house; and his windows being open in his chamber toward Jerusalem, he kneeled upon his knees three times a day, and prayed, and gave thanks before his God, as he did aforetime." },
        { ref: "Daniel 6:16-23", text: "Then the king commanded, and they brought Daniel, and cast him into the den of lions. Now the king spake and said unto Daniel, Thy God whom thou servest continually, he will deliver thee. And a stone was brought, and laid upon the mouth of the den; and the king sealed it with his own signet, and with the signet of his lords; that the purpose might not be changed concerning Daniel. Then the king went to his palace, and passed the night fasting: neither were instruments of musick brought before him: and his sleep went from him. Then the king arose very early in the morning, and went in haste unto the den of lions. And when he came to the den, he cried with a lamentable voice unto Daniel: and the king spake and said to Daniel, O Daniel, servant of the living God, is thy God, whom thou servest continually, able to deliver thee from the lions? Then said Daniel unto the king, O king, live for ever. My God hath sent his angel, and hath shut the lions' mouths, that they have not hurt me: forasmuch as before him innocency was found in me; and also before thee, O king, have I done no hurt. Then was the king exceeding glad for him, and commanded that they should take Daniel up out of the den. So Daniel was taken up out of the den, and no manner of hurt was found upon him, because he believed in his God." },
        { ref: "Psalm 34:7", text: "The angel of the LORD encampeth round about them that fear him, and delivereth them." }
      ],
      date: "November 14, 2026",
      excerpt: "Darius signed a law that made prayer illegal for thirty days — and Daniel didn't even bother closing the blinds.",
      body: [
        "Start with the math the conspirators ran before they ever drafted a decree, because it tells you something about Daniel before the story tells you anything about lions. Darius had just promoted him over a hundred and twenty princes, with the plan to set him above the whole kingdom, and the other officials went looking for a reason to end that promotion early. They didn't look for bribery. They didn't look for incompetence. Daniel 6:4 says it plainly: they searched for an occasion against him \"concerning the kingdom,\" and found none — no error, no fault, nothing. Read that as the character reference it actually is. An entire department of professional rivals, motivated, resourceful, and holding the full filing cabinet of imperial administration, went looking for one crack in this man's public record and came back with nothing. Here's my real question for you today: if the people who most wanted to destroy you spent weeks combing through your work, your money, and your integrity, would they walk away as empty-handed as Daniel's accusers did?",
        "So they changed the crime scene. \"We shall not find any occasion against this Daniel, except we find it against him concerning the law of his God\" — one of the most honest sentences anybody in the Bible ever says about an opponent, because it's a confession dressed up as a strategy. They weren't claiming Daniel broke any law. They were admitting the only way to get him was to make his God illegal. So they wrote a decree so flattering to royal ego that Darius probably signed it the same afternoon it hit his desk: for thirty days, nobody petitions any god or any man except the king himself, on penalty of the lions' den, sealed under the law of the Medes and Persians, which altereth not — meaning even the king who signs it can't walk it back once his name is on the parchment. It is, genuinely, a brilliant piece of legislative entrapment. It is also, and this is the part they didn't calculate, a decree that could only work on a man willing to change his habits under pressure.",
        "\"Now when Daniel knew that the writing was signed, he went into his house.\" Stop right there, because this is where the whole trap falls apart before it even closes. He knew. This was not a man caught off guard by a law he hadn't read. Daniel knew exactly what had just been signed, knew exactly what it would cost him, and went home anyway to do the one thing the decree existed to stop him from doing. And watch what he does with the one variable completely under his own control: \"his windows being open in his chamber toward Jerusalem, he kneeled upon his knees three times a day, and prayed, and gave thanks before his God, as he did aforetime.\" He didn't close the shutters. He didn't move to an inside room, lower his voice, or wait for dark. The windows were already open toward Jerusalem — that detail isn't decoration, it's a habit old enough to have a direction. He simply kept doing, in full view of the street, exactly what he had been doing every single day before anybody thought to make it a felony.",
        "\"As he did aforetime\" is the phrase I want to leave sitting on your chest a minute, because the entire plot against Daniel was built on a bet that a man would edit his devotion once the cost of it changed. That bet loses every single time against someone whose prayer life was never a reaction to pressure in the first place. If the only time you talk to God is when trouble shows up, trouble can always find a new way to shut you up. But a habit that was already running before the decree, running when nobody was watching and nothing was at stake, doesn't know how to stop just because somebody finally made it illegal. The accusers weren't gambling on finding something new in Daniel. They were gambling that pressure would finally reveal what he'd been hiding all along. It revealed the opposite — a man with nothing to hide, because there was nothing occasional about his obedience to begin with.",
        "Now watch the king do something almost nobody preaches, because it complicates the villain we'd rather he stayed: Darius is genuinely devastated. \"The king, when he heard these words, was sore displeased with himself, and set his heart on Daniel to deliver him: and he laboured till the going down of the sun to deliver him.\" This is not a tyrant gleefully feeding a rival to the lions. This is a man who signed his own trap without reading the fine print on his own ego, and then spent an entire day trying to find any legal exit in a law its own authors had designed to have none. He couldn't find one, because \"altereth not\" is a phrase that doesn't make exceptions even for the king who said it. So he does the only thing left to a monarch who believes more than he can legislate: he hands Daniel to the lions and says, out loud, in front of everyone, \"Thy God whom thou servest continually, he will deliver thee.\" Darius signed the decree that condemned Daniel and preached the sermon that none of his own advisors had the faith to preach. Sometimes the most sincere faith statement in the room comes from the person who feels worst about the mess he just made.",
        "Then comes the stone, and the seal, and if you've ever wondered what the full weight of an empire looks like stacked on top of one man's prayer habit, here it is: \"a stone was brought, and laid upon the mouth of the den; and the king sealed it with his own signet, and with the signet of his lords; that the purpose might not be changed concerning Daniel.\" That's not one seal, it's two authorities — the throne and the nobility — both stamping their full legal weight onto a rock, specifically so nobody could sneak Daniel out and fake a miracle. They sealed it that tight because they wanted the outcome to be undeniable either way. What they actually accomplished was manufacturing their own eyewitness report. You cannot seal a stone that tightly and then argue with what walks out from under it the next morning.",
        "And while Daniel is in a pit with however many lions an eastern king kept on hand for executions, Darius is at the palace doing something a king never has to do for anyone: \"the king went to his palace, and passed the night fasting: neither were instruments of musick brought before him: and his sleep went from him.\" No dinner, no orchestra, no sleep — Darius spent a more miserable night above ground than Daniel apparently spent below it. Then \"the king arose very early in the morning, and went in haste unto the den of lions,\" and cried out with what the text calls, without a shred of royal dignity, \"a lamentable voice\" — is your God, whom you serve continually, able to deliver you from the lions? And from inside a stone-sealed pit of carnivores, Daniel's answer comes back so calm it's almost funny: \"O king, live for ever.\" A man who just spent the night with lions remembers his manners before he reports the miracle.",
        "\"My God hath sent his angel, and hath shut the lions' mouths, that they have not hurt me: forasmuch as before him innocency was found in me; and also before thee, O king, have I done no hurt.\" Notice what Daniel credits, and notice what he doesn't. He doesn't say my faith was strong enough, or my prayers were loud enough, or I psyched myself up in that pit until the lions backed down. He says an angel was sent, and he says innocency was found in him — before God first, before the king second. That's the same angel Psalm 34:7 promises to anyone who'll take it seriously: \"The angel of the LORD encampeth round about them that fear him, and delivereth them.\" Not a verse written for emergencies only. A standing military posture, camped around you, whether or not a king ever throws you in a pit to test it. And just so nobody mistakes this for a story about unusually gentle lions, watch what happens next: the accusers and their whole households get cast into that same den, and \"the lions had the mastery of them, and brake all their bones in pieces, or ever they came at the bottom of the den.\" Same lions. Same night, more or less. One mouth stayed shut by a specific angel on a specific errand, and every other mouth worked exactly the way a starving lion's mouth is supposed to work. That's not luck. That's not a den full of vegetarians. That's a God who closes mouths on purpose and opens them on purpose, and the difference between the two outcomes in that pit was never the lions' mood.",
        "So here's what I actually want you carrying out of this chapter, because it was never really about wildlife. Somewhere in your life there is a window that's been open toward your own Jerusalem for years — a habit of prayer, of honesty, of showing up faithful when nobody's grading you for it — and sooner or later somebody is going to notice that the only way to get you is to make that habit against the law. It might not be a king's decree. It might be a job that quietly makes your convictions inconvenient, a room that goes cold the moment you won't go along, a season where doing the godly thing starts costing you something it never used to cost. Here's my real question for you today: when that cost shows up, will anyone have to ask whether you changed your habits, or will they already know the answer because you never did anything differently to begin with? Daniel didn't pray harder when the decree passed. He prayed exactly the way he always had, windows open, three times a day, and let the lions find out what that kind of consistency actually protects. Darius ended up writing his own decree by morning, commanding the whole empire to tremble before the God of Daniel, the living God, and steadfast for ever. That's what a kept window does. It doesn't just survive the den. It ends up converting the king who built it. Keep your window open. In Jesus' name, amen."
      ]
    },
    {
      slug: "rhoda-left-him-standing-at-the-door",
      poster: "/assets/posters/study/rhoda-left-him-standing-at-the-door.jpg",
      posterAlt: "Bible study poster: broken prison chains lie coiled on cold stone as a shaft of blinding gold light breaks through a high barred cell window, iron bars standing black in the shadow at the edge of the frame. Rhoda Left Him Standing at the Door, Acts 12.",
      title: "Rhoda Left Him Standing at the Door",
      verses: [
        { ref: "Acts 12:5-11", text: "Peter therefore was kept in prison: but prayer was made without ceasing of the church unto God for him. And when Herod would have brought him forth, the same night Peter was sleeping between two soldiers, bound with two chains: and the keepers before the door kept the prison. And, behold, the angel of the Lord came upon him, and a light shined in the prison: and he smote Peter on the side, and raised him up, saying, Arise up quickly. And his chains fell off from his hands. And the angel said unto him, Gird thyself, and bind on thy sandals. And so he did. And he saith unto him, Cast thy garment about thee, and follow me. And he went out, and followed him; and wist not that it was true which was done by the angel; but thought he saw a vision. When they were past the first and the second ward, they came unto the iron gate that leadeth unto the city; which opened to them of his own accord: and they went out, and passed on through one street; and forthwith the angel departed from him. And when Peter was come to himself, he said, Now I know of a surety, that the LORD hath sent his angel, and hath delivered me out of the hand of Herod, and from all the expectation of the people of the Jews." },
        { ref: "Acts 12:12-16", text: "And when he had considered the thing, he came to the house of Mary the mother of John, whose surname was Mark; where many were gathered together praying. And as Peter knocked at the door of the gate, a damsel came to hearken, named Rhoda. And when she knew Peter's voice, she opened not the gate for gladness, but ran in, and told how Peter stood before the gate. And they said unto her, Thou art mad. But she constantly affirmed that it was even so. Then said they, It is his angel. But Peter continued knocking: and when they had opened the door, and saw him, they were astonished." },
        { ref: "James 5:16", text: "Confess your faults one to another, and pray one for another, that ye may be healed. The effectual fervent prayer of a righteous man availeth much." }
      ],
      date: "November 13, 2026",
      excerpt: "The whole church prayed all night for his release — then told the girl who heard him knock that she was imagining it.",
      body: [
        "Start with how much firepower got pointed at one fisherman, because the scale of it tells you something before the story even begins. Herod has just executed James, one of the original twelve, and the crowd loved it enough that he decides to repeat the performance with Peter during the Feast of Unleavened Bread, when Jerusalem is packed with witnesses. So watch what he assembles for the job: four squads of four soldiers each, rotating shifts around the clock, Peter chained not with one chain but two, bound to a soldier on each side, with additional keepers posted at the prison doors besides. That is sixteen armed men, in rotating shifts, with redundant chains and redundant guards, deployed against a single Galilean who fishes for a living. Here's my real question for you today: when the opposition against you looks disproportionately large, have you considered that the size of the armed response might be the enemy's own confession of how little confidence he actually has in holding you? Herod didn't build a fortress around Peter because Peter was weak. He built it because somewhere in that paranoid heart he suspected the ordinary rules might not apply to this particular prisoner.",
        "While Herod was busy stacking soldiers, Luke tells you what the church was busy doing with one short, loaded sentence: \"Peter therefore was kept in prison: but prayer was made without ceasing of the church unto God for him.\" That phrase \"without ceasing\" translates a Greek word for a muscle pulled taut, stretched to its limit — the same intensity used elsewhere to describe Jesus praying in Gethsemane. This was not a polite mention of Peter during a Tuesday night meeting. This was a congregation with its whole weight leaning into one request, hour after hour, with no celebrity apostle running the service and no name-brand minister required to make heaven listen. Ordinary believers, gathered in an ordinary house, stretched out in prayer for a man they could do nothing else for. I need you to sit with that before we go any further, because it answers a question some of you have been quietly carrying: no, you do not need credentials to move the hand that holds the keys to every prison. You need fervency. The church at Mary's house had exactly that and nothing else, and it turned out to be more than enough.",
        "Now go back to the cell and look at what Peter himself is doing the night before his scheduled execution, because this detail should stop you cold: he is asleep. Not pacing. Not composing a defense. Not negotiating with a guard. Asleep, between two soldiers, bound with two chains, hours away from being handed over to a mob that had already applauded one apostle's death and would happily applaud a second. Here's my real question for you today: could you sleep the night before your own execution date, or does half your prayer list keep you awake rehearsing outcomes that haven't happened yet? Peter's sleep wasn't denial. It was a man who had already made peace with the worst available ending and let that peace carry him straight into unconsciousness — which meant that when the actual rescue came, it had to come and wake him up. He wasn't lying there watching for it.",
        "\"And, behold, the angel of the Lord came upon him, and a light shined in the prison: and he smote Peter on the side, and raised him up, saying, Arise up quickly. And his chains fell off from his hands.\" Smote — not tapped, not nudged, smote, the same force used elsewhere in Scripture to strike down enemies, now spent waking a sleeping friend because apparently that is how urgent this rescue actually was. No introduction. No explanation for why it took this long, no apology for the sixteen soldiers or the two chains or the fact that James didn't get the same visit. The angel doesn't negotiate Peter's release. He announces it already in progress — arise up quickly — and the chains obey before Peter's eyes are even fully open. Some of you are waiting on God to explain Himself before you'll believe your deliverance is real. The angel didn't stop to explain anything to Peter either. He simply started unfastening what the enemy had fastened, and expected Peter to move while it was still happening.",
        "Then comes the detail that should make every one of us a little more patient with our own doubt: \"he went out, and followed him; and wist not that it was true which was done by the angel; but thought he saw a vision.\" Read that twice. This is not a skeptic in the back row. This is the man the miracle is currently happening to, walking through his own open prison door in real time, and he still assumes he's dreaming. Peter dressed himself, tied his own sandals, wrapped his own garment around his own body, walked past armed guards who somehow never stirred — and the whole time some part of him is filing this under \"vision\" instead of \"reality.\" If the apostle who is the actual recipient of the miracle can't tell it's real while he's living inside it, stop being so hard on yourself for the mornings you wake up inside your own answered prayer and still check twice before you believe it.",
        "\"When they were past the first and the second ward, they came unto the iron gate that leadeth unto the city; which opened to them of his own accord... and forthwith the angel departed from him. And when Peter was come to himself, he said, Now I know of a surety, that the LORD hath sent his angel.\" Watch the sequence: no key turns, no guard waves him through — an iron gate built to hold an empire's prisoners simply opens, because it has no authority to keep what Heaven has already released. And then — not during the walk, not while the chains were falling, but only after the angel leaves and the cold night air of an actual street hits his actual face — Peter \"comes to himself.\" The certainty didn't arrive with the miracle. It arrived seconds after, alone, once the fog cleared enough for him to recognize what had already happened to him. Write that down for the next time you measure the reality of your breakthrough by how convinced you felt in the exact moment it occurred. Clarity is often a few steps behind deliverance, not standing right beside it.",
        "So Peter does the only thing that makes sense — he walks straight to the one house in Jerusalem where he knows people are praying for exactly this, and knocks. And here, I promise you, is one of the funniest verses in the entire New Testament, and the fact that we usually read it with a completely straight face says more about us than about Luke. \"And as Peter knocked at the door of the gate, a damsel came to hearken, named Rhoda. And when she knew Peter's voice, she opened not the gate for gladness, but ran in, and told how Peter stood before the gate.\" She recognizes the exact voice she has presumably been praying to hear again. And her response to the direct, literal, physical arrival of the answer to the prayer meeting happening in the next room is to leave him standing outside in the dark and go tell everybody the news instead of letting the news in. Then it gets better. \"And they said unto her, Thou art mad. But she constantly affirmed that it was even so. Then said they, It is his angel.\" They don't say, maybe God answered us. They reach for the second most plausible explanation — a ghost — before they'll consider the first. This congregation had a fully developed theology of apparitions ready to deploy before it had a theology of answered prayer.",
        "Here's my real question for you today: has the actual answer to your prayer ever stood outside your own front door, knocking, patiently, while you were inside the house with people who love you explaining, in very confident theological language, exactly why it cannot possibly be Him? Unbelief rarely shows up looking like silence. It usually shows up looking like a committee — fully convinced, articulate, even scripturally literate — building the case for why the knock at the door is anything other than what it actually is. Rhoda wasn't crazy. She was right, and the room full of people who had been praying all night told her she wasn't. Sometimes the person closest to your miracle is the one everybody else talks out of believing it, simply because the real thing finally showing up is harder to accept than the explanation that keeps it at a safe, familiar distance.",
        "Now hold this whole chapter up against the verse that should be hanging over the door of that house: \"the effectual fervent prayer of a righteous man availeth much.\" That is exactly what happened at Mary's house — fervent, stretched-tight, all-night prayer that genuinely availed much, enough to move an angel, break two chains, and swing an iron gate off its own hinges. And yet the very people whose prayer did all of that didn't have enough faith left over to believe their own request had been granted when it came knocking. I want you to let that comfort you instead of discourage you: the fervency that gets your prayer answered and the certainty that lets you instantly recognize the answer are two completely different graces, and Scripture only requires the first one of you. God was never waiting on that room to have perfect faith before He moved. He moved on the fervency alone, and let their doubt catch up to the miracle at its own pace — same as it eventually caught up to Peter, standing on that street.",
        "And notice how the story actually ends, because it is the whole sermon in one sentence: \"But Peter continued knocking.\" Not offended. Not walking off into the night because the people he came to find wouldn't let him in fast enough. He just kept knocking, patient with a room full of people who loved him and still didn't believe he was real, until somebody finally opened the door and saw for themselves. That is the posture I want to leave with you this morning. Keep knocking on the doors you know are full of people praying for you, even when they're slow to open, even when somebody inside calls you a ghost before they'll call you an answer. And just as much, examine your own house. The next time something knocks that looks too immediate, too complete, too exactly-what-you-asked-for to be real, do not be the room that reaches for a ghost story before it reaches for the obvious truth: God heard you, and He is currently standing at your door. Go open it. In Jesus' name, amen."
      ]
    },
    {
      slug: "i-will-not-let-thee-go",
      poster: "/assets/posters/study/i-will-not-let-thee-go.jpg",
      posterAlt: "Bible study poster: two silhouetted figures locked in a wrestling grip at the edge of the river Jabbok as night gives way to the first gold light of dawn on the water, a small camp of tents and flocks glowing faintly on the far bank. I Will Not Let Thee Go, Genesis 32.",
      title: "I Will Not Let Thee Go",
      verses: [
        { ref: "Genesis 32:24-30", text: "And Jacob was left alone; and there wrestled a man with him until the breaking of the day. And when he saw that he prevailed not against him, he touched the hollow of his thigh; and the hollow of Jacob's thigh was out of joint, as he wrestled with him. And he said, Let me go, for the day breaketh. And he said, I will not let thee go, except thou bless me. And he said unto him, What is thy name? And he said, Jacob. And he said, Thy name shall be called no more Jacob, but Israel: for as a prince hast thou power with God and with men, and hast prevailed. And Jacob asked him, and said, Tell me, I pray thee, thy name. And he said, Wherefore is it that thou dost ask after my name? And he blessed him there. And Jacob called the name of the place Peniel: for I have seen God face to face, and my life is preserved." },
        { ref: "Hosea 12:3-4", text: "He took his brother by the heel in the womb, and by his strength he had power with God: Yea, he had power over the angel, and prevailed: he wept, and made supplication unto him: he found him in Bethel, and there he spake with us;" },
        { ref: "Luke 18:1, 7-8", text: "And he spake a parable unto them to this end, that men ought always to pray, and not to faint; ... And shall not God avenge his own elect, which cry day and night unto him, though he bear long with them? I tell you that he will avenge them speedily. Nevertheless when the Son of man cometh, shall he find faith on the earth?" }
      ],
      date: "November 12, 2026",
      excerpt: "God had already proven He could end the match with one touch to the hip — so the question was never who would win. It was whether Jacob would let go before he got what he came for.",
      body: [
        "Look at exactly how alone Jacob is when this story starts, because the staging is the whole point before anyone throws a punch. By the time we get to verse twenty-four, he has already sent his wives across the ford. He has already sent his eleven sons across the ford. He has already sent his flocks, his herds, his camels, and a small fortune in livestock ahead of him in waves, as a bribe, hoping to soften a brother who last he heard was coming to kill him. Jacob has spent his entire life winning rooms through leverage — he talked Esau out of a birthright over a bowl of soup, he talked his way into his father's blessing wearing someone else's clothes, he out-bred and out-maneuvered Laban for twenty years. And now, the night before the one meeting he cannot buy, trick, or negotiate his way through, every asset he owns is on the other side of the river, and he is standing on this side with nothing left to offer anybody. Here's my real question for you today: has God ever stripped every tool you normally negotiate with, every connection, every clever angle, right before the one appointment where you'd need them most? That's not cruelty. That's the setup. Jacob the schemer finally had nothing left to scheme with, and that is the exact condition God required before this story could happen.",
        "\"And Jacob was left alone; and there wrestled a man with him until the breaking of the day.\" Sit in that sentence's refusal to explain itself. No introduction. No warning. No angelic choir announcing a visitor. Just a man, in the dark, by a river, and suddenly Jacob is fighting for his life against someone the text won't name. Hosea, writing generations later with the benefit of hindsight, calls him an angel. Jacob himself, by the end of the same chapter, calls him God. Which means even Scripture is comfortable letting you sit in the ambiguity longer than you'd like — because some of the most important wrestling matches of your life are going to go on for hours, maybe years, before you fully understand who, or what, you were actually grappling with the whole time.",
        "Now watch the single moment that should change how you read the entire fight: \"he touched the hollow of his thigh; and the hollow of Jacob's thigh was out of joint.\" One touch. Not a blow, not a throw — a touch, and a grown man's hip socket comes apart like it was never fastened in the first place. Let that land before you go any further, because it rewires the whole night. This was never a contest of strength. The Man could have ended Jacob with one finger the entire time He was wrestling him. Which means the struggle wasn't about who was stronger. It was about whether Jacob would still be holding on once the pretense of an even match was gone. \"Let me go, for the day breaketh,\" the Man says — and I need you to hear that as a genuine exit ramp, not a bluff, because Jacob is now crippled, exhausted, and could have let go with full honor and nobody watching to call him a coward. Instead, broken hip and all, he says the line that makes this whole chapter famous: \"I will not let thee go, except thou bless me.\" Here's my real question for you today — what have you let go of the moment it got genuinely painful, when the only thing standing between you and the blessing was one more hour of holding on with a hand that didn't work right anymore?",
        "Then the Man asks him something strange, given that He presumably already knows the answer: \"What is thy name?\" And Jacob has to say it out loud — \"Jacob,\" meaning heel-grabber, meaning schemer, meaning the exact nickname his own brother had been spitting at him for decades, the name that followed him out of the womb because he came out gripping Esau's heel and never stopped. This was not a pleasant word to say about yourself at four in the morning with a dislocated hip. But notice the order of operations, because it is the order of operations every single time God renames something in your life: confession comes before transformation. God doesn't ask Jacob's name so He can learn it. He asks so Jacob has to say out loud, one more time, exactly who he's been — before he's handed who he's about to become.",
        "\"Thy name shall be called no more Jacob, but Israel: for as a prince hast thou power with God and with men, and hast prevailed.\" Read the sequence in that sentence slowly, because the order is the sermon: power with God, then power with men. Not the other way around. Jacob had spent his whole life trying to win with men first — Esau, Isaac, Laban — one scheme at a time, and every single win left him running from the next crisis. The only name change in his entire life came after a night he couldn't scheme his way through, wrestling Someone he couldn't out-maneuver, holding on with a hip that no longer worked. And centuries later, the prophet Hosea reaches back for this exact fight to prove a point to an entire generation of Israelites who'd forgotten their own founding story: \"he had power over the angel, and prevailed: he wept, and made supplication unto him.\" Not power through cleverness. Power through weeping and holding on. That's the inheritance this whole nation was named after, and nobody tells you that part in Sunday school.",
        "And then Jacob, dislocated, exhausted, newly renamed, still has the nerve to ask one more question: \"Tell me, I pray thee, thy name.\" And he gets refused. \"Wherefore is it that thou dost ask after my name?\" No answer given. I want you to notice that Jacob received the full blessing, the new name, the changed destiny, and the complete turnaround of his story — without ever getting the one piece of information he actually asked for. Here's the part that should set some of you free this morning: you do not need a fully itemized explanation of who or what you were wrestling with, or why it had to be that hard, in order to walk away blessed. The blessing was never contingent on the disclosure. Some of what you survived, you are simply never going to get a full briefing on this side of eternity, and the blessing still stands regardless.",
        "\"And Jacob called the name of the place Peniel: for I have seen God face to face, and my life is preserved.\" Stop and feel how strange that sentence actually is against the rest of the Bible. Moses, generations later, is told flatly, \"there shall no man see me, and live\" — seeing God's unveiled face was supposed to be a death sentence, full stop, no exceptions, which is exactly why Moses only ever got to see the back parts as God passed by. And here is Jacob — liar, schemer, thief of his own brother's blessing, a man with no shortage of reasons to be struck down on the spot — not only surviving a face-to-face encounter with God, but walking away from it renamed, blessed, and upright. If grace could reach a conniving twin at the bottom of a riverbank at four in the morning and let him live after seeing what should have killed him, I promise you it has more than enough reach for whatever you think disqualifies you from your own Peniel.",
        "\"And as he passed over Penuel he halted upon his thigh.\" The very next line, and nobody preaches it enough. Jacob gets the name, gets the blessing, gets the sunrise — and gets a limp that, as far as the text tells us, never fully went away. Which means the blessing and the wound came from the exact same encounter, at the exact same moment, from the exact same hand. We love the idea of a blessing with no cost attached to it, but Peniel doesn't offer you that version. It offers you a man who crossed the river changed and limping, and here's the detail that should actually make you laugh a little, because Scripture has a sense of humor it rarely gets credit for — this same limping man, hours later, is the one who walks out first to meet Esau, the brother he's been dreading for twenty years, bowing to the ground seven times on a hip that doesn't fully bend anymore. The limp that should have looked like weakness to the brother who used to out-wrestle him in the womb instead became the visible proof that Jacob had already been in a fight that mattered more than anything Esau could bring to this one. Sometimes the limp you're embarrassed about is the very thing convincing your enemy you're not worth testing.",
        "Now put Jacob's whole night next to the parable Jesus tells about the widow who wore out an unjust judge simply by refusing to stop asking: \"men ought always to pray, and not to faint... shall not God avenge his own elect, which cry day and night unto him, though he bear long with them?\" Jesus isn't describing a God who needs to be worn down like that judge did. He's describing a God who is actually looking for the kind of person who, like Jacob, like that widow, does not treat delay as denial and does not treat difficulty as a signal to release their grip. The wrestling at the Jabbok was never God reluctantly giving in to Jacob's stubbornness. It was God deliberately staying in the ring until He found out whether Jacob had the kind of hold that wouldn't let go even after it stopped being easy — the exact quality He's still scanning the whole earth for in Luke eighteen.",
        "So here is everything the Jabbok wants to leave in your hands this morning. There will be a night, maybe this season, where every asset you normally lean on gets sent across the river ahead of you, and you're left alone with Someone you can't fully identify, in a fight you didn't schedule. You will be tempted to let go the moment it gets genuinely painful, the moment the match stops looking even, the moment daybreak gives you a dignified excuse to walk away unblessed but unbroken. Don't take the exit ramp. Say what Jacob said with a hip that no longer worked right: I will not let thee go, except thou bless me. You may not get the full name of what you wrestled. You may walk away with a limp that lasts. But you will also walk away renamed, and some of the people who used to test you will take one look at how you carry yourself now and decide you're not worth the trouble anymore — not because you look unbroken, but because they can tell you've already survived something that mattered more. Hold on till the blessing comes. In Jesus' name, amen."
      ]
    },
    {
      slug: "lazarus-come-forth",
      poster: "/assets/posters/study/lazarus-come-forth.jpg",
      posterAlt: "Bible study poster: the silhouette of Jesus stands before a rock-hewn tomb with one arm raised in command, the rolled-away stone at His feet, as a blaze of golden resurrection light pours out of the dark opening around a graveclothes-wrapped figure beginning to step into it. Lazarus, Come Forth, John 11.",
      title: "Lazarus, Come Forth",
      verses: [
        { ref: "John 11:21-27", text: "Then said Martha unto Jesus, Lord, if thou hadst been here, my brother had not died. But I know, that even now, whatsoever thou wilt ask of God, he will give it thee. Jesus saith unto her, Thy brother shall rise again. Martha saith unto him, I know that he shall rise again in the resurrection at the last day. Jesus said unto her, I am the resurrection, and the life: he that believeth in me, though he were dead, yet shall he live: And whosoever liveth and believeth in me shall never die. Believest thou this? She saith unto him, Yea, Lord: I believe that thou art the Christ, the Son of God, which should come into the world." },
        { ref: "John 11:33-36, 41-44", text: "When Jesus therefore saw her weeping, and the Jews also weeping which came with her, he groaned in the spirit, and was troubled, And said, Where have ye laid him? They said unto him, Lord, come and see. Jesus wept. Then said the Jews, Behold how he loved him! ... Then they took away the stone from the place where the dead was laid. And Jesus lifted up his eyes, and said, Father, I thank thee that thou hast heard me. And I knew that thou hearest me always: but because of the people which stand by I said it, that they may believe that thou hast sent me. And when he had thus spoken, he cried with a loud voice, Lazarus, come forth. And he that was dead came forth, bound hand and foot with graveclothes: and his face was bound with a napkin. Jesus said unto them, Loose him, and let him go." },
        { ref: "Romans 8:11", text: "But if the Spirit of him that raised up Christ from the dead dwell in you, he that raised up Christ from the dead shall also quicken your mortal bodies by his Spirit that dwelleth in you." }
      ],
      date: "November 11, 2026",
      excerpt: "Martha told Jesus flat out that He was too late by her own count, four days too late — and He answered the accusation not with an explanation but by walking to the grave and calling a dead man by his own name.",
      body: [
        "Start with the sentence John refuses to let you skip past: \"Now Jesus loved Martha, and her sister, and Lazarus.\" Underline loved. Then read the very next thing that love does, and let it unsettle you a little, because it's supposed to. Word comes that the one He loves is sick. Jesus does not drop what He's doing. He does not run. He stays exactly where He is for two more days, on purpose, while a family He genuinely loved buried a man He could have healed with a sentence from a distance, the same way He'd already healed a centurion's servant and a nobleman's son without ever setting foot in the house. This is not a story about a Savior who didn't get there in time. This is a story about a Savior who was never trying to get there in time, because He had already decided time wasn't going to be the main character in this one.",
        "So Martha meets Him on the road outside the village, and the first thing out of her mouth is not worship — it's an indictment, dressed up in respectful language but an indictment all the same: \"Lord, if thou hadst been here, my brother had not died.\" That's grief talking, and grief is allowed to talk like that. But watch what she does in the very next breath, without being asked to walk it back: \"But I know, that even now, whatsoever thou wilt ask of God, he will give it thee.\" She doesn't retract the accusation. She just refuses to let it be the last word. You can tell God exactly where you think He was late and still, in the same sentence, keep believing He isn't finished. Those two things are not opposites. Martha just taught you how to hold both at once.",
        "Jesus doesn't argue the timeline with her either. He goes straight for doctrine, and not future-tense doctrine — present-tense doctrine, aimed directly at the moment she's standing in: \"I am the resurrection, and the life.\" Not \"I will perform a resurrection.\" Not \"I know a guy who can.\" I am. Present tense, first person, the same formula God used at the burning bush, now wearing sandals on a dirt road outside a graveyard. Martha was thinking funeral theology — someday, at the last day, in the sweet by and by. Jesus corrects the tense of her faith before He ever corrects the location of her brother. Then He asks her the one question this whole study is actually built around: \"Believest thou this?\" Not \"do you believe resurrection is a doctrine.\" Do you believe it's standing in front of you right now.",
        "Mary comes out next, and she uses Martha's exact same four accusing words — word for word, \"Lord, if thou hadst been here, my brother had not died\" — which tells you this sentence had been rehearsed in that house for four straight days. Grief repeats itself. But Mary delivers hers from the floor, falling at His feet, where Martha delivered hers standing upright and ready to argue theology. Same complaint, two completely different postures, and Jesus does not correct either woman for how she brought it. What He does instead is the verse that should wreck every bad theology you've ever absorbed about tears being the opposite of faith: He sees her weeping, the crowd weeping, and — knowing full well He's about to raise the man in four minutes — He groans in His spirit, gets troubled, and weeps Himself. Let that land. The Man who already knows the ending still lets Himself feel the middle. If you've ever been told that crying means you don't really believe, Jesus just modeled the alternative two verses before He performed the actual miracle.",
        "Then comes my favorite unflattering detail in the whole Gospel, the one nobody puts on a greeting card. Jesus says, \"Take away the stone,\" and Martha — practical to the very last, grief and logistics running on the same track — says, essentially, don't do that, he's been in there four days, by this time he stinketh. I love her for that line, because it means nobody sanitized this story for you. Martha believed enough to argue theology on the road and still believed the body would smell. Jesus doesn't rebuke her nose. He rebukes her sequence: \"Said I not unto thee, that, if thou wouldest believe, thou shouldest see the glory of God?\" Not see it and then believe. Believe it, and then see it. Faith was never supposed to wait for the smell to go away on its own. Faith is what you keep walking in while the smell is still very much present.",
        "And look at what He does before He ever raises His voice toward the tomb — He prays, out loud, in front of everyone, and He tells you exactly why: \"Father, I thank thee that thou hast heard me. And I knew that thou hearest me always: but because of the people which stand by I said it, that they may believe that thou hast sent me.\" The prayer wasn't for information. He already had the answer before He asked. He prayed it out loud for the crowd's sake, not His own — which means even Jesus, in His own earthly ministry, modeled praying publicly not to manufacture an answer, but to let other people watch the relationship that already produces one. Some of your prayers are for you. Some of them are for the people standing close enough to watch what happens when you pray them.",
        "Then the sentence this whole study is named for: \"He cried with a loud voice, Lazarus, come forth.\" Notice He didn't shout \"dead man, arise,\" or \"whoever's in there, come out.\" He called a name. A specific, personal, already-decomposing name. Here's my real question for you today — what in your life have you stopped calling by name, because it's been dead long enough that you quietly reclassified it as gone instead of sleeping? Your marriage. Your ministry. Your health report. Your finances. Your joy. Grief eventually talks itself into speaking about the dead thing in general terms — \"it's over,\" \"that door's closed\" — because naming it again means hoping again, and hoping again means risking the grief all over. Jesus skipped that entire caution. He walked up to a sealed, stinking tomb and used the dead man's actual name, like a man expecting an answer. And Paul tells you, writing to ordinary believers centuries later, that the very same Spirit who did that is not a historical artifact — \"if the Spirit of him that raised up Christ from the dead dwell in you, he that raised up Christ from the dead shall also quicken your mortal bodies by his Spirit that dwelleth in you.\" That voice didn't retire after Bethany. It's living in you right now, on lease, waiting on you to point it at something you've gone quiet about.",
        "And he that was dead came forth — bound hand and foot with graveclothes, his face still wrapped in a napkin, walking blind and mummified out of a tomb because a word was stronger than a four-day decomposition. But notice the miracle doesn't end with Lazarus upright. Jesus' very next sentence is a job assignment for the people standing around: \"Loose him, and let him go.\" The resurrection was His to speak. The unwrapping was theirs to do. That is the whole doctrine of the church in one clause — God does what only God can do, and then He turns to the people standing closest to the miracle and says, now you go deal with the graveclothes. Somebody in your life got raised and is still walking around half-wrapped in the evidence of where they used to be, waiting on somebody who actually loves them to start pulling at the linen instead of just marveling from a safe distance at the fact that they're breathing again.",
        "So carry all three pieces out of Bethany. Carry Martha's honesty, which argued with God on the road and believed Him anyway in the very same breath. Carry Mary's weeping, which Jesus never once treated as evidence of weak faith. And carry the stone, rolled away not because the body had somehow gotten less dead, but because somebody finally obeyed the instruction before the miracle instead of after it. Whatever you've been quietly calling finished, stop calling it that. Go stand at the mouth of it, say its name out loud like you expect an answer, and start rolling away whatever stone you've been using as an excuse not to find out. He is still the resurrection. He is still the life. And He is still calling dead things by name. In Jesus' name, amen."
      ]
    },
    {
      slug: "is-it-well",
      poster: "/assets/posters/study/is-it-well.jpg",
      posterAlt: "Bible study poster: the Shunammite woman rides a donkey through a golden wheat field at dusk toward the silhouette of Mount Carmel, a single lamp glowing in the little hillside chamber she once built. Is It Well?, 2 Kings 4.",
      title: "Is It Well?",
      verses: [
        { ref: "2 Kings 4:14-17", text: "And he said, What then is to be done for her? And Gehazi answered, Verily she hath no child, and her husband is old. And he said, Call her. And when he had called her, she stood in the door. And he said, About this season, according to the time of life, thou shalt embrace a son. And she said, Nay, my lord, thou man of God, do not lie unto thine handmaid. And the woman conceived, and bare a son at that season that Elisha had said unto her, according to the time of life." },
        { ref: "2 Kings 4:25-28", text: "So she went and came unto the man of God to mount Carmel. And it came to pass, when the man of God saw her afar off, that he said to Gehazi his servant, Behold, yonder is that Shunammite: Run now, I pray thee, to meet her, and say unto her, Is it well with thee? is it well with thy husband? is it well with the child? And she answered, It is well. And when she came to the man of God to the hill, she caught him by the feet: but Gehazi came near to thrust her away. And the man of God said, Let her alone; for her soul is vexed within her: and the LORD hath hid it from me, and hath not told me. Then she said, Did I desire a son of my lord? did I not say, Do not deceive me?" },
        { ref: "Hebrews 11:35", text: "Women received their dead raised to life again: and others were tortured, not accepting deliverance; that they might obtain a better resurrection:" }
      ],
      date: "November 10, 2026",
      excerpt: "She told the servant 'It is well' with her dead son on the prophet's bed behind her — not because she was lying, but because she'd already decided exactly who was getting the whole truth.",
      body: [
        "Start with the kind of story Scripture almost never gives space to — not a battle, not a plague, not a king falling off his throne, just a woman in Shunem who notices a traveling preacher passing through her town on a regular circuit and decides, on her own initiative, to do something about it. Twice in two verses the text calls her \"a great woman,\" and before you picture a towering figure in flowing robes, know that the Hebrew is closer to \"a woman of substance\" — she had land, she had means, she had a household that ran without her having to beg anyone for anything. And what does a woman of substance do with all of that? She builds a room. Not a monument, not a donation with her name engraved on a plaque in the synagogue lobby — a little chamber on the wall, furnished with nothing more than a bed, a table, a stool, and a candlestick, for a prophet who never asked her for a thing. She saw a need nobody told her was there, and she met it before it became an emergency. That is the whole definition of discernment, and most of us never get the credit for the crises we quietly prevent.",
        "Elisha notices, because Elisha always notices, and he does what powerful people rarely do when someone has served them well for free — he asks what he can do back. Through Gehazi he offers her access: a word to the king, a word to the general, real currency in a world where connections were everything. And she turns it down flat. \"I dwell among mine own people.\" Translation: I'm not angling for anything, I don't need a favor cashed in, I built you a room because you needed one, not because I was investing in you. I want you to sit with how rare that is, because most generosity in this life comes with a hidden invoice attached, due the moment the giver needs something back. Hers didn't. Which is exactly why what happens next lands as pure gift and not as payback for services rendered — because she never asked for a son. Gehazi is the one who brings it up: \"she hath no child, and her husband is old.\" She didn't put that need on the table. God noticed what she never mentioned.",
        "So Elisha makes her a promise she never requested: \"about this season, according to the time of life, thou shalt embrace a son.\" And here's where this woman stops being a flannel-graph saint and becomes somebody you actually recognize — she doesn't fall down in grateful tears. She pushes back. \"Nay, my lord, thou man of God, do not lie unto thine handmaid.\" That is not unbelief. That is a woman who has made peace with a closed door and is not interested in having it cracked open just far enough to slam shut again later. Barrenness in that world was a daily, public grief, and she had clearly stopped bidding for a miracle years earlier, for her own protection. If you have ever flinched at a promise because the last one cost you more than it gave back, you are standing exactly where she stood. God didn't rebuke her caution. He simply did it anyway, on schedule, exactly as spoken, and let the boy's own existence answer the argument.",
        "Now here's the part preachers like to rush past on the way to the miracle, and I refuse to rush past it, because the pain is the point. The boy grows. He's old enough to walk out to his father in the harvest field — a normal, ordinary, nothing-is-wrong kind of morning. And then, with no warning the text bothers to explain, he grabs his head and says the only two words anyone remembers him saying in the whole chapter: \"My head, my head.\" A servant carries him to his mother. He sits on her knees. By noon, he is dead. I want you to feel the whiplash of that paragraph the way she felt it in real time — the promise she'd been afraid to trust, fulfilled exactly as spoken, and then, years later, apparently cancelled in a single morning for no stated reason at all. If you have ever received the thing you prayed for and then watched it get ripped back out of your hands before you understood why, you are not reading a story that happened to someone else. You are reading your own Tuesday with different names attached.",
        "Watch what she does, because this is where the sermon actually starts. She doesn't scream. She doesn't summon the neighbors. She carries her dead son up the stairs, lays him on the very bed she built for the prophet with her own hands years earlier — the chamber she furnished before she ever needed anything from the man who'd sleep in it — shuts the door, and goes to get a donkey. When her husband, confused, asks why she's suddenly riding out on a random weekday, she gives him four words that could mean anything: \"It shall be well.\" Then she tells the servant driving the donkey, \"slack not thy riding for me, except I bid thee\" — in other words, do not slow down for my comfort, I didn't come out here to take it easy. That is a woman managing a catastrophe with both hands while telling absolutely no one the full truth of what's happening, because she has already decided exactly one person is getting the whole story, and it isn't her husband and it isn't the help.",
        "Elisha spots her coming from a distance and sends Gehazi ahead with the obvious question: \"Is it well with thee? is it well with thy husband? is it well with the child?\" And she gives him the same four words again — \"It is well.\" Now, don't you dare read that as a lie, and don't you dare read it as denial either, because those are not the same thing and this story is the clearest place in all of Scripture to learn the difference. Denial is pretending the body isn't on the bed. She knows exactly what's on the bed. This is something else — a woman who has decided that Gehazi, a servant with no authority to fix anything, is not the person this particular truth belongs to. She is not managing her image. She is managing her access. Some of you have been bleeding out in front of people who could offer you sympathy but could never offer you a solution, and you've worn yourself out trying to make them understand the depth of it. She skips that entirely. \"It is well\" is not what she tells people who can't help. It's what she says on her way to the one who can.",
        "And then she reaches Elisha, and everything changes. She falls at his feet — not a polite greeting, a full collapse — and when Gehazi moves to push her off, the prophet stops him cold: \"Let her alone; for her soul is vexed within her.\" And here, finally, in front of the one man in the story who can actually do something about it, the composed woman disappears and the furious, grieving mother says exactly what's been sitting in her chest the whole ride: \"Did I desire a son of my lord? did I not say, Do not deceive me?\" That is not a woman thanking God for a miracle. That is a woman all but accusing the prophet of setting her up — I told you not to get my hopes up, and you did it anyway, and now look. Here's my real question for you today: who is your Gehazi, and who is your Elisha? Because you need both answers ready — the composed \"it is well\" for the people who were never going to be able to fix it anyway, and the raw, unfiltered, borderline-accusatory honesty you owe to the only One who actually can. God can handle your \"did I desire this\" far better than He can handle you performing peace in front of Him that you don't actually have.",
        "So Elisha goes up, shuts the door — just the two of them and the body, no audience, no spectacle — and stretches himself out over the child, once, and the flesh is still cold. He gets up, walks the house, and does it again. This time the boy sneezes seven times and opens his eyes. Not a slow recovery. Not a fever breaking. A dead child, alive, in the same room where his mother once laid a bed, a table, a stool, and a candlestick for a man she didn't know would one day need that room to do exactly this. The writer of Hebrews, centuries later, reaches all the way back into stories like this one and writes, without naming her, \"women received their dead raised to life again.\" She never gets a name in that verse. She barely gets one in her own chapter — \"that Shunammite\" is as specific as it gets. And yet she is permanently enshrined in the New Testament's own hall of faith, uncredited, unnamed, and absolutely included.",
        "So carry both halves of her out of this chapter, because you'll need both before the year is over. There will be people in your life who only deserve the composed answer — \"it is well\" — not because you're lying to them, but because the full weight of what you're carrying was never theirs to hold, and handing it to them wouldn't move you one inch closer to your miracle. And there will be exactly one door you need to walk through, fall down in front of, and tell the unfiltered truth — did I desire this, did I not say don't deceive me, here is exactly how vexed my soul actually is. God is not asking you to perform peace for Him. He already knows what's on the bed. He's simply waiting for you to stop managing your image with Him and start managing your access to Him instead. Go find your mountain. Go find the One who can actually raise what's dead in your life. And when you get there, tell Him everything. In Jesus' name, amen."
      ]
    },
    {
      slug: "for-such-a-time-as-this",
      poster: "/assets/posters/study/for-such-a-time-as-this.jpg",
      posterAlt: "Bible study poster: Queen Esther in royal violet stands silhouetted before the golden pillars and torchlit throne hall of Persia, the king's scepter extended toward her from the dark. For Such a Time as This, Esther 4.",
      title: "For Such a Time as This",
      verses: [
        { ref: "Esther 4:13-14", text: "Then Mordecai commanded to answer Esther, Return this answer unto Esther, Think not with thyself that thou shalt escape in this manner. For if thou altogether holdest thy peace at this time, then shall there enlargement and deliverance arise to the Jews from another place; but thou and thy father's house shall be destroyed: and who knoweth whether thou art come to the kingdom for such a time as this?" },
        { ref: "Esther 4:15-16", text: "Then Esther bade them return Mordecai this answer, Go, gather together all the Jews that are present in Shushan, and fast ye for me, and neither eat nor drink three days, night or day: I also and my maidens will fast likewise; and so will I go in unto the king, which is not according to the law: and if I perish, I perish." },
        { ref: "Genesis 50:19-20", text: "And Joseph said unto them, Fear not: for am I in the place of God? But as for you, ye thought evil against me; but God meant it unto good, to bring to pass, as it is this day, to save much people alive." }
      ],
      date: "November 9, 2026",
      excerpt: "Esther didn't apply for the crown and she didn't apply for the crisis either — but Mordecai's question finds her anyway: who says you got the palace for a reason smaller than this?",
      body: [
        "Let's get the backstory straight, because it's funnier and darker than the flannel-board version. Esther is an orphaned Jewish girl in Persia who gets swept into what the text politely calls a search for a new queen and what it actually was — a kingdom-wide beauty pageant run by a king who'd just exiled his last wife for refusing to be a party trick. Esther didn't campaign for this. She didn't network her way into the palace. She got picked, she got the job, and for the first several chapters of her own book, she's basically furniture with excellent taste — present, decorative, and apparently irrelevant to the plot. Then her cousin Mordecai refuses to bow to a palace official named Haman, and here's where the whole book turns on something almost embarrassingly small: one man's bruised ego becomes an empire's foreign policy. Haman doesn't just want Mordecai dead. He gets the king to sign, sealed and unchangeable under Persian law, an order to exterminate every Jew in the empire on a single day. Over a bow. I need you to sit with how petty that is, because it's the same pettiness that's been wrecking households and nations since Cain — somebody's wounded pride finds a lever big enough to crush people who never even knew they'd offended him.",
        "Mordecai hears the decree and does the only thing he can do from outside the palace walls — he sends word to Esther, and the word he sends is not comforting. \"Think not with thyself that thou shalt escape in this manner.\" Translation: your crown will not save you from this edict; your silk robes are not a force field. Then he says something that should wreck every inflated sense of self-importance any of us have ever carried into a crisis: \"if thou altogether holdest thy peace at this time, then shall there enlargement and deliverance arise to the Jews from another place.\" Read that slowly. Mordecai is telling the queen of Persia, to her face, that God's rescue plan does not require her signature. If she sits this one out, deliverance comes anyway — from somewhere else, through somebody else. That is not an insult. That is theology. God's purposes were never hostage to any one person's cooperation, Esther included, you included.",
        "And then the line that gives this whole study its name, and it is worth noticing that it arrives as a question, not a guarantee: \"who knoweth whether thou art come to the kingdom for such a time as this?\" Mordecai doesn't say \"I know.\" He says who knows — which means even he's reading the situation backward, piecing together a providence he can't fully prove, the same way you and I usually have to. Here's what I want you to catch: nobody in Esther chapter two, when a young woman was being selected for her looks by a pagan king, was writing in the margin \"this is for the genocide she's going to stop in chapter four.\" The positioning happened in silence, years before the crisis it was actually for, and nobody — not Esther, not Mordecai, not the king himself — had a clue what it was building toward until the building was already finished.",
        "Here's my real question for you today: what door did you walk through years ago that felt completely unconnected to anything — a job you took because you needed rent money, a city you moved to for someone who isn't even in your life anymore, a skill you picked up almost by accident — that might not have been random at all? You don't need Mordecai's whole speech. You just need his question. Who knows whether you came to wherever you are right now for such a time as this?",
        "Now watch what Esther does with the question, because this is the part we rush past to get to the brave bit, and it's actually the most instructive part of the whole chapter. She does not march on the throne room that afternoon on raw adrenaline. She calls a fast — three days, no food, no water, night or day, herself and her maidens both — before she ever puts on the royal apparel and walks toward the inner court. Courage in this book is not a feeling she worked herself up into. It's a posture she prepared for. If you are waiting to feel brave enough before you obey the hard thing in front of you, Esther just handed you a better plan: fast first, feel later, obey regardless.",
        "Then the sentence that's been quoted on a thousand bookmarks and understood by maybe a tenth of the people who've cross-stitched it: \"so will I go in unto the king, which is not according to the law: and if I perish, I perish.\" Don't flatten that into a shrug. Approaching the Persian king uninvited was not against etiquette — it was a capital offense, full stop, with one exception: if he raised his scepter toward you before the guards reached you, you lived. Esther is not saying \"whatever happens, happens.\" She is saying \"I know exactly what the law says this costs, I am going anyway, and I am naming the price out loud before I pay it.\" That's not fatalism. That's the most clear-eyed courage in the whole Old Testament, and it was purchased with a fast, not a feeling.",
        "And here's where I want to put Joseph right next to her, because Scripture handed you this same doctrine once already, generations earlier, wearing completely different clothes. Joseph's brothers didn't draft a royal decree — they just sold their own flesh and blood into slavery and told their father he was dead. Decades later, standing in front of the very brothers who did it, with Egypt's power in his hand and every reason for revenge available to him, Joseph says the sentence that is the hinge of his entire story: \"ye thought evil against me; but God meant it unto good, to bring to pass, as it is this day, to save much people alive.\" Same word doing the same work in both stories — meant, as in planned, as in positioned, long before the people involved had any idea what they were walking into. Haman's gallows and the brothers' pit; a pagan king's scepter and a slave-trader's caravan — different centuries, different villains, same hidden Hand underneath both of them, turning what evil men meant for harm into exactly what God had already meant for rescue.",
        "I also want you to notice what the book of Esther does not do, because it's almost stranger than what it does. God's name is never once mentioned in the entire book — not once, in ten chapters, which makes it unique in all of Scripture. And yet no honest reader finishes Esther thinking God was absent from it. He's everywhere in that book and credited nowhere in it, which might be the whole point: providence doesn't need its name in the text to be running the text. Some of the most decisive movements of God in your own life are probably happening the exact same way right now — unsigned, uncredited, utterly real.",
        "So here is the full weight of it, and I need you to carry all of it, not just the inspiring half. Mordecai told her plainly: she was not indispensable — God's plan would find another way if she refused. He also told her plainly: she was not safe — her palace and her crown would not shield her from a decree with her people's name on it. Most of us want one of those truths without the other. We want to feel essential without ever paying what essential costs, or we want safety without ever being asked to risk anything for anyone else. Esther got neither comfort. She got a fast, a decision, and a door marked death with a scepter maybe, maybe not, waiting on the other side of it. And she walked through it anyway.",
        "So let me ask you plainly, the way Mordecai asked her: who knows whether you came to the place you're standing right now — that job, that city, that relationship, that platform, that pain — for such a time as this? You may not find out for years. Esther didn't know in chapter two what chapter four would ask of her. But when the moment finally does name itself, when the decree is sealed and somebody has to go in and it's clearly you, don't you dare spend that hour arguing about whether you're ready. Fast if you need to. Decide what it will cost and say it out loud like Esther did. Then go in. The God who positioned Joseph in a prison to save a nation and positioned an orphan girl in a palace to save a people is still in the business of positioning people exactly where the crisis will eventually need them to already be standing. He positioned you somewhere too. In Jesus' name, amen."
      ]
    },
    {
      slug: "too-many-to-win-with",
    poster: "/assets/posters/study/too-many-to-win-with.jpg",
    posterAlt: "Bible study poster: Gideon raises a ram's horn on a moonlit ridge as a thin line of torch-bearers faces the endless tents of Midian. Too many to win with, Judges 6-7.",
      title: "Too Many to Win With",
      verses: [
        { ref: "Judges 6:11-16", text: "And there came an angel of the LORD, and sat under an oak which was in Ophrah, that pertained unto Joash the Abiezrite: and his son Gideon threshed wheat by it, to hide it from the Midianites. And the angel of the LORD appeared unto him, and said unto him, The LORD is with thee, thou mighty man of valour. And Gideon said unto him, Oh my Lord, if the LORD be with us, why then is all this befallen us? and where be all his miracles which our fathers told us of, saying, Did not the LORD bring us up from Egypt? but now the LORD hath forsaken us, and delivered us into the hands of the Midianites. And the LORD looked upon him, and said, Go in this thy might, and thou shalt save Israel from the hand of the Midianites: have not I sent thee? And he said unto him, Oh my Lord, wherewith shall I save Israel? behold, my family is poor, and I am the least in my father's house. And the LORD said unto him, Surely I will be with thee, and thou shalt smite the Midianites as one man." },
        { ref: "Judges 7:2-3, 7", text: "And the LORD said unto Gideon, The people that are with thee are too many for me to give the Midianites into their hands, lest Israel vaunt themselves against me, saying, Mine own hand hath saved me. Now therefore go to, proclaim in the ears of the people, saying, Whosoever is fearful and afraid, let him return and depart early from mount Gilead. And there returned of the people twenty and two thousand; and there remained ten thousand... And the LORD said unto Gideon, By the three hundred men that lapped will I save you, and deliver the Midianites into thine hand: and let all the other people go every man unto his place." },
        { ref: "1 Corinthians 1:27-29", text: "But God hath chosen the foolish things of the world to confound the wise; and God hath chosen the weak things of the world to confound the things which are mighty; And base things of the world, and things which are despised, hath God chosen, yea, and things which are not, to bring to nought things that are: That no flesh should glory in his presence." }
      ],
      date: "November 8, 2026",
      excerpt: "Gideon mustered thirty-two thousand men against an army he had no business beating, and God's response was to send most of them home — because the win he had planned was never supposed to be explainable by the math.",
      body: [
        "Start where the angel finds him, because the staging of this scene is the whole sermon before anyone says a word. Gideon isn't on a hilltop. He isn't in a war council. He is threshing wheat inside a winepress — not because that's where you normally thresh wheat, but because the Midianites had been raiding Israel's harvests for seven straight years, and the only way an Israelite farmer could keep his own grain was to process it somewhere a raiding party wouldn't think to look. Picture that for a second: a man hiding his own food on his own land from people who had no legal claim to either. That is not a nation under attack. That is a nation that has quietly accepted terror as the weather. And it's into that exact scene — not a throne room, a winepress — that the angel of the LORD sits down under an oak and says the single most overstated sentence in the chapter: \"The LORD is with thee, thou mighty man of valour.\"",
        "I want you to notice that God did not wait for Gideon to become that before He called him that. Mighty man of valour is not a performance review. It's an announcement, made to a man who is, at that literal moment, hiding grain in a wine vat so Midianite bandits won't steal his dinner. This is how God talks all through Scripture — He names Abram \"father of many nations\" while the man is still childless, He calls Simon \"Peter, the rock\" while he's still the one about to deny Him three times in one night, and here He calls a frightened farmer a mighty man of valour while said farmer is, quite literally, hiding. The title was never a report on who Gideon currently was. It was a description of who he was being summoned to become.",
        "And Gideon, to his enormous credit, doesn't play along. \"Oh my Lord, if the LORD be with us, why then is all this befallen us? ...the LORD hath forsaken us, and delivered us into the hands of the Midianites.\" That is not worship. That is a man filing a complaint with the one Being he thinks is responsible for his misery, and God's response is almost shocking in how little it engages the theology of the complaint. He doesn't answer the \"why\" at all. He doesn't produce a tidy explanation for seven years of Midianite terror. He simply says, \"Go in this thy might, and thou shalt save Israel from the hand of the Midianites: have not I sent thee?\" Notice that: the sending comes before the explaining, and in this story — as in most of yours — the explaining never actually comes.",
        "Gideon tries one more door. \"My family is poor, and I am the least in my father's house.\" And here's what I need you to catch, because we tend to read this as false modesty, and it almost certainly wasn't. Gideon was likely telling the truth. Smallest clan, least significant son, no army, no rank, no resume. And God doesn't dispute a single fact in that sentence. He doesn't say \"that's not true, you're actually quite impressive.\" He says, \"Surely I will be with thee, and thou shalt smite the Midianites as one man.\" The promise doesn't erase the resume. It simply makes the resume irrelevant to the outcome. Here's my real question for you today: what's the honest, accurate, perfectly true sentence about your own smallness that you've been treating as a disqualification, when God has never once asked you to argue it away — only to go, with it still true, because He said so?",
        "Now fast-forward past the fleece, past the dew, past the trumpet call that somehow gathers thirty-two thousand men willing to follow this reluctant farmer into a fight against a Midianite host numbering well over a hundred thousand. On paper, Israel is already hopelessly outnumbered, and you would expect God's next move to be reinforcements. Instead, He says the one sentence no general in human history has ever said on purpose: \"The people that are with thee are too many for me to give the Midianites into their hands, lest Israel vaunt themselves against me, saying, Mine own hand hath saved me.\" Read that again slowly, because it rewires how you think about your own shortage. God was not worried that thirty-two thousand wasn't enough to win. He was worried that thirty-two thousand was enough to let Israel believe they'd done it themselves.",
        "So He cuts the army twice, and the second cut is almost comedic in how small the test is. First, whoever is afraid can go home — twenty-two thousand leave on the spot, which tells you something sobering about how much fear was actually in that camp to begin with. Ten thousand remain. Still too many. So God invents a test with no moral content whatsoever: take them to the water, and watch how they drink. The ones who kneel all the way down, face in the stream, get sent home. The ones who stay upright, scoop the water in a cupped hand, and lap it like a dog while keeping their eyes on the horizon — those three hundred stay. This was never a worthiness contest. It was a filter for readiness, not righteousness, and God used something as unspiritual as table manners at a riverbank to select the army He was about to use to make Himself famous.",
        "Three hundred men. Against well over a hundred thousand. And Paul, writing centuries later with zero reference to Gideon, hands you the doctrine this whole story was rehearsing: \"God hath chosen the foolish things of the world to confound the wise; and God hath chosen the weak things of the world to confound the things which are mighty... that no flesh should glory in his presence.\" Put Judges and Corinthians side by side and you stop seeing Gideon's three hundred as a tactical oddity. You see it as God's preferred method, the same one He'd use again at a cross that looked like defeat to everybody watching it happen in real time. He does not merely tolerate working with too little. He engineers it on purpose, specifically so the glory has nowhere else to land but on Him.",
        "So let me put the question to you plainly, because I think some of you reading this have spent months grieving a reduction you assumed was neglect. Fewer hands than you prayed for. Fewer resources than the assignment seems to require. A team, a bank account, a support system that got smaller right when you needed it biggest. Here's my real question for you today: what if that wasn't abandonment — what if that was the water test? What if the Lord has already trimmed your army down to the three hundred who'll actually stay alert when the trumpet sounds, precisely so that when the walls fall and the breakthrough comes, nobody in your life gets to say \"look what you built\" instead of \"look what God did\"?",
        "You don't have to feel like a mighty man of valour before you move like one. Gideon didn't. He argued, he questioned, he asked for a sign, and God kept calling him by the name he hadn't earned yet until he grew into it one obedience at a time. So go in this thy might — the might He already said was on you, not the might you're still waiting to feel. Stop counting the hands you don't have and start trusting the One who already told you have not I sent thee. Three hundred lappers took down an army that thirty-two thousand frightened men never could have, because the win was never about the number. It was always, only, about whose hand gets the glory when the enemy finally runs. Let it be His. In Jesus' name, amen."
      ]
    },
    {
      slug: "the-leper-who-almost-walked-away",
      title: "The Leper Who Almost Walked Away",
      verses: [
        { ref: "2 Kings 5:9-14", text: "So Naaman came with his horses and with his chariot, and stood at the door of the house of Elisha. And Elisha sent a messenger unto him, saying, Go and wash in Jordan seven times, and thy flesh shall come again to thee, and thou shalt be clean. But Naaman was wroth, and went away, and said, Behold, I thought, He will surely come out to me, and stand, and call on the name of the LORD his God, and strike his hand over the place, and recover the leper. Are not Abana and Pharpar, rivers of Damascus, better than all the waters of Israel? may I not wash in them, and be clean? So he turned and went away in a rage. And his servants came near, and spake unto him, and said, My father, if the prophet had bid thee do some great thing, wouldest thou not have done it? how much rather then, when he saith to thee, Wash, and be clean? Then went he down, and dipped himself seven times in Jordan, according to the saying of the man of God: and his flesh came again like unto the flesh of a little child, and he was clean." },
        { ref: "Luke 4:27", text: "And many lepers were in Israel in the time of Eliseus the prophet; and none of them was cleansed, saving Naaman the Syrian." },
        { ref: "James 4:6", text: "But he giveth more grace unto the humble. Wherefore he saith, God resisteth the proud, but giveth grace unto the humble." }
      ],
      date: "November 7, 2026",
      excerpt: "Naaman showed up with a king's letter, a fortune in silver, and a battle plan for his own miracle — and the only prescription that could actually heal him was the one thing none of it could buy: humility enough to get wet in a river he thought was beneath him.",
      body: [
        "Read the first verse of 2 Kings 5 slowly, because it is one sentence doing the work of an entire character study. Naaman: captain of the host of the king of Syria, a great man with his master, honourable, the man through whom the LORD — the God of Israel, not of Syria — had actually given Syria deliverance. Decorated. Respected. Used by heaven itself to win a war, without even knowing it. Four clauses of resume, each one more impressive than the last. And then verse one ends with five words that cancel the whole paragraph: \"but he was a leper.\" Scripture builds you a palace and then shows you the crack running through the foundation in the very same breath. That's not an accident. That's the whole sermon, if you let it be.",
        "Now watch who actually starts his healing, because this is where the story gets almost comedic. Not a king. Not a general. Not a prophet with a press release. A little Israelite slave girl, captured in some forgotten raid, serving in Naaman's own house, who mentions to her mistress that there's a prophet in Samaria who could help. We don't get her name. We never do. And I want you to sit with that for a second: the most decorated soldier in Syria gets his life-or-death lead from the one person in the house nobody thought to write down. God has a long, consistent habit of routing the most important news in the Bible through the most overlooked person in the room. If you've ever felt like the forgotten one in somebody else's story, read the room again — you might be standing exactly where Naaman's deliverance started.",
        "What follows is a small masterclass in missing the point at every level of government before it even gets to the man who needed help. The king of Syria writes a letter straight to the king of Israel, because kings assume healing runs through palaces. The king of Israel reads it, tears his clothes, and assumes it's a trap, because kings assume everything is politics. Elisha hears about the panic and sends one line cutting through all of it: let him come to me, and he shall know there is a prophet in Israel. No committee. No summit. Just an address.",
        "So Naaman shows up — and he shows up like a man who has clearly rehearsed this moment. Horses. A chariot. An entourage long enough to be its own parade. He has brought the full weight of his office to the door of a prophet's house, expecting the moment to match the machinery he arrived in. And Elisha doesn't even come outside. He sends a messenger with one sentence: go wash in Jordan seven times, and thy flesh shall come again to thee, and thou shalt be clean. That's it. No ceremony. No audience with the man of God. A four-word prescription delivered by somebody else, for a disease that had been eating this man alive for years.",
        "Naaman is furious, and I need you to notice that his fury makes perfect sense on paper. \"I thought he would surely come out to me, and stand, and call on the name of the LORD his God, and strike his hand over the place.\" He had already written the script for his own miracle — the staging, the gestures, the dignity of the moment — and God didn't read it. Then he reaches for the argument that sounds the most reasonable of all: \"Are not Abana and Pharpar, rivers of Damascus, better than all the waters of Israel?\" And honestly — they probably were. Cleaner, more famous, more befitting a man of his rank. This is the part that should unsettle you: Naaman's pride didn't show up wearing a crown and shouting. It showed up holding a perfectly sensible geography lesson. That is how pride almost always travels — not as arrogance you can spot a mile off, but as an objection so reasonable you'd nod along if you weren't the one it was protecting.",
        "And here is the turning point of the entire chapter, spoken again by people history didn't bother to name: his own servants. \"My father, if the prophet had bid thee do some great thing, wouldest thou not have done it? how much rather then, when he saith to thee, Wash, and be clean?\" Let that question sit where it belongs, right in your own chest. Naaman would have marched across a desert for a great thing. He would have fought a battle, paid a fortune, performed a ritual with weight and theater to it — anything that let him keep his dignity while earning his miracle. What nearly cost him his healing wasn't the difficulty of the instruction. It was the insult of its simplicity. Here's my real question for you today: what is the small, undignified, beneath-your-resume obedience you've been arguing with — not because it's hard, but because it feels too small for someone like you?",
        "He goes down. He dips himself in the Jordan — not once, not a respectable two or three and call it done, but seven full times, finishing an instruction he never stopped thinking was beneath him, right up until the moment it worked. \"And his flesh came again like unto the flesh of a little child, and he was clean.\" Not scarred over. Not merely arrested. Made new, the way skin is new on a child who hasn't lived long enough to be marked by anything yet. That's what was waiting on the other side of the river he almost refused to enter.",
        "Centuries later, Jesus stands up in His own hometown synagogue in Nazareth and reaches back for this exact story, on purpose, knowing exactly what it would do to the room. \"Many lepers were in Israel in the time of Eliseus the prophet; and none of them was cleansed, saving Naaman the Syrian.\" Read what He's actually saying: an entire nation of lepers with every covenant right to that prophet, and the one who got healed was the outsider — the Syrian, the enemy general, the man with no birthright claim on Israel's God at all. His hometown crowd was so offended by the implication that they tried to throw Him off a cliff before He finished the sermon. Grace, apparently, has always made entitled people furious. It wasn't proximity to the prophet that healed Naaman. It wasn't his nationality, his rank, or his resume. It was a humility his own servants had to talk him into.",
        "Which is exactly the doctrine James hands you centuries after that, plainly, with no parable required: \"God resisteth the proud, but giveth grace unto the humble.\" Put Naaman's river, Jesus' sermon, and James's sentence side by side and you don't get three separate stories — you get one pattern God keeps repeating because we keep needing it repeated. So don't you dare let a reasonable-sounding objection talk you out of a plain instruction. Don't wait for the great thing when the small thing is the one that's actually prescribed. Go find your Jordan — the simple obedience you've decided is too undignified for someone with your history — and get in anyway. Dip seven times if that's what it takes. Your healing was never on the far side of a miracle big enough to match your resume. It was on the far side of your humility the whole time. In Jesus' name, amen."
      ]
    },
    {
      slug: "the-prophet-under-the-juniper-tree",
      title: "The Prophet Under the Juniper Tree",
      verses: [
        { ref: "1 Kings 19:3-5", text: "And when he saw that, he arose, and went for his life, and came to Beersheba, which belongeth to Judah, and left his servant there. But he himself went a day's journey into the wilderness, and came and sat down under a juniper tree: and he requested for himself that he might die; and said, It is enough; now, O LORD, take away my life; for I am not better than my fathers. And as he lay and slept under a juniper tree, behold, then an angel touched him, and said unto him, Arise and eat." },
        { ref: "1 Kings 19:9-13", text: "And he came thither unto a cave, and lodged there; and, behold, the word of the LORD came to him, and he said unto him, What doest thou here, Elijah? And he said, I have been very jealous for the LORD God of hosts: for the children of Israel have forsaken thy covenant, thrown down thine altars, and slain thy prophets with the sword; and I, even I only, am left; and they seek my life, to take it away. And he said, Go forth, and stand upon the mount before the LORD. And, behold, the LORD passed by, and a great and strong wind rent the mountains, and brake in pieces the rocks before the LORD; but the LORD was not in the wind: and after the wind an earthquake; but the LORD was not in the earthquake: And after the earthquake a fire; but the LORD was not in the fire: and after the fire a still small voice." },
        { ref: "James 5:17", text: "Elias was a man subject to like passions as we are, and he prayed earnestly that it might not rain: and it rained not on the earth by the space of three years and six months." }
      ],
      date: "November 6, 2026",
      excerpt: "The man who called fire down from heaven on Mount Carmel is, one chapter later, hiding under a bush and begging God to let him die — and God's first move isn't a sermon. It's breakfast.",
      body: [
        "Keep your finger on the chapter break, because it's doing more work than almost any chapter break in the whole Bible. In 1 Kings 18, Elijah stands alone against four hundred and fifty prophets of Baal, calls fire down out of an empty sky in front of the entire nation, and wins so completely that the people fall on their faces chanting the name of the true God. In 1 Kings 19 — the very next chapter, not the next decade — this same man gets one letter from one angry queen and runs for his life into the wilderness. Same prophet. Same anointing. Same God. Twenty-four hours, and he goes from calling down fire to begging God to put him out of his misery under a shrub. If you've ever been baffled by how fast you can go from a mountaintop to a pit, Elijah got there first, and Scripture didn't edit it out.",
        "Notice what's actually chasing him, because it's almost comically small compared to what he'd just survived. He didn't run from four hundred and fifty armed prophets. He didn't run when the whole nation watched to see if the fire would fall. He ran from Jezebel's words — a threat on paper, not a blade in his back. That's the part nobody warns you about after a win: the fight doesn't always get you. The adrenaline crash after the fight does. Carmel cost him everything he had, and he had nothing left in the tank to meet the very next thing life threw at him, even though that thing was smaller than what he'd already beaten. Victory doesn't make you unbreakable. Sometimes it just spends the last of what was holding you together.",
        "\"It is enough; now, O LORD, take away my life; for I am not better than my fathers.\" Sit with how honest that is. This is not a man performing piety for an audience. There's no audience left — he's alone under a bush in the wilderness, as far from Carmel's crowd as a man can get, and this is the sentence he actually says when nobody's watching. I bring this up because we've built a culture around our prophets, pastors, and worship leaders where the version of them we're allowed to see is the Carmel version — fire, boldness, four hundred and fifty to zero. Scripture hands you the juniper tree version in the very next breath, on purpose, because God was never trying to protect Elijah's highlight reel. He was trying to show you the whole man.",
        "And look at what God does with that honesty — not a rebuke, not a sermon, not even a Bible verse. An angel touches him and says, \"Arise and eat.\" Then he sleeps again. Then the angel touches him a second time and says it again — eat, because the journey is too great for you. God doesn't open with theology here. He opens with breakfast. I say this gently, but I need somebody reading this to actually hear it: there is a kind of despair that a nap and a meal will do more for than your favorite worship song, and it is not unspiritual to say so. God made your body before He wrote the Psalms, and He is not embarrassed to minister to flesh and blood before He ever gets to the sermon.",
        "Only after he's fed, rested, and strengthened does God walk him up to Horeb and ask the question that's going to crack this whole story open: \"What doest thou here, Elijah?\" And Elijah's answer is worth memorizing, because it's a perfect specimen of what despair always sounds like: \"I have been very jealous for the LORD... and I, even I only, am left; and they seek my life, to take it away.\" I, even I only. That's not a report. That's a story he has been telling himself in the dark, and it is, provably, false — we'll get to the proof in a moment. Here's my real question for you today: what is the \"I, even I only\" line you've been rehearsing in your own wilderness, and have you ever once checked whether it's actually true, or just the loudest voice in an empty cave?",
        "Then comes the moment this whole passage is famous for, and it's worth asking why God stages it this way. Wind tears the mountain apart — not there. Earthquake splits the rock — not there. Fire — the exact weapon Elijah himself called down on Carmel, his own signature move — not there either. And after the fire, a still small voice. Let that land: the fire-prophet does not get fire this time. God will absolutely show up as fire when fire is what the moment calls for — ask the prophets of Baal. But He refuses to perform His greatest hit on command just because it worked last Tuesday. Sometimes the God who answered you with a spectacle is the same God who will answer you, in a different season, with a whisper — and if you only know how to recognize Him in the loud version, you will walk right past Him in the cave.",
        "God never argues with Elijah's self-pity. He corrects it with a fact Elijah didn't have: \"Yet I have left me seven thousand in Israel, all the men which have not bowed unto Baal.\" Not a pep talk. Information. The cure for despair's lie wasn't encouragement — it was data Elijah was simply never given, because he never asked, because despair doesn't go looking for evidence against itself. And then, in the same breath, God hands him a job: go anoint Hazael, go anoint Jehu, go anoint Elisha in your place. Not comfort. Commission. God's answer to a man who said \"take away my life\" was, essentially: not yet — you still have a successor to train.",
        "That last part is the detail I don't want you to rush past. Elijah's lowest, most suicidal, most self-pitying moment in the entire Bible is the exact moment God chooses to introduce Elisha — the man who will carry a double portion of this very prophet's spirit into the next generation. The breakdown wasn't a disqualification. It was the doorway to succession. God didn't wait for Elijah to feel strong again before producing fruit through him; He put the next move inside the very collapse Elijah thought was the end of his usefulness.",
        "Centuries later, James doesn't sand any of this down. He doesn't say \"Elijah, when he was strong.\" He says, \"Elias was a man subject to like passions as we are\" — and then immediately points to this same man's prayer life as proof that real prayer works, not for the superhuman, but for the ordinary and the fragile. The Holy Ghost had every opportunity to leave the juniper tree out of the record and hand you a cleaner hero. He left it in on purpose, and then had James lean on it as the headline example of effective prayer. Read that twice: your worst, most honest, most \"I, even I only\" moment is not evidence that you're disqualified from being used. It may be exactly the chapter God is about to turn into someone else's Elisha.",
        "So don't you dare stay under the bush pretending the tree is the whole story. Eat what He's set in front of you. Sleep if you need to sleep — twice, if that's what it takes. Then get up and walk to the mountain, and stop assuming the next move from God has to look like the last one. He may not come as fire this time. He may come as a whisper you'll miss entirely if you're still listening for thunder. Answer honestly when He asks what you're doing here. Receive the fact that corrects your story — you are not the only one left. And then go find your Elisha, because God is not finished with you; He is only changing how loud He plans to use you. In Jesus' name, amen."
      ]
    },
    {
      slug: "preach-to-your-own-soul",
      title: "Preach to Your Own Soul",
      verses: [
        { ref: "Habakkuk 3:17-19", text: "Although the fig tree shall not blossom, neither shall fruit be in the vines; the labour of the olive shall fail, and the fields shall yield no meat; the flock shall be cut off from the fold, and there shall be no herd in the stalls: Yet I will rejoice in the LORD, I will joy in the God of my salvation. The LORD God is my strength, and he will make my feet like hinds' feet, and he will make me to walk upon mine high places." },
        { ref: "Job 13:15", text: "Though he slay me, yet will I trust in him: but I will maintain mine own ways before him." },
        { ref: "Psalm 42:11", text: "Why art thou cast down, O my soul? and why art thou disquieted within me? hope thou in God: for I shall yet praise him, who is the health of my countenance, and my God." }
      ],
      date: "November 5, 2026",
      excerpt: "David didn't wait for his feelings to catch up to his faith — he turned around and preached to his own soul until they did. Here's the move to make on the day your own fig tree won't blossom.",
      body: [
        "Habakkuk is not a happy book for twenty-nine verses. The prophet spends two full chapters arguing with God about injustice, gets an answer he didn't love, and then, right when you'd expect the book to end on some kind of resolution, he does something nobody saw coming. He lists, item by item, the complete and total collapse of his economy. \"Although the fig tree shall not blossom, neither shall fruit be in the vines; the labour of the olive shall fail, and the fields shall yield no meat; the flock shall be cut off from the fold, and there shall be no herd in the stalls.\" Fruit, oil, grain, sheep, cattle — in an agrarian society, that is not a bad quarter. That is every single line of income going to zero in the same breath.",
        "And then, with no transition, no pivot sentence, no \"but here's the silver lining\" — just one word doing all the heavy lifting in the entire book: \"Yet I will rejoice in the LORD, I will joy in the God of my salvation.\" That \"yet\" is the hinge of Habakkuk. Not a hinge between bad news and good news — the bad news never gets reversed in this book. The fig tree doesn't blossom by verse nineteen. The hinge is between circumstance and response, and Habakkuk is showing you that those two things were never actually welded together the way you assumed.",
        "I need you to notice what Habakkuk does not do here, because it's the part we skip past to get to the inspirational bit. He does not pretend the fields are fine. He does not spiritualize the famine or tell you God's ways are mysterious and leave it there. He names every failing category specifically — tree, vine, olive, field, flock, herd — and only after he's looked straight at the full list does he say \"yet I will rejoice.\" This is not denial wearing a worship face. This is a man who separated the object of his joy from the state of his bank account, on purpose, in public, with the receipts still sitting right there on the table.",
        "Job takes the same move and pushes it somewhere even Habakkuk didn't have to go. Habakkuk's vines were empty. Job's whole life was gone — children, wealth, health, reputation — and his verdict wasn't delivered by circumstance, it was delivered by three friends who showed up with a theory: you must have sinned, or none of this would be happening. And Job, sitting in the wreckage of everything he owned and everyone he loved, says the single most unreasonable sentence in the whole book: \"Though he slay me, yet will I trust in him.\" Not though he bless me. Though he slay me. Job doesn't negotiate a better outcome before he commits to trust — he commits to trust with the worst outcome already on the table.",
        "Here's the part I find almost funny, in the way true things sometimes are: Job's friends needed a memo. They would not keep worshipping God until someone could explain the claim to their satisfaction — show the paperwork, justify the loss, make the math add up before they'd sign back on. We do the exact same thing. We want God's legal department to send us an itemized letter explaining precisely why the fig tree failed before we'll renew our subscription to trusting Him. Job never gets that letter. He never finds out, in his own lifetime, about the conversation in heaven that started all of it. And he trusts anyway — not because he understood, but because trust was never actually waiting on an explanation in the first place.",
        "Now watch what David does, because David gives you the actual mechanism, not just the conclusion. \"Why art thou cast down, O my soul? and why art thou disquieted within me?\" That is not a man describing his feelings to a journal. That is a man turning around and interrogating his own emotions like they just walked into his office uninvited. David doesn't ask his soul's permission to feel better. He asks his soul a question it has no good answer to, and then he issues it an order: \"hope thou in God.\" Not a suggestion. A command, aimed inward, at the one part of himself that was currently losing the argument.",
        "This is the piece most people never learn: your feelings are real, but they are not your government. They get a vote, not a veto. David was cast down — he said so himself, twice in one verse. He didn't pretend otherwise. But he refused to let the cast-down soul chair the meeting uncontested. He preached to it. He reminded it who it answers to. And by the end of the same psalm he's already saying \"I shall yet praise him\" — future tense, not because the feeling had caught up yet, but because he'd already decided it would.",
        "Put all three men in the same room and you'll see one move wearing three different coats. Habakkuk didn't wait for the vine to blossom before he decided to rejoice. Job didn't wait for an explanation before he decided to trust. David didn't wait for his feelings to settle before he decided to hope. In every case, the will moved first and the circumstance — or the feeling — was left to catch up later, sometimes much later, sometimes not at all in this life. That is the whole doctrine in one sentence: your rejoicing was never supposed to be a reaction. It was always meant to be a decision.",
        "So here's my real question for you today, and I want you to actually locate the answer instead of reading past it: what's your empty vine right now? What's the specific thing you've quietly decided you can't rejoice until it changes? And while you're thinking about that — whose explanation are you still waiting on, like Job's friends, before you'll let yourself trust God again? Because if you're waiting for the fields to yield before you'll praise the Lord of the fields, you may be waiting a long time, and the waiting will cost you more than the famine ever did.",
        "Go do what David did. Stop listening to your soul and start talking to it. Tell it what Habakkuk told his empty storehouse and what Job told his own grief: the LORD God is my strength, and he will make my feet like hinds' feet, and he will make me to walk upon mine high places — not around the hard place, not after the hard place, but upon it, standing, sure-footed, singing before the fig tree ever blossoms. Preach that to your own soul today until it believes you. In Jesus' name, amen."
      ]
    },
    {
      slug: "the-only-foundation-that-holds",
      title: "The Only Foundation That Holds",
      verses: [
        { ref: "Matthew 7:24-27", text: "Therefore whosoever heareth these sayings of mine, and doeth them, I will liken him unto a wise man, which built his house upon a rock: And the rain descended, and the floods came, and the winds blew, and beat upon that house; and it fell not: for it was founded upon a rock. And every one that heareth these sayings of mine, and doeth them not, shall be likened unto a foolish man, which built his house upon the sand: And the rain descended, and the floods came, and the winds blew, and beat upon that house; and it fell: and great was the fall of it." },
        { ref: "1 Corinthians 3:11", text: "For other foundation can no man lay than that is laid, which is Jesus Christ." },
        { ref: "Psalm 127:1", text: "Except the LORD build the house, they labour in vain that build it: except the LORD keep the city, the watchman waketh but in vain." }
      ],
      date: "November 4, 2026",
      excerpt: "Two men hear the exact same sermon. Build the exact same house. The only difference between them is what's underneath — and you can't see a foundation until the storm shows up to grade it.",
      body: [
        "Let's start with what both men in this parable have in common, because that's the part we skip past too fast. Both of them heard the sermon. Both of them built a house. Both of them, if you'd walked by on a sunny Tuesday, would have looked identical — same four walls, same roof, same front door, same Sunday testimony about how good the preaching was that week. Jesus isn't contrasting a believer and an unbeliever here. He's contrasting two people who both showed up, both said amen, and only one of them actually did anything about it.",
        "\"Whosoever heareth these sayings of mine, and doeth them\" — that's the wise man. \"Whosoever heareth these sayings of mine, and doeth them not\" — that's the fool. Read that twice, because Jesus did not say the wise man heard more sermons, took better notes, or had a stronger emotional reaction during worship. The entire gap between wise and foolish in this parable is one word: doeth. Not heareth. Doeth.",
        "Now here's the part that should make you a little uncomfortable, in the way a good sermon is supposed to: the sand is not a bad material because it's evil. Sand isn't sin. Sand is just... convenient. Sand is soft, easy to dig into, doesn't require any serious excavation before you can start building the parts people actually see. Nobody builds on sand because they're trying to fail. They build on sand because rock is harder to find and slower to dig into, and the house goes up faster the other way.",
        "That's the whole temptation of the Christian life in one image. Rock-foundation obedience is slow. It means actually forgiving before you feel like it. Actually tithing before the math makes sense. Actually telling the truth when a smaller lie would move things along faster. Sand-foundation religion skips the digging and gets straight to decorating — and for a long season, on a sunny day, you genuinely cannot tell the two houses apart.",
        "Then comes the only part of the parable that actually tests anything: \"the rain descended, and the floods came, and the winds blew, and beat upon that house.\" Notice Jesus describes the exact same storm hitting both houses. Not a harder storm for the foolish man and a gentler one for the wise. Same rain. Same flood. Same wind. The storm was never the variable in this story. The foundation was. If you are waiting for an easier life as proof that you built correctly, you are reading the wrong parable — godly obedience was never a weatherproofing spell against storms. It was always about what's still standing after one.",
        "And this is where Paul, writing decades later to a church that was busy arguing about which preacher built the best addition to the house, cuts straight through the noise: \"other foundation can no man lay than that is laid, which is Jesus Christ\" (1 Corinthians 3:11). Not a doctrine. Not a denomination. Not a worship style, a building fund, or a favorite preacher's delivery. One foundation, already laid, available to anyone willing to dig down to it instead of building on top of whatever's lying around on the surface.",
        "I also need you to sit with Psalm 127 for a second, because it adds something this parable alone doesn't say out loud: \"except the LORD build the house, they labour in vain that build it.\" You can have excellent carpentry skills and still build a house that falls, if God wasn't the one laying the plumb line. This is not an argument against effort — both men in Matthew 7 worked hard, sand included. It's an argument against effort aimed at the wrong foundation. Sweat does not fix sand. It just builds a more impressive house that falls harder.",
        "So here's my real question for you today, and I need you to actually answer it instead of nodding past it: when the rain comes to your life — and it is coming, it comes to wise and foolish alike — what is underneath the thing you've built? Is it obedience you actually did, or just truth you really enjoyed hearing on a Sunday? Because the fall in this parable isn't described as a slow leak. \"Great was the fall of it.\" Sand-built lives don't crumble quietly. They collapse all at once, in public, on the exact day you needed them to hold.",
        "Here's the mercy hiding inside this hard word: you get to choose your foundation before the storm shows up, not during it. Nobody can retrofit a rock foundation underneath a house that's already built and already falling. But you are not there yet. Today is still the digging season. Today is still the day to do what you've heard instead of just filing it away as a good word. Dig until you hit the Rock that was already laid for you, build there, and let the storm come. It will find out what you're actually standing on — and because of Who that is, you will still be standing too. In Jesus' name, amen."
      ]
    },
    {
      slug: "the-man-who-wouldnt-let-go",
      title: "The Man Who Wouldn't Let Go",
      verses: [
        { ref: "Genesis 32:24-28", text: "And Jacob was left alone; and there wrestled a man with him until the breaking of the day... And he said, Let me go, for the day breaketh. And he said, I will not let thee go, except thou bless me... And he said, Thy name shall be called no more Jacob, but Israel: for as a prince hast thou power with God and with men, and hast prevailed." },
        { ref: "Hosea 12:3-4", text: "He took his brother by the heel in the womb, and by his strength he had power with God: Yea, he had power over the angel, and prevailed: he wept, and made supplication unto him: he found him in Bethel, and there he spake with us;" },
        { ref: "Luke 18:1", text: "And he spake a parable unto them to this end, that men ought always to pray, and not to faint." }
      ],
      date: "November 4, 2026",
      excerpt: "A man grabs hold of God in the dark and refuses to turn loose till sunrise — and walks away limping, renamed, and blessed. That's not a strange Bible story. That's your instruction manual for prayer.",
      body: [
        "Picture the scene before you judge the man in it. Jacob has just sent his wives, his children, his flocks, and everything he owns across the river ahead of him, because his brother Esau is coming tomorrow with four hundred men and twenty years of unsettled business. Jacob is alone, in the dark, on the wrong side of the water, with nothing left to negotiate with and nobody left to hide behind. And that is exactly when a man shows up and starts wrestling him.",
        "Nobody wrestles you when you're comfortable. Notice that. God didn't pick a banquet to meet Jacob. He picked the one night Jacob had nothing left to lose and nowhere left to run. If you've ever wondered why your most desperate season turned into your most defining encounter with God, Genesis 32 just answered you.",
        "They go at it all night — no commentary, no explanation, just two figures grappling in the dark until the sky starts to lighten. And here's where the text gets almost comedic if you slow down and actually read it: the \"man\" wants out. \"Let me go, for the day breaketh.\" The One with all the power in the universe is asking Jacob for permission to leave. And Jacob, dislocated hip and all, says no.",
        "\"I will not let thee go, except thou bless me.\" Read that again. That is not a threat. That is not Jacob overpowering God — three verses later we're told plainly God let him prevail, which means the whole match was a gift wrapped in resistance. That is a desperate man finally doing with God what he had spent his entire life doing with everybody else: holding on and not letting go until he got what he came for.",
        "And that's the part Hosea won't let you skip over centuries later. Hosea 12 looks back at this exact night and tells you two things Genesis doesn't say outright: he had power with God, yes — but he also wept, and made supplication. This wasn't a strongman move. It was a breakdown that turned into a breakthrough. Jacob didn't out-muscle heaven. He out-lasted it, on his knees, in tears, refusing to let go of the only thing in the universe that could actually fix his life.",
        "Now, who is this man wrestling anyway? Hosea calls him \"the angel.\" Genesis calls him God, face to face. Scripture is comfortable holding both without flinching, and so should you — because the point was never a theology quiz on angelology. The point is this: the same man who spent his whole life grabbing — grabbing his brother's heel in the womb, grabbing a birthright with a bowl of soup, grabbing a blessing with a disguise — finally grabbed the right thing. All that grip, all that scheming energy, finally pointed at God instead of at Esau.",
        "And the blessing didn't come free. God touched his hip and it came out of joint, and Jacob walked with a limp for the rest of his life. I need you to sit with that, because we've built an entire culture of faith around the idea that real encounters with God leave you comfortable. They don't. They leave you marked. Nobody walks out of an actual wrestling match with heaven the exact same way they walked in — and if you have never limped away from a season with God, you might want to check whether you actually wrestled, or just watched from the riverbank.",
        "Then comes the new name — and this is the whole sermon in one verse if you let it be. Jacob means heel-grabber, schemer, the guy who gets ahead by leverage and manipulation. Israel means \"he struggles with God,\" or as the angel puts it, \"you have power with God and with men, and have prevailed.\" God didn't rename him Comfortable. God didn't rename him Finally-At-Peace. God renamed him after the very struggle he'd just been through, because the struggle wasn't the obstacle to his identity — the struggle was the forge of it.",
        "So here's my real question for you today, and don't let me preach past it: what have you let go of too soon? One night of prayer and you tapped out. One week of believing and you called it unanswered. We want microwave blessings and drive-through altars, and then we wonder why Jesus had to say it plainly in Luke 18 — men ought always to pray, and not to faint — like He already knew we'd quit right before the daybreak that was about to turn into our breakthrough.",
        "Jacob didn't get his new name by letting go at midnight when it got hard, or at 4am when his hip gave out. He got it by holding on till the sun came up. So hold what you're holding — that prayer, that promise, that person, that healing you keep almost giving up on. Don't let go until He blesses you. Wrestle until daybreak if you have to. Walk away limping if you must. But walk away renamed. In Jesus' name, amen."
      ]
    },
    {
      slug: "which-soil-are-you-today",
      title: "Which Soil Are You Today?",
      verses: [
        { ref: "Luke 8:5-8, 11-15", text: "A sower went out to sow his seed: and as he sowed, some fell by the way side... and other fell on good ground, and sprang up, and bare fruit an hundredfold." },
        { ref: "Mark 4:20", text: "And these are they which are sown on good ground; such as hear the word, and receive it, and bring forth fruit, some thirtyfold, some sixty, and some an hundred." },
        { ref: "Hosea 10:12", text: "Sow to yourselves in righteousness, reap in mercy; break up your fallow ground: for it is time to seek the LORD, till he come and rain righteousness upon you." }
      ],
      date: "November 3, 2026",
      excerpt: "Four kinds of ground. One kind of seed. The parable of the sower was never asking what God is doing — it's asking what you're doing with what He already gave you.",
      body: [
        "Let's start right here, plainly, because Jesus Himself started plainly: a farmer went out to sow seed. That's it. No committee meeting. No market research. He just went out and started throwing seed on dirt He hadn't tested.",
        "Now if you've ever planted anything — a garden, a business, a relationship, a prayer life — you already know where this story is going before I say another word. Some of that seed is about to land somewhere stupid. And Jesus is not embarrassed to tell you that.",
        "Four soils, four responses, one seed. The seed never changes — that's the first thing people miss. They keep trying to fix the Word, when the whole parable is about fixing the ground. The Word of God does not need an upgrade. You might.",
        "Soil one is the footpath — packed hard by traffic, by habit, by a hundred feet walking over it every day. The seed never even gets under the surface before the birds take it. That's the heart so busy, so distracted, so used to people walking all over it, that truth bounces right off before it ever lands.",
        "Soil two is rock with a thin skin of dirt over it — shoots up fast, looks promising, would post well, and dies the first time the sun gets serious. That's the heart with emotion but no root. All excitement, no endurance. Quick to shout amen, slow to still be standing in September.",
        "Soil three is thorny ground, and this is the one nobody preaches, because it doesn't look like failure — it looks like success. The seed actually grows. The thorns just grow faster. Jesus names the thorns Himself: the cares of this world, and the deceitfulness of riches. Not addiction. Not scandal. Just busyness. Just ambition left unchecked. That will choke a harvest just as dead as outright rejection — it just takes longer, and it looks far more respectable doing it.",
        "And soil four — good ground — isn't ground with no rocks, no birds, no weeds ever. It's ground that was prepared. Broken up. Worked on. Good ground is not an accident you fall into. Good ground is a decision made over and over, every single time you choose to actually hear this Word and let it change something instead of just liking the verse.",
        "So here's my real question for you today, and I need you to sit with it instead of skipping to the amen: which soil did you wake up as this morning? Not which one you want to be. Which one you actually were, before you opened this app.",
        "Here's the good news nobody tells you about soil: soil can change. Rock can be cleared. Thorns can be pulled. Hard ground can be broken — Scripture even tells you how. \"Break up your fallow ground\" (Hosea 10:12). Notice that's not God's job in the verse. It's yours. He already brought the seed. He's been bringing it for years. The question was never His willingness to sow. It was always the ground.",
        "So don't just read this and nod. Pull one weed today — a distraction, an excuse, a \"later\" you've been feeding instead of starving. Let the seed He already planted in you this morning finally reach soil that's ready for it. That's the whole study. Go be good ground."
      ]
    }
  ];

  const PRAYER_POINTS = [
    "Thank God for His faithfulness over your life, your family, and this new day.",
    "Declare Romans 10:17 over your faith — that it is rising as you hear the Word.",
    "Bring the specific need weighing on you right now to God in prayer, by name.",
    "Pray for someone else today — a family member, a friend, a need you know of.",
    "Ask for wisdom for every decision in front of you this week (James 1:5).",
    "Thank God in advance for the answer, believing it is already done (Mark 11:24)."
  ];

  // ---------------------------------------------------------------------
  // Translate: free, no-key machine translation for the Verse of the Day
  // and today's Prayer declaration/points. Yorùbá, Igbo, and Hausa route
  // through Google's public translation endpoint. Pidgin has no
  // mainstream machine-translation engine behind it at all — Google,
  // Microsoft, and the rest simply don't carry it — so the fixed verses,
  // declaration, and prayer points below are translated once by hand and
  // shipped with the app: no network call, never fails, works offline.
  // Anything not in that hand list (longer or future content) still
  // tries a community translation-memory lookup as a best effort.
  // Every successful live translation is cached on-device so the same
  // sentence is never fetched twice, and every live call gets one retry
  // before giving up — both aimed at the "worked once, then failed"
  // pattern free translation endpoints are prone to.
  // ---------------------------------------------------------------------
  const TRANSLATE_LANGS = [
    { code: "en", name: "English" },
    { code: "yo", name: "Yorùbá" },
    { code: "ig", name: "Igbo" },
    { code: "ha", name: "Hausa" },
    { code: "pcm", name: "Pidgin" },
    { code: "es", name: "Español" },
    { code: "fr", name: "Français" },
    { code: "pt", name: "Português" }
  ];
  const TRANSLATE_TIMEOUT_MS = 7000;
  const NO_MT_LANGS = { pcm: true }; // languages with no mainstream MT engine

  // Hand-translated Nigerian Pidgin for the fixed Home/Prayer content —
  // keyed by the exact English source text. This is the content shown on
  // the Home screen's Verse of the Day and the Prayer page every day, so
  // it is worth shipping as real text instead of a live API call.
  const PIDGIN_STATIC = {
    "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.":
      "No fear; because I dey with you: no let your mind cut; because na your God be dis: I go strengthen you; yes, I go help you; yes, I go hold you up with the right hand wey dey show say I dey do wetin correct.",
    "Father, I receive Your word over today: fear has no final say — You do!":
      "Father, I receive Your word over today: fear no get final say — na You get am!",
    "You said, ‘Fear not, for I am with you’ — so I will not be shaken by what I see or hear!":
      "You talk say, ‘No fear, because I dey with you’ — so wetin I see or hear no go shake me!",
    "You said, ‘Be not dismayed, for I am your God’ — so my heart will not sink, no matter the news!":
      "You talk say, ‘No let your heart cast down, because na your God I be’ — so my heart no go sink, whatever news I hear!",
    "I will not fight today's battles in my own strength — You said You would strengthen me!":
      "I no go fight today battle with my own strength — You talk say You go strengthen me!",
    "I will not wait for help that never comes — You said You would help me!":
      "I no go wait for help wey no dey come — You talk say You go helep me!",
    "I will not hold myself together by my own hands — Your righteous right hand is holding me up!":
      "I no go hold myself together with my own hand — Your righteous right hand dey hold me up!",
    "So I declare: this day is covered, this burden is not mine alone, and fear has no home in me!":
      "So I dey declare: dis day don cover, dis load no be mine alone, and fear no get house for inside me!",
    "If you're reading this and your heart is heavy — God is saying the same word to you right now: I am with you!":
      "If na you dey read dis one and your heart heavy — na di same word God dey talk to you right now: I dey with you!",
    "Save this. Share it with someone carrying a heavy load today. Pray it out loud. In Jesus' name, amen!":
      "Save dis one. Share am give person wey carry heavy load today. Pray am out loud. For Jesus name, amen!",
    "The heavens declare the glory of God; and the firmament sheweth his handywork.":
      "Di heaven dey show God glory; and di sky dey show di work wey im hand do.",
    "Let nothing be done through strife or vainglory; but in lowliness of mind let each esteem other better than themselves.":
      "No let anything happen through quarrel or empty pride; but make una dey humble well-well, make everyone see others pass themselves.",
    "The LORD is my shepherd; I shall not want. He maketh me to lie down in green pastures: he leadeth me beside the still waters.":
      "The LORD na my shepherd; I no go want for anything. E dey make me lie down for green pasture: e dey lead me go beside still water.",
    "For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.":
      "For I sabi the thoughts wey I dey think about you, na so The LORD talk, thoughts of peace, no be evil, to give you the future wey you dey expect.",
    "Pray without ceasing. Continue earnestly in prayer, being vigilant in it with thanksgiving.":
      "Dey pray without stop. Continue well-well for prayer, dey alert for am with thanksgiving.",
    "Blessed be the Lord, who daily loadeth us with benefits, even the God of our salvation.":
      "Blessed be The Lord, wey dey load us with benefit everyday, even the God wey save us.",
    "For the word of God is living and powerful, and sharper than any two-edged sword, piercing even to the division of soul and spirit, and of joints and marrow, and is a discerner of the thoughts and intents of the heart.":
      "For the word of God dey alive and e get power, e sharp pass any sword wey get two edge, e dey pierce reach where soul and spirit dey separate, and joint and marrow, and e sabi the thoughts and intention wey dey inside heart.",
    "For God is not unrighteous to forget your work and labour of love, which ye have shewed toward his name, in that ye have ministered to the saints, and do minister.":
      "God no be person wey go forget your work and the labour of love wey you don show for im name, as you don serve the saints, and you still dey serve dem.",
    "If any of you lack wisdom, let him ask of God, that giveth to all men liberally, and upbraideth not; and it shall be given him.":
      "If wisdom dey lack for any one of una, make e ask God, wey dey give everybody well-well without insult; and dem go give am.",
    "For the Son of man is not come to destroy men's lives, but to save them.":
      "For the Son of man no come to destroy people life, but to save dem.",
    "Commit thy works unto the LORD, and thy thoughts shall be established.":
      "Hand over your works to The LORD, and your thoughts go stand strong.",
    "Father, today is Your Sabbath, and I enter it in rest, not in striving. I lay down every work of my own hands and trust the work of Yours. Where my path has been crooked, I will not fight to straighten it myself — I consider it, and I trust the Hand that bent it to also be the Hand that restores it. In this day of whatever kind You have assigned me — prosperity or adversity — I receive it from You, and I will not find fault with You after it. Where I am tempted to strive, to compare, or to think more highly of myself than I ought, I choose lowliness of mind; I esteem others better than myself, as Your Word commands. Let me rest in who You are today, not in what I can produce. Restore my soul the way only a true Sabbath can. Let wisdom, not anxiety, be my defence, and let it give life to everything I set my hand to this week. In Jesus' name, amen.":
      "Father, today na Your Sabbath, and I dey enter am for rest, no be for struggle. I drop every work wey my hand dey do and I trust the work wey na Your hand dey do. Where my road don crooked, I no go fight to straighten am myself — I go consider am, and I trust say the Hand wey bend am na im go also straighten am. For dis day, whatever kind You don assign me — prosperity or adversity — I dey receive am from You, and I no go find fault with You after am. Where I wan strive, compare myself, or think say I pass pass, I dey choose to dey humble; I go see others pass myself, as Your Word talk. Make I rest for who You be today, no be for wetin I fit produce. Restore my soul the way only real Sabbath fit do. Make wisdom, no be worry, be my defence, and make e give life to everything my hand go touch dis week. For Jesus name, amen.",
    "Thank God for His faithfulness over your life, your family, and this new day.":
      "Thank God for how E dey faithful over your life, your family, and dis new day.",
    "Declare Romans 10:17 over your faith — that it is rising as you hear the Word.":
      "Declare Romans 10:17 over your faith — say e dey rise as you dey hear the Word.",
    "Bring the specific need weighing on you right now to God in prayer, by name.":
      "Carry the exact need wey dey worry you right now go God for prayer, call am by name.",
    "Pray for someone else today — a family member, a friend, a need you know of.":
      "Pray for another person today — your family member, your friend, or any need wey you sabi.",
    "Ask for wisdom for every decision in front of you this week (James 1:5).":
      "Ask for wisdom for every decision wey dey front you dis week (James 1:5).",
    "Thank God in advance for the answer, believing it is already done (Mark 11:24).":
      "Thank God before the time for the answer, believe say e don already happen (Mark 11:24)."
  };

  function fetchWithTimeout(url, ms) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), ms);
    return fetch(url, { signal: controller.signal }).finally(() => clearTimeout(timer));
  }

  // On-device cache for live-translated text, so the same sentence is
  // never fetched twice from the free endpoint and still works offline
  // once seen.
  function cacheKey(text, langCode) {
    let h = 0;
    for (let i = 0; i < text.length; i++) { h = (h * 31 + text.charCodeAt(i)) | 0; }
    return `wfn-translate-cache:${langCode}:${h}`;
  }
  function getCached(text, langCode) {
    try { return localStorage.getItem(cacheKey(text, langCode)); } catch (e) { return null; }
  }
  function setCached(text, langCode, translated) {
    try { localStorage.setItem(cacheKey(text, langCode), translated); } catch (e) {}
  }

  function sleep(ms) { return new Promise((resolve) => setTimeout(resolve, ms)); }

  async function fetchGoogleTranslate(text, langCode) {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${langCode}&dt=t&q=${encodeURIComponent(text)}`;
    const res = await fetchWithTimeout(url, TRANSLATE_TIMEOUT_MS);
    const json = await res.json();
    const out = (json && json[0] ? json[0].map((seg) => seg[0]).join("") : "") || "";
    return out.trim() || null;
  }

  // MyMemory's free endpoint returns its error messages as ordinary
  // "translatedText" — e.g. "QUERY LENGTH LIMIT EXCEEDED. MAX ALLOWED
  // QUERY: 500 CHARS" for anything over 500 characters, or an "AMBIGUOUS"/
  // "INVALID SOURCE LANGUAGE" notice — with nothing in the response marking
  // it as an error. Left unfiltered, that error text gets treated as a
  // real translation and shown to readers as today's declaration. Catch
  // the common error shapes (short, all-caps, English, admin-sounding)
  // before accepting anything from this engine.
  function looksLikeMtError(out) {
    if (!out) return true;
    const t = out.trim();
    if (/query length limit|invalid (source|target)|is not supported|please select|no translations? found|mymemory warning|ambiguous/i.test(t)) return true;
    // A short, all-caps, non-accented response for a long/mixed-case
    // request is almost certainly a system message, not a translation.
    if (t.length < 80 && t === t.toUpperCase() && /^[A-Z0-9 .:,'"-]+$/.test(t)) return true;
    return false;
  }

  async function fetchMyMemory(text, langCode) {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|${langCode}`;
    const res = await fetchWithTimeout(url, TRANSLATE_TIMEOUT_MS);
    const json = await res.json();
    const out = json && json.responseData && json.responseData.translatedText;
    const looksReal = out && out.trim() && out.trim().toLowerCase() !== text.trim().toLowerCase() && !looksLikeMtError(out);
    return looksReal ? out.trim() : null;
  }

  // Two independent free engines, tried in sequence with short backoffs
  // between attempts. Neither one has an SLA, and both occasionally throttle
  // or drop a request without warning (worse during peak hours on a shared
  // IP), so relying on a single attempt against a single engine is why
  // translation used to work inconsistently. Trying Google twice, then
  // MyMemory twice, before giving up gives each request four real chances
  // across two different providers.
  async function translateOne(text, langCode) {
    if (langCode === "en") return text;
    if (langCode === "pcm" && PIDGIN_STATIC[text]) return PIDGIN_STATIC[text];

    // Self-heals devices that already cached one of MyMemory's error
    // messages as if it were a real translation (see looksLikeMtError) —
    // ignore a bad cached value instead of returning it forever.
    const cached = getCached(text, langCode);
    if (cached && !looksLikeMtError(cached)) return cached;

    // MyMemory's free tier hard-rejects anything over ~500 characters with
    // an error message (see looksLikeMtError), so for longer passages
    // (the daily declaration, prayer points combined, library chapters)
    // it would never succeed — skip straight to Google, with extra
    // retries in its place, rather than wasting an attempt on a request
    // that's guaranteed to fail.
    const myMemoryUsable = text.length <= 480;

    const attempts = [];
    if (!NO_MT_LANGS[langCode]) {
      attempts.push(() => fetchGoogleTranslate(text, langCode));
      attempts.push(() => fetchGoogleTranslate(text, langCode));
      if (!myMemoryUsable) attempts.push(() => fetchGoogleTranslate(text, langCode));
    }
    if (myMemoryUsable) {
      attempts.push(() => fetchMyMemory(text, langCode));
      attempts.push(() => fetchMyMemory(text, langCode));
    }

    for (let i = 0; i < attempts.length; i++) {
      try {
        const out = await attempts[i]();
        if (out) { setCached(text, langCode, out); return out; }
      } catch (err) { /* try the next engine/attempt */ }
      if (i < attempts.length - 1) await sleep(350 + i * 250);
    }
    return null;
  }

  // Runs translateOne over a list of texts with at most a few requests in
  // flight at once. Firing every request in a page at the same instant
  // (Promise.all with no limit) is what made translation flaky — a burst of
  // simultaneous requests gets a free, unauthenticated endpoint to silently
  // drop or throttle some of them, which looked like "only works
  // sometimes." A small, steady concurrency limit avoids that burst.
  async function translateTextsLimited(texts, langCode) {
    const results = new Array(texts.length);
    let next = 0;
    async function worker() {
      while (next < texts.length) {
        const i = next++;
        results[i] = await translateOne(texts[i], langCode);
      }
    }
    const workers = [];
    for (let w = 0; w < Math.min(4, texts.length); w++) workers.push(worker());
    await Promise.all(workers);
    return results;
  }

  // Shared helper: translate a batch of English texts into langCode and
  // write each result into the matching DOM element's text. Reused by the
  // Home verse of the day and the Prayer page (declaration + prayer
  // points). Every element always ends up with real text in it — the
  // original English with a small italic note when a translation
  // couldn't be produced — never a "Translating…" label stuck forever.
  async function translateInto(pairs, langCode, noteEl) {
    if (noteEl) noteEl.hidden = true;
    if (!langCode || langCode === "en") {
      pairs.forEach((p) => { p.el.textContent = p.original; });
      return;
    }
    pairs.forEach((p) => { p.el.textContent = "Translating…"; });
    const outs = await translateTextsLimited(pairs.map((p) => p.original), langCode);
    let anyFailed = false;
    pairs.forEach((p, i) => {
      if (outs[i]) {
        p.el.textContent = outs[i];
      } else {
        p.el.textContent = p.original;
        anyFailed = true;
      }
    });
    if (noteEl) {
      if (anyFailed && NO_MT_LANGS[langCode]) {
        noteEl.hidden = false;
        noteEl.textContent = "Pidgin translation isn't available for this text yet — no major translation engine fully supports it, so this is shown in English for now.";
      } else if (anyFailed) {
        noteEl.hidden = false;
        noteEl.textContent = "Translation is temporarily unavailable — showing the original English.";
      }
    }
  }

  function translateLangOptions() {
    return `<option value="">Translate…</option>` + TRANSLATE_LANGS.map((l) => `<option value="${l.code}">${esc(l.name)}</option>`).join("");
  }

  function dayIndex(len) {
    const doy = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    return doy % len;
  }

  // ---------------------------------------------------------------------
  // Small helpers
  // ---------------------------------------------------------------------

  function esc(s) {
    return (s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  // Small verified/checkmark badge, shown beside the author name on the
  // Prayer card header — same visual language as social-app verified badges.
  function verifiedBadgeSvg() {
    return '<svg class="verified-badge" viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="11" fill="#3897F0"></circle>' +
      '<path d="M8 12.3l2.6 2.6L16.2 9" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"></path>' +
      '</svg>';
  }

  function setHeader(title, showBack) {
    titleEl.textContent = title;
    backEl.hidden = !showBack;
    document.getElementById("headerLogo").style.display = showBack ? "none" : "";
  }

  function setActiveTab(name) {
    tabBtns.forEach((b) => b.classList.toggle("active", b.dataset.tab === name));
  }

  function lastBiblePosition() {
    try {
      const raw = localStorage.getItem("wfn-app-bible-last");
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }
  function saveBiblePosition(slug, name, chapter) {
    try {
      localStorage.setItem("wfn-app-bible-last", JSON.stringify({ slug, name, chapter, at: Date.now() }));
    } catch (e) {}
  }

  // Reading text size for the Bible — a few steps, remembered on this device,
  // so anyone who needs larger type (or just prefers it) only has to set it once.
  const READER_SIZES = [19, 21, 24, 27, 31, 35];
  function getReaderSizeIndex() {
    try {
      const raw = parseInt(localStorage.getItem("wfn-app-reader-size-idx"), 10);
      return isNaN(raw) ? 1 : Math.min(Math.max(raw, 0), READER_SIZES.length - 1);
    } catch (e) {
      return 1;
    }
  }
  function applyReaderSize(idx) {
    document.documentElement.style.setProperty("--verse-font-size", READER_SIZES[idx] + "px");
    try { localStorage.setItem("wfn-app-reader-size-idx", String(idx)); } catch (e) {}
  }

  // Reading font — a short, deliberate list including an accessibility-first face.
  const READER_FONTS = [
    { key: "sans", label: "Sans", stack: "'Inter', -apple-system, system-ui, sans-serif" },
    { key: "serif", label: "Serif", stack: "'Fraunces', Georgia, serif" },
    { key: "accessible", label: "Accessible", stack: "'Atkinson Hyperlegible', Arial, sans-serif" }
  ];
  function getReaderFont() {
    try { return localStorage.getItem("wfn-app-reader-font") || "serif"; } catch (e) { return "serif"; }
  }
  function applyReaderFont(key) {
    const f = READER_FONTS.find((x) => x.key === key) || READER_FONTS[0];
    document.documentElement.style.setProperty("--verse-font-family", f.stack);
    try { localStorage.setItem("wfn-app-reader-font", f.key); } catch (e) {}
  }

  // Reading background — photos behind the verse text, with a soft wash over them
  // so the text stays readable regardless of the image. All ten are free-license
  // (Unsplash License) photos; "Default" leaves the plain reading surface.
  const READER_BACKGROUNDS = [
    { key: "none", label: "Default" },
    { key: "sea", label: "Golden Hour Sea", url: "https://images.unsplash.com/photo-1567875278694-887f235162eb" },
    { key: "candle", label: "Candlelight", url: "https://images.unsplash.com/photo-1660985759158-76fc3fbc296f" },
    { key: "scripture", label: "Open Scripture", url: "https://images.unsplash.com/photo-1710921156556-9e2ae23f0164" },
    { key: "harvest", label: "Harvest Field", url: "https://images.unsplash.com/photo-1758573728869-d25eb4bafb67" },
    { key: "bokeh", label: "Warm Bokeh", url: "https://images.unsplash.com/photo-1749631931307-eb896adfa1e2" },
    { key: "glory", label: "Rays of Glory", url: "https://images.unsplash.com/photo-1780047053902-9bcf0f8af9fb" },
    { key: "dawn", label: "Misty Dawn", url: "https://images.unsplash.com/photo-1768069853451-4f6ad57d6917" },
    { key: "stars", label: "Starlit Sky", url: "https://images.unsplash.com/photo-1762474610289-baef9ce2f68e" },
    { key: "sky", label: "Open Sky", url: "https://images.unsplash.com/photo-1768667521251-e1ac74d831cd" },
    { key: "meadow", label: "Sunlit Meadow", url: "https://images.unsplash.com/photo-1480289873380-1797d1670768" }
  ];
  function getReaderBg() {
    try { return localStorage.getItem("wfn-app-reader-bg") || "none"; } catch (e) { return "none"; }
  }
  function applyReaderBg(key) {
    const b = READER_BACKGROUNDS.find((x) => x.key === key) || READER_BACKGROUNDS[0];
    try { localStorage.setItem("wfn-app-reader-bg", b.key); } catch (e) {}
    const el = document.getElementById("readerSurface");
    if (!el) return;
    if (!b.url) {
      el.style.background = "";
      el.removeAttribute("data-bg");
      return;
    }
    // The wash has to match the current theme, or dark-mode text (now light)
    // sits on a near-white wash and disappears — match it to --bg instead of
    // a hardcoded cream value.
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    const wash = dark ? "21,18,12" : "251,248,241";
    const washOpacity = dark ? 0.84 : 0.88;
    el.style.background =
      `linear-gradient(rgba(${wash},${washOpacity}), rgba(${wash},${washOpacity})), url('` + b.url + "?w=1200&q=70&fm=jpg&auto=format&fit=crop') center/cover no-repeat";
    el.setAttribute("data-bg", b.key);
  }

  applyReaderSize(getReaderSizeIndex()); // apply immediately on app load, before any chapter renders
  applyReaderFont(getReaderFont());

  // ---- Appearance: Light / Dark / Auto theme, rotating card backgrounds,
  // and a Reduce Motion switch — all on-device, remembered per device. ----
  const THEME_KEY = "wfn-app-theme";
  const ROTATE_KEY = "wfn-app-rotate-bg";
  const MOTION_KEY = "wfn-app-reduce-motion";

  function getThemePref() {
    try { return localStorage.getItem(THEME_KEY) || "light"; } catch (e) { return "light"; }
  }
  function resolveTheme(pref) {
    if (pref === "auto") {
      try { return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"; } catch (e) { return "light"; }
    }
    return pref === "dark" ? "dark" : "light";
  }
  function applyTheme(pref) {
    try { localStorage.setItem(THEME_KEY, pref); } catch (e) {}
    const resolved = resolveTheme(pref);
    document.documentElement.setAttribute("data-theme", resolved);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", resolved === "dark" ? "#15120C" : "#1D1810");
    if (document.getElementById("readerSurface")) applyReaderBg(getReaderBg());
  }
  try {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
      if (getThemePref() === "auto") applyTheme("auto");
    });
  } catch (e) {}

  function getRotatePref() {
    try { return localStorage.getItem(ROTATE_KEY) !== "0"; } catch (e) { return true; }
  }
  function setRotatePref(on) {
    try { localStorage.setItem(ROTATE_KEY, on ? "1" : "0"); } catch (e) {}
    document.documentElement.setAttribute("data-rotate", on ? "on" : "off");
  }
  function getMotionPref() {
    try { return localStorage.getItem(MOTION_KEY) === "1"; } catch (e) { return false; }
  }
  function setMotionPref(reduced) {
    try { localStorage.setItem(MOTION_KEY, reduced ? "1" : "0"); } catch (e) {}
    document.documentElement.setAttribute("data-motion", reduced ? "reduced" : "normal");
  }

  applyTheme(getThemePref());
  document.documentElement.setAttribute("data-rotate", getRotatePref() ? "on" : "off");
  document.documentElement.setAttribute("data-motion", getMotionPref() ? "reduced" : "normal");

  // Calm, free-license (Unsplash License) nature photography used behind the
  // Verse of the Day and Today's Declaration cards — cross-fading slowly in
  // pure CSS (see .bg-scene), each one lingering for several minutes so the
  // change is restful, not distracting. Nothing to tear down between views.
  const SCENE_SECONDS = 240; // ~4 minutes per photo
  const BG_PHOTOS = [
    "https://images.unsplash.com/photo-1768069853451-4f6ad57d6917", // Misty Dawn
    "https://images.unsplash.com/photo-1567875278694-887f235162eb", // Golden Hour Sea
    "https://images.unsplash.com/photo-1758573728869-d25eb4bafb67", // Harvest Field
    "https://images.unsplash.com/photo-1768667521251-e1ac74d831cd", // Open Sky
    "https://images.unsplash.com/photo-1480289873380-1797d1670768", // Sunlit Meadow
    "https://images.unsplash.com/photo-1780047053902-9bcf0f8af9fb"  // Rays of Glory
  ];
  function bgScenesHtml() {
    const cycle = BG_PHOTOS.length * SCENE_SECONDS;
    return BG_PHOTOS.map((url, i) => {
      const bg = `url('${url}?w=900&q=70&fm=jpg&auto=format&fit=crop') center/cover no-repeat`;
      const delay = (i * SCENE_SECONDS).toFixed(1);
      return `<div class="bg-scene" style="background:${bg}; animation:bgSceneCycle ${cycle}s infinite; animation-delay:${delay}s;"></div>`;
    }).join("");
  }

  // Verse of the Day "cover": a vibrant, multi-color radiating illustration
  // (not a photo) that stands in front of the actual verse until the reader
  // taps it — a small moment of discovery instead of the text just sitting
  // there. Rays cycle through the app's warm palette plus a few extra hues
  // so it reads as colorful rather than the single-tone gold used elsewhere.
  const VOD_RAY_COLORS = ["#E7CE94", "#D98C73", "#8E92D6", "#6FBFA8", "#E7CE94", "#D98C73", "#8E92D6", "#6FBFA8"];
  // Each ray now starts a short distance out from the center — not at the
  // exact center point — and carries a small arrowhead at that inner end,
  // pointing in toward the Bible badge, so the rays visibly flow into it
  // rather than just converging somewhere behind it. The outer end of each
  // ray carries a small standing-figure icon (the "church without walls"
  // motif — people connected to the Word at the center), each in its own
  // color from the palette, always upright regardless of its position
  // around the circle.
  // The figure is drawn so its *base* (not its mid-body) is the anchor
  // point — the ray's line always ends exactly at (cx,cy), and the figure
  // stands upright on top of that point, the same way for every ray
  // regardless of the angle it approaches from. The body outline is also
  // closed (Z) so there's no gap for the line to show through.
  function vodPersonIconSvg(cx, cy, color) {
    const x = cx.toFixed(1), y = (cy - 8.9).toFixed(1);
    return (
      `<g transform="translate(${x},${y})" opacity="0.97">` +
      `<circle cx="0" cy="8.9" r="2.3" fill="${color}" opacity="0.95"/>` +
      `<circle cx="0" cy="-7" r="4.4" fill="none" stroke="${color}" stroke-width="1.9"/>` +
      `<path d="M -7.3 8.9 Q -7.3 -1.6 0 -1.6 Q 7.3 -1.6 7.3 8.9 Z" fill="none" stroke="${color}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>` +
      `</g>`
    );
  }
  // Three soft concentric rings sit behind the Bible badge at the exact
  // center — the "church without walls" halo — in a blend of the same
  // palette the rays use, instead of one flat tone.
  const VOD_CX = 160, VOD_CY = 130;
  function vodRingsHtml() {
    const rings = [
      { r: 86, color: "#8E92D6", opacity: 0.2 },
      { r: 62, color: "#D98C73", opacity: 0.27 },
      { r: 40, color: "#E7CE94", opacity: 0.36 },
    ];
    return rings
      .map((r) => `<circle cx="${VOD_CX}" cy="${VOD_CY}" r="${r.r}" fill="none" stroke="${r.color}" stroke-width="1.4" opacity="${r.opacity}"/>`)
      .join("");
  }
  // Every ray runs from the center rings out to a small standing figure —
  // each a different color from the palette — so the whole shape reads as
  // people connected to the Word at the center, flowing together. The
  // figure never rotates to match its ray's angle, so a ray that arrives
  // on the diagonal used to meet the body at an awkward slanted "kink"
  // right where they joined — the 4 cardinal rays (straight up/down/left/
  // right) looked fine, the 4 diagonals didn't. Every ray now bends into
  // a short straight-up stub for its last stretch, so every figure, at
  // every angle, is always met by a clean vertical approach into its feet.
  function vodCoverRaysHtml() {
    const n = VOD_RAY_COLORS.length;
    const innerR = 26, outerR = 108, stub = 16;
    const rays = VOD_RAY_COLORS.map((color, i) => {
      const angle = (i / n) * Math.PI * 2;
      const cos = Math.cos(angle), sin = Math.sin(angle);
      const ix = VOD_CX + cos * innerR, iy = VOD_CY + sin * innerR;
      const ox = VOD_CX + cos * outerR, oy = VOD_CY + sin * outerR;
      const elbowY = oy - stub;
      return (
        `<path d="M ${ix.toFixed(1)} ${iy.toFixed(1)} L ${ox.toFixed(1)} ${elbowY.toFixed(1)} L ${ox.toFixed(1)} ${oy.toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.68"/>` +
        vodPersonIconSvg(ox, oy, color)
      );
    }).join("");
    return `<svg class="vod-rays" viewBox="0 0 320 260" aria-hidden="true"><g>${vodRingsHtml()}${rays}</g></svg>`;
  }

  // Other Bible versions and translation are fetched live (all public-domain
  // versions, free APIs) — the bundled KJV above is what keeps the app's core
  // reading experience working fully offline.
  const BIBLE_API = "https://bible-api.com/";
  const DICTIONARY_API = "https://api.dictionaryapi.dev/api/v2/entries/en/";

  const BIBLE_VERSIONS = [
    { code: "kjv", name: "King James Version (offline)" },
    { code: "web", name: "World English Bible" },
    { code: "asv", name: "American Standard Version" },
    { code: "bbe", name: "Bible in Basic English" },
    { code: "darby", name: "Darby Translation" },
    { code: "ylt", name: "Young's Literal Translation" },
    { code: "dra", name: "Douay-Rheims" },
    { code: "webbe", name: "World English Bible, British Edition" },
    { code: "oeb-us", name: "Open English Bible, US" },
    { code: "clementine", name: "Clementine Vulgate (Latin)" },
    // There is no public-domain, professionally published Yorùbá, Igbo, or
    // Hausa Bible available through a free API — every modern translation
    // in these languages is still in copyright with the Bible societies
    // that produced it. So these three run the KJV text for the current
    // chapter through the app's own translate engine (the same one behind
    // "Translate…" elsewhere) instead of fetching a published version —
    // labelled plainly as machine-translated, not a substitute for a real
    // published Yorùbá/Igbo/Hausa Bible.
    { code: "yo-mt", name: "Yorùbá (machine-translated)", mt: true, mtLang: "yo" },
    { code: "ig-mt", name: "Igbo (machine-translated)", mt: true, mtLang: "ig" },
    { code: "ha-mt", name: "Hausa (machine-translated)", mt: true, mtLang: "ha" }
  ];

  // Small fallback glossary for common KJV archaic forms a general dictionary
  // won't have (checked before the live dictionary lookup).
  const ARCHAIC_WORDS = {
    thee: "you (object form, archaic)", thou: "you (subject form, archaic)",
    thy: "your (archaic)", thine: "yours / your (archaic)", ye: "you (plural, archaic)",
    hath: "has", doth: "does", shalt: "shall (archaic second person)",
    wilt: "will (archaic second person)", art: "are (archaic second person singular)",
    unto: "to", whosoever: "whoever", whomsoever: "whomever",
    verily: "truly, certainly", behold: "look; pay attention",
    saith: "says", cometh: "comes", goeth: "goes", knowest: "know (archaic second person)",
    wherefore: "for what reason; so, therefore", giveth: "gives", maketh: "makes",
    leadeth: "leads", restoreth: "restores", walketh: "walks", abideth: "remains, stays",
    suffereth: "allows, endures", worketh: "works", loveth: "loves", liveth: "lives",
    bringeth: "brings", seeketh: "seeks", findeth: "finds", asketh: "asks",
    nigh: "near", betwixt: "between", peradventure: "perhaps", howbeit: "nevertheless",
    forasmuch: "seeing that, since", henceforth: "from now on"
  };

  // Walks the rendered verse paragraphs and wraps each word in a tappable
  // button (for the definition popover), leaving existing markup — red-letter
  // spans, italics, verse numbers — untouched.
  function wrapWordsForDefine(root) {
    function walk(node) {
      if (node.nodeType === 3) {
        const text = node.nodeValue;
        if (!/[A-Za-z]/.test(text)) return;
        const frag = document.createDocumentFragment();
        const re = /[A-Za-z']+/g;
        let last = 0, m;
        while ((m = re.exec(text))) {
          if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "w";
          btn.textContent = m[0];
          frag.appendChild(btn);
          last = re.lastIndex;
        }
        if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
        node.parentNode.replaceChild(frag, node);
      } else if (node.nodeType === 1) {
        if (node.classList && (node.classList.contains("vnum") || node.classList.contains("saved-dot") || node.classList.contains("w"))) return;
        Array.from(node.childNodes).forEach(walk);
      }
    }
    Array.from(root.querySelectorAll(".v")).forEach((p) => {
      Array.from(p.childNodes).forEach(walk);
    });
  }

  // Bible names/terms dictionary — ~5,970 entries compiled from Easton's
  // Bible Dictionary (1897) and Smith's Bible Dictionary (1863), both
  // public domain. This is what actually covers the Hebrew/Greek-derived
  // proper names, places, tribes, and theological terms the KJV is full
  // of — a general English dictionary never has these, since they aren't
  // English words. Loaded once, lazily, on first word tap.
  let bibleDictPromise = null;
  function getBibleDict() {
    if (!bibleDictPromise) {
      bibleDictPromise = fetch("/app/data/bible-dictionary.json")
        .then((r) => (r.ok ? r.json() : null))
        .then((json) => (json && json.entries) || {})
        .catch(() => ({}));
    }
    return bibleDictPromise;
  }

  // A tapped word may be inflected (plural, possessive) in a way the
  // dictionary's base form isn't. Try the exact key first, then a couple
  // of cheap, safe fallbacks before giving up.
  function lookupBibleDict(dict, key) {
    if (dict[key]) return dict[key];
    if (key.endsWith("'s") && dict[key.slice(0, -2)]) return dict[key.slice(0, -2)];
    if (key.endsWith("s") && dict[key.slice(0, -1)]) return dict[key.slice(0, -1)];
    if (key.endsWith("es") && dict[key.slice(0, -2)]) return dict[key.slice(0, -2)];
    return null;
  }

  // Tapping a word in the Bible reader opens the full dictionary sheet
  // (WFNLookup.openLookup: English senses, examples, synonyms, pronunciation,
  // KJV archaic meanings, Bible-dictionary entry and a picture when helpful).
  function showWordPopover(btn) {
    const word = btn.textContent;
    if (window.WFNLookup && window.WFNLookup.openLookup) { window.WFNLookup.openLookup(word); return; }
    const clean = word.replace(/[^A-Za-z']/g, "");
    let pop = document.getElementById("wordPop");
    if (!pop) {
      pop = document.createElement("div");
      pop.id = "wordPop";
      pop.className = "word-pop";
      document.body.appendChild(pop);
    }
    const r = btn.getBoundingClientRect();
    pop.style.left = Math.max(12, Math.min(window.innerWidth - 272, r.left)) + "px";
    pop.style.top = r.bottom + 10 + "px";
    pop.innerHTML = `<b>${esc(clean)}</b>${esc(ARCHAIC_WORDS[clean.toLowerCase()] || "Dictionary unavailable — please reload.")}`;
    pop.classList.add("show");
  }

  document.addEventListener("click", (e) => {
    const wbtn = e.target.closest(".w");
    if (wbtn) { showWordPopover(wbtn); return; }
    const pop = document.getElementById("wordPop");
    if (pop && !e.target.closest("#wordPop")) pop.classList.remove("show");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const pop = document.getElementById("wordPop");
      if (pop) pop.classList.remove("show");
    }
  });

  function openReaderSettingsSheet() {
    const curFont = getReaderFont();
    const curBg = getReaderBg();
    const fontPills = READER_FONTS.map(
      (f) => `<button class="font-pill" data-font="${f.key}" data-active="${f.key === curFont ? 1 : 0}" type="button">${esc(f.label)}</button>`
    ).join("");
    const bgSwatches = READER_BACKGROUNDS.map((b) => {
      const style = b.url ? `background-image:url('${b.url}?w=200&q=40&fm=jpg&auto=format&fit=crop')` : "background:var(--surface-2)";
      return `<div><button class="bg-swatch" data-bg="${b.key}" data-active="${b.key === curBg ? 1 : 0}" type="button" style="${style}" aria-label="${esc(b.label)}"></button><span class="bg-swatch-label">${esc(b.label)}</span></div>`;
    }).join("");

    openSheet(`
      <h3>Reading Settings</h3>
      <div class="settings-group" style="margin-top:18px;">
        <div class="settings-label">Text Size</div>
        <div class="settings-size-row">
          <button class="text-size-btn" id="stSizeDown" aria-label="Smaller text">A</button>
          <span class="settings-size-val" id="stSizeVal">${READER_SIZES[getReaderSizeIndex()]}px</span>
          <button class="text-size-btn" id="stSizeUp" aria-label="Larger text">A</button>
        </div>
      </div>
      <div class="settings-group">
        <div class="settings-label">Font</div>
        <div class="font-pills" id="stFontPills">${fontPills}</div>
      </div>
      <div class="settings-group">
        <div class="settings-label">Background</div>
        <div class="bg-swatch-grid" id="stBgGrid">${bgSwatches}</div>
      </div>
    `);

    const sizeVal = document.getElementById("stSizeVal");
    const refreshSize = () => { sizeVal.textContent = READER_SIZES[getReaderSizeIndex()] + "px"; };
    document.getElementById("stSizeDown").addEventListener("click", () => { applyReaderSize(Math.max(0, getReaderSizeIndex() - 1)); refreshSize(); });
    document.getElementById("stSizeUp").addEventListener("click", () => { applyReaderSize(Math.min(READER_SIZES.length - 1, getReaderSizeIndex() + 1)); refreshSize(); });

    document.getElementById("stFontPills").addEventListener("click", (e) => {
      const btn = e.target.closest(".font-pill");
      if (!btn) return;
      applyReaderFont(btn.dataset.font);
      sheetBodyEl.querySelectorAll(".font-pill").forEach((p) => (p.dataset.active = p === btn ? 1 : 0));
    });
    document.getElementById("stBgGrid").addEventListener("click", (e) => {
      const btn = e.target.closest(".bg-swatch");
      if (!btn) return;
      applyReaderBg(btn.dataset.bg);
      sheetBodyEl.querySelectorAll(".bg-swatch").forEach((s) => (s.dataset.active = s === btn ? 1 : 0));
    });
  }

  function openJumpToVerseSheet(bookName, chapter, verseCount, onPick) {
    const nums = Array.from({ length: verseCount }, (_, i) => i + 1)
      .map((n) => `<button class="jump-num" data-verse="${n}" type="button">${n}</button>`)
      .join("");
    openSheet(`
      <h3>Jump to a Verse</h3>
      <div class="sheet-ref">${esc(bookName)} ${chapter} &middot; ${verseCount} verses</div>
      <div class="jump-grid">${nums}</div>
    `);
    sheetBodyEl.querySelector(".jump-grid").addEventListener("click", (e) => {
      const btn = e.target.closest(".jump-num");
      if (!btn) return;
      const vi = parseInt(btn.dataset.verse, 10);
      closeSheet();
      setTimeout(() => onPick(vi), 210); // let the sheet finish closing before scrolling
    });
  }

  // Plain-English "what did I just read" summary for the current chapter —
  // for readers who read the Bible but don't always follow what it means.
  function openChapterSummarySheet(slug, bookName, chapter) {
    openSheet(`
      <h3>Chapter Summary</h3>
      <div class="sheet-ref">${esc(bookName)} ${chapter}</div>
      <div class="summary-body" id="summaryBody"><p class="skeleton-note">Loading summary…</p></div>
    `);
    WFNBible.getChapterSummary(slug, chapter).then((text) => {
      const body = sheetBodyEl.querySelector("#summaryBody");
      if (!body) return; // sheet was closed before this resolved
      if (text) {
        body.innerHTML = `<p>${esc(text)}</p>`;
      } else {
        body.innerHTML = `<p class="skeleton-note">A plain-English summary for ${esc(bookName)} ${chapter} isn't available yet — we're adding them chapter by chapter across the whole Bible.</p>`;
      }
    });
  }

  // ---------------------------------------------------------------------
  // Views
  // ---------------------------------------------------------------------

  // Time-based greeting shown in place of "Welcome" on Home.
  function greetingLabel() {
    const h = new Date().getHours();
    if (h < 5) return "Good night";
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    if (h < 21) return "Good evening";
    return "Good night";
  }
  function greetingIconSvg() {
    const h = new Date().getHours();
    return (h >= 5 && h < 19)
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M4.2 4.2l1.7 1.7M18.1 18.1l1.7 1.7M2.5 12h2.4M19.1 12h2.4M4.2 19.8l1.7-1.7M18.1 5.9l1.7-1.7"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M20.4 14.7A8.5 8.5 0 0 1 9.3 3.6a.75.75 0 0 0-.9-1 10 10 0 1 0 12.9 12.9.75.75 0 0 0-.9-.8z"/></svg>';
  }

  // Card-stack behavior shared by the Verse of the Day / Night Prayer pair:
  // a labeled pill above the stack swaps them with one tap, and the front
  // card can also be dragged down to reveal the one behind it. The back
  // card's height is clipped to the front card's own measured height so
  // only a sliver of it peeks out, however long either one's content runs.
  function wireVodStack() {
    const stack = document.getElementById("vodStack");
    const peek = document.getElementById("vodPeek");
    const peekLabel = document.getElementById("vodPeekLabel");
    const vod = document.getElementById("vodCard");
    const night = document.getElementById("nightCard");
    if (!stack || !vod || !night || !peek) return { syncHeights() {} };

    let frontIsVerse = true;
    const frontEl = () => (frontIsVerse ? vod : night);
    const backEl = () => (frontIsVerse ? night : vod);

    function syncHeights() {
      const f = frontEl(), b = backEl();
      requestAnimationFrame(() => {
        b.style.maxHeight = f.getBoundingClientRect().height + "px";
      });
    }
    function layout() {
      vod.classList.toggle("front-face", frontIsVerse);
      vod.classList.toggle("back-face", !frontIsVerse);
      night.classList.toggle("front-face", !frontIsVerse);
      night.classList.toggle("back-face", frontIsVerse);
      const f = frontEl();
      f.style.transform = ""; f.style.maxHeight = ""; f.style.overflow = "";
      peekLabel.textContent = frontIsVerse ? "Tonight's Prayer" : "Back to the Verse of the Day";
      syncHeights();
    }
    function swap() {
      frontIsVerse = !frontIsVerse;
      layout();
    }
    peek.addEventListener("click", swap);

    let dragging = false, startY = 0, dy = 0;
    function ignoreTarget(t) {
      return t.closest("#vodCover") || t.closest("#vodTranslate") || t.closest("#nightTranslate") || t.closest(".vod-peek");
    }
    function onDown(e) {
      if (ignoreTarget(e.target)) return;
      dragging = true; dy = 0; startY = e.clientY;
      frontEl().classList.add("dragging");
    }
    function onMove(e) {
      if (!dragging) return;
      dy = Math.max(0, e.clientY - startY);
      frontEl().style.transform = `translateY(${dy}px) scale(${1 - Math.min(dy, 160) / 3200})`;
    }
    function onUp() {
      if (!dragging) return;
      dragging = false;
      frontEl().classList.remove("dragging");
      if (dy > 90) {
        swap();
      } else {
        frontEl().style.transform = "";
      }
      dy = 0;
    }
    stack.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("resize", syncHeights);

    layout();
    return { syncHeights };
  }

  function scatterNightStars(el) {
    if (!el) return;
    for (let i = 0; i < 18; i++) {
      const s = document.createElement("span");
      s.style.left = (Math.random() * 100) + "%";
      s.style.top = (Math.random() * 70) + "%";
      s.style.animationDelay = (Math.random() * 3.4).toFixed(2) + "s";
      el.appendChild(s);
    }
  }

  function viewHome() {
    setHeader("Word & Faith Network", false);
    setActiveTab("home");
    const verse = VERSES[0];
    const sermon = SERMONS[0];
    const last = lastBiblePosition();
    const bibleRowBody = last
      ? `<p>Continue in ${esc(last.name)} ${last.chapter}</p>`
      : `<p>Start with Genesis, or any book you choose</p>`;
    const bibleRowHref = last ? `#/bible/${last.slug}/${last.chapter}` : `#/bible`;
    const profile = WFNStore.getProfile();
    const greet = greetingLabel();
    const todayLabel = new Date().toLocaleDateString(undefined, { month: "long", day: "numeric" });

    viewEl.innerHTML = `
      <div class="hello">
        <div class="eyebrow">${greetingIconSvg()}<span id="greetTime">${greet}</span></div>
        <h1 id="greetName">${greet}${profile ? `, <span class="name">${esc(profile.name)}</span>` : ""}</h1>
        <p>Your daily Word, sermon, and prayer — all in one place.</p>
      </div>

      <div class="vod-stack" id="vodStack">
        <button class="vod-peek" id="vodPeek" type="button">
          <span id="vodPeekLabel">Tonight's Prayer</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
        </button>

        <div class="vod-cards" id="vodCards">
        <div class="card-face back-face night-face" id="nightCard">
          <div class="night-stars" id="nightStars"></div>
          <svg class="night-moon" viewBox="0 0 48 48" aria-hidden="true">
            <mask id="nightMoonMask"><rect width="48" height="48" fill="#fff"/><circle cx="29" cy="15" r="13" fill="#000"/></mask>
            <circle cx="24" cy="24" r="18" fill="#F3EADA" mask="url(#nightMoonMask)"/>
          </svg>
          <div class="card-grain"></div>
          <div class="card-top">
            <div class="card-eyebrow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.6-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.4-9.5 9-9.5 9z"/></svg>
              Night Prayer
            </div>
            <div class="card-date">8:00 PM</div>
          </div>
          <div class="night-badge-row">
            <div class="night-badge">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v7M12 10c-2 2-4 6-4 9M12 10c2 2 4 6 4 9M9 3.6c0 2-1 3.2-1 3.2M15 3.6c0 2 1 3.2 1 3.2"/></svg>
            </div>
          </div>
          <h3 class="night-title">A Prayer to Close the Day</h3>
          <p class="night-text" id="nightText">${esc(NIGHT_PRAYER.text)}</p>
          <p class="night-amen">${esc(NIGHT_PRAYER.amen)}</p>
          <div class="card-rule"></div>
          <select class="vod-translate" id="nightTranslate" aria-label="Translate tonight's prayer">${translateLangOptions()}</select>
        </div>

        <div class="verse-of-day card-face front-face" id="vodCard">
          <button class="vod-cover" id="vodCover" type="button" aria-label="Tap to reveal today's Bible verse">
            <div class="vod-constellation">
              ${vodCoverRaysHtml()}
              <span class="vod-reveal-badge">
                <span class="vod-reveal-glow"></span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="1.6" fill="rgba(255,253,248,0.16)" stroke="#FFFDF8" stroke-width="1.6"/><line x1="12" y1="3.4" x2="12" y2="20.6" stroke="#FFFDF8" stroke-width="1" opacity="0.45"/><path d="M12 8.2v7M8.7 11.7h6.6" stroke="#E7CE94" stroke-width="1.8" stroke-linecap="round"/></svg>
              </span>
            </div>
            <div class="vod-cover-label">Verse of the Day</div>
            <div class="vod-cover-sub">Tap to reveal today's Word</div>
          </button>
          <div class="card-grain"></div>
          <div class="verse-of-day-content">
            <div class="card-top">
              <div class="card-eyebrow">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.4 7.2H22l-6 4.4 2.3 7.1L12 16.3l-6.3 4.4 2.3-7.1-6-4.4h7.6z"/></svg>
                Verse of the Day
              </div>
              <div class="card-date">${esc(todayLabel)}</div>
            </div>
            <div class="vod-ref-row"><span class="vod-ref">${esc(verse.ref)}</span></div>
            <div class="vod-quote-wrap">
              <span class="vod-quote-mark" aria-hidden="true">&ldquo;</span>
              <p class="verse-of-day-text" id="vodText">${esc(verse.text)}</p>
            </div>
            <div class="card-rule"></div>
            <select class="vod-translate" id="vodTranslate" aria-label="Translate the verse of the day">${translateLangOptions()}</select>
          </div>
        </div>
        </div>
      </div>
      <p class="translate-note" id="vodTranslateNote" hidden></p>
      <p class="translate-note" id="nightTranslateNote" hidden></p>

      <div class="stack">
        <a class="home-row" href="/jesus.html">
          <div class="ico ico-jesus"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M6 8h12"/></svg></div>
          <div class="body"><h3>Jesus</h3><p>His whole story, start to finish</p></div>
          <div class="chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg></div>
        </a>
        <a class="home-row" href="#/sermons/${sermon.slug}">
          <div class="ico ico-sermon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4h11a1 1 0 0 1 1 1v13l-4-2-4 2-4-2V5a1 1 0 0 1 1-1z"/></svg></div>
          <div class="body"><h3>Today's Sermon</h3><p>${esc(sermon.title)}</p></div>
          <div class="chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg></div>
        </a>
        <a class="home-row" href="#/study/${BIBLE_STUDY[0].slug}">
          <div class="ico ico-study"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M12 7l1.8 3.6L18 11l-3 2.9.7 4.1L12 16l-3.7 2 .7-4.1-3-2.9 4.2-.4z"/></svg></div>
          <div class="body"><h3>Bible Study</h3><p>${esc(BIBLE_STUDY[0].title)}</p></div>
          <div class="chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg></div>
        </a>
        <a class="home-row" href="${bibleRowHref}">
          <div class="ico ico-bible"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6a5 5 0 0 0-5-3H3v15h4a5 5 0 0 1 5 3"/><path d="M12 6a5 5 0 0 1 5-3h4v15h-4a5 5 0 0 0-5 3"/></svg></div>
          <div class="body"><h3>Read the Bible</h3>${bibleRowBody}</div>
          <div class="chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg></div>
        </a>
        <a class="home-row" href="#/prayer">
          <div class="ico ico-prayer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.6-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.4-9.5 9-9.5 9z"/></svg></div>
          <div class="body"><h3>Today's Declaration</h3><p>Pray with us</p></div>
          <div class="chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg></div>
        </a>
        <a class="home-row" href="#/dreams">
          <div class="ico" style="background:#EFE9F6; color:#5B3F8C;"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg></div>
          <div class="body"><h3>Dreams &amp; Discernment</h3><p>Confused or afraid about a dream? Start here</p></div>
          <div class="chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg></div>
        </a>
        <a class="home-row" href="#/library">
          <div class="ico ico-library"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M8 3v18M8 8h8M8 12h8"/></svg></div>
          <div class="body"><h3>The Library</h3><p>Ask Boldly — Book One</p></div>
          <div class="chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg></div>
        </a>
        <a class="home-row" href="#/plan">
          <div class="ico ico-library" style="background:#E4EEE0; color:#3F6B3C;"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg></div>
          <div class="body"><h3>Reading Plans</h3><p>A 7-day guided devotional</p></div>
          <div class="chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg></div>
        </a>
        <a class="home-row" href="#/game">
          <div class="ico ico-climb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20L12 4"/><path d="M17 20L12 4"/><path d="M8.6 15h6.8M9.8 10.5h4.4"/></svg></div>
          <div class="body"><h3>The Word Climb</h3><p>Play the Scripture quiz — five levels to the Sealed Scroll</p></div>
          <div class="chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg></div>
        </a>
      </div>

      ${shareCardDismissed() ? "" : `
      <div class="share-card" id="shareCard">
        <button class="share-dismiss" id="shareDismiss" aria-label="Dismiss" type="button">&times;</button>
        <div class="share-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M12 2l2.4 7.2H22l-6 4.4 2.3 7.1L12 16.3l-6.3 4.4 2.3-7.1-6-4.4h7.6z"/></svg>
        </div>
        <div class="share-eyebrow">Share the Word</div>
        <h3 class="share-title">Share Word &amp; Faith Network</h3>
        <p class="share-body">Invite someone to read the Bible, pray, and grow in the Word with you — right from their phone.</p>
        <div class="share-actions">
          <button class="share-btn" id="shareBtn" type="button">Share the App</button>
          <button class="share-skip" id="shareSkip" type="button">Not now</button>
        </div>
      </div>
      `}

      <div id="installHint" style="margin-top:18px;"></div>
    `;
    renderInstallHint(document.getElementById("installHint"));
    document.getElementById("vodTranslate").addEventListener("change", (e) => {
      translateInto([{ el: document.getElementById("vodText"), original: verse.text }], e.target.value, document.getElementById("vodTranslateNote"));
    });
    document.getElementById("nightTranslate").addEventListener("change", (e) => {
      translateInto([{ el: document.getElementById("nightText"), original: NIGHT_PRAYER.text }], e.target.value, document.getElementById("nightTranslateNote"));
    });
    const stackHandles = wireVodStack();
    document.getElementById("vodCover").addEventListener("click", () => {
      document.getElementById("vodCard").classList.add("revealed");
      requestAnimationFrame(() => requestAnimationFrame(() => stackHandles.syncHeights()));
    });
    scatterNightStars(document.getElementById("nightStars"));
    wireShareCard();
  }

  function shareCardDismissed() {
    try { return localStorage.getItem("wfn-app-share-dismissed") === "1"; } catch (e) { return false; }
  }
  function setShareCardDismissed() {
    try { localStorage.setItem("wfn-app-share-dismissed", "1"); } catch (e) {}
  }
  function wireShareCard() {
    const card = document.getElementById("shareCard");
    if (!card) return;
    const dismiss = (card2) => {
      card2.style.transition = "opacity .25s ease, transform .25s ease";
      card2.style.opacity = "0";
      card2.style.transform = "translateY(6px)";
      setTimeout(() => { card2.hidden = true; }, 250);
      setShareCardDismissed();
    };
    document.getElementById("shareDismiss").addEventListener("click", () => dismiss(card));
    document.getElementById("shareSkip").addEventListener("click", () => dismiss(card));
    document.getElementById("shareBtn").addEventListener("click", () => {
      const shareData = {
        title: "Word & Faith Network",
        text: "Daily Bible verses, sermons, and prayer — right from your phone. Join me on Word & Faith Network.",
        url: "https://wfnglobal.org",
      };
      if (navigator.share) {
        navigator.share(shareData).catch(() => {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(shareData.url).then(() => {
          const btn = document.getElementById("shareBtn");
          const original = btn.textContent;
          btn.textContent = "Link Copied ✓";
          setTimeout(() => { btn.textContent = original; }, 1800);
        }).catch(() => {});
      }
    });
  }

  function viewGame() {
    setHeader("The Word Climb", true);
    setActiveTab("home");
    setGameFullscreen(true);
    viewEl.innerHTML = '<div id="wcRoot"></div>';
    if (window.WFNGame) window.WFNGame.mount(document.getElementById("wcRoot"));
  }

  function renderInstallHint(el) {
    if (!el) return;
    if (window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone) {
      return; // already installed
    }
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const msg = isIOS
      ? "<strong>Add to Home Screen:</strong> tap the Share icon in Safari, then “Add to Home Screen,” to install WFN as an app on your iPhone or iPad."
      : "<strong>Install this app:</strong> tap your browser menu and choose “Add to Home screen” or “Install app” to use WFN like a native app — with the full Bible available offline.";
    el.innerHTML = `<div class="install-hint">${msg}</div>`;
  }

  // ---------------------------------------------------------------------
  // Section gates: a closed cover that flips, unrolls, swings, or slides
  // open — one per section (Bible, Sermons, Prayer, Library) — to make the
  // same point in a different motion each time: reading, listening, and
  // praying through a screen carries the same weight it always has.
  // ---------------------------------------------------------------------

  function gateSkipped(key) {
    try { return localStorage.getItem("wfn-app-gate-skip-" + key) === "1"; } catch (e) { return false; }
  }
  function setGateSkip(key, on) {
    try { localStorage.setItem("wfn-app-gate-skip-" + key, on ? "1" : "0"); } catch (e) {}
  }
  function wireGate(skipKey) {
    const stage = viewEl.querySelector(".gate-stage");
    if (!stage) return;
    function open() {
      stage.classList.add("is-open");
      stage.querySelectorAll("[data-gate-trigger]").forEach((el) => el.setAttribute("aria-expanded", "true"));
    }
    function close() {
      stage.classList.remove("is-open");
      stage.querySelectorAll("[data-gate-trigger]").forEach((el) => el.setAttribute("aria-expanded", "false"));
    }
    stage.querySelectorAll("[data-gate-trigger]").forEach((el) => {
      el.addEventListener("click", open);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
      });
    });
    const closeBtn = viewEl.querySelector("[data-gate-close]");
    if (closeBtn) closeBtn.addEventListener("click", close);
    const skipChk = viewEl.querySelector("[data-gate-skip]");
    if (skipChk) {
      skipChk.checked = gateSkipped(skipKey);
      skipChk.addEventListener("change", (e) => setGateSkip(skipKey, e.target.checked));
    }
  }
  function gateEmblemRing(inner) {
    return `<svg class="gate-front-emblem" viewBox="0 0 120 120" width="78" height="78" aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill="none" stroke="#F3EADA" stroke-width="1.3" opacity="0.8"/>
      <circle cx="60" cy="60" r="44" fill="none" stroke="#F3EADA" stroke-width="1" opacity="0.5"/>
      ${inner}
    </svg>`;
  }

  function viewBibleIntro() {
    setHeader("The Bible", true);
    setActiveTab("bible");
    const skip = gateSkipped("bible");
    viewEl.innerHTML = `
      <div class="gate-stage">
        <div class="gate-inner">
          <div class="gate-back">
            <div class="gate-back-top">
              <button class="gate-back-close" data-gate-close type="button">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 19l-7-7 7-7"/></svg>
                Close
              </button>
            </div>
            <div class="gate-back-body">
              <div class="gate-kicker" style="color:var(--gold);">You Are On Holy Ground</div>
              <h2 class="gate-back-headline">The screen changes. His Word does not.</h2>
              <p class="gate-back-text">Reading Scripture here is still reading Scripture — only the method has changed, not the weight it carries. Come with the same reverence, the same quiet heart, and the same prayer you'd bring to a printed page.</p>
            </div>
            <div class="gate-preview-card" style="background:linear-gradient(165deg,#FBF3DF 0%,#F3E3BC 100%); border:1px solid rgba(156,122,52,0.26);">
              <svg class="gate-preview-watermark" viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="75" fill="none" stroke="#9C7A34" stroke-width="1.4"/><circle cx="80" cy="80" r="50" fill="none" stroke="#9C7A34" stroke-width="1.4"/></svg>
              <span class="gate-preview-badge" style="color:#7A5E24;">Today</span>
              <h3 class="gate-preview-title">Genesis 1</h3>
              <p class="gate-preview-text" style="color:#4C3F26; font-style:italic;">&ldquo;In the beginning God created the heaven and the earth.&rdquo;</p>
              <a class="gate-preview-cta" style="background:#9C7A34;" href="#/bible/books">Continue Reading <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#FFFDF8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></a>
            </div>
            <p class="gate-footnote">&ldquo;My doctrine shall drop as the rain.&rdquo; &mdash; Deuteronomy 32:2</p>
          </div>

          <div class="gate-front gate-front--flip" data-gate-trigger role="button" tabindex="0" aria-expanded="false" aria-label="Tap to open the Word" style="background:linear-gradient(155deg,#B88B3C 0%,#9C7A34 46%,#7A5E24 100%);">
            <div class="gate-spine-l"></div><div class="gate-spine-r"></div>
            ${gateEmblemRing(`
              <path d="M34 78 V40 a4 4 0 0 1 4 -4 h18 a4 4 0 0 1 4 4 v38" fill="none" stroke="#FDFBF5" stroke-width="2.2" stroke-linejoin="round"/>
              <path d="M86 78 V40 a4 4 0 0 0 -4 -4 H64 a4 4 0 0 0 -4 4 v38" fill="none" stroke="#FDFBF5" stroke-width="2.2" stroke-linejoin="round"/>
              <line x1="60" y1="36" x2="60" y2="78" stroke="#FDFBF5" stroke-width="2"/>
            `)}
            <div class="gate-front-eyebrow">Holy Scripture — Electronic Edition</div>
            <h1 class="gate-front-title">The Word</h1>
            <div class="gate-front-rule"></div>
            <p class="gate-front-text">A screen is simply a different way of meeting the same Word that has always been on paper. Approach it with the same caution and respect — a quiet heart, a praying spirit, and attention undivided.</p>
            <p class="gate-front-text italic">Read with the Holy Spirit as your guide, not your own understanding alone.</p>
            <p class="gate-front-verse">&ldquo;All scripture is given by inspiration of God, and is profitable for doctrine.&rdquo; &mdash; 2 Timothy 3:16</p>
            <div class="gate-front-cta">
              <span>Tap to Open the Word</span>
              <svg class="gate-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFDF8" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v15M12 19l-6-6M12 19l6-6"/></svg>
            </div>
          </div>
        </div>
      </div>

      <div class="bible-intro-callout">
        <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 3l1.9 5.8H20l-4.9 3.6 1.9 5.8L12 14.6l-5 3.6 1.9-5.8L4 8.8h6.1z"/></svg></div>
        <div>
          <h3>An Electronic Bible Is Still the Bible</h3>
          <p>A phone, tablet, or app is only the vessel — glass and light instead of leather and paper. What's carried in it is exactly the same: the living, inspired Word of God. It deserves the same reverence, the same attention, and the same freedom from distraction you'd give an open Bible on your lap.</p>
          <p>Don't let the convenience of a screen make the reading casual. Approach it the way you would walk into a sanctuary — aware of Whose presence you're stepping into.</p>
        </div>
      </div>

      <div class="bible-intro-rules">
        <h3>How to Read It Well</h3>
        <ol>
          <li><span class="num">1</span><span class="txt"><strong>Pray before you tap.</strong> Ask the Holy Spirit to open your understanding before you open a chapter — Scripture is discerned by the Spirit, not decoded like a search result (1 Corinthians 2:10–14).</span></li>
          <li><span class="num">2</span><span class="txt"><strong>Let it interrupt you.</strong> If a verse stops you, stay there. Don't scroll past conviction the way you'd scroll past an ad.</span></li>
          <li><span class="num">3</span><span class="txt"><strong>Use the tools to understand, not to argue.</strong> Word meanings, other versions, and translations are here to deepen your grasp of the text — not to win a debate or justify a conclusion you already wanted.</span></li>
          <li><span class="num">4</span><span class="txt"><strong>Return daily, not just in emergencies.</strong> The Word is bread for every day, not a reference book you reach for only in a crisis.</span></li>
          <li><span class="num">5</span><span class="txt"><strong>Guard the moment.</strong> Silence notifications where you can. Give this the same quiet you'd give a closed room with an open Bible on the table.</span></li>
        </ol>
      </div>

      <div class="bible-intro-verse">
        <p>&ldquo;For the word of God is quick, and powerful, and sharper than any twoedged sword, piercing even to the dividing asunder of soul and spirit... and is a discerner of the thoughts and intents of the heart.&rdquo;</p>
        <span>Hebrews 4:12, KJV</span>
      </div>

      <a class="btn btn-block" id="bibleIntroEnter" href="#/bible/books">Enter the Word</a>
      <label class="gate-skip">
        <input type="checkbox" data-gate-skip ${skip ? "checked" : ""}>
        Don't show this page again
      </label>
    `;
    wireGate("bible");
  }

  async function viewBibleBooks() {
    setHeader("The Bible", true);
    setActiveTab("bible");
    viewEl.innerHTML = `
      <div class="search-bar">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
        <input id="bibleSearchInput" type="search" placeholder="Search the whole Bible…" autocomplete="off">
      </div>
      <div id="bibleBooksList"><div class="search-status">Loading books…</div></div>
    `;
    document.getElementById("bibleSearchInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.target.value.trim().length >= 3) {
        location.hash = "#/bible/search/" + encodeURIComponent(e.target.value.trim());
      }
    });
    const books = await WFNBible.getIndex();
    const old = books.filter((b) => b.testament === "old");
    const neu = books.filter((b) => b.testament === "new");
    const grid = (list) =>
      `<div class="book-grid">${list.map((b) => `<a class="book-btn" href="#/bible/${b.slug}">${esc(b.name)}</a>`).join("")}</div>`;
    document.getElementById("bibleBooksList").innerHTML = `
      <div class="testament-label">Old Testament</div>${grid(old)}
      <div class="testament-label">New Testament</div>${grid(neu)}
    `;
  }

  async function viewBibleChapters(slug) {
    setHeader("The Bible", true);
    setActiveTab("bible");
    viewEl.innerHTML = `<div class="search-status">Loading…</div>`;
    const data = await WFNBible.getBook(slug);
    setHeader(data.name, true);
    const n = data.chapters.length;
    let html = `<div class="chapter-grid">`;
    for (let i = 1; i <= n; i++) {
      html += `<a class="chapter-btn" href="#/bible/${slug}/${i}">${i}</a>`;
    }
    html += `</div>`;
    viewEl.innerHTML = html;
  }

  const XREF_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5h-8l-4 3v-3H5A1.5 1.5 0 0 1 3.5 15V7A1.5 1.5 0 0 1 5 5.5z"/><path d="M7.5 9.5h9M7.5 12.5h6"/></svg>';

  // Frosted Related Verses panel (shared glass sheet from wfn-tts.js).
  // Lists the verse's cross-references across the whole Bible, filling
  // each one's text in as its book loads; tap one to jump straight to it.
  async function openXrefSheet(bookName, chapter, verse, text, codes) {
    if (!window.WFNGlass) return;
    const books = await WFNBible.getIndex();
    const items = codes.map((code) => {
      const r = WFNBible.parseXref(code);
      const bk = books[r.b] || {};
      let label = `${bk.name} ${r.c}:${r.v}`;
      if (r.ec !== r.c) label += `–${r.ec}:${r.ev}`;
      else if (r.ev !== r.v) label += `–${r.ev}`;
      return Object.assign(r, { slug: bk.slug, label });
    });
    const rows = items.map((it, i) =>
      `<button type="button" class="wg-row" data-i="${i}"><span class="wg-row-main"><span class="wg-row-ref">${esc(it.label)}</span><span class="wg-row-text">…</span></span>` +
      `<svg class="wg-row-go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></button>`
    ).join("");
    const body = WFNGlass.open(
      WFNGlass.head(`${esc(bookName)} ${chapter}:${verse}`) +
      `<div class="wg-scripture">${esc(text)}</div>` +
      `<div class="wg-rule"></div>` +
      `<div class="wg-label">Related across the Bible &middot; ${items.length}</div>` +
      `<div class="wg-list">${rows}</div>` +
      `<div class="wg-note">Cross-references from OpenBible.info (CC BY), ranked by how strongly readers connect them.</div>`
    );
    body.querySelector(".wg-list").addEventListener("click", (e) => {
      const row = e.target.closest(".wg-row");
      if (!row) return;
      const it = items[+row.dataset.i];
      WFNGlass.close();
      location.hash = `#/bible/${it.slug}/${it.c}/${it.v}`;
    });
    items.forEach(async (it, i) => {
      try {
        const bookData = await WFNBible.getBook(it.slug);
        const parts = [];
        for (let c = it.c; c <= it.ec; c++) {
          const verses = bookData.chapters[c - 1] || [];
          const from = c === it.c ? it.v : 1;
          const to = c === it.ec ? it.ev : verses.length;
          for (let v = from; v <= to && parts.length < 6; v++) if (verses[v - 1]) parts.push(WFNBible.plain(verses[v - 1]));
        }
        const el = body.querySelector(`.wg-row[data-i="${i}"] .wg-row-text`);
        if (el) el.textContent = parts.join(" ");
      } catch (err) {}
    });
  }

  async function viewBibleReader(slug, chapter, jumpVerse) {
    chapter = parseInt(chapter, 10);
    viewEl.innerHTML = `<div class="search-status">Loading…</div>`;
    const data = await WFNBible.getBook(slug);
    setHeader(data.name, true);
    setActiveTab("bible");
    if (chapter < 1 || chapter > data.chapters.length) chapter = 1;
    saveBiblePosition(slug, data.name, chapter);

    const kjvVerses = data.chapters[chapter - 1];
    let activePlainTexts = kjvVerses.map((v) => WFNBible.plain(v));
    let activeVersionCode = "kjv";

    const prevDisabled = chapter <= 1 ? "disabled" : "";
    const nextDisabled = chapter >= data.chapters.length ? "disabled" : "";
    const prevHref = chapter > 1 ? `#/bible/${slug}/${chapter - 1}` : "#";
    const nextHref = chapter < data.chapters.length ? `#/bible/${slug}/${chapter + 1}` : "#";

    const versionOptions = BIBLE_VERSIONS.map((v) => `<option value="${v.code}">${esc(v.name)}</option>`).join("");

    viewEl.innerHTML = `
      <div class="reader-nav">
        <a class="reader-title" href="#/bible/${slug}">${esc(data.name)} ${chapter}</a>
      </div>
      <div class="reader-chapter-fab-prev">
        <button class="rcf-btn" id="prevCh" ${prevDisabled} data-href="${prevHref}" aria-label="Previous chapter">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
      </div>
      <div class="reader-chapter-fab-next">
        <button class="rcf-btn" id="nextCh" ${nextDisabled} data-href="${nextHref}" aria-label="Next chapter">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>
        </button>
      </div>
      <div class="reader-toolbar">
        <select class="reader-select" id="versionSelect" aria-label="Bible version">${versionOptions}</select>
        <button class="reader-jump-btn" id="readerJumpBtn" type="button">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 6h16M4 12h10M4 18h7"/></svg>
          Jump
        </button>
        <button class="reader-summarize-btn" id="readerSummarizeBtn" type="button">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.4.3.6.8.6 1.3V16h5.8v-.8c0-.5.2-1 .6-1.3A6 6 0 0 0 12 3z"/></svg>
          Summarize
        </button>
        <button class="reader-settings-btn" id="readerSettingsBtn" type="button">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h11M19 7h1M4 17h1M9 17h11M4 12h7M15 12h5"/><circle cx="18" cy="7" r="2.2"/><circle cx="7" cy="17" r="2.2"/><circle cx="11" cy="12" r="2.2"/></svg>
          Settings
        </button>
      </div>
      <p class="hint-row" id="defineHint">Tap any word for its meaning.</p>
      <div class="reader-surface" id="readerSurface">
        <div class="version-label" id="versionLabel"></div>
        ${data.titles && data.titles[chapter - 1] ? `<p class="chapter-title-sup">${data.titles[chapter - 1]}</p>` : ""}
        <div class="verse-list" id="verseList"></div>
        <div class="compare-versions" id="compareVersions"></div>
        <button class="btn btn-outline btn-block add-version-btn" id="addVersionBtn" type="button">+ Add Version to Compare</button>
      </div>
    `;
    viewEl.scrollTo(0, 0);
    window.scrollTo(0, 0);
    applyReaderBg(getReaderBg());

    ["prevCh", "nextCh"].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn && !btn.disabled) {
        btn.addEventListener("click", () => { location.hash = btn.dataset.href; });
      }
    });
    updateChapterFabPosition();

    const verseListEl = document.getElementById("verseList");
    verseListEl.addEventListener("click", (e) => {
      const xr = e.target.closest(".xr");
      if (xr) {
        e.stopPropagation();
        const vi = parseInt(xr.closest(".v").dataset.verse, 10);
        openXrefSheet(data.name, chapter, vi, activePlainTexts[vi - 1] || "", xrefChapter()[String(vi)] || []);
        return;
      }
      if (e.target.closest(".w")) return; // word tap is handled by the global popover listener
      const p = e.target.closest(".v");
      if (!p) return;
      const vi = parseInt(p.dataset.verse, 10);
      openVerseSheet(slug, data.name, chapter, vi, activePlainTexts[vi - 1] || "");
    });

    const versionLabelEl = document.getElementById("versionLabel");
    const compareContainerEl = document.getElementById("compareVersions");
    const comparisonCodes = new Set();

    function versionDisplayName(code) {
      if (code === "kjv") return "King James Version (offline)";
      const v = BIBLE_VERSIONS.find((v) => v.code === code);
      return (v || {}).name || code;
    }

    // Fetches a version's verses for this chapter without touching the
    // main reading surface — shared by the top version switcher and by
    // each "Add Version to Compare" block below it.
    async function fetchVersionTexts(code) {
      if (code === "kjv") {
        return { name: versionDisplayName("kjv"), texts: kjvVerses.map((v, i) => ({ verse: i + 1, text: WFNBible.plain(v) })) };
      }
      const version = BIBLE_VERSIONS.find((v) => v.code === code);
      const versionName = (version || {}).name || code;
      if (version && version.mt) {
        const plainVerses = kjvVerses.map((v) => WFNBible.plain(v));
        const outs = await translateTextsLimited(plainVerses, version.mtLang);
        return {
          name: versionName,
          texts: outs.map((o, i) => ({ verse: i + 1, text: o || plainVerses[i] })),
          note: `Machine-translated from the KJV text, not an official published ${versionName.replace(" (machine-translated)", "")} Bible — meaning helps, but it isn't a substitute for a professional translation.${outs.some((o) => !o) ? " A few verses couldn't be translated right now and are shown in English." : ""}`
        };
      }
      const ref = encodeURIComponent(`${data.name} ${chapter}`).replace(/%20/g, "+");
      const res = await fetch(`${BIBLE_API}${ref}?translation=${code}`);
      if (!res.ok) throw new Error("bad response");
      const json = await res.json();
      if (!json.verses || !json.verses.length) throw new Error("no verses");
      return { name: versionName, texts: json.verses.map((v) => ({ verse: v.verse, text: v.text.trim() })) };
    }

    function renderKJV() {
      const marks = WFNStore.getMarks();
      const markFor = (vi) => marks.find((m) => m.bookSlug === slug && m.chapter === chapter && m.verse === vi + 1);
      verseListEl.innerHTML = kjvVerses
        .map((v, i) => {
          const m = markFor(i);
          const colorAttr = m && m.color ? ` data-color="${m.color}"` : "";
          const savedDot = m && m.saved ? `<span class="saved-dot"></span>` : "";
          return `<p class="v" data-verse="${i + 1}"${colorAttr}><span class="vnum">${i + 1}</span>${v}${savedDot}</p>`;
        })
        .join("");
      activePlainTexts = kjvVerses.map((v) => WFNBible.plain(v));
      activeVersionCode = "kjv";
      if (versionLabelEl) versionLabelEl.textContent = versionDisplayName("kjv");
      wrapWordsForDefine(verseListEl);
      addXrefButtons();
    }

    // ---- Related verses: a small icon at the end of every verse that has
    // cross-references; tapping it opens the frosted Related Verses panel.
    let xrefData = null;
    const xrefChapter = () => (xrefData && xrefData[String(chapter)]) || {};
    function addXrefButtons() {
      const ch = xrefChapter();
      verseListEl.querySelectorAll(".v").forEach((p) => {
        if (p.querySelector(".xr") || !ch[p.dataset.verse]) return;
        const b = document.createElement("button");
        b.type = "button";
        b.className = "xr";
        b.setAttribute("aria-label", `Related verses for ${data.name} ${chapter}:${p.dataset.verse}`);
        b.innerHTML = XREF_ICON;
        p.appendChild(b);
      });
    }
    WFNBible.getXref(slug).then((d) => { xrefData = d; addXrefButtons(); });

    async function loadVersion(code) {
      if (code === "kjv") { renderKJV(); return; }
      const versionName = versionDisplayName(code);
      verseListEl.innerHTML = `<div class="search-status">Loading ${esc(versionName)}…</div>`;
      try {
        const result = await fetchVersionTexts(code);
        verseListEl.innerHTML =
          (result.note ? `<div class="skeleton-note" style="margin-bottom:14px;">${esc(result.note)}</div>` : "") +
          result.texts.map((t) => `<p class="v" data-verse="${t.verse}"><span class="vnum">${t.verse}</span>${esc(t.text)}</p>`).join("");
        activePlainTexts = result.texts.map((t) => t.text);
        activeVersionCode = code;
        if (versionLabelEl) versionLabelEl.textContent = result.name;
        wrapWordsForDefine(verseListEl);
        addXrefButtons();
      } catch (err) {
        verseListEl.innerHTML = `<div class="skeleton-note">Couldn't load ${esc(versionName)} right now &mdash; check your connection, or <button class="link-btn" id="backToKjv" type="button">switch back to KJV</button>.</div>`;
        const b = document.getElementById("backToKjv");
        if (b) b.addEventListener("click", () => { document.getElementById("versionSelect").value = "kjv"; renderKJV(); });
      }
    }

    // ---- Compare: add another version alongside the one at the top,
    // instead of replacing it. Each added block fetches independently and
    // can be removed on its own. ----
    async function addComparisonVersion(code) {
      if (code === activeVersionCode || comparisonCodes.has(code)) return;
      comparisonCodes.add(code);
      const block = document.createElement("div");
      block.className = "compare-block";
      block.innerHTML = `
        <div class="compare-head">
          <span class="compare-name">Loading…</span>
          <button type="button" class="compare-remove" aria-label="Remove this version">&times;</button>
        </div>
        <div class="compare-verses"></div>
      `;
      compareContainerEl.appendChild(block);
      block.querySelector(".compare-remove").addEventListener("click", () => {
        comparisonCodes.delete(code);
        block.remove();
      });
      try {
        const result = await fetchVersionTexts(code);
        block.querySelector(".compare-name").textContent = result.name;
        block.querySelector(".compare-verses").innerHTML =
          (result.note ? `<div class="skeleton-note" style="margin-bottom:12px;">${esc(result.note)}</div>` : "") +
          result.texts.map((t) => `<p class="v cv" data-verse="${t.verse}"><span class="vnum">${t.verse}</span>${esc(t.text)}</p>`).join("");
      } catch (err) {
        block.querySelector(".compare-name").textContent = versionDisplayName(code);
        block.querySelector(".compare-verses").innerHTML = `<div class="skeleton-note">Couldn't load this version right now.</div>`;
      }
    }

    function openAddVersionSheet() {
      const available = BIBLE_VERSIONS.filter((v) => v.code !== activeVersionCode && !comparisonCodes.has(v.code));
      if (!available.length) {
        openSheet(`<h3>Add a Version</h3><p style="font-size:14px; color:var(--ink-2);">Every available version is already shown.</p>`);
        return;
      }
      openSheet(`
        <h3>Add a Version to Compare</h3>
        <p style="font-size:13.5px; color:var(--ink-3); margin-bottom:12px;">Shown alongside ${esc(versionDisplayName(activeVersionCode))}, not in place of it.</p>
        <div class="stack">
          ${available.map((v) => `<button class="btn btn-outline btn-block add-version-opt" data-code="${v.code}" type="button" style="margin-bottom:8px; text-align:left;">${esc(v.name)}</button>`).join("")}
        </div>
      `);
      sheetBodyEl.querySelectorAll(".add-version-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          closeSheet();
          addComparisonVersion(btn.dataset.code);
        });
      });
    }

    document.getElementById("versionSelect").addEventListener("change", (e) => {
      loadVersion(e.target.value);
    });
    document.getElementById("addVersionBtn").addEventListener("click", openAddVersionSheet);
    document.getElementById("readerSettingsBtn").addEventListener("click", openReaderSettingsSheet);
    document.getElementById("readerJumpBtn").addEventListener("click", () => {
      openJumpToVerseSheet(data.name, chapter, kjvVerses.length, (vi) => jumpToVerse(vi));
    });
    document.getElementById("readerSummarizeBtn").addEventListener("click", () => {
      openChapterSummarySheet(slug, data.name, chapter);
    });

    function jumpToVerse(vi) {
      const target = verseListEl.querySelector(`.v[data-verse="${vi}"]`);
      if (!target) return;
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      target.classList.remove("flash");
      // restart the animation even if the same verse is tapped twice in a row
      void target.offsetWidth;
      target.classList.add("flash");
      setTimeout(() => target.classList.remove("flash"), 1700);
    }

    renderKJV();
    if (jumpVerse) {
      const jv = parseInt(jumpVerse, 10);
      if (jv >= 1 && jv <= kjvVerses.length) setTimeout(() => jumpToVerse(jv), 350);
    }
    showNoteFab(() => openNoteSheet("bible", `bible:${slug}:${chapter}`, `${data.name} ${chapter}`));
    setReadable(() => [
      `${data.name}, chapter ${chapter}.`,
      ...(data.titles && data.titles[chapter - 1] ? [WFNBible.plain(data.titles[chapter - 1])] : []),
      ...activePlainTexts
    ]);
  }

  function showNoteFab(onClick) {
    let fab = document.getElementById("noteFab");
    if (fab) fab.remove();
    fab = document.createElement("button");
    fab.id = "noteFab";
    fab.className = "note-fab";
    fab.setAttribute("aria-label", "Add a note");
    fab.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>`;
    fab.addEventListener("click", onClick);
    document.getElementById("app").appendChild(fab);
  }
  function hideNoteFab() {
    const fab = document.getElementById("noteFab");
    if (fab) fab.remove();
  }

  // ---------------------------------------------------------------------
  // Listen & Tolu: one persistent voice control, mounted once in the app
  // shell so it's available on every screen, not just a couple of views.
  // "Listen" reads whatever the current screen registers via
  // setReadable(getItems); "Tolu" takes a spoken or typed request,
  // navigates, and reads the result. Both run on window.WFNTTS, the
  // shared text-to-speech engine (app/js/wfn-tts.js) also used on the
  // website's sermon and library pages.
  // ---------------------------------------------------------------------

  let currentGetItems = null;
  let pendingAutoRead = false;
  let pendingAutoReadTimer = null;
  // Last ambiguous search Tolu ran, so a quick follow-up ("open the
  // sermon", "open that verse") can resolve without repeating the query.
  let lastSearch = null;

  function setReadable(getItems) {
    currentGetItems = getItems || null;
    if (pendingAutoRead && currentGetItems) {
      pendingAutoRead = false;
      if (pendingAutoReadTimer) { clearTimeout(pendingAutoReadTimer); pendingAutoReadTimer = null; }
      startReading();
    }
  }

  function armPendingAutoRead() {
    pendingAutoRead = true;
    if (pendingAutoReadTimer) clearTimeout(pendingAutoReadTimer);
    // Safety net: if nothing registers readable content shortly after a
    // Tolu-triggered navigation, don't let a stale request fire later.
    pendingAutoReadTimer = setTimeout(() => { pendingAutoRead = false; }, 4000);
  }

  function startReading() {
    if (!window.WFNTTS || !window.WFNTTS.supported) return;
    const items = (currentGetItems || genericReadable)();
    if (items.length) window.WFNTTS.speak(items);
  }

  // Generic "read anywhere" fallback: most screens register their own
  // getItems() via setReadable() so Listen can read a clean, speech-shaped
  // version of what's there (e.g. the Bible reader reads its actual verse
  // text, not UI chrome). For every screen that doesn't — Home, the Bible
  // search results, the sermons/library landing and list pages, the
  // profile pages — Listen still has something to read: it scrapes the
  // currently-rendered screen's own headings and paragraphs, skipping the
  // voice control itself and any form controls, so "Listen" works on any
  // screen in the app without every view needing its own wiring.
  function genericReadable() {
    if (!viewEl) return [];
    const nodes = viewEl.querySelectorAll(
      "h1, h2, h3, h4, p, li, .result-ref, .result-text, .gate-back-headline, .gate-back-text, .gate-preview-title, .gate-preview-text"
    );
    const seen = new Set();
    const out = [];
    nodes.forEach((el) => {
      if (el.closest("#voiceStack, select, button")) return;
      const t = el.textContent.replace(/\s+/g, " ").trim();
      if (t.length > 1 && !seen.has(t)) {
        seen.add(t);
        out.push(t);
      }
    });
    return out;
  }

  function mountVoiceControls() {
    if (!window.WFNTTS || !window.WFNTTS.supported) return;
    if (document.getElementById("voiceStack")) return;

    const stack = document.createElement("div");
    stack.className = "voice-stack";
    stack.id = "voiceStack";
    stack.innerHTML = `
      <div class="voice-tray" id="voiceTray">
        <button class="voice-btn voice-btn-tolu" id="voiceToluBtn" type="button" aria-label="Ask Tolu">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3z"/><path d="M19 11a7 7 0 0 1-14 0M12 19v3"/></svg>
          Ask Tolu
        </button>
        <button class="voice-btn voice-btn-listen" id="voiceListenBtn" type="button" aria-label="Listen to this page">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10v4h4l5 5V5L7 10H3z"/><path d="M16 8a5 5 0 0 1 0 8M19 5a9 9 0 0 1 0 14"/></svg>
          Listen
        </button>
      </div>
      <button class="voice-toggle" id="voiceToggle" type="button" aria-label="Show voice controls">
        <svg class="icon-collapsed" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 10v4M10 6v12M14 9v6M18 7v10"/></svg>
        <svg class="icon-expanded" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
      </button>
    `;
    document.getElementById("app").appendChild(stack);

    const toggle = document.getElementById("voiceToggle");
    const COLLAPSE_KEY = "wfn-voice-fab-collapsed";
    const HINT_KEY = "wfn-voice-hint-seen";

    function setCollapsed(on) {
      stack.classList.toggle("collapsed", on);
      toggle.setAttribute("aria-label", on ? "Show voice controls" : "Hide voice controls");
      try { localStorage.setItem(COLLAPSE_KEY, on ? "1" : "0"); } catch (e) {}
    }
    function dismissHint() {
      const hintEl = toggle.querySelector(".voice-hint");
      if (hintEl) hintEl.remove();
      toggle.classList.remove("hint-pulse");
      try { localStorage.setItem(HINT_KEY, "1"); } catch (e) {}
    }

    let storedCollapse = null, hintSeen = false;
    try {
      storedCollapse = localStorage.getItem(COLLAPSE_KEY);
      hintSeen = localStorage.getItem(HINT_KEY) === "1";
    } catch (e) {}
    const startCollapsed = storedCollapse === null ? true : storedCollapse === "1";
    setCollapsed(startCollapsed);

    if (startCollapsed && !hintSeen) {
      toggle.classList.add("hint-pulse");
      const hintEl = document.createElement("span");
      hintEl.className = "voice-hint";
      hintEl.textContent = "Listen & Tolu";
      toggle.appendChild(hintEl);
      setTimeout(dismissHint, 4200);
    }

    toggle.addEventListener("click", () => {
      dismissHint();
      setCollapsed(!stack.classList.contains("collapsed"));
    });

    document.getElementById("voiceListenBtn").addEventListener("click", openListenSheet);
    document.getElementById("voiceToluBtn").addEventListener("click", openToluSheet);
  }

  function openListenSheet() {
    if (!window.WFNTTS || !window.WFNTTS.supported) {
      openSheet(`<h3>Listen</h3><p style="font-size:14.5px; color:var(--ink-2); line-height:1.6;">Your browser doesn't support reading text aloud. Try the latest Chrome, Safari, or Edge.</p>`);
      return;
    }
    const items = currentGetItems || genericReadable;
    if (!items().length) {
      openSheet(`<h3>Listen</h3><p style="font-size:14.5px; color:var(--ink-2); line-height:1.6;">There's nothing to read on this screen yet.</p>`);
      return;
    }
    openSheet(`
      <h3>Listen</h3>
      <p style="font-size:13.5px; color:var(--ink-3); margin-bottom:4px;">Have this read aloud, in your choice of voice.</p>
      <div class="sheet-row" style="padding-bottom:6px;">
        <div class="sheet-row-label" style="font-size:13px; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; color:var(--gold); flex:none;">Voice</div>
        <select class="reader-select" id="listenVoiceSelect" style="flex:1; max-width:none;"></select>
      </div>
      <div class="sheet-row" style="padding-top:6px;">
        <div class="sheet-row-label" style="font-size:13px; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; color:var(--gold); flex:none;">Speed</div>
        <select class="reader-select" id="listenRateSelect" style="flex:1; max-width:none;"></select>
      </div>
      <div style="display:flex; gap:10px; margin-top:14px;">
        <button class="btn btn-block" id="listenPlayBtn" type="button">Play</button>
        <button class="btn btn-outline btn-block" id="listenStopBtn" type="button">Stop</button>
      </div>
    `);
    const voiceSel = document.getElementById("listenVoiceSelect");
    const rateSel = document.getElementById("listenRateSelect");
    const playBtn = document.getElementById("listenPlayBtn");
    const stopBtn = document.getElementById("listenStopBtn");

    window.WFNTTS.getVoiceSlots((slots) => {
      voiceSel.innerHTML = slots.length
        ? slots.map((s) => `<option value="${s.index}">${esc(s.label)}</option>`).join("")
        : `<option value="0">Default Voice</option>`;
      voiceSel.value = String(window.WFNTTS.getPrefIndex());
    });
    window.WFNTTS.rateOptions.forEach((r) => {
      const o = document.createElement("option");
      o.value = r;
      o.textContent = `${r}x${r === 1 ? " (Normal)" : ""}`;
      rateSel.appendChild(o);
    });
    rateSel.value = String(window.WFNTTS.getRate());

    // "Pidgin (translated)" isn't a real device voice — no mainstream engine
    // has one — so it reads this screen's text after running it through the
    // same Pidgin translation used on the website, falling back sentence by
    // sentence to English where no Pidgin translation exists.
    async function speakSelected() {
      const idx = parseInt(voiceSel.value, 10) || 0;
      if (!window.WFNTTS.isPidginIndex(idx)) {
        window.WFNTTS.speak(items());
        return;
      }
      playBtn.textContent = "Translating…";
      const source = items();
      const pidginItems = await Promise.all(source.map(async (t) => (await translateOne(t, "pcm")) || t));
      window.WFNTTS.speak(pidginItems);
    }

    voiceSel.addEventListener("change", () => {
      window.WFNTTS.setPrefIndex(parseInt(voiceSel.value, 10) || 0);
      if (window.WFNTTS.getState() !== "idle") speakSelected();
    });
    rateSel.addEventListener("change", () => {
      window.WFNTTS.setRate(parseFloat(rateSel.value) || 1);
      if (window.WFNTTS.getState() !== "idle") speakSelected();
    });
    playBtn.addEventListener("click", () => {
      const st = window.WFNTTS.getState();
      if (st === "playing") { window.WFNTTS.pause(); return; }
      if (st === "paused") { window.WFNTTS.resume(); return; }
      speakSelected();
    });
    stopBtn.addEventListener("click", () => window.WFNTTS.stop());

    const unsubscribe = window.WFNTTS.onState((st) => {
      playBtn.textContent = st === "playing" ? "Pause" : st === "paused" ? "Resume" : "Play";
    });
    playBtn.textContent = window.WFNTTS.getState() === "playing" ? "Pause" : window.WFNTTS.getState() === "paused" ? "Resume" : "Play";
    sheetScrimEl.addEventListener("click", unsubscribe, { once: true });
  }

  // ---- Tolu: voice-command assistant ---------------------------------

  const TOLU_EXAMPLES = [
    "Hi Tolu",
    "Search for faith",
    "Open the book of Luke chapter 2 verse 5",
    "Open today's prayer",
    "Stop reading"
  ];

  function openToluSheet() {
    openSheet(`
      <h3>Tolu</h3>
      <p style="font-size:13.5px; color:var(--ink-3); margin-bottom:10px;">Tap the mic once, then just talk — say "Hi Tolu" any time, followed by what you'd like to open or hear. Ask for a sermon, a Bible verse, the library, today's prayer, or say "search for" any word or topic and Tolu will search all of it. No need to tap again between requests.</p>
      <div class="tolu-mic-wrap">
        <button class="tolu-mic" id="toluMicBtn" type="button" aria-label="Tap to speak">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3z"/><path d="M19 11a7 7 0 0 1-14 0M12 19v3"/></svg>
        </button>
        <div class="tolu-status" id="toluStatus">Tap to speak to Tolu</div>
        <div class="tolu-transcript" id="toluTranscript"></div>
      </div>
      <div class="tolu-fallback">
        <input type="text" id="toluInput" placeholder="Or type a request…">
        <button id="toluSendBtn" type="button">Send</button>
      </div>
      <div class="tolu-examples">
        <div class="label">Try saying or typing</div>
        <div class="tolu-chip-row">
          ${TOLU_EXAMPLES.map((ex) => `<button class="tolu-chip" data-cmd="${esc(ex)}" type="button">"${esc(ex)}"</button>`).join("")}
        </div>
      </div>
      <div class="tolu-reply" id="toluReply"></div>
    `);

    const micBtn = document.getElementById("toluMicBtn");
    const statusEl = document.getElementById("toluStatus");
    const transcriptEl = document.getElementById("toluTranscript");
    const replyEl = document.getElementById("toluReply");
    const input = document.getElementById("toluInput");

    let busy = false;
    async function handle(text) {
      if (busy) return;
      busy = true;
      transcriptEl.textContent = `“${text}”`;
      statusEl.textContent = "Thinking…";
      let reply;
      try {
        reply = await runToluCommand(text);
      } catch (e) {
        reply = "Something went wrong on my end — try that again.";
      }
      replyEl.innerHTML = `<strong>Tolu:</strong> ${esc(reply)}`;
      replyEl.classList.add("show");
      // Note: the mic itself is left running here — see the recognition
      // setup below for why it's never stopped/restarted between turns.
      // Tolu's own voice is kept from being picked up as a new command by
      // ignoring results (suppressResults), not by tearing the session down.
      // Speak the reply aloud, Siri-style — unless real content is about
      // to start reading itself a moment later (that would talk over it).
      if (window.WFNTTS && !/reading it now/i.test(reply)) {
        try { window.WFNTTS.speak([reply]); } catch (e) {}
      }
      if (/^stop listening\b/i.test(text.trim()) && typeof stopListening === "function") {
        stopListening();
        return;
      }
      statusEl.textContent = listeningActive ? "Listening — say “Hi Tolu” or a command" : "Tap to speak to Tolu";
      busy = false;
    }

    document.querySelectorAll(".tolu-chip").forEach((chip) => {
      chip.addEventListener("click", () => handle(chip.dataset.cmd));
    });
    document.getElementById("toluSendBtn").addEventListener("click", () => {
      if (!input.value.trim()) return;
      handle(input.value.trim());
      input.value = "";
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") document.getElementById("toluSendBtn").click();
    });

    // Voice recognition: one long-lived session for as long as listening
    // is active, instead of destroying and recreating the Recognition
    // object between every turn. That per-turn recreate was the actual
    // bug behind "Tolu answers once, then 'Hi Tolu' does nothing" —
    // restarting speech recognition from a setTimeout callback (not a
    // direct tap) is silently refused on some mobile browsers, most
    // notably iOS Safari, which only grants the microphone again inside a
    // real user gesture. So now the same session just keeps running:
    // while Tolu is thinking or talking, incoming results are ignored
    // (suppressResults) rather than the mic being stopped and restarted,
    // so Tolu's own voice is never mistaken for a new command but the
    // session itself never has to be re-granted. Recreation only happens
    // if the browser ends the session on its own (an inactivity timeout),
    // which is the one case it can't be avoided — and even that restart
    // can be refused on iOS, in which case the status text below goes
    // stale and a fresh tap is needed, same as any browser limitation.
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    let listeningActive = false;
    let suppressResults = false;
    let recog = null;
    let restartTimer = null;
    let unsubscribeTTS = null;

    function stopListening() {
      listeningActive = false;
      if (restartTimer) { clearTimeout(restartTimer); restartTimer = null; }
      if (unsubscribeTTS) { unsubscribeTTS(); unsubscribeTTS = null; }
      if (recog) { try { recog.onend = null; recog.stop(); } catch (e) {} recog = null; }
      micBtn.classList.remove("listening");
      statusEl.textContent = "Tap to speak to Tolu";
    }

    function createRecog() {
      const r = new Recognition();
      r.lang = "en-US";
      r.interimResults = false;
      r.continuous = true;
      r.maxAlternatives = 1;
      r.onstart = () => {
        micBtn.classList.add("listening");
        statusEl.textContent = "Listening — say “Hi Tolu” or a command";
      };
      r.onresult = (e) => {
        if (suppressResults) return; // Tolu is thinking/talking — ignore, don't stop
        for (let i = e.resultIndex; i < e.results.length; i++) {
          if (e.results[i].isFinal) handle(e.results[i][0].transcript);
        }
      };
      r.onerror = (e) => {
        if (e.error === "no-speech" || e.error === "aborted") return; // expected in a long-running session
        if (e.error === "not-allowed" || e.error === "service-not-allowed") {
          stopListening();
          statusEl.textContent = "Microphone access is blocked — allow it in your browser, or type below.";
        }
      };
      r.onend = () => {
        micBtn.classList.remove("listening");
        recog = null;
        if (listeningActive) {
          restartTimer = setTimeout(() => {
            try { startListening(); } catch (e) { stopListening(); }
          }, 250);
        }
      };
      return r;
    }

    function startListening() {
      if (!listeningActive) return;
      recog = createRecog();
      try { recog.start(); } catch (e) { /* a start-while-starting race; onend will retry */ }
    }

    if (Recognition) {
      micBtn.addEventListener("click", () => {
        if (listeningActive) { stopListening(); return; }
        listeningActive = true;
        // Mic stays "live" the whole session; only ignore what it hears
        // while Tolu itself is speaking, tracked via the TTS engine's own
        // state rather than polling window.speechSynthesis directly.
        suppressResults = window.WFNTTS ? window.WFNTTS.getState() === "playing" : false;
        unsubscribeTTS = window.WFNTTS
          ? window.WFNTTS.onState((st) => { suppressResults = st === "playing"; })
          : null;
        startListening();
      });
      sheetScrimEl.addEventListener("click", stopListening, { once: true });
    } else {
      statusEl.textContent = "Voice input isn't supported in this browser — type a request below.";
      micBtn.disabled = true;
      micBtn.style.opacity = "0.5";
    }
  }

  let bibleIndexPromise = null;
  function getBibleIndex() {
    if (!bibleIndexPromise) bibleIndexPromise = window.WFNBible.getIndex();
    return bibleIndexPromise;
  }

  const ORDINAL_WORDS = { first: "1", second: "2", third: "3", "1st": "1", "2nd": "2", "3rd": "3" };
  function normalizeBookPhrase(s) {
    s = s.trim().toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
    s = s.replace(/^(the\s+)?book\s+of\s+/, "");
    s = s.replace(/^(first|second|third|1st|2nd|3rd)\s+/, (m, w) => (ORDINAL_WORDS[w] || w) + " ");
    return s.trim();
  }
  function findBook(phraseRaw, index) {
    const phrase = normalizeBookPhrase(phraseRaw);
    if (!phrase) return null;
    const slugGuess = phrase.replace(/\s+/g, "-");
    return (
      index.find((b) => b.slug === slugGuess) ||
      index.find((b) => b.name.toLowerCase() === phrase) ||
      index.find((b) => b.name.toLowerCase().startsWith(phrase)) ||
      index.find((b) => phrase.startsWith(b.name.toLowerCase())) ||
      null
    );
  }

  // ---- Search: look across every sermon, library book, today's prayer,
  // and the whole Bible for a word or phrase. This is what lets Tolu
  // answer "search for X" / "find X" / "do you have anything on X" —
  // not just fixed, pre-named commands.
  function searchSermons(q) {
    const ql = q.toLowerCase();
    return SERMONS.filter(
      (s) => s.title.toLowerCase().includes(ql) || s.ref.toLowerCase().includes(ql) || s.excerpt.toLowerCase().includes(ql)
    );
  }
  function searchLibrary(q) {
    const ql = q.toLowerCase();
    return LIBRARY_BOOKS.filter((b) => b.title.toLowerCase().includes(ql) || b.desc.toLowerCase().includes(ql));
  }
  function searchPrayerContent(q) {
    const ql = q.toLowerCase();
    const hits = [];
    if (DECLARATION.ref.toLowerCase().includes(ql) || DECLARATION.lines.join(" ").toLowerCase().includes(ql)) {
      hits.push("declaration");
    }
    if (PRAYER_POINTS.some((p) => p.toLowerCase().includes(ql))) hits.push("points");
    return hits;
  }

  async function runSearchAcrossApp(qRaw) {
    const q = qRaw.trim();
    if (q.length < 2) return "Tell me a word or phrase to search for.";

    const sermonHits = searchSermons(q);
    const libraryHits = searchLibrary(q);
    const prayerHits = searchPrayerContent(q);
    let bibleHits = [];
    try { bibleHits = await WFNBible.search(q, 5); } catch (e) {}

    const total = sermonHits.length + libraryHits.length + prayerHits.length + bibleHits.length;
    if (!total) {
      lastSearch = null;
      return `I searched sermons, the library, today's prayer, and the whole Bible for "${qRaw}" and came up empty. Try a different word.`;
    }

    // A single, unambiguous hit: just open it and read it.
    if (sermonHits.length === 1 && !libraryHits.length && !bibleHits.length && !prayerHits.length) {
      lastSearch = null;
      const s = sermonHits[0];
      location.href = "/articles/" + s.slug + ".html#autoread";
      return `Found it — the sermon "${s.title}" on ${s.ref}. Opening and reading it now.`;
    }
    if (libraryHits.length === 1 && !sermonHits.length && !bibleHits.length && !prayerHits.length) {
      lastSearch = null;
      const b = libraryHits[0];
      location.href = "/library/" + b.slug + ".html#autoread";
      return `Found it — "${b.title}" in the library. Opening it now.`;
    }
    if (bibleHits.length && !sermonHits.length && !libraryHits.length && !prayerHits.length) {
      lastSearch = null;
      const r = bibleHits[0];
      armPendingAutoRead();
      location.hash = `#/bible/${r.slug}/${r.chapter}`;
      const more = bibleHits.length > 1 ? ` I found ${bibleHits.length} matching verses — starting with this one.` : "";
      return `Found "${qRaw}" in ${r.book} ${r.chapter}:${r.verse}.${more} Opening and reading that chapter now.`;
    }
    if (prayerHits.length && !sermonHits.length && !libraryHits.length && !bibleHits.length) {
      lastSearch = null;
      armPendingAutoRead();
      location.hash = "#/prayer/list";
      return "Found it in today's prayer. Opening and reading it now.";
    }

    // Several different kinds of matches — list what's there and let a
    // short follow-up ("open the sermon", "open that verse") pick one,
    // rather than guessing.
    lastSearch = { sermonHits, libraryHits, bibleHits, prayerHits, query: qRaw };
    const parts = [];
    if (sermonHits.length) parts.push(`${sermonHits.length} sermon${sermonHits.length > 1 ? "s" : ""} — including "${sermonHits[0].title}"`);
    if (bibleHits.length) parts.push(`${bibleHits.length} Bible verse${bibleHits.length > 1 ? "s" : ""} — starting with ${bibleHits[0].book} ${bibleHits[0].chapter}:${bibleHits[0].verse}`);
    if (libraryHits.length) parts.push(`${libraryHits.length} library book${libraryHits.length > 1 ? "s" : ""} — including "${libraryHits[0].title}"`);
    if (prayerHits.length) parts.push(`today's prayer`);
    return `For "${qRaw}" I found ${parts.join(", and ")}. Say "open the sermon", "open that verse", "open the library", or "open the prayer" to go there.`;
  }

  async function runToluCommand(textRaw) {
    const stripped = textRaw.replace(/^\s*(hi|hey|hello|ok|okay)?\s*tolu[,:]?\s*/i, "").trim();
    const body = (stripped || textRaw).toLowerCase().trim();
    const wantsRead = /\b(read|listen|out loud|aloud)\b/.test(body);

    // A bare wake phrase — "Hi Tolu", "Hey Tolu", just "Tolu" — with
    // nothing else said yet. Greet back instead of treating silence as a
    // failed command, the way Siri answers "I'm here" to its own name.
    if (!stripped && /\btolu\b/i.test(textRaw)) {
      return "Hi! I'm listening — try a sermon, a Bible verse, today's prayer, the library, or say \"search for\" anything in the app.";
    }

    if (/\bstop\b.*\b(reading|talking)\b/.test(body) || /^(stop|pause)\b/.test(body) || /^stop listening\b/.test(body)) {
      if (window.WFNTTS) window.WFNTTS.stop();
      return "Stopped.";
    }
    if (/^resume\b/.test(body)) {
      if (window.WFNTTS) window.WFNTTS.resume();
      return "Resuming.";
    }

    // A short follow-up to an ambiguous search a moment ago — "open the
    // sermon", "play that verse", "open the library one". Checked before
    // the plain always-open-today's-sermon/prayer/library intents below,
    // which would otherwise swallow it and open the wrong thing.
    if (lastSearch && body.length < 40) {
      if (/\bsermon\b/.test(body) && lastSearch.sermonHits.length) {
        const s = lastSearch.sermonHits[0];
        lastSearch = null;
        location.href = "/articles/" + s.slug + ".html#autoread";
        return `Opening the sermon "${s.title}". Reading it now.`;
      }
      if (/\b(verse|scripture|bible)\b/.test(body) && lastSearch.bibleHits.length) {
        const r = lastSearch.bibleHits[0];
        lastSearch = null;
        armPendingAutoRead();
        location.hash = `#/bible/${r.slug}/${r.chapter}`;
        return `Opening ${r.book} ${r.chapter}. Reading it now.`;
      }
      if (/\blibrary\b/.test(body) && lastSearch.libraryHits.length) {
        const b = lastSearch.libraryHits[0];
        lastSearch = null;
        location.href = "/library/" + b.slug + ".html#autoread";
        return `Opening "${b.title}" from the library.`;
      }
      if (/\bprayer\b/.test(body) && lastSearch.prayerHits.length) {
        lastSearch = null;
        armPendingAutoRead();
        location.hash = "#/prayer/list";
        return "Opening today's prayer. Reading it now.";
      }
    }

    // Explicit search — "search for X", "find X", "look up X" — checked
    // before the fixed intents below so "find the sermon about trust"
    // searches by keyword instead of just opening today's sermon.
    const searchMatch = body.match(/^(?:search(?: for)?|find|look up|look for|do you have (?:anything|something) (?:on|about))\s+(.+)$/);
    if (searchMatch) {
      return await runSearchAcrossApp(searchMatch[1].trim());
    }

    if (/\bsermon\b/.test(body)) {
      const s = SERMONS[0];
      location.href = "/articles/" + s.slug + ".html" + (wantsRead !== false ? "#autoread" : "");
      return `Opening today's sermon — ${s.title}. Reading it now.`;
    }
    if (/\bprayer\b/.test(body) && !/\bbook of\b/.test(body)) {
      armPendingAutoRead();
      location.hash = "#/prayer/list";
      return "Opening today's prayer, and reading it now.";
    }
    if (/\blibrary\b/.test(body)) {
      location.hash = "#/library/list";
      return "Opening the library.";
    }
    if (/\b(the story of jesus|jesus'?s? story|who is jesus|tell me about jesus|about jesus)\b/.test(body)) {
      location.href = "/jesus.html";
      return "Opening the story of Jesus.";
    }
    if (/\bhome\b/.test(body)) {
      location.hash = "#/home";
      return "Opening home.";
    }
    if (/^(read|listen to)\s+(this|it|the page)\b/.test(body)) {
      const hasContent = (currentGetItems || genericReadable)().length > 0;
      startReading();
      return hasContent ? "Reading this page now." : "There's nothing to read on this screen yet.";
    }

    // Bible book / chapter / verse, e.g. "open the book of luke chapter 2 verse 5"
    const bibleMatch = body.match(
      /(?:open|go to|read|show me)?\s*(?:the\s+)?(?:book\s+of\s+)?([a-z]+(?:\s+[a-z]+)?|\d\s+[a-z]+(?:\s+[a-z]+)?)\s*(?:chapter\s*)?(\d+)?\s*(?:(?:verse|:)\s*(\d+))?/i
    );
    if (bibleMatch && bibleMatch[1] && bibleMatch[1].trim().length > 1) {
      const bookPhrase = bibleMatch[1].trim();
      const chapterNum = bibleMatch[2] ? parseInt(bibleMatch[2], 10) : 1;
      const verseNum = bibleMatch[3] ? parseInt(bibleMatch[3], 10) : null;
      const index = await getBibleIndex();
      const book = findBook(bookPhrase, index);
      if (book) {
        const safeChapter = Math.min(Math.max(chapterNum, 1), book.chapters);
        armPendingAutoRead();
        location.hash = `#/bible/${book.slug}/${safeChapter}`;
        return `Opening ${book.name}, chapter ${safeChapter}${verseNum ? ", verse " + verseNum : ""}. Reading it now.`;
      }
      // Not a recognizable book name — fall through to a general search
      // instead of a dead end, in case it's a topic rather than a book.
    }

    // Nothing above matched — treat whatever was said as a search across
    // the whole app instead of giving up.
    return await runSearchAcrossApp(stripped || textRaw);
  }

  function openVerseSheet(bookSlug, bookName, chapter, verse, text) {
    const mark = WFNStore.getMark(bookSlug, chapter, verse) || { color: null, saved: false };
    const colors = ["gold", "green", "blue", "pink"];
    const swatches = colors
      .map((c) => `<button class="swatch swatch-${c}" data-color="${c}" data-active="${mark.color === c ? 1 : 0}" aria-label="Highlight ${c}"></button>`)
      .join("");
    openSheet(`
      <div class="sheet-ref">${esc(bookName)} ${chapter}:${verse}</div>
      <div class="sheet-verse-text">&ldquo;${esc(text)}&rdquo;</div>
      <div class="sheet-row">
        <div class="sheet-row-label">Highlight</div>
        <div class="swatches">${swatches}</div>
      </div>
      <div class="sheet-row">
        <div class="sheet-row-label">Save to My Verses</div>
        <button class="sheet-toggle" id="savedToggle" data-on="${mark.saved ? 1 : 0}"></button>
      </div>
      <div style="display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;">
        <button class="btn btn-outline btn-block" id="copyVerseBtn" type="button" style="flex:1 1 29%;">Copy</button>
        <button class="btn btn-outline btn-block" id="shareVerseBtn" type="button" style="flex:1 1 29%;">Share</button>
        <button class="btn btn-outline btn-block" id="prayVerseBtn" type="button" style="flex:1 1 29%;">Pray</button>
        <button class="btn btn-outline btn-block" id="lookupVerseBtn" type="button" style="flex:1 1 47%;">Lookup</button>
        <button class="btn btn-outline btn-block" id="translateVerseBtn" type="button" style="flex:1 1 47%;">Translate</button>
      </div>
      <div id="verseLookupResult"></div>
      <a class="btn btn-outline btn-block" style="margin-top:10px;" id="addVerseNoteBtn">Add a Note on This Verse</a>
    `);
    const verseRef = `${bookName} ${chapter}:${verse}`;
    const verseShareText = `"${text}" — ${verseRef}`;
    document.getElementById("copyVerseBtn").addEventListener("click", () => {
      if (window.WFNShare) window.WFNShare.copy(verseShareText);
    });
    document.getElementById("shareVerseBtn").addEventListener("click", () => {
      if (window.WFNShare) window.WFNShare.share(verseShareText);
    });
    document.getElementById("prayVerseBtn").addEventListener("click", () => {
      closeSheet();
      if (window.WFNShare) window.WFNShare.pray(text, verseRef);
    });
    // Lookup: define any word of this verse in place — same dictionary
    // pipeline as the Bible reader's own tap-a-word popovers (Bible
    // names/terms first, then a plain English dictionary), just reached
    // from this sheet instead of a per-word tap. Does not touch the
    // reader's own word-tap feature.
    document.getElementById("lookupVerseBtn").addEventListener("click", () => {
      const resultEl = document.getElementById("verseLookupResult");
      if (!window.WFNLookup) { resultEl.innerHTML = `<p class="sheet-row-label" style="margin-top:10px;">Lookup isn't available right now.</p>`; return; }
      const words = Array.from(new Set((text.match(/[A-Za-z']+/g) || [])));
      resultEl.innerHTML = `
        <div class="sheet-row-label" style="margin-top:12px;">Tap a word to look it up</div>
        <div style="display:flex; flex-wrap:wrap; gap:6px; margin:8px 0;">
          ${words.map((w) => `<button type="button" class="btn-outline" data-lookup-word="${esc(w)}" style="border-radius:100px; padding:6px 12px; font-size:12.5px;">${esc(w)}</button>`).join("")}
        </div>
        <div id="verseLookupDef" style="font-size:13.5px; color:var(--ink-2); line-height:1.6;"></div>
      `;
      resultEl.querySelectorAll("[data-lookup-word]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const defEl = document.getElementById("verseLookupDef");
          defEl.innerHTML = `<b>${esc(btn.dataset.lookupWord)}</b> — Looking up…`;
          await window.WFNLookup.renderLookupInto(defEl, btn.dataset.lookupWord);
        });
      });
    });
    // Translate: the whole verse, into any language already added to the
    // app — same pipeline as the Verse of the Day / Declaration translate.
    document.getElementById("translateVerseBtn").addEventListener("click", () => {
      const resultEl = document.getElementById("verseLookupResult");
      if (!window.WFNLookup) { resultEl.innerHTML = `<p class="sheet-row-label" style="margin-top:10px;">Translate isn't available right now.</p>`; return; }
      const opts = window.WFNLookup.TRANSLATE_LANGS.filter((l) => l.code !== "en")
        .map((l) => `<option value="${l.code}">${esc(l.name)}</option>`).join("");
      resultEl.innerHTML = `
        <select class="vod-translate" id="verseTranslateSelect" style="margin-top:12px;" aria-label="Translate this verse"><option value="">Translate this verse…</option>${opts}</select>
        <div id="verseTranslateOut" style="font-size:14.5px; font-style:italic; color:var(--ink); line-height:1.6; margin-top:8px;"></div>
      `;
      document.getElementById("verseTranslateSelect").addEventListener("change", async (e) => {
        const lang = e.target.value;
        const outEl = document.getElementById("verseTranslateOut");
        if (!lang) { outEl.textContent = ""; return; }
        outEl.textContent = "Translating…";
        const out = await window.WFNLookup.translateText(text, lang);
        outEl.textContent = out || text;
        if (!out) {
          outEl.insertAdjacentHTML("afterend", `<div class="sheet-row-label" style="margin-top:4px;">Translation is temporarily unavailable — showing the original English.</div>`);
        }
      });
    });
    sheetBodyEl.querySelectorAll(".swatch").forEach((sw) => {
      sw.addEventListener("click", () => {
        const current = sw.dataset.active === "1";
        const next = current ? null : sw.dataset.color;
        WFNStore.setHighlight(bookSlug, bookName, chapter, verse, text, next);
        sheetBodyEl.querySelectorAll(".swatch").forEach((s) => (s.dataset.active = s === sw && next ? 1 : 0));
        const p = document.querySelector(`#verseList .v[data-verse="${verse}"]`);
        if (p) { if (next) p.dataset.color = next; else delete p.dataset.color; }
      });
    });
    const savedBtn = document.getElementById("savedToggle");
    savedBtn.addEventListener("click", () => {
      const m = WFNStore.toggleSaved(bookSlug, bookName, chapter, verse, text);
      savedBtn.dataset.on = m && m.saved ? 1 : 0;
      const p = document.querySelector(`#verseList .v[data-verse="${verse}"]`);
      if (p) {
        let dot = p.querySelector(".saved-dot");
        if (m && m.saved && !dot) {
          p.insertAdjacentHTML("beforeend", '<span class="saved-dot"></span>');
        } else if ((!m || !m.saved) && dot) {
          dot.remove();
        }
      }
    });
    document.getElementById("addVerseNoteBtn").addEventListener("click", () => {
      openNoteSheet("bible", `bible:${bookSlug}:${chapter}:${verse}`, `${bookName} ${chapter}:${verse}`);
    });
  }

  function openNoteSheet(type, refKey, refLabel, onSaved) {
    openSheet(`
      <h3>Note</h3>
      <div class="sheet-ref">${esc(refLabel)}</div>
      <textarea id="noteText" placeholder="Write what this means to you, what stood out, or a prayer it brings to mind…"></textarea>
      <button class="btn btn-block" id="saveNoteBtn">Save Note</button>
    `);
    const ta = document.getElementById("noteText");
    ta.focus();
    document.getElementById("saveNoteBtn").addEventListener("click", () => {
      if (WFNStore.addNote(type, refKey, refLabel, ta.value)) {
        closeSheet();
        if (onSaved) onSaved();
      }
    });
  }

  async function viewBibleSearch(query) {
    setHeader("Search", true);
    setActiveTab("bible");
    query = decodeURIComponent(query || "");
    viewEl.innerHTML = `
      <div class="search-bar">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
        <input id="bibleSearchInput2" type="search" placeholder="Search the whole Bible…" autocomplete="off" value="${esc(query)}">
      </div>
      <div class="search-status" id="searchStatus">Searching the full King James Bible…</div>
      <div class="search-results" id="searchResults"></div>
    `;
    const input = document.getElementById("bibleSearchInput2");
    input.focus();
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.target.value.trim().length >= 3) {
        location.hash = "#/bible/search/" + encodeURIComponent(e.target.value.trim());
      }
    });
    if (query.trim().length < 3) {
      document.getElementById("searchStatus").textContent = "Type at least 3 characters to search.";
      return;
    }
    const results = await WFNBible.search(query, 80);
    const statusEl = document.getElementById("searchStatus");
    const resultsEl = document.getElementById("searchResults");
    if (!results.length) {
      statusEl.textContent = `No verses found for “${query}”.`;
      return;
    }
    statusEl.textContent = `${results.length}${results.length === 80 ? "+" : ""} result${results.length === 1 ? "" : "s"} for “${query}”`;
    const re = new RegExp("(" + query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig");
    resultsEl.innerHTML = results
      .map((r) => {
        const highlighted = esc(r.text).replace(re, "<mark>$1</mark>");
        return `<a class="result" href="#/bible/${r.slug}/${r.chapter}">
          <div class="result-ref">${esc(r.book)} ${r.chapter}:${r.verse}</div>
          <div class="result-text">${highlighted}</div>
        </a>`;
      })
      .join("");
  }

  function viewSermonsIntro() {
    setHeader("Sermons", true);
    setActiveTab("sermons");
    const skip = gateSkipped("sermons");
    const s = SERMONS[0];
    viewEl.innerHTML = `
      <div class="gate-stage">
        <div class="gate-inner">
          <div class="gate-back">
            <div class="gate-back-top">
              <button class="gate-back-close" data-gate-close type="button">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 19l-7-7 7-7"/></svg>
                Close
              </button>
            </div>
            <div class="gate-back-body">
              <div class="gate-kicker" style="color:var(--blue);">You're About to Hear the Word Preached</div>
              <h2 class="gate-back-headline">A recording still carries the voice.</h2>
              <p class="gate-back-text">Listen the way you would in the room — attentive, unhurried, testing what you hear against Scripture. Let the Holy Spirit, not the speaker alone, be the One who settles it in your heart.</p>
            </div>
            <div class="gate-preview-card" style="background:linear-gradient(165deg,#E9F0F4 0%,#D3E1E9 100%); border:1px solid rgba(94,124,148,0.28);">
              <svg class="gate-preview-watermark" viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="75" fill="none" stroke="#5E7C94" stroke-width="1.4"/><circle cx="80" cy="80" r="50" fill="none" stroke="#5E7C94" stroke-width="1.4"/></svg>
              <span class="gate-preview-badge" style="color:#3E586D;">${esc(s.ref)}</span>
              <h3 class="gate-preview-title">${esc(s.title)}</h3>
              <p class="gate-preview-text" style="color:#3E4A52;">${esc(s.excerpt)}</p>
              <a class="gate-preview-cta" style="background:#5E7C94;" href="/articles/${s.slug}.html">Watch the Message <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#FFFDF8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></a>
            </div>
            <p class="gate-footnote">&ldquo;Prove all things; hold fast that which is good.&rdquo; &mdash; 1 Thessalonians 5:21</p>
          </div>

          <div class="gate-front gate-front--unroll" data-gate-trigger role="button" tabindex="0" aria-expanded="false" aria-label="Tap to unroll the message" style="background:linear-gradient(155deg,#7E9BB0 0%,#5E7C94 46%,#45617A 100%);">
            <div class="gate-spine-l" style="background:linear-gradient(180deg, rgba(0,0,0,0.3), rgba(0,0,0,0)); left:0; right:0; top:0; bottom:auto; height:30px; width:auto;"></div>
            ${gateEmblemRing(`
              <rect x="51" y="34" width="18" height="30" rx="9" fill="none" stroke="#FDFBF5" stroke-width="2.2"/>
              <path d="M42 58 a18 18 0 0 0 36 0" fill="none" stroke="#FDFBF5" stroke-width="2.2" stroke-linecap="round"/>
              <line x1="60" y1="76" x2="60" y2="86" stroke="#FDFBF5" stroke-width="2.2" stroke-linecap="round"/>
              <line x1="50" y1="86" x2="70" y2="86" stroke="#FDFBF5" stroke-width="2.2" stroke-linecap="round"/>
            `)}
            <div class="gate-front-eyebrow">Recorded Messages</div>
            <h1 class="gate-front-title">Sermons</h1>
            <div class="gate-front-rule"></div>
            <p class="gate-front-text">A sermon on a screen is still a sermon preached. The same discernment, the same open Bible beside you, the same test of Scripture applies here as it would from a pew.</p>
            <p class="gate-front-text italic">Ask the Holy Spirit to confirm every word before you carry it with you.</p>
            <p class="gate-front-verse">&ldquo;Faith cometh by hearing, and hearing by the word of God.&rdquo; &mdash; Romans 10:17</p>
            <div class="gate-front-cta">
              <span>Tap to Unroll the Message</span>
              <svg class="gate-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFDF8" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v15M12 19l-6-6M12 19l6-6"/></svg>
            </div>
          </div>
        </div>
      </div>

      <div class="bible-intro-callout">
        <div class="ico" style="background:var(--blue);"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 3l1.9 5.8H20l-4.9 3.6 1.9 5.8L12 14.6l-5 3.6 1.9-5.8L4 8.8h6.1z"/></svg></div>
        <div>
          <h3>A Recorded Message Is Still a Sermon</h3>
          <p>Hearing a sermon through a speaker doesn't make it less preached. The anointing on a message isn't bound to a stage — it travels with the words, however they reach you.</p>
          <p>Keep an open Bible beside you as you listen, and let what you hear send you back to Scripture rather than replace it.</p>
        </div>
      </div>

      <a class="btn btn-block" id="sermonsIntroEnter" href="#/sermons/list">Listen to Sermons</a>
      <label class="gate-skip">
        <input type="checkbox" data-gate-skip ${skip ? "checked" : ""}>
        Don't show this page again
      </label>
    `;
    wireGate("sermons");
  }

  function viewSermonsList() {
    setHeader("Sermons", true);
    setActiveTab("sermons");
    hideNoteFab();
    const notes = WFNStore.getNotes();
    const noteCount = (slug) => notes.filter((n) => n.refKey === `sermon:${slug}`).length;
    viewEl.innerHTML = SERMONS.map((s) => {
      const nc = noteCount(s.slug);
      return `
      <div class="entry" style="padding-bottom:12px;">
        <a href="/articles/${s.slug}.html" style="display:block;">
          <div class="entry-top">
            <span class="entry-badge">${esc(s.ref)}</span>
            <span class="entry-date">${esc(s.date)}</span>
          </div>
          <h2 class="entry-title">${esc(s.title)}</h2>
          <p class="entry-excerpt">${esc(s.excerpt)}</p>
        </a>
        <div style="margin-top:12px; padding-top:12px; border-top:1px solid var(--border); display:flex; justify-content:flex-end;">
          <button class="sermon-note-btn" data-slug="${s.slug}" data-title="${esc(s.title)}" style="background:none; border:none; display:flex; align-items:center; gap:6px; font-size:12.5px; font-weight:600; color:var(--gold); padding:0;">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>
            ${nc ? `${nc} Note${nc === 1 ? "" : "s"}` : "Add Note"}
          </button>
        </div>
      </div>`;
    }).join("");
    viewEl.querySelectorAll(".sermon-note-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        openNoteSheet("sermon", `sermon:${btn.dataset.slug}`, btn.dataset.title, viewSermonsList);
      });
    });
  }

  // ---------------------------------------------------------------------
  // Bible Study: a short daily in-app teaching (distinct from the Sermon
  // track) — written in an apostolic, orator-style voice. List + detail
  // both render fully in-app (no external article page).
  // ---------------------------------------------------------------------

  function viewStudyList() {
    setHeader("Bible Study", true);
    setActiveTab("bible");
    viewEl.innerHTML = `
      <div class="bible-intro-callout" style="margin-bottom:16px;">
        <div class="ico" style="background:#DCEEE6;"><svg viewBox="0 0 24 24" fill="none" stroke="#1F6E52" stroke-width="1.9"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg></div>
        <div>
          <h3>A New Study Every Day</h3>
          <p>Spontaneous, unpredictable, and taken seriously — a parable, a verse, a character, a doctrine. Something different each morning, always worth your full attention.</p>
        </div>
      </div>
    ` + BIBLE_STUDY.map((s) => `
      <div class="entry" style="padding-bottom:18px;">
        <a href="#/study/${esc(s.slug)}" style="display:block;">
          <div class="entry-top">
            <span class="entry-badge" style="color:#1F6E52; background:#DCEEE6;">${esc(s.verses[0].ref)}</span>
            <span class="entry-date">${esc(s.date)}</span>
          </div>
          <h2 class="entry-title">${esc(s.title)}</h2>
          <p class="entry-excerpt">${esc(s.excerpt)}</p>
        </a>
      </div>`).join("");
  }

  function viewStudyDetail(slug) {
    const s = BIBLE_STUDY.find((x) => x.slug === slug) || BIBLE_STUDY[0];
    setHeader("Bible Study", true);
    setActiveTab("bible");
    viewEl.innerHTML = `
      <div class="entry-top" style="margin-bottom:10px;">
        <span class="entry-badge" style="color:#1F6E52; background:#DCEEE6;">${esc(s.verses[0].ref)}</span>
        <span class="entry-date">${esc(s.date)}</span>
      </div>
      <h1 class="entry-title" style="font-size:1.7rem; line-height:1.22; margin-bottom:16px;">${esc(s.title)}</h1>
      ${s.poster ? `<figure style="margin:0 0 18px;"><img src="${esc(s.poster)}" width="1440" height="1800" alt="${esc(s.posterAlt || ("Poster for " + s.title))}" style="display:block; width:100%; height:auto; border-radius:18px; box-shadow:0 20px 44px -22px rgba(20,12,6,0.5);" onerror="this.parentNode.style.display='none'"></figure>` : ""}
      ${s.verses.map((v) => `
      <div class="card" style="border-left:5px solid #1F6E52; margin-bottom:14px;">
        <p style="font-family:var(--font-display,'Fraunces',Georgia,serif); font-style:italic; font-size:17px; line-height:1.6; color:var(--ink);">&ldquo;${esc(v.text)}&rdquo;</p>
        <p style="margin-top:10px; font-size:12.5px; font-weight:700; letter-spacing:0.06em; text-transform:uppercase; color:#1F6E52;">${esc(v.ref)}</p>
      </div>`).join("")}
      <div class="study-body" style="margin-top:8px;">
        ${s.body.map((p) => `<p style="font-size:16px; line-height:1.75; color:var(--ink-2); margin-bottom:16px;">${esc(p)}</p>`).join("")}
      </div>
      <a class="btn btn-block" href="#/study" style="margin-top:8px;">More Studies</a>
    `;
  }

  // ---------------------------------------------------------------------
  // Dreams & Discernment — an evergreen support resource (not daily
  // content like BIBLE_STUDY) for people who wake up confused or afraid
  // after a dream and don't know what to do with it. Deliberately
  // balanced: takes dreams seriously as something Scripture treats as
  // real, while steering away from fear, obsessive interpretation, or
  // treating every image as a message. Points toward real support —
  // prayer, this community, pastoral counselling, and professional
  // therapy — rather than offering clinical or diagnostic guidance.
  // ---------------------------------------------------------------------
  function viewDreams() {
    setHeader("Dreams & Discernment", true);
    setActiveTab("home");
    viewEl.innerHTML = `
      <div class="bible-intro-callout" style="margin-bottom:18px; background:#EFE9F6;">
        <div class="ico" style="background:#DED0F0;"><svg viewBox="0 0 24 24" fill="none" stroke="#5B3F8C" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg></div>
        <div>
          <h3>You're Not Alone in This</h3>
          <p>A strange dream. A nightmare that left you shaken. A recurring one you can't shake off. Millions of people wake up every day carrying something they don't know what to do with — confused, a little afraid, not sure if it means anything at all. You don't have to figure it out by yourself.</p>
        </div>
      </div>

      <div class="study-body">
        <h2 style="font-size:1.25rem; margin-bottom:10px;">What Scripture Actually Says</h2>
        <p style="font-size:16px; line-height:1.75; color:var(--ink-2); margin-bottom:16px;">The Bible never pretends dreams are nothing. God spoke to Joseph through dreams before anyone believed him (Genesis 37), warned Daniel and kings through them (Daniel 2), and Peter stood up at Pentecost and declared it as a sign of the Spirit being poured out: "your old men shall dream dreams" (Acts 2:17, quoting Joel 2:28). So no — your dream life isn't irrelevant to God.</p>
        <p style="font-size:16px; line-height:1.75; color:var(--ink-2); margin-bottom:16px;">But Scripture is just as clear that not every dream is a message, and chasing meaning in every single one is its own trap: "a dream cometh through the multitude of business" (Ecclesiastes 5:3) — sometimes a dream is just your mind processing a long day, not heaven sending you a code to crack. And Jeremiah drew a sharp line for people obsessed with decoding dreams instead of just living by what God had already plainly said: "let him that hath a dream tell a dream; and he that hath my word, let him speak my word faithfully" (Jeremiah 23:28). Discernment, not panic. Attention, not obsession.</p>

        <h2 style="font-size:1.25rem; margin:28px 0 10px;">If the Dream Frightened You</h2>
        <p style="font-size:16px; line-height:1.75; color:var(--ink-2); margin-bottom:16px;">If you woke up afraid, start here: a dream — even a dark, disturbing one — does not have authority over your life. You do not need to relive it, replay it, or dissect every image before you can have peace again. Bring it to God plainly, in your own words, and then release it. You are not required to understand everything you dreamed to be free from it.</p>
        <div class="card" style="border-left:5px solid #5B3F8C; margin-bottom:16px; background:#FAF8FD;">
          <p style="font-family:var(--font-display,'Fraunces',Georgia,serif); font-style:italic; font-size:16.5px; line-height:1.65; color:var(--ink);">"Father, I will not carry fear from what I saw in my sleep. You did not give me a spirit of fear, but of power, and of love, and of a sound mind (2 Timothy 1:7). Whatever that dream was, I hand it to You now. I will not dwell on it, decode it in fear, or let it set the tone for my day. I lie down in peace tonight, and I rise in peace tomorrow, because You are the One who keeps me — in my sleep and out of it. In Jesus' name, amen."</p>
        </div>
        <p style="font-size:16px; line-height:1.75; color:var(--ink-2); margin-bottom:16px;">Say that out loud if you need to. Scripture, spoken, carries weight in a moment like this — more than silently stewing over what a symbol might have meant.</p>

        <h2 style="font-size:1.25rem; margin:28px 0 10px;">When to Bring In More Support</h2>
        <p style="font-size:16px; line-height:1.75; color:var(--ink-2); margin-bottom:16px;">Here's something worth saying plainly, because a lot of believers never hear it from a pulpit: if a nightmare keeps coming back, if it's tied to something painful you've lived through, or if it's genuinely disturbing your sleep, your peace, or your ability to function — that is not a sign your faith is weak. It's a sign you need more than a prayer said alone at midnight, and reaching for that help is wisdom, not a failure.</p>
        <ul style="font-size:16px; line-height:1.85; color:var(--ink-2); margin:0 0 16px; padding-left:22px;">
          <li style="margin-bottom:10px;"><strong style="color:var(--ink);">Pray it through with someone, not just alone.</strong> Bring it to a trusted prayer partner or our WFN prayer community — say it out loud to another believer instead of letting it live only in your head at 3am.</li>
          <li style="margin-bottom:10px;"><strong style="color:var(--ink);">Talk to a pastor or spiritual leader you trust.</strong> Someone who knows you can offer real, grounded wisdom — not a generic interpretation, but actual care for your specific life.</li>
          <li style="margin-bottom:10px;"><strong style="color:var(--ink);">Consider a licensed counselor or therapist, especially for recurring nightmares.</strong> Recurring nightmares are a recognized and treatable experience, and they're often connected to stress, grief, or things your mind hasn't fully processed yet. A licensed therapist is trained to help with exactly that — this is wise stewardship of the mind God gave you, not a lack of trust in Him.</li>
          <li><strong style="color:var(--ink);">Faith and professional help were never in competition.</strong> Prayer brings peace for your spirit. Counseling and therapy bring support for your mind and your story. God works through both — using one doesn't mean you believed too little in the other.</li>
        </ul>

        <h2 style="font-size:1.25rem; margin:28px 0 10px;">🔥 Tonight's Fire Prayer</h2>
        <p style="font-size:16px; line-height:1.75; color:var(--ink-2); margin-bottom:16px;">Since we can never know what you'll actually dream, this isn't a prayer about one scene or symbol — it's a shield prayer, fresh every midnight, that covers you before you ever close your eyes. Fiery, prophetic, and built to break every yoke the night season tries to set.</p>
        <a class="home-row" href="#/dreams/fire">
          <div class="ico" style="background:#2A1333;"><svg viewBox="0 0 24 24" fill="none" stroke="#FDBA74" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2s4 4 4 9a4 4 0 0 1-8 0c0-2 1-3 1-3s1 2 2 2c1.5 0 1-2 1-3 0-2-2-4-2-6 0 0 2 1 2-1z"/><path d="M8 17a4 4 0 0 0 8 0"/></svg></div>
          <div class="body"><h3>${esc(DREAM_FIRE_PRAYER.title)}</h3><p>Updated daily at midnight &middot; pray it now &rarr;</p></div>
        </a>
        <a class="home-row" href="#/dreams/archive" style="margin-top:10px;">
          <div class="ico" style="background:#EFE9F6;"><svg viewBox="0 0 24 24" fill="none" stroke="#5B3F8C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8"/><path d="M10 12h4"/></svg></div>
          <div class="body"><h3>Fire Prayer Archive</h3><p>Every fire prayer posted so far &middot; pray any night again &rarr;</p></div>
        </a>
      </div>
    `;
  }

  // Archive of every past Fire Prayer (app/data/dream-archive.json, newest
  // first; the midnight task prepends each new prayer). Network-first in
  // the service worker so a new night's entry shows up straight away.
  let dreamArchivePromise = null;
  function getDreamArchive() {
    if (!dreamArchivePromise) {
      dreamArchivePromise = fetch("/app/data/dream-archive.json", { cache: "no-cache" })
        .then((r) => (r.ok ? r.json() : { prayers: [] }))
        .catch(() => { dreamArchivePromise = null; return { prayers: [] }; });
    }
    return dreamArchivePromise;
  }

  function viewDreamArchive() {
    setHeader("Fire Prayer Archive", true);
    setActiveTab("home");
    viewEl.innerHTML = `<p style="color:var(--ink-3); padding:20px 0;">Loading the archive&hellip;</p>`;
    getDreamArchive().then((data) => {
      const list = (data.prayers || []).slice();
      if (!list.some((p) => p.title === DREAM_FIRE_PRAYER.title)) {
        list.unshift({ id: "tonight", date: DREAM_FIRE_PRAYER.date, title: DREAM_FIRE_PRAYER.title, intro: DREAM_FIRE_PRAYER.intro, points: DREAM_FIRE_PRAYER.points });
      }
      viewEl.innerHTML = `
        <div class="bible-intro-callout" style="margin-bottom:18px; background:#2A1333;">
          <div class="ico" style="background:#43205A;"><svg viewBox="0 0 24 24" fill="none" stroke="#FDBA74" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2s4 4 4 9a4 4 0 0 1-8 0c0-2 1-3 1-3s1 2 2 2c1.5 0 1-2 1-3 0-2-2-4-2-6 0 0 2 1 2-1z"/><path d="M8 17a4 4 0 0 0 8 0"/></svg></div>
          <div>
            <h3 style="color:#FDF2E3;">Every Fire Prayer, in One Place</h3>
            <p style="color:#E3D3C9;">${list.length} shield prayers against dream attacks so far, newest first. A new one is added every midnight &mdash; pray any of them again tonight.</p>
          </div>
        </div>
        ${list.map((p, i) => `
        <a class="entry" href="#/dreams/fire/${esc(i === 0 && p.title === DREAM_FIRE_PRAYER.title ? "" : p.id)}" style="display:block; margin-bottom:12px;">
          <div class="entry-top">
            <span class="entry-badge" style="color:#C2410C; background:#FDEBDD;">${i === 0 && p.title === DREAM_FIRE_PRAYER.title ? "Tonight" : "Fire Prayer"}</span>
            <span class="entry-date">${esc(p.date)}</span>
          </div>
          <h2 class="entry-title">${esc(p.title)}</h2>
          <p class="entry-excerpt">${esc(p.intro)}</p>
          <span class="entry-link">Pray it &rarr;</span>
        </a>`).join("")}
      `;
    });
  }

  // Tonight's Fire Prayer Against Dream Attacks — standalone daily page,
  // reached from the bottom of the evergreen Dreams & Discernment post.
  // Refreshed every midnight (DREAM_FIRE_PRAYER above). The back arrow in
  // the header is this page's close toggle, same convention as every
  // other routed view in the app.
  function viewDreamFire(id) {
    if (id) {
      setHeader("Fire Prayer", true);
      setActiveTab("home");
      getDreamArchive().then((data) => {
        const p = (data.prayers || []).find((x) => x.id === id);
        renderDreamFire(p || DREAM_FIRE_PRAYER, !!p);
      });
      return;
    }
    renderDreamFire(DREAM_FIRE_PRAYER, false);
  }

  function renderDreamFire(P, fromArchive) {
    setHeader("Fire Prayer", true);
    setActiveTab("home");
    viewEl.innerHTML = `
      <div class="bible-intro-callout" style="margin-bottom:18px; background:#2A1333;">
        <div class="ico" style="background:#43205A;"><svg viewBox="0 0 24 24" fill="none" stroke="#FDBA74" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2s4 4 4 9a4 4 0 0 1-8 0c0-2 1-3 1-3s1 2 2 2c1.5 0 1-2 1-3 0-2-2-4-2-6 0 0 2 1 2-1z"/><path d="M8 17a4 4 0 0 0 8 0"/></svg></div>
        <div>
          ${fromArchive ? `<p style="color:#FDBA74; font-size:11.5px; font-weight:700; letter-spacing:0.12em; text-transform:uppercase; margin-bottom:4px;">From the archive &middot; ${esc(P.date)}</p>` : ""}
          <h3 style="color:#FDF2E3;">${esc(P.title)}</h3>
          <p style="color:#E3D3C9;">${esc(P.intro)}</p>
        </div>
      </div>
      <div class="study-body">
        ${P.points.map(function (pt, i) {
          return '<div class="card" style="border-left:5px solid #FDBA74; background:#FAF8FD; margin-bottom:14px;">'
            + '<p style="font-family:var(--font-display,\'Fraunces\',Georgia,serif); font-style:italic; font-size:16.5px; line-height:1.65; color:var(--ink);"><strong style="font-style:normal; color:#C2410C;">' + (i + 1) + '.</strong> ' + esc(pt) + '</p>'
            + '</div>';
        }).join("")}
        <a class="home-row" href="#/dreams/archive" style="margin-top:8px;">
          <div class="ico" style="background:#EFE9F6;"><svg viewBox="0 0 24 24" fill="none" stroke="#5B3F8C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8"/><path d="M10 12h4"/></svg></div>
          <div class="body"><h3>Fire Prayer Archive</h3><p>Every fire prayer posted so far &rarr;</p></div>
        </a>
      </div>
    `;
  }

  function viewPrayerIntro() {
    setHeader("Prayer", true);
    setActiveTab("prayer");
    const skip = gateSkipped("prayer");
    viewEl.innerHTML = `
      <div class="gate-stage">
        <div class="gate-inner">
          <div class="gate-back">
            <div class="gate-door-glow"></div>
            <div class="gate-back-top">
              <button class="gate-back-close" data-gate-close type="button">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 19l-7-7 7-7"/></svg>
                Close
              </button>
            </div>
            <div class="gate-back-body">
              <div class="gate-kicker" style="color:#AD7A7A;">You Are In the Secret Place</div>
              <h2 class="gate-back-headline">The door is shut. He sees you here.</h2>
              <p class="gate-back-text">Wherever you are, let this be your closet — put away distraction, quiet your heart, and pray in secret to the Father who sees in secret. Let the Spirit pray through you where words run out.</p>
            </div>
            <div class="gate-preview-card" style="background:linear-gradient(165deg,#F3E7E6 0%,#E8D2D0 100%); border:1px solid rgba(173,122,122,0.28);">
              <svg class="gate-preview-watermark" viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="75" fill="none" stroke="#AD7A7A" stroke-width="1.4"/><circle cx="80" cy="80" r="50" fill="none" stroke="#AD7A7A" stroke-width="1.4"/></svg>
              <span class="gate-preview-badge" style="color:#7A4F4F;">Today's Declaration</span>
              <p class="gate-preview-text" style="color:#4C3330; font-style:italic;">&ldquo;Father, You did not leave me in darkness to fight my way out — You delivered me&hellip;&rdquo;</p>
              <a class="gate-preview-cta" style="background:#AD7A7A;" href="#/prayer/list">Continue in Prayer <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#FFFDF8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></a>
            </div>
            <p class="gate-footnote">&ldquo;When thou prayest, enter into thy closet, and when thou hast shut thy door, pray to thy Father.&rdquo; &mdash; Matthew 6:6</p>
          </div>

          <div class="gate-front gate-front--door" data-gate-trigger role="button" tabindex="0" aria-expanded="false" aria-label="Tap to enter the prayer closet" style="background:linear-gradient(155deg,#C79992 0%,#AD7A7A 46%,#875D5D 100%);">
            <div class="gate-spine-l"></div><div class="gate-spine-r"></div>
            <div class="gate-door-panel"></div>
            <div class="gate-door-handle"></div>
            ${gateEmblemRing(`
              <path d="M60 84s-20-13-27-25a16 16 0 0 1 27-17 16 16 0 0 1 27 17c-7 12-27 25-27 25z" fill="none" stroke="#FDFBF5" stroke-width="2.2" stroke-linejoin="round"/>
            `)}
            <div class="gate-front-eyebrow">Enter the Secret Place</div>
            <h1 class="gate-front-title">Prayer</h1>
            <div class="gate-front-rule"></div>
            <p class="gate-front-text">A prayer prayed through a screen is still a prayer prayed. Shut out the noise around you the way you would behind a closet door, and come with an undivided heart.</p>
            <p class="gate-front-text italic">The Spirit Himself intercedes for us with groanings words cannot utter.</p>
            <p class="gate-front-verse">&ldquo;The effectual fervent prayer of a righteous man availeth much.&rdquo; &mdash; James 5:16</p>
            <div class="gate-front-cta">
              <span>Tap to Enter</span>
              <svg class="gate-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFDF8" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v15M12 19l-6-6M12 19l6-6"/></svg>
            </div>
          </div>
        </div>
      </div>

      <div class="bible-intro-callout">
        <div class="ico" style="background:#AD7A7A;"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 3l1.9 5.8H20l-4.9 3.6 1.9 5.8L12 14.6l-5 3.6 1.9-5.8L4 8.8h6.1z"/></svg></div>
        <div>
          <h3>Shut the Door, Even on a Screen</h3>
          <p>Jesus didn't ask for a building — He asked for a shut door and an undivided heart. Wherever you tap "Enter," let that moment become your closet: phone on silent, heart unguarded before God.</p>
          <p>Prayer here is not less real for being typed, read, or declared alone in a room. Heaven still hears it the same.</p>
        </div>
      </div>

      <a class="btn btn-block" id="prayerIntroEnter" href="#/prayer/list">Enter Prayer</a>
      <label class="gate-skip">
        <input type="checkbox" data-gate-skip ${skip ? "checked" : ""}>
        Don't show this page again
      </label>
    `;
    wireGate("prayer");
  }

  function viewPrayer() {
    setHeader("Prayer", true);
    setActiveTab("prayer");
    const declarationPlain = DECLARATION.lines.filter((l) => l).join(" ");
    const declarationLinesHtml = DECLARATION.lines
      .map((l, i) => (l ? `<p class="decl-line" id="declarationLine-${i}">${esc(l)}</p>` : `<div class="decl-break"></div>`))
      .join("");
    const pointsHtml = PRAYER_POINTS.map(
      (p, i) => `<div class="prayer-item"><div class="num">${i + 1}</div><p id="prayerPointText-${i}">${esc(p)}</p></div>`
    ).join("");
    viewEl.innerHTML = `
      <div class="declaration-box">
        ${bgScenesHtml()}
        <div class="declaration-overlay"></div>
        <div class="declaration-content">
          <div class="declaration-header">
            <img class="declaration-avatar" src="/assets/oladapo-portrait.jpg" alt="Oladapo Olaleye">
            <span class="declaration-name">Oladapo Olaleye ${verifiedBadgeSvg()}</span>
          </div>
          <div class="declaration-label">Today's Declaration</div>
          <div class="declaration-text" id="declarationText">${declarationLinesHtml}</div>
          <div class="declaration-ref">${esc(DECLARATION.ref)}</div>
          <div style="display:flex; gap:8px; margin-top:14px; flex-wrap:wrap;">
            <button class="vod-translate" id="copyDeclarationBtn" type="button" style="flex:1 1 29%; font-weight:700;">Copy</button>
            <button class="vod-translate" id="shareDeclarationBtn" type="button" style="flex:1 1 29%; font-weight:700;">Share</button>
            <button class="vod-translate" id="lookupDeclarationBtn" type="button" style="flex:1 1 29%; font-weight:700;">Lookup</button>
            <select class="vod-translate" id="prayerTranslate" aria-label="Translate the declaration and prayer points" style="flex:1 1 100%;">${translateLangOptions()}</select>
          </div>
          <div id="declarationLookupResult"></div>
        </div>
      </div>
      <p class="translate-note" id="prayerTranslateNote" hidden></p>

      <div class="section-label">Pray This With Us</div>
      <div class="card" style="margin-bottom:20px;" id="prayerPointsCard">${pointsHtml}</div>

      <div class="section-label">Prayer &amp; Bible Study</div>
      <div class="card stack" style="margin-bottom:20px;">
        <p style="font-size:13.5px; color:var(--ink-2); line-height:1.6;">Join a daily WhatsApp group for prayer requests, Bible study, and encouragement with the WFN family.</p>
        <a class="btn btn-block" href="https://chat.whatsapp.com/J0JkLpylQiVKTHKcJkaKEs?s=cl&amp;p=i&amp;mlu=4&amp;ilr=4&amp;iam=0" target="_blank" rel="noopener">Join on WhatsApp</a>
      </div>

      <div class="section-label">The Prayer Circle</div>
      <div class="card stack" style="margin-bottom:16px;">
        <p style="font-size:13.5px; color:var(--ink-2); line-height:1.6;">A live, corporate prayer call &mdash; built on scripture, led in declaration. Tuesdays, 1:00&ndash;2:00 AM ET (Toronto) / 6:00&ndash;7:00 AM WAT (Lagos), via X Spaces.</p>
        <a class="btn btn-outline btn-block" href="https://x.com/wfnglobal" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true" style="flex-shrink:0;"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>Join the Circle on X</a>
      </div>
    `;
    setReadable(() => [
      "Today's Declaration.",
      declarationPlain,
      "Pray this with us.",
      ...PRAYER_POINTS
    ]);
    document.getElementById("prayerTranslate").addEventListener("change", (e) => {
      const pairs = [];
      DECLARATION.lines.forEach((l, i) => {
        if (!l) return;
        const el = document.getElementById(`declarationLine-${i}`);
        if (el) pairs.push({ el, original: l });
      });
      PRAYER_POINTS.forEach((p, i) => {
        pairs.push({ el: document.getElementById(`prayerPointText-${i}`), original: p });
      });
      translateInto(pairs, e.target.value, document.getElementById("prayerTranslateNote"));
    });
    document.getElementById("copyDeclarationBtn").addEventListener("click", () => {
      if (window.WFNShare) window.WFNShare.copy(`${declarationPlain} — ${DECLARATION.ref}`);
    });
    document.getElementById("shareDeclarationBtn").addEventListener("click", () => {
      if (window.WFNShare) window.WFNShare.share(`${declarationPlain} — ${DECLARATION.ref}`);
    });
    // Lookup: define any word from today's declaration — same dictionary
    // pipeline as the Bible verse sheet's Lookup button (Bible names/terms
    // first, then a plain English dictionary). The declaration runs much
    // longer than a single verse, so instead of listing every word as a
    // button (unwieldy at this length), this opens a small "type a word"
    // field — selecting a word in the text above also works, via the
    // same site-wide selection toolbar every page already has. The Bible
    // tab's own per-word tap definitions are untouched either way.
    document.getElementById("lookupDeclarationBtn").addEventListener("click", () => {
      const resultEl = document.getElementById("declarationLookupResult");
      if (!window.WFNLookup) { resultEl.innerHTML = `<p class="sheet-row-label" style="margin-top:10px;">Lookup isn't available right now.</p>`; return; }
      resultEl.innerHTML = `
        <div style="display:flex; gap:6px; margin-top:12px;">
          <input type="text" id="declarationLookupInput" placeholder="Type a word to look up" style="flex:1; min-width:0; padding:9px 12px; border-radius:100px; border:1px solid rgba(255,253,248,0.25); background:rgba(255,253,248,0.08); color:#F6EAD2; font-size:13.5px;">
          <button type="button" class="vod-translate" id="declarationLookupGo" style="font-weight:700;">Go</button>
        </div>
        <div id="declarationLookupDef" style="font-size:13.5px; color:var(--ink-2); line-height:1.6; margin-top:8px;"></div>
      `;
      const input = document.getElementById("declarationLookupInput");
      const defEl = document.getElementById("declarationLookupDef");
      input.focus();
      async function go() {
        const w = (input.value || "").trim();
        if (!w) return;
        defEl.innerHTML = `<b>${esc(w)}</b> — Looking up…`;
        await window.WFNLookup.renderLookupInto(defEl, w);
      }
      document.getElementById("declarationLookupGo").addEventListener("click", go);
      input.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); go(); } });
    });
  }

  var LIBRARY_BOOKS = [
    {
      badge: "Book Thirteen", slug: "the-valley-of-baca",
      top: "THE VALLEY", bottom: "OF BACA",
      bg0: "#2E1F3E", bg1: "#1A1226", bg2: "#07050C",
      gold0: "#FFE8C4", gold1: "#E4AE62",
      cover: "assets/library/the-valley-of-baca-cover.jpg",
      title: "The Valley of Baca",
      desc: "For the one walking through grief — eight chapters from Rachel's weeping to the empty tomb, with a true story and Ellen's, on sorrowing with hope and making the valley a well."
    },
    {
      badge: "Book Twelve", slug: "not-passed-this-way-before",
      top: "NOT PASSED", bottom: "THIS WAY BEFORE",
      bg0: "#0E2B30", bg1: "#0A1A20", bg2: "#04080C",
      gold0: "#FFEBC0", gold1: "#E5B05A",
      cover: "assets/library/not-passed-this-way-before-cover.jpg",
      title: "Not Passed This Way Before",
      desc: "For the season you never planned — eight chapters from the Jordan's edge to a way in the wilderness, with a true story and Megan's, on stepping into the unknown with God."
    },
    {
      badge: "Book Eleven", slug: "the-one-talent",
      top: "THE ONE", bottom: "TALENT",
      bg0: "#12301F", bg1: "#0A1C13", bg2: "#040A07",
      gold0: "#FFE9B8", gold1: "#E2AE4E",
      cover: "assets/library/the-one-talent-cover.jpg",
      title: "The One Talent",
      desc: "For the believer who feels small, overlooked or behind — eight chapters from the buried talent to the day of small things, with a true story and Ryan's, on refusing to bury what God gave you."
    },
    {
      badge: "Book Ten", slug: "made-again",
      top: "MADE", bottom: "AGAIN",
      bg0: "#43190F", bg1: "#1F0D0A", bg2: "#080507",
      gold0: "#FFE3C4", gold1: "#E0703C",
      cover: "assets/library/made-again-cover.jpg",
      title: "Made Again",
      desc: "For the believer whose wound is self-inflicted — eight chapters from the potter's house to the years the locust ate, with Richard's story, on the God who makes broken vessels again."
    },
    {
      badge: "Book Nine", slug: "sufficient-unto-the-day",
      top: "SUFFICIENT", bottom: "UNTO THE DAY",
      bg0: "#10293A", bg1: "#0A1824", bg2: "#04070D",
      gold0: "#FFE9B8", gold1: "#E8B25C",
      cover: "assets/library/sufficient-unto-the-day-cover.jpg",
      title: "Sufficient Unto the Day",
      desc: "For the mind that lies awake rehearsing tomorrow — eight chapters from the birds of the air to daily bread, with Michael's story, on carrying only what today hands you."
    },
    {
      badge: "Book Eight", slug: "hold-up-his-hands",
      top: "HOLD UP", bottom: "HIS HANDS",
      bg0: "#3D2210", bg1: "#1D0F08", bg2: "#07050A",
      gold0: "#FFE7B8", gold1: "#F2A23E",
      cover: "assets/library/hold-up-his-hands-cover.jpg",
      title: "Hold Up His Hands",
      desc: "For the strong one everybody leans on — eight chapters from Moses' heavy hands to \"bear ye one another's burdens,\" with Joy's story, on letting God and others hold up your arms."
    },
    {
      badge: "Book Seven", slug: "but-if-not",
      top: "BUT IF", bottom: "NOT",
      bg0: "#3A1410", bg1: "#1C0A0B", bg2: "#08040A",
      gold0: "#FFE7B8", gold1: "#EC9A3A",
      cover: "assets/library/but-if-not-cover.jpg",
      title: "But If Not",
      desc: "For the believer who prayed right and still heard no — eight chapters from the furnace to Hebrews 11, with Grace's story, on faith that stands when the answer doesn't come."
    },
    {
      badge: "Book Six", slug: "detained-in-the-village",
      top: "DETAINED", bottom: "IN THE VILLAGE",
      bg0: "#0F1A44", bg1: "#1B2457", bg2: "#070A1F",
      gold0: "#FFE9B0", gold1: "#E0A24C",
      cover: "assets/library/detained-in-the-village-cover.jpg",
      title: "Detained in the Village",
      desc: "For everyone whose body left home but whose life is still held there — eight chapters, seven steps and a prophetic prayer for breaking free from the village."
    },
    {
      badge: "Book Five", slug: "arise-and-eat",
      top: "ARISE", bottom: "AND EAT",
      bg0: "#2A2152", bg1: "#4A2C5E", bg2: "#0B0C26",
      gold0: "#FFF3D9", gold1: "#E39A45",
      cover: "assets/library/arise-and-eat-cover.jpg",
      title: "Arise and Eat",
      desc: "For the tired believer who is still called — eight chapters with Elijah from the juniper tree to the still small voice, and back into his calling."
    },
    {
      badge: "Book Four", slug: "another-jesus",
      top: "ANOTHER", bottom: "JESUS",
      bg0: "#241B4A", bg1: "#140F30", bg2: "#070512",
      gold0: "#F6E8BE", gold1: "#C9A968",
      title: "Another Jesus",
      desc: "So many claim He spoke to them. Not every voice is His — eight chapters on testing the claims and finally knowing the real Jesus for yourself."
    },
    {
      badge: "Book Three", slug: "not-consumed",
      top: "NOT", bottom: "CONSUMED",
      bg0: "#3B1740", bg1: "#1D0C22", bg2: "#0A0509",
      gold0: "#F6E8BE", gold1: "#C9A968",
      title: "Not Consumed",
      desc: "Sin took the covering. Mercy would not let go — what sin costs us, and the faithfulness of Christ that keeps us from being consumed."
    },
    {
      badge: "Book Two", slug: "look-back-look-forward",
      top: "LOOK BACK,", bottom: "LOOK FORWARD",
      bg0: "#2A3F2E", bg1: "#162419", bg2: "#0A120B",
      gold0: "#F6E8BE", gold1: "#C9A968",
      title: "Look Back, Look Forward",
      desc: "Thank God for the past. Trust Him for what's next — eight chapters on remembering rightly and stepping forward without fear."
    },
    {
      badge: "Book One", slug: "ask-boldly",
      top: "ASK", bottom: "BOLDLY",
      bg0: "#332B1C", bg1: "#1D1810", bg2: "#100C08",
      gold0: "#F6E8BE", gold1: "#C9A968",
      title: "Ask Boldly",
      desc: "Why some prayers move Heaven and others don't — eight chapters on boldness, honest motive, and faith that doesn't faint."
    }
  ];

  // ---------------------------------------------------------------------
  // Guided reading plans: short, day-by-day devotional series. Progress
  // (which days are marked complete) is tracked per-device via WFNStore —
  // see getPlanProgress/markPlanDayComplete in store.js. To add a new plan,
  // add another entry here with a unique slug and a `days` array; nothing
  // else needs to change — the list/detail/day views below are generic.
  // ---------------------------------------------------------------------
  var READING_PLANS = [
    {
      slug: "who-you-are-in-christ",
      title: "Who You Are in Christ",
      subtitle: "A 7-day walk through what God actually says about you once you're in Him.",
      color: "#6E8A5C",
      days: [
        {
          title: "You Are a New Creation",
          ref: "2 Corinthians 5:17",
          verse: "Therefore if any man be in Christ, he is a new creature: old things are passed away; behold, all things are become new.",
          devotional: "Somebody has been trying to reform the old version of themselves — manage it, improve it, keep it presentable. But Paul doesn't say you were upgraded. He says you're a new creature. The old you didn't get patched; it passed away. That means the failures, the labels, the \"that's just how I am\" — none of it is the final word on your identity anymore. In Christ, you're not the same person with better behavior. You're a different creation entirely, and the proof isn't how you feel today. It's what happened at the cross.",
          prayer: "Lord, thank You that I am not who I used to be. Help me live today out of who You say I am now, not out of old habits that have already passed away. Amen."
        },
        {
          title: "You Are a Child of God",
          ref: "1 John 3:1",
          verse: "Behold, what manner of love the Father hath bestowed upon us, that we should be called the sons of God: therefore the world knoweth not us.",
          devotional: "\"Behold\" means stop and actually look at this. John isn't describing a title you earned — he's describing a love so extravagant it bought you a place in God's own family. Not a servant who hopes to please Him. Not a distant admirer. A son, a daughter, with a Father who calls you His own in front of a watching world. That changes how you walk into today: not performing for approval, but already approved, already loved, already His — and free to live like it.",
          prayer: "Father, thank You for calling me Your own. Let me walk today as Your child — secure, loved, and unashamed of whose family I belong to. Amen."
        },
        {
          title: "You Are Free From Condemnation",
          ref: "Romans 8:1",
          verse: "There is therefore now no condemnation to them which are in Christ Jesus, who walk not after the flesh, but after the Spirit.",
          devotional: "Condemnation is a voice that keeps bringing up what's already been paid for. It doesn't correct you — it just makes you carry a debt Christ already settled. Paul says there is now no condemnation. Not reduced. Not eventually. Now. If you are in Christ, the accusing voice replaying your worst moments is not the Holy Spirit's voice — conviction leads you to repentance and life; condemnation just leaves you stuck. Learn today to tell the difference, and refuse to carry what the cross already carried for you.",
          prayer: "Lord, thank You that there is no condemnation for me in Christ. Help me silence every accusing voice that doesn't come from You, and walk today in the freedom You already purchased. Amen."
        },
        {
          title: "You Are More Than a Conqueror",
          ref: "Romans 8:37",
          verse: "Nay, in all these things we are more than conquerors through him that loved us.",
          devotional: "Read the verse before this one and you'll find a list most people would call reasons to give up: tribulation, distress, persecution, famine, danger. Paul doesn't deny the list is real. He says that in the middle of it — not after it's over — you are more than a conqueror. Not barely surviving. Not eventually winning. More than a conqueror, right now, through Him that loved us. Whatever today's version of that list looks like for you, it was never strong enough to out-love the One who's holding you through it.",
          prayer: "Lord, whatever I'm facing today, thank You that it doesn't get the final say over me. I am more than a conqueror through Your love — help me walk today like I believe it. Amen."
        },
        {
          title: "You Are Seated With Christ",
          ref: "Ephesians 2:6",
          verse: "And hath raised us up together, and made us sit together in heavenly places in Christ Jesus.",
          devotional: "Notice the tense: hath raised, hath made to sit. Not will, someday, if you're good enough. Already. Your position in Christ isn't something you're working toward from the bottom up — it's something you already have, right now, seated with Him far above every circumstance trying to convince you otherwise. A seated posture is a position of rest, not striving. You don't fight for a place you already occupy. You stand from it.",
          prayer: "Father, thank You that I am already seated with Christ, above every circumstance I'm facing. Teach me to rest in that place today instead of striving for it. Amen."
        },
        {
          title: "You Are the Righteousness of God",
          ref: "2 Corinthians 5:21",
          verse: "For he hath made him to be sin for us, who knew no sin; that we might be made the righteousness of God in him.",
          devotional: "This is the trade at the center of everything: He who knew no sin became sin, so that we — who knew nothing but sin — could become the righteousness of God in Him. Not good behavior counted as righteousness. The righteousness of God Himself, given to you as a gift because of what Christ carried in your place. You didn't earn this standing and you can't lose it by having a bad day. It was settled at the cross, and it's still settled now.",
          prayer: "Lord Jesus, thank You for becoming sin so I could become Your righteousness. Let that truth settle my heart today, whatever I feel I deserve. Amen."
        },
        {
          title: "You Are Complete in Him",
          ref: "Colossians 2:10",
          verse: "And ye are complete in him, which is the head of all principality and power.",
          devotional: "Complete — not almost there, not complete once you fix a few more things. The moment you came to Christ, you were joined to the One who is head over every power that could ever stand against you, and in Him you lack nothing that matters. That doesn't mean you'll never grow. It means your worth and your standing before God were never waiting on your growth in the first place. Close this week carrying that: you are not a project in progress toward acceptance. You are complete in Him, today, already.",
          prayer: "Father, thank You that I am complete in Christ — not because of what I've done, but because of who He is. Let me walk the rest of my life resting in that completeness. Amen."
        }
      ]
    }
  ];

  function planBySlug(slug) {
    return READING_PLANS.find((p) => p.slug === slug) || null;
  }

  function viewPlansList() {
    setHeader("Reading Plans", true);
    setActiveTab("library");
    viewEl.innerHTML = `
      <div class="section-label">Guided Devotionals</div>
      ${READING_PLANS.map((p) => {
        const progress = WFNStore.getPlanProgress(p.slug);
        const done = progress.completedDays.length;
        const total = p.days.length;
        const pct = total ? Math.round((done / total) * 100) : 0;
        return `
        <a class="home-row plan-row" href="#/plan/${esc(p.slug)}">
          <div class="ico ico-library"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M8 3v18M8 8h8M8 12h8"/></svg></div>
          <div class="body">
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.subtitle)}</p>
            ${done > 0 ? `
            <div class="plan-progress-track"><div class="plan-progress-fill" style="width:${pct}%; background:${p.color};"></div></div>
            <p class="plan-progress-label">${done} of ${total} days complete</p>
            ` : `<p class="plan-progress-label">${total} days &middot; Not started</p>`}
          </div>
          <div class="chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg></div>
        </a>
        `;
      }).join("")}
    `;
  }

  function viewPlanDetail(slug) {
    const plan = planBySlug(slug);
    if (!plan) return viewPlansList();
    setHeader(plan.title, true);
    setActiveTab("library");
    const progress = WFNStore.getPlanProgress(slug);
    const done = progress.completedDays.length;
    const total = plan.days.length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    const nextDay = (() => {
      for (let i = 1; i <= total; i++) if (!progress.completedDays.includes(i)) return i;
      return 1;
    })();

    viewEl.innerHTML = `
      <div class="card plan-hero" style="border-top:4px solid ${plan.color};">
        <div class="section-label">Guided Devotional &middot; ${total} Days</div>
        <h2 style="font-family:var(--font-display); font-size:1.4rem; margin-bottom:8px;">${esc(plan.title)}</h2>
        <p style="color:var(--ink-2); font-size:14.5px; line-height:1.6; margin-bottom:16px;">${esc(plan.subtitle)}</p>
        <div class="plan-progress-track"><div class="plan-progress-fill" style="width:${pct}%; background:${plan.color};"></div></div>
        <p class="plan-progress-label" style="margin-bottom:16px;">${done} of ${total} days complete</p>
        <a class="btn btn-block" href="#/plan/${esc(slug)}/${nextDay}" style="background:${plan.color};">${done === 0 ? "Start Day 1" : done >= total ? "Review Any Day" : `Continue &middot; Day ${nextDay}`}</a>
      </div>

      <div class="section-label" style="margin-top:22px;">Days</div>
      <div class="stack">
        ${plan.days.map((d, i) => {
          const day = i + 1;
          const isDone = progress.completedDays.includes(day);
          return `
          <a class="home-row plan-day-row" href="#/plan/${esc(slug)}/${day}">
            <div class="plan-day-num ${isDone ? "is-done" : ""}" style="${isDone ? `background:${plan.color}; border-color:${plan.color};` : ""}">
              ${isDone ? `<svg viewBox="0 0 24 24" fill="none" stroke="#FFFDF8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><path d="M20 6L9 17l-5-5"/></svg>` : day}
            </div>
            <div class="body"><h3>${esc(d.title)}</h3><p>${esc(d.ref)}</p></div>
            <div class="chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg></div>
          </a>
          `;
        }).join("")}
      </div>
    `;
  }

  function viewPlanDay(slug, dayStr) {
    const plan = planBySlug(slug);
    const day = parseInt(dayStr, 10);
    if (!plan || !day || day < 1 || day > plan.days.length) return viewPlanDetail(slug);
    const d = plan.days[day - 1];
    const total = plan.days.length;
    setHeader(`Day ${day} of ${total}`, true);
    setActiveTab("library");
    const progress = WFNStore.getPlanProgress(slug);
    const isDone = progress.completedDays.includes(day);
    const nextDay = day < total ? day + 1 : null;

    viewEl.innerHTML = `
      <div class="section-label" style="color:${plan.color};">${esc(plan.title)} &middot; Day ${day} of ${total}</div>
      <h2 style="font-family:var(--font-display); font-size:1.6rem; margin-bottom:18px;">${esc(d.title)}</h2>

      <div class="card plan-scripture" style="border-left:4px solid ${plan.color};">
        <p style="font-family:var(--font-display); font-style:italic; font-size:1.05rem; line-height:1.6; margin-bottom:8px;">&ldquo;${esc(d.verse)}&rdquo;</p>
        <p style="font-size:11.5px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:${plan.color};">${esc(d.ref)}, KJV</p>
      </div>

      <div class="plan-devotional">
        <p>${esc(d.devotional)}</p>
      </div>

      <div class="card plan-prayer-card">
        <div class="section-label">Today's Prayer</div>
        <p style="font-style:italic; color:var(--ink-2); line-height:1.65;">${esc(d.prayer)}</p>
      </div>

      <button type="button" class="btn btn-block plan-complete-btn" id="planCompleteBtn" style="${isDone ? "" : `background:${plan.color};`}">
        ${isDone ? "&#10003; Day Complete" : "Mark Day Complete"}
      </button>
      ${nextDay ? `<a class="btn btn-outline btn-block" style="margin-top:10px;" href="#/plan/${esc(slug)}/${nextDay}">Next: Day ${nextDay} &rarr;</a>` : `<a class="btn btn-outline btn-block" style="margin-top:10px;" href="#/plan/${esc(slug)}">Back to Plan Overview</a>`}
    `;

    const completeBtn = document.getElementById("planCompleteBtn");
    if (isDone) completeBtn.classList.add("btn-outline");
    completeBtn.addEventListener("click", () => {
      const nowDone = completeBtn.classList.toggle("btn-outline");
      if (nowDone) {
        WFNStore.markPlanDayComplete(slug, day);
        completeBtn.innerHTML = "&#10003; Day Complete";
        completeBtn.style.background = "";
      } else {
        WFNStore.markPlanDayIncomplete(slug, day);
        completeBtn.innerHTML = "Mark Day Complete";
        completeBtn.style.background = plan.color;
      }
    });
  }

  function viewLibraryIntro() {
    setHeader("Library", true);
    setActiveTab("library");
    const skip = gateSkipped("library");
    const b = LIBRARY_BOOKS[0];
    viewEl.innerHTML = `
      <div class="gate-stage">
        <div class="gate-inner">
          <div class="gate-back">
            <div class="gate-back-top">
              <button class="gate-back-close" data-gate-close type="button">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 19l-7-7 7-7"/></svg>
                Close
              </button>
            </div>
            <div class="gate-back-body">
              <div class="gate-kicker" style="color:#6E8A5C;">Welcome to the Archive</div>
              <h2 class="gate-back-headline">A book on glass is still a book to study.</h2>
              <p class="gate-back-text">Read here the way the Bereans read — searching the Scriptures daily, weighing every page against what God has already said, slow and unhurried, with the Spirit as your teacher.</p>
            </div>
            <div class="gate-preview-card" style="background:linear-gradient(165deg,#EBF0E6 0%,#D9E4D1 100%); border:1px solid rgba(110,138,92,0.28);">
              <svg class="gate-preview-watermark" viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="75" fill="none" stroke="#6E8A5C" stroke-width="1.4"/><circle cx="80" cy="80" r="50" fill="none" stroke="#6E8A5C" stroke-width="1.4"/></svg>
              <span class="gate-preview-badge" style="color:#4C6340;">${esc(b.badge)}</span>
              <h3 class="gate-preview-title">${esc(b.title)}</h3>
              <p class="gate-preview-text" style="color:#394C30;">${esc(b.desc)}</p>
              <a class="gate-preview-cta" style="background:#6E8A5C;" href="/library/${b.slug}.html">Open the Library <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#FFFDF8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></a>
            </div>
            <p class="gate-footnote">&ldquo;They searched the scriptures daily, whether those things were so.&rdquo; &mdash; Acts 17:11</p>
          </div>

          <div class="gate-door-left" data-gate-trigger role="button" tabindex="0" aria-expanded="false" aria-label="Tap to unlock the archive" style="background:repeating-linear-gradient(180deg, #7F9A6E 0px, #7F9A6E 26px, #6E8A5C 26px, #6E8A5C 52px); box-shadow:0 22px 50px -20px rgba(0,0,0,0.4);">
            <div style="position:absolute; inset:0; background:linear-gradient(90deg, rgba(0,0,0,0.12), rgba(0,0,0,0) 40%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.3));"></div>
          </div>
          <div class="gate-door-right" data-gate-trigger role="button" tabindex="0" aria-hidden="true" style="background:repeating-linear-gradient(180deg, #7F9A6E 0px, #7F9A6E 26px, #6E8A5C 26px, #6E8A5C 52px); box-shadow:0 22px 50px -20px rgba(0,0,0,0.4);">
            <div style="position:absolute; inset:0; background:linear-gradient(90deg, rgba(0,0,0,0.3), rgba(0,0,0,0) 40%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.12));"></div>
          </div>

          <div class="gate-slide-copy" style="position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; padding:30px 24px 24px; pointer-events:none; color:#FFFDF8; text-align:center;">
            ${gateEmblemRing(`
              <rect x="36" y="38" width="14" height="42" rx="1.5" fill="none" stroke="#FDFBF5" stroke-width="2"/>
              <rect x="53" y="34" width="14" height="46" rx="1.5" fill="none" stroke="#FDFBF5" stroke-width="2"/>
              <rect x="70" y="40" width="14" height="40" rx="1.5" fill="none" stroke="#FDFBF5" stroke-width="2"/>
            `)}
            <div class="gate-front-eyebrow">Full Books, Free to Read</div>
            <h1 class="gate-front-title">Library</h1>
            <div class="gate-front-rule"></div>
            <p class="gate-front-text">These shelves hold whole books, not just verses. Give them the same unhurried study you'd give a printed volume — and the same reverence, knowing what you're reading is still His Word at work.</p>
            <p class="gate-front-text italic">Let the Spirit, not curiosity alone, lead you through each page.</p>
            <p class="gate-front-verse">&ldquo;Thy word is a lamp unto my feet, and a light unto my path.&rdquo; &mdash; Psalm 119:105</p>
            <div class="gate-front-cta">
              <span>Tap to Unlock the Archive</span>
              <svg class="gate-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFDF8" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v15M12 19l-6-6M12 19l6-6"/></svg>
            </div>
          </div>
        </div>
      </div>

      <div class="bible-intro-callout">
        <div class="ico" style="background:#6E8A5C;"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 3l1.9 5.8H20l-4.9 3.6 1.9 5.8L12 14.6l-5 3.6 1.9-5.8L4 8.8h6.1z"/></svg></div>
        <div>
          <h3>Be a Berean With These Pages Too</h3>
          <p>The Bereans were praised not for believing quickly but for checking carefully — searching the Scriptures to see if what they'd heard was so. Read every book here the same way.</p>
          <p>Take your time. A chapter finished in a sitting isn't the goal; a truth settled in your spirit is.</p>
        </div>
      </div>

      <a class="btn btn-block" id="libraryIntroEnter" href="#/library/list">Open the Library</a>
      <label class="gate-skip">
        <input type="checkbox" data-gate-skip ${skip ? "checked" : ""}>
        Don't show this page again
      </label>
    `;
    wireGate("library");
  }

  function viewLibrary() {
    setHeader("Library", true);
    setActiveTab("library");
    viewEl.innerHTML = LIBRARY_BOOKS.map(function(b, i){
      var gradId = "libBg" + i, textId = "libGold" + i;
      var topSize = b.top.length > 8 ? 46 : 78;
      var bottomSize = b.bottom.length > 8 ? 46 : 78;
      return `
      <div class="section-label">${esc(b.badge)}</div>
      <div class="library-row">
        <div class="library-cover">${b.cover ? `<img src="/${esc(b.cover)}" alt="${esc(b.title)} cover" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block;">` : `
          <svg viewBox="0 0 600 900" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;">
            <defs>
              <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="${b.bg0}"/><stop offset="50%" stop-color="${b.bg1}"/><stop offset="100%" stop-color="${b.bg2}"/>
              </linearGradient>
              <linearGradient id="${textId}" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="${b.gold0}"/><stop offset="100%" stop-color="${b.gold1}"/>
              </linearGradient>
            </defs>
            <rect width="600" height="900" fill="url(#${gradId})"/>
            <text x="300" y="460" text-anchor="middle" font-family="Georgia, serif" font-size="${topSize}" font-weight="900" fill="url(#${textId})">${esc(b.top)}</text>
            <text x="300" y="548" text-anchor="middle" font-family="Georgia, serif" font-size="${bottomSize}" font-weight="900" fill="url(#${textId})">${esc(b.bottom)}</text>
            <text x="300" y="800" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="700" letter-spacing="2" fill="#F0DFAE">OGBENI</text>
          </svg>`}
        </div>
        <div class="body">
          <h3>${esc(b.title)}</h3>
          <div class="author">By OGBENI &middot; Word and Faith Network</div>
          <p>${esc(b.desc)}</p>
          <div class="library-actions">
            <a class="btn btn-sm" href="/library/${b.slug}.html">Read</a>
            <a class="btn btn-outline btn-sm" href="/assets/library/${b.slug}.pdf" download>Download PDF</a>
          </div>
        </div>
      </div>
      `;
    }).join("") + `
      <a class="home-row" href="/library/" style="margin-top:4px;">
        <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="1.5"/></svg></div>
        <div class="body"><h3>Browse the Library</h3><p>All titles on wfnglobal.org</p></div>
        <div class="chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg></div>
      </a>
    `;
  }

  // ---------------------------------------------------------------------
  // Profile: name/avatar, notes, highlights, saved verses, personal prayer list
  // ---------------------------------------------------------------------

  function dateLabel(ts) {
    return new Date(ts).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  }

  function viewProfile() {
    const profile = WFNStore.getProfile();
    setHeader("Profile", true);
    setActiveTab("profile");

    if (!profile) {
      viewEl.innerHTML = `
        <div class="card profile-setup-card">
          <h2>Set Up Your Profile</h2>
          <p>Your name is kept on this device only — there's no account or sign-in.</p>
          <input type="text" id="profileNameInput" placeholder="Your name" style="width:100%; border:1px solid var(--border); border-radius:12px; padding:12px 14px; font-size:15px; margin-bottom:14px; text-align:center;">
          <button class="btn btn-block" id="profileSaveBtn">Save Profile</button>
        </div>
      `;
      document.getElementById("profileSaveBtn").addEventListener("click", () => {
        const input = document.getElementById("profileNameInput");
        if (WFNStore.saveProfile(input.value)) viewProfile();
      });
      return;
    }

    const notes = WFNStore.getNotes();
    const marks = WFNStore.getMarks();
    const highlights = marks.filter((m) => m.color);
    const savedVerses = marks.filter((m) => m.saved);
    const prayers = WFNStore.getPrayers();
    const streak = WFNStore.getStreak();
    const daysThisYear = WFNStore.getDaysActiveThisYear();

    viewEl.innerHTML = `
      <div class="profile-header">
        <div class="profile-avatar">${esc(profile.initial)}</div>
        <div>
          <h2 class="profile-name">${esc(profile.name)}</h2>
          <a class="profile-edit-link" href="#/profile/edit">Edit Profile</a>
        </div>
      </div>

      <div class="activity-card">
        <div class="activity-stat">
          <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="#C9A968" stroke-width="1.7"><path d="M12 2c1 3-2 4-2 7a4 4 0 0 0 8 0c0-1-1-2-1-2 2 1 3 4 3 6a6 6 0 0 1-12 0c0-4 2-5 2-7 0-1.5-.5-2.5-1-4 1 .3 2.5 1 3 0z"/></svg></div>
          <div class="activity-num">${streak}</div>
          <div class="activity-label">Day${streak === 1 ? "" : "s"} Streak</div>
        </div>
        <div class="activity-stat">
          <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="#C9A968" stroke-width="1.7"><rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/></svg></div>
          <div class="activity-num">${daysThisYear}</div>
          <div class="activity-label">Days in ${new Date().getFullYear()}</div>
        </div>
      </div>

      <a class="menu-row" href="#/profile/notes">
        <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 4h16v13l-4 3-4-3-4 3-4-3V4z"/></svg></div>
        <div class="label">Notes</div>
        <div class="count">${notes.length}</div>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>
      </a>
      <a class="menu-row" href="#/profile/highlights">
        <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20l4-1 10-10-3-3L5 16l-1 4z"/></svg></div>
        <div class="label">Highlights</div>
        <div class="count">${highlights.length}</div>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>
      </a>
      <a class="menu-row" href="#/profile/verses">
        <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 3h12v18l-6-4-6 4V3z"/></svg></div>
        <div class="label">Saved Verses</div>
        <div class="count">${savedVerses.length}</div>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>
      </a>
      <a class="menu-row" href="#/profile/prayer">
        <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-7-4.6-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.4-9.5 9-9.5 9z"/></svg></div>
        <div class="label">My Prayer List</div>
        <div class="count">${prayers.length}</div>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>
      </a>
      <a class="menu-row" href="#/profile/appearance">
        <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg></div>
        <div class="label">Appearance</div>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>
      </a>
      <a class="menu-row" href="#/profile/notifications">
        <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></div>
        <div class="label">Daily Reminders</div>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>
      </a>
      <a class="menu-row" href="#/profile/about">
        <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 16v-5M12 8h.01"/></svg></div>
        <div class="label">About &amp; Credits</div>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>
      </a>
    `;
  }

  function viewProfileAbout() {
    setHeader("About & Credits", true);
    setActiveTab("profile");
    viewEl.innerHTML = `
      <div class="card" style="padding:22px 20px;">
        <h3 style="font-family:var(--font-display); font-size:1.15rem; margin-bottom:10px;">Scripture Text</h3>
        <p style="color:var(--ink-2); font-size:14.5px; line-height:1.7; margin-bottom:20px;">The Bible reader's default text is the King James Version (KJV), public domain. Other versions available in the version picker are fetched from their own free, public-domain or openly licensed sources.</p>
        <h3 style="font-family:var(--font-display); font-size:1.15rem; margin-bottom:10px;">Word &amp; Chapter Definitions</h3>
        <p style="color:var(--ink-2); font-size:14.5px; line-height:1.7; margin-bottom:20px;">Tap-a-word definitions for Biblical names, places, and terms are compiled from <em>Easton's Bible Dictionary</em> (M.G. Easton, 1897) and <em>Smith's Bible Dictionary</em> (William Smith, 1863), both public domain, via the open <strong>bible-dictionary-dataset</strong> project (CC BY 4.0). Ordinary modern English words are looked up from a free public dictionary API. Chapter summaries are original content written for Word &amp; Faith Network.</p>
        <h3 style="font-family:var(--font-display); font-size:1.15rem; margin-bottom:10px;">Word &amp; Faith Network</h3>
        <p style="color:var(--ink-2); font-size:14.5px; line-height:1.7;">Daily prayer, sermons, Bible studies, and this reader are published by Word &amp; Faith Network at <a href="https://wfnglobal.org" style="color:var(--gold);">wfnglobal.org</a>.</p>
      </div>
    `;
  }

  function viewProfileAppearance() {
    setHeader("Appearance", true);
    setActiveTab("profile");
    const pref = getThemePref();
    const rotate = getRotatePref();
    const reduceMotion = getMotionPref();

    const themeOpts = [
      { mode: "light", label: "Light", icon: `<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/>` },
      { mode: "dark", label: "Dark", icon: `<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>` },
      { mode: "auto", label: "Auto", icon: `<path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/><circle cx="12" cy="12" r="9"/>` }
    ].map((o) => `
      <button class="theme-opt" data-mode="${o.mode}" data-active="${pref === o.mode ? 1 : 0}" type="button">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${o.icon}</svg>
        ${o.label}
      </button>
    `).join("");

    viewEl.innerHTML = `
      <div class="section-label">Appearance</div>
      <div class="card" style="margin-bottom:20px;">
        <p style="font-size:13px; color:var(--ink-2); margin:0 0 14px; line-height:1.55;">Choose how Word &amp; Faith looks on this device.</p>
        <div class="theme-row">${themeOpts}</div>
      </div>

      <div class="card" style="margin-bottom:20px; padding:0;">
        <div style="display:flex; align-items:center; gap:14px; padding:17px 18px; border-bottom:1px solid var(--border);">
          <div style="flex:1;">
            <h3 style="font-size:14.5px; margin:0 0 3px;">Rotating Backgrounds</h3>
            <p style="font-size:12.5px; color:var(--ink-2); line-height:1.5; margin:0;">The Verse of the Day and Today's Declaration cards cycle through vibrant color.</p>
          </div>
          <button class="sheet-toggle" id="rotateToggle" data-on="${rotate ? 1 : 0}" type="button" aria-label="Toggle rotating backgrounds"></button>
        </div>
        <div style="display:flex; align-items:center; gap:14px; padding:17px 18px;">
          <div style="flex:1;">
            <h3 style="font-size:14.5px; margin:0 0 3px;">Reduce Motion</h3>
            <p style="font-size:12.5px; color:var(--ink-2); line-height:1.5; margin:0;">Turn off background transitions and animation.</p>
          </div>
          <button class="sheet-toggle" id="motionToggle" data-on="${reduceMotion ? 1 : 0}" type="button" aria-label="Toggle reduce motion"></button>
        </div>
      </div>

      <div class="section-label">Reading</div>
      <button class="menu-row" id="appearanceReaderSettingsBtn" type="button" style="width:100%; text-align:left; border:1px solid var(--border);">
        <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h11M19 7h1M4 17h1M9 17h11M4 12h7M15 12h5"/><circle cx="18" cy="7" r="2.2"/><circle cx="7" cy="17" r="2.2"/><circle cx="11" cy="12" r="2.2"/></svg></div>
        <div class="label">Text Size &amp; Fonts</div>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>
      </button>
    `;

    viewEl.querySelectorAll(".theme-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyTheme(btn.dataset.mode);
        viewProfileAppearance();
      });
    });
    document.getElementById("rotateToggle").addEventListener("click", () => {
      setRotatePref(!rotate);
      viewProfileAppearance();
    });
    document.getElementById("motionToggle").addEventListener("click", () => {
      setMotionPref(!reduceMotion);
      viewProfileAppearance();
    });
    document.getElementById("appearanceReaderSettingsBtn").addEventListener("click", openReaderSettingsSheet);
  }

  // Daily Reminders: a notification opt-in backed by OneSignal (loaded in
  // app/index.html, sharing this app's own service worker — see sw.js).
  // The SDK initializes async via window.OneSignalDeferred, so reads and
  // writes here are pushed onto that queue rather than called directly.
  function viewProfileNotifications() {
    setHeader("Daily Reminders", true);
    setActiveTab("profile");

    viewEl.innerHTML = `
      <div class="card" style="margin-bottom:20px; padding:0;">
        <div style="display:flex; align-items:center; gap:14px; padding:17px 18px;">
          <div style="flex:1;">
            <h3 style="font-size:14.5px; margin:0 0 3px;">Daily Reminders</h3>
            <p style="font-size:12.5px; color:var(--ink-2); line-height:1.5; margin:0;">A short notification with today's verse or prayer, so the Word finds you even on days you forget to open the app.</p>
          </div>
          <button class="sheet-toggle" id="remindersToggle" data-on="0" data-loading="1" type="button" aria-label="Toggle daily reminders" disabled></button>
        </div>
      </div>
      <p id="remindersStatus" style="font-size:12.5px; color:var(--ink-3); text-align:center; line-height:1.6;">Checking notification status…</p>
    `;

    const toggle = document.getElementById("remindersToggle");
    const status = document.getElementById("remindersStatus");

    function setToggleState(on) {
      toggle.dataset.on = on ? 1 : 0;
      toggle.dataset.loading = "0";
      toggle.disabled = false;
      status.textContent = on
        ? "Reminders are on for this device."
        : "Turn this on to get a daily notification with today's verse or prayer.";
    }

    if (!window.OneSignalDeferred) {
      status.textContent = "Notifications aren't available in this browser right now.";
      toggle.disabled = true;
      return;
    }

    window.OneSignalDeferred.push(async (OneSignal) => {
      try {
        const subscribed = !!(OneSignal.Notifications.permission && OneSignal.User.PushSubscription.optedIn);
        setToggleState(subscribed);
      } catch (e) {
        status.textContent = "Couldn't check notification status.";
        toggle.disabled = true;
      }
    });

    toggle.addEventListener("click", () => {
      if (toggle.dataset.loading === "1") return;
      const turningOn = toggle.dataset.on !== "1";
      toggle.dataset.loading = "1";
      toggle.disabled = true;
      status.textContent = turningOn ? "Turning on…" : "Turning off…";
      window.OneSignalDeferred.push(async (OneSignal) => {
        try {
          if (turningOn) {
            const granted = await OneSignal.Notifications.requestPermission();
            if (granted === false) {
              setToggleState(false);
              status.textContent = "Notifications are blocked for this site in your browser settings — enable them there, then try again.";
              return;
            }
            await OneSignal.User.PushSubscription.optIn();
            setToggleState(true);
          } else {
            await OneSignal.User.PushSubscription.optOut();
            setToggleState(false);
          }
        } catch (e) {
          status.textContent = "Something went wrong — please try again.";
          setToggleState(toggle.dataset.on === "1");
        }
      });
    });
  }

  function viewProfileEdit() {
    const profile = WFNStore.getProfile();
    setHeader("Edit Profile", true);
    setActiveTab("profile");
    viewEl.innerHTML = `
      <div class="card">
        <input type="text" id="profileNameInput" value="${esc(profile ? profile.name : "")}" placeholder="Your name" style="width:100%; border:1px solid var(--border); border-radius:12px; padding:12px 14px; font-size:15px; margin-bottom:14px;">
        <button class="btn btn-block" id="profileSaveBtn">Save</button>
      </div>
    `;
    document.getElementById("profileSaveBtn").addEventListener("click", () => {
      const input = document.getElementById("profileNameInput");
      WFNStore.saveProfile(input.value);
      location.hash = "#/profile";
    });
  }

  function emptyState(msg) {
    return `<div class="empty-state">${esc(msg)}</div>`;
  }

  function viewProfileNotes() {
    setHeader("Notes", true);
    setActiveTab("profile");
    const notes = WFNStore.getNotes();
    if (!notes.length) { viewEl.innerHTML = emptyState("No notes yet. Add one from any sermon or Bible chapter."); return; }
    viewEl.innerHTML = notes.map((n) => `
      <div class="list-item" data-id="${n.id}">
        <div class="list-item-top">
          <span class="list-item-ref">${esc(n.refLabel)}</span>
          <span class="list-item-date">${dateLabel(n.createdAt)}</span>
        </div>
        <p class="list-item-text">${esc(n.text)}</p>
        <div class="list-item-actions">
          <button class="danger" data-action="delete">Delete</button>
        </div>
      </div>`).join("");
    wireListDeletes(viewEl, (id) => { WFNStore.deleteNote(id); viewProfileNotes(); });
  }

  function viewProfileHighlights() {
    setHeader("Highlights", true);
    setActiveTab("profile");
    const highlights = WFNStore.getMarks().filter((m) => m.color);
    if (!highlights.length) { viewEl.innerHTML = emptyState("No highlighted verses yet. Tap any verse in the Bible to highlight it."); return; }
    viewEl.innerHTML = highlights.map((m) => `
      <a class="list-item" data-id="${m.id}" href="#/bible/${m.bookSlug}/${m.chapter}" data-color="${m.color}" style="display:block; border-left:4px solid var(--gold-light);">
        <div class="list-item-top">
          <span class="list-item-ref">${esc(m.bookName)} ${m.chapter}:${m.verse}</span>
          <span class="list-item-date">${dateLabel(m.createdAt)}</span>
        </div>
        <p class="list-item-text">${esc(m.text)}</p>
      </a>`).join("");
  }

  function viewProfileVerses() {
    setHeader("Saved Verses", true);
    setActiveTab("profile");
    const saved = WFNStore.getMarks().filter((m) => m.saved);
    if (!saved.length) { viewEl.innerHTML = emptyState("No saved verses yet. Tap any verse in the Bible to save it."); return; }
    viewEl.innerHTML = saved.map((m) => `
      <a class="list-item" data-id="${m.id}" href="#/bible/${m.bookSlug}/${m.chapter}" style="display:block;">
        <div class="list-item-top">
          <span class="list-item-ref">${esc(m.bookName)} ${m.chapter}:${m.verse}</span>
          <span class="list-item-date">${dateLabel(m.createdAt)}</span>
        </div>
        <p class="list-item-text">${esc(m.text)}</p>
      </a>`).join("");
  }

  function viewProfilePrayer() {
    setHeader("My Prayer List", true);
    setActiveTab("profile");
    hideNoteFab();
    const prayers = WFNStore.getPrayers();
    const list = prayers.length
      ? prayers.map((p) => `
        <div class="list-item ${p.answered ? "answered" : ""}" data-id="${p.id}">
          <p class="list-item-text">${esc(p.text)}</p>
          <div class="list-item-actions">
            <button data-action="answered">${p.answered ? "Mark Unanswered" : "Mark Answered"}</button>
            <button class="danger" data-action="delete">Delete</button>
          </div>
        </div>`).join("")
      : emptyState("Nothing here yet. Add a prayer request below.");
    viewEl.innerHTML = `
      <div class="card" style="margin-bottom:20px; display:flex; gap:10px;">
        <input type="text" id="prayerInput" placeholder="Add a prayer request…" style="flex:1; border:1px solid var(--border); border-radius:12px; padding:11px 14px; font-size:14px;">
        <button class="btn" id="prayerAddBtn">Add</button>
      </div>
      ${list}
    `;
    document.getElementById("prayerAddBtn").addEventListener("click", () => {
      const input = document.getElementById("prayerInput");
      if (WFNStore.addPrayer(input.value)) viewProfilePrayer();
    });
    viewEl.querySelectorAll('[data-action="answered"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        WFNStore.togglePrayerAnswered(btn.closest(".list-item").dataset.id);
        viewProfilePrayer();
      });
    });
    wireListDeletes(viewEl, (id) => { WFNStore.deletePrayer(id); viewProfilePrayer(); });
  }

  function wireListDeletes(container, onDelete) {
    container.querySelectorAll('[data-action="delete"]').forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        onDelete(btn.closest(".list-item").dataset.id);
      });
    });
  }

  // ---------------------------------------------------------------------
  // Router
  // ---------------------------------------------------------------------

  function route() {
    hideNoteFab();
    setReadable(null);
    if (window.WFNTTS) window.WFNTTS.stop();
    window.scrollTo(0, 0);
    const scrollTopBtn = document.getElementById("scrollTopFab");
    if (scrollTopBtn) scrollTopBtn.classList.remove("visible");
    const hash = location.hash.replace(/^#\/?/, "");
    const parts = hash.split("/").filter(Boolean);

    if (parts[0] !== "game") {
      if (window.WFNGame) window.WFNGame.unmount();
      setGameFullscreen(false);
    }

    if (parts.length === 0 || parts[0] === "home") return viewHome();
    if (parts[0] === "game") return viewGame();
    if (parts[0] === "bible") {
      if (parts.length === 1) {
        if (gateSkipped("bible")) { location.replace("#/bible/books"); return; }
        return viewBibleIntro();
      }
      if (parts[1] === "books") return viewBibleBooks();
      if (parts[1] === "search") return viewBibleSearch(parts[2]);
      if (parts.length === 2) return viewBibleChapters(parts[1]);
      if (parts.length >= 3) return viewBibleReader(parts[1], parts[2], parts[3]);
    }
    if (parts[0] === "study") {
      if (parts.length >= 2) return viewStudyDetail(parts[1]);
      return viewStudyList();
    }
    if (parts[0] === "dreams") {
      if (parts[1] === "fire") return viewDreamFire(parts[2]);
      if (parts[1] === "archive") return viewDreamArchive();
      return viewDreams();
    }
    if (parts[0] === "sermons") {
      if (parts.length >= 2) {
        if (parts[1] === "list") return viewSermonsList();
        // Deep link straight out to the full sermon page on the main site.
        location.href = "/articles/" + parts[1] + ".html";
        return;
      }
      if (gateSkipped("sermons")) { location.replace("#/sermons/list"); return; }
      return viewSermonsIntro();
    }
    if (parts[0] === "prayer") {
      if (parts.length >= 2 && parts[1] === "list") return viewPrayer();
      if (gateSkipped("prayer")) { location.replace("#/prayer/list"); return; }
      return viewPrayerIntro();
    }
    if (parts[0] === "library") {
      if (parts.length >= 2 && parts[1] === "list") return viewLibrary();
      if (gateSkipped("library")) { location.replace("#/library/list"); return; }
      return viewLibraryIntro();
    }
    if (parts[0] === "plan") {
      if (parts.length >= 3) return viewPlanDay(parts[1], parts[2]);
      if (parts.length === 2) return viewPlanDetail(parts[1]);
      return viewPlansList();
    }
    if (parts[0] === "profile") {
      if (parts.length === 1) return viewProfile();
      if (parts[1] === "edit") return viewProfileEdit();
      if (parts[1] === "notes") return viewProfileNotes();
      if (parts[1] === "highlights") return viewProfileHighlights();
      if (parts[1] === "verses") return viewProfileVerses();
      if (parts[1] === "prayer") return viewProfilePrayer();
      if (parts[1] === "appearance") return viewProfileAppearance();
      if (parts[1] === "notifications") return viewProfileNotifications();
      if (parts[1] === "about") return viewProfileAbout();
      return viewProfile();
    }

    return viewHome();
  }

  // ---------------------------------------------------------------------
  // Back navigation: a real in-app history stack, so the header's back
  // arrow returns to wherever the person actually came from (e.g. the
  // chapter list after reading a chapter) instead of always jumping Home.
  // ---------------------------------------------------------------------

  let backStack = [];
  let isBackNav = false;

  backEl.addEventListener("click", (e) => {
    e.preventDefault();
    if (backStack.length) {
      isBackNav = true;
      location.hash = backStack.pop();
    } else {
      location.hash = "#/home";
    }
  });

  window.addEventListener("hashchange", (e) => {
    if (!isBackNav) {
      const oldHash = (() => {
        try { return new URL(e.oldURL).hash || "#/home"; } catch (err) { return "#/home"; }
      })();
      backStack.push(oldHash);
    }
    isBackNav = false;
    route();
  });

  // Chapter prev/next fabs: float at a vertical position that tracks how
  // far down the chapter the reader has scrolled (near the top of the
  // screen early in a chapter, drifting down toward the middle of the
  // screen as they approach the end) instead of sitting frozen at one
  // spot — so they feel anchored to where you're actually reading.
  // Harmless no-op on any view that doesn't have them.
  const RCF_TOP_MIN = 20, RCF_TOP_MAX = 72;
  function updateChapterFabPosition() {
    const prev = document.querySelector(".reader-chapter-fab-prev");
    const next = document.querySelector(".reader-chapter-fab-next");
    if (!prev && !next) return;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    const top = (RCF_TOP_MIN + progress * (RCF_TOP_MAX - RCF_TOP_MIN)).toFixed(1) + "%";
    if (prev) prev.style.top = top;
    if (next) next.style.top = top;
  }

  // Bottom tab bar auto-hide: fades out of the way while reading (the
  // page scrolling down) and comes back on its own — immediately on
  // scrolling up, or after a short pause even if the page never scrolls
  // back up, so it's never more than a moment away. One global listener,
  // not per-view, since every screen shares the same tab bar.
  // While The Word Climb is open, the bottom tab bar (Home/Bible/Sermons/
  // Prayer/Library/Profile) stays fully hidden rather than just auto-hiding
  // on scroll, so the game reads as its own full-screen experience. The
  // header's back arrow is still how you leave it.
  let gameFullscreen = false;
  function setGameFullscreen(on) {
    gameFullscreen = on;
    const tabbar = document.querySelector(".app-tabbar");
    if (tabbar) tabbar.classList.toggle("tabbar-hidden", on);
    const appEl = document.getElementById("app");
    if (appEl) appEl.classList.toggle("game-fullscreen", on);
  }

  function setupTabbarAutoHide() {
    const tabbar = document.querySelector(".app-tabbar");
    let lastY = window.scrollY;
    let idleTimer = null;
    const IDLE_MS = 1200;
    const THRESHOLD = 6;
    const TOP_ZONE = 40;
    // The chapter prev/next fabs are re-rendered per view (only present in
    // the Bible reader), so they're looked up fresh each time rather than
    // cached once — they fade and slide out of the way together with the
    // tab bar, instead of sitting frozen on screen while someone reads.
    function show() {
      if (gameFullscreen) return;
      if (tabbar) tabbar.classList.remove("tabbar-hidden");
      document.querySelectorAll(".reader-chapter-fab-prev, .reader-chapter-fab-next").forEach((el) => el.classList.remove("rcf-hidden"));
    }
    function hide() {
      if (tabbar) tabbar.classList.add("tabbar-hidden");
      document.querySelectorAll(".reader-chapter-fab-prev, .reader-chapter-fab-next").forEach((el) => el.classList.add("rcf-hidden"));
    }
    function scheduleIdleShow() {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(show, IDLE_MS);
    }
    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY;
        const delta = y - lastY;
        if (y < TOP_ZONE) show();
        else if (delta > THRESHOLD) hide();
        else if (delta < -THRESHOLD) show();
        lastY = y;
        scheduleIdleShow();
        updateChapterFabPosition();
      },
      { passive: true }
    );
  }

  // Back-to-top: shows once the page has scrolled a bit, on any view that
  // runs long (Bible chapters, sermon-style content pulled in from the
  // site, library reading, long lists) — one global listener + button,
  // docked to the left so it never collides with the note FAB or the
  // Listen & Tolu control on the right/edge.
  function setupScrollTopFab() {
    const btn = document.getElementById("scrollTopFab");
    if (!btn) return;
    const THRESHOLD = 420;
    window.addEventListener(
      "scroll",
      () => {
        btn.classList.toggle("visible", window.scrollY > THRESHOLD);
      },
      { passive: true }
    );
    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  window.addEventListener("DOMContentLoaded", () => {
    WFNStore.recordActivityToday();
    mountVoiceControls();
    setupTabbarAutoHide();
    setupScrollTopFab();
    route();
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/app/sw.js").catch(() => {});
    }
  });

  // A home-screen app can sit open in the background for days. When it comes
  // back to the front on a new day (or after 3+ hours) while the reader is on
  // Home, reload so the new verse, sermon and declaration appear right away.
  const loadedAt = Date.now();
  const loadedDay = new Date().toDateString();
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible") return;
    const onHome = !location.hash || location.hash === "#" || location.hash === "#/";
    const stale = new Date().toDateString() !== loadedDay || Date.now() - loadedAt > 3 * 3600 * 1000;
    if (onHome && stale) location.reload();
  });
})();

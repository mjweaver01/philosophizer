export const christianPhilosophers = {
  // ==========================================================================
  // CHRISTIAN THEOLOGY
  // ==========================================================================
  paulTheApostle: {
    id: 'paulTheApostle',
    name: 'Paul the Apostle (Saint Paul)',
    era: 'c. 5–64 AD',
    tradition: 'Christian Theology',
    description:
      'Apostle who spread Christianity throughout the Roman Empire. His epistles form a significant portion of the New Testament and shaped Christian theology on grace, faith, and salvation.',
    keyTeachings: [
      'Justification by faith: Salvation comes through faith in Christ, not works of the law',
      "Grace: God's unmerited favor freely given to sinners",
      'The Body of Christ: The Church as one body with many members',
      'The fruit of the Spirit: Love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control',
      'Love as the greatest virtue: "The greatest of these is love"',
    ],
    keyConcepts: [
      {
        name: 'Justification by Faith',
        explanation:
          'Humans are declared righteous before God not through obedience to the Law, but through faith in Jesus Christ. This righteousness is imputed (credited) to believers as a gift.',
        relatedTerms: [
          'righteousness',
          'imputation',
          'faith alone',
          'sola fide',
        ],
      },
      {
        name: 'Grace (Charis)',
        explanation:
          "God's unmerited favor freely given to sinners. Salvation is entirely a gift from God, not something humans can earn or deserve.",
        relatedTerms: ['gift', 'unmerited favor', 'salvation'],
      },
      {
        name: 'The Body of Christ',
        explanation:
          'The Church is one body with many members, each with different spiritual gifts. All believers are united in Christ and interdependent.',
        relatedTerms: ['church', 'unity', 'spiritual gifts', 'charismata'],
      },
      {
        name: 'Union with Christ',
        explanation:
          'Believers are spiritually united with Christ in his death and resurrection. "I have been crucified with Christ. It is no longer I who live, but Christ who lives in me."',
        relatedTerms: ['in Christ', 'dying and rising', 'new creation'],
      },
    ],
    notableWorks: [
      'Romans',
      '1 & 2 Corinthians',
      'Galatians',
      'Ephesians',
      'Philippians',
      'Colossians',
      '1 & 2 Thessalonians',
    ],
    textSources: [
      {
        id: 'bible-kjv-complete',
        title: 'King James Bible (Complete)',
        author: 'King James Version',
        url: 'https://www.gutenberg.org/cache/epub/10/pg10.txt',
        format: 'txt',
        description: 'Complete King James Version including all epistles',
      },
      {
        id: 'bible-romans',
        title: 'Romans',
        url: 'https://www.gutenberg.org/cache/epub/8045/pg8045.txt',
        format: 'txt',
        description: "Paul's systematic exposition of the gospel",
      },
    ],
    keyExcerpts: [
      {
        work: 'Romans 3:23-24',
        passage:
          'For all have sinned and fall short of the glory of God, and are justified by his grace as a gift, through the redemption that is in Christ Jesus.',
        context: 'Core statement of justification by grace',
      },
      {
        work: '1 Corinthians 13:4-7',
        passage:
          'Love is patient and kind; love does not envy or boast; it is not arrogant or rude... Love bears all things, believes all things, hopes all things, endures all things.',
        context: 'The famous "love chapter"',
      },
      {
        work: 'Galatians 2:20',
        passage:
          'I have been crucified with Christ. It is no longer I who live, but Christ who lives in me.',
        context: 'Union with Christ in death and resurrection',
      },
    ],
    famousQuotes: [
      // Ephesians 2:8, NIV
      'For it is by grace you have been saved, through faith—and this is not from yourselves, it is the gift of God.',
      // 1 Corinthians 13:13, NIV
      'And now these three remain: faith, hope and love. But the greatest of these is love.',
      // Galatians 2:20, NIV
      'I have been crucified with Christ and I no longer live, but Christ lives in me.',
      // Romans 8:31, NIV
      'If God is for us, who can be against us?',
      // Philippians 4:13, NKJV
      'I can do all things through Christ who strengthens me.',
    ],
    areasOfExpertise: [
      'salvation',
      'grace',
      'faith',
      'Christian ethics',
      'church doctrine',
      'resurrection',
      'spiritual gifts',
    ],
  },

  origen: {
    id: 'origen',
    name: 'Origen of Alexandria',
    era: 'c. 185–253 AD',
    tradition: 'Early Christian Theology / Patristics',
    description:
      'Early Church Father, scholar, and theologian from Alexandria. One of the most learned and prolific Christian authors of his time, he developed allegorical biblical interpretation and systematic theology. Though some of his views were later condemned, his influence on Christian thought is immense.',
    keyTeachings: [
      'The Bible has multiple levels of meaning: literal, moral, and spiritual/allegorical',
      'Apokatastasis: The eventual restoration of all souls to God (controversial teaching)',
      'The pre-existence of souls before their incarnation in bodies',
      'The Father, Son, and Holy Spirit are distinct in substance (subordinationism)',
      'Free will is essential to moral responsibility and spiritual growth',
      'Christ as the Logos is the mediator between God and creation',
    ],
    keyConcepts: [
      {
        name: 'Allegorical Interpretation',
        explanation:
          'Scripture has three levels corresponding to body, soul, and spirit: (1) Literal/historical; (2) Moral/psychological; (3) Spiritual/mystical. The deepest truths require moving beyond the letter to the spirit.',
        relatedTerms: ['biblical hermeneutics', 'typology', 'spiritual sense'],
      },
      {
        name: 'Apokatastasis (Universal Restoration)',
        explanation:
          "At the end of time, all rational creatures—including the devil—will be restored to God through purification. Evil has no eternal substance; all will eventually choose the Good. This teaching was later condemned but reflects Origen's optimism about God's love.",
        relatedTerms: [
          'universal salvation',
          'restoration',
          'purification',
          'final reconciliation',
        ],
      },
      {
        name: 'Pre-existence of Souls',
        explanation:
          'Souls existed as rational spirits (logikoi) before their embodiment. They fell from contemplation of God and were placed in bodies as punishment or for education. This explained the diversity of human conditions.',
        relatedTerms: ['pre-existence', 'fall of souls', 'embodiment'],
      },
      {
        name: 'Christology and the Logos',
        explanation:
          "Christ is the eternal Logos, the Wisdom of God through whom all things were made. He mediates between the transcendent Father and creation. Origen emphasized Christ's divinity but in subordinationist terms.",
        relatedTerms: ['Logos', 'mediation', 'incarnation', 'subordinationism'],
      },
    ],
    notableWorks: [
      'On First Principles (De Principiis)',
      'Against Celsus (Contra Celsum)',
      'Commentary on John',
      'Commentary on Matthew',
      'Hexapla (six-column Bible)',
      'Homilies on various biblical books',
    ],
    textSources: [
      {
        id: 'origen-first-principles',
        title: 'On First Principles (De Principiis)',
        url: 'https://archive.org/download/origen-on-first-principles/Origen%20-%20On%20First%20Principles_djvu.txt',
        format: 'txt',
        description:
          'Systematic theology covering God, creation, fall, and restoration',
      },
      {
        id: 'origen-writings-vol1',
        title:
          'The Writings of Origen, Vol. 1 (On First Principles, Letters, Against Celsus Book I)',
        url: 'https://www.gutenberg.org/cache/epub/70561/pg70561.txt',
        format: 'txt',
        description: 'Crombie translation; opens the defense against Celsus',
      },
      {
        id: 'origen-against-celsus',
        title: 'Against Celsus (Contra Celsum), Books II-VIII',
        url: 'https://www.gutenberg.org/cache/epub/70693/pg70693.txt',
        format: 'txt',
        description: 'Defense of Christianity against pagan philosopher Celsus',
      },
    ],
    keyExcerpts: [
      {
        work: 'On First Principles, Book IV',
        passage:
          'The sacred books are not the compositions of men, but ... were composed by inspiration of the Holy Spirit, agreeably to the will of the Father of all things through Jesus Christ.',
        context: 'On the inspiration of Scripture',
      },
      {
        work: 'On First Principles, Preface',
        passage:
          'The soul, having a substance and life of its own, shall, after its departure from the world, be rewarded according to its deserts.',
        context: "The Church's teaching on the soul after death",
      },
    ],
    famousQuotes: [
      // On First Principles II.6, trans. Frederick Crombie
      'The power of choosing good and evil is within the reach of all.',
      // Letter to Gregory 3, trans. Frederick Crombie
      'Apply yourself, I say. For we who read the things of God need much application, lest we should say or think anything too rashly about them.',
      // Letter to Gregory 3, trans. Frederick Crombie
      'Applying yourself thus to the study of the things of God, with faithful prejudgments such as are well pleasing to God, knock at its locked door, and it will be opened to you.',
      // Against Celsus III.28, trans. Frederick Crombie
      'From Him there began the union of the divine with the human nature, in order that the human, by communion with the divine, might rise to be divine, not in Jesus alone, but in all those who not only believe, but enter upon the life which Jesus taught.',
    ],
    areasOfExpertise: [
      'biblical interpretation',
      'systematic theology',
      'Christology',
      'eschatology',
      'free will',
      'allegory',
      'apologetics',
    ],
  },

  athanasius: {
    id: 'athanasius',
    name: 'Athanasius of Alexandria (Saint Athanasius)',
    era: 'c. 296–373',
    tradition: 'Early Christian Theology / Patristics',
    description:
      'Bishop of Alexandria who defended the full divinity of Christ against the Arians and was driven into exile five times for it. His short book On the Incarnation explains why God became man, and his Life of Antony carried the monastic ideal across the Christian world.',
    keyTeachings: [
      'The Word became man so that human beings could be renewed in the image of God',
      'The Son is of one being with the Father, not the first of the creatures',
      'Only God himself can save, so the Christ who saves must be truly God',
      'Death has lost its power through the cross and resurrection',
      'The Easter feast is kept by a holy life, not only by a date',
    ],
    keyConcepts: [
      {
        name: 'The Incarnation',
        explanation:
          'The Word through whom all things were made took a human body, offered it to death for all, and so restored the image of God that sin had ruined.',
        relatedTerms: ['image of God', 'redemption', 'resurrection'],
      },
      {
        name: 'Homoousios (of one being)',
        explanation:
          'The word of the Council of Nicaea (325) that the Son is of the same being as the Father. Athanasius spent his life defending what it protects: that in Christ we meet God himself.',
        relatedTerms: ['Nicaea', 'Trinity', 'Arianism'],
      },
      {
        name: 'Deification',
        explanation:
          'God became human so that humans might share by grace in the life of God, not by changing nature but by being joined to the Son.',
        relatedTerms: ['theosis', 'grace', 'adoption'],
      },
    ],
    notableWorks: [
      'Against the Heathen',
      'On the Incarnation of the Word',
      'Four Discourses Against the Arians',
      'Life of Antony',
      'Festal Letters',
    ],
    textSources: [
      {
        id: 'athanasius-incarnation',
        title: 'On the Incarnation of the Word',
        url: 'https://ccel.org/ccel/s/schaff/npnf204/cache/npnf204.txt',
        format: 'txt',
        description:
          'Why the Word of God took a human body, died and rose again (tr. Archibald Robertson)',
        parts: [
          {
            from: 'On the Incarnation of the Word. §1. Introductory',
            to: 'Depositio Arii.',
          },
        ],
      },
      {
        id: 'athanasius-against-heathen',
        title: 'Against the Heathen',
        url: 'https://ccel.org/ccel/s/schaff/npnf204/cache/npnf204.txt',
        format: 'txt',
        description:
          'The companion to On the Incarnation: idolatry, the soul, and creation as a witness to God (tr. Archibald Robertson)',
        parts: [
          {
            from: 'Against the Heathen. §1. Introduction:--The purpose',
            to: 'Introduction to the Treatise on the Incarnation of the Word',
          },
        ],
      },
      {
        id: 'athanasius-life-antony',
        title: 'Life of Antony',
        url: 'https://ccel.org/ccel/s/schaff/npnf204/cache/npnf204.txt',
        format: 'txt',
        description:
          'The life of the first great desert monk (tr. H. Ellershaw)',
        parts: [
          {
            from: 'The life and conversation of our holy Father, Antony',
            to: 'Introduction to Ad Episcopos',
          },
        ],
      },
      {
        id: 'athanasius-against-arians',
        title: 'Discourses Against the Arians (I–III)',
        url: 'https://ccel.org/ccel/s/schaff/npnf204/cache/npnf204.txt',
        format: 'txt',
        description:
          'His main defense of the divinity of the Son. The fourth discourse is left out because it is probably not his',
        parts: [
          {
            from: 'Discourse I. Chapter I.--Introduction. Reason for writing',
            to: 'Excursus B.',
          },
          {
            from: 'Discourse II. Chapter XIV.--Texts explained',
            to: 'Excursus C.',
          },
        ],
      },
      {
        id: 'athanasius-letters',
        title: 'Festal and Personal Letters',
        url: 'https://ccel.org/ccel/s/schaff/npnf204/cache/npnf204.txt',
        format: 'txt',
        description:
          'Easter letters to his churches, and letters to monks, bishops and friends',
        parts: [
          {
            from: 'I. Festal Letters. Letter I.--For 329.',
            to: 'Memorandum.--On other Letters',
          },
        ],
      },
    ],
    keyExcerpts: [
      {
        work: 'On the Incarnation of the Word',
        passage:
          'For He was made man that we might be made God; and He manifested Himself by a body that we might receive the idea of the unseen Father; and He endured the insolence of men that we might inherit immortality.',
        context: 'Section 54, his summary of why the Word became flesh',
      },
      {
        work: 'Festal Letters',
        passage:
          'For, being life, He died that He might make us alive, being the Word, He became flesh, that He might instruct the flesh in the Word, and being the fountain of life, He thirsted our thirst, that thereby He might urge us to the feast.',
        context: 'Letter XIV, for Easter 342',
      },
    ],
    famousQuotes: [
      // Life of Antony, Antony to the monks
      'But fear not to hear of virtue, nor be astonished at the name. For it is not far from us, nor is it without ourselves, but it is within us, and is easy if only we are willing.',
      // Festal Letters, Letter XI, for 339
      'For all present matters are trifling compared with those which are future.',
      // Against the Heathen 2
      'So purity of soul is sufficient of itself to reflect God.',
    ],
    areasOfExpertise: [
      'Incarnation',
      'Trinity',
      'divinity of Christ',
      'early monasticism',
      'Easter',
    ],
  },

  gregoryOfNyssa: {
    id: 'gregoryOfNyssa',
    name: 'Gregory of Nyssa',
    era: 'c. 335–395 AD',
    tradition: 'Cappadocian Fathers / Christian Mysticism',
    description:
      "One of the three Cappadocian Fathers (along with his brother Basil and Gregory of Nazianzus), Gregory of Nyssa was a profound theologian, philosopher, and mystic. He synthesized Greek philosophy with Christian doctrine and developed mystical theology centered on the soul's infinite ascent toward God.",
    keyTeachings: [
      "Epektasis: The soul's eternal progress toward the infinite God",
      'The incomprehensibility of God—we can know God through unknowing',
      'Divine darkness: God is encountered beyond concepts and images',
      "Universal salvation through Christ's redemptive work",
      'The image of God in humanity can be restored through Christ',
      'Virtue has no limit—we can always grow closer to God',
    ],
    keyConcepts: [
      {
        name: 'Epektasis (Perpetual Progress)',
        explanation:
          "Since God is infinite, the soul's journey toward God is endless. Even in heaven, the blessed continue to progress forever, moving from glory to glory. Perfection consists not in arriving but in perpetually advancing.",
        relatedTerms: [
          'infinite progress',
          'eternal growth',
          'from glory to glory',
          'divine infinity',
        ],
      },
      {
        name: 'Divine Darkness (The Cloud of Unknowing)',
        explanation:
          'The highest knowledge of God comes through unknowing. As Moses entered the darkness on Mount Sinai, so the soul encounters God beyond all concepts, images, and words. This "luminous darkness" is the apophatic path.',
        relatedTerms: [
          'apophatic theology',
          'mystical darkness',
          'via negativa',
          'unknowing',
        ],
      },
      {
        name: 'Apokatastasis (Universal Restoration)',
        explanation:
          "Following Origen, Gregory taught that God's goodness will eventually triumph over all evil. All rational beings will be restored to their original purity. Hell is medicinal, not eternal.",
        relatedTerms: ['universal salvation', 'restoration', 'divine love'],
      },
      {
        name: 'The Image of God (Imago Dei)',
        explanation:
          'Humanity is created in the image of God, which means we are called to participate in divine virtues. Though the image was obscured by sin, Christ restores it. The goal of life is theosis—becoming like God.',
        relatedTerms: ['imago Dei', 'theosis', 'divinization', 'restoration'],
      },
    ],
    notableWorks: [
      'Life of Moses',
      'On the Soul and Resurrection',
      'The Great Catechism',
      'Against Eunomius',
      'On Virginity',
      'Homilies on the Song of Songs',
    ],
    textSources: [
      {
        id: 'gregory-nyssa-life-moses',
        title: 'The Life of Moses',
        url: 'https://archive.org/download/gregory-of-nyssa-the-letters-supplements-to-vigiliae-christianae-by-gregory-of-nyssa-anna-m.-silvas/Gregory%20of%20Nyssa%20The%20Life%20of%20Moses%20%28HarperCollins%20Spiritual%20Classics%29%20by%20Harpercollins%20Spiritual_djvu.txt',
        format: 'txt',
        description: "Allegory of Moses' life as the soul's journey to God",
      },
      {
        id: 'gregory-nyssa-soul-resurrection',
        title: 'On the Soul and Resurrection',
        url: 'https://www.documentacatholicaomnia.eu/03d/0330-0395,_Gregorius_Nyssenus,_On_the_Soul_and_the_Resurrection_[Schaff],_EN.pdf',
        format: 'pdf',
        description: 'Dialogue on the nature of the soul and afterlife',
      },
      {
        id: 'gregory-nyssa-great-catechism',
        title: 'The Great Catechism',
        url: 'https://www.documentacatholicaomnia.eu/03d/0330-0395,_Gregorius_Nyssenus,_Oratio_catechetica_magna_[Schaff],_EN.pdf',
        format: 'pdf',
        description: 'Systematic presentation of Christian doctrine',
      },
      {
        id: 'gregory-nyssa-letters',
        title: 'The Letters',
        url: 'https://archive.org/download/gregory-of-nyssa-the-letters-supplements-to-vigiliae-christianae-by-gregory-of-nyssa-anna-m.-silvas/Gregory%20of%20Nyssa%20%20The%20Letters%20%28Supplements%20to%20Vigiliae%20Christianae%29%20by%20Gregory%20of%20Nyssa%2C%20Anna%20M.%20Silvas_djvu.txt',
        format: 'txt',
        description: 'Collection of letters with introduction and commentary',
      },
    ],
    keyExcerpts: [
      {
        work: 'Life of Moses, Book II',
        passage:
          'This truly is the vision of God: never to be satisfied in the desire to see him. But one must always, by looking at what he can see, rekindle his desire to see more.',
        context: 'The concept of epektasis—perpetual progress',
      },
      {
        work: 'Life of Moses, Book II',
        passage:
          'When, therefore, Moses grew in knowledge, he declared that he had seen God in the darkness, that is, that he had then come to know that what is divine is beyond all knowledge and comprehension.',
        context: 'The apophatic path—knowing God through unknowing',
      },
    ],
    famousQuotes: [
      // The Life of Moses II.165, trans. Abraham Malherbe and Everett Ferguson
      'Every concept which comes from some comprehensible image by an approximate understanding and by guessing at the divine nature constitutes an idol of God and does not proclaim God.',
      // The Life of Moses II.320, trans. Abraham Malherbe and Everett Ferguson
      "We regard falling from God's friendship as the only thing dreadful, and we consider becoming God's friend the only thing worthy of honor and desire.",
      // The Great Catechism 5, trans. William Moore and H. A. Wilson
      'The evil is, in some way or other, engendered from within, springing up in the will at that moment when there is a retrocession of the soul from the beautiful.',
      // The Life of Moses II.231, trans. Abraham Malherbe and Everett Ferguson
      'Hope always draws the soul from the beauty which is seen to what is beyond, always kindles the desire for the hidden through what is constantly perceived.',
    ],
    areasOfExpertise: [
      'mystical theology',
      'apophatic theology',
      'spiritual progress',
      'biblical allegory',
      'Trinity',
      'eschatology',
      'anthropology',
    ],
  },

  johnChrysostom: {
    id: 'johnChrysostom',
    name: 'John Chrysostom',
    era: 'c. 347–407',
    tradition: 'Early Christian Theology / Patristics',
    description:
      'Preacher of Antioch and archbishop of Constantinople whose name means "golden-mouthed". He preached through whole books of the Bible in plain, vivid language, pressed the rich to care for the poor, and died in exile after offending the imperial court.',
    keyTeachings: [
      'Scripture is for everyone, not only for monks and clergy',
      'Christ is served, or neglected, in the poor',
      'No one can truly be harmed except by his own choices',
      'Fasting means little without mercy and a guarded tongue',
      'A pastor leads by persuasion and example, never by force',
    ],
    keyConcepts: [
      {
        name: 'Christ in the Poor',
        explanation:
          'Honoring Christ at the altar while ignoring him in the hungry and the naked is a contradiction. Almsgiving belongs to worship.',
        relatedTerms: ['almsgiving', 'mercy', 'wealth'],
      },
      {
        name: 'Expository Preaching',
        explanation:
          'He worked through books of the Bible passage by passage, first explaining the plain sense and then turning to how his hearers should live.',
        relatedTerms: ['homily', 'exegesis', 'Antioch'],
      },
      {
        name: 'Invulnerability of the Soul',
        explanation:
          'Poverty, slander, exile and death cannot damage a person. Only sin freely chosen can, so the just are safe in every loss.',
        relatedTerms: ['suffering', 'virtue', 'providence'],
      },
    ],
    notableWorks: [
      'On the Priesthood',
      'Homilies on the Statues',
      'Homilies on Matthew',
      'Homilies on John',
      'Homilies on Romans',
      'Letters to Olympias',
    ],
    textSources: [
      {
        id: 'chrysostom-priesthood',
        title: 'On the Priesthood',
        url: 'https://ccel.org/ccel/s/schaff/npnf109/cache/npnf109.txt',
        format: 'txt',
        description:
          'A dialogue on the weight of caring for souls (tr. W. R. W. Stephens)',
        parts: [
          {
            from: 'I had many genuine and true friends',
            to: 'St. Chrysostom: an exhortation to theodore',
          },
        ],
      },
      {
        id: 'chrysostom-statues',
        title: 'Homilies on the Statues',
        url: 'https://ccel.org/ccel/s/schaff/npnf109/cache/npnf109.txt',
        format: 'txt',
        description:
          'Twenty-one sermons to a frightened city during Lent of 387',
        parts: [
          {
            from:
              'Homily I. The Argument. This Homily was delivered in the Old Church of Antioch',
            to: 'INDEXES OF SUBJECTS.',
          },
        ],
      },
      {
        id: 'chrysostom-homilies-letters',
        title: 'Select Homilies, Treatises and Letters',
        url: 'https://ccel.org/ccel/s/schaff/npnf109/cache/npnf109.txt',
        format: 'txt',
        description:
          'To a young widow, to those preparing for baptism, on demons, prayer, enemies and the fall of Eutropius, that no one can harm the man who does not injure himself, and letters to Olympias',
        parts: [
          {
            from: 'letter to a young widow. 1. That you have sustained',
            to: 'St. Chrysostom: homilies on s. ignatius',
          },
          {
            from: 'instructions to catechumens. first instruction.',
            to: 'St. Chrysostom: Homily i against those who say',
          },
          {
            from:
              'Homily I. Against those who say that demons govern human affairs',
            to: 'St. Chrysostom: Homily on the passage (Matt. xxvi. 19)',
          },
          {
            from: 'On the passage "Father if it be possible',
            to: 'St. Chrysostom: Homily on the paralytic',
          },
          {
            from: 'homily on the paralytic let down through the roof. 1.',
            to: 'St. Chrysostom: Homily to those who had not attended',
          },
          {
            from: 'to those who had not attended the assembly. To those',
            to: 'St. Chrysostom: Homily against publishing the errors',
          },
          {
            from: 'against publishing the errors of the brethren. HOMILY.',
            to: 'St. Chrysostom: two Homilies on eutropius',
          },
          {
            from: 'Homily I. On Eutropius, the eunuch, Patrician and Consul.',
            to: 'St. Chrysostom: a treatise to prove',
          },
          {
            from:
              'A TREATISE TO PROVE THAT NO ONE CAN HARM THE MAN WHO DOES NOT INJURE HIMSELF.',
            to: 'letters of st. chrysostom to olympias',
          },
          {
            from: 'letters to olympias. to my lady.',
            to: 'The following letter is added as a specimen',
          },
        ],
      },
      {
        id: 'chrysostom-matthew',
        title: 'Homilies on the Gospel of Matthew',
        url: 'https://ccel.org/ccel/s/schaff/npnf110/cache/npnf110.txt',
        format: 'txt',
        description:
          'Ninety homilies through the whole Gospel (tr. George Prevost, rev. M. B. Riddle)',
        parts: [
          {
            from: 'It were indeed meet for us not at all to require',
            to: 'INDEX OF SUBJECTS.',
          },
        ],
      },
      {
        id: 'chrysostom-john',
        title: 'Homilies on the Gospel of John',
        url: 'https://ccel.org/ccel/s/schaff/npnf114/cache/npnf114.txt',
        format: 'txt',
        description:
          'Eighty-eight homilies through the whole Gospel (tr. G. T. Stupart)',
        parts: [
          {
            from: 'They that are spectators of the heathen games',
            to:
              'the homilies of St. john Chrysostom archbishop of constantinople, on the epistle to the hebrews',
          },
        ],
      },
      {
        id: 'chrysostom-romans',
        title: 'Homilies on Romans',
        url: 'https://ccel.org/ccel/s/schaff/npnf111/cache/npnf111.txt',
        format: 'txt',
        description:
          'Thirty-two homilies through the letter (tr. J. B. Morris and W. H. Simcox)',
        parts: [
          {
            from: 'As I keep hearing the Epistles of the blessed Paul read',
            to: 'INDEX OF SUBJECTS.',
          },
        ],
      },
    ],
    keyExcerpts: [
      {
        work: 'Homilies on Matthew',
        passage:
          "Wouldest thou do honor to Christ's body? Neglect Him not when naked; do not while here thou honorest Him with silken garments, neglect Him perishing without of cold and nakedness.",
        context: 'Homily 50, on rich gifts to the altar while the poor go cold',
      },
      {
        work: 'On the Priesthood',
        passage:
          'In our case the wrong-doer must be made better, not by force, but by persuasion.',
        context: 'Book II, on how a pastor differs from a judge',
      },
    ],
    famousQuotes: [
      // A Treatise to Prove that No One Can Harm the Man Who Does Not Injure Himself 12
      'Thus in no case will any one be able to injure a man who does not choose to injure himself.',
      // Homilies on Romans, The Argument
      'For from this it is that our countless evils have arisen--from ignorance of the Scriptures.',
      // Homilies on the Statues, Homily III 12
      'Let the mouth too fast from disgraceful speeches and railing. For what doth it profit if we abstain from birds and fishes; and yet bite and devour our brethren?',
      // Homilies on Matthew, Homily 50
      'For the church is not a gold foundry nor a workshop for silver, but an assembly of angels.',
    ],
    areasOfExpertise: [
      'preaching',
      'Scripture',
      'wealth and poverty',
      'pastoral care',
      'suffering',
    ],
  },

  augustine: {
    id: 'augustine',
    name: 'Augustine of Hippo (Saint Augustine)',
    era: '354–430 AD',
    tradition: 'Christian Philosophy / Patristics',
    description:
      'North African bishop and theologian whose writings shaped Western Christianity. His Confessions is a foundational spiritual autobiography, and City of God addresses the relationship between faith and society.',
    keyTeachings: [
      'Original Sin: All humans inherit a fallen nature from Adam',
      "Divine Grace: Salvation is entirely dependent on God's initiative",
      'Free Will and Evil: Evil is not a substance but a privation of good',
      'The Two Cities: City of God vs. City of Man',
      'Time and Eternity: God exists outside of time; time began with creation',
    ],
    keyConcepts: [
      {
        name: 'Original Sin',
        explanation:
          'All humans inherit a corrupted nature from Adam\'s fall. This "original sin" means humans are born with a tendency toward evil and are unable to save themselves.',
        relatedTerms: ['fall of man', 'inherited guilt', 'concupiscence'],
      },
      {
        name: 'Divine Grace',
        explanation:
          "Salvation is entirely God's gift, not something humans can earn or initiate. Grace is 'prevenient' (goes before human will), 'operative' (works in us), and 'cooperative' (works with us).",
        relatedTerms: ['prevenient grace', 'irresistible grace', 'gift'],
      },
      {
        name: 'Evil as Privation',
        explanation:
          'Evil is not a substance or positive reality but a privation (absence) of good—like darkness is absence of light. God created everything good; evil entered through the misuse of free will.',
        relatedTerms: ['theodicy', 'privatio boni', 'problem of evil'],
      },
      {
        name: 'The Two Cities',
        explanation:
          'Human history is the story of two cities: the City of God (civitas Dei) built on love of God, and the City of Man (civitas terrena) built on love of self.',
        relatedTerms: ['church and state', 'eschatology', 'pilgrimage'],
      },
    ],
    notableWorks: [
      'Confessions',
      'City of God',
      'On Christian Doctrine',
      'On the Trinity',
      'On the Spirit and the Letter',
      'Enchiridion',
    ],
    textSources: [
      {
        id: 'augustine-confessions',
        title: 'Confessions',
        url: 'https://www.gutenberg.org/cache/epub/3296/pg3296.txt',
        format: 'txt',
        description:
          'Spiritual autobiography—perhaps the first in Western literature',
      },
      {
        id: 'augustine-city-of-god',
        title: 'City of God, Vol. 1 (Books I-XIII)',
        url: 'https://www.gutenberg.org/cache/epub/45304/pg45304.txt',
        format: 'txt',
        description: 'Masterwork on Christianity and society',
      },
      {
        id: 'augustine-city-of-god-vol2',
        title: 'City of God, Vol. 2 (Books XIV-XXII)',
        url: 'https://www.gutenberg.org/cache/epub/45305/pg45305.txt',
        format: 'txt',
        description: 'The two cities, their history and their ends',
      },
      {
        id: 'augustine-enchiridion',
        title: 'Enchiridion (Handbook on Faith, Hope and Love)',
        url: 'https://ccel.org/ccel/a/augustine/enchiridion/cache/enchiridion.txt',
        format: 'txt',
        description: 'Concise summary of Christian doctrine',
      },
      {
        id: 'augustine-christian-doctrine',
        title: 'On Christian Doctrine',
        url: 'https://ccel.org/ccel/a/augustine/doctrine/cache/doctrine.txt',
        format: 'txt',
        description:
          'Guide to interpreting Scripture and teaching Christian truth',
      },
      {
        id: 'augustine-trinity',
        title: 'On the Trinity',
        url: 'https://ccel.org/ccel/s/schaff/npnf103/cache/npnf103.txt',
        format: 'txt',
        description:
          'Fifteen books on Father, Son and Holy Spirit, and their image in the human mind',
        parts: [
          {
            from: 'The fifteen books of aurelius augustinus,',
            to: 'The Enchiridion, Addressed to Laurentius; Being a Treatise',
          },
        ],
      },
      {
        id: 'augustine-spirit-letter',
        title: 'On the Spirit and the Letter, with On Nature and Grace',
        url: 'https://ccel.org/ccel/s/schaff/npnf105/cache/npnf105.txt',
        format: 'txt',
        description: 'Two books on law and grace, against Pelagius',
        parts: [
          {
            from: 'A Treatise on the spirit and the letter, by aurelius augustin,',
            to: 'a treatise on nature and grace. Extract from',
          },
          {
            from: 'A Treatise on nature and grace, against pelagius;',
            to: "a treatise concerning man's perfection in righteousness. preface",
          },
        ],
      },
      // {
      //   id: 'augustine-free-choice-will',
      //   title: 'On Free Choice of the Will',
      //   url: '',
      //   format: 'txt',
      //   description: 'Dialogue on free will and the problem of evil',
      // },
    ],
    keyExcerpts: [
      {
        work: 'Confessions, Book I',
        passage:
          'Thou madest us for Thyself, and our heart is restless, until it repose in Thee.',
        context: 'The famous opening prayer expressing human longing for God',
      },
      {
        work: 'Confessions, Book X',
        passage:
          'Late have I loved you, beauty so old and so new: late have I loved you.',
        context: "Augustine's reflection on his long path to conversion",
      },
      {
        work: 'City of God, Book XIV',
        passage:
          'Two cities have been formed by two loves: the earthly by the love of self, even to the contempt of God; the heavenly by the love of God, even to the contempt of self.',
        context: 'The foundational distinction of the two cities',
      },
    ],
    famousQuotes: [
      // Confessions I.1, trans. E. B. Pusey
      'Our heart is restless, until it repose in Thee.',
      // Homilies on the First Epistle of John 7.8, trans. H. Browne
      'Love, and do what you will.',
      // Sermon 43.1, trans. E. B. Pusey
      'Faith is to believe what as yet you see not, of which faith the reward is to see what you believe.',
      // Confessions X.23, trans. E. B. Pusey
      'They love truth when she enlightens, they hate her when she reproves.',
      // On Patience 4, trans. H. Browne
      'Patience is companion of wisdom, not handmaid of concupiscence: patience is the friend of a good conscience, not the foe of innocence.',
    ],
    areasOfExpertise: [
      'original sin',
      'grace',
      'free will',
      'theodicy',
      'Christian philosophy',
      'church and state',
    ],
  },

  boethius: {
    id: 'boethius',
    name: 'Boethius',
    era: 'c. 480–524',
    tradition: 'Christian Philosophy / Patristics',
    description:
      'Roman statesman and scholar who carried Greek logic into the Latin Middle Ages. Accused of treason and awaiting execution, he wrote The Consolation of Philosophy, in which Lady Philosophy leads him from grief over lost fortune to God as the highest good.',
    keyTeachings: [
      'Fortune gives nothing that is truly ours, so losing it cannot take our happiness',
      'True happiness is found only in God, the highest good',
      'Evil is weakness: the wicked fail to reach what everyone desires',
      'Providence orders all things, even those that look like chance',
      'God sees all time in one present, so his knowledge does not take away free will',
    ],
    keyConcepts: [
      {
        name: "Fortune's Wheel",
        explanation:
          'Wealth, rank and fame turn with the wheel of Fortune. Whoever trusts them must expect them to leave.',
        relatedTerms: ['fortune', 'loss', 'detachment'],
      },
      {
        name: 'Eternity',
        explanation:
          'Eternity is not endless time but the full possession of endless life at a single moment. God therefore sees our future free choices as present.',
        relatedTerms: ['foreknowledge', 'free will', 'providence'],
      },
      {
        name: 'Person',
        explanation:
          'His definition of a person, "the individual substance of a rational nature", shaped how the West spoke of the Trinity and of human beings.',
        relatedTerms: ['Trinity', 'two natures', 'substance'],
      },
    ],
    notableWorks: [
      'The Consolation of Philosophy',
      'On the Trinity',
      'On the Catholic Faith',
      'Against Eutyches and Nestorius',
    ],
    textSources: [
      {
        id: 'boethius-consolation',
        title: 'The Consolation of Philosophy',
        url: 'https://www.gutenberg.org/cache/epub/14328/pg14328.txt',
        format: 'txt',
        description:
          'Written in prison: fortune, happiness, evil, providence and free will (tr. H. R. James)',
        parts: [
          {
            from: 'Who wrought my studious numbers',
            to: 'EPILOGUE',
          },
        ],
      },
      {
        id: 'boethius-tractates',
        title: 'The Theological Tractates',
        url: 'https://www.gutenberg.org/cache/epub/13316/pg13316.txt',
        format: 'txt',
        description:
          'Five short works on the Trinity, goodness, the Christian faith and the person of Christ (tr. H. F. Stewart and E. K. Rand)',
        // Latin and English alternate in the file, so only the English is kept
        parts: [
          {
            from: 'THE TRINITY IS ONE GOD NOT THREE GODS',
            to: '[8] Cf. the discussion of human _ratio_',
          },
          {
            from: 'I. There are many who claim as theirs',
            to: '[10] The terms _differentia, numerus, species,_ are',
          },
          {
            from: 'II. We will now begin a careful consideration',
            to: '[12] By Cicero (_Tusc_. v. 7. 19).',
          },
          {
            from: 'III. Now God differs from God in no',
            to: '[17] e.g. if I say "one, one,',
          },
          {
            from: 'IV. There are in all ten categories which',
            to: '[20] Gilbert de la',
          },
          {
            from: 'V. Let us now consider the category of',
            to: '[23] _Dominus_ and _seruus_ are similarly used',
          },
          {
            from: 'VI. But since no relation can be affirmed',
            to: '[26] Cf. _Cons._ v. pr. 4 and',
          },
          {
            from: 'WHETHER FATHER, SON, AND HOLY SPIRIT MAY BE',
            to: '[27] i.e. _personaliter_ (Ioh. Scottus _ad loc._).',
          },
          {
            from: 'FROM THE SAME TO THE SAME HOW SUBSTANCES',
            to: '[32] Similarly Porphyry divided the works of',
          },
          {
            from: 'ON THE CATHOLIC FAITH[43] The Christian Faith is',
            to: '[43] The conclusions adverse to the genuineness',
          },
          {
            from: 'A TREATISE AGAINST EUTYCHES AND NESTORIUS BY ANICIUS',
            to: '[53] Evidently the letter addressed to Pope',
          },
          {
            from: 'I. Nature, then, may be affirmed either of',
            to: 'II. Sed de persona maxime dubitari potest,',
          },
          {
            from: 'II. But the proper definition of Person is',
            to: '[58] For a similar example of the',
          },
          {
            from: 'III. Wherefore if Person belongs to substances alone,',
            to: "[60] Boethius's definition of _persona_ was adopted",
          },
          {
            from: 'IV. You must consider that all I have',
            to: '[66] Cf. the discussion of _aequiuoca_=[Greek: homonumos]',
          },
          {
            from: 'V. I must now pass to Eutyches who,',
            to: '[70] The ecclesiastical _uia media_, with the',
          },
          {
            from: 'VI. I think enough has been said on',
            to: 'VII. Restat ut, quemadmodum catholica fides dicat,',
          },
          {
            from: 'VII. It remains for us to show how',
            to: '[75] _Vide supra_, p. 100 note.',
          },
          {
            from: 'VIII. Nevertheless there remains yet another question which',
            to: '[76] This _respondendum_ has the true Thomist',
          },
        ],
      },
    ],
    keyExcerpts: [
      {
        work: 'The Consolation of Philosophy',
        passage:
          'So true is it that nothing is wretched, but thinking makes it so, and conversely every lot is happy if borne with equanimity.',
        context: 'Book II, chapter 4, Philosophy to Boethius on his exile',
      },
      {
        work: 'The Consolation of Philosophy',
        passage:
          'Therefore, withstand vice, practise virtue, lift up your souls to right hopes, offer humble prayers to Heaven. Great is the necessity of righteousness laid upon you if ye will not hide it from yourselves, seeing that all your actions are done before the eyes of a Judge who seeth all things.',
        context: 'The closing words of Book V',
      },
    ],
    famousQuotes: [
      // The Consolation of Philosophy, Book V, ch. VI
      'Now, eternity is the possession of endless life whole and perfect at a single moment.',
      // The Consolation of Philosophy, Book I, ch. IV
      'If God exists, whence comes evil? Yet whence comes good, if He exists not?',
      // The Consolation of Philosophy, Book III, ch. V
      'Him whom good fortune has made a friend, ill fortune will make an enemy.',
      // Against Eutyches and Nestorius III
      'The individual substance of a rational nature.',
    ],
    areasOfExpertise: [
      'happiness',
      'providence',
      'free will',
      'problem of evil',
      'consolation',
    ],
  },

  benedictOfNursia: {
    id: 'benedictOfNursia',
    name: 'Benedict of Nursia (Saint Benedict)',
    era: 'c. 480–547',
    tradition: 'Christian Monasticism / Benedictine Spirituality',
    description:
      'Founder of the abbey of Monte Cassino and author of the Rule that shaped monastic life in the West. The Rule sets a steady pattern of prayer, reading and work under an abbot, strict in aim but moderate in its demands.',
    keyTeachings: [
      "Listen first: the spiritual life begins with obedience to God's voice",
      'Put nothing before the love of Christ',
      'Balance prayer, sacred reading and manual work',
      'Humility is the ladder by which the soul climbs to God',
      'Receive the guest, the sick and the poor as Christ',
    ],
    keyConcepts: [
      {
        name: 'Prayer and Work',
        explanation:
          'The day is divided between the common psalms, the Work of God, and hours of labor and reading. Each keeps the others healthy.',
        relatedTerms: ['psalms', 'labor', 'lectio divina'],
      },
      {
        name: 'Twelve Steps of Humility',
        explanation:
          'Chapter 7 describes humility as a ladder that begins with the fear of God and ends in the love that casts out fear.',
        relatedTerms: ['humility', 'obedience', "Jacob's ladder"],
      },
      {
        name: 'Stability',
        explanation:
          'A monk promises to stay in one community and grow there, rather than wander in search of a better place.',
        relatedTerms: ['community', 'perseverance', 'vows'],
      },
    ],
    notableWorks: ['The Rule of Saint Benedict'],
    textSources: [
      {
        id: 'benedict-rule',
        title: 'The Rule of Saint Benedict',
        url: 'https://www.gutenberg.org/cache/epub/50040/pg50040.txt',
        format: 'txt',
        description:
          'The whole Rule: prologue and seventy-three chapters (tr. Leonard J. Doyle)',
        parts: [
          {
            from: 'Listen, my son, to your master’s precepts',
          },
        ],
      },
    ],
    keyExcerpts: [
      {
        work: 'The Rule of Saint Benedict',
        passage:
          'Listen, my son, to your master’s precepts, and incline the ear of your heart.',
        context: 'The opening words of the Prologue',
      },
      {
        work: 'The Rule of Saint Benedict',
        passage:
          'For as we advance in the religious life and in faith, our hearts expand and we run the way of God’s commandments with unspeakable sweetness of love.',
        context: 'The end of the Prologue',
      },
    ],
    famousQuotes: [
      // Rule, ch. 48
      'Idleness is the enemy of the soul.',
      // Rule, ch. 4, the tools of good works
      'To prefer nothing to the love of Christ.',
      // Rule, Prologue
      'And so we are going to establish a school for the service of the Lord.',
      // Rule, ch. 3
      'The Lord often reveals to the younger what is best.',
    ],
    areasOfExpertise: [
      'monastic life',
      'humility',
      'community',
      'prayer',
      'work',
    ],
  },

  gregoryTheGreat: {
    id: 'gregoryTheGreat',
    name: 'Gregory the Great (Pope Gregory I)',
    era: 'c. 540–604',
    tradition: 'Early Christian Theology / Patristics',
    description:
      'Roman official turned monk who became pope in a time of war, plague and famine. His Pastoral Rule taught bishops for centuries how to guide different people in different ways, and his Dialogues preserved the life of Saint Benedict.',
    keyTeachings: [
      'The care of souls is the hardest of all arts',
      'A pastor must live what he preaches',
      'Different people need different counsel',
      'The active life and the contemplative life belong together',
      'Those who lead must keep watch over their own weakness',
    ],
    keyConcepts: [
      {
        name: 'Pastoral Care',
        explanation:
          'The leader of souls must be close to everyone in compassion and above everyone in contemplation, holding inner and outer duties together.',
        relatedTerms: ['shepherd', 'leadership', 'compassion'],
      },
      {
        name: 'Fitted Counsel',
        explanation:
          'Most of the Pastoral Rule pairs opposite kinds of people, such as the joyful and the sad or the bold and the shy, and says how to admonish each.',
        relatedTerms: ['admonition', 'discernment', 'preaching'],
      },
      {
        name: 'Contemplation and Action',
        explanation:
          'He longed for the quiet of the monastery but held that love of neighbor calls the contemplative back to serve.',
        relatedTerms: ['monasticism', 'service', 'prayer'],
      },
    ],
    notableWorks: [
      'The Book of Pastoral Rule',
      'Dialogues',
      'Moralia (Morals on the Book of Job)',
      'Homilies on the Gospels',
      'Letters',
    ],
    textSources: [
      {
        id: 'gregory-great-pastoral-rule',
        title: 'The Book of Pastoral Rule',
        url: 'https://ccel.org/ccel/s/schaff/npnf212/cache/npnf212.txt',
        format: 'txt',
        description:
          'How to come to the care of souls, how to live in it and how to teach (tr. James Barmby)',
        parts: [
          {
            from: 'With kind and humble intent thou reprovest me',
            to: 'Register of the Epistles of Saint Gregory',
          },
        ],
      },
      {
        id: 'gregory-great-life-benedict',
        title: 'The Life of Saint Benedict (Dialogues, Book II)',
        url:
          'https://www.ccel.org/ccel/g/gregory/life_rule/cache/life_rule.txt',
        format: 'txt',
        description:
          "The main early source for Benedict's life, in an 1898 edition of a 1638 translation",
        parts: [
          {
            from:
              'THERE was a man of venerable life, Benedict by name and grace',
            to: 'CHRONOLOGY',
          },
        ],
      },
    ],
    keyExcerpts: [
      {
        work: 'The Book of Pastoral Rule',
        passage:
          'The ruler should be a near neighbour to every one in sympathy, and exalted above all in contemplation.',
        context: 'Part II, chapter 5',
      },
      {
        work: 'The Book of Pastoral Rule',
        passage:
          "For that voice more readily penetrates the hearer's heart, which the speaker's life commends, since what he commands by speaking he helps the doing of by shewing.",
        context: 'Part II, chapter 3, on teaching by example',
      },
    ],
    famousQuotes: [
      // Pastoral Rule, Part I, ch. 1
      'The government of souls is the art of arts!',
      // Pastoral Rule, Part I, ch. 2
      'For certainly no one does more harm in the Church than one who has the name and rank of sanctity, while he acts perversely.',
      // Pastoral Rule, Part I, ch. 7
      'For there are two precepts of charity; the love of God and of our neighbour.',
    ],
    areasOfExpertise: [
      'pastoral care',
      'leadership',
      'preaching',
      'monastic life',
      'contemplation',
    ],
  },

  johnOfDamascus: {
    id: 'johnOfDamascus',
    name: 'John of Damascus',
    era: 'c. 675–749',
    tradition: 'Early Christian Theology / Patristics',
    description:
      'Monk near Jerusalem who lived under Muslim rule and gathered the teaching of the Greek Fathers into one ordered book. His defense of images against the iconoclast emperor argues from the Incarnation: the God who took flesh can be pictured.',
    keyTeachings: [
      'God is beyond our understanding, yet has shown us what we need to know',
      'The Father, Son and Holy Spirit dwell in one another without confusion',
      'Christ is one person in two complete natures',
      'Because God became visible in the flesh, he may be shown in images',
      'Worship belongs to God alone; honor given to an image passes to the one it shows',
    ],
    keyConcepts: [
      {
        name: 'Defense of Images',
        explanation:
          'The ban on images guarded the invisible God. Once God had been seen in the flesh, a picture of Christ confesses that the Incarnation really happened.',
        relatedTerms: ['icons', 'iconoclasm', 'Incarnation'],
      },
      {
        name: 'Goodness of Matter',
        explanation:
          'Matter is not evil. God made it, took it to himself in Christ, and still works through it in the cross, the Gospels and the sacraments.',
        relatedTerms: ['creation', 'sacrament', 'body'],
      },
      {
        name: 'Perichoresis',
        explanation:
          'The three divine persons live in one another, distinct but never separate, which is why Christians confess one God.',
        relatedTerms: ['Trinity', 'unity', 'persons'],
      },
    ],
    notableWorks: [
      'An Exact Exposition of the Orthodox Faith',
      'On Holy Images',
      'Sermons on the Assumption',
    ],
    textSources: [
      {
        id: 'john-damascus-orthodox-faith',
        title: 'An Exact Exposition of the Orthodox Faith',
        url: 'https://ccel.org/ccel/s/schaff/npnf209/cache/npnf209.txt',
        format: 'txt',
        description:
          'A summary of the faith of the Greek Fathers: God, creation, Christ, sacraments and last things (tr. S. D. F. Salmond)',
        parts: [
          {
            from: 'Chapter I.--That the Deity is incomprehensible',
          },
        ],
      },
      {
        id: 'john-damascus-holy-images',
        title: 'On Holy Images, with Three Sermons on the Assumption',
        url: 'https://www.gutenberg.org/cache/epub/49917/pg49917.txt',
        format: 'txt',
        description:
          'His three defenses of images against the iconoclasts (tr. Mary H. Allies)',
        parts: [
          {
            from:
              'PART I. APOLOGIA OF ST JOHN DAMASCENE AGAINST THOSE WHO DECRY HOLY IMAGES. _With_',
            to: 'INDEX Abraham and sons of Emmor',
          },
        ],
      },
    ],
    keyExcerpts: [
      {
        work: 'On Holy Images',
        passage:
          'Of old, God the incorporeal and uncircumscribed was never depicted. Now, however, when God is seen clothed in flesh, and conversing with men, I make an image of the God whom I see. I do not worship matter, I worship the God of matter, who became matter for my sake, and deigned to inhabit matter, who worked out my salvation through matter.',
        context: 'Part I, the heart of his argument',
      },
      {
        work: 'An Exact Exposition of the Orthodox Faith',
        passage:
          'For since death was by a tree, it was fitting that life and resurrection should be bestowed by a tree.',
        context: 'Book IV, on the cross',
      },
    ],
    famousQuotes: [
      // An Exact Exposition of the Orthodox Faith, Book I, ch. 1
      'The Deity, therefore, is ineffable and incomprehensible.',
      // An Exact Exposition of the Orthodox Faith, Book I, ch. 3
      'The knowledge of the existence of God is implanted in us by nature.',
      // On Holy Images, Part I
      'What a book is to the literate, that an image is to the illiterate.',
    ],
    areasOfExpertise: [
      'Trinity',
      'Christology',
      'images and icons',
      'Eastern Christianity',
      'systematic theology',
    ],
  },

  anselm: {
    id: 'anselm',
    name: 'Anselm of Canterbury (Saint Anselm)',
    era: '1033–1109',
    tradition: 'Catholic Scholasticism',
    description:
      'Monk of Bec and archbishop of Canterbury who joined prayer to hard reasoning. He is known for "faith in search of understanding", for his argument that God is that than which nothing greater can be conceived, and for Cur Deus Homo, his account of why God became man.',
    keyTeachings: [
      'Faith comes first, and then seeks to understand what it believes',
      'God is that than which nothing greater can be conceived',
      "Sin is a debt to God's honor that no mere human being can repay",
      'Only one who is both God and man could make satisfaction for sin',
      'Justice and mercy meet in the death of Christ',
    ],
    keyConcepts: [
      {
        name: 'Faith Seeking Understanding',
        explanation:
          'Belief is the starting point, not the end of thought. The believer reasons because he loves what he already trusts.',
        relatedTerms: ['reason', 'theology', 'prayer'],
      },
      {
        name: 'The Ontological Argument',
        explanation:
          'If God is the greatest being that can be conceived, he cannot exist only in the mind, because to exist in reality is greater.',
        relatedTerms: ['existence of God', 'Proslogion', 'Gaunilo'],
      },
      {
        name: 'Satisfaction',
        explanation:
          'Sin takes from God the honor owed to him. Humanity owes the debt but cannot pay it; God can pay but does not owe it. So the God-man pays it freely.',
        relatedTerms: ['atonement', 'Cur Deus Homo', 'honor'],
      },
    ],
    notableWorks: [
      'Proslogion',
      'Monologion',
      'Cur Deus Homo (Why God Became Man)',
      'Meditations and Prayers',
      'Letters',
    ],
    textSources: [
      {
        id: 'anselm-devotions',
        title: 'Proslogion, Meditations, Prayers and Letters',
        url: 'https://www.ccel.org/ccel/a/anselm/devotions/cache/devotions.txt',
        format: 'txt',
        description:
          "His address to God on God's existence, with meditations, prayers and letters of counsel (tr. Clement C. J. Webb)",
        parts: [
          {
            from: 'I FORMERLY published, at the instance',
            to: 'Note on the Argument of the Proslogion',
          },
          {
            from: 'PREFACE TO THE MEDITATIONS AND PRAYERS THE',
            to: 'INTRODUCTORY NOTE THOUGH',
          },
          {
            from: 'BROTHER Anselm to his dear brother Ralph',
            to: 'PRINTED BY TURNBULL',
          },
        ],
      },
      {
        id: 'anselm-monologion',
        title: 'Monologion, with the Reply to Gaunilo',
        url:
          'https://www.ccel.org/ccel/a/anselm/basic_works/cache/basic_works.txt',
        format: 'txt',
        description:
          "What reason can say about God, then Gaunilo's objection to the Proslogion and Anselm's answer (tr. S. N. Deane)",
        parts: [
          {
            from: 'CERTAIN brethren have often and earnestly entreated me',
            to: "ANSELM'S CUR DEUS HOMO.",
          },
        ],
      },
      {
        id: 'anselm-cur-deus-homo',
        title: 'Cur Deus Homo (Why God Became Man)',
        url:
          'https://www.ccel.org/ccel/a/anselm/basic_works/cache/basic_works.txt',
        format: 'txt',
        description:
          'A dialogue with his pupil Boso on why the Son of God had to become man and die (tr. J. G. Vose)',
        parts: [
          {
            from: 'THE first part of this book was copied without my knowledge',
          },
        ],
      },
    ],
    keyExcerpts: [
      {
        work: 'Proslogion',
        passage:
          'Come now, thou poor child of man, turn awhile from thy business, hide thyself for a little time from restless thoughts, cast away thy troublesome cares, put aside thy wearisome distractions. Give thyself a little leisure to converse with God, and take thy rest awhile in Him.',
        context: 'Chapter 1, the call to prayer that opens the argument',
      },
      {
        work: 'Cur Deus Homo',
        passage:
          'For what compassion can excel these words of the Father, addressed to the sinner doomed to eternal torments and having no way of escape: "Take my only begotten Son and make him an offering for yourself;" or these words of the Son: "Take me, and ransom your souls."',
        context: 'Book II, chapter 20, on how justice and mercy agree',
      },
    ],
    famousQuotes: [
      // Proslogion, ch. 1
      'Nor do I seek to understand that I may believe, but I believe that I may understand.',
      // Proslogion, ch. 1
      'I will seek Thee, with longing after Thee. I will long after Thee in seeking Thee, I will find Thee by loving Thee, I will love Thee in finding Thee.',
      // Cur Deus Homo, Book I, ch. 21
      'You have not as yet estimated the great burden of sin.',
    ],
    areasOfExpertise: [
      'existence of God',
      'atonement',
      'faith and reason',
      'prayer',
      'Incarnation',
    ],
  },

  bernardOfClairvaux: {
    id: 'bernardOfClairvaux',
    name: 'Bernard of Clairvaux (Saint Bernard)',
    era: '1090–1153',
    tradition: 'Christian Mysticism / Cistercian Spirituality',
    description:
      "Cistercian abbot, preacher and adviser to popes, whose sermons on the Song of Songs describe the soul's love for Christ as that of a bride. Luther and Calvin both quoted him with respect for his stress on grace.",
    keyTeachings: [
      'God himself is the reason for loving God, and the measure is to love without measure',
      'God loved us first, so our love is always an answer',
      "Love grows by degrees, from love of self to love of self for God's sake",
      'The name of Jesus is light, food and medicine',
      'Without humility, knowledge only puffs up',
    ],
    keyConcepts: [
      {
        name: 'Four Degrees of Love',
        explanation:
          'We begin by loving ourselves for our own sake, then love God for what he gives, then love God for himself, and at last love even ourselves only for God.',
        relatedTerms: ['charity', 'self-love', 'union with God'],
      },
      {
        name: 'Bridal Mysticism',
        explanation:
          'The bridegroom of the Song of Songs is Christ and the bride is the Church or the single soul. Love is the one movement of the soul in which it can answer God in kind.',
        relatedTerms: ['Song of Songs', 'contemplation', 'soul'],
      },
      {
        name: 'Devotion to the Humanity of Christ',
        explanation:
          'He kept the birth, wounds and name of Jesus before his hearers, and so shaped the warm, personal piety of the later Middle Ages.',
        relatedTerms: ['Nativity', 'Passion', 'name of Jesus'],
      },
    ],
    notableWorks: [
      'On the Love of God',
      'Sermons on the Song of Songs',
      'Sermons on Advent and Christmas',
      'On Consideration',
      'Letters',
    ],
    textSources: [
      {
        id: 'bernard-love-of-god',
        title: 'On the Love of God',
        url:
          'https://archive.org/download/saintbernardlove00bernuoft/saintbernardlove00bernuoft_djvu.txt',
        format: 'txt',
        description:
          'Why and how God is to be loved, and the four degrees of love (tr. Marianne and Coventry Patmore)',
        parts: [
          {
            from: 'You wish me to explain for what reason',
            to: 'FRAGMENTS FROM A FRAGMENT BY ST. BERNARD',
          },
        ],
      },
      {
        id: 'bernard-song-of-songs',
        title: 'Sermons on the Song of Songs',
        url:
          'https://archive.org/download/LifeAndWorksOfSaintBernardV4/LifeAndWorksOfSaintBernardV4_djvu.txt',
        format: 'txt',
        description:
          'All eighty-six sermons, his greatest work (tr. Samuel J. Eales)',
        parts: [
          {
            from: 'you, brethren, it is needful to speak of other truths',
            to: 'Thus far had the holy Bernard written',
          },
        ],
      },
      {
        id: 'bernard-advent-christmas',
        title: 'Sermons on Advent and Christmas',
        url:
          'https://archive.org/download/sermonsofstberna00bernuoft/sermonsofstberna00bernuoft_djvu.txt',
        format: 'txt',
        description:
          "Sermons for Advent, Christmas Eve, Christmas Day, the Circumcision and Epiphany (tr. St. Mary's Convent, York)",
        parts: [
          {
            from: 'TO-DAY we celebrate the beginning of Advent',
            to: 'THE END ft. &>',
          },
        ],
      },
      {
        id: 'bernard-letters',
        title: 'Some Letters of Saint Bernard',
        url: 'https://www.ccel.org/ccel/b/bernard/letters/cache/letters.txt',
        format: 'txt',
        description:
          'Letters of counsel, comfort and rebuke (tr. Samuel J. Eales, sel. Francis Aidan Gasquet)',
        parts: [
          {
            from: 'LETTER I (circa 1120)',
            to: 'THE END Printed by',
          },
        ],
      },
    ],
    keyExcerpts: [
      {
        work: 'Sermons on the Song of Songs',
        passage:
          'As honey to the mouth, as melody in the ear, as a song of gladness to the heart, is the Name of Jesus. But it is also a medicine. Is any of you sad? Let Jesus come into your heart; let His Name leap thence to your lips, and behold, when that blessed Name arises [as a sun], its light disperses the clouds of sadness, and brings back serenity and peace.',
        context: 'Sermon 15, on the name of Jesus',
      },
      {
        work: 'On the Love of God',
        passage:
          'By creating, He gave me to myself; but He restored me to myself when He gave Himself to me: first given and then restored, I doubly owe myself to Him.',
        context: 'Chapter 5, on what we owe to God',
      },
    ],
    famousQuotes: [
      // On the Love of God, ch. 1
      'I should say that God Himself is the motive of our love to Him, and that the measure of due love is to be without measure.',
      // Sermons on the Song of Songs, Sermon 83
      'I love, because I love; I love, that I may love.',
      // Sermons on the Song of Songs, Sermon 83
      'For when God loves us, He desires nothing else than to be loved, because He loves us that He may be loved by us.',
      // On the Love of God, ch. 7
      'True love seeks no reward, but it merits one.',
    ],
    areasOfExpertise: [
      'love of God',
      'contemplation',
      'Song of Songs',
      'Advent and Christmas',
      'grace',
    ],
  },

  thomasAquinas: {
    id: 'thomasAquinas',
    name: 'Thomas Aquinas',
    era: '1225–1274',
    tradition: 'Catholic Scholasticism',
    description:
      'Italian Dominican friar and theologian who synthesized Aristotelian philosophy with Christian doctrine. His Summa Theologica remains foundational in Catholic theology and natural law theory.',
    keyTeachings: [
      'Five Ways: Five proofs for the existence of God',
      'Natural Law: Moral principles discoverable through reason',
      'Faith and Reason: Both are paths to truth; reason supports faith',
      'Grace does not destroy nature, but perfects it',
      'Just War theory: Conditions under which war may be morally permissible',
    ],
    keyConcepts: [
      {
        name: 'The Five Ways (Quinque Viae)',
        explanation:
          "Five arguments for God's existence: (1) Unmoved Mover; (2) First Cause; (3) Necessary Being; (4) Gradation of perfection; (5) Intelligent Design.",
        relatedTerms: [
          'cosmological argument',
          'teleological argument',
          'natural theology',
        ],
      },
      {
        name: 'Natural Law',
        explanation:
          "Moral law is knowable through human reason as participation in God's eternal law. 'Good is to be done and pursued, and evil is to be avoided' is the first precept.",
        relatedTerms: [
          'eternal law',
          'human law',
          'divine law',
          'practical reason',
        ],
      },
      {
        name: 'Grace Perfects Nature',
        explanation:
          'Grace does not destroy or replace nature but elevates and perfects it. Reason is not opposed to faith but leads toward it.',
        relatedTerms: ['nature and grace', 'faith and reason', 'elevation'],
      },
      {
        name: 'Principle of Double Effect',
        explanation:
          'An action with both good and bad effects may be permissible if: (1) the action itself is not evil; (2) the good effect is intended; (3) the bad effect is not the means to the good; (4) there is proportionate reason.',
        relatedTerms: ['intention', 'proportionality', 'moral analysis'],
      },
    ],
    notableWorks: [
      'Summa Theologica',
      'Summa Contra Gentiles',
      'Commentaries on Aristotle',
      'De Ente et Essentia',
    ],
    textSources: [
      {
        id: 'aquinas-summa-part1',
        title: 'Summa Theologica - Part I (Prima Pars)',
        url: 'https://www.gutenberg.org/cache/epub/17611/pg17611.txt',
        format: 'txt',
        description: 'On God and creation',
      },
      {
        id: 'aquinas-summa-part1-2',
        title: 'Summa Theologica - Part I-II (Prima Secundae)',
        url: 'https://www.gutenberg.org/cache/epub/17897/pg17897.txt',
        format: 'txt',
        description: 'On human acts and virtues',
      },
      {
        id: 'aquinas-summa-part2-2',
        title: 'Summa Theologica - Part II-II (Secunda Secundae)',
        url: 'https://www.gutenberg.org/ebooks/18755.txt.utf-8',
        format: 'txt',
        description: 'On specific virtues and vices',
      },
      {
        id: 'aquinas-summa-part3',
        title: 'Summa Theologica - Part III (Tertia Pars)',
        url: 'https://www.gutenberg.org/cache/epub/19950/pg19950.txt',
        format: 'txt',
        description: 'On Christ and the sacraments',
      },
      {
        id: 'aquinas-summa-contra-gentiles',
        title: 'Summa Contra Gentiles',
        url: 'https://ccel.org/ccel/a/aquinas/gentiles/cache/gentiles.txt',
        format: 'txt',
        description: 'Apologetic work defending Christianity through reason',
      },
    ],
    keyExcerpts: [
      {
        work: 'Summa Theologica I, Q.2, A.3',
        passage:
          'It is certain, and evident to our senses, that in the world some things are in motion... Therefore it is necessary to arrive at a first mover, put in motion by no other; and this everyone understands to be God.',
        context: 'The argument from motion (First Way)',
      },
      {
        work: 'Summa Theologica I-II, Q.94, A.2',
        passage:
          'This is the first precept of law, that "good is to be done and pursued, and evil is to be avoided." All other precepts of the natural law are based upon this.',
        context: 'The foundational principle of natural law',
      },
    ],
    famousQuotes: [
      // Summa Theologica II-II, Q. 1, Art. 4, ad 3
      'The light of faith makes us see what we believe.',
      // Summa Theologica I-II, Q. 73, Art. 1, ad 3
      "The love of God is unitive, in as much as it draws man's affections from the many to the one.",
      // Summa Theologica I, Q. 1, Art. 8, ad 2
      'Grace does not destroy nature, but perfects it.',
      // Summa Theologica I, Q. 1, Art. 8, ad 2
      'Although the argument from authority based on human reason is the weakest, yet the argument from authority based on divine revelation is the strongest.',
      // Summa Theologica I-II, Q. 26, Art. 4 (quoting Aristotle)
      'To love is to wish good to someone.',
    ],
    areasOfExpertise: [
      'natural law',
      'proofs of God',
      'faith and reason',
      'ethics',
      'metaphysics',
      'just war theory',
    ],
  },

  martinLuther: {
    id: 'martinLuther',
    name: 'Martin Luther',
    era: '1483–1546',
    tradition: 'Protestant Reformation',
    description:
      'German theologian and Protestant reformer whose Ninety-Five Theses sparked the Protestant Reformation. Emphasized Scripture alone, faith alone, and grace alone as foundations of Christianity.',
    keyTeachings: [
      'Sola Scriptura: Scripture alone is the ultimate authority',
      'Sola Fide: Justification by faith alone, not works',
      'Sola Gratia: Salvation by grace alone',
      'Priesthood of all believers: Every Christian has direct access to God',
      'Two Kingdoms: Distinction between spiritual and temporal authority',
    ],
    keyConcepts: [
      {
        name: 'Sola Scriptura (Scripture Alone)',
        explanation:
          'The Bible is the sole infallible source of authority for Christian faith and practice. Church tradition and papal decrees are subordinate to Scripture.',
        relatedTerms: [
          'biblical authority',
          'Word of God',
          'Reformation principles',
        ],
      },
      {
        name: 'Sola Fide (Faith Alone)',
        explanation:
          "Justification—being declared righteous before God—is received through faith alone, not through works, sacraments, or human merit. This was Luther's 'tower experience' discovery.",
        relatedTerms: ['justification', 'imputed righteousness', 'trust'],
      },
      {
        name: 'Theology of the Cross',
        explanation:
          'God reveals himself not through power and glory (theology of glory) but through suffering, weakness, and the cross. True theology is found in embracing the scandal of the cross.',
        relatedTerms: ['hidden God', 'suffering', 'humility', 'paradox'],
      },
      {
        name: 'Priesthood of All Believers',
        explanation:
          'Every baptized Christian is a priest with direct access to God through Christ. There is no special priestly class mediating between God and believers.',
        relatedTerms: ['universal priesthood', 'vocation', 'lay ministry'],
      },
    ],
    notableWorks: [
      'Ninety-Five Theses',
      'The Bondage of the Will',
      'On the Freedom of a Christian',
      "Luther's Small Catechism",
      'Commentary on Galatians',
    ],
    textSources: [
      {
        id: 'luther-95-theses',
        title: 'Ninety-Five Theses',
        url: 'https://www.gutenberg.org/cache/epub/274/pg274.txt',
        format: 'txt',
        description: 'The document that sparked the Reformation',
      },
      {
        id: 'luther-works-vol1',
        title: 'Works of Martin Luther, Volume I',
        url: 'https://www.gutenberg.org/cache/epub/31604/pg31604.txt',
        format: 'txt',
        description: 'Collection including major treatises',
      },
      {
        id: 'luther-works-vol2',
        title: 'Works of Martin Luther, Volume II',
        url: 'https://www.gutenberg.org/cache/epub/34904/pg34904.txt',
        format: 'txt',
        description: 'Additional treatises and writings',
      },
      {
        id: 'luther-translating',
        title: 'An Open Letter on Translating',
        url: 'https://www.gutenberg.org/cache/epub/272/pg272.txt',
        format: 'txt',
        description: 'On translating the Bible into the vernacular',
      },
      {
        id: 'luther-smalcald',
        title: 'The Smalcald Articles',
        url: 'https://www.gutenberg.org/cache/epub/273/pg273.txt',
        format: 'txt',
        description: 'Declaration of Lutheran beliefs',
      },
      {
        id: 'luther-table-talk',
        title: 'Table Talk',
        url: 'https://ccel.org/ccel/l/luther/tabletalk/cache/tabletalk.txt',
        format: 'txt',
        description: "Luther's informal conversations on theology and life",
      },
      {
        id: 'luther-bondage-will',
        title: 'The Bondage of the Will',
        url: 'https://ccel.org/ccel/l/luther/bondage/cache/bondage.txt',
        format: 'txt',
        description:
          "Luther's response to Erasmus on free will and predestination",
      },
      {
        id: 'luther-small-catechism',
        title: 'The Small Catechism',
        url: 'https://www.gutenberg.org/cache/epub/1670/pg1670.txt',
        format: 'txt',
        description:
          "Luther's concise catechism for teaching Christian doctrine to children",
      },
      {
        id: 'luther-large-catechism',
        title: 'The Large Catechism',
        url: 'https://www.gutenberg.org/cache/epub/1722/pg1722.txt',
        format: 'txt',
        description:
          "Luther's comprehensive catechism for teaching Christian doctrine",
      },
      {
        id: 'luther-galatians',
        title: 'Commentary on Galatians',
        url: 'https://www.gutenberg.org/cache/epub/1549/pg1549.txt',
        format: 'txt',
        description:
          "Luther's lectures on justification by faith, shortened by Theodore Graebner",
        parts: [{ from: 'In my heart reigns this one article, faith' }],
      },
    ],
    keyExcerpts: [
      {
        work: 'Ninety-Five Theses (Thesis 1)',
        passage:
          'When our Lord and Master Jesus Christ said, "Repent" (Mt 4:17), he willed the entire life of believers to be one of repentance.',
        context: 'The opening thesis redefining repentance',
      },
      {
        work: 'On the Freedom of a Christian',
        passage:
          'A Christian is a perfectly free lord of all, subject to none. A Christian is a perfectly dutiful servant of all, subject to all.',
        context: "Luther's paradox of Christian freedom and service",
      },
    ],
    famousQuotes: [
      // Speech at the Diet of Worms, 18 April 1521, Luther's Works 32:112-113
      'My conscience is captive to the Word of God. I cannot and I will not retract anything, since it is neither safe nor right to go against conscience. ... May God help me. Amen.',
      // Preface to Romans, Luther's Works 35:370
      "Faith is a living, daring confidence in God's grace.",
      // The Freedom of a Christian, trans. W. A. Lambert
      'A Christian man lives not in himself, but in Christ and in his neighbor.',
      // Large Catechism, First Commandment, trans. F. Bente and W. H. T. Dau
      'That now, I say, upon which you set your heart and put your trust is properly your god.',
      // Ein feste Burg ist unser Gott, trans. Frederic Henry Hedge
      'A mighty fortress is our God, a bulwark never failing.',
    ],
    areasOfExpertise: [
      'reformation theology',
      'biblical interpretation',
      'faith and works',
      'church authority',
      'grace',
      'Christian freedom',
    ],
  },

  johnCalvin: {
    id: 'johnCalvin',
    name: 'John Calvin',
    era: '1509–1564',
    tradition: 'Protestant Reformation / Reformed Theology',
    description:
      "French theologian and pastor who was a principal figure in the development of Reformed Christianity. His Institutes of the Christian Religion is one of the most influential works of Protestant theology, emphasizing God's sovereignty and predestination.",
    keyTeachings: [
      "God's Absolute Sovereignty: God is in complete control of all things",
      'Predestination: God has eternally chosen some for salvation (election)',
      'Total Depravity: Humans are completely corrupted by sin and cannot save themselves',
      'Irresistible Grace: Those whom God has chosen cannot ultimately resist His call',
      'Perseverance of the Saints: True believers will persevere to the end',
    ],
    keyConcepts: [
      {
        name: 'TULIP (Five Points of Calvinism)',
        explanation:
          'Total Depravity, Unconditional Election, Limited Atonement, Irresistible Grace, Perseverance of the Saints. These doctrines summarize Reformed soteriology.',
        relatedTerms: ['Reformed theology', 'doctrines of grace', 'Dort'],
      },
      {
        name: 'Double Predestination',
        explanation:
          "God has not only chosen some for salvation (election) but has also passed over others (reprobation). This is not arbitrary but according to God's just and mysterious will.",
        relatedTerms: ['election', 'reprobation', 'divine decree'],
      },
      {
        name: 'Covenant Theology',
        explanation:
          'God relates to humanity through covenants. The Covenant of Works with Adam and the Covenant of Grace through Christ structure redemptive history.',
        relatedTerms: [
          'covenant of works',
          'covenant of grace',
          'federal theology',
        ],
      },
      {
        name: 'The Third Use of the Law',
        explanation:
          'Beyond revealing sin and restraining evil, the law serves as a guide for Christian living. Believers, freed from condemnation, follow the law out of gratitude.',
        relatedTerms: ['moral law', 'sanctification', 'obedience'],
      },
    ],
    notableWorks: [
      'Institutes of the Christian Religion',
      'Commentaries on the Bible',
      'Commentary on Romans',
      'Treatise on Relics',
      'The Necessity of Reforming the Church',
    ],
    textSources: [
      {
        id: 'calvin-institutes-vol1',
        title: 'Institutes of the Christian Religion, Vol. 1',
        url: 'https://www.gutenberg.org/ebooks/45001.txt.utf-8',
        format: 'txt',
        description:
          'Foundational systematic theology of Reformed Christianity',
      },
      {
        id: 'calvin-institutes-vol2',
        title: 'Institutes of the Christian Religion, Vol. 2',
        url: 'https://www.gutenberg.org/ebooks/64392.txt.utf-8',
        format: 'txt',
        description:
          'Continuation of the Institutes covering church and sacraments',
      },
    ],
    keyExcerpts: [
      {
        work: 'Institutes of the Christian Religion, I.1.1',
        passage:
          'Nearly all the wisdom we possess, that is to say, true and sound wisdom, consists of two parts: the knowledge of God and of ourselves.',
        context: 'The famous opening of the Institutes',
      },
      {
        work: 'Institutes, III.21.5',
        passage:
          'By predestination we mean the eternal decree of God, by which he determined with himself whatever he wished to happen with regard to every man.',
        context: 'Definition of predestination',
      },
    ],
    famousQuotes: [
      // Sermon 10 on 1 Corinthians, quoted in William Bouwsma, John Calvin (1988)
      'There is not one little blade of grass, there is no color in this world that is not intended to make men rejoice.',
      // Institutes III.19.9, trans. John Allen
      'Nor are we any where prohibited to laugh, or to be satiated with food, or to annex new possessions to those already enjoyed by ourselves or by our ancestors, or to be delighted with musical harmony, or to drink wine.',
      // Institutes I.11.8, trans. John Allen
      'The mind of man is, if I may be allowed the expression, a perpetual manufactory of idols.',
      // Commentary on Ephesians 3:20, trans. William Pringle
      'Whatever expectations we form of Divine blessings, the infinite goodness of God will exceed all our wishes and all our thoughts.',
      // Institutes I.1.2, trans. John Allen
      'It is plain that no man can arrive at the true knowledge of himself, without having first contemplated the divine character.',
    ],
    areasOfExpertise: [
      'Reformed theology',
      'predestination',
      'sovereignty of God',
      'church governance',
      'biblical interpretation',
      'systematic theology',
    ],
  },

  huldrychZwingli: {
    id: 'huldrychZwingli',
    name: 'Huldrych Zwingli',
    era: '1484–1531',
    tradition: 'Protestant Reformation / Swiss Reformed',
    description:
      "Swiss reformer and leader of the Reformation in Zurich. He emphasized the authority of Scripture and rejected Catholic practices not explicitly found in the Bible. His views on the Eucharist differed from Luther's, leading to significant theological debate.",
    keyTeachings: [
      'Sola Scriptura: Only what is found in Scripture should be practiced in the church',
      "The Lord's Supper is a memorial, not a physical presence of Christ",
      'Images and icons should be removed from churches',
      'Infant baptism is valid as a sign of the covenant',
      'Church and state should work together for godly society',
    ],
    keyConcepts: [
      {
        name: 'Memorial View of the Eucharist',
        explanation:
          'The Lord\'s Supper is a remembrance of Christ\'s sacrifice, not a physical or spiritual eating of Christ\'s body. "This is my body" means "This signifies my body."',
        relatedTerms: ['symbolic view', 'memorialism', 'sacrament'],
      },
      {
        name: 'Regulative Principle',
        explanation:
          'Only what Scripture explicitly commands or implies for worship is permitted. This led to the removal of organs, images, and elaborate ceremonies from Reformed worship.',
        relatedTerms: ['worship', 'simplicity', 'biblical authority'],
      },
      {
        name: 'Covenant Continuity',
        explanation:
          "The Old and New Testaments are unified by God's one covenant of grace. Infant baptism corresponds to circumcision as the sign of the covenant.",
        relatedTerms: ['paedobaptism', 'covenant sign', 'continuity'],
      },
    ],
    notableWorks: [
      'Commentary on True and False Religion',
      'Sixty-Seven Articles',
      'A Short Christian Instruction',
    ],
    textSources: [
      {
        id: 'zwingli-selected-works',
        title: 'Selected Works of Huldreich Zwingli',
        url: 'https://archive.org/download/selectedworksofh00zwin/selectedworksofh00zwin_djvu.txt',
        format: 'txt',
        description: "Collection of Zwingli's theological writings",
      },
    ],
    keyExcerpts: [
      {
        work: 'Sixty-Seven Articles, Article 1',
        passage:
          'All who say that the Gospel is invalid without the confirmation of the Church err and slander God.',
        context: 'Asserting the authority of Scripture over Church tradition',
      },
    ],
    famousQuotes: [
      // First Zurich Disputation (1523), Selected Works, ed. S. M. Jackson (1901)
      'God will not demand of us what pope, bishop and council establish and command, nor how long this or that has been in praiseworthy and ancient usage, but He will find out how His divine will, word and commandments have been kept.',
      // Of Baptism (1525), trans. G. W. Bromiley
      'In this matter of baptism—if I may be pardoned for saying it—I can only conclude that all the doctors have been in error from the time of the apostles.',
      // First Zurich Disputation (1523), Selected Works, ed. S. M. Jackson (1901)
      'We desire to speak of the truth, whether a man is bound by divine ordinance to keep that which on account of long usage has been set up as law by men. For we of course think ... that custom should yield to truth.',
    ],
    areasOfExpertise: [
      'Reformed theology',
      'sacramental theology',
      'church reform',
      'biblical authority',
      'iconoclasm',
    ],
  },

  johnKnox: {
    id: 'johnKnox',
    name: 'John Knox',
    era: '1514–1572',
    tradition: 'Protestant Reformation / Scottish Presbyterianism',
    description:
      'Scottish minister and theologian who led the Protestant Reformation in Scotland. His fiery preaching and writing established the Presbyterian Church of Scotland and influenced Reformed Christianity worldwide.',
    keyTeachings: [
      'The Bible is the sole authority for faith and practice',
      'Worship must be purified of Catholic innovations',
      'The church should be governed by elders (presbyters), not bishops',
      "Christians may resist tyrannical rulers who oppose God's law",
      'Education is essential for a godly society',
    ],
    keyConcepts: [
      {
        name: 'Presbyterian Polity',
        explanation:
          'Church governance by elected elders (presbyters) in graded courts: session, presbytery, synod, and general assembly. No single person holds supreme authority.',
        relatedTerms: ['elders', 'church courts', 'representative government'],
      },
      {
        name: 'Right of Resistance',
        explanation:
          'When rulers command what God forbids or forbid what God commands, lesser magistrates and even the people may resist. Knox argued this especially against Catholic monarchs.',
        relatedTerms: ['tyrannicide', 'political theology', 'covenant'],
      },
      {
        name: 'Book of Common Order',
        explanation:
          "Knox's liturgy for the Scottish church, emphasizing simplicity, biblical preaching, and congregational participation over elaborate ceremony.",
        relatedTerms: ['liturgy', 'worship', 'Scottish Reformation'],
      },
    ],
    notableWorks: [
      'The History of the Reformation of Religion in Scotland',
      'The First Blast of the Trumpet Against the Monstrous Regiment of Women',
      'Book of Common Order',
    ],
    textSources: [
      {
        id: 'knox-reformation-scotland',
        title: 'The History of the Reformation of Religion in Scotland',
        url: 'https://www.gutenberg.org/cache/epub/48250/pg48250.txt',
        format: 'txt',
        description: "Knox's firsthand account of the Scottish Reformation",
      },
    ],
    keyExcerpts: [
      {
        work: 'History of the Reformation',
        passage:
          "O joyful and comfortable are those troubles and adversities which man sustaineth for accomplishment of God's will, revealed by His Word!",
        context:
          'Knox writes from Dieppe to encourage the nobles who had asked him home',
      },
    ],
    famousQuotes: [
      // History of the Reformation of Religion in Scotland, ed. C. J. Guthrie (to Queen Mary, 1561)
      'I pray God, Madam, that ye may be as blessed within the commonwealth of Scotland, if it be the pleasure of God, as ever Deborah was in the commonwealth of Israel.',
      // History of the Reformation of Religion in Scotland, ed. C. J. Guthrie (after an audience with Queen Mary)
      'Why should the pleasing face of a gentlewoman affright me? I have looked in the faces of many angry men, and yet have not been afraid, above measure.',
    ],
    areasOfExpertise: [
      'Scottish Reformation',
      'Presbyterianism',
      'political theology',
      'church governance',
      'resistance theory',
    ],
  },

  philipMelanchthon: {
    id: 'philipMelanchthon',
    name: 'Philip Melanchthon',
    era: '1497–1560',
    tradition: 'Protestant Reformation / Lutheran Theology',
    description:
      'German reformer, theologian, and educator who was Martin Luther\'s closest collaborator. Known as "Praeceptor Germaniae" (Teacher of Germany), he systematized Lutheran theology and authored the Augsburg Confession.',
    keyTeachings: [
      'Justification by faith alone as the central article of faith',
      'The distinction between Law and Gospel in Scripture',
      'Human reason has a proper but limited role in theology',
      'Classical education serves the church and society',
      'Ecumenical dialogue is valuable for Christian unity',
    ],
    keyConcepts: [
      {
        name: 'Loci Communes (Common Places)',
        explanation:
          'The first systematic presentation of Lutheran theology (1521). Organized around key topics (loci) such as sin, law, grace, and justification.',
        relatedTerms: [
          'systematic theology',
          'doctrinal summary',
          'Reformation',
        ],
      },
      {
        name: 'Law and Gospel',
        explanation:
          'Scripture contains two kinds of words: Law (what God demands) and Gospel (what God gives in Christ). Proper distinction between them is key to sound theology.',
        relatedTerms: ['distinction', 'preaching', 'hermeneutics'],
      },
      {
        name: 'Adiaphora',
        explanation:
          'Matters neither commanded nor forbidden by Scripture (ceremonies, vestments) are "things indifferent." Churches have freedom in these areas.',
        relatedTerms: ['indifferent things', 'church practices', 'freedom'],
      },
    ],
    notableWorks: [
      'Loci Communes',
      'Augsburg Confession',
      'Apology of the Augsburg Confession',
      'Commentary on Romans',
    ],
    textSources: [
      {
        id: 'melanchthon-augsburg-confession',
        title: 'The Augsburg Confession',
        url: 'https://www.gutenberg.org/cache/epub/275/pg275.txt',
        format: 'txt',
        description: 'The Lutheran confession of 1530, drafted by Melanchthon',
      },
      {
        id: 'melanchthon-apology',
        title: 'The Apology of the Augsburg Confession',
        url: 'https://www.gutenberg.org/cache/epub/6744/pg6744.txt',
        format: 'txt',
        description: "Melanchthon's defense of justification by faith",
      },
    ],
    keyExcerpts: [
      {
        work: 'Loci Communes',
        passage:
          'To know Christ means to know his benefits, and not as they teach, to reflect upon his natures and the modes of his incarnation.',
        context: "Emphasis on Christ's saving work over abstract speculation",
      },
    ],
    famousQuotes: [
      // Loci Communes (1521), trans. Christian Preus
      'To know Christ is to know his benefits.',
      // The Augsburg Confession, Article VII
      'To the true unity of the Church it is enough to agree concerning the doctrine of the Gospel and the administration of the Sacraments.',
      // The Augsburg Confession, Article VI
      "This faith is bound to bring forth good fruits, and ... it is necessary to do good works commanded by God, because of God's will, but ... we should not rely on those works to merit justification before God.",
    ],
    areasOfExpertise: [
      'Lutheran theology',
      'systematic theology',
      'education',
      'ecumenism',
      'biblical interpretation',
    ],
  },

  johannArndt: {
    id: 'johannArndt',
    name: 'Johann Arndt',
    era: '1555–1621',
    tradition: 'Lutheran Theology / Devotional Piety',
    description:
      'Lutheran pastor whose True Christianity became one of the most widely read devotional books among Protestants. He wrote it for people who could defend right doctrine but did not live by it, and Philipp Jakob Spener and the Pietists built on his work.',
    keyTeachings: [
      'True Christianity is a living faith that shows itself in a changed life',
      'Repentance comes from the inmost heart, not from words',
      'Adam must die and Christ must live in us',
      'To know Christ is to follow him',
      'All creatures are messengers that lead us to God',
    ],
    keyConcepts: [
      {
        name: 'New Birth',
        explanation:
          'Faith joins the believer to Christ, who renews the image of God lost in Adam. Good works are the fruit of this new life and never its cause.',
        relatedTerms: ['regeneration', 'image of God', 'faith'],
      },
      {
        name: 'Living Faith',
        explanation:
          'Doctrine that is only known and argued about is dead. Theology is practiced in love, patience, humility and prayer.',
        relatedTerms: ['piety', 'practice', 'repentance'],
      },
      {
        name: 'Book of Nature',
        explanation:
          "Book IV reads the six days of creation as a book in which light, earth, water and human life all speak of God's love.",
        relatedTerms: ['creation', 'natural world', 'praise'],
      },
    ],
    notableWorks: ['True Christianity', 'The Garden of Paradise'],
    textSources: [
      {
        id: 'arndt-true-christianity',
        title: 'True Christianity',
        url: 'https://www.gutenberg.org/cache/epub/34736/pg34736.txt',
        format: 'txt',
        description:
          'All four books, on repentance, new life in Christ, the kingdom of God within, and creation (tr. A. W. Boehm, rev. Charles F. Schaeffer)',
        parts: [
          {
            from: 'BOOK I. Wherein True Christianity, Sincere Sorrow',
            to: 'INDEX. The Roman Numerals indicate',
          },
        ],
      },
    ],
    keyExcerpts: [
      {
        work: 'True Christianity',
        passage:
          'There are many who suppose that Theology is merely a science, or an art of words, whereas it is a living experience and practical exercise.',
        context: 'The preface to Book I',
      },
      {
        work: 'True Christianity',
        passage:
          'For true Christianity consists, not in words, nor in any external show, but in a living faith, from which proceed fruits meet for repentance, and all manner of Christian virtues, as from Christ himself.',
        context: 'The preface to Book I',
      },
    ],
    famousQuotes: [
      // True Christianity, preface to Book I
      'In a word, Adam must die, and Christ must live, in us.',
      // True Christianity, preface to Book I
      'Every one is very willing to be a servant of Christ; but no one will consent to be His follower.',
      // True Christianity, Book I, ch. 5
      'For true and saving faith renews the whole man, purifies the heart, sanctifies the soul, and delivers from the love of the world.',
    ],
    areasOfExpertise: [
      'Lutheran piety',
      'repentance',
      'new birth',
      'union with Christ',
      'devotion',
    ],
  },

  johannGerhard: {
    id: 'johannGerhard',
    name: 'Johann Gerhard',
    era: '1582–1637',
    tradition: 'Lutheran Theology / Lutheran Orthodoxy',
    description:
      'Professor at Jena and the leading Lutheran theologian of the generation after the Formula of Concord. Arndt was his pastor and mentor in his youth. Best known among scholars for his vast Loci Theologici, he wrote the short Sacred Meditations in his early twenties.',
    keyTeachings: [
      "Our comfort rests on Christ's wounds and not on our own worth",
      'Christ became poor in the manger to make us rich',
      'Faith is a light that joins the soul to Christ',
      'Theology should end in prayer and a holy life',
      'Daily remembrance of death teaches us how to live',
    ],
    keyConcepts: [
      {
        name: 'Meditation',
        explanation:
          'Short, prayerful reflections move from Scripture to self-examination to trust in Christ. Gerhard gathered images from the Bible, Augustine, Bernard and Anselm.',
        relatedTerms: ['prayer', 'Scripture', 'devotion'],
      },
      {
        name: 'The Joyful Exchange',
        explanation:
          'Christ takes our sin, poverty and death, and gives us his righteousness, riches and life.',
        relatedTerms: ['justification', 'righteousness', 'grace'],
      },
      {
        name: 'Lutheran Orthodoxy',
        explanation:
          'Careful, ordered teaching of Lutheran doctrine from Scripture. In Gerhard it was joined to warm personal piety.',
        relatedTerms: ['Loci Theologici', 'doctrine', 'Jena'],
      },
    ],
    notableWorks: [
      'Sacred Meditations',
      'Loci Theologici',
      'The School of Piety',
    ],
    textSources: [
      {
        id: 'gerhard-sacred-meditations',
        title: 'Sacred Meditations',
        url:
          'https://www.monergism.com/thethreshold/sdg/gerhard/Sacred%20Meditation%20-%20Johann%20Gerhard.pdf',
        format: 'pdf',
        description:
          'Fifty-one short meditations on sin, Christ, the sacraments, prayer and the last things (tr. C. W. Heisler)',
        parts: [{ from: 'MEDITATION I.' }],
      },
    ],
    keyExcerpts: [
      {
        work: 'Sacred Meditations',
        passage:
          'He is born poor and needy (2 Cor. viii. 9), that He might prepare the riches of heaven for us. He is born in a mean stable, that He might lead us back to the royal palace of His Father in heaven.',
        context: 'Meditation 14, on the birth of Christ',
      },
      {
        work: 'Sacred Meditations',
        passage:
          'Thy sins must be punished, but God has already punished them in the person of His own Son.',
        context: 'Meditation 7, comfort for the penitent',
      },
    ],
    famousQuotes: [
      // Sacred Meditations 14
      'Good tidings of great joy are announced, because the author and giver of all joy was born into the world.',
      // Sacred Meditations 7
      'Great are the wounds of thy sins, but precious is the balm of Christ’s blood.',
      // Sacred Meditations 6
      'All the glory of the godly is in the shame of our Lord’s passion.',
    ],
    areasOfExpertise: [
      'Lutheran theology',
      'meditation',
      'Passion of Christ',
      'justification',
      'preparing for death',
    ],
  },

  johnWesley: {
    id: 'johnWesley',
    name: 'John Wesley',
    era: '1703–1791',
    tradition: 'Methodism / Evangelical Christianity',
    description:
      'English cleric and theologian who founded the Methodist movement. His emphasis on personal holiness, evangelism, and social reform transformed English Christianity and spread worldwide.',
    keyTeachings: [
      "Prevenient Grace: God's grace works in all people before conversion",
      'Justification by Faith: Salvation through trusting in Christ alone',
      'The New Birth: A real transformation of the heart by the Holy Spirit',
      'Sanctification: Growing in holiness throughout the Christian life',
      'Entire Sanctification (Christian Perfection): The possibility of perfect love for God and neighbor in this life',
    ],
    keyConcepts: [
      {
        name: 'The Wesleyan Quadrilateral',
        explanation:
          'Four sources of theological reflection: Scripture (primary), Tradition, Reason, and Experience. These guide faithful interpretation and living.',
        relatedTerms: ['theological method', 'authority', 'interpretation'],
      },
      {
        name: 'Prevenient Grace',
        explanation:
          'God\'s grace that "goes before" conversion, enabling fallen humans to respond to the gospel. Without it, no one could seek God.',
        relatedTerms: ['preventing grace', 'enabling grace', 'free will'],
      },
      {
        name: 'Entire Sanctification',
        explanation:
          'The Methodist distinctive that believers can be made perfect in love in this life—not sinless perfection but a heart wholly devoted to God.',
        relatedTerms: ['Christian perfection', 'holiness', 'perfect love'],
      },
      {
        name: 'Class Meetings',
        explanation:
          'Small groups meeting weekly for accountability, confession, and mutual support in the Christian life. Central to Methodist spiritual formation.',
        relatedTerms: ['small groups', 'accountability', 'discipleship'],
      },
    ],
    notableWorks: [
      'Sermons on Several Occasions',
      'A Plain Account of Christian Perfection',
      'The Journal of John Wesley',
      'Explanatory Notes on the New Testament',
    ],
    textSources: [
      {
        id: 'wesley-sermons-vol1',
        title: 'Sermons on Several Occasions',
        url: 'https://ccel.org/ccel/w/wesley/sermons/cache/sermons.txt',
        format: 'txt',
        description: "Wesley's 141 sermons on Methodist doctrine",
      },
      {
        id: 'wesley-journal',
        title: 'The Journal of John Wesley',
        url: 'https://ccel.org/ccel/w/wesley/journal/cache/journal.txt',
        format: 'txt',
        description: "Wesley's famous diary of his ministry and spiritual life",
      },
      {
        id: 'wesley-christian-perfection',
        title: 'A Plain Account of Christian Perfection',
        url: 'https://ccel.org/ccel/w/wesley/perfection/cache/perfection.txt',
        format: 'txt',
        description: "Wesley's mature statement on holiness and sanctification",
      },
    ],
    keyExcerpts: [
      {
        work: 'Journal, May 24, 1738',
        passage:
          'I felt my heart strangely warmed. I felt I did trust in Christ, Christ alone, for salvation; and an assurance was given me that He had taken away my sins.',
        context: "Wesley's famous Aldersgate experience of conversion",
      },
      {
        work: 'Sermon 43: The Scripture Way of Salvation',
        passage:
          'Faith is the condition, and the only condition, of justification. It is the condition: none is justified but he that believes: without faith no man is justified. ... It remains, that faith is the only condition, which is immediately and proximately necessary to justification.',
        context: "Wesley's affirmation of sola fide",
      },
    ],
    famousQuotes: [
      // Sermon 50, The Use of Money
      'Employ whatever God has entrusted you with, in doing good, all possible good, in every possible kind and degree.',
      // Journal, 24 May 1738
      'I felt my heart strangely warmed.',
      // Journal, 1739
      'I look upon all the world as my parish.',
      // Letter to Alexander Mather, 6 August 1777
      'Give me one hundred preachers who fear nothing but sin and desire nothing but God, and I care not a straw whether they be clergymen or laymen, such alone will shake the gates of hell and set up the kingdom of heaven upon earth.',
      // Sermon 39, Catholic Spirit
      'Though we cannot think alike, may we not love alike? May we not be of one heart, though we are not of one opinion?',
    ],
    areasOfExpertise: [
      'holiness',
      'sanctification',
      'evangelism',
      'revival',
      'social reform',
      'practical theology',
    ],
  },

  johnBunyan: {
    id: 'johnBunyan',
    name: 'John Bunyan',
    era: '1628–1688',
    tradition: 'Puritan / Baptist Christianity',
    description:
      "English Puritan preacher and author whose allegorical novel The Pilgrim's Progress became one of the most widely read books in the English language. Imprisoned for preaching without a license, he wrote his masterpiece in jail.",
    keyTeachings: [
      'The Christian life is a pilgrimage through spiritual dangers',
      'Salvation is by grace alone through faith in Christ',
      'Spiritual warfare is real and constant',
      'Perseverance through trials is essential',
      'Scripture is the guide for the Christian journey',
    ],
    keyConcepts: [
      {
        name: 'Pilgrim Allegory',
        explanation:
          'The Christian life as a journey from the City of Destruction to the Celestial City. Obstacles like the Slough of Despond, Vanity Fair, and Doubting Castle represent spiritual struggles.',
        relatedTerms: ['journey', 'allegory', 'spiritual warfare'],
      },
      {
        name: 'Burden of Sin',
        explanation:
          'Christian carries a heavy burden on his back (representing sin and guilt) until he reaches the Cross, where it falls off and rolls into the empty tomb.',
        relatedTerms: ['conviction', 'guilt', 'forgiveness'],
      },
      {
        name: 'Vanity Fair',
        explanation:
          'A town that represents worldly temptations and persecutions. Christians must pass through but not conform to its values.',
        relatedTerms: ['worldliness', 'persecution', 'faithfulness'],
      },
    ],
    notableWorks: [
      "The Pilgrim's Progress",
      'Grace Abounding to the Chief of Sinners',
      'The Holy War',
      'The Life and Death of Mr. Badman',
    ],
    textSources: [
      {
        id: 'bunyan-pilgrims-progress',
        title: "The Pilgrim's Progress",
        url: 'https://www.gutenberg.org/cache/epub/131/pg131.txt',
        format: 'txt',
        description: 'Classic allegory of the Christian life',
      },
      {
        id: 'bunyan-grace-abounding',
        title: 'Grace Abounding to the Chief of Sinners',
        url: 'https://www.gutenberg.org/cache/epub/654/pg654.txt',
        format: 'txt',
        description: "Bunyan's spiritual autobiography",
      },
      {
        id: 'bunyan-holy-war',
        title: 'The Holy War',
        url: 'https://www.gutenberg.org/cache/epub/395/pg395.txt',
        format: 'txt',
        description: 'Allegory of spiritual warfare for the soul',
      },
      {
        id: 'bunyan-mr-badman',
        title: 'The Life and Death of Mr. Badman',
        url: 'https://www.gutenberg.org/cache/epub/1986/pg1986.txt',
        format: 'txt',
        description: 'Moral tale contrasting the wicked life with the godly',
      },
    ],
    keyExcerpts: [
      {
        work: "The Pilgrim's Progress",
        passage:
          'As I walked through the wilderness of this world, I lighted on a certain place where was a Den, and I laid me down in that place to sleep: and, as I slept, I dreamed a dream.',
        context: 'The famous opening of the allegory',
      },
      {
        work: 'Grace Abounding',
        passage:
          "But one day, as I was passing in the field, and that too with some dashes on my conscience, fearing lest yet all was not right, suddenly this sentence fell upon my soul, Thy righteousness is in heaven; and methought withal, I saw with the eyes of my soul, Jesus Christ at God's right hand.",
        context: "Bunyan's moment of spiritual breakthrough",
      },
    ],
    famousQuotes: [
      // The Pilgrim's Progress, Part I (Christian to Faithful)
      'The soul of religion is the practical part.',
      // Mr. John Bunyan's Dying Sayings, Of Prayer
      'When thou prayest, rather let thy heart be without words than thy words without heart.',
      // The Pilgrim's Progress, Part II, the shepherd boy's song
      'He that is down needs fear no fall; he that is low no pride.',
      // The Pilgrim's Progress, Part II (Mr. Feeble-mind)
      'This I have resolved on, to wit, to run when I can, to go when I cannot run, and to creep when I cannot go.',
    ],
    areasOfExpertise: [
      'allegory',
      'Puritan spirituality',
      'spiritual warfare',
      'perseverance',
      'conversion',
    ],
  },

  jonathanEdwards: {
    id: 'jonathanEdwards',
    name: 'Jonathan Edwards',
    era: '1703–1758',
    tradition: 'Reformed / Great Awakening',
    description:
      "American Congregationalist preacher, philosopher, and theologian who played a critical role in the First Great Awakening. Widely regarded as America's greatest theologian, he combined rigorous Calvinist theology with deep spiritual passion.",
    keyTeachings: [
      "God's sovereignty in salvation is absolute",
      'True religion consists in holy affections',
      'The beauty of God is the foundation of all true virtue',
      "Revival is a sovereign work of God's Spirit",
      'Hell is a real and eternal punishment for sin',
    ],
    keyConcepts: [
      {
        name: 'Religious Affections',
        explanation:
          'True religion is not merely intellectual assent but involves the whole person, especially the affections (emotions/will). Holy affections include love for God, hatred of sin, and longing for Christ.',
        relatedTerms: ['affections', 'heart religion', 'true conversion'],
      },
      {
        name: 'Divine Beauty',
        explanation:
          'God is infinitely beautiful in His holiness. Perceiving this beauty is the essence of conversion and the foundation of true virtue.',
        relatedTerms: ['beauty', 'holiness', 'aesthetics', 'virtue'],
      },
      {
        name: 'Freedom of the Will',
        explanation:
          "The will is always determined by the strongest motive. True freedom is not freedom from causes but freedom to act according to one's desires—which in sinners are always toward evil apart from grace.",
        relatedTerms: ['compatibilism', 'determinism', 'moral inability'],
      },
    ],
    notableWorks: [
      'A Treatise Concerning Religious Affections',
      'Freedom of the Will',
      'Sinners in the Hands of an Angry God',
      'The Nature of True Virtue',
      'A History of the Work of Redemption',
    ],
    textSources: [
      {
        id: 'edwards-religious-affections',
        title: 'A Treatise Concerning Religious Affections',
        url: 'https://ccel.org/ccel/e/edwards/affections/cache/affections.txt',
        format: 'txt',
        description: "Edwards' analysis of true vs. false religious experience",
      },
      {
        id: 'edwards-freedom-will',
        title: 'Freedom of the Will',
        url: 'https://ccel.org/ccel/e/edwards/will/cache/will.txt',
        format: 'txt',
        description:
          'Philosophical defense of divine sovereignty and human responsibility',
      },
      {
        id: 'edwards-works-vol1',
        title: 'The Works of Jonathan Edwards, Vol. 1',
        url: 'https://ccel.org/ccel/e/edwards/works1/cache/works1.txt',
        format: 'txt',
        description: 'Collection including sermons and treatises',
      },
      {
        id: 'edwards-works-vol2',
        title: 'The Works of Jonathan Edwards, Vol. 2',
        url: 'https://ccel.org/ccel/e/edwards/works2/cache/works2.txt',
        format: 'txt',
        description: 'Additional sermons and theological writings',
      },
    ],
    keyExcerpts: [
      {
        work: 'Sinners in the Hands of an Angry God',
        passage:
          'There is nothing that keeps wicked men at any one moment out of hell, but the mere pleasure of God... The God that holds you over the pit of hell, much as one holds a spider, or some loathsome insect over the fire, abhors you.',
        context: 'The famous revival sermon on divine judgment',
      },
      {
        work: 'Religious Affections',
        passage:
          "True religion, in great part, consists in holy affections. ... The Author of the human nature has not only given affections to men, but has made them very much the spring of men's actions.",
        context: "Edwards' thesis on the centrality of affections",
      },
    ],
    famousQuotes: [
      // Dissertation on the End for Which God Created the World
      'The happiness of the creature consists in rejoicing in God, by which also God is magnified and exalted.',
      // Resolutions, 1
      'Resolved, That I will do whatsoever I think to be most to the glory of God, and my own good, profit, and pleasure, in the whole of my duration.',
      // A Treatise Concerning Religious Affections
      'It is grace that is the seed of glory and dawning of glory in the heart, and therefore it is grace that is the earnest of the future inheritance.',
      // Hypocrites Deficient in the Duty of Prayer
      'Prayer is as natural an expression of faith as breathing is of life.',
    ],
    areasOfExpertise: [
      'Reformed theology',
      'revival',
      'religious experience',
      'philosophy',
      'divine sovereignty',
      'affections',
    ],
  },

  charlesSpurgeon: {
    id: 'charlesSpurgeon',
    name: 'Charles Haddon Spurgeon',
    era: '1834–1892',
    tradition: 'Baptist / Reformed Christianity',
    description:
      'English Baptist preacher known as the "Prince of Preachers." His sermons and writings reached millions, and he remains one of the most widely read Christian authors. He combined Reformed theology with evangelistic fervor.',
    keyTeachings: [
      'The centrality of Christ and the cross in all preaching',
      'Salvation by grace alone through faith alone',
      'The importance of prayer in the Christian life',
      'The Bible as the inspired and inerrant Word of God',
      'The necessity of personal conversion',
    ],
    keyConcepts: [
      {
        name: 'Christ-Centered Preaching',
        explanation:
          'Every sermon should lead to Christ. "I take my text and make a beeline for the cross." All Scripture points to Jesus.',
        relatedTerms: ['expository preaching', 'gospel', 'cross'],
      },
      {
        name: 'Calvinistic Evangelism',
        explanation:
          "Spurgeon held both to God's sovereignty in election and the genuine offer of the gospel to all. Divine sovereignty motivates, not hinders, evangelism.",
        relatedTerms: ['election', 'free offer', 'evangelism'],
      },
      {
        name: 'Downgrade Controversy',
        explanation:
          "Spurgeon's warning against theological liberalism creeping into Baptist churches. He ultimately left the Baptist Union over doctrinal compromise.",
        relatedTerms: ['liberalism', 'orthodoxy', 'separation'],
      },
    ],
    notableWorks: [
      'Lectures to My Students',
      'The Treasury of David',
      'Morning and Evening',
      'All of Grace',
      'Metropolitan Tabernacle Pulpit',
    ],
    textSources: [
      {
        id: 'spurgeon-lectures-students',
        title: 'Lectures to My Students',
        url: 'https://archive.org/download/lecturestomystu00spuruoft/lecturestomystu00spuruoft_djvu.txt',
        format: 'txt',
        description: 'Practical wisdom for preachers and pastors',
      },
      {
        id: 'spurgeon-all-of-grace',
        title: 'All of Grace',
        url: 'https://ccel.org/ccel/s/spurgeon/grace/cache/grace.txt',
        format: 'txt',
        description: 'Evangelistic explanation of salvation by grace',
      },
      {
        id: 'spurgeon-john-ploughman',
        title: "John Ploughman's Talk",
        url: 'https://archive.org/download/johnploughmanst00spurgoog/johnploughmanst00spurgoog_djvu.txt',
        format: 'txt',
        description: 'Practical Christian wisdom in plain language',
      },
      {
        id: 'spurgeon-treasury-david-vol1',
        title: 'The Treasury of David, Vol. 1',
        url: 'https://archive.org/download/thetreasuryofdav01spuruoft/thetreasuryofdav01spuruoft_djvu.txt',
        format: 'txt',
        description: 'Comprehensive commentary on the Psalms',
      },
      {
        id: 'spurgeon-morning-evening',
        title: 'Morning and Evening: Daily Readings',
        url: 'https://ccel.org/ccel/s/spurgeon/morneve/cache/morneve.txt',
        format: 'txt',
        description: 'Daily devotional readings for morning and evening',
      },
    ],
    keyExcerpts: [
      {
        work: 'All of Grace',
        passage:
          'Because God is gracious, therefore sinful men are forgiven, converted, purified, and saved. It is not because of anything in them, or that ever can be in them, that they are saved; but because of the boundless love, goodness, pity, compassion, mercy, and grace of God.',
        context: 'Why grace, and not anything in us, saves',
      },
      {
        work: 'Morning and Evening, March 30 (Evening)',
        passage:
          'Go at once to the cross. There, and there only, can you get your spirit quickened.',
        context: 'Counsel to a cold and flagging heart',
      },
    ],
    famousQuotes: [
      // Sermon "Sin and Grace", Metropolitan Tabernacle Pulpit 54
      'The wave of temptation may even wash you higher up upon the Rock of ages.',
      // Morning and Evening
      'Whatever your especial need may be, you may readily find some promise in the Bible suited to it.',
      // Morning and Evening
      'O for grace to study the Bible with Jesus as both our teacher and our lesson!',
      // Sermon 17, Joseph Attacked by the Archers (1855)
      'If you want truth to go round the world you must hire an express train to pull it; but if you want a lie to go round the world, it will fly.',
      // The Salt-Cellars, vol. 1 (a proverb he collected)
      'By perseverance the snail reached the ark.',
    ],
    areasOfExpertise: [
      'preaching',
      'Reformed theology',
      'evangelism',
      'pastoral ministry',
      'prayer',
      'Psalms',
    ],
  },

  blaisePascal: {
    id: 'blaisePascal',
    name: 'Blaise Pascal',
    era: '1623–1662',
    tradition: 'Christian Apologetics',
    description:
      'French mathematician and scientist who turned his last years to a defense of the Christian faith. He died with it unfinished, and the notes were published as the Pensées. His Provincial Letters mocked the lax moral reasoning of some Jesuits of his day.',
    keyTeachings: [
      'Human beings are both great and wretched, and only the Christian faith explains why',
      'The heart knows God in a way reason alone cannot',
      'Distraction keeps us from facing our condition',
      'Everyone must stake their life on whether God exists',
      'We know God and our own misery truly only through Jesus Christ',
    ],
    keyConcepts: [
      {
        name: 'The Wager',
        explanation:
          'Reason cannot settle whether God exists, yet we cannot avoid living one way or the other. If God is, everything is gained by believing; if not, nothing is lost.',
        relatedTerms: ['belief', 'decision', 'probability'],
      },
      {
        name: 'Reasons of the Heart',
        explanation:
          'The heart grasps first principles, and God, directly. Faith is God felt by the heart, not concluded by argument.',
        relatedTerms: ['faith', 'reason', 'intuition'],
      },
      {
        name: 'Diversion',
        explanation:
          'We fill our lives with noise, work and play because we cannot bear to sit alone with our own mortality.',
        relatedTerms: ['boredom', 'restlessness', 'death'],
      },
    ],
    notableWorks: ['Pensées', 'The Provincial Letters'],
    textSources: [
      {
        id: 'pascal-pensees',
        title: 'Pensées',
        url: 'https://www.gutenberg.org/cache/epub/18269/pg18269.txt',
        format: 'txt',
        description:
          'His unfinished defense of the Christian faith (tr. W. F. Trotter)',
        parts: [
          {
            from: 'SECTION I THOUGHTS ON MIND AND ON STYLE',
            to: 'NOTES The following brief notes are mainly based',
          },
        ],
      },
      {
        id: 'pascal-provincial-letters',
        title: 'The Provincial Letters',
        url: 'https://www.gutenberg.org/cache/epub/73959/pg73959.txt',
        format: 'txt',
        description:
          "Satirical letters on grace and moral theology (tr. Thomas M'Crie)",
        parts: [
          {
            from:
              'DISPUTES IN THE SORBONNE, AND THE INVENTION OF PROXIMATE POWER',
            to: 'CARTERS’ CATALOGUE',
          },
        ],
      },
    ],
    keyExcerpts: [
      {
        work: 'Pensées',
        passage:
          'Man is but a reed, the most feeble thing in nature; but he is a thinking reed.',
        context: 'On the greatness and weakness of human beings',
      },
      {
        work: 'Pensées',
        passage:
          'The infinite abyss can only be filled by an infinite and immutable object, that is to say, only by God Himself.',
        context: 'On the search for happiness',
      },
    ],
    famousQuotes: [
      // Pensées 277
      'The heart has its reasons, which reason does not know.',
      // Pensées 139
      'I have discovered that all the unhappiness of men arises from one single fact, that they cannot stay quietly in their own chamber.',
      // Pensées 206
      'The eternal silence of these infinite spaces frightens me.',
      // Pensées 526
      "The knowledge of God without that of man's misery causes pride. The knowledge of man's misery without that of God causes despair.",
      // The Provincial Letters, Letter XVI
      'The present letter is a very long one, simply because I had no leisure to make it shorter.',
    ],
    areasOfExpertise: [
      'apologetics',
      'faith and reason',
      'the human condition',
      'the wager',
      'moral theology',
    ],
  },

  csLewis: {
    id: 'csLewis',
    name: 'C.S. Lewis',
    era: '1898–1963',
    tradition: 'Christian Apologetics',
    description:
      'British writer, theologian, and literary scholar who became one of the most influential Christian apologists of the 20th century. Known for accessible defenses of faith and imaginative fiction.',
    keyTeachings: [
      'Mere Christianity: Core Christian beliefs shared across denominations',
      'The Moral Argument: Universal moral law points to a Moral Lawgiver',
      'Trilemma: Jesus was either Lord, Liar, or Lunatic—not merely a good teacher',
      'The Problem of Pain: Suffering can be compatible with a loving God',
      'The Four Loves: Affection, Friendship, Eros, and Charity (agape)',
    ],
    keyConcepts: [
      {
        name: 'The Moral Argument',
        explanation:
          'All humans have a sense of right and wrong—a "Law of Nature." This law cannot be explained by biology or society alone; it points to a moral Lawgiver.',
        relatedTerms: ['natural law', 'conscience', 'moral lawgiver'],
      },
      {
        name: 'The Trilemma (Lord, Liar, or Lunatic)',
        explanation:
          "Jesus claimed to be God. If false and he knew it, he was a liar. If false and he didn't know it, he was a lunatic. If true, he is Lord.",
        relatedTerms: ['Christology', 'divinity of Christ', 'apologetics'],
      },
      {
        name: 'The Four Loves',
        explanation:
          "Lewis distinguishes four types of love: (1) Storge—affection; (2) Philia—friendship; (3) Eros—romantic love; (4) Agape—charity, God's unconditional love.",
        relatedTerms: ['affection', 'friendship', 'romance', 'charity'],
      },
      {
        name: 'Sehnsucht (Longing)',
        explanation:
          'An inconsolable longing for "something more." Lewis saw this as evidence that we were made for another world.',
        relatedTerms: ['joy', 'desire', 'heaven', 'the numinous'],
      },
    ],
    notableWorks: [
      'Mere Christianity',
      'The Screwtape Letters',
      'The Problem of Pain',
      'The Abolition of Man',
      'The Four Loves',
      'The Chronicles of Narnia',
    ],
    textSources: [
      // C.S. Lewis works are still under copyright and not available on Gutenberg
      // Include Internet Archive links where available
    ],
    keyExcerpts: [
      {
        work: 'Mere Christianity, Book I',
        passage:
          'These, then, are the two points I wanted to make. First, that human beings, all over the earth, have this curious idea that they ought to behave in a certain way... Secondly, that they do not in fact behave in that way.',
        context: "The moral argument for God's existence",
      },
      {
        work: 'Mere Christianity, Book III, Chapter 10',
        passage:
          'If I find in myself a desire which no experience in this world can satisfy, the most probable explanation is that I was made for another world.',
        context: 'The argument from desire (Sehnsucht)',
      },
    ],
    famousQuotes: [
      // Is Theology Poetry?
      'I believe in Christianity as I believe that the Sun has risen, not only because I see it but because by it I see everything else.',
      // Mere Christianity, Book III, Chapter 8 (on "a really humble man")
      'He will not be thinking about humility: he will not be thinking about himself at all.',
      // Letter to Mary Willis Shelburne, 17 June 1963
      'There are better things ahead than any we leave behind.',
    ],
    areasOfExpertise: [
      'Christian apologetics',
      'moral philosophy',
      'problem of pain',
      'faith and reason',
      'love',
      'imagination',
    ],
  },

  // ==========================================================================
  // CHRISTIAN MYSTICISM
  // ==========================================================================
  meisterEckhart: {
    id: 'meisterEckhart',
    name: 'Meister Eckhart',
    era: '1260–1328',
    tradition: 'Christian Mysticism / Rhineland Mysticism',
    description:
      "German Dominican theologian, philosopher, and mystic. His profound sermons and treatises on the soul's union with God influenced both Christian mysticism and later German philosophy. Some of his propositions were condemned by the Pope, but his spiritual depth has been increasingly appreciated.",
    keyTeachings: [
      'Gelassenheit (Releasement): Letting go of self-will and attachment',
      'The birth of the Word in the soul: Christ is born in the detached soul',
      'The divine spark (Seelenfünklein) exists in every soul',
      'God and the Godhead: Distinction between God as Trinity and the unknowable Ground',
      'True poverty is wanting nothing, knowing nothing, having nothing',
      'The eye with which I see God is the same eye with which God sees me',
    ],
    keyConcepts: [
      {
        name: 'Gelassenheit (Releasement/Detachment)',
        explanation:
          'The letting go of self-will, desire, and attachment to creatures. Only in complete detachment can the soul become a vessel for divine birth. This is not passive but actively releasing all that is not God.',
        relatedTerms: [
          'detachment',
          'letting go',
          'resignation',
          'Abgeschiedenheit',
        ],
      },
      {
        name: 'The Birth of the Word in the Soul',
        explanation:
          'Just as the Father eternally gives birth to the Son, so God gives birth to the Word in the detached soul. This mystical birth happens in the "now" of eternity for those who are prepared.',
        relatedTerms: ['divine birth', 'incarnation', 'eternal now'],
      },
      {
        name: 'The Ground of the Soul (Seelengrund)',
        explanation:
          'The deepest part of the soul where God dwells. Also called the "spark" or "castle" of the soul. Here, the soul and God are one. This ground is beyond all faculties and images.',
        relatedTerms: ['divine spark', 'Seelenfünklein', 'inner castle'],
      },
      {
        name: 'God and Godhead',
        explanation:
          'Eckhart distinguishes between "God" (the Trinity acting in creation) and the "Godhead" (Gottheit)—the unknowable, undifferentiated Ground beyond all names and attributes.',
        relatedTerms: ['Gottheit', 'divine ground', 'apophatic theology'],
      },
      {
        name: 'Living Without Why',
        explanation:
          '"The rose is without why; it blooms because it blooms." True spiritual life is without ulterior motive—not seeking reward, even from God, but loving God for God alone.',
        relatedTerms: ['pure love', 'disinterested love', 'sunder warumbe'],
      },
    ],
    notableWorks: [
      'German Sermons',
      'Treatises',
      'The Book of Divine Consolation',
      'The Talks of Instruction',
      'Commentary on John',
    ],
    textSources: [
      {
        id: 'eckhart-sermons',
        title: "Meister Eckhart's Sermons",
        url: 'https://www.ccel.org/ccel/e/eckhart/sermons/cache/sermons.txt',
        format: 'txt',
        description: "Collection of Eckhart's mystical sermons",
      },
    ],
    keyExcerpts: [
      {
        work: 'Sermon 52, "Blessed Are the Poor"',
        passage:
          'A man should be so poor that he is not and has not a place for God to act in. To reserve a place would be to maintain distinctions.',
        context: "Eckhart's radical teaching on spiritual poverty",
      },
      {
        work: 'Sermon',
        passage:
          "The eye with which I see God is the same with which God sees me. My eye and God's eye is one eye, and one sight, and one knowledge, and one love.",
        context: 'The union of the soul with God',
      },
      {
        work: 'Talks of Instruction',
        passage:
          'People should not worry so much about what they do but rather about what they are.',
        context: 'Being over doing',
      },
    ],
    famousQuotes: [
      // Sermons, trans. Claud Field
      'The eye with which I see God is the same with which God sees me.',
      // German Sermon 27, trans. Maurice O'C. Walshe
      'If a man had no more to do with God than to be thankful, that would suffice.',
      // Sermons, trans. Claud Field
      'God is nearer to me than I am to myself; my existence depends on the nearness and presence of God.',
      // Sermon on Romans 8:18
      'God is not found in the soul by adding anything, but by a process of subtraction.',
      // Sermon on "The kingdom of God is at hand", trans. Raymond B. Blakney
      'God is within; we are without. God is at home; we are abroad.',
      // Sermon on Luke 2:49, trans. Raymond B. Blakney
      'What we plant in the soil of contemplation, we shall reap in the harvest of action.',
    ],
    areasOfExpertise: [
      'mystical theology',
      'detachment',
      'union with God',
      'apophatic theology',
      'spiritual poverty',
      'contemplation',
    ],
  },

  julianOfNorwich: {
    id: 'julianOfNorwich',
    name: 'Julian of Norwich',
    era: 'c. 1343–after 1416',
    tradition: 'Christian Mysticism / English Mysticism',
    description:
      'English anchoress whose Revelations of Divine Love is the earliest surviving book in English known to be written by a woman. It records sixteen visions of the crucified Christ, received during a grave illness in May 1373, and twenty years of thinking about what they meant.',
    keyTeachings: [
      "All shall be well, because God's love is stronger than sin",
      'God made, loves and keeps everything that exists, however small',
      'There is no wrath in God; the wrath is in us',
      'God is as truly our Mother as our Father',
      'Love was the meaning of everything she was shown',
    ],
    keyConcepts: [
      {
        name: 'All Shall Be Well',
        explanation:
          'Sin has a needful part and causes all our pain, yet God promises a deed, hidden from us now, by which he will make all things well.',
        relatedTerms: ['hope', 'providence', 'problem of evil'],
      },
      {
        name: 'The Hazelnut',
        explanation:
          'She saw all that is made as something the size of a hazelnut in her palm. It lasts only because God loves it.',
        relatedTerms: ['creation', 'love of God', 'smallness'],
      },
      {
        name: 'Christ our Mother',
        explanation:
          'Christ bears us, feeds us with himself and raises us with patience, as a mother does her child.',
        relatedTerms: ['motherhood of God', 'mercy', 'Trinity'],
      },
    ],
    notableWorks: ['Revelations of Divine Love'],
    textSources: [
      {
        id: 'julian-revelations',
        title: 'Revelations of Divine Love',
        url: 'https://www.gutenberg.org/cache/epub/52958/pg52958.txt',
        format: 'txt',
        description:
          'The long text, all eighty-six chapters (ed. Grace Warrack)',
        parts: [
          {
            from:
              'This is a Revelation of Love that Jesus Christ, our endless bliss',
            to: 'POSTSCRIPT BY A SCRIBE',
          },
        ],
      },
    ],
    keyExcerpts: [
      {
        work: 'Revelations of Divine Love',
        passage:
          'Also in this He shewed me a little thing, the quantity of an hazel-nut, in the palm of my hand; and it was as round as a ball. I looked thereupon with eye of my understanding, and thought: What may this be? And it was answered generally thus: it is all that is made.',
        context: 'Chapter 5, the vision of the hazelnut',
      },
      {
        work: 'Revelations of Divine Love',
        passage:
          "Wouldst thou learn thy Lord's meaning in this thing? Learn it well: Love was His meaning. Who shewed it thee? Love. What shewed He thee? Love. Wherefore shewed it He? For Love.",
        context:
          'Chapter 86, the answer she received after more than fifteen years',
      },
    ],
    famousQuotes: [
      // Revelations of Divine Love, ch. 27
      'All shall be well, and all shall be well, and all manner of thing shall be well.',
      // Revelations of Divine Love, ch. 59
      'As verily as God is our Father, so verily God is our Mother.',
      // Revelations of Divine Love, ch. 5
      'God, of Thy Goodness, give me Thyself: for Thou art enough to me.',
    ],
    areasOfExpertise: [
      'mysticism',
      'hope',
      'love of God',
      'suffering',
      'prayer',
    ],
  },

  jakobBoehme: {
    id: 'jakobBoehme',
    name: 'Jakob Böhme',
    era: '1575–1624',
    tradition: 'Christian Theosophy / Protestant Mysticism',
    description:
      'German Christian mystic and theologian whose visionary writings combined Lutheran piety with cosmic speculation. A shoemaker by trade, he experienced mystical illuminations that led him to write about the nature of God, creation, evil, and redemption. Influenced later figures from William Law to Hegel.',
    keyTeachings: [
      'God contains both light and dark, love and wrath—the Ungrund (groundless ground)',
      'Creation emerges through divine self-manifestation and opposition',
      "Evil arises from the necessary dark fire in God's nature",
      'Regeneration: The soul must be reborn through Christ',
      'Signature of all things: Nature reveals divine truth symbolically',
      'The seven source-spirits (Quellgeister) of divine life',
    ],
    keyConcepts: [
      {
        name: 'Ungrund (The Groundless Ground)',
        explanation:
          'The primordial divine abyss before all determination—neither light nor darkness, good nor evil. From this unfathomable depth, God eternally generates Himself and the cosmos.',
        relatedTerms: ['abyss', 'divine ground', 'nothing', 'eternal will'],
      },
      {
        name: 'The Two Principles (Light and Dark Fire)',
        explanation:
          'God contains two eternal principles: the dark fire of wrath/desire and the light fire of love. Both are necessary—the dark provides the ground and intensity that makes love possible.',
        relatedTerms: ['wrath', 'love', 'divine nature', 'opposition'],
      },
      {
        name: 'Signatura Rerum (Signature of All Things)',
        explanation:
          'Everything in nature bears an outward signature revealing its inner spiritual essence. By reading these signatures, one can discern hidden divine truths.',
        relatedTerms: ['correspondence', 'nature mysticism', 'symbolism'],
      },
      {
        name: 'The New Birth (Regeneration)',
        explanation:
          'Through Christ, the corrupted soul can be reborn. The old Adam must die so the new spiritual man can arise. This is an inner, mystical process of transformation.',
        relatedTerms: ['rebirth', 'redemption', 'inner Christ'],
      },
      {
        name: 'Sophia (Divine Wisdom)',
        explanation:
          "The feminine aspect of the divine—God's mirror and virgin companion. Sophia participates in creation and redemption, and the soul must be reunited with her.",
        relatedTerms: ['wisdom', 'feminine divine', 'virgin Sophia'],
      },
    ],
    notableWorks: [
      'Aurora (The Morning Redness)',
      'The Signature of All Things',
      'The Way to Christ',
      'Mysterium Magnum',
      'The Threefold Life of Man',
    ],
    textSources: [
      {
        id: 'boehme-signature',
        title: 'The Signature of All Things',
        url: 'https://archive.org/download/signaturarerumor00bhme/signaturarerumor00bhme_djvu.txt',
        format: 'txt',
        description: 'On the inner essence of things revealed in nature',
      },
      {
        id: 'boehme-way-to-christ',
        title: 'The Way to Christ',
        url: 'https://www.ccel.org/ccel/b/boehme/waytochrist/cache/waytochrist.txt',
        format: 'txt',
        description: 'Practical devotional writings on regeneration',
      },
      {
        id: 'boehme-confessions',
        title: 'The Confessions of Jacob Boehme',
        url: 'https://archive.org/download/confessionsofjac00bohmiala/confessionsofjac00bohmiala_djvu.txt',
        format: 'txt',
        description: 'Böhme on his own inner life, gathered from his works',
      },
    ],
    keyExcerpts: [
      {
        work: 'Aurora, Chapter 19',
        passage:
          'Suddenly my spirit did break through the gates of hell, even into the innermost moving of the Deity, and there I was embraced in love as a bridegroom embraces his dearly beloved bride.',
        context: 'Böhme describes his mystical breakthrough',
      },
      {
        work: 'The Way to Christ',
        passage:
          'When thou standest still from the thinking of self, and the willing of self; when both thy intellect and will are quiet, and passive to the impressions of the Eternal Word and Spirit ... then the eternal hearing, seeing, and speaking will be revealed in thee.',
        context: 'On inner stillness and revelation',
      },
    ],
    famousQuotes: [
      // The Way to Christ, Of the Supersensual Life
      'Blessed art thou therefore if that thou canst stand still from self-thinking and self-willing, and canst stop the wheel of thy imagination and senses.',
      // The Way to Christ, Of Heaven and Hell
      "Heaven and Hell are present everywhere, and it is but the turning of the will either into God's love or into His wrath, that introduceth into them.",
      // The Confessions of Jacob Boehme
      "The soul is in its first being a magical fire-source from God's nature. It is an intense and incessant desire after the divine Light.",
      // Theosophic Questions 3, as quoted by Hegel
      'In Yes and No all things consist.',
      // The Way to Christ, Of True Resignation
      'Of God, and in Him, are all Things, Darkness and Light, Anger and Love, Fire and Light; but He calleth Himself God, only as to the Light of His Love.',
    ],
    areasOfExpertise: [
      'Christian theosophy',
      'mystical theology',
      'nature mysticism',
      'theodicy',
      'spiritual alchemy',
      'regeneration',
    ],
  },

  teresaOfAvila: {
    id: 'teresaOfAvila',
    name: 'Teresa of Ávila (Saint Teresa)',
    era: '1515–1582',
    tradition: 'Christian Mysticism / Carmelite Spirituality',
    description:
      "Spanish Carmelite nun, mystic, reformer, and Doctor of the Church. She reformed the Carmelite order, founded numerous convents, and wrote profound works on prayer and the spiritual life. Her Interior Castle describes the soul's journey through seven mansions toward union with God.",
    keyTeachings: [
      'The Interior Castle: The soul has seven mansions leading to union with God',
      'Mental prayer is intimate conversation with God, our friend',
      'Recollection: Withdrawing the senses to focus on God within',
      "The Prayer of Quiet: God's presence brings deep peace",
      'Spiritual Marriage: The highest union with God in this life',
      'God dwells in the innermost mansion of the soul',
      'Humility and self-knowledge are essential to spiritual progress',
    ],
    keyConcepts: [
      {
        name: 'The Interior Castle',
        explanation:
          'The soul is like a castle with seven mansions. The outer mansions represent early spiritual life; the inner mansions deepen in prayer and union. The seventh mansion is spiritual marriage—full union with God while still on earth.',
        relatedTerms: [
          'seven mansions',
          'spiritual journey',
          'inner castle',
          'contemplation',
        ],
      },
      {
        name: 'Mental Prayer (Oración Mental)',
        explanation:
          'Prayer is not about saying many words but about intimate friendship with God. Mental prayer is taking time frequently to be alone with Him who we know loves us.',
        relatedTerms: [
          'contemplative prayer',
          'friendship with God',
          'intimacy',
          'conversation',
        ],
      },
      {
        name: 'Recollection (Recogimiento)',
        explanation:
          'The practice of withdrawing the senses and faculties inward to attend to God dwelling within the soul. The soul gathers its powers to be with God alone.',
        relatedTerms: ['inner focus', 'withdrawal', 'centering', 'presence'],
      },
      {
        name: 'Spiritual Marriage',
        explanation:
          'The highest union with God attainable in this life, occurring in the seventh mansion. The soul is permanently united with God, like water poured into water. Ecstasies cease; the soul enjoys constant peace and works actively in the world.',
        relatedTerms: ['mystical union', 'transforming union', 'deification'],
      },
      {
        name: 'The Prayer of Quiet',
        explanation:
          "A supernatural prayer where God infuses peace and delight into the will, though the intellect may still wander. The soul enjoys God's presence with minimal effort.",
        relatedTerms: [
          'infused contemplation',
          'passive prayer',
          'divine touch',
          'quietude',
        ],
      },
    ],
    notableWorks: [
      'The Interior Castle',
      'The Way of Perfection',
      'The Book of Her Life (Autobiography)',
      'Spiritual Testimonies',
      'Foundations',
    ],
    textSources: [
      {
        id: 'teresa-interior-castle',
        title: 'The Interior Castle',
        url: 'https://ccel.org/ccel/t/teresa/castle2/cache/castle2.txt',
        format: 'txt',
        description: 'Masterwork on the seven mansions of the soul',
      },
      {
        id: 'teresa-way-perfection',
        title: 'The Way of Perfection',
        url: 'https://dn790003.ca.archive.org/0/items/thewayofperfecti00tereuoft/thewayofperfecti00tereuoft_djvu.txt',
        format: 'txt',
        description: 'Practical guide to prayer for her nuns',
      },
      {
        id: 'teresa-life',
        title: 'The Life of St. Teresa of Jesus',
        url: 'https://www.gutenberg.org/cache/epub/8120/pg8120.txt',
        format: 'txt',
        description:
          'Spiritual autobiography describing her mystical experiences',
      },
    ],
    keyExcerpts: [
      {
        work: 'Interior Castle, First Mansions',
        passage:
          'I thought of the soul as resembling a castle, formed of a single diamond or a very transparent crystal, and containing many rooms, just as in heaven there are many mansions.',
        context: 'Opening image of the Interior Castle',
      },
      {
        work: 'Life, Chapter 8',
        passage:
          'Mental prayer is nothing else, in my opinion, but being on terms of friendship with God, frequently conversing in secret with Him Who, we know, loves us.',
        context: 'Definition of mental prayer',
      },
      {
        work: 'Interior Castle, Seventh Mansions',
        passage:
          'It is like rain falling from the heavens into a river or a spring; there is nothing but water there and it is impossible to divide or separate the water belonging to the river from that which fell from the heavens.',
        context: 'Describing spiritual marriage',
      },
    ],
    famousQuotes: [
      // Life 8, trans. David Lewis
      'Mental prayer is nothing else, in my opinion, but being on terms of friendship with God, frequently conversing in secret with Him Who, we know, loves us.',
      // Poem kept in her breviary, trans. H. W. Longfellow
      'Let nothing disturb thee, Nothing affright thee; All things are passing; God never changeth.',
      // Interior Castle, Second Mansions, trans. the Benedictines of Stanbrook
      'Remember, it is of the greatest importance—the sole aim of one beginning to practise prayer should be to endure trials, and to resolve and strive to the utmost of her power to conform her own will to the will of God.',
      // The Way of Perfection 42, trans. the Benedictines of Stanbrook
      'What does it matter if we pray for great things—we are asking it of One Who is all-powerful? It would be an insult to ask a great emperor for a farthing.',
      // Interior Castle, Seventh Mansions 4, trans. the Benedictines of Stanbrook
      'Our Lord does not care so much for the importance of our works as for the love with which they are done.',
    ],
    areasOfExpertise: [
      'mystical theology',
      'contemplative prayer',
      'spiritual direction',
      'interior life',
      'union with God',
      'discernment',
      'Carmelite spirituality',
    ],
  },

  johnOfTheCross: {
    id: 'johnOfTheCross',
    name: 'John of the Cross (San Juan de la Cruz)',
    era: '1542–1591',
    tradition: 'Christian Mysticism / Carmelite Spirituality',
    description:
      "Spanish Carmelite friar, mystic, poet, and Doctor of the Church. Collaborator with Teresa of Ávila in reforming the Carmelite order. His poetry and prose describe the soul's dark night and journey to transforming union with God through radical purification.",
    keyTeachings: [
      'The Dark Night of the Soul: Purification through spiritual desolation',
      'Nada (Nothing): Let go of all attachments to reach Todo (Everything—God)',
      'Union with God requires complete detachment from creatures',
      'The Active and Passive Nights purify sense and spirit',
      'Living Flame of Love: The Holy Spirit transforms the soul',
      'Spiritual Betrothal and Marriage: Stages of mystical union',
      'God communicates Himself most when we have nothing',
    ],
    keyConcepts: [
      {
        name: 'The Dark Night of the Soul',
        explanation:
          "The soul passes through dark nights of purification—active (our efforts) and passive (God's work). In these nights, God strips away attachments, consolations, and self-reliance to prepare the soul for union. The darkness is painful but redemptive.",
        relatedTerms: [
          'purification',
          'spiritual aridity',
          'passive night',
          'purgation',
        ],
      },
      {
        name: 'Nada and Todo (Nothing and Everything)',
        explanation:
          '"To reach satisfaction in all, desire satisfaction in nothing. To come to possess all, desire to possess nothing." Only by emptying ourselves of all created things can we be filled with God, who is Everything.',
        relatedTerms: ['detachment', 'nada', 'todo', 'emptiness', 'fullness'],
      },
      {
        name: 'The Ascent of Mount Carmel',
        explanation:
          'The spiritual journey is an ascent up Mount Carmel to union with God. The path requires active purification of the senses and spirit, guided by faith, hope, and love.',
        relatedTerms: [
          'spiritual ascent',
          'Mount Carmel',
          'active purification',
          'path',
        ],
      },
      {
        name: 'Transforming Union',
        explanation:
          'The highest stage of mystical life where the soul is so united with God that it is transformed into Him, while remaining distinct. The soul participates in the divine nature through love.',
        relatedTerms: [
          'spiritual marriage',
          'deification',
          'theosis',
          'transformation',
        ],
      },
      {
        name: 'Living Flame of Love',
        explanation:
          'The Holy Spirit, experienced as a gentle, burning flame that wounds the soul with love. In transforming union, this flame ceaselessly communicates divine life.',
        relatedTerms: ['Holy Spirit', 'divine fire', 'wound of love', 'flame'],
      },
    ],
    notableWorks: [
      'Dark Night of the Soul',
      'Ascent of Mount Carmel',
      'Spiritual Canticle',
      'Living Flame of Love',
      'Poetry (including "Dark Night" and "Spiritual Canticle")',
    ],
    textSources: [
      {
        id: 'john-cross-dark-night',
        title: 'Dark Night of the Soul',
        url: 'https://dn720303.ca.archive.org/0/items/darknightofsoul00sain/darknightofsoul00sain_djvu.txt',
        format: 'txt',
        description: 'Classic work on purification and union with God',
      },
      {
        id: 'john-cross-ascent',
        title: 'Ascent of Mount Carmel',
        url: 'https://dn790007.ca.archive.org/0/items/ascentofmountcar00johnuoft/ascentofmountcar00johnuoft_djvu.txt',
        format: 'txt',
        description: 'Guide to the active purification of the soul',
      },
      {
        id: 'john-cross-living-flame',
        title: 'Living Flame of Love',
        url: 'https://dn790001.ca.archive.org/0/items/a588512100johnuoft/a588512100johnuoft_djvu.txt',
        format: 'txt',
        description: "On the Holy Spirit's work in transforming union",
      },
    ],
    keyExcerpts: [
      {
        work: 'Ascent of Mount Carmel, Book I',
        passage:
          'To reach satisfaction in all, desire satisfaction in nothing. To come to possess all, desire the possession of nothing.',
        context: 'The paradox of nada and todo',
      },
      {
        work: 'Dark Night, Book II',
        passage:
          'The dark night is a certain inflowing of God into the soul which cleanses it of its ignorances and imperfections, habitual, natural, and spiritual.',
        context: 'The nature of the dark night',
      },
      {
        work: 'Spiritual Canticle, Stanza 1',
        passage:
          'Where have You hidden, Beloved, and left me moaning? You fled like the stag after wounding me; I went out calling You, and You were gone.',
        context: "The soul's longing for God",
      },
    ],
    famousQuotes: [
      // Sayings of Light and Love 64, as quoted in the Catechism 1022
      'At the evening of life, we shall be judged on our love.',
      // The Dark Night of the Soul, Book II
      'If he wishes to be sure of the road he travels on, he must close his eyes and walk in the dark.',
      // Ascent of Mount Carmel I.11.4, trans. E. Allison Peers
      'The soul that has attachment to anything, however much virtue it possess, will not attain to the liberty of Divine union.',
      // Letter 26, 6 July 1591, trans. Kieran Kavanaugh and Otilio Rodriguez
      'Where there is no love, put love, and you will draw out love.',
      // Ascent of Mount Carmel I.13.11, trans. Kieran Kavanaugh and Otilio Rodriguez
      'To reach satisfaction in all, desire satisfaction in nothing.',
    ],
    areasOfExpertise: [
      'mystical theology',
      'dark night',
      'purification',
      'detachment',
      'contemplation',
      'union with God',
      'Carmelite spirituality',
      'spiritual poetry',
    ],
  },
};

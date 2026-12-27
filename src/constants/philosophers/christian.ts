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

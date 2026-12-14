const rawLessons = [
  {
    id: 'brush-teeth', group: 'Sinh hoạt hàng ngày', title: 'Đánh răng',
    phrases: [
      ["Let's brush your teeth!", "/lɛts brʌʃ jɔːr tiːθ/", "Mình đánh răng nào!"],
      ["Open your mouth, sweetie.", "/ˈoʊpən jɔːr maʊθ ˈswiːti/", "Há miệng ra nào con yêu."],
      ["Brush brush brush!", "/brʌʃ brʌʃ brʌʃ/", "Đánh đánh đánh!"],
      ["Good job! So clean!", "/ɡʊd dʒɑːb soʊ kliːn/", "Giỏi lắm! Sạch rồi!"],
      ["Rinse your mouth now.", "/rɪns jɔːr maʊθ naʊ/", "Bây giờ súc miệng nào."],
      ["All done! Sparkly teeth!", "/ɔːl dʌn ˈspɑːrkli tiːθ/", "Xong rồi! Răng sáng bóng!"]
    ],
    scene: [
      ["Ba", "Come here, sweetie! It's time to brush your teeth.", "Lại đây con yêu! Đến giờ đánh răng rồi."],
      ["Bé", "No no!", "Không không!"],
      ["Ba", "Look! The toothbrush has bubbles! Open wide!", "Nhìn nè! Bàn chải có bọt kìa! Há to ra!"],
      ["Bé", "Ahhh!", "Ahhh!"],
      ["Ba", "Brush brush brush! Good girl!", "Đánh đánh đánh! Con gái giỏi lắm!"],
      ["Ba", "All done! Look in the mirror — sparkly teeth!", "Xong rồi! Soi gương đi — răng sáng bóng!"]
    ],
    chunk: "Let's brush your teeth", meaning: "Mình đánh răng nào"
  },
  {
    id: 'bath-time', group: 'Sinh hoạt hàng ngày', title: 'Tắm rửa',
    phrases: [
      ["Bath time! Let's take a bath!", "/bæθ taɪm lɛts teɪk ə bæθ/", "Giờ tắm rồi! Mình đi tắm nào!"],
      ["The water is nice and warm.", "/ðə ˈwɔːtər ɪz naɪs ænd wɔːrm/", "Nước ấm vừa lắm nè."],
      ["Wash your hands. Wash your feet.", "/wɑːʃ jɔːr hændz wɑːʃ jɔːr fiːt/", "Rửa tay nào. Rửa chân nào."],
      ["Splish splash!", "/splɪʃ splæʃ/", "Tung tóe!"],
      ["Let me wash your hair.", "/lɛt miː wɑːʃ jɔːr hɛr/", "Để ba gội đầu cho con."],
      ["Close your eyes, baby.", "/kloʊz jɔːr aɪz ˈbeɪbi/", "Nhắm mắt lại nào con."],
      ["All clean! You smell so good!", "/ɔːl kliːn juː smɛl soʊ ɡʊd/", "Sạch rồi! Con thơm quá!"]
    ],
    scene: [
      ["Ba", "Bath time! Come here, sweetie!", "Giờ tắm rồi! Lại đây con yêu!"],
      ["Ba", "Feel the water. Is it warm?", "Sờ nước đi. Ấm không con?"],
      ["Bé", "Warm!", "Ấm!"],
      ["Ba", "Let me wash your hair. Close your eyes!", "Để ba gội đầu. Nhắm mắt lại!"],
      ["Ba", "Splish splash! You're so clean now!", "Tung tóe! Con sạch rồi!"],
      ["Ba", "All done! Let's dry off. You smell so good!", "Xong rồi! Lau khô nào. Con thơm quá!"]
    ],
    chunk: "Bath time", meaning: "Giờ tắm rồi"
  },
  {
    id: 'wake-up', group: 'Sinh hoạt hàng ngày', title: 'Thức dậy & rửa mặt',
    phrases: [
      ["Good morning, baby!", "/ɡʊd ˈmɔːrnɪŋ ˈbeɪbi/", "Chào buổi sáng con yêu!"],
      ["Time to wake up!", "/taɪm tuː weɪk ʌp/", "Đến giờ dậy rồi!"],
      ["Let's wash your face.", "/lɛts wɑːʃ jɔːr feɪs/", "Mình rửa mặt nào."],
      ["Wipe wipe! So fresh!", "/waɪp waɪp soʊ frɛʃ/", "Lau lau! Mát quá!"],
      ["Look in the mirror! Who's that?", "/lʊk ɪn ðə ˈmɪrər huːz ðæt/", "Soi gương đi! Ai đây?"],
      ["That's you! So pretty!", "/ðæts juː soʊ ˈprɪti/", "Đó là con! Đẹp quá!"]
    ],
    scene: [
      ["Ba", "Good morning, sweetie! Time to wake up!", "Chào buổi sáng con yêu! Đến giờ dậy rồi!"],
      ["Bé", "Ba!", "Ba!"],
      ["Ba", "Let's wash your face. Here's the towel.", "Mình rửa mặt nào. Khăn đây."],
      ["Ba", "Wipe wipe! So fresh! Now look in the mirror.", "Lau lau! Mát quá! Giờ soi gương đi."],
      ["Ba", "Who's that? That's you! So pretty today!", "Ai đây? Đó là con! Hôm nay đẹp quá!"]
    ],
    chunk: "Good morning, baby", meaning: "Chào buổi sáng con yêu"
  },
  {
    id: 'morning-chat', group: 'Sinh hoạt hàng ngày', title: 'Trò chuyện sáng thức dậy',
    phrases: [
      ["Wow, you're up so early!", "/waʊ jʊr ʌp soʊ ˈɜːrli/", "Wow, con dậy sớm quá!"],
      ["Come lie down with Mommy.", "/kʌm laɪ daʊn wɪð ˈmɑːmi/", "Lên đây nằm với mẹ nào."],
      ["What's in your hand?", "/wʌts ɪn jɔːr hænd/", "Con đang cầm cái gì trên tay đấy?"],
      ["Can Mommy borrow it for a bit?", "/kæn ˈmɑːmi ˈbɑːroʊ ɪt fɔːr ə bɪt/", "Cho mẹ mượn một chút được không?"],
      ["Do you want the blanket?", "/duː juː wɑːnt ðə ˈblæŋkɪt/", "Con đắp chăn không?"],
      ["Are you warm?", "/ɑːr juː wɔːrm/", "Con có ấm không?"],
      ["Come here, Mommy will carry you.", "/kʌm hɪr ˈmɑːmi wɪl ˈkæri juː/", "Ra đây mẹ bế nào."],
      ["Do you like it?", "/duː juː laɪk ɪt/", "Con có thích không?"],
      ["What's that?", "/wʌts ðæt/", "Cái gì đấy?"],
      ["Who gave you that?", "/huː ɡeɪv juː ðæt/", "Ai cho con đấy?"]
    ],
    scene: [
      ["Mẹ", "Wow, you're up so early! Come lie down with Mommy.", "Wow, con dậy sớm quá! Lên đây nằm với mẹ nào."],
      ["Mẹ", "What's in your hand? What's that?", "Con cầm gì trên tay đấy? Cái gì đấy?"],
      ["Bé", "Teddy!", "Gấu bông!"],
      ["Mẹ", "Who gave you that? Can Mommy borrow it for a bit?", "Ai cho con đấy? Cho mẹ mượn một chút được không?"],
      ["Mẹ", "Do you want the blanket? Are you warm?", "Con đắp chăn không? Có ấm không?"],
      ["Mẹ", "Come here, Mommy will carry you. Do you like it?", "Ra đây mẹ bế nào. Con có thích không?"],
      ["Bé", "Yes!", "Có ạ!"]
    ],
    chunk: "What's that?", meaning: "Cái gì đấy?"
  },
  {
    id: 'going-out', group: 'Sinh hoạt hàng ngày', title: 'Chuẩn bị đi chơi',
    phrases: [
      ["Where's your shirt?", "/wɛrz jɔːr ʃɜːrt/", "Áo của con đâu?"],
      ["Put it on.", "/pʊt ɪt ɑːn/", "Con mặc vào."],
      ["Where are your sandals?", "/wɛr ɑːr jɔːr ˈsændəlz/", "Dép của con đâu?"],
      ["Put them on.", "/pʊt ðɛm ɑːn/", "Con xỏ vào."],
      ["Come here, let Mommy tie your hair.", "/kʌm hɪr lɛt ˈmɑːmi taɪ jɔːr hɛr/", "Ra đây, mẹ buộc tóc cho."],
      ["Let's go, hurry up!", "/lɛts ɡoʊ ˈhɜːri ʌp/", "Đi thôi, nhanh lên!"],
      ["We're late.", "/wɪr leɪt/", "Muộn rồi."],
      ["You can walk by yourself.", "/juː kæn wɔːk baɪ jɔːrˈsɛlf/", "Con tự đi đi."],
      ["Why do you want Mommy to carry you?", "/waɪ duː juː wɑːnt ˈmɑːmi tuː ˈkæri juː/", "Sao lại muốn mẹ bế?"],
      ["Press the elevator button.", "/prɛs ði ˈɛləveɪtər ˈbʌtən/", "Con ấn thang máy đi."],
      ["Open.", "/ˈoʊpən/", "Mở ra."],
      ["Close.", "/kloʊz/", "Đóng vào."],
      ["Press number one.", "/prɛs ˈnʌmbər wʌn/", "Ấn tầng 1."],
      ["We're here. Let's go!", "/wɪr hɪr lɛts ɡoʊ/", "Đến nơi rồi, đi thôi!"]
    ],
    scene: [
      ["Mẹ", "Where's your shirt? Put it on.", "Áo của con đâu? Con mặc vào."],
      ["Mẹ", "Where are your sandals? Put them on.", "Dép của con đâu? Con xỏ vào."],
      ["Mẹ", "Come here, let Mommy tie your hair.", "Ra đây, mẹ buộc tóc cho."],
      ["Mẹ", "Let's go, hurry up! We're late.", "Đi thôi, nhanh lên! Muộn rồi."],
      ["Bé", "Mommy, carry me!", "Mẹ bế con!"],
      ["Mẹ", "Why do you want Mommy to carry you? You can walk by yourself.", "Sao lại muốn mẹ bế? Con tự đi đi."],
      ["Mẹ", "Press the elevator button. Press number one.", "Con ấn thang máy đi. Ấn tầng 1."],
      ["Mẹ", "We're here. Let's go!", "Đến nơi rồi, đi thôi!"]
    ],
    chunk: "Let's go!", meaning: "Đi thôi!"
  },
  {
    id: 'tie-hair', group: 'Sinh hoạt hàng ngày', title: 'Buộc tóc',
    phrases: [
      ["Can you bring Mommy the hair ties?", "/kæn juː brɪŋ ˈmɑːmi ðə hɛr taɪz/", "Con lấy giúp mẹ dây buộc tóc vào đây."],
      ["Sit down, Mommy will tie your hair.", "/sɪt daʊn ˈmɑːmi wɪl taɪ jɔːr hɛr/", "Ngồi xuống mẹ buộc tóc cho nào."],
      ["Can I have one hair tie, please?", "/kæn aɪ hæv wʌn hɛr taɪ pliːz/", "Cho mẹ xin một cái dây đi."],
      ["Which color do you like?", "/wɪtʃ ˈkʌlər duː juː laɪk/", "Con thích dây màu nào?"],
      ["Today, two blue ones, okay?", "/təˈdeɪ tuː bluː wʌnz oʊˈkeɪ/", "Nay buộc 2 dây màu xanh nhé."],
      ["Turn this way, Mommy will tie it.", "/tɜːrn ðɪs weɪ ˈmɑːmi wɪl taɪ ɪt/", "Quay sang bên này, mẹ buộc cho."],
      ["Okay, done!", "/oʊˈkeɪ dʌn/", "Ok rồi."],
      ["Now the other side.", "/naʊ ði ˈʌðər saɪd/", "Bên tiếp theo."],
      ["Look in the mirror.", "/lʊk ɪn ðə ˈmɪrər/", "Con soi gương đi."],
      ["You look so pretty!", "/juː lʊk soʊ ˈprɪti/", "Trông xinh quá!"],
      ["Who's so pretty?", "/huːz soʊ ˈprɪti/", "Ai mà xinh thế?"]
    ],
    scene: [
      ["Mẹ", "Can you bring Mommy the hair ties?", "Con lấy giúp mẹ dây buộc tóc vào đây."],
      ["Mẹ", "Sit down, Mommy will tie your hair. Which color do you like?", "Ngồi xuống mẹ buộc tóc cho nào. Con thích dây màu nào?"],
      ["Bé", "Blue!", "Xanh ạ!"],
      ["Mẹ", "Today, two blue ones, okay? Turn this way.", "Nay buộc 2 dây màu xanh nhé. Quay sang bên này."],
      ["Mẹ", "Okay, done! Now the other side.", "Ok rồi. Bên tiếp theo."],
      ["Mẹ", "Look in the mirror. Who's so pretty?", "Con soi gương đi. Ai mà xinh thế?"],
      ["Bé", "Me!", "Con ạ!"]
    ],
    chunk: "Who's so pretty?", meaning: "Ai mà xinh thế?"
  },
  {
    id: 'massage', group: 'Sinh hoạt hàng ngày', title: 'Massage cho bé',
    phrases: [
      ["Come here, lie down for a massage.", "/kʌm hɪr laɪ daʊn fɔːr ə məˈsɑːʒ/", "Ra đây, nằm xuống để massage cho."],
      ["Massage time! Let's scratch your head.", "/məˈsɑːʒ taɪm lɛts skrætʃ jɔːr hɛd/", "Massage nào, gãi đầu nhé."],
      ["Let me rub your head.", "/lɛt miː rʌb jɔːr hɛd/", "Xoa đầu nhé."],
      ["Let me squeeze your shoulders.", "/lɛt miː skwiːz jɔːr ˈʃoʊldərz/", "Bóp vai nhé."],
      ["Now a face massage.", "/naʊ ə feɪs məˈsɑːʒ/", "Massage mặt nào."],
      ["All done! Time to sit up.", "/ɔːl dʌn taɪm tuː sɪt ʌp/", "Xong rồi, ngồi dậy thôi."]
    ],
    scene: [
      ["Mẹ", "Come here, lie down for a massage.", "Ra đây, nằm xuống để massage cho."],
      ["Mẹ", "Let's scratch your head. Let me rub your head.", "Gãi đầu nhé. Xoa đầu nhé."],
      ["Bé", "Hehe!", "Hihi!"],
      ["Mẹ", "Let me squeeze your shoulders. Now a face massage.", "Bóp vai nhé. Massage mặt nào."],
      ["Mẹ", "All done! Time to sit up.", "Xong rồi, ngồi dậy thôi."]
    ],
    chunk: "Lie down for a massage", meaning: "Nằm xuống để massage"
  },
  {
    id: 'which-hand', group: 'Chơi đùa', title: 'Oẳn tù tì & đoán tay',
    phrases: [
      ["Rock, paper, scissors!", "/rɑːk ˈpeɪpər ˈsɪzərz/", "Oẳn tù tì!"],
      ["What will you show?", "/wʌt wɪl juː ʃoʊ/", "Ra cái gì?"],
      ["Show this one!", "/ʃoʊ ðɪs wʌn/", "Ra cái này!"],
      ["Which hand?", "/wɪtʃ hænd/", "Bên nào?"],
      ["That's right!", "/ðæts raɪt/", "Đúng rồi!"],
      ["Nope, nothing here!", "/noʊp ˈnʌθɪŋ hɪr/", "Không có đâu!"]
    ],
    scene: [
      ["Mẹ", "Rock, paper, scissors! What will you show?", "Oẳn tù tì! Ra cái gì?"],
      ["Bé", "This one!", "Cái này!"],
      ["Mẹ", "Which hand? This one or this one?", "Bên nào? Bên này hay bên này?"],
      ["Bé", "This one!", "Bên này!"],
      ["Mẹ", "Nope, nothing here! Try again.", "Không có đâu! Đoán lại nào."],
      ["Mẹ", "That's right! You found it!", "Đúng rồi! Con tìm thấy rồi!"]
    ],
    chunk: "Which hand?", meaning: "Bên nào?"
  },
  {
    id: 'eat-together', group: 'Sinh hoạt hàng ngày', title: 'Ăn cơm',
    phrases: [
      ["Are you hungry?", "/ɑːr juː ˈhʌŋɡri/", "Con đói không?"],
      ["Let's eat! Yummy!", "/lɛts iːt ˈjʌmi/", "Ăn nào! Ngon quá!"],
      ["Open your mouth. Ahh!", "/ˈoʊpən jɔːr maʊθ ɑː/", "Há miệng ra. Ahh!"],
      ["One more bite!", "/wʌn mɔːr baɪt/", "Thêm một miếng nữa!"],
      ["Is it yummy?", "/ɪz ɪt ˈjʌmi/", "Ngon không con?"],
      ["Good girl! You ate so much!", "/ɡʊd ɡɜːrl juː eɪt soʊ mʌtʃ/", "Giỏi lắm! Con ăn nhiều quá!"],
      ["Drink some water.", "/drɪŋk sʌm ˈwɔːtər/", "Uống nước đi con."]
    ],
    scene: [
      ["Ba", "Are you hungry? Let's eat!", "Con đói không? Ăn nào!"],
      ["Ba", "Look! Rice and chicken. Yummy!", "Nhìn nè! Cơm với gà. Ngon lắm!"],
      ["Ba", "Open your mouth. Ahh! One more bite!", "Há miệng ra. Ahh! Thêm một miếng nữa!"],
      ["Bé", "Yummy!", "Ngon!"],
      ["Ba", "Good girl! Now drink some water.", "Giỏi lắm! Giờ uống nước nào."],
      ["Ba", "All done! You ate so much today!", "Xong rồi! Hôm nay con ăn nhiều quá!"]
    ],
    chunk: "One more bite", meaning: "Thêm một miếng nữa"
  },
  {
    id: 'bedtime-chat', group: 'Sinh hoạt hàng ngày', title: 'Trò chuyện trước khi đi ngủ',
    phrases: [
      ["It's bedtime now.", "/ɪts ˈbɛdtaɪm naʊ/", "Đến giờ đi ngủ rồi."],
      ["Let's turn off the light.", "/lɛts tɜːrn ɔːf ðə laɪt/", "Mình tắt đèn nào."],
      ["Which side do you want to lie on?", "/wɪtʃ saɪd duː juː wɑːnt tuː laɪ ɑːn/", "Con muốn quay bên nào?"],
      ["This side or that side?", "/ðɪs saɪd ɔːr ðæt saɪd/", "Bên này hay bên kia?"],
      ["Close your eyes. Mommy will sing for you.", "/kloʊz jɔːr aɪz ˈmɑːmi wɪl sɪŋ fɔːr juː/", "Nhắm mắt vào, mẹ hát cho con nghe nhé."],
      ["What song do you want to hear?", "/wʌt sɔːŋ duː juː wɑːnt tuː hɪr/", "Con muốn nghe bài gì?"],
      ["How about the duck song?", "/haʊ əˈbaʊt ðə dʌk sɔːŋ/", "Bài Con vịt được không?"],
      ["It's ten o'clock. We have to go to sleep.", "/ɪts tɛn əˈklɑːk wiː hæv tuː ɡoʊ tuː sliːp/", "10 giờ rồi, chúng ta phải đi ngủ."],
      ["Everyone is asleep.", "/ˈɛvriwʌn ɪz əˈsliːp/", "Mọi người ngủ hết rồi."],
      ["All your friends are asleep too.", "/ɔːl jɔːr frɛndz ɑːr əˈsliːp tuː/", "Các bạn cũng ngủ hết rồi."],
      ["Look! That house turned off the lights.", "/lʊk ðæt haʊs tɜːrnd ɔːf ðə laɪts/", "Con nhìn kìa! Nhà kia tắt điện rồi."],
      ["Everyone is going to sleep. Let's go to sleep too.", "/ˈɛvriwʌn ɪz ˈɡoʊɪŋ tuː sliːp lɛts ɡoʊ tuː sliːp tuː/", "Mọi người đi ngủ rồi, chúng ta đi ngủ thôi."],
      ["Tomorrow morning we'll wake up and play again.", "/təˈmɑːroʊ ˈmɔːrnɪŋ wiːl weɪk ʌp ænd pleɪ əˈɡɛn/", "Sáng mai dậy mình chơi tiếp nhé."],
      ["Good night, sweetie.", "/ɡʊd naɪt ˈswiːti/", "Chúc con ngủ ngon."]
    ],
    scene: [
      ["Mẹ", "It's bedtime now. Let's turn off the light.", "Đến giờ đi ngủ rồi. Mình tắt đèn nào."],
      ["Mẹ", "Which side do you want to lie on? This side or that side?", "Con muốn quay bên nào? Bên này hay bên kia?"],
      ["Bé", "This side!", "Bên này!"],
      ["Mẹ", "Close your eyes. Mommy will sing for you. What song do you want to hear?", "Nhắm mắt vào, mẹ hát cho con nghe nhé. Con muốn nghe bài gì?"],
      ["Mẹ", "How about the duck song?", "Bài Con vịt được không?"],
      ["Bé", "Play more!", "Chơi nữa!"],
      ["Mẹ", "It's ten o'clock. We have to go to sleep. Everyone is asleep. All your friends are asleep too.", "10 giờ rồi, chúng ta phải đi ngủ. Mọi người ngủ hết rồi. Các bạn cũng ngủ hết rồi."],
      ["Mẹ", "Look! That house turned off the lights. Let's go to sleep too.", "Con nhìn kìa! Nhà kia tắt điện rồi. Chúng ta đi ngủ thôi."],
      ["Mẹ", "Tomorrow morning we'll wake up and play again. Good night, sweetie.", "Sáng mai dậy mình chơi tiếp nhé. Chúc con ngủ ngon."]
    ],
    chunk: "It's bedtime now", meaning: "Đến giờ đi ngủ rồi"
  },
  {
    id: 'play-ball', group: 'Chơi đùa', title: 'Chơi bóng',
    phrases: [
      ["Let's play ball!", "/lɛts pleɪ bɔːl/", "Mình chơi bóng nào!"],
      ["Catch the ball!", "/kætʃ ðə bɔːl/", "Bắt bóng nào!"],
      ["Throw it to me!", "/θroʊ ɪt tuː miː/", "Ném cho ba đi!"],
      ["Kick the ball!", "/kɪk ðə bɔːl/", "Đá bóng đi!"],
      ["Wow, you caught it!", "/waʊ juː kɔːt ɪt/", "Ồ, con bắt được rồi!"],
      ["My turn! Your turn!", "/maɪ tɜːrn jɔːr tɜːrn/", "Lượt ba! Lượt con!"],
      ["That was so fun!", "/ðæt wɑːz soʊ fʌn/", "Vui quá!"]
    ],
    scene: [
      ["Ba", "Let's play ball! Here, catch!", "Mình chơi bóng nào! Nè, bắt!"],
      ["Bé", "Ball!", "Bóng!"],
      ["Ba", "Good catch! Now throw it to me!", "Bắt giỏi! Giờ ném cho ba đi!"],
      ["Ba", "My turn! Ready? Kick the ball!", "Lượt ba! Sẵn sàng chưa? Đá bóng đi!"],
      ["Ba", "Wow! You kicked it so far! That was so fun!", "Ồ! Con đá xa quá! Vui quá!"]
    ],
    chunk: "Catch the ball", meaning: "Bắt bóng nào"
  },
  {
    id: 'hide-seek', group: 'Chơi đùa', title: 'Trốn tìm',
    phrases: [
      ["Let's play hide and seek!", "/lɛts pleɪ haɪd ænd siːk/", "Mình chơi trốn tìm nào!"],
      ["Close your eyes and count!", "/kloʊz jɔːr aɪz ænd kaʊnt/", "Nhắm mắt và đếm nào!"],
      ["One, two, three!", "/wʌn tuː θriː/", "Một, hai, ba!"],
      ["Ready or not, here I come!", "/ˈrɛdi ɔːr nɑːt hɪr aɪ kʌm/", "Sẵn sàng chưa, ba tìm đây!"],
      ["Where are you?", "/wɛr ɑːr juː/", "Con ở đâu rồi?"],
      ["I found you! There you are!", "/aɪ faʊnd juː ðɛr juː ɑːr/", "Ba tìm thấy rồi! Con đây rồi!"],
      ["Peek-a-boo!", "/ˈpiːkəˌbuː/", "Ú òa!"]
    ],
    scene: [
      ["Ba", "Let's play hide and seek! Close your eyes!", "Mình chơi trốn tìm nào! Nhắm mắt lại!"],
      ["Ba", "One, two, three! Ready or not, here I come!", "Một, hai, ba! Sẵn sàng chưa, ba tìm đây!"],
      ["Ba", "Hmm, where are you? Are you behind the door?", "Hmm, con ở đâu? Con ở sau cánh cửa à?"],
      ["Ba", "I found you! There you are! Peek-a-boo!", "Ba tìm thấy rồi! Con đây rồi! Ú òa!"],
      ["Bé", "Again! Again!", "Nữa! Nữa!"]
    ],
    chunk: "Here I come", meaning: "Ba tìm đây"
  },
  {
    id: 'coloring', group: 'Chơi đùa', title: 'Tô màu',
    phrases: [
      ["Let's color together!", "/lɛts ˈkʌlər təˈɡɛðər/", "Mình tô màu nào!"],
      ["What color do you want?", "/wɑːt ˈkʌlər duː juː wɑːnt/", "Con muốn màu gì?"],
      ["Red! Blue! Yellow! Green!", "/rɛd bluː ˈjɛloʊ ɡriːn/", "Đỏ! Xanh dương! Vàng! Xanh lá!"],
      ["Color the flower.", "/ˈkʌlər ðə ˈflaʊər/", "Tô bông hoa đi."],
      ["So pretty! I love it!", "/soʊ ˈprɪti aɪ lʌv ɪt/", "Đẹp quá! Ba thích lắm!"],
      ["You're such an artist!", "/jʊr sʌtʃ ən ˈɑːrtɪst/", "Con là họa sĩ nhí!"]
    ],
    scene: [
      ["Ba", "Let's color together! Here are the crayons.", "Mình tô màu nào! Bút màu đây."],
      ["Ba", "What color do you want? Red or blue?", "Con muốn màu gì? Đỏ hay xanh dương?"],
      ["Bé", "Red!", "Đỏ!"],
      ["Ba", "Red! Let's color the flower red. So pretty!", "Đỏ! Mình tô bông hoa màu đỏ. Đẹp quá!"],
      ["Ba", "You're such an artist! I love it!", "Con là họa sĩ nhí! Ba thích lắm!"]
    ],
    chunk: "What color do you want", meaning: "Con muốn màu gì"
  },
  {
    id: 'cooking', group: 'Việc nhà cùng ba', title: 'Nấu ăn',
    phrases: [
      ["Let's cook together!", "/lɛts kʊk təˈɡɛðər/", "Mình nấu ăn nào!"],
      ["Can you help me?", "/kæn juː hɛlp miː/", "Con giúp ba được không?"],
      ["Stir stir stir!", "/stɜːr stɜːr stɜːr/", "Khuấy khuấy khuấy!"],
      ["It smells so good!", "/ɪt smɛlz soʊ ɡʊd/", "Thơm quá!"],
      ["Be careful, it's hot!", "/biː ˈkɛrfəl ɪts hɑːt/", "Cẩn thận, nóng lắm!"],
      ["We made it together! High five!", "/wiː meɪd ɪt təˈɡɛðər haɪ faɪv/", "Ba con mình làm cùng nhau! Đập tay!"]
    ],
    scene: [
      ["Ba", "Let's cook together! Can you help me?", "Mình nấu ăn nào! Con giúp ba được không?"],
      ["Bé", "Yes!", "Dạ!"],
      ["Ba", "Here, stir stir stir! You're doing great!", "Nè, khuấy khuấy khuấy! Con làm giỏi lắm!"],
      ["Ba", "It smells so good! But be careful, it's hot!", "Thơm quá! Nhưng cẩn thận, nóng lắm!"],
      ["Ba", "All done! We made it together! High five!", "Xong rồi! Ba con mình làm cùng nhau! Đập tay!"]
    ],
    chunk: "Let's cook together", meaning: "Mình nấu ăn nào"
  },
  {
    id: 'clean-up', group: 'Việc nhà cùng ba', title: 'Dọn nhà',
    phrases: [
      ["Let's clean up!", "/lɛts kliːn ʌp/", "Mình dọn dẹp nào!"],
      ["Put the toys away.", "/pʊt ðə tɔɪz əˈweɪ/", "Cất đồ chơi đi con."],
      ["In the box, please.", "/ɪn ðə bɑːks pliːz/", "Bỏ vào hộp nào."],
      ["You're such a good helper!", "/jʊr sʌtʃ ə ɡʊd ˈhɛlpər/", "Con giúp ba giỏi quá!"],
      ["Almost done!", "/ˈɔːlmoʊst dʌn/", "Sắp xong rồi!"],
      ["The room is so tidy now!", "/ðə ruːm ɪz soʊ ˈtaɪdi naʊ/", "Phòng gọn gàng rồi!"]
    ],
    scene: [
      ["Ba", "Let's clean up! Put the toys away.", "Mình dọn dẹp nào! Cất đồ chơi đi con."],
      ["Ba", "The bear goes in the box. Can you do it?", "Con gấu bỏ vào hộp. Con làm được không?"],
      ["Bé", "Here!", "Nè!"],
      ["Ba", "You're such a good helper! Almost done!", "Con giúp ba giỏi quá! Sắp xong rồi!"],
      ["Ba", "The room is so tidy now! Good job, sweetie!", "Phòng gọn gàng rồi! Giỏi lắm con yêu!"]
    ],
    chunk: "Put the toys away", meaning: "Cất đồ chơi đi"
  },
  {
    id: 'animals', group: 'Khám phá', title: 'Các loài động vật',
    phrases: [
      ["What's this? It's a cat!", "/wɑːts ðɪs ɪts ə kæt/", "Cái gì đây? Là con mèo!"],
      ["The dog says woof woof!", "/ðə dɑːɡ sɛz wʊf wʊf/", "Con chó kêu gâu gâu!"],
      ["The cat says meow!", "/ðə kæt sɛz miˈaʊ/", "Con mèo kêu meo meo!"],
      ["Look! A bird! It can fly!", "/lʊk ə bɜːrd ɪt kæn flaɪ/", "Nhìn kìa! Con chim! Nó biết bay!"],
      ["The fish is swimming.", "/ðə fɪʃ ɪz ˈswɪmɪŋ/", "Con cá đang bơi."],
      ["Can you moo like a cow?", "/kæn juː muː laɪk ə kaʊ/", "Con bắt chước bò kêu được không?"]
    ],
    scene: [
      ["Ba", "Look at the picture! What's this?", "Nhìn hình nè! Cái gì đây?"],
      ["Bé", "Cat!", "Mèo!"],
      ["Ba", "Yes! A cat! The cat says meow! Can you say meow?", "Đúng rồi! Con mèo! Mèo kêu meo meo! Con nói meo meo được không?"],
      ["Bé", "Meow!", "Meo!"],
      ["Ba", "And this? The dog says woof woof!", "Còn đây? Con chó kêu gâu gâu!"],
      ["Ba", "Can you moo like a cow? Moooo!", "Con bắt chước bò kêu được không? Muuuu!"]
    ],
    chunk: "What's this", meaning: "Cái gì đây"
  },
  {
    id: 'colors', group: 'Khám phá', title: 'Các màu sắc',
    phrases: [
      ["What color is this?", "/wɑːt ˈkʌlər ɪz ðɪs/", "Đây là màu gì?"],
      ["It's red! Like an apple.", "/ɪts rɛd laɪk ən ˈæpəl/", "Màu đỏ! Giống quả táo."],
      ["Blue! Like the sky.", "/bluː laɪk ðə skaɪ/", "Xanh dương! Giống bầu trời."],
      ["Yellow! Like the sun.", "/ˈjɛloʊ laɪk ðə sʌn/", "Vàng! Giống mặt trời."],
      ["Green! Like the trees.", "/ɡriːn laɪk ðə triːz/", "Xanh lá! Giống cây."],
      ["So many pretty colors!", "/soʊ ˈmɛni ˈprɪti ˈkʌlərz/", "Nhiều màu đẹp quá!"]
    ],
    scene: [
      ["Ba", "Let's learn colors! What color is this?", "Mình học màu sắc nào! Đây là màu gì?"],
      ["Ba", "It's red! Like an apple. Can you say red?", "Màu đỏ! Giống quả táo. Con nói red được không?"],
      ["Bé", "Red!", "Red!"],
      ["Ba", "And this? Blue! Like the sky.", "Còn đây? Xanh dương! Giống bầu trời."],
      ["Ba", "Now find something yellow! Yellow like the sun.", "Giờ tìm cái gì vàng đi! Vàng giống mặt trời."],
      ["Ba", "You found it! So many pretty colors!", "Con tìm thấy rồi! Nhiều màu đẹp quá!"]
    ],
    chunk: "What color is this", meaning: "Đây là màu gì"
  },
  {
    id: 'things-home', group: 'Khám phá', title: 'Đồ dùng trong nhà',
    phrases: [
      ["This is a cup.", "/ðɪs ɪz ə kʌp/", "Đây là cái ly."],
      ["That's a chair. We sit on it.", "/ðæts ə tʃɛr wiː sɪt ɑːn ɪt/", "Đó là cái ghế. Mình ngồi lên đó."],
      ["Where's the spoon?", "/wɛrz ðə spuːn/", "Cái muỗng ở đâu?"],
      ["The ball is under the table.", "/ðə bɔːl ɪz ˈʌndər ðə ˈteɪbəl/", "Quả bóng ở dưới bàn."],
      ["Turn on the light!", "/tɜːrn ɑːn ðə laɪt/", "Bật đèn lên!"],
      ["Open the door, please.", "/ˈoʊpən ðə dɔːr pliːz/", "Mở cửa nào."]
    ],
    scene: [
      ["Ba", "Let's look around! This is a cup. We drink from it.", "Mình nhìn xung quanh nào! Đây là cái ly. Mình uống nước bằng cái này."],
      ["Ba", "And that's a chair. We sit on it. Can you sit?", "Còn đó là cái ghế. Mình ngồi lên đó. Con ngồi được không?"],
      ["Ba", "Where's the spoon? Can you find it?", "Cái muỗng ở đâu? Con tìm được không?"],
      ["Bé", "Here!", "Đây!"],
      ["Ba", "You found it! The spoon was on the table. Good job!", "Con tìm thấy rồi! Cái muỗng ở trên bàn. Giỏi lắm!"]
    ],
    chunk: "Where's the spoon", meaning: "Cái muỗng ở đâu"
  }
];

export const babyColors = [
  { en: 'Red', ipa: '/rɛd/', vi: 'Đỏ', hex: '#e53e3e', emoji: '🍎' },
  { en: 'Blue', ipa: '/bluː/', vi: 'Xanh dương', hex: '#3182ce', emoji: '🌊' },
  { en: 'Yellow', ipa: '/ˈjɛloʊ/', vi: 'Vàng', hex: '#ecc94b', emoji: '🌻' },
  { en: 'Green', ipa: '/ɡriːn/', vi: 'Xanh lá', hex: '#38a169', emoji: '🌿' },
  { en: 'Orange', ipa: '/ˈɔːrɪndʒ/', vi: 'Cam', hex: '#dd6b20', emoji: '🍊' },
  { en: 'Purple', ipa: '/ˈpɜːrpəl/', vi: 'Tím', hex: '#805ad5', emoji: '🍇' },
  { en: 'Pink', ipa: '/pɪŋk/', vi: 'Hồng', hex: '#ed64a6', emoji: '🌸' },
  { en: 'White', ipa: '/waɪt/', vi: 'Trắng', hex: '#f7fafc', emoji: '☁️' },
  { en: 'Black', ipa: '/blæk/', vi: 'Đen', hex: '#1a202c', emoji: '🖤' },
  { en: 'Brown', ipa: '/braʊn/', vi: 'Nâu', hex: '#8b6914', emoji: '🧸' },
  { en: 'Gray', ipa: '/ɡreɪ/', vi: 'Xám', hex: '#a0aec0', emoji: '🐘' },
  { en: 'Gold', ipa: '/ɡoʊld/', vi: 'Vàng kim', hex: '#d4a017', emoji: '⭐' },
  { en: 'Silver', ipa: '/ˈsɪlvər/', vi: 'Bạc', hex: '#c0c0c0', emoji: '🪙' },
  { en: 'Beige', ipa: '/beɪʒ/', vi: 'Be', hex: '#f5f0e1', emoji: '🏖️' },
  { en: 'Light blue', ipa: '/laɪt bluː/', vi: 'Xanh nhạt', hex: '#90cdf4', emoji: '🦋' },
  { en: 'Dark green', ipa: '/dɑːrk ɡriːn/', vi: 'Xanh đậm', hex: '#276749', emoji: '🌲' },
];

export const babyItems = [
  { en: 'Cup', ipa: '/kʌp/', vi: 'Cái ly', emoji: '🥤', sentence: ["This is a cup. We drink water.", "/ðɪs ɪz ə kʌp wiː drɪŋk ˈwɔːtər/", "Đây là cái ly. Mình uống nước."] },
  { en: 'Spoon', ipa: '/spuːn/', vi: 'Cái muỗng', emoji: '🥄', sentence: ["Use the spoon to eat.", "/juːz ðə spuːn tuː iːt/", "Dùng muỗng ăn nào."] },
  { en: 'Bowl', ipa: '/boʊl/', vi: 'Cái tô', emoji: '🥣', sentence: ["Your rice is in the bowl.", "/jɔːr raɪs ɪz ɪn ðə boʊl/", "Cơm con trong tô nè."] },
  { en: 'Chair', ipa: '/tʃɛr/', vi: 'Cái ghế', emoji: '🪑', sentence: ["Sit on the chair, please.", "/sɪt ɑːn ðə tʃɛr pliːz/", "Ngồi lên ghế nào con."] },
  { en: 'Table', ipa: '/ˈteɪbəl/', vi: 'Cái bàn', emoji: '🪵', sentence: ["Put it on the table.", "/pʊt ɪt ɑːn ðə ˈteɪbəl/", "Để lên bàn đi con."] },
  { en: 'Bed', ipa: '/bɛd/', vi: 'Cái giường', emoji: '🛏️', sentence: ["Time to go to bed!", "/taɪm tuː ɡoʊ tuː bɛd/", "Đến giờ đi ngủ rồi!"] },
  { en: 'Door', ipa: '/dɔːr/', vi: 'Cánh cửa', emoji: '🚪', sentence: ["Open the door, please.", "/ˈoʊpən ðə dɔːr pliːz/", "Mở cửa nào con."] },
  { en: 'Light', ipa: '/laɪt/', vi: 'Đèn', emoji: '💡', sentence: ["Turn on the light!", "/tɜːrn ɑːn ðə laɪt/", "Bật đèn lên!"] },
  { en: 'Fan', ipa: '/fæn/', vi: 'Quạt', emoji: '🌀', sentence: ["The fan is so cool!", "/ðə fæn ɪz soʊ kuːl/", "Quạt mát quá!"] },
  { en: 'TV', ipa: '/tiːˈviː/', vi: 'Ti vi', emoji: '📺', sentence: ["Let's watch TV together.", "/lɛts wɑːtʃ tiːˈviː təˈɡɛðər/", "Mình cùng xem tivi nào."] },
  { en: 'Phone', ipa: '/foʊn/', vi: 'Điện thoại', emoji: '📱', sentence: ["Don't touch the phone, sweetie.", "/doʊnt tʌtʃ ðə foʊn ˈswiːti/", "Đừng sờ điện thoại nha con."] },
  { en: 'Shoes', ipa: '/ʃuːz/', vi: 'Giày', emoji: '👟', sentence: ["Put on your shoes!", "/pʊt ɑːn jɔːr ʃuːz/", "Mang giày vào nào!"] },
  { en: 'Towel', ipa: '/ˈtaʊəl/', vi: 'Khăn', emoji: '🧴', sentence: ["Here's your towel.", "/hɪrz jɔːr ˈtaʊəl/", "Khăn của con đây."] },
  { en: 'Toothbrush', ipa: '/ˈtuːθbrʌʃ/', vi: 'Bàn chải', emoji: '🪥', sentence: ["Get your toothbrush!", "/ɡɛt jɔːr ˈtuːθbrʌʃ/", "Lấy bàn chải đi con!"] },
  { en: 'Pillow', ipa: '/ˈpɪloʊ/', vi: 'Gối', emoji: '🛋️', sentence: ["Lay your head on the pillow.", "/leɪ jɔːr hɛd ɑːn ðə ˈpɪloʊ/", "Gối đầu lên nào con."] },
  { en: 'Book', ipa: '/bʊk/', vi: 'Sách', emoji: '📖', sentence: ["Let's read a book!", "/lɛts riːd ə bʊk/", "Mình đọc sách nào!"] },
  { en: 'Ball', ipa: '/bɔːl/', vi: 'Quả bóng', emoji: '⚽', sentence: ["Kick the ball!", "/kɪk ðə bɔːl/", "Đá bóng đi con!"] },
  { en: 'Key', ipa: '/kiː/', vi: 'Chìa khóa', emoji: '🔑', sentence: ["Where's the key?", "/wɛrz ðə kiː/", "Chìa khóa ở đâu?"] },
  { en: 'Clock', ipa: '/klɑːk/', vi: 'Đồng hồ', emoji: '🕐', sentence: ["Look at the clock!", "/lʊk æt ðə klɑːk/", "Nhìn đồng hồ kìa!"] },
  { en: 'Mirror', ipa: '/ˈmɪrər/', vi: 'Gương', emoji: '🪞', sentence: ["Look in the mirror!", "/lʊk ɪn ðə ˈmɪrər/", "Soi gương đi con!"] },
];

export const babySongs = [
  {
    title: 'Twinkle Twinkle Little Star', emoji: '⭐',
    lines: [
      ['Twinkle, twinkle, little star,', '/ˈtwɪŋkəl ˈtwɪŋkəl ˈlɪtəl stɑːr/', 'Lấp lánh, lấp lánh, ngôi sao nhỏ,'],
      ['How I wonder what you are!', '/haʊ aɪ ˈwʌndər wɑːt juː ɑːr/', 'Sao mà kỳ diệu thế!'],
      ['Up above the world so high,', '/ʌp əˈbʌv ðə wɜːrld soʊ haɪ/', 'Ở trên cao vời vợi,'],
      ['Like a diamond in the sky.', '/laɪk ə ˈdaɪmənd ɪn ðə skaɪ/', 'Như viên kim cương trên trời.'],
    ]
  },
  {
    title: 'Old MacDonald Had a Farm', emoji: '🐄',
    lines: [
      ['Old MacDonald had a farm, E-I-E-I-O!', '/oʊld məkˈdɑːnəld hæd ə fɑːrm iː aɪ iː aɪ oʊ/', 'Ông MacDonald có nông trại, E-I-E-I-O!'],
      ['And on his farm he had a cow, E-I-E-I-O!', '/ænd ɑːn hɪz fɑːrm hiː hæd ə kaʊ/', 'Trong trại ông có con bò, E-I-E-I-O!'],
      ['With a moo moo here, and a moo moo there,', '/wɪð ə muː muː hɪr ænd ə muː muː ðɛr/', 'Moo moo đây, moo moo đó,'],
      ['Here a moo, there a moo, everywhere a moo moo!', '/hɪr ə muː ðɛr ə muː ˈɛvriˌwɛr ə muː muː/', 'Đây moo, đó moo, khắp nơi moo moo!'],
    ]
  },
  {
    title: 'If You\'re Happy and You Know It', emoji: '👏',
    lines: [
      ['If you\'re happy and you know it, clap your hands!', '/ɪf jʊr ˈhæpi ænd juː noʊ ɪt klæp jɔːr hændz/', 'Nếu con vui thì vỗ tay nào!'],
      ['If you\'re happy and you know it, stomp your feet!', '/ɪf jʊr ˈhæpi ænd juː noʊ ɪt stɑːmp jɔːr fiːt/', 'Nếu con vui thì dậm chân nào!'],
      ['If you\'re happy and you know it,', '/ɪf jʊr ˈhæpi ænd juː noʊ ɪt/', 'Nếu con vui mà con biết,'],
      ['Then your face will surely show it!', '/ðɛn jɔːr feɪs wɪl ˈʃʊrli ʃoʊ ɪt/', 'Thì mặt con sẽ tươi lên!'],
    ]
  },
  {
    title: 'Head, Shoulders, Knees and Toes', emoji: '🧒',
    lines: [
      ['Head, shoulders, knees and toes, knees and toes!', '/hɛd ˈʃoʊldərz niːz ænd toʊz/', 'Đầu, vai, đầu gối, ngón chân!'],
      ['Eyes and ears and mouth and nose!', '/aɪz ænd ɪrz ænd maʊθ ænd noʊz/', 'Mắt, tai, miệng và mũi!'],
    ]
  },
  {
    title: 'Baby Shark', emoji: '🦈',
    lines: [
      ['Baby shark, doo doo doo doo doo doo!', '/ˈbeɪbi ʃɑːrk duː duː duː duː duː duː/', 'Cá mập con, doo doo doo doo doo doo!'],
      ['Mama shark, doo doo doo doo doo doo!', '/ˈmɑːmə ʃɑːrk duː duː duː duː duː duː/', 'Cá mập mẹ, doo doo doo doo doo doo!'],
      ['Daddy shark, doo doo doo doo doo doo!', '/ˈdædi ʃɑːrk duː duː duː duː duː duː/', 'Cá mập bố, doo doo doo doo doo doo!'],
      ['Let\'s go hunt, doo doo doo doo doo doo!', '/lɛts ɡoʊ hʌnt duː duː duː duː duː duː/', 'Đi săn nào, doo doo doo doo doo doo!'],
    ]
  },
  {
    title: 'The Wheels on the Bus', emoji: '🚌',
    lines: [
      ['The wheels on the bus go round and round,', '/ðə wiːlz ɑːn ðə bʌs ɡoʊ raʊnd ænd raʊnd/', 'Bánh xe buýt quay tròn tròn,'],
      ['Round and round, round and round!', '/raʊnd ænd raʊnd raʊnd ænd raʊnd/', 'Tròn tròn, tròn tròn!'],
      ['The horn on the bus goes beep beep beep!', '/ðə hɔːrn ɑːn ðə bʌs ɡoʊz biːp biːp biːp/', 'Còi xe buýt kêu bíp bíp bíp!'],
      ['The doors on the bus go open and shut!', '/ðə dɔːrz ɑːn ðə bʌs ɡoʊ ˈoʊpən ænd ʃʌt/', 'Cửa xe buýt mở ra đóng vào!'],
      ['The wipers on the bus go swish swish swish!', '/ðə ˈwaɪpərz ɑːn ðə bʌs ɡoʊ swɪʃ swɪʃ swɪʃ/', 'Cần gạt nước xe buýt gạt xoẹt xoẹt xoẹt!'],
      ['The lights on the bus go blink blink blink!', '/ðə laɪts ɑːn ðə bʌs ɡoʊ blɪŋk blɪŋk blɪŋk/', 'Đèn xe buýt nhấp nháy nháy!'],
      ['The driver on the bus says, "Move on back!"', '/ðə ˈdraɪvər ɑːn ðə bʌs sɛz muːv ɑːn bæk/', 'Bác tài xế nói: "Lùi vào trong nào!"'],
      ['The people on the bus go up and down!', '/ðə ˈpiːpəl ɑːn ðə bʌs ɡoʊ ʌp ænd daʊn/', 'Mọi người trên xe nhún lên nhún xuống!'],
      ['The babies on the bus go "Wah wah wah!"', '/ðə ˈbeɪbiz ɑːn ðə bʌs ɡoʊ wɑː wɑː wɑː/', 'Các em bé trên xe khóc oa oa oa!'],
      ['The mommies on the bus go "Shh shh shh!"', '/ðə ˈmɑːmiz ɑːn ðə bʌs ɡoʊ ʃ ʃ ʃ/', 'Các mẹ trên xe dỗ suỵt suỵt suỵt!'],
      ['The daddies on the bus go "I love you!"', '/ðə ˈdædiz ɑːn ðə bʌs ɡoʊ aɪ lʌv juː/', 'Các bố trên xe nói "Bố yêu con!"'],
      ['All through the town!', '/ɔːl θruː ðə taʊn/', 'Khắp cả thị trấn!'],
    ]
  },
  {
    title: 'Row Row Row Your Boat', emoji: '🚣',
    lines: [
      ['Row, row, row your boat,', '/roʊ roʊ roʊ jɔːr boʊt/', 'Chèo, chèo, chèo thuyền nào,'],
      ['Gently down the stream.', '/ˈdʒɛntli daʊn ðə striːm/', 'Nhẹ nhàng xuôi dòng.'],
      ['Merrily, merrily, merrily, merrily,', '/ˈmɛrɪli ˈmɛrɪli ˈmɛrɪli ˈmɛrɪli/', 'Vui vẻ, vui vẻ, vui vẻ, vui vẻ,'],
      ['Life is but a dream.', '/laɪf ɪz bʌt ə driːm/', 'Đời như giấc mơ thôi.'],
    ]
  },
  {
    title: 'Itsy Bitsy Spider', emoji: '🕷️',
    lines: [
      ['The itsy bitsy spider went up the water spout,', '/ðə ˈɪtsi ˈbɪtsi ˈspaɪdər wɛnt ʌp ðə ˈwɔːtər spaʊt/', 'Con nhện bé xíu bò lên máng nước,'],
      ['Down came the rain and washed the spider out,', '/daʊn keɪm ðə reɪn ænd wɑːʃt ðə ˈspaɪdər aʊt/', 'Mưa rơi cuốn trôi nhện đi,'],
      ['Out came the sun and dried up all the rain,', '/aʊt keɪm ðə sʌn ænd draɪd ʌp ɔːl ðə reɪn/', 'Nắng lên sấy khô mưa,'],
      ['And the itsy bitsy spider went up the spout again!', '/ænd ðə ˈɪtsi ˈbɪtsi ˈspaɪdər wɛnt ʌp ðə spaʊt əˈɡɛn/', 'Nhện lại bò lên máng nước!'],
    ]
  },
  {
    title: 'Mary Had a Little Lamb', emoji: '🐑',
    lines: [
      ['Mary had a little lamb, little lamb, little lamb,', '/ˈmɛri hæd ə ˈlɪtəl læm/', 'Mary có chú cừu nhỏ,'],
      ['Its fleece was white as snow.', '/ɪts fliːs wɑːz waɪt æz snoʊ/', 'Lông nó trắng như tuyết.'],
      ['Everywhere that Mary went, the lamb was sure to go.', '/ˈɛvriˌwɛr ðæt ˈmɛri wɛnt ðə læm wɑːz ʃʊr tuː ɡoʊ/', 'Mary đi đâu, cừu theo đó.'],
    ]
  },
  {
    title: 'ABC Song', emoji: '🔤',
    lines: [
      ['A B C D E F G,', '/eɪ biː siː diː iː ɛf dʒiː/', 'A B C D E F G,'],
      ['H I J K L M N O P,', '/eɪtʃ aɪ dʒeɪ keɪ ɛl ɛm ɛn oʊ piː/', 'H I J K L M N O P,'],
      ['Q R S, T U V,', '/kjuː ɑːr ɛs tiː juː viː/', 'Q R S, T U V,'],
      ['W X Y and Z.', '/ˈdʌbəljuː ɛks waɪ ænd ziː/', 'W X Y và Z.'],
      ['Now I know my ABCs,', '/naʊ aɪ noʊ maɪ eɪ biː siːz/', 'Giờ con biết bảng chữ cái,'],
      ['Next time won\'t you sing with me?', '/nɛkst taɪm woʊnt juː sɪŋ wɪð miː/', 'Lần sau hát cùng con nhé?'],
    ]
  },
];

const groupOrder = [...new Set(rawLessons.map(l => l.group))];
const playLessons =rawLessons.filter(l => l.group === 'Chơi đùa');
export const babyLessons = rawLessons.flatMap(l => l.group !== 'Chơi đùa' ? [l] : l === playLessons[0] ? [{
  id: 'play', group: 'Chơi đùa', title: 'Chơi đùa cùng bé',
  phrases: playLessons.flatMap(p => p.phrases),
  scene: playLessons.flatMap(p => p.scene),
  chunk: "Let's play!", meaning: 'Mình chơi nào!'
}] : []).sort((a, b) => groupOrder.indexOf(a.group) - groupOrder.indexOf(b.group));

export const babyBody = [
  { en: 'Head', ipa: '/hɛd/', vi: 'Đầu', emoji: '🙆' },
  { en: 'Hair', ipa: '/hɛr/', vi: 'Tóc', emoji: '💇' },
  { en: 'Face', ipa: '/feɪs/', vi: 'Khuôn mặt', emoji: '🙂' },
  { en: 'Eyes', ipa: '/aɪz/', vi: 'Mắt', emoji: '👀' },
  { en: 'Ears', ipa: '/ɪrz/', vi: 'Tai', emoji: '👂' },
  { en: 'Nose', ipa: '/noʊz/', vi: 'Mũi', emoji: '👃' },
  { en: 'Mouth', ipa: '/maʊθ/', vi: 'Miệng', emoji: '👄' },
  { en: 'Teeth', ipa: '/tiːθ/', vi: 'Răng', emoji: '🦷' },
  { en: 'Tongue', ipa: '/tʌŋ/', vi: 'Lưỡi', emoji: '👅' },
  { en: 'Cheeks', ipa: '/tʃiːks/', vi: 'Má', emoji: '😊' },
  { en: 'Neck', ipa: '/nɛk/', vi: 'Cổ', emoji: '🧣' },
  { en: 'Shoulders', ipa: '/ˈʃoʊldərz/', vi: 'Vai', emoji: '🤷' },
  { en: 'Arms', ipa: '/ɑːrmz/', vi: 'Cánh tay', emoji: '💪' },
  { en: 'Hands', ipa: '/hændz/', vi: 'Bàn tay', emoji: '👐' },
  { en: 'Fingers', ipa: '/ˈfɪŋɡərz/', vi: 'Ngón tay', emoji: '🖐️' },
  { en: 'Tummy', ipa: '/ˈtʌmi/', vi: 'Bụng', emoji: '🤰' },
  { en: 'Back', ipa: '/bæk/', vi: 'Lưng', emoji: '🔙' },
  { en: 'Bottom', ipa: '/ˈbɑːtəm/', vi: 'Mông', emoji: '🍑' },
  { en: 'Legs', ipa: '/lɛɡz/', vi: 'Chân', emoji: '🦵' },
  { en: 'Knees', ipa: '/niːz/', vi: 'Đầu gối', emoji: '🧎' },
  { en: 'Feet', ipa: '/fiːt/', vi: 'Bàn chân', emoji: '🦶' },
  { en: 'Toes', ipa: '/toʊz/', vi: 'Ngón chân', emoji: '👣' }
];

export const babyGroups = [...new Set(babyLessons.map(l => l.group))];
export const babyVoiceTexts = [
  ...babyLessons.flatMap(l => [...l.phrases.map(p => p[0]), ...l.scene.map(s => s[1])]),
  ...babyColors.map(c => c.en),
  ...babyItems.flatMap(i => [i.en, i.sentence[0]]),
  ...babyBody.map(b => b.en),
  ...babySongs.flatMap(s => s.lines.map(l => l[0]))
];

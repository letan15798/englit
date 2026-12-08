import { extraLessons } from './extra-lessons.js';

export const lessons = [
  ['Quán cà phê', ['latte|cà phê sữa', 'iced|có đá', 'to go|mang đi'], [
    ['What can I get for you?', 'I would like a latte, please.', 'Tôi muốn một ly latte.'],
    ['Hot or iced?', 'Iced, please.', 'Cho tôi loại có đá.'],
    ['For here or to go?', 'To go, please.', 'Cho tôi mang đi.']
  ], 'How do you usually order your coffee?'],
  ['Yêu cầu hệ thống và khách hàng', ['requirement|yêu cầu', 'feature|tính năng', 'acceptance criteria|tiêu chí nghiệm thu'], [
    ['Which feature should we build first?', 'The search feature is our top priority.', 'Tính năng tìm kiếm là ưu tiên hàng đầu của chúng tôi.'],
    ['What must the system do?', 'It must let users search by product name.', 'Hệ thống phải cho phép người dùng tìm theo tên sản phẩm.'],
    ['How will we know the feature is ready?', 'We will test it against the acceptance criteria.', 'Chúng tôi sẽ kiểm thử tính năng theo các tiêu chí nghiệm thu.']
  ], 'How would you clarify an unclear requirement with a client?'],
  ['Du lịch và làm thủ tục sân bay', ['passport|hộ chiếu', 'checked bag|kiện hành lý ký gửi', 'aisle seat|ghế cạnh lối đi'], [
    ['May I see your passport, please?', 'Sure, here is my passport.', 'Vâng, hộ chiếu của tôi đây.'],
    ['Are you checking any bags?', 'Yes, I have one bag to check.', 'Vâng, tôi có một kiện hành lý cần ký gửi.'],
    ['Do you have a seat preference?', 'An aisle seat, please.', 'Cho tôi ghế cạnh lối đi.']
  ], 'How do you prepare for check-in before an international flight?'],
  ['Họp công việc', ['update|cập nhật', 'blocker|vướng mắc', 'deadline|hạn chót'], [
    ['What did you finish yesterday?', 'I finished the first draft.', 'Tôi đã hoàn thành bản nháp đầu tiên.'],
    ['What are you working on today?', 'I am reviewing the feedback.', 'Tôi đang xem lại phản hồi.'],
    ['Do you have any blockers?', 'I am waiting for approval.', 'Tôi đang chờ phê duyệt.']
  ], 'How would you explain a delay to your team?'],
  ['Phỏng vấn', ['experience|kinh nghiệm', 'strength|điểm mạnh', 'role|vị trí'], [
    ['Tell me about yourself.', 'I have experience working with cross-functional teams.', 'Tôi có kinh nghiệm làm việc với các nhóm đa chức năng.'],
    ['What is one of your strengths?', 'My main strength is problem-solving.', 'Điểm mạnh chính của tôi là giải quyết vấn đề.'],
    ['Why are you interested in this role?', 'I want to grow in this role.', 'Tôi muốn phát triển trong vị trí này.']
  ], 'Tell me about a project you are proud of.']
];

export const cards = [
  [
    ['latte', '/ˈlɑː.teɪ/', 'cà phê sữa', 'Could I get a latte, please?', 'Cho tôi một ly latte được không?'],
    ['iced', '/aɪst/', 'có đá', 'I’d like an iced coffee.', 'Tôi muốn một ly cà phê đá.'],
    ['to go', '/tə ˈɡoʊ/', 'mang đi', 'Can I get that to go?', 'Cho tôi món đó mang đi được không?'],
    ['oat milk', '/ˈoʊt mɪlk/', 'sữa yến mạch', 'Do you have oat milk?', 'Ở đây có sữa yến mạch không?'],
    ['decaf', '/ˈdiː.kæf/', 'ít hoặc không có caffeine', 'Can you make it decaf?', 'Bạn có thể pha cho tôi loại đã khử caffeine không?']
  ],
  [
    ['requirement', '/rɪˈkwaɪr.mənt/', 'yêu cầu', 'Could you clarify this requirement?', 'Bạn có thể làm rõ yêu cầu này không?'],
    ['feature', '/ˈfiː.tʃɚ/', 'tính năng', 'The search feature should work on mobile.', 'Tính năng tìm kiếm cần hoạt động trên điện thoại.'],
    ['scope', '/skoʊp/', 'phạm vi công việc', 'Is this change within the scope of the project?', 'Thay đổi này có nằm trong phạm vi dự án không?'],
    ['top priority', '/tɑːp praɪˈɔːr.ə.ti/', 'ưu tiên hàng đầu', 'Protecting customer data is our top priority.', 'Bảo vệ dữ liệu khách hàng là ưu tiên hàng đầu của chúng ta.'],
    ['acceptance criteria', '/əkˈsep.təns kraɪˈtɪr.i.ə/', 'tiêu chí nghiệm thu', 'Let’s agree on the acceptance criteria before we start.', 'Hãy thống nhất các tiêu chí nghiệm thu trước khi bắt đầu.']
  ],
  [
    ['passport', '/ˈpæs.pɔːrt/', 'hộ chiếu', 'Please have your passport ready.', 'Vui lòng chuẩn bị sẵn hộ chiếu.'],
    ['check in', '/ˌtʃek ˈɪn/', 'làm thủ tục cho chuyến bay', 'Can I check in for my flight here?', 'Tôi có thể làm thủ tục cho chuyến bay ở đây không?'],
    ['checked bag', '/tʃekt bæɡ/', 'kiện hành lý ký gửi', 'Does my ticket include a checked bag?', 'Vé của tôi có bao gồm một kiện hành lý ký gửi không?'],
    ['aisle seat', '/aɪl siːt/', 'ghế cạnh lối đi', 'Could I have an aisle seat?', 'Tôi có thể ngồi ghế cạnh lối đi được không?'],
    ['boarding pass', '/ˈbɔːr.dɪŋ pæs/', 'thẻ lên máy bay', 'Could you print my boarding pass, please?', 'Bạn có thể in thẻ lên máy bay giúp tôi được không?']
  ],
  [
    ['update', '/ˈʌp.deɪt/', 'thông tin cập nhật', 'Here’s a quick update on the project.', 'Đây là phần cập nhật nhanh về dự án.'],
    ['blocker', '/ˈblɑː.kɚ/', 'vướng mắc cản tiến độ', 'We have one blocker to resolve today.', 'Hôm nay chúng ta có một vướng mắc cần giải quyết.'],
    ['deadline', '/ˈded.laɪn/', 'hạn chót', 'We can still meet the deadline.', 'Chúng ta vẫn có thể hoàn thành đúng hạn.'],
    ['clarify', '/ˈkler.ə.faɪ/', 'làm rõ', 'Could you clarify that requirement?', 'Bạn có thể làm rõ yêu cầu đó không?'],
    ['follow up', '/ˌfɑː.loʊ ˈʌp/', 'trao đổi tiếp để làm rõ', 'I’ll follow up with the client this afternoon.', 'Chiều nay tôi sẽ trao đổi tiếp với khách hàng.']
  ],
  [
    ['experience', '/ɪkˈspɪr.i.əns/', 'kinh nghiệm', 'I have three years of experience.', 'Tôi có ba năm kinh nghiệm.'],
    ['strength', '/streŋθ/', 'điểm mạnh', 'Communication is my biggest strength.', 'Giao tiếp là điểm mạnh lớn nhất của tôi.'],
    ['role', '/roʊl/', 'vị trí, vai trò', 'I’m interested in this role.', 'Tôi quan tâm đến vị trí này.'],
    ['challenge', '/ˈtʃæl.ɪndʒ/', 'thử thách', 'Tell me about a challenge you faced.', 'Hãy kể về một thử thách bạn từng gặp.'],
    ['achievement', '/əˈtʃiːv.mənt/', 'thành tích', 'What is your proudest achievement?', 'Bạn tự hào nhất về thành tích nào?']
  ]
];
for (const [name, words, lines, discussion] of extraLessons) {
  lessons.push([name, [], lines, discussion]);
  const translations = new Map(lines.map(([, answer, translation]) => [answer, translation]));
  cards.push(words.map(card => [...card, translations.get(card[3])]));
}

export const branchPrompts = {
  drinkTemperature: 'Would you like that hot or iced?',
  drinkSize: 'What size would you like?',
  takeaway: 'For here or to go?',
  example: 'Can you give me an example?',
  reason: 'Why do you think that?'
};

export const voicePreview = 'Hello! What would you like to practice today?';
export const sampleTexts = new Set([
  ...cards.flatMap(group => group.flatMap(([word, , , example]) => [word, example])),
  ...lessons.flatMap(([, , lines, discussion]) => [discussion, ...lines.flatMap(([question, answer]) => [question, answer])]),
  ...Object.values(branchPrompts),
  'Can you give a specific example?',
  'What would you do differently next time?',
  voicePreview
].filter(Boolean));

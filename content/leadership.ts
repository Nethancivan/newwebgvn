export const leadershipProfiles = [
  {
    id: 'hoang-phuong-thao',
    name: 'ThS. Hoàng Phương Thảo',
    role: 'Senior Intercultural Communications Strategist',
    quote: 'Truyền thông văn hóa không chỉ lan tỏa giá trị, mà còn kiến tạo sự thấu hiểu giữa các nền văn hóa, thế hệ và cộng đồng.',
    position: '50% 42%',
  },
  {
    id: 'van-hong-thien',
    name: 'Văn Hồng Thiên',
    role: 'Founder & CEO',
    quote: 'Người trẻ cần hiểu giá trị của di sản, bởi chính họ sẽ là những người gìn giữ và tiếp nối di sản trong tương lai.',
    position: '50% 40%',
  },
  {
    id: 'bui-thi-ngoc-thoa',
    name: 'Bùi Thị Ngọc Thoa',
    role: 'Project Supervisor & PR Communications Executive',
    quote: 'Giữ lửa hôm qua để soi sáng hôm nay, để di sản tiếp tục sống và mở lối cho ngày mai.',
    position: '50% 42%',
  },
];

export type LeadershipProfile = (typeof leadershipProfiles)[number];

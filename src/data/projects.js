import img14 from '../images/14.png';
import imgLogin from '../images/login.png';

export const projects = [
  { id: 1, 
    title: 'Hệ thống nhà kho tự động hóa',
    tags: ['IoT', 'Arduino', 'C/C++'],
    description: 'Hệ thống tự động nâng hạ hàng theo mực nước, phân loại màu sắc và thông gió theo cảm biến nhiệt độ, khí gas.',
    image: img14,
    imageAlt: '',
  },

  { id: 2, 
    title: 'Mô hình phân loại bệnh trên lá lúa',
    tags: ['Machine Learning', 'Python'],
    description: 'Hệ thống học máy nhận diện và phân loại bệnh trên lá lúa, triển khai đối chứng 4 mô hình cơ sở: SVM, Random Forest, KNN và K-Means.',
    image: img14,
    imageAlt: '', 
  },

  { id: 3, 
    title: 'YANA - Người bạn ảo hỗ trợ tinh thần',
    tags: ['web', 'AI', 'AR'],
    description: 'Hệ thống hỗ trợ sức khỏe tinh thần tích hợp công nghệ thực tế tăng cường nền web (WebAR) để mô phỏng nhân vật trong không gian thực, vận hành bởi lõi AI tương tác và phân tích cảm xúc theo thời gian thực.',
    image: img14,
    imageAlt: '', 
  },

  { id: 4, 
    title: 'Phát triền Game Asteroid',
    tags: ['OOP', 'C/C++'],
    description: 'Phát triển và tinh trỉnh lại môi trường vật lý của game, bổ xung các trạng thái game.',
    image: img14,
    imageAlt: '',
  },

  {
    id: 5,
    title: 'Finance Planner - Quản lý tài chính cá nhân',
    tags: ['Web', 'Next.js', 'Prisma'],
    description:
      'Ứng dụng web full-stack quản lý chi tiêu cá nhân và chia tiền nhóm, cảnh báo ngân sách theo danh mục, biểu đồ xu hướng chi tiêu và hiệu ứng đăng nhập 3D Three.js.',
    image: imgLogin,
    imageAlt: 'Giao diện ứng dụng quản lý tài chính cá nhân và chia tiền nhóm Finance Planner',
  },

  // mẫu 
  // { id: , 
  //   title: '',
  //   tags: [],
  //   description: '',
  //   image: '/images/14.png',
  //   imageAlt: '',
  // },
];
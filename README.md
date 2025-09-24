# Workspace Monorepo

Một project monorepo hiện đại được xây dựng với Turborepo, Remix (React Router v7), Tailwind CSS và Shadcn/ui.

## 🚀 Tính năng

- **Monorepo**: Quản lý dự án với Turborepo
- **Framework**: Remix với React Router v7
- **UI Components**: Shadcn/ui với theme mặc định
- **Styling**: Tailwind CSS với dark/light mode
- **TypeScript**: Hỗ trợ TypeScript đầy đủ
- **Modern UI**: Giao diện hiện đại với gradient và backdrop blur

## 📁 Cấu trúc dự án

```
workspace-monorepo/
├── apps/
│   └── web/                    # Remix application
│       ├── app/
│       │   ├── components/     # UI components
│       │   │   ├── ui/         # Shadcn/ui components
│       │   │   ├── theme-provider.tsx
│       │   │   └── theme-toggle.tsx
│       │   ├── lib/            # Utility functions
│       │   ├── routes/         # Remix routes
│       │   │   ├── _index.tsx  # Home page
│       │   │   └── workspace.tsx # Workspace page
│       │   ├── globals.css     # Global styles
│       │   └── root.tsx        # Root component
│       ├── package.json
│       ├── tailwind.config.ts
│       ├── remix.config.js
│       └── vite.config.ts
├── package.json                # Root package.json
├── turbo.json                  # Turborepo configuration
└── README.md
```

## 🛠️ Cài đặt và chạy

### Yêu cầu hệ thống

- Node.js >= 18.0.0
- npm >= 10.2.4

### Cài đặt dependencies

```bash
# Cài đặt dependencies cho toàn bộ monorepo
npm install
```

### Chạy development server

```bash
# Chạy tất cả apps trong development mode
npm run dev

# Hoặc chạy chỉ web app
cd apps/web
npm run dev
```

### Build production

```bash
# Build tất cả apps
npm run build

# Hoặc build chỉ web app
cd apps/web
npm run build
```

### Linting và Formatting

```bash
# Lint tất cả apps
npm run lint

# Format code
npm run format
```

## 🎨 UI Components

Dự án sử dụng Shadcn/ui với các components sau:

- **Button**: Nút bấm với nhiều variants
- **Card**: Card container với header, content, footer
- **Input**: Input field với styling đẹp
- **Label**: Label cho form elements

## 🌙 Dark/Light Mode

Dự án hỗ trợ dark/light mode với:

- Theme provider sử dụng React Context
- Toggle button để chuyển đổi theme
- CSS variables cho colors
- System theme detection

## 📱 Responsive Design

- Mobile-first approach
- Responsive grid layout
- Adaptive typography
- Touch-friendly interactions

## 🚀 Deployment

### Vercel (Recommended)

1. Push code lên GitHub
2. Connect repository với Vercel
3. Vercel sẽ tự động detect Remix app và deploy

### Manual Build

```bash
# Build production
npm run build

# Start production server
cd apps/web
npm start
```

## 🛠️ Development

### Thêm UI Component mới

1. Sử dụng Shadcn/ui CLI:
```bash
cd apps/web
npx shadcn-ui@latest add [component-name]
```

2. Hoặc tạo component thủ công trong `app/components/ui/`

### Thêm route mới

1. Tạo file mới trong `app/routes/`
2. Export default component
3. Route sẽ tự động được tạo

### Customize theme

1. Chỉnh sửa CSS variables trong `app/globals.css`
2. Cập nhật `tailwind.config.ts` nếu cần
3. Thêm custom colors hoặc spacing

## 📚 Tài liệu tham khảo

- [Remix Documentation](https://remix.run/docs)
- [Turborepo Documentation](https://turbo.build/repo/docs)
- [Shadcn/ui Documentation](https://ui.shadcn.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🤝 Contributing

1. Fork repository
2. Tạo feature branch
3. Commit changes
4. Push to branch
5. Tạo Pull Request

## 📄 License

MIT License
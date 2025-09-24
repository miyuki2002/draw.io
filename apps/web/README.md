# Web App

Remix application với React Router v7, Tailwind CSS và Shadcn/ui.

## 🚀 Quick Start

```bash
# Cài đặt dependencies
npm install

# Chạy development server
npm run dev

# Build production
npm run build

# Start production server
npm start
```

## 📁 Cấu trúc

```
app/
├── components/          # React components
│   ├── ui/             # Shadcn/ui components
│   ├── theme-provider.tsx
│   └── theme-toggle.tsx
├── lib/                # Utility functions
├── routes/             # Remix routes
│   ├── _index.tsx      # Home page
│   └── workspace.tsx   # Workspace page
├── globals.css         # Global styles
└── root.tsx           # Root component
```

## 🎨 Features

- **Modern UI**: Sử dụng Shadcn/ui components
- **Dark/Light Mode**: Theme switching
- **Responsive**: Mobile-first design
- **TypeScript**: Full TypeScript support
- **Form Handling**: Remix form actions
- **Validation**: Client và server-side validation

## 🛠️ Development

### Thêm component mới

```bash
# Sử dụng Shadcn/ui CLI
npx shadcn-ui@latest add [component-name]
```

### Thêm route mới

Tạo file mới trong `app/routes/` với export default component.

### Customize styling

Chỉnh sửa `tailwind.config.ts` và `app/globals.css` để customize theme.
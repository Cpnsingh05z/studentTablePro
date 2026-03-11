# 📚 Students Management System

Complete React.js frontend application for managing students with full CRUD operations.

## ✨ Features

- ➕ **Add Student** - Form with validation (Name, Email, Age)
- 👀 **View Students** - Table with search functionality
- ✏️ **Edit Student** - Pre-filled form with same validations
- 🗑️ **Delete Student** - Confirmation dialog
- 🔍 **Search** - Filter students by name, email, or age
- 📥 **Excel Download** - Download filtered or all data
- ⏳ **Loading States** - Simulated loading for better UX
- 📱 **Responsive Design** - Works on all devices

## 🚀 Quick Start

1. Clone the repository:
```bash
git clone <repository-url>
cd studnetTableProject
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
# or
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🛠️ Technologies Used

- **React.js 18** - Frontend framework
- **XLSX library** - Excel export functionality
- **CSS3** - Modern styling with Google Material Design
- **Local state management** - No backend required

## 📋 Validation Rules

- **Name**: Required, minimum 2 characters
- **Email**: Required, valid email format
- **Age**: Required, number between 1-150

## 🎯 Assignment Requirements ✅

- [x] Student List with Name, Email, Age, Actions columns
- [x] Add Student form with validation (all fields mandatory)
- [x] Edit Student with pre-filled data and same validations
- [x] Delete Student with confirmation dialog
- [x] Simulated loading states
- [x] Excel download for filtered/full data
- [x] Frontend only (no backend required)
- [x] All CRUD operations using in-memory state

## 📁 Project Structure

```
src/
├── components/
│   ├── StudentForm.js      # Add/Edit form with validation
│   ├── StudentTable.js     # Table with search & Excel export
│   └── ConfirmDialog.js    # Delete confirmation modal
├── styles/
│   └── App.css            # Complete Google-style styling
├── App.js                 # Main component with state management
└── index.js              # React app entry point
```

## 🎨 Design Features

- **Google Material Design** inspired UI
- **Clean & Modern** interface
- **Responsive** design for all devices
- **Smooth animations** and transitions
- **Professional** color scheme

## 📱 Screenshots

The application features a clean, Google-inspired design with:
- Blue header with white text
- Clean white cards with subtle shadows
- Pill-shaped buttons and search input
- Responsive table with hover effects
- Modal dialogs for confirmations

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests

## 📝 Notes

- All data is stored in browser memory (in-memory state)
- Page refresh will reset data to initial 3 students
- No backend or database required
- Excel export works for both filtered and full data

Perfect for frontend development practice! 🎉
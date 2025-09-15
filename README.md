# React Clean Architecture Project

A React application built with TypeScript, Vite, and Clean Architecture principles.

## 🏗️ Architecture Overview

This project follows Clean Architecture principles with a clear separation of concerns:

```
src/
├── domain/           # Business logic layer
│   ├── entities/     # Core business entities
│   ├── repositories/ # Repository interfaces
│   └── usecases/    # Business use cases
├── infrastructure/   # External concerns layer
│   ├── api/         # API implementations
│   ├── storage/     # Local storage, etc.
│   └── services/    # External services
├── presentation/     # UI layer
│   ├── components/  # UI components
│   │   ├── shared/  # Reusable components
│   │   └── pages/   # Page-specific components
│   ├── pages/       # Page-level components
│   ├── hooks/       # Custom React hooks
│   ├── layout/      # Layout components for nested routing
│   ├── routes/      # Router configuration with nested routes
│   └── utils/       # Presentation utilities
└── shared/          # Shared resources
    ├── types/       # Common TypeScript types
    ├── constants/   # Application constants
    └── utils/       # Shared utilities
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd react-clean-arch
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📁 Project Structure

### Domain Layer (`src/domain/`)

The domain layer contains the core business logic and is independent of external concerns.

- **Entities**: Core business objects (e.g., `User.ts`)
- **Repositories**: Interfaces defining data access contracts
- **Use Cases**: Business logic implementation

### Infrastructure Layer (`src/infrastructure/`)

The infrastructure layer handles external concerns like APIs, databases, and third-party services.

- **API**: HTTP client implementations
- **Storage**: Local storage, session storage implementations
- **Services**: External service integrations

### Presentation Layer (`src/presentation/`)

The presentation layer contains all UI-related code.

- **Components**: UI components organized by scope
  - **Shared**: Reusable components (Button, Input, Card, etc.)
  - **Pages**: Page-specific components (UserCard, UserForm, etc.)
- **Pages**: Page-level components (content only)
- **Hooks**: Custom React hooks
- **Layout**: Layout components for nested routing
- **Routes**: Router configuration with nested routes
- **Utils**: Presentation-specific utilities

### Shared Layer (`src/shared/`)

The shared layer contains code that can be used across all layers.

- **Types**: Common TypeScript interfaces and types
- **Constants**: Application-wide constants
- **Utils**: Shared utility functions

## 🎯 Features

- **User Management**: CRUD operations for users
- **Clean Architecture**: Clear separation of concerns
- **TypeScript**: Full type safety
- **React Router**: Client-side routing with navigation
- **Tailwind CSS**: Utility-first CSS framework
- **Layout-Based Routing**: Nested routing with layout components
- **Lazy Loading**: Dynamic imports for better performance
- **Responsive Design**: Mobile-friendly UI
- **Error Handling**: Comprehensive error management
- **Loading States**: User-friendly loading indicators

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## 🧭 Navigation

The application includes the following routes:

- `/` - Home page with project overview
- `/users` - User management page with CRUD operations
- `/about` - About page with Clean Architecture information
- `/*` - 404 Not Found page

## 🏛️ Clean Architecture Principles

### Dependency Rule

The dependency rule states that source code dependencies can only point inward. Inner layers have no knowledge of outer layers.

```
Presentation → Domain ← Infrastructure
```

### Benefits

1. **Testability**: Business logic can be tested independently
2. **Independence**: Framework and database independence
3. **Maintainability**: Clear separation makes code easier to maintain
4. **Scalability**: Easy to add new features without affecting existing code

## 🎨 Layout-Based Routing

The application uses React Router's nested routing with layout components, providing better performance and cleaner code structure:

### Available Layouts

- **`DefaultLayout`**: Standard layout with navigation and footer
- **`MinimalLayout`**: Minimal layout without navigation and footer
- **`NavigationLayout`**: Layout with navigation but no footer
- **`FooterLayout`**: Layout with footer but no navigation
- **`FullWidthLayout`**: Full-width layout
- **`CenteredLayout`**: Centered layout for forms and modals

### Router Structure

```typescript
// Lazy loaded routes with Suspense
<Suspense fallback={<PageLoader />}>
  <Routes>
    {/* Default Layout Routes */}
    <Route path="/" element={<DefaultLayout />}>
      <Route index element={<HomePage />} />
      <Route path="users" element={<UsersPage />} />
      <Route path="about" element={<AboutPage />} />
    </Route>

    {/* Minimal Layout Routes */}
    <Route path="/" element={<MinimalLayout />}>
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
</Suspense>
```

### Lazy Loading 

```typescript
const HomePage = lazy(()=> import('../pages/HomePage'))
// ... more routes
```

### Benefits

- **Performance**: Layout components are rendered once and reused
- **Clean Code**: Pages focus only on content, not layout logic
- **Flexibility**: Easy to change layouts for groups of routes
- **Maintainability**: Layout logic is centralized
- **Bundle Optimization**: Lazy loading reduces initial bundle size
- **Loading States**: Smooth loading experience with Suspense

## 📝 Example Usage

### Creating a New Feature

1. **Define the Entity** (`src/domain/entities/`):
```typescript
export interface Product {
  id: string;
  name: string;
  price: number;
}
```

2. **Create Repository Interface** (`src/domain/repositories/`):
```typescript
export interface ProductRepository {
  getAll(): Promise<Product[]>;
  getById(id: string): Promise<Product | null>;
}
```

3. **Implement Use Case** (`src/domain/usecases/`):
```typescript
export class ProductUseCase {
  constructor(private productRepository: ProductRepository) {}
  
  async getAllProducts(): Promise<Product[]> {
    return this.productRepository.getAll();
  }
}
```

4. **Create Infrastructure Implementation** (`src/infrastructure/api/`):
```typescript
export class ProductApi implements ProductRepository {
  async getAll(): Promise<Product[]> {
    // API implementation
  }
}
```

5. **Build UI Components** (`src/presentation/`):
```typescript
// Shared components (reusable)
export const ProductCard: React.FC = () => {
  return <Card>...</Card>;
};

// Page-specific components
export const ProductForm: React.FC = () => {
  return <form>...</form>;
};

// Page component
export const ProductsPage: React.FC = () => {
  return <div>...</div>;
};
```

### Component Organization

**Shared Components** (`src/presentation/components/shared/`):
- Reusable across multiple pages
- Generic and configurable
- Examples: Button, Input, Card, LoadingSpinner

**Page-Specific Components** (`src/presentation/components/pages/`):
- Used only by specific pages
- Contain business logic for that page
- Examples: UserCard, UserForm, UserList

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes following Clean Architecture principles
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you have any questions or need help, please open an issue on GitHub.

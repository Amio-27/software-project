# E-Commerce Website with Design Patterns

একটি simple e-commerce website যেখানে **Factory Pattern** এবং **State Pattern** implement করা হয়েছে।

## Design Patterns Used

### 1. **Factory Pattern** 🏭
Factory Pattern ব্যবহার করে different types of cards/components create করা হয়েছে।

**Implementation:**
- `CardFactory` class যা তিন ধরনের card তৈরি করে:
  - `ProductCard` - Homepage-এ product display করার জন্য
  - `StatCard` - Dashboard-এ statistics দেখানোর জন্য  
  - `TableRowCard` - Dashboard table rows তৈরির জন্য

**Code Example:**
```javascript
class CardFactory {
    static createCard(type, data) {
        switch(type) {
            case 'product':
                return new ProductCard(data);
            case 'stat':
                return new StatCard(data);
            case 'table-row':
                return new TableRowCard(data);
        }
    }
}
```

**Benefits:**
- Single responsibility: প্রতিটি card type এর জন্য আলাদা class
- Easy to extend: নতুন card type সহজে add করা যায়
- Centralized object creation

### 2. **State Pattern** 🔄
Application এর বিভিন্ন states (Loading, Loaded, Error) manage করার জন্য State Pattern ব্যবহার করা হয়েছে।

**Implementation:**
- `AppState` class যা current state track করে
- তিনটি state classes:
  - `LoadingState` - Data load হচ্ছে
  - `LoadedState` - Data load হয়ে গেছে
  - `ErrorState` - Error হয়েছে

**Code Example:**
```javascript
class AppState {
    constructor() {
        this.currentState = new LoadingState();
    }
    
    setState(state) {
        this.currentState = state;
    }
    
    render(container, content) {
        this.currentState.render(container, content);
    }
}
```

**Benefits:**
- Clear state management
- Easy to add new states
- Predictable UI behavior

## Architecture

```
├── index.html          # Homepage
├── dashboard.html      # Dashboard page
├── style.css          # Styling
├── script.js          # Logic with Design Patterns
└── README.md          # Documentation
```

## Features

✅ Product listing with loading states  
✅ Dashboard with statistics  
✅ Navigation bar  
✅ FakeStore API integration  
✅ Responsive design  
✅ Error handling  

## How to Run

```bash
python3 -m http.server 8000
```

Then open: `http://localhost:8000`

## Design Pattern Benefits

1. **Maintainability**: Code organized এবং readable
2. **Scalability**: নতুন features সহজে add করা যায়
3. **Testability**: প্রতিটি component আলাদাভাবে test করা যায়
4. **Reusability**: Factory pattern দিয়ে same type এর multiple objects create করা যায়

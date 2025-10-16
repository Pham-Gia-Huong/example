# 📚 PHONE BOOK - STEP-BY-STEP IMPLEMENTATION ROADMAP

Hướng dẫn chi tiết để code Phone Book từ đầu theo đúng thứ tự.

---

## **🎯 REQUIREMENTS**

```
✅ Form với 3 inputs: First Name, Last Name, Phone
✅ Submit để thêm contact vào list
✅ Hiển thị contacts dạng table với 3 columns
✅ Sort contacts theo Last Name (alphabetically)
✅ Validation: không thêm nếu có field empty
✅ Reset form sau khi add
✅ DRY - Don't Repeat Yourself
✅ Type-safe với TypeScript
```

---

## **📐 ROADMAP TỔNG QUÁT**

```
PHASE 1: FOUNDATION (Types & Constants)
   ↓
PHASE 2: STATE SETUP
   ↓
PHASE 3: UI SKELETON
   ↓
PHASE 4: LOGIC & HANDLERS
   ↓
PHASE 5: STYLING
   ↓
PHASE 6: POLISH & TEST
```

---

# **🚀 PHASE 1: FOUNDATION (10 phút)**

## **STEP 1.1: Tạo files cơ bản**

```bash
src/pages/PhoneBook/
├── PhoneBook.tsx
└── PhoneBook.scss
```

## **STEP 1.2: Setup imports & component shell**

```typescript
import React, { useState, useMemo } from 'react';
import './PhoneBook.scss';

const PhoneBook = () => {
  return (
    <div className="phone-book">
      <h1>Phone Book</h1>
    </div>
  );
};

export default PhoneBook;
```

**✅ TEST:** Chạy app, xem có hiện "Phone Book" không?

---

## **STEP 1.3: Define Types**

**Tư duy:** "Tôi cần lưu trữ dữ liệu gì?"

```typescript
// ============ TYPES ============
type Contact = {
  id: string;          // Unique identifier
  firstName: string;   // Tên
  lastName: string;    // Họ
  phone: string;       // SĐT
};

type FormData = Omit<Contact, 'id'>;  // ✅ DRY - Không duplicate
```

**Giải thích:**
- `Contact`: Cấu trúc 1 contact hoàn chỉnh
- `FormData`: Giống Contact nhưng không có `id` (id tạo khi submit)
- `Omit<Contact, 'id'>`: TypeScript utility, DRY!

---

## **STEP 1.4: Define Constants & Config**

**Tư duy:** "Giá trị nào cố định? Cấu trúc nào lặp lại?"

```typescript
// ============ CONSTANTS ============
const INITIAL_FORM_DATA: FormData = {
  firstName: '',
  lastName: '',
  phone: '',
};

// ✅ DRY - Config for form fields
const FORM_FIELDS = [
  { 
    id: 'firstName', 
    label: 'First Name', 
    type: 'text', 
    name: 'firstName' as keyof FormData,
    placeholder: 'Enter first name' 
  },
  { 
    id: 'lastName', 
    label: 'Last Name', 
    type: 'text', 
    name: 'lastName' as keyof FormData,
    placeholder: 'Enter last name' 
  },
  { 
    id: 'phone', 
    label: 'Phone Number', 
    type: 'tel', 
    name: 'phone' as keyof FormData,
    placeholder: 'Enter phone number' 
  },
] as const;

// ✅ DRY - Config for table columns
const TABLE_COLUMNS = [
  { key: 'firstName' as keyof Contact, label: 'First Name' },
  { key: 'lastName' as keyof Contact, label: 'Last Name' },
  { key: 'phone' as keyof Contact, label: 'Phone Number' },
] as const;
```

**Lợi ích:**
- Single source of truth
- Dễ thêm/xóa fields
- Type-safe với `as const`

**✅ TEST:** Code compile không lỗi?

---

# **🔧 PHASE 2: STATE SETUP (5 phút)**

## **STEP 2.1: Add State Variables**

**Tư duy:** "Tôi cần track những gì thay đổi?"

```typescript
const PhoneBook = () => {
  // ============ STATE ============
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA);
  const [contacts, setContacts] = useState<Contact[]>([]);

  return (/* ... */);
};
```

**State explanation:**
- `formData`: Lưu giá trị inputs (controlled components)
- `contacts`: Lưu danh sách contacts đã add

---

## **STEP 2.2: Add Derived State (Sort Logic)**

**Tư duy:** "Dữ liệu nào được tính từ state?"

```typescript
const PhoneBook = () => {
  // ... existing state ...

  // ============ DERIVED STATE ============
  // Sort contacts by last name (alphabetically)
  const sortedContacts = useMemo(() => {
    return [...contacts].sort((a, b) => 
      a.lastName.toLowerCase().localeCompare(b.lastName.toLowerCase())
    );
  }, [contacts]);

  return (/* ... */);
};
```

**Giải thích:**
- `useMemo`: Optimize, chỉ re-compute khi `contacts` thay đổi
- `[...contacts]`: Tạo copy để không mutate original
- `toLowerCase()`: Sort case-insensitive
- `localeCompare()`: So sánh alphabetically

**✅ TEST:** Code compile không lỗi?

---

# **🎨 PHASE 3: UI SKELETON (15 phút)**

## **STEP 3.1: Add Form UI (Dynamic với config)**

**Tư duy:** "Form nhìn như thế nào?"

```typescript
return (
  <div className="phone-book">
    <h1>Phone Book</h1>

    {/* Form Section */}
    <section className="form-section">
      <h2>Add New Contact</h2>
      
      <form className="contact-form">
        {FORM_FIELDS.map(field => (
          <div key={field.id} className="form-group">
            <label htmlFor={field.id}>{field.label}</label>
            <input
              id={field.id}
              type={field.type}
              name={field.name}
              value={formData[field.name]}
              placeholder={field.placeholder}
            />
          </div>
        ))}

        <button type="submit" className="btn-submit">
          Add Contact
        </button>
      </form>
    </section>
  </div>
);
```

**Key points:**
- ✅ Map qua `FORM_FIELDS` config
- ✅ `key={field.id}` cho React optimization
- ✅ `value={formData[field.name]}` controlled component
- ✅ Chưa có `onChange` và `onSubmit` (sẽ thêm sau)

**✅ TEST:** Xem có 3 inputs hiển thị không?

---

## **STEP 3.2: Add Table UI (Dynamic với config)**

**Tư duy:** "Table hiển thị dữ liệu thế nào?"

```typescript
{/* Contacts Table Section */}
<section className="contacts-section">
  <h2>Contacts ({sortedContacts.length})</h2>

  {sortedContacts.length === 0 ? (
    <p className="no-contacts">No contacts yet. Add your first contact above!</p>
  ) : (
    <table className="contacts-table">
      <thead>
        <tr>
          {TABLE_COLUMNS.map(column => (
            <th key={column.key}>{column.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sortedContacts.map(contact => (
          <tr key={contact.id}>
            {TABLE_COLUMNS.map(column => (
              <td key={column.key}>{contact[column.key]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )}
</section>
```

**Key points:**
- ✅ Conditional rendering: empty state vs table
- ✅ Headers map qua `TABLE_COLUMNS`
- ✅ Cells map qua `TABLE_COLUMNS`
- ✅ Nested map: contacts x columns
- ✅ Proper keys: `contact.id` và `column.key`

**✅ TEST:** Table hiển thị (dù chưa có data)

---

# **⚙️ PHASE 4: LOGIC & HANDLERS (20 phút)**

## **STEP 4.1: Helper Functions**

**Tư duy:** "Logic nào lặp lại? Extract thành helper!"

```typescript
// ============ HELPERS ============
const trimFormData = (data: FormData): FormData => {
  return Object.entries(data).reduce((acc, [key, value]) => ({
    ...acc,
    [key]: value.trim()
  }), {} as FormData);
};

const isFormValid = (): boolean => {
  return Object.values(formData).every(value => value.trim() !== '');
};
```

**Giải thích:**

**`trimFormData`:**
- Input: `{ firstName: "  John  ", lastName: "Doe", phone: "123" }`
- Output: `{ firstName: "John", lastName: "Doe", phone: "123" }`
- Dùng `Object.entries()` để iterate
- Dùng `reduce()` để build object mới
- ✅ DRY - Không lặp lại `.trim()` 3 lần!

**`isFormValid`:**
- Check TẤT CẢ fields có giá trị không
- Dùng `Object.values()` để get tất cả values
- Dùng `.every()` để check all
- ✅ DRY - Tự động scale khi thêm fields!

---

## **STEP 4.2: Input Change Handler**

**Tư duy:** "Khi user gõ vào input, cần làm gì?"

```typescript
// ============ EVENT HANDLERS ============
const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const { name, value } = e.target;
  setFormData(prev => ({
    ...prev,
    [name]: value
  }));
};
```

**Flow:**
1. Extract `name` và `value` từ event
2. Update state với spread operator (immutable)
3. Dynamic key `[name]` → handle tất cả inputs

**Gắn vào JSX:**

```typescript
<input
  name={field.name}
  value={formData[field.name]}
  onChange={handleInputChange}  // ✅ THÊM NÀY
/>
```

**✅ TEST:** Gõ vào input → value thay đổi?

---

## **STEP 4.3: Submit Handler**

**Tư duy:** "Khi user click submit, cần làm gì?"

```typescript
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();  // 1. Prevent page reload

  // 2. Validate
  if (!isFormValid()) {
    alert('Please fill in all fields');
    return;
  }

  // 3. Create new contact
  const newContact: Contact = {
    id: Date.now().toString(),
    ...trimFormData(formData),  // ✅ DRY - Use helper
  };

  // 4. Add to contacts
  setContacts(prev => [...prev, newContact]);

  // 5. Reset form
  setFormData(INITIAL_FORM_DATA);
};
```

**Flow chi tiết:**
```
User click Submit
   ↓
Prevent default (không reload page)
   ↓
Validate form
   ├─ Invalid → Show alert → Stop
   └─ Valid → Continue
       ↓
Create new contact (trim values + generate ID)
   ↓
Add to contacts array (immutable)
   ↓
Reset form về trống
```

**Gắn vào JSX:**

```typescript
<form onSubmit={handleSubmit}>  {/* ✅ THÊM NÀY */}
```

**✅ TEST:** 
- Nhập đủ → Submit → Thấy contact trong table
- Bỏ trống → Submit → Thấy alert

---

# **🎨 PHASE 5: STYLING (20 phút)**

## **STEP 5.1: Container Layout**

**Tư duy:** "Component nằm ở đâu trên page?"

```scss
.phone-book {
  max-width: 900px;
  margin: 0 auto;
  padding: 32px;

  h1 {
    font-size: 32px;
    font-weight: bold;
    margin-bottom: 32px;
    color: hsl(220, 20%, 20%);
    text-align: center;
  }
}
```

**✅ TEST:** Component căn giữa page?

---

## **STEP 5.2: Form Section Styles**

**Theo nguyên tắc: Layout → Appearance → Typography → States**

```scss
.form-section {
  // Layout
  background: hsl(0, 0%, 100%);
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 8px hsla(0, 0%, 0%, 0.1);
  margin-bottom: 32px;

  h2 {
    font-size: 20px;
    font-weight: 600;
    margin-bottom: 20px;
    color: hsl(220, 20%, 30%);
  }

  .contact-form {
    display: flex;
    gap: 16px;
    flex-wrap: wrap;
  }
}
```

---

## **STEP 5.3: Form Group & Input Styles**

```scss
.form-group {
  flex: 1;
  min-width: 200px;
  display: flex;
  flex-direction: column;
  gap: 8px;

  label {
    font-size: 14px;
    font-weight: 500;
    color: hsl(220, 20%, 40%);
  }

  input {
    // Layout
    padding: 10px 12px;
    
    // Appearance
    border: 2px solid hsl(220, 20%, 85%);
    border-radius: 8px;
    background: hsl(0, 0%, 100%);
    
    // Typography
    font-size: 16px;
    color: hsl(220, 20%, 20%);
    
    // States
    transition: all 0.2s;

    &:focus {
      outline: none;
      border-color: hsl(220, 90%, 60%);
      box-shadow: 0 0 0 3px hsla(220, 90%, 60%, 0.1);
    }
  }
}
```

**✅ TEST:** Inputs có border đẹp? Focus có hiệu ứng?

---

## **STEP 5.4: Button Styles**

```scss
.btn-submit {
  // Layout
  align-self: flex-end;
  padding: 10px 24px;
  min-width: 150px;
  
  // Appearance
  background: hsl(220, 90%, 60%);
  color: white;
  border: none;
  border-radius: 8px;
  
  // Typography
  font-size: 16px;
  font-weight: 600;
  
  // States
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: hsl(220, 90%, 55%);
    transform: translateY(-1px);
    box-shadow: 0 4px 12px hsla(220, 90%, 60%, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
}
```

**✅ TEST:** Button có hover effect?

---

## **STEP 5.5: Table Styles**

```scss
.contacts-section {
  background: hsl(0, 0%, 100%);
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 8px hsla(0, 0%, 0%, 0.1);

  .no-contacts {
    text-align: center;
    padding: 40px 20px;
    color: hsl(220, 20%, 50%);
  }

  .contacts-table {
    width: 100%;
    border-collapse: collapse;

    thead tr {
      background: hsl(220, 20%, 95%);

      th {
        padding: 12px 16px;
        text-align: left;
        font-size: 14px;
        font-weight: 600;
        color: hsl(220, 20%, 40%);
        text-transform: uppercase;
      }
    }

    tbody tr {
      border-bottom: 1px solid hsl(220, 20%, 90%);
      transition: background 0.2s;

      &:hover {
        background: hsl(220, 20%, 98%);
      }

      td {
        padding: 14px 16px;
        font-size: 15px;
        color: hsl(220, 20%, 30%);
      }
    }
  }
}
```

**✅ TEST:** Table có hover effect? Màu sắc hợp lý?

---

## **STEP 5.6: Responsive Design**

```scss
@media (max-width: 768px) {
  .phone-book {
    padding: 16px;

    .contact-form {
      flex-direction: column;

      .form-group {
        min-width: 100%;
      }

      .btn-submit {
        width: 100%;
      }
    }
  }
}
```

**✅ TEST:** Resize window → Layout responsive?

---

# **✨ PHASE 6: POLISH & VERIFICATION (10 phút)**

## **STEP 6.1: Code Review Checklist**

```typescript
// ✅ CHECKLIST - Tự kiểm tra:

// TYPES
□ Types defined?
□ Using TypeScript utilities (Omit, Pick...)?

// CONSTANTS
□ No magic values?
□ Config-driven approach?

// STATE
□ Immutable updates?
□ Proper initial values?

// HANDLERS
□ Event types correct?
□ Prevent default for form?
□ Validation before submit?

// RENDER
□ Proper keys in map?
□ Conditional rendering?
□ Semantic HTML?

// DRY
□ No repeated logic?
□ Helper functions extracted?
□ Config instead of hardcode?
```

---

## **STEP 6.2: Manual Testing**

```
TEST SCENARIO 1: Happy Path
1. Nhập First Name: "John"
2. Nhập Last Name: "Doe"
3. Nhập Phone: "123-456-7890"
4. Click "Add Contact"
5. ✅ Thấy contact trong table
6. ✅ Form được reset

TEST SCENARIO 2: Validation
1. Nhập First Name: "John"
2. Bỏ trống Last Name
3. Click "Add Contact"
4. ✅ Thấy alert "Please fill in all fields"
5. ✅ Contact không được add

TEST SCENARIO 3: Sorting
1. Add contact: First="Alice", Last="Nguyen"
2. Add contact: First="Bob", Last="Le"
3. Add contact: First="Charlie", Last="Tran"
4. ✅ Thấy thứ tự: Le → Nguyen → Tran

TEST SCENARIO 4: Whitespace Handling
1. Nhập "  John  " (có spaces)
2. Submit
3. ✅ Lưu thành "John" (đã trim)

TEST SCENARIO 5: Responsive
1. Resize browser xuống mobile size
2. ✅ Form thành 1 cột
3. ✅ Table vẫn đọc được
```

---

# **📋 CODE HOÀN CHỈNH - FINAL VERSION**

## **PhoneBook.tsx** (161 lines)

```typescript
import React, { useState, useMemo } from 'react';
import './PhoneBook.scss';

// ============ TYPES ============
type Contact = {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
};

type FormData = Omit<Contact, 'id'>;

// ============ CONSTANTS ============
const INITIAL_FORM_DATA: FormData = {
  firstName: '',
  lastName: '',
  phone: '',
};

const FORM_FIELDS = [
  { 
    id: 'firstName', 
    label: 'First Name', 
    type: 'text', 
    name: 'firstName' as keyof FormData,
    placeholder: 'Enter first name' 
  },
  { 
    id: 'lastName', 
    label: 'Last Name', 
    type: 'text', 
    name: 'lastName' as keyof FormData,
    placeholder: 'Enter last name' 
  },
  { 
    id: 'phone', 
    label: 'Phone Number', 
    type: 'tel', 
    name: 'phone' as keyof FormData,
    placeholder: 'Enter phone number' 
  },
] as const;

const TABLE_COLUMNS = [
  { key: 'firstName' as keyof Contact, label: 'First Name' },
  { key: 'lastName' as keyof Contact, label: 'Last Name' },
  { key: 'phone' as keyof Contact, label: 'Phone Number' },
] as const;

const PhoneBook = () => {
  // ============ STATE ============
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA);
  const [contacts, setContacts] = useState<Contact[]>([]);

  // ============ DERIVED STATE ============
  const sortedContacts = useMemo(() => {
    return [...contacts].sort((a, b) => 
      a.lastName.toLowerCase().localeCompare(b.lastName.toLowerCase())
    );
  }, [contacts]);

  // ============ HELPERS ============
  const trimFormData = (data: FormData): FormData => {
    return Object.entries(data).reduce((acc, [key, value]) => ({
      ...acc,
      [key]: value.trim()
    }), {} as FormData);
  };

  const isFormValid = (): boolean => {
    return Object.values(formData).every(value => value.trim() !== '');
  };

  // ============ EVENT HANDLERS ============
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isFormValid()) {
      alert('Please fill in all fields');
      return;
    }

    const newContact: Contact = {
      id: Date.now().toString(),
      ...trimFormData(formData),
    };

    setContacts(prev => [...prev, newContact]);
    setFormData(INITIAL_FORM_DATA);
  };

  return (
    <div className="phone-book">
      <h1>Phone Book</h1>

      <section className="form-section">
        <h2>Add New Contact</h2>
        
        <form className="contact-form" onSubmit={handleSubmit}>
          {FORM_FIELDS.map(field => (
            <div key={field.id} className="form-group">
              <label htmlFor={field.id}>{field.label}</label>
              <input
                id={field.id}
                type={field.type}
                name={field.name}
                value={formData[field.name]}
                onChange={handleInputChange}
                placeholder={field.placeholder}
              />
            </div>
          ))}

          <button type="submit" className="btn-submit">
            Add Contact
          </button>
        </form>
      </section>

      <section className="contacts-section">
        <h2>Contacts ({sortedContacts.length})</h2>

        {sortedContacts.length === 0 ? (
          <p className="no-contacts">No contacts yet. Add your first contact above!</p>
        ) : (
          <table className="contacts-table">
            <thead>
              <tr>
                {TABLE_COLUMNS.map(column => (
                  <th key={column.key}>{column.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sortedContacts.map(contact => (
                <tr key={contact.id}>
                  {TABLE_COLUMNS.map(column => (
                    <td key={column.key}>{contact[column.key]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
};

export default PhoneBook;
```

---

# **🎯 ROADMAP - TÓM TẮT**

## **Thứ tự CODE từ trên xuống:**

```
1. IMPORTS (useState, useMemo)
   ↓
2. TYPES (Contact, FormData)
   ↓
3. CONSTANTS & CONFIG (INITIAL_FORM_DATA, FORM_FIELDS, TABLE_COLUMNS)
   ↓
4. COMPONENT FUNCTION
   ↓
5. STATE (formData, contacts)
   ↓
6. DERIVED STATE (sortedContacts)
   ↓
7. HELPERS (trimFormData, isFormValid)
   ↓
8. EVENT HANDLERS (handleInputChange, handleSubmit)
   ↓
9. RENDER JSX
   ↓
10. EXPORT
```

---

## **Thứ tự VIẾT CODE khi làm từ đầu:**

```
STEP 1: Types & Constants       → Foundation
STEP 2: State Setup            → Data management
STEP 3: Form UI Skeleton       → Visual structure
STEP 4: Table UI Skeleton      → Display structure
STEP 5: handleInputChange      → Connect form to state
STEP 6: Validation helpers     → Business rules
STEP 7: handleSubmit           → Complete flow
STEP 8: Sort logic (useMemo)   → Data transformation
STEP 9: SCSS Styling           → Visual polish
STEP 10: Test & Debug          → Verification
```

---

# **💡 KEY PRINCIPLES**

## **1. DRY (Don't Repeat Yourself)**

```typescript
// ❌ BAD - Hardcode 3 lần
<input id="firstName" name="firstName" ... />
<input id="lastName" name="lastName" ... />
<input id="phone" name="phone" ... />

// ✅ GOOD - Config-driven
{FORM_FIELDS.map(field => (
  <input key={field.id} {...field} />
))}
```

## **2. Single Source of Truth**

```typescript
// ✅ Config ở 1 nơi
const FORM_FIELDS = [...]
const TABLE_COLUMNS = [...]

// Thay đổi config → UI tự động update
```

## **3. Immutability**

```typescript
// ✅ Always create new objects/arrays
setFormData(prev => ({ ...prev, [name]: value }))
setContacts(prev => [...prev, newContact])
```

## **4. Type Safety**

```typescript
// ✅ TypeScript cho safety
type Contact = { ... }
const [contacts, setContacts] = useState<Contact[]>([])
```

---

# **🎓 LEARNING OUTCOMES**

Sau khi hoàn thành bạn đã học được:

### **React Concepts:**
- ✅ Controlled components (value + onChange)
- ✅ State management với useState
- ✅ Derived state với useMemo
- ✅ Event handling (onChange, onSubmit)
- ✅ Conditional rendering
- ✅ List rendering với map
- ✅ Form handling & validation

### **TypeScript:**
- ✅ Type definitions
- ✅ Utility types (Omit)
- ✅ Type assertions (as const)
- ✅ Event types

### **Best Practices:**
- ✅ DRY principle
- ✅ Config-driven approach
- ✅ Helper functions
- ✅ Immutable updates
- ✅ Code organization
- ✅ Accessibility (labels, semantic HTML)
- ✅ Responsive design

### **Advanced Patterns:**
- ✅ Configuration-based rendering
- ✅ Dynamic form generation
- ✅ Dynamic table generation
- ✅ useMemo optimization
- ✅ Functional programming (reduce, every, map)

---

# **📊 COMPLEXITY PROGRESSION**

```
VERSION 1 (Beginner):
- Hardcode form inputs
- Hardcode table columns
- Inline validation
→ Works but hard to maintain

VERSION 2 (Intermediate):
- Extract constants
- Helper functions
- Better organization
→ Better but still some repetition

VERSION 3 (Advanced - CURRENT):
- Config-driven
- Full DRY compliance
- Scalable architecture
→ Production-ready! ✅
```

---

# **🚀 NEXT ENHANCEMENTS (Optional)**

## **1. Delete Contact**

```typescript
const handleDelete = (id: string) => {
  setContacts(prev => prev.filter(contact => contact.id !== id));
};

// In table:
<td>
  <button onClick={() => handleDelete(contact.id)}>Delete</button>
</td>
```

## **2. Edit Contact**

```typescript
const [editingId, setEditingId] = useState<string | null>(null);

const handleEdit = (contact: Contact) => {
  setFormData({
    firstName: contact.firstName,
    lastName: contact.lastName,
    phone: contact.phone,
  });
  setEditingId(contact.id);
};
```

## **3. Search/Filter**

```typescript
const [searchTerm, setSearchTerm] = useState('');

const filteredContacts = sortedContacts.filter(contact =>
  contact.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
  contact.lastName.toLowerCase().includes(searchTerm.toLowerCase())
);
```

---

# **✅ FINAL CHECKLIST**

```
□ Code compiles without errors
□ No linter warnings
□ All requirements met
□ DRY principles followed
□ TypeScript types complete
□ Proper keys in lists
□ Immutable state updates
□ Form resets after submit
□ Contacts sorted correctly
□ Validation works
□ Responsive design
□ Clean code organization
```

---

# **🎯 TÓM TẮT**

**Roadmap ngắn gọn:**

```
1. Types → 2. Constants/Config → 3. State → 
4. Helpers → 5. Handlers → 6. UI → 7. Styles
```

**DRY Strategy:**

```
Config-Driven:
- FORM_FIELDS config → Generate form
- TABLE_COLUMNS config → Generate table

Helper Functions:
- trimFormData() → Reusable trim logic
- isFormValid() → Scalable validation

Single Source of Truth:
- 1 config → Multiple uses
- Change once → Update everywhere
```

**Công thức vàng:**

> "Think Config First, Code Second"

---

**🎉 HOÀN THÀNH! Code clean, DRY, và production-ready!**

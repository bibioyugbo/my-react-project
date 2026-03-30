# React Render Props Pattern
## A Complete Developer Guide

---

## Table of Contents

1. [What is the Render Props Pattern?](#1-what-is-the-render-props-pattern)
2. [The Basic Pattern](#2-the-basic-pattern)
3. [Using Children as a Render Prop](#3-using-children-as-a-render-prop)
4. [Inversion of Control](#4-inversion-of-control)
5. [Practical Render Props](#5-practical-render-props)
6. [Real-Life Applications](#6-real-life-applications)
   - [Toggle Component](#61-toggle-component)
   - [Compound Component Variant](#62-compound-component-variant)
7. [Render Props vs. Alternatives](#7-render-props-vs-alternatives)
   - [vs. Custom Hooks](#71-vs-custom-hooks)
   - [vs. Higher-Order Components (HOCs)](#72-vs-higher-order-components-hocs)
8. [Best Practices](#8-best-practices)
9. [Exercises](#9-exercises)

---

## 1. What is the Render Props Pattern?

A **render prop** is a technique for sharing code between React components using a prop whose **value is a function**. Instead of rendering fixed JSX, a component calls a function prop and renders whatever that function returns — delegating the rendering responsibility to the consumer.

> **Core Idea:** A component provides *state* or *behaviour*. The caller decides *what to render* using that state.

### Why does it exist?

React components naturally encapsulate both **logic** and **UI**. The render props pattern separates them:

| Without Render Props | With Render Props |
|---|---|
| Logic and UI tightly coupled | Logic lives in the provider component |
| Hard to reuse logic across UIs | UI is decided by the caller |
| Requires copy-pasting behaviour | Behaviour is shared, UI is flexible |

### Mental Model

Think of a render prop component as a **data/logic vending machine**:
- You insert your rendering function (like a choice)
- The machine provides the data (state, handlers)
- You get back a rendered UI built with that data

---

## 2. The Basic Pattern

### Minimal Example

```jsx
// The provider component — owns the logic
function MouseTracker({ render }) {
  const [position, setPosition] = React.useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    setPosition({ x: e.clientX, y: e.clientY });
  };

  return (
    <div style={{ height: "100vh" }} onMouseMove={handleMouseMove}>
      {/* Calls the render prop with its state */}
      {render(position)}
    </div>
  );
}

// The consumer — decides what to show
function App() {
  return (
    <MouseTracker
      render={({ x, y }) => (
        <p>Mouse is at ({x}, {y})</p>
      )}
    />
  );
}
```

### Anatomy of the Pattern

```
┌─────────────────────────────────────────────────┐
│  Provider Component (MouseTracker)              │
│                                                 │
│  - Manages state (x, y position)               │
│  - Handles events (mousemove)                  │
│  - Calls: props.render({ x, y })               │
│                                                 │
│  Returns → Whatever render() gives back        │
└───────────────────────┬─────────────────────────┘
                        │ passes { x, y }
                        ▼
┌─────────────────────────────────────────────────┐
│  Consumer (App)                                 │
│                                                 │
│  - Passes a function as `render` prop          │
│  - Receives state from provider                │
│  - Returns any JSX it wants                    │
└─────────────────────────────────────────────────┘
```

### The Render Prop Can Be Named Anything

The prop name `render` is a convention, not a rule. You'll see:

```jsx
<DataFetcher url="/api/users" render={(data) => <UserList users={data} />} />
<DataFetcher url="/api/users" children={(data) => <UserList users={data} />} />
<DataFetcher url="/api/users" component={(data) => <UserList users={data} />} />
```

---

## 3. Using Children as a Render Prop

The most ergonomic form of render props uses `children` as the function. This keeps JSX clean and feels natural.

### Syntax Comparison

```jsx
// Named render prop (explicit)
<Mouse render={(pos) => <Cat position={pos} />} />

// Children as render prop (cleaner syntax)
<Mouse>
  {(pos) => <Cat position={pos} />}
</Mouse>
```

### Full Implementation

```jsx
function Mouse({ children }) {
  const [position, setPosition] = React.useState({ x: 0, y: 0 });

  return (
    <div onMouseMove={(e) => setPosition({ x: e.clientX, y: e.clientY })}>
      {/* children is a function — we call it with state */}
      {children(position)}
    </div>
  );
}

// Usage — looks like regular JSX nesting
function App() {
  return (
    <Mouse>
      {({ x, y }) => (
        <div>
          <h2>Coordinates</h2>
          <p>X: {x}</p>
          <p>Y: {y}</p>
        </div>
      )}
    </Mouse>
  );
}
```

### Defensive Typing

Always validate children is a function:

```jsx
function Mouse({ children }) {
  if (typeof children !== "function") {
    throw new Error("Mouse: children must be a function");
  }
  // ...
}
```

### With PropTypes

```jsx
import PropTypes from "prop-types";

Mouse.propTypes = {
  children: PropTypes.func.isRequired,
};
```

---

## 4. Inversion of Control

**Inversion of Control (IoC)** is a design principle where a component *hands over* control of certain decisions to its consumer. Render props are a direct implementation of this idea in React.

### Traditional Control Flow (without IoC)

```jsx
// Component decides EVERYTHING — rigid, hard to reuse
function UserCard({ user }) {
  return (
    <div className="card">
      <img src={user.avatar} alt={user.name} />
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      {/* What if someone wants to show a phone number instead? */}
    </div>
  );
}
```

### Inverted Control Flow (with render props)

```jsx
// Component provides structure & data; consumer controls content
function Card({ data, renderContent, renderActions }) {
  return (
    <div className="card">
      <div className="card-body">
        {renderContent(data)}
      </div>
      <div className="card-footer">
        {renderActions(data)}
      </div>
    </div>
  );
}

// Consumer 1 — User card
<Card
  data={user}
  renderContent={(u) => (
    <>
      <img src={u.avatar} alt={u.name} />
      <h3>{u.name}</h3>
    </>
  )}
  renderActions={(u) => (
    <button onClick={() => message(u.id)}>Message</button>
  )}
/>

// Consumer 2 — Product card (same Card component!)
<Card
  data={product}
  renderContent={(p) => (
    <>
      <img src={p.image} alt={p.name} />
      <p>${p.price}</p>
    </>
  )}
  renderActions={(p) => (
    <button onClick={() => addToCart(p.id)}>Add to Cart</button>
  )}
/>
```

### IoC Benefits

- **Flexibility** — one component, many UIs
- **Separation of concerns** — logic vs. presentation
- **Testability** — test logic independently from rendering
- **Composability** — stack behaviours without coupling

---

## 5. Practical Render Props

### Pattern: Data Fetcher

A classic real-world example — a component that handles async fetching and exposes loading/error/data states.

```jsx
function DataFetcher({ url, children }) {
  const [state, setState] = React.useState({
    data: null,
    loading: true,
    error: null,
  });

  React.useEffect(() => {
    setState({ data: null, loading: true, error: null });

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
        return res.json();
      })
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((error) => setState({ data: null, loading: false, error }));
  }, [url]);

  return children(state);
}

// Usage
function UserProfile({ userId }) {
  return (
    <DataFetcher url={`/api/users/${userId}`}>
      {({ data, loading, error }) => {
        if (loading) return <Spinner />;
        if (error) return <ErrorMessage message={error.message} />;
        return (
          <div>
            <h1>{data.name}</h1>
            <p>{data.email}</p>
          </div>
        );
      }}
    </DataFetcher>
  );
}
```

### Pattern: Form Field with Validation

```jsx
function ValidatedField({ validate, children }) {
  const [value, setValue] = React.useState("");
  const [touched, setTouched] = React.useState(false);
  const error = touched ? validate(value) : null;

  return children({
    value,
    error,
    isValid: !validate(value),
    inputProps: {
      value,
      onChange: (e) => setValue(e.target.value),
      onBlur: () => setTouched(true),
    },
  });
}

// Usage
<ValidatedField validate={(v) => v.length < 3 ? "Too short" : null}>
  {({ inputProps, error, isValid }) => (
    <div>
      <input {...inputProps} placeholder="Username" />
      {error && <span style={{ color: "red" }}>{error}</span>}
      {isValid && <span style={{ color: "green" }}>✓</span>}
    </div>
  )}
</ValidatedField>
```

### Pattern: Window Size Observer

```jsx
function WindowSize({ children }) {
  const [size, setSize] = React.useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  React.useEffect(() => {
    const handleResize = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return children(size);
}

// Usage
<WindowSize>
  {({ width }) => (
    <nav>{width < 768 ? <HamburgerMenu /> : <DesktopNav />}</nav>
  )}
</WindowSize>
```

---

## 6. Real-Life Applications

### 6.1 Toggle Component

A `Toggle` component manages boolean on/off state and hands control of what to render to the consumer.

```jsx
function Toggle({ initialOn = false, children }) {
  const [on, setOn] = React.useState(initialOn);

  const toggle = () => setOn((prev) => !prev);
  const setOff = () => setOn(false);
  const setOnState = () => setOn(true);

  return children({ on, toggle, setOff, setOn: setOnState });
}

// Usage 1 — Simple switch
<Toggle>
  {({ on, toggle }) => (
    <button onClick={toggle}>
      {on ? "Turn Off" : "Turn On"}
    </button>
  )}
</Toggle>

// Usage 2 — Modal trigger
<Toggle>
  {({ on, toggle, setOff }) => (
    <>
      <button onClick={toggle}>Open Modal</button>
      {on && (
        <Modal onClose={setOff}>
          <p>Modal content here</p>
        </Modal>
      )}
    </>
  )}
</Toggle>

// Usage 3 — Dark mode toggle
<Toggle initialOn={false}>
  {({ on, toggle }) => (
    <div data-theme={on ? "dark" : "light"}>
      <button onClick={toggle}>
        {on ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>
      <main>App content</main>
    </div>
  )}
</Toggle>
```

### 6.2 Compound Component Variant

Render props and compound components can work together. The render prop provides access to shared state that compound children consume.

```jsx
// Accordion with render props
function Accordion({ children }) {
  const [openIndex, setOpenIndex] = React.useState(null);

  const toggle = (index) =>
    setOpenIndex((prev) => (prev === index ? null : index));

  return children({ openIndex, toggle });
}

function AccordionItem({ index, title, content, openIndex, toggle }) {
  const isOpen = openIndex === index;
  return (
    <div className="accordion-item">
      <button
        className="accordion-header"
        onClick={() => toggle(index)}
        aria-expanded={isOpen}
      >
        {title}
        <span>{isOpen ? "▲" : "▼"}</span>
      </button>
      {isOpen && (
        <div className="accordion-content">{content}</div>
      )}
    </div>
  );
}

// Usage
function FAQ() {
  const items = [
    { title: "What is React?", content: "A UI library by Meta." },
    { title: "What are render props?", content: "A pattern for sharing logic." },
    { title: "When should I use hooks?", content: "For most modern use cases." },
  ];

  return (
    <Accordion>
      {({ openIndex, toggle }) => (
        <div>
          {items.map((item, i) => (
            <AccordionItem
              key={i}
              index={i}
              title={item.title}
              content={item.content}
              openIndex={openIndex}
              toggle={toggle}
            />
          ))}
        </div>
      )}
    </Accordion>
  );
}
```

---

## 7. Render Props vs. Alternatives

### 7.1 vs. Custom Hooks

Custom Hooks (introduced in React 16.8) solve many of the same problems render props solve, but with less JSX nesting.

#### Same logic — two approaches

```jsx
// ─── RENDER PROPS ─────────────────────────────
function MouseTracker({ children }) {
  const [pos, setPos] = React.useState({ x: 0, y: 0 });
  return (
    <div onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}>
      {children(pos)}
    </div>
  );
}

// Usage
<MouseTracker>
  {({ x, y }) => <p>Mouse: {x}, {y}</p>}
</MouseTracker>


// ─── CUSTOM HOOK ──────────────────────────────
function useMousePosition() {
  const [pos, setPos] = React.useState({ x: 0, y: 0 });

  React.useEffect(() => {
    const handler = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  return pos;
}

// Usage — cleaner, no nesting
function App() {
  const { x, y } = useMousePosition();
  return <p>Mouse: {x}, {y}</p>;
}
```

#### Comparison Table

| Feature | Render Props | Custom Hooks |
|---|---|---|
| React version | 15+ | 16.8+ |
| JSX nesting | Can get deep ("wrapper hell") | None |
| Composability | Via nesting | Via function calls |
| Access to lifecycle | Yes (via component) | Yes (via useEffect) |
| UI control | Explicit — consumer renders | Consumer decides independently |
| Testability | Test component | Test hook with `renderHook` |
| Best for | When the provider needs to wrap DOM | When you only need shared logic |

> **Rule of Thumb:** If you're sharing *only logic* (no DOM structure required from the provider), prefer a custom hook. If the provider needs to render wrapper DOM (event listeners on a div, portals, context), render props may still be appropriate.

### 7.2 vs. Higher-Order Components (HOCs)

HOCs are functions that take a component and return a new, enhanced component.

```jsx
// ─── HOC ──────────────────────────────────────
function withMouse(WrappedComponent) {
  return function WithMouseComponent(props) {
    const [pos, setPos] = React.useState({ x: 0, y: 0 });

    return (
      <div onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}>
        <WrappedComponent {...props} mousePosition={pos} />
      </div>
    );
  };
}

// Usage
const CatWithMouse = withMouse(Cat);
<CatWithMouse color="orange" />
// Cat receives both `color` (own prop) and `mousePosition` (injected)


// ─── RENDER PROPS ─────────────────────────────
function Mouse({ children }) {
  const [pos, setPos] = React.useState({ x: 0, y: 0 });
  return (
    <div onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}>
      {children(pos)}
    </div>
  );
}

// Usage
<Mouse>{(pos) => <Cat position={pos} />}</Mouse>
```

#### Comparison Table

| Feature | HOCs | Render Props |
|---|---|---|
| Composition style | Wraps at definition time | Wraps at render time |
| Prop visibility | Props can collide silently | Explicit — you name what you use |
| Debugging | Harder (anonymous wrappers) | Easier — logic is visible in JSX |
| TypeScript | Harder to type correctly | Straightforward to type |
| Nesting | Results in "HOC hell" in DevTools | Results in "wrapper hell" in JSX |
| Static analysis | Poor | Good |

#### HOC Prop Collision Problem

```jsx
// HOC silently overwrites `name` if WrappedComponent also has `name`
const Enhanced = withUser(MyComponent);
<Enhanced name="override-risk" />
// Is `name` the user's name or a custom prop? Unclear!

// Render props make the source explicit
<UserProvider>
  {(user) => <MyComponent userName={user.name} customName="safe" />}
</UserProvider>
```

### When to Use What

```
Need to share logic only?
  └─► Use a Custom Hook

Need to wrap DOM elements (portals, event listeners on container)?
  └─► Consider Render Props

Building a library / need to support React < 16.8?
  └─► Render Props or HOCs

Need to enhance a component for a third-party library?
  └─► HOC (e.g., React Router's withRouter)

Need explicit, debuggable, type-safe code?
  └─► Render Props over HOCs
```

---

## 8. Best Practices

### ✅ 1. Keep Render Props Pure

The function passed as a render prop should be a pure function — same inputs, same output.

```jsx
// ❌ Bad — side effects inside render prop
<Mouse>
  {(pos) => {
    console.log(pos); // side effect on every render
    analyticsTrack(pos); // VERY bad
    return <p>{pos.x}</p>;
  }}
</Mouse>

// ✅ Good — pure, side effects handled in useEffect
<Mouse>
  {(pos) => <Cursor x={pos.x} y={pos.y} />}
</Mouse>
```

### ✅ 2. Avoid Inline Arrow Functions for Performance

Inline render props create a new function reference on every render, breaking `React.PureComponent` and `React.memo` optimisations.

```jsx
// ❌ Bad — new function every render
class App extends React.Component {
  render() {
    return (
      <Mouse render={(pos) => <Cat position={pos} />} />
    );
  }
}

// ✅ Good — stable function reference
class App extends React.Component {
  renderCat = (pos) => <Cat position={pos} />;

  render() {
    return <Mouse render={this.renderCat} />;
  }
}

// ✅ Good — useCallback in functional components
function App() {
  const renderCat = React.useCallback(
    (pos) => <Cat position={pos} />,
    [] // no dependencies — stable reference
  );
  return <Mouse render={renderCat} />;
}
```

### ✅ 3. Validate the Render Prop Type

```jsx
import PropTypes from "prop-types";

function Toggle({ children }) {
  if (typeof children !== "function") {
    throw new Error(
      `Toggle: \`children\` must be a function, received ${typeof children}`
    );
  }
  // ...
}

Toggle.propTypes = {
  children: PropTypes.func.isRequired,
};
```

### ✅ 4. Provide Sensible Default Props

```jsx
function DataFetcher({ url, children, loadingFallback = <div>Loading...</div> }) {
  const [state, setState] = React.useState({ data: null, loading: true });

  // ...

  if (state.loading) return loadingFallback;
  return children(state);
}
```

### ✅ 5. Name Your Render Prop Parameters Clearly

```jsx
// ❌ Cryptic — what is `d`? what is `l`?
<Fetcher url="/api">
  {(d, l, e) => <div>{l ? "..." : d.name}</div>}
</Fetcher>

// ✅ Clear destructuring
<Fetcher url="/api">
  {({ data, loading, error }) => (
    <div>{loading ? "..." : data.name}</div>
  )}
</Fetcher>
```

### ✅ 6. TypeScript: Type Your Render Props

```tsx
interface MousePosition {
  x: number;
  y: number;
}

interface MouseProps {
  children: (position: MousePosition) => React.ReactNode;
}

function Mouse({ children }: MouseProps) {
  const [pos, setPos] = React.useState<MousePosition>({ x: 0, y: 0 });

  return (
    <div onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}>
      {children(pos)}
    </div>
  );
}

// TypeScript will now enforce the function signature
<Mouse>
  {({ x, y }) => <p>Mouse: {x}, {y}</p>}
</Mouse>
```

### ✅ 7. Avoid Deep Nesting — Compose or Extract

```jsx
// ❌ Pyramid of doom
<WindowSize>
  {({ width }) => (
    <Mouse>
      {(pos) => (
        <DataFetcher url="/api">
          {({ data }) => (
            <UserContext.Consumer>
              {(user) => <Dashboard width={width} mouse={pos} data={data} user={user} />}
            </UserContext.Consumer>
          )}
        </DataFetcher>
      )}
    </Mouse>
  )}
</WindowSize>

// ✅ Extract to a dedicated component
function DashboardContainer() {
  const { width } = useWindowSize();       // hook
  const mouse = useMousePosition();         // hook
  const { data } = useData("/api");         // hook
  const user = useUser();                   // hook

  return <Dashboard width={width} mouse={mouse} data={data} user={user} />;
}
```

### ✅ 8. Document the Contract

```jsx
/**
 * Toggle — manages a boolean on/off state.
 *
 * @param {object} props
 * @param {boolean} [props.initialOn=false] - Starting state
 * @param {function} props.children - Render function called with:
 *   - on {boolean}  - current state
 *   - toggle {function} - flips the state
 *   - setOff {function} - sets state to false
 *   - setOn  {function} - sets state to true
 *
 * @example
 * <Toggle>
 *   {({ on, toggle }) => (
 *     <button onClick={toggle}>{on ? "ON" : "OFF"}</button>
 *   )}
 * </Toggle>
 */
function Toggle({ initialOn = false, children }) {
  const [on, setOn] = React.useState(initialOn);
  return children({
    on,
    toggle: () => setOn((s) => !s),
    setOff: () => setOn(false),
    setOn: () => setOn(true),
  });
}
```

---

## 9. Exercises

Work through these exercises in order. Each one builds on the previous concepts.

---

### 🟢 Exercise 1 — Basic Render Prop (Beginner)

**Goal:** Build a `Counter` component using the render props pattern.

**Requirements:**
- `Counter` manages a `count` (starts at 0)
- It exposes: `count`, `increment`, `decrement`, `reset`
- The consumer decides the UI

**Starter:**
```jsx
function Counter({ children, initialCount = 0 }) {
  // TODO: implement state and handlers
  // TODO: call children with { count, increment, decrement, reset }
}

// Your usage should produce two different UIs from the same Counter:
// UI 1: Buttons labelled "+" and "-"
// UI 2: A progress bar that fills based on count (max 10)
```

---

### 🟢 Exercise 2 — Children as Render Prop (Beginner)

**Goal:** Convert the `Counter` from Exercise 1 to use `children` as the render prop instead of a named `render` prop.

**Requirements:**
- Syntax must be: `<Counter>{({ count }) => ...}</Counter>`
- Add a PropTypes check that throws if `children` is not a function

---

### 🟡 Exercise 3 — Hover Tracker (Intermediate)

**Goal:** Build a `HoverTracker` component that tracks whether an element is being hovered.

**Requirements:**
- Expose: `isHovering`, `hoverProps` (an object with `onMouseEnter` and `onMouseLeave`)
- The consumer spreads `hoverProps` onto whatever element it wants to track
- Build two consumers: a card that changes colour on hover, and a button that shows a tooltip

```jsx
// Expected usage
<HoverTracker>
  {({ isHovering, hoverProps }) => (
    <div
      {...hoverProps}
      style={{ background: isHovering ? "lightblue" : "white" }}
    >
      {isHovering ? "Hovering!" : "Hover me"}
    </div>
  )}
</HoverTracker>
```

---

### 🟡 Exercise 4 — Data Fetcher with Cache (Intermediate)

**Goal:** Extend the `DataFetcher` example to add simple caching.

**Requirements:**
- Cache results in a `useRef` map keyed by URL
- If the URL has been fetched before, return cached data immediately (no loading state)
- Expose: `data`, `loading`, `error`, `refetch` (function to bypass cache and re-fetch)

---

### 🟠 Exercise 5 — Form with Validation (Intermediate–Advanced)

**Goal:** Build a `Form` component using render props that manages multiple fields.

**Requirements:**
- `Form` accepts a `validationSchema` object like: `{ email: (v) => ..., password: (v) => ... }`
- Expose: `values`, `errors`, `touched`, `handleChange`, `handleBlur`, `handleSubmit`, `isValid`
- Build a login form using this component

```jsx
// Expected usage
<Form
  initialValues={{ email: "", password: "" }}
  validationSchema={{
    email: (v) => (!v.includes("@") ? "Invalid email" : null),
    password: (v) => (v.length < 8 ? "Too short" : null),
  }}
  onSubmit={(values) => console.log("Submitted:", values)}
>
  {({ values, errors, handleChange, handleBlur, handleSubmit, isValid }) => (
    <form onSubmit={handleSubmit}>
      <input
        name="email"
        value={values.email}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {errors.email && <span>{errors.email}</span>}
      {/* ... password field ... */}
      <button type="submit" disabled={!isValid}>Login</button>
    </form>
  )}
</Form>
```

---

### 🔴 Exercise 6 — Refactor to a Custom Hook (Advanced)

**Goal:** Refactor your `HoverTracker` (Exercise 3) and `DataFetcher` (Exercise 4) into custom hooks.

**Requirements:**
- Create `useHover()` that returns `{ isHovering, hoverProps }`
- Create `useDataFetcher(url)` that returns `{ data, loading, error, refetch }`
- For each, write a short paragraph explaining: *When would you still prefer the render prop version over the hook?*

---

### 🔴 Exercise 7 — Build a Sortable List (Advanced)

**Goal:** Build a `SortableList` render prop component.

**Requirements:**
- Accepts `items` (array) and `sortKey` (string — field to sort by)
- Manages: current sort direction (`asc`/`desc`), sorted items
- Exposes: `sortedItems`, `sortDirection`, `toggleSort`, `setSortKey`
- Build a table UI using it with 3+ columns, each with a clickable header to sort

---

### 🏆 Challenge Exercise — Compose It All

Build a `Dashboard` that uses:
1. A `DataFetcher` render prop to load a list of users from `https://jsonplaceholder.typicode.com/users`
2. A `Toggle` render prop to show/hide a "details" panel
3. A `SortableList` render prop to sort users by name or email
4. Appropriate loading and error states

**Bonus:** Refactor the composed render props into a single `useDashboard()` custom hook and compare the readability.

---

## Summary

| Concept | Key Takeaway |
|---|---|
| Render Props | A prop whose value is a function; the component calls it to render |
| Children as Render Prop | Most ergonomic syntax; treat `children` as a function |
| Inversion of Control | Provider owns logic; consumer owns UI |
| Toggle Component | Canonical real-world example of render props in action |
| vs. Hooks | Hooks are usually simpler; render props shine when the provider controls DOM |
| vs. HOCs | Render props are more explicit, debuggable, and type-safe |
| Best Practices | Stable references, pure functions, clear types, avoid deep nesting |

---

*Happy coding! The best way to learn render props is to build with them — start with Exercise 1 and work your way through.*

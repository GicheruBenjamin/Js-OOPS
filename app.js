// Base Component Class (Abstraction + Encapsulation)
class Component {
  #el // Private field for DOM element

  constructor({ element = 'div', className = '', style = {} }) {
      this.#el = document.createElement(element)
      if (className) this.#el.className = className
      Object.assign(this.#el.style, style)
  }

  get el() {
      return this.#el // Read-only access to the element
  }

  mount(parent) {
      parent.appendChild(this.#el)
      this.onMount()
  }

  unmount() {
      this.#el.remove()
      this.onUnmount()
  }

  setContent(content) {
      this.#el.innerHTML = ''
      if (typeof content === 'string') {
          this.#el.textContent = content
      } else if (content instanceof Node) {
          this.#el.appendChild(content)
      }
  }

  // Lifecycle hooks (Abstraction)
  onMount() {}
  onUnmount() {}
}

// Button Component (Inheritance + Encapsulation)
class Button extends Component {
  #label

  constructor(label, onClick) {
      super({ element: 'button', className: 'btn' })
      this.#label = label
      this.setContent(label)
      this.el.addEventListener('click', onClick)
  }

  setLabel(newLabel) {
      this.#label = newLabel
      this.setContent(newLabel)
  }

  getLabel() {
      return this.#label
  }
}

// Clock Component (Inheritance + State + Polymorphism)
class Clock extends Component {
  constructor() {
      super({ element: 'div', className: 'clock', style: { fontSize: '1.2rem' } })
      this.timer = null
  }

  updateTime() {
      const now = new Date()
      this.setContent(now.toLocaleTimeString())
  }

  onMount() {
      this.updateTime()
      this.timer = setInterval(() => this.updateTime(), 1000)
  }

  onUnmount() {
      clearInterval(this.timer)
  }
}

// App (Polymorphism)
class App {
  constructor(components = []) {
      this.components = components
  }

  mountAll(parent) {
      this.components.forEach(comp => comp.mount(parent))
  }
}

// Usage Example
const main = document.querySelector('main')

const app = new App([
  new Button('Click Me', () => alert('Button clicked!')),
  new Clock()
])

app.mountAll(main)

# Contributing to Kalike

Thank you for your interest in contributing to Kalike! We welcome contributions from educators, developers, and content creators.

## Ways to Contribute

### 🎓 Educational Content
- Create new chapters and lessons
- Review existing content for accuracy
- Suggest improvements to learning activities
- Add assessments and quizzes

### 💻 Technical Development
- Fix bugs and improve performance
- Add new interactive features
- Enhance accessibility
- Improve mobile responsiveness

### 🎨 Design and UX
- Improve visual design
- Create educational illustrations
- Enhance user experience
- Design new interactive elements

## Getting Started

1. **Fork the repository**
   ```bash
   git clone https://github.com/your-username/kalike.git
   cd kalike
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

## Content Creation Guidelines

### Adding New Chapters
Use the chapter generator for consistent structure:
```bash
npm run generate-chapter -- --grade=5 --subject=science --title="Your Chapter Title"
```

### Content Standards
- **Age-appropriate**: Content must match grade level
- **Accurate**: All scientific/mathematical content must be factually correct
- **Inclusive**: Use inclusive language and diverse examples
- **Interactive**: Include at least one interactive element per chapter

### Code Standards
- **ES6+ JavaScript**: Use modern JavaScript features
- **Modular CSS**: Follow BEM methodology for CSS classes
- **Accessible**: Follow WCAG 2.1 guidelines
- **Responsive**: Test on mobile, tablet, and desktop

## Submission Process

1. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**
   - Write clear, descriptive commit messages
   - Test your changes thoroughly
   - Update documentation if needed

3. **Run validation**
   ```bash
   npm run validate
   npm test
   ```

4. **Submit a Pull Request**
   - Describe what changes you made
   - Include screenshots for UI changes
   - Reference any related issues

## Review Process

All contributions go through a review process:
- **Educational Review**: Content accuracy and age-appropriateness
- **Technical Review**: Code quality and performance
- **Accessibility Review**: WCAG compliance check

## Questions?

- Open an issue for bugs or feature requests
- Start a discussion for general questions
- Email us at contribute@kalike.com

Thank you for helping make learning more engaging and accessible!
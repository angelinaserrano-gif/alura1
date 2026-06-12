# 🎨 Mona Lisa - Projeto Alura

Projeto interativo da obra de arte clássica "Mona Lisa" com olhos que seguem o movimento do mouse.

## 📋 Características

- ✨ **Renderização em SVG** - Recreação visual da Mona Lisa com cores originais
- 👁️ **Olhos Interativos** - Os olhos da Mona Lisa seguem o movimento do seu mouse
- 📱 **Responsivo** - Funciona em computadores, tablets e dispositivos móveis
- 🎯 **Suporte a Toque** - Funciona com toque em dispositivos móveis
- 🧭 **Giroscópio** - Suporte para inclinação do dispositivo móvel
- 🎨 **Cores Originais** - Paleta de cores baseada na obra original

## 🚀 Como Usar

1. Clone ou baixe o repositório
2. Abra o arquivo `index.html` em seu navegador
3. Mova o mouse sobre a imagem e veja os olhos acompanharem!

## 📁 Estrutura dos Arquivos

```
monalisa-project/
├── index.html      # Estrutura HTML com SVG da Mona Lisa
├── style.css       # Estilos e animações
├── script.js       # Lógica de interatividade dos olhos
└── README.md       # Este arquivo
```

## 🎨 Detalhes Técnicos

### HTML (index.html)
- Estrutura semântica HTML5
- SVG escalável para renderização perfeita em qualquer tamanho
- Elementos agrupados por camadas (fundo, rosto, olhos, etc.)

### CSS (style.css)
- Design responsivo com media queries
- Animações suaves de entrada
- Efeitos de sombra e profundidade
- Gradientes para um visual mais realista

### JavaScript (script.js)
- Cálculo de ângulo entre mouse e posição dos olhos
- Atualização suave das posições das íris e pupilas
- Suporte a evento de mouse e toque
- Suporte opcional a giroscópio

## 🎯 Funcionalidades Principais

### Seguidor de Mouse
```javascript
// O script calcula continuamente o ângulo entre o cursor do mouse
// e os olhos da Mona Lisa, movendo as pupilas proporcionalmente
const angle = Math.atan2(mouseY - svgCenterY, mouseX - svgCenterX);
```

### Cores Utilizadas
- **Pele**: Tons de bege e marrom claro (#f4d9c6, #e8c9b8)
- **Cabelo**: Marrom escuro (#3d2817)
- **Olhos**: Branco (#ffffff) com íris marrom (#6b4423)
- **Fundo**: Gradiente azul e bege (cores da paisagem original)
- **Roupas**: Tons de marrom e ocre

## 🌐 Navegadores Suportados

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Opera 76+

## 📱 Responsividade

O projeto se adapta a diferentes tamanhos de tela:
- Desktop (1920px+)
- Tablet (768px - 1024px)
- Mobile (< 768px)

## 🔧 Personalizações Possíveis

Você pode modificar:
- Cores dos elementos (altere os valores de `fill` no SVG)
- Distância de movimento das pupilas (altere `maxDistance` em `script.js`)
- Velocidade de animação (altere os valores de `transition` em `style.css`)
- Tamanho do SVG (altere os atributos `width` e `height`)

## 📝 Licença

Projeto desenvolvido para o curso Alura como exercício de aprendizado.

## 👨‍💻 Autor

Criado com ❤️ para aprender desenvolvimento web.

---

**Divirta-se com a Mona Lisa interativa!** 🎨✨
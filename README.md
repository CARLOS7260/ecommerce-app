# 🛒 ShopApp - E-commerce Moderno

Um e-commerce completo desenvolvido com **React**, **Node.js** e **Stripe**, demonstrando habilidades avançadas em desenvolvimento full-stack, integração de pagamentos e gerenciamento de estado.

## 🚀 Funcionalidades

### 🛍️ E-commerce Completo
- **Catálogo de produtos** com filtros e busca avançada
- **Carrinho de compras** persistente com Zustand
- **Sistema de pedidos** completo
- **Integração com Stripe** para pagamentos seguros
- **Upload de imagens** com Cloudinary
- **Sistema de avaliações** e ratings

### 👤 Autenticação e Usuários
- **Registro e login** com validação completa
- **Perfis de usuário** com informações pessoais
- **Histórico de pedidos** detalhado
- **Sistema de endereços** para entrega

### 🎨 Interface Moderna
- **Design responsivo** para todos os dispositivos
- **Animações suaves** com Framer Motion
- **Tema consistente** e profissional
- **UX otimizada** para conversão

### 🔒 Segurança e Performance
- **Autenticação JWT** com expiração
- **Rate limiting** para proteção
- **Validação de dados** no backend
- **React Query** para cache inteligente

## 🛠️ Tecnologias Utilizadas

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **MongoDB** - Banco de dados NoSQL
- **Mongoose** - ODM para MongoDB
- **Stripe** - Processamento de pagamentos
- **Cloudinary** - Upload e otimização de imagens
- **JWT** - Autenticação
- **bcryptjs** - Hash de senhas
- **Multer** - Upload de arquivos
- **Nodemailer** - Envio de emails

### Frontend
- **React 18** - Biblioteca de interface
- **React Router** - Roteamento
- **Zustand** - Gerenciamento de estado
- **React Query** - Cache e sincronização
- **Stripe Elements** - Componentes de pagamento
- **Axios** - Cliente HTTP
- **Framer Motion** - Animações
- **Lucide React** - Ícones modernos
- **React Hook Form** - Formulários

## 🚀 Como Executar

### Pré-requisitos
- Node.js (versão 16 ou superior)
- MongoDB (local ou Atlas)
- Conta no Stripe (para pagamentos)
- Conta no Cloudinary (para imagens)
- npm ou yarn

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/ecommerce-app.git
cd ecommerce-app
```

### 2. Instale as dependências do backend
```bash
npm install
```

### 3. Configure as variáveis de ambiente
```bash
cp env.example .env
```

Edite o arquivo `.env` com suas configurações:
```env
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=seu_jwt_secret_super_seguro_aqui
STRIPE_SECRET_KEY=sk_test_sua_chave_stripe
STRIPE_PUBLISHABLE_KEY=pk_test_sua_chave_publica_stripe
CLOUDINARY_CLOUD_NAME=seu_cloud_name
CLOUDINARY_API_KEY=sua_api_key
CLOUDINARY_API_SECRET=seu_api_secret
NODE_ENV=development
PORT=5000
```

### 4. Instale as dependências do frontend
```bash
cd client
npm install
cd ..
```

### 5. Execute o projeto

**Desenvolvimento:**
```bash
npm run dev
```

**Produção:**
```bash
npm start
```

O frontend estará disponível em `http://localhost:3000` e o backend em `http://localhost:5000`.

## 📁 Estrutura do Projeto

```
ecommerce-app/
├── client/                 # Frontend React
│   ├── public/
│   ├── src/
│   │   ├── components/     # Componentes React
│   │   ├── pages/         # Páginas da aplicação
│   │   ├── store/         # Estado global (Zustand)
│   │   ├── contexts/      # Context API
│   │   └── ...
│   └── package.json
├── server.js              # Servidor Express
├── package.json           # Dependências do backend
└── README.md
```

## 🔧 API Endpoints

### Autenticação
- `POST /api/register` - Registrar usuário
- `POST /api/login` - Fazer login

### Produtos
- `GET /api/products` - Listar produtos (com filtros)
- `GET /api/products/:id` - Buscar produto específico
- `POST /api/products` - Criar produto (admin)
- `GET /api/categories` - Listar categorias

### Pedidos
- `POST /api/orders` - Criar pedido
- `GET /api/orders` - Listar pedidos do usuário
- `POST /api/orders/:id/confirm` - Confirmar pagamento

### Upload
- `POST /api/upload` - Upload de imagens

## 💳 Integração com Stripe

O sistema inclui integração completa com Stripe:

1. **Payment Intents** para processamento seguro
2. **Webhooks** para confirmação de pagamentos
3. **Elementos Stripe** no frontend
4. **Suporte a múltiplas moedas**

### Configuração do Stripe

1. Crie uma conta no [Stripe](https://stripe.com)
2. Obtenha suas chaves de API
3. Configure as variáveis de ambiente
4. Teste com cartões de teste do Stripe

## 🎨 Funcionalidades da Interface

### Página Inicial
- **Hero section** com call-to-action
- **Produtos em destaque** com carrossel
- **Categorias** com navegação visual
- **Newsletter** para captura de leads

### Catálogo de Produtos
- **Filtros avançados** por categoria e preço
- **Busca em tempo real** com debounce
- **Ordenação** por preço, data, avaliação
- **Paginação** otimizada
- **Modo grid/lista** para visualização

### Carrinho de Compras
- **Persistência** no localStorage
- **Cálculo automático** de totais
- **Quantidade ajustável** por produto
- **Remoção individual** de itens
- **Validação de estoque**

### Checkout
- **Formulário de endereço** completo
- **Integração Stripe** para pagamento
- **Confirmação** em tempo real
- **Redirecionamento** após sucesso

## 📱 Responsividade

O sistema foi desenvolvido com **mobile-first**:
- Layout adaptativo para todas as telas
- Navegação otimizada para touch
- Componentes responsivos
- Performance otimizada para mobile

## 🔒 Segurança

- **Autenticação JWT** com refresh tokens
- **Hash de senhas** com bcrypt
- **Rate limiting** para APIs
- **Validação de dados** rigorosa
- **Headers de segurança** com Helmet
- **Sanitização** de inputs

## 📈 Performance

- **React Query** para cache inteligente
- **Lazy loading** de componentes
- **Otimização de imagens** com Cloudinary
- **Bundle splitting** automático
- **Compressão** de assets

## 🚀 Deploy

### Heroku
1. Conecte seu repositório ao Heroku
2. Configure as variáveis de ambiente
3. Deploy automático com `heroku-postbuild`

### Vercel (Frontend)
1. Conecte o diretório `client/` ao Vercel
2. Configure as variáveis de ambiente
3. Deploy automático

### MongoDB Atlas
1. Crie um cluster no MongoDB Atlas
2. Configure a string de conexão
3. Ative o acesso de rede

## 📊 Métricas e Analytics

O sistema inclui:
- **Tracking de conversões** no checkout
- **Métricas de produtos** mais vendidos
- **Análise de carrinho** abandonado
- **Relatórios de vendas** para admin

## 🔮 Melhorias Futuras

- [ ] **Sistema de cupons** e promoções
- [ ] **Programa de fidelidade** com pontos
- [ ] **Chat ao vivo** para suporte
- [ ] **Recomendações** baseadas em IA
- [ ] **Multi-vendor** marketplace
- [ ] **App mobile** com React Native
- [ ] **Integração** com marketplaces
- [ ] **Sistema de reviews** avançado

## 🧪 Testes

```bash
# Testes do backend
npm test

# Testes do frontend
cd client && npm test
```

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Desenvolvido por

**Seu Nome** - Desenvolvedor Full Stack

- GitHub: [@seu-usuario](https://github.com/seu-usuario)
- LinkedIn: [Seu Perfil](https://linkedin.com/in/seu-perfil)
- Email: seu@email.com

---

⭐ **Se este projeto te ajudou, considere dar uma estrela!**

## 🎯 Demonstração de Habilidades

Este projeto demonstra:
- **Desenvolvimento Full-Stack** completo
- **Integração de APIs** de terceiros
- **Gerenciamento de estado** complexo
- **Design responsivo** e moderno
- **Segurança** em aplicações web
- **Performance** e otimização
- **Deploy** e DevOps básico

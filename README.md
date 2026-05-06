# 🍽️ GourmetOn — Landing Page

Landing page para o app de delivery **GourmetOn**, desenvolvida como entrega do **Checkpoint 05** da disciplina *Web Development with JS — Engenharia de Software*.

## 🚀 Tecnologias

| Tech | Uso |
|------|-----|
| **React 18** | Componentização da UI |
| **Vite 5** | Build tool e dev server |
| **Tailwind CSS 3** | Estilização utilitária |
| **Fetch API** | Requisições assíncronas |
| **TheMealDB API** | Dados de pratos em tempo real |

## 📦 Como rodar localmente

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build
```

## 🌐 Deploy (Vercel)

1. Faça push do projeto para o GitHub
2. Acesse [vercel.com](https://vercel.com) e importe o repositório
3. Configurações padrão (Vite detectado automaticamente)
4. Clique em **Deploy**

## 📱 Seções da Landing Page

- **Navbar** — Menu fixo com scroll suave e responsividade mobile
- **Hero** — Título chamativo, estatísticas e CTA de download
- **Benefícios** — 4 cards com diferenciais do app
- **Cardápio** — Grid de pratos com filtros por categoria (dados via API)
- **Depoimentos** — 3 avaliações de clientes
- **Formulário de Contato** — Coleta de e-mails
- **Rodapé** — Links úteis e redes sociais

## 🔌 API Utilizada

**TheMealDB** (gratuita, sem chave de API necessária)

```
GET https://www.themealdb.com/api/json/v1/1/filter.php?c={categoria}
```

Categorias disponíveis: `Seafood`, `Chicken`, `Pasta`, `Dessert`, `Beef`

## 👥 Integrantes do Grupo

- Camile Vitoria Silva - RM566649
- Gustavo Almeida Ferreira - RM566980
- Lucas de Oliveira Miranda Caetano - RM568036
- Marco Túlio Longo Conte - RM 568373
- Sofia Souza Rodrigues - RM 566708

---

Checkpoint 05 — Prof. Lucas Sousa

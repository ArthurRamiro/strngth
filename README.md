# STRNGTH.

**App de treino em casa para fortalecer quadril e coxa, com animações que mostram cada exercício e os músculos trabalhados.**

🔗 **Acesse:** [arthurramiro.github.io/strngth](https://arthurramiro.github.io/strngth/) · funciona no celular, pode ser instalado na tela inicial e abre sem internet.

![Telas do STRNGTH](docs/telas.png)

## Sobre o projeto

Criei o STRNGTH para organizar treinos de fortalecimento em casa. Ele mostra **exatamente** como fazer cada exercício: onde colocar a miniband, onde fica a toalha, quando encostar na parede e qual músculo está trabalhando. Em vez de usar vídeos de terceiros, desenhei as animações do zero, em código.

<p align="center">
  <img src="docs/animacoes.gif" alt="Animações dos exercícios" width="520">
</p>

## Funcionalidades

- **10 exercícios animados** em duas fases de treino, com o músculo ativo acendendo em vermelho no momento do esforço
- **Acessórios visíveis na animação:** miniband (na cor da intensidade escolhida), toalha, parede e degrau
- **Cronômetro** para isometrias e descanso automático entre as séries, com bipe e vibração no fim
- **Controle de séries** por perna (direita/esquerda) e navegação para o próximo exercício
- **Registro de dor (0 a 10)** depois do treino e no dia seguinte, com aviso quando a dor aumenta
- **Progresso semanal** com meta configurável
- **Ajustes:** intensidade da miniband, miniband opcional na abdução e meta semanal
- **PWA:** instalável no iPhone e no Android, funciona offline e mantém a tela acesa durante o treino

## Tecnologias

| Área | Ferramenta |
|---|---|
| Interface | React 19, React Router, CSS Modules |
| Build | Vite |
| Animações | SVG + JavaScript (sem bibliotecas de animação) |
| Dados | Context API + localStorage |
| PWA | vite-plugin-pwa (Workbox), Web App Manifest |
| Qualidade | ESLint |
| Deploy | GitHub Actions + GitHub Pages (CI/CD) |

## Destaques técnicos

- **Motor de animação próprio:** o boneco é um esqueleto de segmentos com tamanho fixo. Cada exercício define poucas poses-chave, e o código interpola entre elas com easing.
- **Cinemática inversa:** nos exercícios com o pé apoiado (parede, agachamento, ponte, degrau), o código calcula os ângulos da coxa e da canela a partir da posição do quadril e do tornozelo. Assim o pé fica "grudado" no chão.
- **Cronômetro preciso:** guarda a hora em que vai terminar, e não só os segundos restantes. Assim o tempo continua certo mesmo quando o celular atrasa o `setInterval`.
- **Estado global com Context API:** histórico e preferências ficam num só lugar e são salvos no `localStorage`, com a chave versionada (`strngth:v1`).
- **Datas no fuso local:** as datas não usam `toISOString()` (UTC), para um treino feito à noite não cair no dia seguinte.
- **Adaptações para iPhone:** bipe com Web Audio API (o iOS não vibra pela web), Screen Wake Lock e área segura do notch.
- **Acessibilidade:** `role`, `aria-checked` e `aria-label` nos controles, e respeito ao "reduzir movimento" do sistema.

## Como rodar no computador

```bash
git clone https://github.com/ArthurRamiro/strngth.git
cd strngth
npm install
npm run dev
```

Para testar a versão final (com o PWA):

```bash
npm run build
npm run preview
```

## Estrutura

```
src/
├── animations/   # esqueleto, poses, boneco, acessórios e roteiros das animações
├── components/   # cartões, cronômetro, escala de dor, seletor de fase
├── context/      # Context API (histórico e preferências)
├── data/         # exercícios, fases, minibands e rótulos
├── hooks/        # useCronometro, useLoop, useSaudacao, useTelaLigada
├── pages/        # Início, Exercício, Conclusão e Ajustes
└── utils/        # datas, cálculos do treino e som
```

## Aviso

Este app é um projeto pessoal e de estudo. Ele **não substitui** a orientação de um médico ou fisioterapeuta.

## Autor

**Arthur Ramiro Martins**
[GitHub](https://github.com/ArthurRamiro)
# 📱 App de Cálculo de Média

O aplicativo é uma ferramenta mobile simples que recebe três notas de um aluno, calcula a média aritmética e informa instantaneamente o status de aprovação.

## ⚙️ Funcionalidades

- **Entrada de Notas:** Três campos numéricos para inserção das notas (com suporte a decimais usando ponto ou vírgula).
- **Cálculo de Média:** Processamento da média aritmética das três notas informadas.
- **Validação de Status:** Regra de negócio que define se o aluno foi **Aprovado** (média >= 6.0) ou **Reprovado** (média < 6.0), com feedback visual em cores.
- **Prevenção de Erros:** Alerta na tela caso o usuário tente calcular deixando algum campo vazio.
- **UX Básica:** O teclado do celular é ocultado automaticamente após o clique no botão de calcular.

## 🚀 Tecnologias Utilizadas

- **React Native:** Biblioteca principal para a construção da interface mobile.
- **Expo:** Framework e plataforma que facilita a criação, build e teste do app nativo.
- **TypeScript / JSX:** Tipagem e estruturação da interface dentro do código lógico.

## 📱 Como executar o projeto

Para rodar este projeto na sua máquina, você vai precisar do [Node.js](https://nodejs.org/) instalado e do aplicativo **Expo Go** no seu celular.

1. Clone este repositório:
   git clone [https://github.com/SEU_USUARIO/calculo-media-react-native.git] (https://github.com/SEU_USUARIO/calculo-media-react-native.git)

2. Entre na pasta do projeto:

**cd calculo-media-react-native**

3. Instale as dependências:

**npm install**

4. Inicie o servidor do Expo:

**npx expo start**

5. Abra o aplicativo Expo Go no seu smartphone (Android ou iOS) e escaneie o QR Code que aparecerá no terminal. Certifique-se de que o celular e o computador estão na mesma rede Wi-Fi.

Desenvolvido por Douglas Zago 👨‍💻

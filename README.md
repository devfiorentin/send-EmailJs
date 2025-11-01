# Envio de Email com EmailJS

Este é um projeto simples que demonstra como enviar emails a partir de um formulário de contato HTML usando o serviço [EmailJS](https://www.emailjs.com/), sem a necessidade de um servidor backend.

## Funcionalidades

-   Formulário de contato simples e com design moderno.
-   Integração com [EmailJS](https://www.emailjs.com/) para o envio de emails diretamente do lado do cliente.
-   Feedback visual para o usuário com notificações (toast) de sucesso ou erro, utilizando a biblioteca [ToastifyJS](https://apvarun.github.io/toastify-js/).
-   Fácil de configurar e implantar em qualquer serviço de hospedagem de sites estáticos.

## Como Começar

Siga estas instruções para configurar e executar o projeto em sua máquina local.

### Pré-requisitos

-   Uma conta no [EmailJS](https://www.emailjs.com/). O plano gratuito é suficiente para este projeto.
-   Um editor de código de sua preferência (ex: VS Code).
-   Um navegador web.

### Configuração

1.  **Clone o repositório (ou baixe os arquivos):**
    Se estiver usando Git, você pode clonar o repositório. Caso contrário, apenas baixe os arquivos do projeto.
    ```bash
    git clone https://github.com/devfiorentin/send-EmailJs.git
    cd nome-do-repositorio
    ```

2.  **Configure sua conta no EmailJS:**
    -   Acesse o painel do [EmailJS](https://dashboard.emailjs.com/).
    -   **Email Services**: Clique em `Add New Service` e escolha seu provedor de email (como Gmail, Outlook, etc.). Siga as instruções para conectar sua conta. Anote o **Service ID**.
    -   **Email Templates**: Clique em `Create New Template`. Este será o modelo do email que você receberá.
        -   Personalize o assunto e o corpo do email. Você pode usar variáveis para injetar os dados do formulário. As variáveis devem corresponder aos `name` dos campos do formulário (`index.html`).
        -   Exemplo de corpo do template:
            ```
            Você recebeu uma nova mensagem de: {{name}} ({{email}})

            Assunto: {{subject}}

            Mensagem:
            {{message}}
            ```
        -   Anote o **Template ID**.
    -   **API Keys**: Encontre sua **Public Key** na seção `Account` > `API Keys`.

3.  **Configure as credenciais no projeto:**
    -   Dentro da pasta `js/`, crie um novo arquivo chamado `config.js`.
    -   Adicione o seguinte código a `js/config.js`, substituindo os valores `SUA_PUBLIC_KEY`, `SEU_SERVICE_ID` e `SEU_TEMPLATE_ID` pelas credenciais que você obteve no passo anterior.

    ```javascript
    // js/config.js
    const emailjsConfig = {
        publicKey: "SUA_PUBLIC_KEY",
        serviceId: "SEU_SERVICE_ID",
        templateId: "SEU_TEMPLATE_ID",
    };
    ```

## Uso

Depois de configurar suas credenciais, simplesmente abra o arquivo `index.html` em seu navegador. Preencha os campos do formulário e clique no botão "Enviar". Se tudo estiver configurado corretamente, o email será enviado e uma notificação de sucesso aparecerá na tela.

## Estrutura dos Arquivos

```
.
├── js/
│   ├── config.js   # (Arquivo que você deve criar) Armazena suas credenciais do EmailJS.
│   └── email.js    # Contém a lógica JavaScript para capturar os dados e enviar o email.
├── index.html      # A estrutura HTML do formulário de contato.
├── style.css       # As regras de estilo para a página e o formulário.
└── README.md       # Este arquivo de instruções.
```

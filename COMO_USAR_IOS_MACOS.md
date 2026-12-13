# Como Rodar no iPhone / iPad (iOS) e no MacBook (macOS)

O sistema foi preparado para funcionar desde versões anteriores do iOS (**iOS 12–16**) até as versões mais recentes (**iOS 18 / 26** e **macOS Sequoia / Tahoe**), com suporte completo a Safe Areas (notch / Dynamic Island / Home Bar), prevenção de zoom automático em campos de texto, atalhos de teclado (`⌘K` no Mac) e modo **PWA Offline**.

---

## 1. No MacBook (macOS mais recente)

1. Copie a pasta `roadmap_medicina` para o seu MacBook (via iCloud Drive, AirDrop, pendrive ou Git).
2. Abra o Terminal na pasta e dê permissão ao iniciador uma única vez:
   ```bash
   chmod +x Iniciar_MacOS.command
   ```
3. Dê um **duplo clique em `Iniciar_MacOS.command`** (ou rode `python3 serve_apple.py`).
4. O Safari abrirá automaticamente em `http://localhost:8080/`.
5. **Instalar como App no Dock do MacBook:** no Safari, clique em **Arquivo → Adicionar ao Dock…** (`File → Add to Dock…`). O ícone **CM (Clínica Médica)** passará a abrir como um aplicativo nativo do macOS!

---

## 2. No iPhone ou iPad (iOS mais recente e anteriores)

### Opção A — Pela mesma rede Wi-Fi (Instantâneo em casa)
1. No Windows, dê duplo clique em **`Iniciar_Windows_para_iOS.bat`** (ou no MacBook, use **`Iniciar_MacOS.command`**).
2. O terminal exibirá o endereço da sua rede local, por exemplo:
   `http://192.168.X.X:8080/`
3. No **iPhone ou iPad** (conectado ao mesmo Wi-Fi), abra o **Safari** e acesse esse endereço `http://192.168.X.X:8080/`.
4. Para ficar em tela cheia como aplicativo: toque no botão **Compartilhar** (`↑`) → **Adicionar à Tela de Início** (*Add to Home Screen*).

> **Observação no Windows:** se o iPhone não carregar pelo IP Wi-Fi, permita conexões na porta `8080` no Firewall do Windows (rede privada).

### Opção B — Modo 100% Offline em qualquer lugar (HTTPS gratuito)
O iOS Safari só ativa o **Service Worker offline (`sw.js`)** quando o site é acessado via `https://` (ou `localhost` no próprio MacBook). Para usar offline no hospital/faculdade sem depender do computador ligado:
1. Suba **apenas a pasta `roadmap_medicina/`** gratuitamente no **GitHub Pages**, **Cloudflare Pages** ou **Vercel** (todos oferecem `https://` automático e gratuito).
2. Abra a URL `https://...` no **Safari do iPhone/iPad**.
3. Toque em **Compartilhar → Adicionar à Tela de Início**.
4. A partir da primeira abertura, o `sw.js` salva os scripts, questões e módulos no dispositivo — o progresso, notas e flashcards ficam salvos no `localStorage` do aparelho, e você pode exportar/importar backup em **Ferramentas → + Expandir Roadmap (OCP)**.

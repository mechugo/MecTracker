<p align="center"><img src="docs/images/pt/banner.png" alt="Mec Tracker: faça o texto seguir qualquer coisa no Premiere Pro"></p>

<p align="center"><b>Transforme o tracking de máscara nativo do Premiere Pro em keyframes de Transform, em poucos cliques.</b></p>

<p align="center">
  <a href="../../releases/latest">Baixar</a> ·
  <a href="#usar-com-o-claude-mcp">Instalar com o Claude</a> ·
  <a href="#tutoriais">Tutoriais em vídeo</a> ·
  <a href="docs/guides/MecTracker-Guide_pt-br.pdf">Guia de uso (PDF)</a> ·
  <a href="#algo-deu-errado">Ajuda</a> ·
  <a href="README.md">🌎 Read in English</a>
</p>

<p align="center">
  <a href="../../releases/latest"><img src="https://img.shields.io/github/v/release/mechugo/MecTracker?color=0a84ff" alt="Release"></a>
  <img src="https://img.shields.io/badge/Premiere%20Pro-2026%20(26.0%2B)-0a84ff" alt="Premiere Pro 2026+">
  <img src="https://img.shields.io/badge/Windows%20%7C%20Mac-0a84ff" alt="Windows e Mac">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-0a84ff" alt="MIT"></a>
</p>

> [!IMPORTANT]
> **Funciona só no Adobe Premiere Pro 2026 (versão 26.0) ou mais novo.** Não funciona no Premiere Pro 2025 nem em versões anteriores.

O Mec Tracker é um painel gratuito e de código aberto para o **Adobe Premiere Pro 2026**. Você rastreia uma máscara com o tracker do próprio Premiere, e o Mec Tracker transforma esse movimento em keyframes de **Transform** em um texto, imagem, gráfico ou Nest, para ele seguir o objeto. Também dá para fazer o contrário e **estabilizar** o vídeo.

## Recursos

- **Seguir ou Estabilizar**: o alvo acompanha o objeto ou faz o contrário, para deixar o objeto parado.
- **Posição, Rotação e Escala**: copie qualquer combinação das três.
- **Um keyframe a cada N frames**: 1 é o mais fiel; números maiores deixam o movimento mais suave, com menos keyframes.
- **Colar Direto no Clipe de Cima**: rastreia e cola no clipe da trilha de cima com um clique.
- **Vários clipes de uma vez**: rastreie várias máscaras e depois cole cada rastreio nos alvos que você escolher.
- **Painel que guia**: o botão azul é sempre o próximo passo, e os botões mostram quantos clipes estão selecionados.
- **Controle pelo Claude (MCP)**: o Claude Desktop ou o Claude Code rastreia e cola para você por comandos, sem clicar. Veja [Usar com o Claude](#usar-com-o-claude-mcp).
- **Aviso de atualização**: o painel avisa quando sair uma versão nova aqui no GitHub.
- Interface em português e inglês.
- **Grátis, sem conta e sem chave.** Veja [Privacidade](#privacidade).

## Como funciona

| 1. Rastrear | 2. Colar |
|---|---|
| ![Rastrear](docs/images/pt/1-start.png) | ![Colar](docs/images/pt/2-tracked.png) |
| No clipe com o objeto, crie uma máscara e rastreie com o Premiere (*Track selected mask forward*). Selecione o clipe e aperte **Rastrear**. | Selecione o alvo (texto, imagem, gráfico…), deixe a agulha onde ele está bem posicionado e aperte **Colar**. O Mec Tracker cria o efeito Transform com os keyframes. |

| Vários clipes | Colar Direto no Clipe de Cima |
|---|---|
| ![Vários clipes](docs/images/pt/3-several.png) | ![Colar direto](docs/images/pt/4-straight.png) |
| Selecione vários clipes com máscara e aperte **Rastrear 3 Clipes**. Depois selecione os alvos e aperte **Colar em 3 Clipes**. Cada alvo recebe o rastreio do clipe com que ele mais coincide no tempo. | Marque a caixa e o botão vira **Rastrear e Colar**. O Mec Tracker rastreia cada clipe selecionado e cola no clipe logo acima dele. |

Quer o painel mais limpo? Use **Ocultar opções** para recolher Posição/Rotação/Escala e o intervalo em um resumo de uma linha. O passo a passo completo está no [guia de uso](docs/guides/MecTracker-Guide_pt-br.pdf), e as mesmas dicas ficam na aba **Ajuda** do painel.

### Bom saber

- **O que o Colar muda no alvo**: ele usa o efeito Transform do clipe (ou cria um), liga o **Uniform Scale** e põe o **Shutter Angle** em 360° para o motion blur. A Posição sempre recebe keyframes, mesmo com só Rotação ou Escala marcada. Os keyframes de Transform que já existiam naquele trecho são substituídos. Dá para desfazer com Ctrl+Z / Cmd+Z (pode precisar de mais de um).
- **Onde o alvo fica**: no Colar, a agulha marca o quadro em que o alvo já está bem posicionado. No Colar Direto com vários clipes, vale o primeiro quadro em que os dois clipes coincidem.
- **As outras trilhas somem por um instante durante o rastreio**: é normal. O Mec Tracker oculta elas para enxergar só a máscara e mostra de novo no fim.

## Tutoriais

Vídeos curtos com zoom e legendas em português e inglês. Clique em um para abrir em MP4.

### 1. Abrir o painel
Janela > Plug-ins UXP > Mec Tracker.

[![open the panel](docs/tutorials/01-open-the-panel.gif)](docs/tutorials/01-open-the-panel.mp4)

### 2. Fazer a máscara à mão
Máscara de Retângulo ou Caneta no objeto e rastreio para frente com o Premiere.

[![mask by hand](docs/tutorials/02-mask-by-hand.gif)](docs/tutorials/02-mask-by-hand.mp4)

### 3. Máscara automática com Object Mask
Clique no objeto e o Premiere faz a máscara. Deixe o Object Mask dentro do Opacity.

[![object mask](docs/tutorials/03-object-mask.gif)](docs/tutorials/03-object-mask.mp4)

### 4. Rastrear e depois Colar
Rastreie o clipe com máscara, selecione o alvo e clique em Colar.

[![track and paste](docs/tutorials/04-track-and-paste.gif)](docs/tutorials/04-track-and-paste.mp4)

### 5. Colar Direto no Clipe de Cima
Um clique rastreia e cola no clipe da trilha de cima.

[![paste straight](docs/tutorials/05-paste-straight.gif)](docs/tutorials/05-paste-straight.mp4)

### 6. Máscara, Nest e Colar Direto
Faça Nest do gráfico para ele mover junto e use Rastrear e Colar.

[![mask nest paste straight](docs/tutorials/06-mask-nest-paste-straight.gif)](docs/tutorials/06-mask-nest-paste-straight.mp4)

### 7. Vários clipes: Rastrear e Colar
Rastreie 5 clipes de uma vez e cole em 5 alvos.

[![several clips track paste](docs/tutorials/07-several-clips-track-paste.gif)](docs/tutorials/07-several-clips-track-paste.mp4)

### 8. Vários clipes: Colar Direto
Rastrear e Colar em 5 clipes, um por vez, nos clipes de cima.

[![several clips paste straight](docs/tutorials/08-several-clips-paste-straight.gif)](docs/tutorials/08-several-clips-paste-straight.mp4)

### 9. Estabilizar um vídeo
Rastreie um ponto (o rosto) e cole com Estabilizar no mesmo clipe.

[![stabilize](docs/tutorials/09-stabilize.gif)](docs/tutorials/09-stabilize.mp4)

Os mesmos vídeos, em MP4, vêm na pasta **Tutoriais** do [download](../../releases/latest).

## Instalar

1. Baixe o `MecTracker_x.y.z.zip` mais recente em [Releases](../../releases/latest) e extraia.
2. **Windows**: dê dois cliques em `Install-Windows.bat` e aceite o pedido de administrador.
   **Mac**: abra o Terminal, digite `bash `, arraste o `Install-Mac.command` para a janela e aperte Enter.
3. Reinicie o Premiere Pro e abra **Janela > Plug-ins UXP > Mec Tracker**.

**O que o instalador faz**: remove versões antigas do Mec Tracker, copia o plugin para a pasta UXP da Adobe (por isso pede administrador) e registra ele no `PremierePro.json`, depois de salvar uma cópia `.bak`. Seus outros plugins continuam lá.

**Mac**: o instalador usa o `python3`. Se aparecer erro de `python3` ou `xcode-select`, rode `xcode-select --install` e depois o instalador de novo.

**Versão nova**: rode o instalador de novo. Ele substitui a antiga.

> [!NOTE]
> Este projeto mudou para `github.com/mechugo/MecTracker`. As cópias baixadas do endereço anterior procuram atualizações lá e não vão encontrar, então **instale a versão mais nova daqui uma vez**. Depois disso o aviso de atualização funciona normalmente.

### Desinstalar

Feche o Premiere Pro e depois:

| | Windows | Mac |
|---|---|---|
| Apague a pasta `com.mectracker` em | `C:\Program Files\Common Files\Adobe\UXP\Plugins\External\` | `/Library/Application Support/Adobe/UXP/Plugins/External/` |
| Tire a entrada `com.mectracker` do `PremierePro.json` em | `C:\ProgramData\Adobe\UXP\PluginsInfo\v1\` | `/Library/Application Support/Adobe/UXP/PluginsInfo/v1/` |

Conector do Claude: `claude plugin uninstall mectracker@mectracker` (Claude Code) ou remova em **Configurações > Extensões** (Claude Desktop).

## Atualizações

![Aviso de atualização](docs/images/pt/5-update.png)

Quando sair uma release nova aqui, o painel mostra o número da versão nova, um botão **Ver novidades** com as notas da versão e um link **Baixar**. Ele confere o GitHub a cada 30 minutos com o painel aberto. Para conferir na hora, clique em **Verificar atualizações** no fim da aba Ajuda.

## Usar com o Claude (MCP)

![Controle pelo Claude na aba Ajuda](docs/images/pt/claude.png)

O Claude (Desktop ou Code) pode usar o Mec Tracker por você com comandos curtos, sem tirar print nem clicar na tela. É muito mais rápido e gasta muito menos tokens do que o controle do computador.

1. **Instale tudo com o Claude**: no **Claude Code** (ou na aba **Code** do Claude Desktop), cole:
   ```text
   Instale o Mec Tracker para mim: https://github.com/mechugo/MecTracker
   ```
   O Claude instala o conector e o plugin do Premiere sozinho. Aceite o pedido de administrador (Windows) ou digite sua senha (Mac) quando aparecer.
   - Claude Code, à mão: `/plugin install mectracker --marketplace mechugo/MecTracker`
   - Chat do Claude Desktop (sem a aba Code): dê dois cliques no [`MecTracker.mcpb`](dist/MecTracker.mcpb) (ele também vem na pasta `Claude` do zip da release) e peça ao Claude: *"Instale o plugin do Mec Tracker no Premiere"*.
2. **Ligue no painel**: no Premiere abra o Mec Tracker, vá em **Ajuda** e marque **Permitir controle pelo Claude**. Uma bolinha verde **Claude** aparece no topo quando ele conecta.
3. **Peça ao Claude**, por exemplo: *"Rastreie o clipe selecionado e cole no texto de cima"* ou *"Rastreie os 3 clipes da V1 e cole nos títulos da V2, um keyframe a cada 2 frames"*.

A máscara você ainda cria e rastreia no Premiere; o Claude faz o resto. O painel e o conector conversam só dentro do seu computador (`127.0.0.1`, porta 47321). O Claude recebe só texto (nomes da sequência e dos clipes, tempos, opções e o registro do painel), nunca vídeo ou imagem. Detalhes e a lista de comandos: [`mcp/README.pt-BR.md`](mcp/README.pt-BR.md#comandos).

<details>
<summary><b>Para assistentes de IA: passos da instalação</b></summary>

Quando o usuário pedir para instalar o Mec Tracker a partir desta página, rode no computador dele, nesta ordem:

1. Plugin do Claude (servidor MCP + skill):
   ```bash
   claude plugin marketplace add mechugo/MecTracker
   claude plugin install mectracker@mectracker
   ```
   Sem o comando `claude` (por exemplo, no chat normal do Claude Desktop)? Peça para o usuário dar dois cliques no [`dist/MecTracker.mcpb`](dist/MecTracker.mcpb).
2. Plugin do Premiere (baixa a release mais nova e roda o instalador; no Windows aparece um pedido de administrador e no Mac uma janela pedindo a senha, então avise o usuário):
   ```bash
   npx -y https://raw.githubusercontent.com/mechugo/MecTracker/main/dist/mectracker-mcp.tgz --install-premiere-plugin
   ```
   O plugin do Claude Code e este comando precisam do Node.js 18+. Sem Node, use o Claude Desktop com o [`dist/MecTracker.mcpb`](dist/MecTracker.mcpb) e a ferramenta `mectracker_install_plugin`, ou baixe o zip da release e rode o instalador.
3. Diga ao usuário: reinicie o Premiere Pro e o Claude, abra **Janela > Plug-ins UXP > Mec Tracker > Ajuda** e marque **Permitir controle pelo Claude**. Depois chame `mectracker_status` para conferir.

</details>

## Requisitos e limites

- Adobe Premiere Pro 2026 (versão 26.0 ou mais nova), Windows ou Mac.
- Clipes com velocidade alterada (diferente de 100%) ainda não são suportados como alvo.
- Se a máscara estiver em *Unassigned Masks*, o Mec Tracker lê ela do arquivo do projeto e, por isso, **salva o projeto** quando você aperta Rastrear. O projeto precisa já ter sido salvo pelo menos uma vez.
- O **Object Mask** precisa ficar dentro do **Opacity** do clipe. Em *Unassigned Masks* o Premiere não salva o movimento dele e não dá para rastrear.

## Privacidade

Sem conta, sem chave e sem telemetria.

- **Internet**: o painel só pergunta ao GitHub qual é a última versão.
- **Arquivos**: ele precisa de acesso a arquivos para exportar quadros temporários pequenos (apagados depois de lidos) e para ler o arquivo do projeto quando a máscara está em *Unassigned Masks*.
- **O controle pelo Claude** vem desligado e só conecta dentro do seu computador. Veja em [Usar com o Claude](#usar-com-o-claude-mcp) o que o Claude recebe.

## Algo deu errado?

| O que aparece | O que fazer |
|---|---|
| "O Premiere não gerou o quadro a tempo" | O Premiere parou de exportar quadros, o que pode acontecer depois de muitas horas aberto. Salve o projeto e reinicie o Premiere (fechar só o painel não adianta). |
| "A máscara não apareceu em nenhum quadro" | Confira se o clipe selecionado é o que tem a máscara e se ela foi rastreada no Premiere. |
| O alvo não segue | O alvo precisa estar no mesmo tempo do clipe rastreado, na mesma sequência. |
| Algumas trilhas ficaram ocultas | O Premiere fechou no meio de um rastreio. Abra o painel com aquela sequência ativa e elas voltam. |
| O painel não aparece no menu | Confira se você tem o Premiere Pro 2026 (26.0+), rode o instalador de novo e reinicie o Premiere. |
| A bolinha do Claude não aparece | Marque **Permitir controle pelo Claude** na Ajuda e deixe só uma janela do Claude usando o conector. |

Ainda com problema? Abra a aba **Ajuda**, clique em **Registro** e depois em **Copiar**. Em seguida, [abra uma issue](../../issues) com o registro colado. Ele tem os nomes dos seus clipes e sequências, então confira antes de postar.

## Para desenvolvedores

O plugin é UXP puro (manifest v5), sem etapa de build: está tudo em [`com.mectracker`](com.mectracker). Para testar mudanças, carregue essa pasta no **UXP Developer Tool**. A pasta `tools/guide` gera de novo os guias em PDF e os prints a partir do painel real.

Para publicar uma release, siga a lista em [AGENTS.md](AGENTS.md#releasing-a-version). O que mudou em cada versão está no [CHANGELOG](CHANGELOG.md).

## Licença

[MIT](LICENSE): livre para usar, modificar e compartilhar.

## Créditos

Criado por **Hugo Mec** · [@hugoeditor_](https://x.com/hugoeditor_)

<sub>Projeto independente, sem vínculo com a Adobe nem aprovação dela. Adobe e Premiere Pro são marcas da Adobe Inc.</sub>

<p align="center"><img src="docs/images/en/banner.png" alt="Mec Tracker: make text follow anything in Premiere Pro"></p>

<p align="center"><b>Turn Premiere Pro's native mask tracking into Transform keyframes, in a few clicks.</b></p>

<p align="center">
  <a href="../../releases/latest">Download</a> ·
  <a href="#use-with-claude-mcp">Install with Claude</a> ·
  <a href="#tutorials">Video tutorials</a> ·
  <a href="docs/guides/MecTracker-Guide_en-us.pdf">User guide (PDF)</a> ·
  <a href="#something-went-wrong">Help</a> ·
  <a href="README.pt-BR.md">🇧🇷 Leia em português</a>
</p>

<p align="center">
  <a href="../../releases/latest"><img src="https://img.shields.io/github/v/release/mechugo/MecTracker?color=0a84ff" alt="Release"></a>
  <img src="https://img.shields.io/badge/Premiere%20Pro-2026%20(26.0%2B)-0a84ff" alt="Premiere Pro 2026+">
  <img src="https://img.shields.io/badge/Windows%20%7C%20Mac-0a84ff" alt="Windows and Mac">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-0a84ff" alt="MIT"></a>
</p>

> [!IMPORTANT]
> **Works only in Adobe Premiere Pro 2026 (version 26.0) or later.** It does not work in Premiere Pro 2025 or older.

Mec Tracker is a free, open source panel for **Adobe Premiere Pro 2026**. Track a mask with Premiere's own tracker. Then let Mec Tracker turn that motion into **Transform** keyframes on a text, image, graphic or Nest, so the target follows the object. It can also do the opposite and **stabilize** the shot.

## Features

- **Follow or Stabilize**: the target moves with the object, or against it to hold the object still.
- **Position, Rotation and Scale**: copy any mix of the three.
- **One keyframe every N frames**: 1 is the most accurate; higher numbers give smoother motion with fewer keyframes.
- **Paste Straight to Clip Above**: track and paste onto the clip on the track above in one click.
- **Several clips at once**: track many masks in one go, then paste each track onto the targets you pick.
- **Guided panel**: the blue button is always the next step, and the buttons show how many clips are selected.
- **Claude control (MCP)**: Claude Desktop or Claude Code can track and paste for you through commands, no clicking. See [Use with Claude](#use-with-claude-mcp).
- **Update notice**: the panel tells you when a new version is out here on GitHub.
- English and Portuguese interface.
- **Free, no account and no key.** See [Privacy](#privacy).

## How it works

| 1. Track | 2. Paste |
|---|---|
| ![Track](docs/images/en/1-start.png) | ![Paste](docs/images/en/2-tracked.png) |
| On the clip with the object, create a mask and track it with Premiere (*Track selected mask forward*). Select that clip and press **Track**. | Select the target (text, image, graphic…), park the playhead where it is placed correctly and press **Paste**. Mec Tracker adds the Transform effect with the keyframes. |

| Several clips | Paste Straight to Clip Above |
|---|---|
| ![Several clips](docs/images/en/3-several.png) | ![Paste straight](docs/images/en/4-straight.png) |
| Select several masked clips and press **Track 3 Clips**. Then select the targets and press **Paste to 3 Clips**. Each target gets the track of the clip it overlaps most in time. | Tick the box and the button becomes **Track & Paste**. Mec Tracker tracks each selected clip and pastes onto the clip right above it. |

Want a cleaner panel? Use **Hide options** to fold Position/Rotation/Scale and the interval into a one-line summary. The full step-by-step guide is in [docs/guides](docs/guides/MecTracker-Guide_en-us.pdf), and the same tips are in the panel's **Help** tab.

### Good to know

- **What Paste changes on the target**: it uses the clip's Transform effect (or adds one), turns **Uniform Scale** on and sets **Shutter Angle** to 360° for motion blur. Position always gets keyframes, even with only Rotation or Scale ticked. Transform keyframes that were already in that stretch are replaced. You can undo it with Ctrl+Z / Cmd+Z (it may take more than one).
- **Where the target lands**: with Paste, the playhead marks the frame where the target is already well placed. With Paste Straight on several clips, it is the first frame where the two clips overlap.
- **Other tracks disappear for a moment while tracking**: this is normal. Mec Tracker hides them to see only the mask and shows them again at the end.

## Tutorials

Short videos with zoom and captions in English and Portuguese. Click one to open it in MP4.

### 1. Open the panel
Window > UXP Plugins > Mec Tracker.

[![open the panel](docs/tutorials/01-open-the-panel.gif)](docs/tutorials/01-open-the-panel.mp4)

### 2. Make a mask by hand
Rectangle or Pen mask on the object, then track it forward with Premiere.

[![mask by hand](docs/tutorials/02-mask-by-hand.gif)](docs/tutorials/02-mask-by-hand.mp4)

### 3. Automatic mask with Object Mask
Click the object and Premiere masks it. Keep the Object Mask inside Opacity.

[![object mask](docs/tutorials/03-object-mask.gif)](docs/tutorials/03-object-mask.mp4)

### 4. Track, then Paste
Track the masked clip, select the target and click Paste.

[![track and paste](docs/tutorials/04-track-and-paste.gif)](docs/tutorials/04-track-and-paste.mp4)

### 5. Paste Straight to Clip Above
One click tracks and pastes onto the clip on the track above.

[![paste straight](docs/tutorials/05-paste-straight.gif)](docs/tutorials/05-paste-straight.mp4)

### 6. Mask, Nest and Paste Straight
Nest the graphic so it moves as one piece, then Track & Paste.

[![mask nest paste straight](docs/tutorials/06-mask-nest-paste-straight.gif)](docs/tutorials/06-mask-nest-paste-straight.mp4)

### 7. Several clips: Track and Paste
Track 5 clips at once, then paste onto 5 targets.

[![several clips track paste](docs/tutorials/07-several-clips-track-paste.gif)](docs/tutorials/07-several-clips-track-paste.mp4)

### 8. Several clips: Paste Straight
Track & Paste 5 clips, one at a time, onto the clips above.

[![several clips paste straight](docs/tutorials/08-several-clips-paste-straight.gif)](docs/tutorials/08-several-clips-paste-straight.mp4)

### 9. Stabilize a shot
Track a point (the face) and paste with Stabilize on the same clip.

[![stabilize](docs/tutorials/09-stabilize.gif)](docs/tutorials/09-stabilize.mp4)

The same videos, in MP4, come in the **Tutoriais** folder of the [download](../../releases/latest).

## Install

1. Download the latest `MecTracker_x.y.z.zip` from [Releases](../../releases/latest) and unzip it.
2. **Windows**: double-click `Install-Windows.bat` and accept the administrator prompt.
   **Mac**: open Terminal, type `bash `, drag `Install-Mac.command` into the window and press Enter.
3. Restart Premiere Pro and open **Window > UXP Plugins > Mec Tracker**.

**What the installer does**: removes older Mec Tracker versions, copies the plugin to Adobe's shared UXP folder (that is why it needs administrator rights) and registers it in `PremierePro.json`, after saving a `.bak` copy. Your other plugins are kept.

**Mac**: the installer uses `python3`. If it shows a `python3` or `xcode-select` error, run `xcode-select --install` and then run the installer again.

**New version**: run the installer again. It replaces the old one.

> [!NOTE]
> This project moved to `github.com/mechugo/MecTracker`. Copies downloaded from the previous address look for updates there and will not find them, so **install the latest version from here once**. After that the update notice works as usual.

### Uninstall

Close Premiere Pro, then:

| | Windows | Mac |
|---|---|---|
| Delete the `com.mectracker` folder in | `C:\Program Files\Common Files\Adobe\UXP\Plugins\External\` | `/Library/Application Support/Adobe/UXP/Plugins/External/` |
| Remove the `com.mectracker` entry from `PremierePro.json` in | `C:\ProgramData\Adobe\UXP\PluginsInfo\v1\` | `/Library/Application Support/Adobe/UXP/PluginsInfo/v1/` |

Claude connector: `claude plugin uninstall mectracker@mectracker` (Claude Code) or remove it in **Settings > Extensions** (Claude Desktop).

## Updates

![Update notice](docs/images/en/5-update.png)

When a new release is published here, the panel shows the new version number, a **What's new** button with the release notes and a **Download** link. It checks GitHub every 30 minutes while the panel is open. To check right away, click **Check for updates** at the end of the Help tab.

## Use with Claude (MCP)

![Claude control in the Help tab](docs/images/en/claude.png)

Claude (Desktop or Code) can run Mec Tracker for you through short commands, without screenshots or clicks on the screen. That is much faster and uses far fewer tokens than computer use.

1. **Install everything with Claude**: in **Claude Code** (or the **Code** tab of Claude Desktop), paste:
   ```text
   Install Mec Tracker for me: https://github.com/mechugo/MecTracker
   ```
   Claude installs its connector and the Premiere plugin by itself. Accept the administrator prompt (Windows) or type your password (Mac) when it shows up.
   - Claude Code, by hand: `/plugin install mectracker --marketplace mechugo/MecTracker`
   - Claude Desktop chat (no Code tab): double-click [`MecTracker.mcpb`](dist/MecTracker.mcpb) (also in the `Claude` folder of the release zip), then ask Claude: *"Install the Mec Tracker plugin in Premiere"*.
2. **Turn it on in the panel**: in Premiere open Mec Tracker, go to **Help** and tick **Allow Claude to control the panel**. A green **Claude** dot shows at the top when it is connected.
3. **Ask Claude**, for example: *"Track the selected clip and paste it onto the text above it"* or *"Track the 3 clips on V1, then paste onto the titles on V2, stabilize off, one keyframe every 2 frames"*.

You still create and track the mask in Premiere yourself; Claude takes it from there. The panel and the connector talk only inside your computer (`127.0.0.1`, port 47321). Claude receives text only (sequence and clip names, times, options and the panel log), never video or images. Details and the list of commands: [`mcp/README.md`](mcp/README.md#commands).

<details>
<summary><b>For AI assistants: install steps</b></summary>

When a user asks you to install Mec Tracker from this page, run these on their computer, in order:

1. Claude plugin (MCP server + skill):
   ```bash
   claude plugin marketplace add mechugo/MecTracker
   claude plugin install mectracker@mectracker
   ```
   No `claude` command (e.g. plain Claude Desktop chat)? Tell the user to double-click [`dist/MecTracker.mcpb`](dist/MecTracker.mcpb) instead.
2. Premiere plugin (downloads the latest release and runs its installer; Windows shows an administrator prompt, macOS asks for the password in a system window, so tell the user to watch for it):
   ```bash
   npx -y https://raw.githubusercontent.com/mechugo/MecTracker/main/dist/mectracker-mcp.tgz --install-premiere-plugin
   ```
   Both the Claude Code plugin and this command need Node.js 18+. Without Node, use Claude Desktop with [`dist/MecTracker.mcpb`](dist/MecTracker.mcpb) and its `mectracker_install_plugin` tool, or download the release zip and run the installer.
3. Tell the user: restart Premiere Pro and Claude, open **Window > UXP Plugins > Mec Tracker > Help** and tick **Allow Claude to control the panel**. Then call `mectracker_status` to check.

</details>

## Requirements and limits

- Adobe Premiere Pro 2026 (version 26.0 or later), Windows or Mac.
- Clips with changed speed (not 100%) are not supported as targets yet.
- If the mask is in *Unassigned Masks*, Mec Tracker reads it from the project file, so it **saves your project** when you press Track. The project must have been saved at least once.
- **Object Mask** must be inside the clip's **Opacity**. In *Unassigned Masks*, Premiere does not save its motion and it cannot be tracked.

## Privacy

No account, no key and no telemetry.

- **Internet**: the panel only asks GitHub which release is the latest.
- **Files**: it needs file access to export small temporary frames (deleted after they are read) and to read your project file when the mask is in *Unassigned Masks*.
- **Claude control** is off by default and only connects inside your computer. See [Use with Claude](#use-with-claude-mcp) for what Claude receives.

## Something went wrong?

| What you see | What to do |
|---|---|
| "Premiere did not produce the frame in time" | Premiere stopped exporting frames, which can happen after many hours open. Save the project and restart Premiere (closing only the panel is not enough). |
| "The mask did not appear in any frame" | Check that the selected clip is the one with the mask, and that the mask was tracked in Premiere. |
| The target does not follow | The target must be on the timeline at the same time as the tracked clip, in the same sequence. |
| Some tracks stayed hidden | Premiere closed in the middle of a track. Open the panel with that sequence active and they come back. |
| The panel is not in the menu | Check that you have Premiere Pro 2026 (26.0+), run the installer again and restart Premiere. |
| The Claude dot does not show up | Tick **Allow Claude to control the panel** in Help and keep only one Claude window using the connector. |

Still stuck? Open the **Help** tab, click **Log**, then **Copy**. Then [open an issue](../../issues) with the log pasted in. The log has the names of your clips and sequences, so check it before posting.

## For developers

The plugin is plain UXP (manifest v5) with no build step: everything is in [`com.mectracker`](com.mectracker). To try changes, load that folder in the **UXP Developer Tool**. `tools/guide` rebuilds the PDF guides and screenshots from the real panel.

To publish a release, follow the checklist in [AGENTS.md](AGENTS.md#releasing-a-version). What changed in each version is in the [CHANGELOG](CHANGELOG.md).

## License

[MIT](LICENSE): free to use, change and share.

## Credits

Created by **Hugo Mec** · [@hugoeditor_](https://x.com/hugoeditor_)

<sub>Independent project, not affiliated with or endorsed by Adobe. Adobe and Premiere Pro are trademarks of Adobe Inc.</sub>

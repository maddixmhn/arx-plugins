# ARX OS plugin

Gives a coding agent or agent launcher control of a running ARX: 3D anatomy, live globe, drawing board, engineering and science screens, and every model connected in ARX settings.

ARX must be running: open the ARX AI desktop app, or start ARX with `npm run start -- --hostname 127.0.0.1 --port 38773`. The server has no dependencies and needs Node 22 or newer. It reads the local token from `~/.arx/providers.json`, which ARX creates the first time Settings opens.

## Connect

See the [main README](../../README.md).

`ARX_URL` and `ARX_DATA_DIR` override the address and the settings folder.

## Show a module inside a host app

Open `http://127.0.0.1:38773/?module=anatomy&embed=1` in the host's browser panel. Modules: `anatomy`, `globe`, `board`, `camera`, `engineering`, `science`, `mindlab`.

## Use ARX as a model provider

Point any OpenAI-compatible client at `http://127.0.0.1:38773/api/v1` with the token from ARX settings and the model `arx-auto`, or `provider/model` for one provider. Streaming and tool calls pass through for OpenAI-compatible providers. Claude answers plain, non-streaming requests only.

# socks5-tun

## Requirements
- [bun](https://bun.sh/)
- [tun2socks](https://github.com/xjasonlyu/tun2socks) 2.7.x


## Build

```bash
git clone https://github.com/Aethersan/socks5-tun.git --depth 1
cd socks5-tun
bun install && bun run build
cd dist
```

## Usage

```bash
sudo socks5-tun run <ip> <port> --show-logs
```

## WARP over SOCKS5

To use Cloudflare WARP, add your proxy IP or domain to the WARP split tunnel

```bash
warp-cli tunnel ip add <ip>
warp-cli tunnel domain add <domain>
```

import { Hono } from 'hono'

export const MusicPlayer = new Hono()

const page = String.raw`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#000000">
  <meta name="description" content="Sonic Boom is your personal music player, powered by the JioSaavn API.">
  <title>Sonic Boom | Your sound, your space</title>
  <link rel="manifest" href="/manifest.webmanifest">
  <link rel="icon" href="/icon.svg" type="image/svg+xml">
  <style>:root{color-scheme:dark;--bg:#100f17;--bg2:#15141e;--panel:#1b1925;--panel2:#211f2c;--surface:#272433;--line:rgba(255,255,255,.075);--text:#f6f3fb;--muted:#aaa5b8;--soft:#777286;--accent:#b69aff;--accent2:#8e72ef;--accent3:#f1a6c6;--green:#8fdbb4;--shadow:0 24px 70px rgba(0,0,0,.32);--sidebar:244px;--radius:22px}
    [data-theme="light"]{color-scheme:light;--bg:#f5f3f8;--bg2:#fbfaff;--panel:#fff;--panel2:#f0edf5;--surface:#e9e5f0;--line:rgba(36,24,55,.09);--text:#211b2c;--muted:#6c6578;--soft:#898294;--accent:#7658d5;--accent2:#9878ef;--accent3:#d66e9a;--green:#267c54;--shadow:0 24px 70px rgba(52,35,76,.12)}
    *{box-sizing:border-box}html,body{margin:0;min-height:100%;background:var(--bg);color:var(--text);font-family:'DM Sans',sans-serif}body{overflow:hidden}button,input,select{font:inherit}button{cursor:pointer;border:0;color:inherit}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:3px}a{color:inherit;text-decoration:none}.app-shell{height:100dvh;display:grid;grid-template-columns:var(--sidebar) minmax(0,1fr);background:var(--bg);overflow:hidden}.sidebar{background:var(--bg2);border-right:1px solid var(--line);padding:26px 16px 20px;display:flex;flex-direction:column;gap:28px;min-width:0;z-index:5}.brand{display:flex;align-items:center;gap:11px;padding:0 12px}.brand-mark{width:38px;height:38px;border-radius:13px;display:grid;place-items:center;background:linear-gradient(145deg,#d2b9ff,#9775f3 58%,#6b52c6);box-shadow:0 8px 24px rgba(153,116,242,.26);color:#171021}.brand-mark svg{width:22px;height:22px}.brand-name{font:800 19px 'Manrope',sans-serif;letter-spacing:2.1px}.brand-sub{display:block;font-size:9px;letter-spacing:2.6px;color:var(--soft);font-weight:700;margin-top:1px}.nav-group{display:grid;gap:5px}.nav-label{font-size:10px;letter-spacing:1.8px;text-transform:uppercase;color:var(--soft);font-weight:700;padding:0 13px 9px}.nav-item{display:flex;align-items:center;gap:13px;width:100%;padding:12px 13px;border-radius:13px;background:transparent;color:var(--muted);text-align:left;font-size:13px;font-weight:600;transition:.18s}.nav-item svg{width:18px;height:18px;stroke-width:1.8}.nav-item:hover{background:var(--panel);color:var(--text)}.nav-item.active{background:linear-gradient(100deg,rgba(177,149,255,.17),rgba(177,149,255,.06));color:var(--text)}.nav-item.active svg{color:var(--accent)}.sidebar-playlists{min-height:60px;overflow:auto;display:grid;gap:3px}.side-playlist{padding:8px 13px;color:var(--muted);font-size:12px;text-align:left;border-radius:10px;background:transparent;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.side-playlist:hover{background:var(--panel);color:var(--text)}.sidebar-bottom{margin-top:auto;padding:14px 13px;border:1px solid var(--line);border-radius:16px;background:linear-gradient(145deg,rgba(173,147,255,.10),rgba(255,255,255,.015))}.sidebar-bottom strong{font:700 12px 'Manrope',sans-serif}.sidebar-bottom p{font-size:11px;line-height:1.55;color:var(--muted);margin:6px 0 0}.main-column{min-width:0;display:flex;flex-direction:column;overflow:hidden;position:relative}.topbar{height:82px;flex:0 0 82px;display:flex;align-items:center;gap:18px;padding:0 clamp(18px,3vw,42px);border-bottom:1px solid var(--line);background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(18px);z-index:3}.crumb{font:800 10px 'Manrope',sans-serif;letter-spacing:2.2px;color:var(--soft);white-space:nowrap}.search-wrap{position:relative;max-width:590px;flex:1;margin:0 auto}.searchbox{display:flex;align-items:center;gap:11px;height:43px;padding:0 15px;border:1px solid var(--line);background:var(--panel);border-radius:13px;color:var(--muted)}.searchbox svg{width:17px;height:17px;flex-shrink:0}.searchbox input{background:transparent;border:0;outline:0;color:var(--text);width:100%;font-size:12px}.searchbox input::placeholder{color:var(--soft)}.shortcut{font-size:10px;border:1px solid var(--line);border-radius:6px;padding:3px 6px;color:var(--soft);white-space:nowrap}.top-actions{display:flex;align-items:center;gap:8px}.icon-btn{width:39px;height:39px;border-radius:12px;background:var(--panel);border:1px solid var(--line);display:grid;place-items:center;color:var(--muted);transition:.2s}.icon-btn:hover{color:var(--text);border-color:rgba(177,149,255,.35);transform:translateY(-1px)}.icon-btn svg{width:17px;height:17px}.content{overflow:auto;flex:1;padding:30px clamp(18px,3vw,42px) 130px;scroll-behavior:smooth}.content::-webkit-scrollbar,.sidebar-playlists::-webkit-scrollbar{width:6px}.content::-webkit-scrollbar-thumb,.sidebar-playlists::-webkit-scrollbar-thumb{background:var(--surface);border-radius:10px}.hero{position:relative;min-height:270px;border-radius:25px;overflow:hidden;padding:34px 38px;display:flex;align-items:center;background:radial-gradient(circle at 76% 32%,rgba(213,184,255,.45),transparent 29%),radial-gradient(circle at 90% 90%,rgba(240,147,193,.24),transparent 35%),linear-gradient(115deg,#27203b,#473b67 55%,#252139);box-shadow:var(--shadow)}.hero:after{content:"";position:absolute;width:310px;height:310px;border-radius:50%;right:9%;top:50%;transform:translateY(-50%);border:1px solid rgba(255,255,255,.18);box-shadow:0 0 0 28px rgba(255,255,255,.035),0 0 0 58px rgba(255,255,255,.025),inset 0 0 60px rgba(255,255,255,.08)}.hero-orb{position:absolute;right:15%;top:50%;transform:translateY(-50%) rotate(-18deg);width:190px;height:190px;border-radius:50%;background:radial-gradient(circle at 32% 27%,#f5d9ff,#b79aff 25%,#8366d8 52%,#332653 76%);box-shadow:0 28px 70px rgba(10,6,24,.38),inset -17px -18px 35px rgba(25,12,50,.45);z-index:1}.hero-orb:before{content:"";position:absolute;inset:14px;border-radius:50%;border:1px solid rgba(255,255,255,.42);box-shadow:inset 0 0 0 12px rgba(255,255,255,.04),inset 0 0 0 36px rgba(255,255,255,.05),inset 0 0 0 62px rgba(255,255,255,.05)}.hero-copy{position:relative;z-index:2;max-width:520px}.eyebrow{font-size:10px;letter-spacing:2.2px;text-transform:uppercase;font-weight:700;color:#d7c8ff}.hero h1{font:800 clamp(30px,4vw,47px)/1.05 'Manrope',sans-serif;letter-spacing:-1.8px;margin:13px 0 11px;color:#fff}.hero p{font-size:13px;line-height:1.7;color:rgba(255,255,255,.72);max-width:440px;margin:0}.hero-actions{display:flex;gap:10px;margin-top:22px}.primary-btn,.secondary-btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;padding:11px 17px;border-radius:12px;font-size:12px;font-weight:700;transition:.2s}.primary-btn{background:#f6f1ff;color:#241b36;box-shadow:0 8px 24px rgba(0,0,0,.15)}.primary-btn:hover{transform:translateY(-2px);box-shadow:0 12px 25px rgba(0,0,0,.24)}.secondary-btn{color:#fff;background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.17)}.secondary-btn:hover{background:rgba(255,255,255,.17)}.primary-btn svg,.secondary-btn svg{width:15px;height:15px}.section{margin-top:34px}.section-head{display:flex;align-items:end;justify-content:space-between;gap:14px;margin-bottom:16px}.section-head h2{font:800 18px 'Manrope',sans-serif;letter-spacing:-.5px;margin:0}.section-head p{margin:5px 0 0;color:var(--soft);font-size:11px}.text-button{background:none;color:var(--accent);font-weight:700;font-size:11px;padding:7px}.text-button:hover{text-decoration:underline}.quick-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.quick-card{display:flex;align-items:center;gap:13px;min-width:0;padding:10px;border:1px solid var(--line);background:var(--panel);border-radius:15px;text-align:left;transition:.2s}.quick-card:hover{transform:translateY(-3px);background:var(--panel2);border-color:rgba(177,149,255,.28)}.quick-art{width:49px;height:49px;flex:0 0 49px;border-radius:11px;display:grid;place-items:center;color:#fff;font-size:18px;overflow:hidden;background:linear-gradient(135deg,#9474ea,#d49bc7)}.quick-art img{width:100%;height:100%;object-fit:cover}.quick-card strong{font-size:12px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.quick-card small{display:block;margin-top:4px;color:var(--soft);font-size:10px}.mood-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:13px}.mood-card{height:104px;border-radius:17px;padding:15px;position:relative;overflow:hidden;text-align:left;display:flex;align-items:end;font:800 14px 'Manrope',sans-serif;color:white;isolation:isolate;transition:.22s}.mood-card:hover{transform:translateY(-4px) scale(1.01)}.mood-card:before{content:"";position:absolute;width:115px;height:115px;border-radius:50%;right:-22px;top:-27px;background:rgba(255,255,255,.16);z-index:-1}.mood-card:after{content:"";position:absolute;width:72px;height:72px;border-radius:50%;right:26px;top:15px;border:1px solid rgba(255,255,255,.28);z-index:-1}.mood-card:nth-child(1){background:linear-gradient(130deg,#6f4db6,#b28adf)}.mood-card:nth-child(2){background:linear-gradient(130deg,#267b79,#6fb4a0)}.mood-card:nth-child(3){background:linear-gradient(130deg,#a45675,#dc91ad)}.mood-card:nth-child(4){background:linear-gradient(130deg,#bf783f,#e5b56c)}.song-list{display:grid;gap:3px}.song-row{display:grid;grid-template-columns:34px 44px minmax(0,1fr) minmax(70px,130px) 52px 102px;align-items:center;gap:13px;padding:8px 10px;border-radius:12px;transition:.16s;min-width:0}.song-row:hover{background:var(--panel)}.song-index{font-size:11px;color:var(--soft);text-align:center}.song-cover{width:44px;height:44px;border-radius:9px;object-fit:cover;background:var(--surface)}.song-meta{min-width:0}.song-meta strong{display:block;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.song-meta span{display:block;font-size:10px;color:var(--soft);margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.song-album{font-size:10px;color:var(--soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.song-duration{font-size:10px;color:var(--soft);text-align:right}.row-actions{display:flex;align-items:center;gap:4px;justify-content:end}.tiny-btn{background:transparent;color:var(--soft);width:30px;height:30px;border-radius:9px;display:grid;place-items:center}.tiny-btn:hover{background:var(--surface);color:var(--text)}.tiny-btn svg{width:15px;height:15px}.empty-state{padding:30px 18px;text-align:center;border:1px dashed var(--line);border-radius:17px;color:var(--muted);font-size:12px}.empty-state svg{width:25px;height:25px;color:var(--accent);margin-bottom:9px}.page-title{font:800 clamp(26px,3vw,36px) 'Manrope',sans-serif;letter-spacing:-1px;margin:4px 0 8px}.page-subtitle{font-size:12px;color:var(--muted);margin:0 0 24px}.filter-row{display:flex;gap:7px;flex-wrap:wrap;margin:15px 0 18px}.filter-chip{border:1px solid var(--line);background:var(--panel);color:var(--muted);padding:8px 13px;border-radius:999px;font-size:11px}.filter-chip.active,.filter-chip:hover{background:rgba(177,149,255,.15);color:var(--accent);border-color:rgba(177,149,255,.25)}.search-results-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:16px}.entity-card{min-width:0;text-align:left;padding:10px;border-radius:17px;background:transparent;transition:.2s}.entity-card:hover{background:var(--panel)}.entity-art{width:100%;aspect-ratio:1;object-fit:cover;border-radius:13px;background:var(--surface);box-shadow:0 8px 22px rgba(0,0,0,.10)}.entity-card strong{display:block;font-size:12px;margin-top:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.entity-card span{display:block;font-size:10px;color:var(--soft);margin-top:5px}.player-dock{height:88px;flex:0 0 88px;position:absolute;left:0;right:0;bottom:0;z-index:8;display:grid;grid-template-columns:minmax(190px,1fr) minmax(250px,1.1fr) minmax(130px,.8fr);align-items:center;gap:18px;padding:10px 25px;background:color-mix(in srgb,var(--panel) 94%,transparent);border-top:1px solid var(--line);backdrop-filter:blur(24px);box-shadow:0 -14px 45px rgba(0,0,0,.12)}.dock-track{display:flex;align-items:center;gap:12px;min-width:0;cursor:pointer}.dock-cover{width:54px;height:54px;border-radius:10px;object-fit:cover;background:var(--surface);flex:0 0 54px}.dock-copy{min-width:0}.dock-copy strong{font-size:12px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.dock-copy span{font-size:10px;color:var(--soft);display:block;margin-top:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.dock-like{background:none;color:var(--muted);display:grid;place-items:center;padding:7px}.dock-like svg{width:16px;height:16px}.dock-controls{display:grid;justify-items:center;gap:7px}.control-line{display:flex;align-items:center;gap:18px}.control-btn{background:transparent;color:var(--muted);display:grid;place-items:center;padding:4px}.control-btn:hover{color:var(--text)}.control-btn svg{width:16px;height:16px}.control-btn.play{width:34px;height:34px;border-radius:50%;background:var(--text);color:var(--bg);padding:0}.control-btn.play svg{width:15px;height:15px;fill:currentColor}.progress-line{display:flex;align-items:center;gap:9px;width:min(100%,420px)}.progress-line span{font-size:9px;color:var(--soft);font-variant-numeric:tabular-nums}.range{appearance:none;-webkit-appearance:none;height:3px;border-radius:10px;background:var(--surface);width:100%;cursor:pointer;accent-color:var(--accent)}.range::-webkit-slider-thumb{appearance:none;width:9px;height:9px;border-radius:50%;background:var(--accent)}.dock-tools{display:flex;align-items:center;justify-content:end;gap:10px}.dock-tools .tiny-btn{width:32px;height:32px}.volume{width:78px}.now-playing{position:fixed;inset:0;z-index:20;background:var(--bg);overflow:auto;display:none}.now-playing.open{display:block;animation:fadeIn .24s ease}.np-bg{position:absolute;inset:0;background:radial-gradient(ellipse at 48% 35%,rgba(143,113,216,.20),transparent 43%),var(--bg);pointer-events:none}.np-top{position:relative;display:flex;align-items:center;justify-content:space-between;padding:24px clamp(18px,4vw,54px);z-index:1}.np-top .brand{padding:0}.np-top-label{text-align:center;font-size:10px;letter-spacing:2px;color:var(--soft);font-weight:700}.np-layout{position:relative;z-index:1;max-width:1180px;margin:10px auto 70px;padding:0 30px;display:grid;grid-template-columns:minmax(280px,1fr) minmax(280px,.9fr);gap:clamp(35px,7vw,100px);align-items:center}.np-art-wrap{position:relative;max-width:520px;width:100%;margin:auto}.np-art-wrap:before{content:"";position:absolute;inset:8% -7%;background:radial-gradient(ellipse,rgba(168,130,239,.26),transparent 68%);filter:blur(25px)}.np-art{position:relative;width:100%;aspect-ratio:1;object-fit:cover;border-radius:22px;box-shadow:0 34px 90px rgba(0,0,0,.38);background:var(--panel)}.np-info{min-width:0}.np-kicker{color:var(--accent);font-size:10px;letter-spacing:2.5px;font-weight:800;text-transform:uppercase}.np-title{font:800 clamp(29px,4vw,48px)/1.12 'Manrope',sans-serif;letter-spacing:-1.5px;margin:14px 0 8px;overflow-wrap:anywhere}.np-artist{font-size:14px;color:var(--muted)}.np-album{font-size:11px;color:var(--soft);margin-top:8px}.np-controls{margin-top:38px}.np-progress{display:flex;align-items:center;gap:11px}.np-progress span{font-size:10px;color:var(--soft);font-variant-numeric:tabular-nums}.np-control-row{display:flex;align-items:center;justify-content:center;gap:clamp(16px,3vw,30px);margin:25px 0}.np-control-row .control-btn svg{width:21px;height:21px}.np-control-row .control-btn.play{width:58px;height:58px}.np-control-row .control-btn.play svg{width:23px;height:23px}.np-bottom-tools{display:flex;justify-content:space-between;align-items:center;margin-top:20px}.np-bottom-tools .tiny-btn{width:auto;display:flex;gap:8px;font-size:11px}@keyframes fadeIn{from{opacity:0}to{opacity:1}}.queue-drawer{position:fixed;right:0;top:0;bottom:0;width:min(390px,100vw);z-index:30;background:var(--bg2);border-left:1px solid var(--line);box-shadow:var(--shadow);padding:24px;transform:translateX(105%);transition:.25s;display:flex;flex-direction:column}.queue-drawer.open{transform:translateX(0)}.drawer-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:20px}.drawer-head h3{font:800 18px 'Manrope',sans-serif;margin:0}.queue-list{overflow:auto;display:grid;gap:5px}.queue-item{display:flex;align-items:center;gap:10px;padding:9px;border-radius:11px;background:transparent;text-align:left}.queue-item:hover,.queue-item.current{background:var(--panel)}.queue-item img{width:40px;height:40px;border-radius:8px;object-fit:cover}.queue-item strong{font-size:11px;display:block}.queue-item span{font-size:10px;color:var(--soft);display:block;margin-top:4px}.modal-backdrop{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:40;display:none;place-items:center;padding:18px}.modal-backdrop.open{display:grid}.modal{width:min(410px,100%);background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:23px;box-shadow:var(--shadow)}.modal h3{font:800 18px 'Manrope',sans-serif;margin:0 0 7px}.modal p{font-size:11px;color:var(--muted);margin:0 0 17px;line-height:1.5}.field{width:100%;height:43px;border:1px solid var(--line);background:var(--bg2);border-radius:11px;color:var(--text);padding:0 13px;font-size:12px}.modal-actions{display:flex;justify-content:end;gap:8px;margin-top:17px}.plain-btn{padding:10px 14px;border-radius:10px;background:var(--surface);font-size:11px;color:var(--muted)}.status-toast{position:fixed;bottom:108px;left:50%;transform:translate(-50%,15px);opacity:0;pointer-events:none;background:var(--text);color:var(--bg);padding:10px 15px;border-radius:12px;font-size:11px;font-weight:700;z-index:60;transition:.2s;box-shadow:var(--shadow)}.status-toast.show{opacity:1;transform:translate(-50%,0)}.mobile-nav{display:none}.loading{color:var(--soft);font-size:12px;padding:20px}.search-hint{font-size:11px;color:var(--soft);margin:15px 0}.quality-select{background:var(--panel2);border:1px solid var(--line);border-radius:9px;color:var(--muted);padding:7px 9px;font-size:10px;max-width:115px}
    @media(max-width:1050px){:root{--sidebar:205px}.quick-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.hero-orb{right:8%;width:155px;height:155px}.song-row{grid-template-columns:25px 42px minmax(0,1fr) 45px 102px}.song-album{display:none}}
    @media(max-width:760px){body{overflow:hidden}.app-shell{grid-template-columns:1fr}.sidebar{display:none}.topbar{height:68px;flex-basis:68px;padding:0 14px;gap:10px}.crumb{display:none}.search-wrap{margin:0}.shortcut{display:none}.top-actions{gap:5px}.icon-btn{width:35px;height:35px}.content{padding:18px 14px 190px}.hero{min-height:260px;padding:25px 23px;align-items:flex-start}.hero-copy{max-width:75%}.hero h1{font-size:34px}.hero p{font-size:11px}.hero-orb{width:110px;height:110px;right:-1%;top:70%;opacity:.8}.hero:after{width:170px;height:170px;right:-8%;top:72%}.hero-actions{margin-top:17px}.primary-btn,.secondary-btn{padding:10px 12px;font-size:10px}.quick-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.quick-card{padding:8px;gap:9px}.quick-art{width:42px;height:42px;flex-basis:42px}.quick-card strong{font-size:10px}.quick-card small{font-size:9px}.mood-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.mood-card{height:86px}.section{margin-top:27px}.section-head h2{font-size:16px}.song-row{grid-template-columns:18px 40px minmax(0,1fr) 98px;gap:8px;padding:7px 4px}.song-cover{width:40px;height:40px}.song-duration{display:none}.row-actions{gap:0}.song-meta strong{font-size:11px}.song-meta span{font-size:9px}.player-dock{height:76px;bottom:62px;flex-basis:76px;grid-template-columns:minmax(0,1fr) auto;gap:9px;padding:8px 12px}.dock-cover{width:44px;height:44px;flex-basis:44px}.dock-like,.dock-tools,.dock-controls .progress-line,.dock-controls .control-line .secondary-mini{display:none}.dock-controls{display:flex;justify-content:end}.control-line{gap:14px}.control-btn.play{width:37px;height:37px}.mobile-nav{position:absolute;display:grid;grid-template-columns:repeat(4,1fr);height:62px;bottom:0;left:0;right:0;background:var(--bg2);border-top:1px solid var(--line);z-index:9;padding-bottom:env(safe-area-inset-bottom)}.mobile-nav button{display:grid;justify-items:center;align-content:center;gap:4px;color:var(--soft);background:transparent;font-size:9px}.mobile-nav button svg{width:18px;height:18px}.mobile-nav button.active{color:var(--accent)}.np-layout{grid-template-columns:1fr;gap:25px;margin:0 auto 45px;padding:0 23px;max-width:550px}.np-art-wrap{max-width:min(72vw,360px)}.np-top{padding:15px}.np-top .brand{gap:8px}.np-top .brand-mark{width:31px;height:31px}.np-top .brand-name{font-size:14px}.np-top-label{font-size:8px}.np-title{font-size:29px;margin:8px 0}.np-artist{font-size:12px}.np-controls{margin-top:22px}.np-control-row{margin:17px 0}.np-control-row .control-btn.play{width:52px;height:52px}.visualizer{height:30px;margin-top:12px}.visualizer i{width:2px}.visualizer.playing i{animation-duration:.8s}.np-bottom-tools{margin-top:10px}.np-bottom-tools .tiny-btn{font-size:10px}.status-toast{bottom:150px}.search-results-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.entity-card{padding:7px}.entity-card strong{font-size:11px}.entity-card span{font-size:9px}}
    @media(max-width:380px){.hero-copy{max-width:83%}.hero-orb{right:-12%;opacity:.55}.hero h1{font-size:30px}.top-actions .icon-btn:last-child{display:none}.control-line{gap:10px}}

:root{
  color-scheme:dark;
  --label:#F6F3F9;--label-2:#C7C5D0;--label-3:#9995A5;
  --bg:#111218;--bg2:#1B1C24;--bg-grouped:#111218;--bg-cell:#1B1C24;
  --panel:#1B1C24;--panel2:#242630;--surface:#30323D;--fill:rgba(150,150,164,.23);--fill-2:rgba(150,150,164,.14);
  --line:rgba(255,255,255,.085);--separator:rgba(255,255,255,.12);
  --text:var(--label);--muted:var(--label-2);--soft:#B0ADBB;
  --accent:#B9A5FF;--accent-text:#C2B4FF;--accent-fill:#6754C7;--accent2:#8E7BE4;--accent3:#D5A6C8;
  --green:#B8DB75;--signal:#C8E47B;--glass-bg:rgba(29,30,38,.74);--glass-border:rgba(255,255,255,.13);--glass-highlight:rgba(255,255,255,.12);--record-a:#252331;--record-b:#343141;--record-c:#211F2B;--record-center:#1B1925;--record-hole:#F5EBD6;--record-hole-border:#312A3E;--record-caption:#D7CFFF;--record-caption-bg:rgba(20,17,30,.60);--record-outline:rgba(255,255,255,.16);
  --shadow:0 24px 80px rgba(0,0,0,.34);--sidebar:256px;--radius:22px;
  font-synthesis:none;
}
[data-theme="light"]{
  color-scheme:light;
  --label:#191A22;--label-2:#535462;--label-3:#73717D;
  --bg:#F4F1EB;--bg2:#FFFFFF;--bg-grouped:#F4F1EB;--bg-cell:#FFFFFF;
  --panel:#FFFFFF;--panel2:#EBE8E1;--surface:#E3DFD7;--fill:rgba(88,88,100,.18);--fill-2:rgba(88,88,100,.10);
  --line:rgba(31,30,42,.10);--separator:rgba(31,30,42,.13);
  --text:var(--label);--muted:var(--label-2);--soft:#666674;
  --accent:#6049C5;--accent-text:#5741B3;--accent-fill:#5A42BA;--accent2:#826CE0;--accent3:#B36E91;
  --green:#397B45;--signal:#A3C95C;--glass-bg:rgba(255,255,255,.72);--glass-border:rgba(255,255,255,.78);--glass-highlight:rgba(255,255,255,.9);--record-a:#D7D2E1;--record-b:#C6BED6;--record-c:#ECE7F1;--record-center:#F4F1EB;--record-hole:#5741B3;--record-hole-border:#FFFFFF;--record-caption:#5741B3;--record-caption-bg:rgba(255,255,255,.78);--record-outline:rgba(40,33,55,.15);
  --shadow:0 22px 70px rgba(45,39,58,.12);
}
*{box-sizing:border-box}
html,body{margin:0;min-height:100%;background:var(--bg);color:var(--text);font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;font-size:16px}
body{overflow:hidden}
button,input,select{font:inherit}
button{cursor:pointer;border:0;color:inherit}
button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
button:disabled{cursor:not-allowed;opacity:.55}
::selection{background:rgba(137,111,220,.28)}
.app-shell{height:100dvh;display:grid;grid-template-columns:var(--sidebar) minmax(0,1fr);background:var(--bg);overflow:hidden}
.sidebar{
  background:var(--glass-bg);border-right:1px solid var(--glass-border);padding:26px 16px 18px;
  display:flex;flex-direction:column;gap:26px;min-width:0;z-index:5;backdrop-filter:blur(24px) saturate(180%);
  -webkit-backdrop-filter:blur(24px) saturate(180%);
}
.brand{display:flex;align-items:center;gap:11px;padding:0 10px}
.brand-mark{width:39px;height:39px;border-radius:14px;display:grid;place-items:center;background:linear-gradient(145deg,#E9DEFF,#A996F2 58%,#6D56C8);box-shadow:0 8px 24px rgba(120,91,202,.22);color:#211832}
.brand-mark svg{width:21px;height:21px}
.brand-name{font-size:1.08rem;font-weight:800;letter-spacing:.11em}
.brand-sub{display:block;font-size:.58rem;letter-spacing:.18em;color:var(--soft);font-weight:700;margin-top:2px}
.nav-group{display:grid;gap:4px}
.nav-label{font-size:.65rem;letter-spacing:.14em;text-transform:uppercase;color:var(--soft);font-weight:700;padding:0 12px 8px}
.nav-item{display:flex;align-items:center;gap:12px;width:100%;min-height:46px;padding:9px 12px;border-radius:12px;background:transparent;color:var(--muted);text-align:left;font-size:.9rem;font-weight:550;transition:background .18s,color .18s}
.nav-item svg{width:19px;height:19px;stroke-width:1.8;flex-shrink:0}
.nav-item:hover{background:var(--fill-2);color:var(--text)}
.nav-item.active{background:var(--fill);color:var(--text);font-weight:650}
.nav-item.active svg{color:var(--accent-text)}
.sidebar-playlists{min-height:60px;overflow:auto;display:grid;gap:3px}
.side-playlist{min-height:40px;padding:8px 12px;color:var(--muted);font-size:.82rem;text-align:left;border-radius:10px;background:transparent;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.side-playlist:hover{background:var(--fill-2);color:var(--text)}
.sidebar-bottom{margin-top:auto;padding:15px 14px;border:1px solid var(--line);border-radius:17px;background:linear-gradient(145deg,rgba(142,123,228,.13),rgba(255,255,255,.015))}
.sidebar-bottom strong{font-size:.82rem;font-weight:700}
.sidebar-bottom p{font-size:.75rem;line-height:1.5;color:var(--muted);margin:6px 0 0}
.main-column{min-width:0;display:flex;flex-direction:column;overflow:hidden;position:relative}
.topbar{
  height:76px;flex:0 0 76px;display:flex;align-items:center;gap:20px;padding:0 clamp(22px,3.4vw,48px);
  border-bottom:1px solid var(--line);background:var(--glass-bg);backdrop-filter:blur(24px) saturate(180%);
  -webkit-backdrop-filter:blur(24px) saturate(180%);z-index:3;
}
.crumb{font-size:.68rem;font-weight:750;letter-spacing:.15em;color:var(--soft);white-space:nowrap}
.search-wrap{position:relative;max-width:620px;flex:1;margin:0 auto}
.searchbox{display:flex;align-items:center;gap:11px;height:46px;padding:0 15px;border:1px solid var(--line);background:var(--fill-2);border-radius:15px;color:var(--muted)}
.searchbox svg{width:18px;height:18px;flex-shrink:0}
.searchbox input{background:transparent;border:0;outline:0;color:var(--text);width:100%;font-size:.9rem;min-width:0}
.searchbox input::placeholder{color:var(--soft)}
.shortcut{font-size:.68rem;border:1px solid var(--line);border-radius:7px;padding:4px 7px;color:var(--soft);white-space:nowrap}
.top-actions{display:flex;align-items:center;gap:8px}
.icon-btn{width:44px;height:44px;border-radius:14px;background:var(--fill-2);border:1px solid var(--line);display:grid;place-items:center;color:var(--muted);transition:background .18s,color .18s}
.icon-btn:hover{color:var(--text);background:var(--fill)}
.icon-btn svg{width:18px;height:18px}
.content{overflow:auto;flex:1;padding:30px clamp(22px,3.4vw,48px) 132px;scroll-behavior:smooth}
.content::-webkit-scrollbar,.sidebar-playlists::-webkit-scrollbar,.queue-list::-webkit-scrollbar{width:6px}
.content::-webkit-scrollbar-thumb,.sidebar-playlists::-webkit-scrollbar-thumb,.queue-list::-webkit-scrollbar-thumb{background:var(--surface);border-radius:10px}
.home-wrap{max-width:1560px;margin:0 auto}
.hero{
  min-height:340px;border-radius:30px;overflow:hidden;padding:clamp(28px,4vw,54px);
  display:grid;grid-template-columns:minmax(0,1fr) minmax(260px,35%);align-items:center;gap:20px;
  background:radial-gradient(circle at 75% 28%,rgba(167,144,231,.24),transparent 34%),linear-gradient(112deg,#211D30 0%,#2B2440 56%,#201D2D 100%);
  color:#F8F5FF;box-shadow:var(--shadow);position:relative;isolation:isolate;
}
.hero:before{content:"";position:absolute;inset:0;z-index:-1;opacity:.23;background:radial-gradient(ellipse at 78% 100%,rgba(220,190,148,.27),transparent 34%),linear-gradient(140deg,transparent 52%,rgba(255,255,255,.06))}
.hero-copy{position:relative;z-index:2;max-width:620px}
.eyebrow{display:flex;align-items:center;gap:9px;font-size:.68rem;letter-spacing:.18em;text-transform:uppercase;font-weight:750;color:#D6C9FF}
.signal-dot{width:7px;height:7px;border-radius:50%;background:#C8E47B;box-shadow:0 0 0 5px rgba(200,228,123,.12)}
.hero h1{font-size:clamp(2.45rem,4.3vw,4rem);font-weight:760;line-height:1.02;letter-spacing:-.055em;margin:16px 0 14px;color:#fff}
.hero h1 em{font-style:normal;color:#C6B6FF}
.hero p{font-size:1rem;line-height:1.55;color:rgba(248,245,255,.78);max-width:475px;margin:0}
.hero-actions{display:flex;gap:10px;margin-top:25px;flex-wrap:wrap}
.primary-btn,.secondary-btn{min-height:46px;display:inline-flex;align-items:center;justify-content:center;gap:9px;padding:0 18px;border-radius:14px;font-size:.88rem;font-weight:700;transition:transform .15s,opacity .15s,background .15s}
.primary-btn{background:#fff;color:#27213A;box-shadow:0 7px 22px rgba(0,0,0,.16)}
.primary-btn:hover{transform:translateY(-1px)}
.secondary-btn{color:#fff;background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.2)}
.secondary-btn:hover{background:rgba(255,255,255,.17)}
.primary-btn svg,.secondary-btn svg{width:17px;height:17px}
.hero-art-stack{width:min(100%,310px);aspect-ratio:1;justify-self:center;position:relative;display:grid;place-items:center}
.hero-record{
  width:88%;aspect-ratio:1;border-radius:50%;position:relative;display:grid;place-items:center;
  background:repeating-radial-gradient(circle at center,var(--record-a) 0 2px,var(--record-b) 3px 4px,var(--record-c) 5px 7px);
  box-shadow:0 25px 65px rgba(0,0,0,.22),inset 0 0 0 1px var(--record-outline);
  animation:record-float 7s ease-in-out infinite;
}
.hero-record:before{content:"";position:absolute;inset:7%;border-radius:50%;border:1px solid var(--record-outline);box-shadow:0 0 0 14px color-mix(in srgb,var(--record-outline) 28%,transparent),0 0 0 30px color-mix(in srgb,var(--record-outline) 18%,transparent)}
.hero-record img{width:56%;height:56%;border-radius:50%;object-fit:cover;background:var(--surface);border:5px solid var(--record-center);box-shadow:0 5px 24px rgba(0,0,0,.45)}
.hero-record .record-hole{position:absolute;width:8px;height:8px;border-radius:50%;background:var(--record-hole);border:2px solid var(--record-hole-border);z-index:2}
.hero-caption{position:absolute;right:-4px;bottom:12%;font-size:.62rem;letter-spacing:.16em;font-weight:750;color:var(--record-caption);background:var(--record-caption-bg);border:1px solid var(--record-outline);padding:8px 11px;border-radius:999px;backdrop-filter:blur(12px)}
.section{margin:36px 0 0}
.section-head{display:flex;align-items:end;justify-content:space-between;gap:14px;margin-bottom:16px}
.section-head h2{font-size:1.35rem;font-weight:740;letter-spacing:-.035em;margin:0}
.section-head p{margin:5px 0 0;color:var(--soft);font-size:.84rem}
.text-button{min-height:44px;background:none;color:var(--accent-text);font-weight:700;font-size:.82rem;padding:7px 9px;border-radius:10px}
.text-button:hover{background:var(--fill-2)}
.mood-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.mood-card{height:116px;border-radius:19px;padding:16px;position:relative;overflow:hidden;text-align:left;display:flex;align-items:end;font-size:1rem;font-weight:730;color:#fff;isolation:isolate;transition:transform .18s,filter .18s}
.mood-card:hover{transform:translateY(-2px);filter:saturate(1.08)}
.mood-card:before{content:"";position:absolute;width:130px;height:130px;border-radius:50%;right:-27px;top:-43px;border:1px solid rgba(255,255,255,.24);box-shadow:0 0 0 10px rgba(255,255,255,.04),0 0 0 24px rgba(255,255,255,.025);z-index:-1}
.mood-card:after{content:"";position:absolute;width:57px;height:57px;border-radius:50%;right:21px;top:19px;background:rgba(255,255,255,.13);z-index:-1}
.mood-card:nth-child(1){background:linear-gradient(125deg,#514276,#8970BB)}
.mood-card:nth-child(2){background:linear-gradient(125deg,#245D61,#4B8C87)}
.mood-card:nth-child(3){background:linear-gradient(125deg,#78465F,#B8798E)}
.mood-card:nth-child(4){background:linear-gradient(125deg,#81572F,#B58A4B)}
.song-list{display:grid;gap:3px}
.song-row{display:grid;grid-template-columns:30px 50px minmax(0,1fr) minmax(90px,180px) 54px 132px;align-items:center;gap:13px;padding:8px 10px;border-radius:14px;transition:background .16s;min-width:0;min-height:68px}
.song-row:hover{background:var(--fill-2)}
.song-index{font-size:.78rem;color:var(--soft);text-align:center;font-variant-numeric:tabular-nums}
.song-cover{width:50px;height:50px;border-radius:10px;object-fit:cover;background:var(--surface)}
.song-meta{min-width:0}
.song-meta strong{display:block;font-size:.9rem;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.song-meta span{display:block;font-size:.78rem;color:var(--muted);margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.song-album{font-size:.78rem;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.song-duration{font-size:.76rem;color:var(--soft);text-align:right;font-variant-numeric:tabular-nums}
.row-actions{display:flex;align-items:center;gap:3px;justify-content:end}
.tiny-btn{background:transparent;color:var(--soft);width:40px;height:40px;border-radius:12px;display:grid;place-items:center;gap:5px}
.tiny-btn:hover,.tiny-btn.active{background:var(--fill-2);color:var(--accent-text)}
.tiny-btn svg{width:17px;height:17px}
.empty-state{padding:36px 20px;text-align:center;border:1px dashed var(--line);border-radius:18px;color:var(--muted);font-size:.88rem;line-height:1.5}
.empty-state svg{width:27px;height:27px;color:var(--accent-text);margin-bottom:9px}
.page-title{font-size:clamp(1.9rem,3vw,2.5rem);font-weight:760;letter-spacing:-.05em;margin:4px 0 8px}
.page-subtitle{font-size:.9rem;color:var(--muted);margin:0 0 24px;line-height:1.5}
.filter-row{display:flex;gap:7px;flex-wrap:wrap;margin:17px 0 20px}
.filter-chip{border:1px solid var(--line);background:var(--fill-2);color:var(--muted);min-height:42px;padding:8px 15px;border-radius:999px;font-size:.82rem;font-weight:620}
.filter-chip.active,.filter-chip:hover{background:var(--fill);color:var(--accent-text);border-color:rgba(153,130,226,.28)}
.search-results-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(162px,1fr));gap:13px}
.entity-card{min-width:0;text-align:left;padding:10px;border-radius:18px;background:transparent;transition:background .18s;display:block}
.entity-card:hover{background:var(--fill-2)}
.entity-art{width:100%;aspect-ratio:1;object-fit:cover;border-radius:15px;background:var(--surface);box-shadow:0 8px 22px rgba(0,0,0,.09)}
.entity-card strong{display:block;font-size:.86rem;font-weight:650;margin-top:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.entity-card span{display:block;font-size:.76rem;color:var(--muted);margin-top:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.result-section{margin:25px 0 0}
.result-section:first-child{margin-top:0}
.result-section-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}
.result-section-head h2{font-size:1.08rem;margin:0;font-weight:700}
.result-section-head span{font-size:.76rem;color:var(--soft)}
.hero-entity{display:grid;grid-template-columns:150px minmax(0,1fr);align-items:end;gap:22px;padding:22px;margin:0 0 28px;border:1px solid var(--line);background:var(--panel);border-radius:24px}
.hero-entity img{width:150px;height:150px;object-fit:cover;border-radius:17px;background:var(--surface)}
.hero-entity .eyebrow{color:var(--accent-text)}
.hero-entity h1{font-size:clamp(1.8rem,3vw,2.6rem);line-height:1.06;letter-spacing:-.045em;margin:10px 0}
.hero-entity p{font-size:.88rem;color:var(--muted);margin:0 0 14px;line-height:1.5}
.hero-entity .entity-actions{display:flex;gap:8px;flex-wrap:wrap}
.player-dock{
  height:94px;flex:0 0 94px;position:absolute;left:0;right:0;bottom:0;z-index:8;
  display:grid;grid-template-columns:minmax(210px,1fr) minmax(270px,1.15fr) minmax(150px,.8fr);
  align-items:center;gap:18px;padding:10px 27px;background:var(--glass-bg);border-top:1px solid var(--glass-border);
  backdrop-filter:blur(24px) saturate(180%);-webkit-backdrop-filter:blur(24px) saturate(180%);box-shadow:0 -10px 35px rgba(0,0,0,.10)
}
.dock-track{display:flex;align-items:center;gap:12px;min-width:0;cursor:pointer}
.dock-cover{width:58px;height:58px;border-radius:11px;object-fit:cover;background:var(--surface);flex:0 0 58px}
.dock-copy{min-width:0}
.dock-copy strong{font-size:.85rem;font-weight:650;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dock-copy span{font-size:.76rem;color:var(--muted);display:block;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dock-like{background:none;color:var(--muted);display:grid;place-items:center;width:42px;height:42px;border-radius:12px}
.dock-like:hover{background:var(--fill-2);color:var(--accent-text)}
.dock-like svg{width:18px;height:18px}
.dock-controls{display:grid;justify-items:center;gap:6px}
.control-line{display:flex;align-items:center;gap:19px}
.control-btn{background:transparent;color:var(--muted);display:grid;place-items:center;width:40px;height:40px;border-radius:50%;padding:0}
.control-btn:hover,.control-btn.active{color:var(--accent-text);background:var(--fill-2)}
.control-btn svg{width:18px;height:18px}
.control-btn.play{width:40px;height:40px;border-radius:50%;background:var(--text);color:var(--bg);padding:0}
.control-btn.play:hover{transform:scale(1.04)}
.control-btn.play svg{width:17px;height:17px;fill:currentColor}
.progress-line{display:flex;align-items:center;gap:9px;width:min(100%,480px)}
.progress-line span{font-size:.67rem;color:var(--soft);font-variant-numeric:tabular-nums}
.range{appearance:none;-webkit-appearance:none;height:4px;border-radius:10px;background:var(--surface);width:100%;cursor:pointer;accent-color:var(--accent)}
.range::-webkit-slider-thumb{appearance:none;width:10px;height:10px;border-radius:50%;background:var(--accent)}
.range::-moz-range-thumb{width:10px;height:10px;border:0;border-radius:50%;background:var(--accent)}
.dock-tools{display:flex;align-items:center;justify-content:end;gap:8px}
.dock-tools .tiny-btn{width:40px;height:40px}
.volume{width:86px}
.now-playing{position:fixed;inset:0;z-index:20;background:var(--bg);overflow:auto;display:none}
.now-playing.open{display:block;animation:fadeIn .22s ease}
.np-bg{position:fixed;inset:0;background:radial-gradient(ellipse at 25% 18%,rgba(139,115,220,.17),transparent 43%),radial-gradient(ellipse at 80% 80%,rgba(202,167,136,.08),transparent 40%),var(--bg);pointer-events:none}
.np-top{position:relative;display:flex;align-items:center;justify-content:space-between;padding:22px clamp(18px,4vw,55px);z-index:1}
.np-top .brand{padding:0}
.np-top-label{text-align:center;font-size:.68rem;letter-spacing:.19em;color:var(--soft);font-weight:750}
.np-layout{position:relative;z-index:1;max-width:1160px;margin:10px auto 70px;padding:0 30px;display:grid;grid-template-columns:minmax(270px,1fr) minmax(300px,.9fr);gap:clamp(35px,7vw,95px);align-items:center}
.np-art-wrap{position:relative;max-width:500px;width:100%;margin:auto}
.np-art-wrap:before{content:"";position:absolute;inset:8% -7%;background:radial-gradient(ellipse,rgba(155,130,224,.22),transparent 68%);filter:blur(25px)}
.np-art{position:relative;width:100%;aspect-ratio:1;object-fit:cover;border-radius:24px;box-shadow:0 30px 85px rgba(0,0,0,.25);background:var(--panel)}
.np-info{min-width:0}
.np-kicker{color:var(--accent-text);font-size:.7rem;letter-spacing:.18em;font-weight:780;text-transform:uppercase}
.np-title{font-size:clamp(2rem,4vw,3rem);font-weight:760;line-height:1.12;letter-spacing:-.05em;margin:14px 0 8px;overflow-wrap:anywhere}
.np-artist{font-size:1rem;color:var(--muted)}
.np-album{font-size:.82rem;color:var(--soft);margin-top:8px}
.np-controls{margin-top:34px}
.np-progress{display:flex;align-items:center;gap:11px}
.np-progress span{font-size:.74rem;color:var(--soft);font-variant-numeric:tabular-nums}
.np-control-row{display:flex;align-items:center;justify-content:center;gap:clamp(13px,3vw,28px);margin:22px 0}
.np-control-row .control-btn{width:44px;height:44px}
.np-control-row .control-btn svg{width:21px;height:21px}
.np-control-row .control-btn.play{width:60px;height:60px}
.np-control-row .control-btn.play svg{width:24px;height:24px}
.np-bottom-tools{display:flex;justify-content:space-between;align-items:center;gap:9px;flex-wrap:wrap;margin-top:20px}
.np-bottom-tools .tiny-btn{width:auto;min-height:42px;padding:0 10px;display:flex;gap:8px;font-size:.78rem}
.quality-select{min-height:40px;background:var(--panel2);border:1px solid var(--line);border-radius:11px;color:var(--muted);padding:7px 10px;font-size:.76rem;max-width:125px}
.visualizer{height:58px;display:flex;align-items:center;justify-content:center;gap:4px;margin-top:16px;opacity:.86}
.visualizer i{width:3px;height:10px;border-radius:5px;background:linear-gradient(to top,var(--accent2),var(--accent3));animation:wave 1s ease-in-out infinite alternate;animation-play-state:paused}
.visualizer.playing i{animation-play-state:running}
.visualizer i:nth-child(3n){animation-delay:-.4s}.visualizer i:nth-child(4n){animation-delay:-.7s}.visualizer i:nth-child(5n){animation-delay:-.2s}
@keyframes wave{from{height:7px}to{height:38px}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes record-float{0%,100%{transform:translateY(0) rotate(-5deg)}50%{transform:translateY(-8px) rotate(3deg)}}
.queue-backdrop{position:fixed;inset:0;z-index:29;background:rgba(9,8,14,.30);opacity:0;pointer-events:none;transition:opacity .24s}
.queue-backdrop.open{opacity:1;pointer-events:auto}
.queue-drawer{
  position:fixed;right:0;top:0;bottom:0;width:min(410px,100vw);z-index:30;background:var(--bg2);border-left:1px solid var(--line);
  box-shadow:var(--shadow);padding:25px 22px;transform:translateX(105%);transition:transform .28s cubic-bezier(.2,.8,.2,1);
  display:flex;flex-direction:column;visibility:hidden;backdrop-filter:blur(20px)
}
.queue-drawer.open{transform:translateX(0);visibility:visible}
.drawer-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:20px}
.drawer-head h3{font-size:1.25rem;font-weight:750;margin:0}
.queue-list{overflow:auto;display:grid;gap:5px}
.queue-item{display:flex;align-items:center;gap:11px;padding:9px;border-radius:13px;background:transparent;text-align:left;min-height:62px}
.queue-item:hover,.queue-item.current{background:var(--fill-2)}
.queue-item img{width:44px;height:44px;border-radius:9px;object-fit:cover}
.queue-item strong{font-size:.82rem;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.queue-item span{font-size:.74rem;color:var(--muted);display:block;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.modal-backdrop{position:fixed;inset:0;background:rgba(8,7,12,.50);z-index:40;display:none;place-items:center;padding:18px;backdrop-filter:blur(7px)}
.modal-backdrop.open{display:grid}
.modal{width:min(440px,100%);background:var(--panel);border:1px solid var(--line);border-radius:23px;padding:25px;box-shadow:var(--shadow)}
.modal h3{font-size:1.2rem;font-weight:750;margin:0 0 7px}
.modal p{font-size:.86rem;color:var(--muted);margin:0 0 18px;line-height:1.5}
.field{width:100%;min-height:46px;border:1px solid var(--line);background:var(--fill-2);border-radius:13px;color:var(--text);padding:0 14px;font-size:.9rem}
.modal-actions{display:flex;justify-content:end;gap:9px;margin-top:18px}
.plain-btn{min-height:44px;padding:0 15px;border-radius:12px;background:var(--fill-2);font-size:.84rem;font-weight:650;color:var(--muted)}
.plain-btn:hover{background:var(--fill);color:var(--text)}
.settings-section{margin-top:19px}
.settings-label{font-size:.72rem;color:var(--soft);font-weight:750;letter-spacing:.12em;text-transform:uppercase;margin-bottom:8px}
.settings-options{display:flex;gap:8px;flex-wrap:wrap}
.settings-options .filter-chip{flex:1;min-width:100px}
.settings-note{font-size:.78rem;color:var(--muted);line-height:1.5;margin:14px 0 0}
.status-toast{position:fixed;bottom:112px;left:50%;transform:translate(-50%,15px);opacity:0;pointer-events:none;background:var(--label);color:var(--bg);padding:11px 16px;border-radius:13px;font-size:.82rem;font-weight:700;z-index:60;transition:opacity .18s,transform .18s;box-shadow:var(--shadow);max-width:min(90vw,440px);text-align:center}
.status-toast.show{opacity:1;transform:translate(-50%,0)}
.mobile-nav{display:none}
.loading{color:var(--muted);font-size:.86rem;padding:24px}
.search-hint{font-size:.78rem;color:var(--soft);margin:14px 0}
@media(max-width:1120px){
  :root{--sidebar:226px}
  .quick-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .hero{min-height:310px}
  .song-row{grid-template-columns:26px 46px minmax(0,1fr) 54px 122px}
  .song-cover{width:46px;height:46px}.song-album{display:none}
}
@media(max-width:900px){
  body{overflow:hidden}
  .app-shell{grid-template-columns:1fr}
  .sidebar{display:none}
  .topbar{height:68px;flex-basis:68px;padding:0 14px;gap:10px}
  .crumb{display:none}
  .search-wrap{margin:0}
  .shortcut{display:none}
  .top-actions{gap:5px}
  .icon-btn{width:42px;height:42px}
  .content{padding:19px 16px calc(175px + env(safe-area-inset-bottom))}
  .mobile-nav{
    position:absolute;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));height:calc(68px + env(safe-area-inset-bottom));
    bottom:0;left:0;right:0;background:var(--glass-bg);border-top:1px solid var(--glass-border);z-index:9;
    padding:4px 8px env(safe-area-inset-bottom);backdrop-filter:blur(24px) saturate(180%);-webkit-backdrop-filter:blur(24px) saturate(180%);
  }
  .mobile-nav button{display:grid;justify-items:center;align-content:center;gap:3px;color:var(--soft);background:transparent;font-size:.68rem;font-weight:550;min-height:52px;border-radius:13px}
  .mobile-nav button svg{width:20px;height:20px}
  .mobile-nav button.active{color:var(--accent-text);background:var(--fill-2)}
  .hero{min-height:286px;padding:27px 25px;grid-template-columns:minmax(0,1fr) 190px;gap:7px}
  .hero h1{font-size:2.6rem}
  .hero p{font-size:.9rem}
  .hero-art-stack{width:190px}
  .hero-caption{right:-8px;bottom:9%}
  .mood-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .mood-card{height:100px}
  .song-row{grid-template-columns:24px 46px minmax(0,1fr) 120px;gap:8px;padding:7px 4px;min-height:62px}
  .song-cover{width:46px;height:46px}
  .song-duration{display:none}.row-actions{gap:0}
  .song-meta strong{font-size:.86rem}.song-meta span{font-size:.75rem}
  .player-dock{
    height:76px;bottom:calc(68px + env(safe-area-inset-bottom));flex-basis:76px;
    grid-template-columns:minmax(0,1fr) auto;gap:8px;padding:7px 12px;border:1px solid var(--glass-border);
    border-radius:18px;margin:0 9px;width:calc(100% - 18px);left:0;right:0;
  }
  .dock-cover{width:48px;height:48px;flex-basis:48px}
  .dock-like,.dock-tools,.dock-controls .progress-line{display:none}
  .dock-controls{display:flex;justify-content:end}
  .control-line{gap:8px}
  .control-line .control-btn[data-action="shuffle"],.control-line .control-btn[data-action="repeat"]{display:none}
  .control-btn.play{width:42px;height:42px}
  .np-layout{grid-template-columns:1fr;gap:23px;margin:0 auto 45px;padding:0 22px;max-width:560px}
  .np-art-wrap{max-width:min(68vw,340px)}
  .np-top{padding:14px 16px}
  .np-top .brand{gap:8px}.np-top .brand-mark{width:33px;height:33px}.np-top .brand-name{font-size:.9rem}
  .np-top-label{font-size:.64rem}
  .np-title{font-size:2rem;margin:8px 0}
  .np-artist{font-size:.9rem}
  .np-controls{margin-top:20px}
  .np-control-row{margin:14px 0}
  .np-control-row .control-btn.play{width:54px;height:54px}
  .visualizer{height:34px;margin-top:10px}
  .visualizer i{width:2px}
  .np-bottom-tools{margin-top:10px}
  .status-toast{bottom:calc(154px + env(safe-area-inset-bottom))}
  .search-results-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
  .entity-card{padding:7px}
  .entity-card strong{font-size:.82rem}.entity-card span{font-size:.73rem}
}
@media(max-width:540px){
  .topbar{padding:0 10px}
  .top-actions .icon-btn:last-child{display:none}
  .hero{min-height:320px;display:block;padding:24px 21px}
  .hero-copy{max-width:100%;padding-right:70px}
  .hero h1{font-size:2.45rem;margin-top:12px}
  .hero p{font-size:.86rem;max-width:330px}
  .hero-art-stack{position:absolute;width:158px;right:5px;bottom:2px;opacity:.96}
  .hero-record{width:94%}
  .hero-caption{font-size:.52rem;right:5px;bottom:10%}
  .hero-actions{gap:8px;margin-top:18px}
  .primary-btn,.secondary-btn{padding:0 14px;min-height:44px;font-size:.8rem}
  .content{padding:15px 13px calc(172px + env(safe-area-inset-bottom))}
  .section{margin-top:27px}
  .section-head h2{font-size:1.12rem}
  .section-head p{font-size:.78rem}
  .mood-grid{gap:9px}.mood-card{height:90px;padding:12px;font-size:.9rem}
  .song-row{grid-template-columns:20px 43px minmax(0,1fr) 82px;gap:7px;padding:6px 1px;min-height:60px}
  .song-cover{width:43px;height:43px}
  .row-actions .tiny-btn{width:38px;height:42px}
  .song-album{display:none}
  .search-results-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}
  .hero-entity{grid-template-columns:88px minmax(0,1fr);gap:13px;padding:13px;border-radius:19px}
  .hero-entity img{width:88px;height:88px;border-radius:12px}
  .hero-entity h1{font-size:1.45rem}
  .hero-entity p{font-size:.78rem}
  .hero-entity .primary-btn{min-height:40px}
  .page-title{font-size:1.85rem}
  .filter-row{gap:5px}
  .filter-chip{min-height:40px;padding:7px 12px;font-size:.78rem}
  .player-dock{margin:0 7px;width:calc(100% - 14px);padding:6px 9px}
  .dock-copy strong{font-size:.8rem}.dock-copy span{font-size:.72rem}
  .queue-drawer{top:auto;left:0;right:0;bottom:0;width:100%;height:min(82dvh,680px);border-left:0;border-top:1px solid var(--line);border-radius:25px 25px 0 0;padding:23px 17px calc(20px + env(safe-area-inset-bottom));transform:translateY(105%)}
  .queue-drawer.open{transform:translateY(0)}
  .now-playing{padding-bottom:env(safe-area-inset-bottom)}
  .np-layout{padding:0 18px;gap:18px}
  .np-art-wrap{max-width:min(67vw,285px)}
  .np-bottom-tools{justify-content:center}
}
@media(max-width:380px){
  .hero{min-height:310px}
  .hero-copy{padding-right:55px}
  .hero h1{font-size:2.15rem}
  .hero-art-stack{width:137px;right:-2px}
  .top-actions .icon-btn:nth-child(2){display:none}
  .control-line{gap:5px}
}
@media(max-width:900px) and (max-height:560px) and (orientation:landscape){
  .topbar{height:54px;flex-basis:54px}
  .content{padding-top:12px;padding-bottom:160px}
  .hero{min-height:210px;grid-template-columns:1fr 150px;padding:18px 22px}
  .hero h1{font-size:2.1rem;margin:8px 0}
  .hero p{font-size:.8rem}
  .hero-art-stack{width:150px}
  .hero-actions{margin-top:12px}
  .mobile-nav{height:54px;padding:2px 8px env(safe-area-inset-bottom)}
  .mobile-nav button{min-height:44px}
  .player-dock{bottom:calc(54px + env(safe-area-inset-bottom));height:64px}
  .dock-cover{width:42px;height:42px;flex-basis:42px}
  .np-layout{grid-template-columns:minmax(190px,.8fr) minmax(260px,1fr);align-items:center;gap:20px;max-width:850px;margin:0 auto 25px}
  .np-art-wrap{max-width:220px}
  .np-top{padding:7px 16px}
  .np-controls{margin-top:10px}
  .np-control-row{margin:8px 0}
  .np-control-row .control-btn.play{width:46px;height:46px}
  .visualizer{height:22px}
}
@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}
}
@media(prefers-reduced-transparency:reduce){
  .sidebar,.topbar,.mobile-nav,.player-dock,.queue-drawer{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;background:var(--bg2)!important}
  .hero-caption{backdrop-filter:none!important;background:#211D30!important}
}


/* Samsung-inspired spectrum waveform seek bar */
.timeline-control{position:relative;display:flex;align-items:center;flex:1;min-width:0;height:34px;isolation:isolate}
.timeline-wave{position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;gap:2px;padding:1px 1px;overflow:hidden;pointer-events:none}
.timeline-wave i{display:block;flex:1 1 0;min-width:1px;max-width:4px;height:var(--bar-height);border-radius:999px;background:rgba(160,157,174,.38);opacity:.78;transform:scaleY(.72);transform-origin:center;transition:background .22s,opacity .22s,filter .22s}
.timeline-wave i.is-played{background:linear-gradient(180deg,#ffbd75 0%,#ff8eb6 34%,#b18aff 68%,#65d9ff 100%);opacity:1;filter:drop-shadow(0 0 2px rgba(174,139,255,.24))}
.timeline-wave.playing i{animation:timeline-pulse var(--bar-speed,.82s) ease-in-out infinite alternate;animation-delay:calc(var(--bar-index)*-31ms);animation-play-state:running}
.timeline-wave.playing i.is-played{filter:drop-shadow(0 0 4px rgba(174,139,255,.34))}
.wave-seek{position:absolute!important;inset:0;width:100%!important;height:100%!important;margin:0!important;padding:0!important;appearance:none!important;-webkit-appearance:none!important;background:transparent!important;border:0!important;border-radius:0!important;cursor:pointer;opacity:1!important;touch-action:pan-y}
.wave-seek::-webkit-slider-runnable-track{height:34px;background:transparent}
.wave-seek::-moz-range-track{height:34px;background:transparent}
.wave-seek::-webkit-slider-thumb{-webkit-appearance:none;width:7px;height:19px;margin-top:7px;border:1.5px solid var(--bg);border-radius:999px;background:#fff;box-shadow:0 0 0 3px rgba(177,138,255,.22),0 0 12px rgba(177,138,255,.55)}
.wave-seek::-moz-range-thumb{width:7px;height:19px;border:1.5px solid var(--bg);border-radius:999px;background:#fff;box-shadow:0 0 0 3px rgba(177,138,255,.22),0 0 12px rgba(177,138,255,.55)}
.wave-seek:focus-visible{outline:2px solid var(--accent)!important;outline-offset:3px}
.np-progress .timeline-control{height:42px}
@keyframes timeline-pulse{0%{transform:scaleY(.58);opacity:.72}100%{transform:scaleY(1.08);opacity:1}}
@media(max-width:900px){.np-progress .timeline-control{height:38px}.timeline-wave{gap:1.5px}}
@media(prefers-reduced-motion:reduce){.timeline-wave.playing i{animation:none;transform:none;opacity:1}}


/* Responsive song rows: reserve a fixed lane for all four actions */
.song-row{grid-template-columns:26px 50px minmax(0,1fr) 176px;gap:10px}
.song-row .song-album,.song-row .song-duration{display:none}
.song-meta{min-width:0;overflow:hidden}
.row-actions{min-width:0;width:176px;display:flex;flex-wrap:nowrap;justify-content:flex-end;gap:4px;overflow:visible}
.row-actions .tiny-btn{width:41px;min-width:41px;flex:0 0 41px}
.song-cover{display:block;flex:0 0 auto;object-fit:cover;object-position:center;background:var(--surface)}
@media(max-width:900px){
  .song-row{grid-template-columns:20px 46px minmax(0,1fr) 156px;gap:7px;padding-left:2px;padding-right:2px}
  .song-cover{width:46px;height:46px}
  .row-actions{width:156px;gap:0}
  .row-actions .tiny-btn{width:39px;min-width:39px;flex-basis:39px}
}
@media(max-width:480px){
  .song-row{grid-template-columns:18px 42px minmax(0,1fr) 128px;gap:5px}
  .song-cover{width:42px;height:42px}
  .row-actions{width:128px}
  .row-actions .tiny-btn{width:32px;min-width:32px;flex-basis:32px;height:38px}
  .song-meta strong{font-size:.78rem}
  .song-meta span{font-size:.68rem}
}

/* Sonic Boom cross-device layout hardening */
.song-list,.song-row,.song-meta,.row-actions{min-width:0}
.song-row{width:100%;grid-template-columns:26px 50px minmax(0,1fr) 176px;gap:10px;padding:9px 10px}
.song-meta{min-width:0;max-width:100%}
.song-meta strong,.song-meta span{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.row-actions{width:176px;min-width:176px;display:flex;flex:0 0 176px;align-items:center;justify-content:flex-end;gap:4px}
.row-actions .tiny-btn{width:41px;min-width:41px;height:40px;flex:0 0 41px}
.song-cover{width:50px;height:50px;flex:0 0 50px;object-fit:cover}
@media(min-width:1440px){
  .content{padding-left:clamp(28px,3vw,56px);padding-right:clamp(28px,3vw,56px)}
  .song-row{grid-template-columns:30px 54px minmax(180px,1fr) minmax(110px,190px) 60px 176px}
  .song-row .song-album,.song-row .song-duration{display:block}
  .song-cover{width:54px;height:54px;flex-basis:54px}
}
@media(min-width:641px) and (max-width:1100px){
  .song-row{grid-template-columns:22px 46px minmax(0,1fr) 156px;gap:8px;padding:8px 6px}
  .song-cover{width:46px;height:46px;flex-basis:46px}
  .row-actions{width:156px;min-width:156px;flex-basis:156px;gap:0}
  .row-actions .tiny-btn{width:39px;min-width:39px;flex-basis:39px;height:40px}
  .song-meta strong{font-size:.86rem}
  .song-meta span{font-size:.74rem}
}
@media(max-width:640px){
  .song-row{grid-template-columns:40px minmax(0,1fr) 116px;gap:7px;padding:7px 3px;min-height:58px}
  .song-index{display:none}
  .song-cover{width:40px;height:40px;flex-basis:40px;border-radius:9px}
  .row-actions{width:116px;min-width:116px;flex-basis:116px;gap:0}
  .row-actions .tiny-btn{width:29px;min-width:29px;flex-basis:29px;height:38px;padding:0}
  .row-actions .tiny-btn svg{width:17px;height:17px}
  .song-meta strong{font-size:clamp(.73rem,3.2vw,.86rem);line-height:1.25}
  .song-meta span{font-size:clamp(.65rem,2.8vw,.74rem);margin-top:3px}
  .song-list{gap:5px}
}
@media(max-width:360px){
  .song-row{grid-template-columns:36px minmax(0,1fr) 104px;gap:5px;padding-left:1px;padding-right:1px}
  .song-cover{width:36px;height:36px;flex-basis:36px}
  .row-actions{width:104px;min-width:104px;flex-basis:104px}
  .row-actions .tiny-btn{width:26px;min-width:26px;flex-basis:26px}
  .row-actions .tiny-btn svg{width:16px;height:16px}
  .song-meta strong{font-size:.72rem}
  .song-meta span{font-size:.63rem}
}
@media(max-width:900px) and (orientation:landscape){
  .content{padding-bottom:calc(150px + env(safe-area-inset-bottom))}
  .song-row{min-height:54px}
  .player-dock{bottom:calc(54px + env(safe-area-inset-bottom))}
}
@media(min-width:901px) and (max-width:1200px){
  .app-shell{grid-template-columns:minmax(190px,210px) minmax(0,1fr)}
  .content{padding-left:22px;padding-right:22px}
  .song-row{grid-template-columns:22px 46px minmax(0,1fr) 156px;gap:8px}
  .song-cover{width:46px;height:46px;flex-basis:46px}
  .row-actions{width:156px;min-width:156px;flex-basis:156px;gap:0}
  .row-actions .tiny-btn{width:39px;min-width:39px;flex-basis:39px}
}

/* Sonic Boom UX refresh: presentation only, no playback or interaction logic changes */
:root{--sidebar:252px;--radius:20px}
[hidden]{display:none!important}
button{ -webkit-tap-highlight-color:transparent }
.profile-trigger{width:44px;height:44px;flex:0 0 44px;border-radius:50%;display:grid;place-items:center;overflow:hidden;background:var(--fill-2);border:1px solid var(--line);color:var(--muted);transition:transform .18s,background .18s}
.profile-trigger:hover{background:var(--fill);transform:translateY(-1px)}
.profile-trigger svg,.profile-trigger img{width:100%;height:100%;object-fit:cover}
.profile-trigger svg{width:19px;height:19px}
.sidebar-footer{display:grid;gap:5px;padding-top:14px;border-top:1px solid var(--line)}
.sidebar-footer-item{width:100%;min-height:42px;display:flex;align-items:center;gap:11px;padding:8px 11px;border-radius:12px;background:transparent;color:var(--muted);font-size:.82rem;font-weight:600;text-align:left}
.sidebar-footer-item:hover{background:var(--fill-2);color:var(--text)}
.sidebar-footer-item>svg,.sidebar-footer-item i svg{width:17px;height:17px}
.theme-switch{width:30px;height:17px;margin-left:auto;border-radius:99px;background:var(--surface);padding:2px;display:flex;align-items:center}
.theme-switch i{width:13px;height:13px;border-radius:50%;background:var(--text);display:block;transition:transform .2s}
[data-theme="light"] .theme-switch i{transform:translateX(13px)}
.sidebar-user{width:100%;display:flex;align-items:center;gap:10px;padding:11px 8px 4px;margin-top:5px;border-top:1px solid var(--line);background:transparent;text-align:left;min-width:0}
.sidebar-user-avatar{width:37px;height:37px;flex:0 0 37px;border-radius:50%;display:grid;place-items:center;overflow:hidden;background:linear-gradient(140deg,#b9a5ff,#6954c7);color:#fff;font-weight:800}
.sidebar-user-avatar img{width:100%;height:100%;object-fit:cover}
.sidebar-user-copy{min-width:0;flex:1}
.sidebar-user-copy strong,.sidebar-user-copy small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sidebar-user-copy strong{font-size:.8rem;font-weight:700}
.sidebar-user-copy small{font-size:.7rem;color:var(--soft);margin-top:3px}
.sidebar-user>svg{width:15px;height:15px;color:var(--soft)}
.home-dashboard{width:100%;max-width:1560px;margin:0 auto}
.hero.hero-home{min-height:326px;grid-template-columns:minmax(0,1.08fr) minmax(260px,.92fr);gap:clamp(18px,3vw,44px);padding:clamp(28px,4vw,52px);border-radius:28px}
.hero-home .hero-copy{max-width:640px}
.hero-home .eyebrow{line-height:1.5}
.hero-home h1{font-size:clamp(2.35rem,4.4vw,4rem);max-width:680px}
.hero-home p{font-size:1rem;max-width:500px}
.hero-home .hero-art-stack{width:min(100%,390px);min-width:0}
.hero-headphones{display:block;width:100%;height:auto;max-height:310px;overflow:visible;filter:drop-shadow(0 22px 28px rgba(0,0,0,.28))}
.hero-home .hero-actions{margin-top:24px}
.made-for-section{margin-top:34px}
.made-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
.made-card{position:relative;display:block;width:100%;min-width:0;aspect-ratio:1.12/1;min-height:190px;overflow:hidden;border:1px solid var(--line);border-radius:19px;padding:0;background:var(--panel);text-align:left;isolation:isolate;box-shadow:0 8px 24px rgba(0,0,0,.10);transition:transform .2s,border-color .2s,box-shadow .2s}
.made-card:hover{transform:translateY(-4px);border-color:rgba(185,165,255,.36);box-shadow:0 16px 34px rgba(0,0,0,.18)}
.made-card>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;transition:transform .35s}
.made-card:hover>img{transform:scale(1.045)}
.made-card-shade{position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(8,8,13,.02) 15%,rgba(8,8,13,.18) 45%,rgba(8,8,13,.88) 100%)}
.made-copy{position:absolute;left:15px;right:15px;bottom:14px;display:grid;gap:4px;color:#fff;min-width:0}
.made-copy strong{font-size:.95rem;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.made-copy small{font-size:.73rem;color:rgba(255,255,255,.76);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.made-play{position:absolute;top:13px;right:13px;width:39px;height:39px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.94);color:#231b38;box-shadow:0 6px 20px rgba(0,0,0,.22);opacity:0;transform:translateY(5px);transition:opacity .18s,transform .18s}
.made-play svg{width:17px;height:17px;fill:currentColor}
.made-card:hover .made-play,.made-card:focus-visible .made-play{opacity:1;transform:translateY(0)}
.made-card-fallback{display:grid;place-items:center;background:linear-gradient(140deg,#5e4b91,#30283f);color:#fff}
.quick-pick-note{font-size:.78rem;color:var(--soft);margin-top:10px}
.section{margin-top:34px}
.section-head{margin-bottom:13px}
.section-head h2{font-size:1.28rem}
.section-head p{font-size:.82rem}
.text-button{min-height:40px}
.song-list{gap:4px}
.song-row{width:100%;grid-template-columns:28px 52px minmax(0,1fr) 176px;gap:11px;padding:8px 10px;min-height:68px;border:1px solid transparent}
.song-row:hover{background:var(--fill-2);border-color:var(--line)}
.song-cover{width:50px;height:50px;flex:0 0 50px;border-radius:11px}
.song-meta{min-width:0;max-width:100%}
.song-meta strong{font-size:.88rem;line-height:1.28}
.song-meta span{font-size:.75rem;margin-top:4px}
.song-row .song-album,.song-row .song-duration{display:none}
.row-actions{width:176px;min-width:176px;flex:0 0 176px;display:flex;align-items:center;justify-content:flex-end;gap:4px}
.row-actions .tiny-btn{width:41px;min-width:41px;height:42px;flex:0 0 41px;border-radius:11px}
.row-actions .tiny-btn:hover{background:var(--fill);color:var(--accent-text)}
.player-dock{height:94px;flex:0 0 94px;grid-template-columns:minmax(190px,1fr) minmax(280px,1.2fr) minmax(150px,.8fr);gap:20px;padding:10px 25px;border-top:1px solid var(--glass-border);background:var(--glass-bg);backdrop-filter:blur(26px) saturate(180%);-webkit-backdrop-filter:blur(26px) saturate(180%);box-shadow:0 -12px 34px rgba(0,0,0,.13)}
.dock-track{gap:12px}
.dock-cover{width:58px;height:58px;flex-basis:58px;border-radius:12px}
.dock-copy strong{font-size:.86rem}
.dock-copy span{font-size:.74rem}
.dock-controls{gap:8px}
.dock-controls .control-line{gap:17px}
.control-btn{min-width:34px;min-height:34px;border-radius:10px}
.control-btn:hover{background:var(--fill-2)}
.control-btn.play{width:42px;height:42px;min-width:42px;border-radius:50%}
.progress-line{gap:10px;max-width:480px}
.range{height:4px}
.volume{width:88px}
.dock-tools{gap:8px}
.dock-tools .tiny-btn{width:36px;height:36px}
.now-playing{overflow-y:auto;overscroll-behavior:contain;background:var(--bg)}
.np-top{position:sticky;top:0;padding:16px clamp(18px,3vw,42px);background:color-mix(in srgb,var(--bg) 78%,transparent);backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px)}
.np-layout{max-width:1160px;grid-template-columns:minmax(280px,1fr) minmax(320px,.92fr);gap:clamp(34px,6vw,86px);margin:16px auto 58px;padding:0 30px}
.np-art-wrap{max-width:460px}
.np-art{border-radius:24px;box-shadow:0 28px 80px rgba(0,0,0,.32)}
.np-info{min-width:0}
.np-title{font-size:clamp(2rem,4vw,3.3rem);line-height:1.08}
.np-artist{font-size:1rem}
.np-timeline-card{padding:15px 16px 12px;border:1px solid var(--line);border-radius:17px;background:var(--glass-bg)}
.np-timeline-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px;color:var(--soft);font-size:.66rem;font-weight:750;letter-spacing:.13em}
.np-timeline-hint{font-size:.62rem;letter-spacing:.08em;color:var(--muted)}
.np-progress{display:flex;align-items:center;gap:11px;min-width:0}
.np-progress>span{font-size:.72rem;color:var(--muted);font-variant-numeric:tabular-nums}
.np-control-row{gap:clamp(14px,2.5vw,28px);margin:22px 0}
.np-control-row .control-btn{width:44px;height:44px}
.np-control-row .control-btn.play{width:58px;height:58px}
.np-bottom-tools{display:flex;align-items:center;justify-content:flex-start;gap:8px;flex-wrap:wrap;margin-top:16px;padding:13px;border:1px solid var(--line);border-radius:17px;background:var(--glass-bg)}
.np-bottom-tools .tiny-btn{min-height:38px;padding:0 9px;border-radius:10px;display:inline-flex;align-items:center;gap:7px;font-size:.78rem}
.quality-select{min-height:38px;max-width:150px;padding:0 10px;border-radius:10px;font-size:.74rem;background:var(--fill-2);border:1px solid var(--line);color:var(--text)}
.timeline-tooltip{position:absolute;left:var(--hover-x,50%);bottom:calc(100% + 5px);transform:translateX(-50%);padding:5px 7px;border-radius:7px;background:var(--label);color:var(--bg);font-size:.68rem;font-variant-numeric:tabular-nums;opacity:0;pointer-events:none;white-space:nowrap;z-index:3;transition:opacity .12s}
.timeline-control.is-hovering .timeline-tooltip{opacity:1}
.eq-overview{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:15px 16px;margin:20px 0 18px;border:1px solid var(--line);border-radius:17px;background:linear-gradient(135deg,var(--glass-bg),var(--fill-2))}
.eq-overline{font-size:.63rem;font-weight:850;letter-spacing:.14em;color:var(--soft);text-transform:uppercase}
.eq-profile-line{display:flex;align-items:center;flex-wrap:wrap;gap:10px;margin-top:6px}
.eq-profile-line strong{font-size:1.1rem;font-weight:800;letter-spacing:-.03em}
.eq-headroom{font-size:.7rem;color:var(--muted);font-variant-numeric:tabular-nums}
.eq-power-button{display:flex;align-items:center;gap:8px;min-height:39px;padding:0 12px;border:1px solid var(--line);border-radius:999px;background:var(--fill-2);color:var(--muted);font-size:.75rem;font-weight:750;white-space:nowrap}
.eq-power-button[aria-pressed="true"]{border-color:rgba(117,171,144,.4);background:rgba(80,160,120,.12);color:var(--text)}
.eq-power-dot{width:8px;height:8px;border-radius:50%;background:var(--soft);box-shadow:none}
.eq-power-button[aria-pressed="true"] .eq-power-dot{background:#48b47c;box-shadow:0 0 0 4px rgba(72,180,124,.12)}
.eq-power-button[aria-pressed="false"]{opacity:.72}
.eq-section-heading{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 1px 10px}
.eq-section-heading strong{font-size:.8rem;font-weight:800}
.eq-section-heading span{font-size:.68rem;color:var(--soft)}
.eq-presets{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin:0 0 20px}
.eq-preset{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:4px;min-width:0;min-height:66px;padding:10px 12px;border:1px solid var(--line);border-radius:14px;background:var(--fill-2);color:var(--text);text-align:left;transition:background .18s,border-color .18s,transform .18s}
.eq-preset:hover:not(:disabled){transform:translateY(-1px);border-color:color-mix(in srgb,var(--accent) 38%,var(--line))}
.eq-preset[aria-pressed="true"]{border-color:color-mix(in srgb,var(--accent) 58%,var(--line));background:color-mix(in srgb,var(--accent) 12%,var(--fill-2));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--accent) 12%,transparent)}
.eq-preset:disabled{opacity:.45;cursor:not-allowed}
.eq-preset-name{font-size:.78rem;font-weight:800}
.eq-preset small{font-size:.66rem;color:var(--muted);line-height:1.35;font-weight:500}
.eq-bands{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:7px;padding:12px 10px;margin-top:0;border:1px solid var(--line);border-radius:17px;background:var(--glass-bg)}
.eq-band{min-width:0;min-height:154px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:7px;padding:10px 3px;border:1px solid transparent;border-radius:12px;background:var(--fill-2)}
.eq-band strong{font-size:.65rem;color:var(--muted);font-weight:750;white-space:nowrap}
.eq-range{width:25px;height:88px;accent-color:var(--accent);writing-mode:vertical-rl;direction:rtl;touch-action:pan-y;cursor:pointer}
.eq-range:disabled{opacity:.35;cursor:not-allowed}
.eq-band-value{min-width:38px;text-align:center;font-size:.68rem;color:var(--accent-text);font-variant-numeric:tabular-nums;white-space:nowrap}
.eq-bottom-row{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:13px 1px 0}
.eq-safety-note{max-width:470px;margin:0;color:var(--soft);font-size:.69rem;line-height:1.5}
.eq-reset-button{flex:0 0 auto;min-height:36px;padding:0 12px;border:1px solid var(--line);border-radius:10px;background:var(--fill-2);color:var(--text);font-size:.7rem;font-weight:750}
.eq-reset-button:hover{border-color:var(--accent);color:var(--accent-text)}
.audio-effects-title{margin:22px 0 9px;font-size:.72rem;color:var(--soft);font-weight:800;letter-spacing:.13em;text-transform:uppercase}
.audio-effects-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:9px}
.audio-effect-card{display:grid;gap:10px;padding:14px;border:1px solid var(--line);border-radius:15px;background:var(--glass-bg);text-align:left;transition:border-color .16s,background .16s}
.audio-effect-card:hover{border-color:rgba(185,165,255,.42);background:var(--fill-2)}
.audio-effect-card[aria-pressed="true"]{border-color:rgba(185,165,255,.6);background:rgba(142,123,228,.16)}
.audio-effect-top{display:flex;align-items:center;justify-content:space-between}
.audio-effect-icon{width:34px;height:34px;border-radius:11px;display:grid;place-items:center;background:var(--fill);color:var(--accent-text)}
.audio-effect-icon svg{width:17px;height:17px}
.audio-effect-state{font-size:.65rem;font-weight:800;letter-spacing:.1em;color:var(--soft)}
.audio-effect-card[aria-pressed="true"] .audio-effect-state{color:var(--green)}
.audio-effect-card strong{font-size:.88rem}
.audio-effect-card small{font-size:.75rem;line-height:1.5;color:var(--muted)}
.audio-modal-note{margin:14px 0 0;color:var(--soft);font-size:.72rem;line-height:1.5}
@media(max-width:760px){
  .eq-overview{padding:13px;margin:15px 0}
  .eq-presets{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin-bottom:15px}
  .eq-preset{min-height:60px;padding:9px 10px}
  .eq-bands{grid-template-columns:repeat(5,minmax(0,1fr));gap:7px;padding:9px}
  .eq-band{min-height:140px;padding:9px 3px}
  .eq-range{height:78px}
  .eq-bottom-row{align-items:flex-start;flex-direction:column}
  .eq-reset-button{align-self:flex-end}
  .audio-modal{width:calc(100vw - 20px);max-height:90dvh;padding:17px}
}.settings-section{padding:13px 14px;border:1px solid var(--line);border-radius:15px;background:var(--glass-bg)}
.settings-section+.settings-section{margin-top:10px}
.settings-note{line-height:1.55}
.modal-backdrop{backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
.modal{border-radius:22px}
.queue-drawer{padding:24px;background:var(--bg2);border-left:1px solid var(--line);backdrop-filter:blur(24px)}
.drawer-head{gap:12px}
.queue-item{min-height:60px;padding:9px 10px}
.queue-item:hover,.queue-item.current{background:var(--fill-2)}
.queue-backdrop{position:fixed;inset:0;z-index:29;background:rgba(8,7,12,.38);opacity:0;pointer-events:none;transition:opacity .2s}
.queue-backdrop.open{opacity:1;pointer-events:auto}
.discover-playlist-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:13px}
.discover-playlist-card{position:relative;display:grid;grid-template-columns:88px minmax(0,1fr) 36px;align-items:center;gap:13px;min-width:0;padding:12px;border:1px solid var(--line);border-radius:17px;background:var(--panel);text-align:left;transition:transform .18s,border-color .18s,background .18s}
.discover-playlist-card:hover{transform:translateY(-2px);background:var(--panel2);border-color:rgba(185,165,255,.34)}
.discover-cover-grid{width:88px;height:88px;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;overflow:hidden;border-radius:12px;background:var(--surface);gap:1px}
.discover-cover-grid img{width:100%;height:100%;object-fit:cover;min-width:0;min-height:0}
.discover-cover-empty{grid-column:1/-1;grid-row:1/-1;display:grid;place-items:center;font-size:2rem;color:var(--accent-text);background:var(--fill-2)}
.discover-playlist-copy{min-width:0;display:grid;gap:5px}
.discover-playlist-copy strong{font-size:.9rem;line-height:1.25}
.discover-playlist-copy small{font-size:.73rem;color:var(--muted);line-height:1.4}
.discover-play-icon{width:34px;height:34px;display:grid;place-items:center;border-radius:50%;background:var(--fill-2);color:var(--accent-text)}
.discover-play-icon svg{width:15px;height:15px;fill:currentColor}
.discover-playlist-hero{display:grid;grid-template-columns:180px minmax(0,1fr);align-items:center;gap:24px;padding:22px;margin:0 0 28px;border:1px solid var(--line);border-radius:22px;background:var(--panel)}
.discover-cover-large{width:180px;height:180px;border-radius:17px}
.discover-cover-large img{width:100%;height:100%;object-fit:cover}
.discover-back{margin:0 0 16px}
.library-page,.profile-page{max-width:1500px;margin:0 auto}
.library-heading{display:flex;align-items:center;justify-content:space-between;gap:18px}
.section-kicker{font-size:.68rem;letter-spacing:.14em;font-weight:800;color:var(--accent-text);text-transform:uppercase}
.library-heading .page-subtitle{margin-bottom:0}
.library-create-button{flex:0 0 auto}
.library-tabs{display:flex;gap:7px;overflow-x:auto;padding:5px 0 12px;margin:18px 0 16px;border-bottom:1px solid var(--line)}
.library-tab{min-height:41px;padding:0 17px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--muted);font-size:.82rem;font-weight:650}
.library-tab:hover{background:var(--fill-2);color:var(--text)}
.library-tab.active{background:var(--fill);border-color:var(--line);color:var(--accent-text)}
.library-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:13px}
.library-tile{display:grid;gap:8px;min-width:0;padding:10px;border:1px solid transparent;border-radius:16px;background:transparent;text-align:left;transition:background .18s,border-color .18s}
.library-tile:hover{background:var(--fill-2);border-color:var(--line)}
.library-art{width:100%;aspect-ratio:1;object-fit:cover;border-radius:13px;background:var(--surface)}
.library-art-fallback{display:grid;place-items:center;background:linear-gradient(145deg,#514276,#8c73bd);color:#fff}
.library-art-fallback svg{width:34px;height:34px}
.library-tile strong{font-size:.86rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.library-tile small{font-size:.74rem;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.library-create-tile{align-content:center;justify-items:start;min-height:200px;border:1px dashed var(--line);background:var(--glass-bg)}
.library-create-icon{width:52px;height:52px;display:grid;place-items:center;border-radius:15px;background:var(--fill);color:var(--accent-text)}
.library-create-icon svg{width:23px;height:23px}
.search-more-wrap{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:15px 0 4px;color:var(--soft);font-size:.76rem}
.search-loading{padding:22px;border:1px solid var(--line);border-radius:15px;background:var(--panel);color:var(--muted)}
.profile-banner{position:relative;height:190px;overflow:hidden;border-radius:22px;background:linear-gradient(120deg,#2d2544,#6959a0 60%,#282237)}
.profile-banner-image{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:blur(3px);opacity:.38}
.profile-banner-shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(20,17,31,.86),rgba(32,26,47,.22))}
.profile-banner-label{position:absolute;left:24px;bottom:20px;color:#fff;font-size:.68rem;font-weight:800;letter-spacing:.15em;text-transform:uppercase}
.profile-header{display:grid;grid-template-columns:112px minmax(0,1fr) auto;align-items:end;gap:20px;padding:0 24px;margin:-50px 0 28px;position:relative}
.profile-avatar{width:112px;height:112px;overflow:hidden;border-radius:50%;border:5px solid var(--bg);display:grid;place-items:center;background:linear-gradient(135deg,#b9a5ff,#6754c7);color:#fff;font-size:2rem;font-weight:800;box-shadow:0 8px 28px rgba(0,0,0,.22)}
.profile-avatar img{width:100%;height:100%;object-fit:cover}
.profile-identity{min-width:0}
.profile-identity h1{font-size:clamp(1.6rem,3vw,2.25rem);margin:5px 0 2px;letter-spacing:-.04em}
.profile-handle{color:var(--accent-text);font-size:.82rem;margin:0 0 8px}
.profile-bio{color:var(--muted);font-size:.82rem;line-height:1.5;margin:0 0 13px}
.profile-stats{display:flex;gap:18px;flex-wrap:wrap;color:var(--soft);font-size:.74rem}
.profile-stats span{display:flex;gap:5px;align-items:center}
.profile-stats strong{color:var(--text);font-size:.9rem}
.profile-controls{display:flex;gap:7px;flex-wrap:wrap;justify-content:flex-end}
.profile-section{margin:30px 0 0}
.profile-section>h2,.profile-section .section-head h2{font-size:1.2rem;margin:0}
.section-note{font-size:.8rem;color:var(--soft);margin:5px 0 14px}
.profile-now-card{display:flex;align-items:center;gap:13px;padding:12px;border:1px solid var(--line);border-radius:16px;background:var(--panel);max-width:520px}
.profile-now-card img{width:58px;height:58px;flex:0 0 58px;object-fit:cover;border-radius:11px}
.profile-now-card strong,.profile-now-card span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.profile-now-card strong{font-size:.86rem}
.profile-now-card span{font-size:.75rem;color:var(--muted);margin-top:5px}
.artist-profile-art{width:100%;aspect-ratio:1;display:grid;place-items:center;border-radius:15px;background:linear-gradient(145deg,#4f426f,#9d86cf);color:#fff}
.artist-profile-art svg{width:35px;height:35px}
.profile-edit-panel{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;padding:17px;border:1px solid var(--line);border-radius:17px;background:var(--panel);margin:0 0 24px}
.profile-field{display:grid;gap:7px;min-width:0}
.profile-field.full{grid-column:1/-1}
.profile-field label{font-size:.76rem;color:var(--muted);font-weight:700}
.profile-field input,.profile-field textarea{width:100%;min-height:44px;border:1px solid var(--line);border-radius:11px;background:var(--bg);color:var(--text);padding:10px 12px;font:inherit;font-size:.84rem}
.profile-field textarea{min-height:86px;resize:vertical}
.profile-edit-actions{grid-column:1/-1;display:flex;justify-content:flex-end;gap:8px}
@media(max-width:1200px){
  .made-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .hero.hero-home{min-height:300px}
}
@media(max-width:900px){
  .app-shell{grid-template-columns:1fr}
  .sidebar{display:none}
  .topbar{height:68px;flex-basis:68px;padding:0 15px;gap:12px}
  .crumb{display:none}
  .search-wrap{margin:0}
  .content{padding:17px 15px calc(162px + env(safe-area-inset-bottom))}
  .mobile-nav{position:absolute;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));height:calc(68px + env(safe-area-inset-bottom));bottom:0;left:0;right:0;padding:4px 8px env(safe-area-inset-bottom);background:var(--glass-bg);border-top:1px solid var(--glass-border);backdrop-filter:blur(24px) saturate(180%);-webkit-backdrop-filter:blur(24px) saturate(180%);z-index:9}
  .mobile-nav button{min-height:52px;display:grid;justify-items:center;align-content:center;gap:3px;border-radius:13px;background:transparent;color:var(--soft);font-size:.68rem;font-weight:600}
  .mobile-nav button svg{width:19px;height:19px}
  .mobile-nav button.active{background:var(--fill-2);color:var(--accent-text)}
  .player-dock{height:76px;flex-basis:76px;bottom:calc(68px + env(safe-area-inset-bottom));left:8px;right:8px;width:auto;margin:0;grid-template-columns:minmax(0,1fr) auto;gap:9px;padding:7px 11px;border:1px solid var(--glass-border);border-radius:17px}
  .dock-cover{width:48px;height:48px;flex-basis:48px}
  .dock-like,.dock-tools,.dock-controls .progress-line{display:none}
  .dock-controls{display:flex;justify-content:flex-end}
  .dock-controls .control-line{gap:7px}
  .dock-controls .control-line .control-btn[data-action="shuffle"],.dock-controls .control-line .control-btn[data-action="repeat"]{display:none}
  .control-btn{min-width:35px;min-height:35px}
  .control-btn.play{width:42px;height:42px}
  .np-layout{grid-template-columns:1fr;gap:20px;max-width:560px;margin:3px auto 36px;padding:0 19px}
  .np-art-wrap{max-width:min(65vw,280px)}
  .np-top{padding:13px 16px}
  .np-top .brand-mark{width:34px;height:34px}
  .np-top .brand-name{font-size:.92rem}
  .np-title{font-size:clamp(1.75rem,6vw,2.3rem);margin:7px 0}
  .np-controls{margin-top:18px}
  .np-control-row{margin:14px 0}
  .np-control-row .control-btn.play{width:54px;height:54px}
  .np-bottom-tools{justify-content:center}
  .status-toast{bottom:calc(154px + env(safe-area-inset-bottom))}
  .search-results-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .discover-playlist-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .library-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
  .profile-header{grid-template-columns:88px minmax(0,1fr);gap:14px;padding:0 12px;margin-top:-40px}
  .profile-avatar{width:88px;height:88px}
  .profile-controls{grid-column:2;justify-content:flex-start}
  .profile-banner{height:160px}
  .profile-stats{gap:10px}
}
@media(max-width:640px){
  .topbar{padding:0 11px}
  .top-actions{gap:5px}
  .top-actions .icon-btn{width:38px;height:38px}
  .profile-trigger{width:38px;height:38px;flex-basis:38px}
  .content{padding:14px 12px calc(164px + env(safe-area-inset-bottom))}
  .hero.hero-home{display:grid;grid-template-columns:minmax(0,1fr) 110px;min-height:260px;gap:2px;padding:22px 18px;border-radius:22px}
  .hero-home .hero-copy{padding:0;max-width:none}
  .hero-home .eyebrow{font-size:.58rem;letter-spacing:.1em}
  .hero-home h1{font-size:clamp(1.85rem,7.2vw,2.5rem);line-height:1.04;margin:12px 0 10px}
  .hero-home p{font-size:.82rem;line-height:1.4}
  .hero-home .hero-art-stack{width:125px;min-width:0;margin-left:-14px}
  .hero-headphones{max-height:145px}
  .hero-home .hero-actions{gap:7px;margin-top:15px;flex-wrap:wrap}
  .hero-home .primary-btn,.hero-home .secondary-btn{min-height:40px;padding:0 11px;font-size:.72rem}
  .made-for-section{margin-top:27px}
  .made-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
  .made-card{min-height:150px;border-radius:15px}
  .made-copy{left:11px;right:10px;bottom:11px}
  .made-copy strong{font-size:.82rem}
  .made-copy small{font-size:.66rem}
  .made-play{width:33px;height:33px;top:9px;right:9px;opacity:1;transform:none}
  .section{margin-top:28px}
  .section-head h2{font-size:1.08rem}
  .section-head p{font-size:.75rem}
  .song-row{grid-template-columns:42px minmax(0,1fr) 136px;gap:7px;padding:7px 3px;min-height:58px}
  .song-index{display:none}
  .song-cover{width:42px;height:42px;flex-basis:42px}
  .row-actions{width:136px;min-width:136px;flex-basis:136px;gap:0}
  .row-actions .tiny-btn{width:34px;min-width:34px;flex-basis:34px;height:40px;padding:0}
  .song-meta strong{font-size:.78rem}
  .song-meta span{font-size:.68rem;margin-top:3px}
  .discover-playlist-grid{grid-template-columns:1fr;gap:9px}
  .discover-playlist-card{grid-template-columns:72px minmax(0,1fr) 32px;gap:10px;padding:9px}
  .discover-cover-grid{width:72px;height:72px}
  .discover-playlist-hero{grid-template-columns:100px minmax(0,1fr);gap:13px;padding:13px}
  .discover-cover-large{width:100px;height:100px}
  .library-heading{align-items:flex-start}
  .library-heading .page-title{font-size:1.7rem}
  .library-create-button{min-height:40px;padding:0 11px;font-size:.75rem}
  .library-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
  .library-tile{padding:7px}
  .profile-banner{height:140px}
  .profile-header{grid-template-columns:70px minmax(0,1fr);gap:11px;padding:0 7px;margin-top:-32px}
  .profile-avatar{width:70px;height:70px;border-width:4px;font-size:1.5rem}
  .profile-identity h1{font-size:1.5rem}
  .profile-bio{font-size:.75rem}
  .profile-stats{font-size:.67rem;gap:8px}
  .profile-stats strong{font-size:.78rem}
  .profile-controls{grid-column:1/-1;margin-left:80px}
  .profile-controls .filter-chip{min-height:38px;padding:6px 10px}
  .profile-edit-panel{grid-template-columns:1fr;padding:13px}
  .profile-field.full,.profile-edit-actions{grid-column:auto}
  .np-layout{padding:0 15px;gap:15px}
  .np-art-wrap{max-width:min(62vw,245px)}
  .np-top-label{font-size:.58rem}
  .np-timeline-card{padding:11px 10px 9px}
  .np-timeline-hint{font-size:.55rem}
  .np-control-row{gap:9px;margin:12px 0}
  .np-control-row .control-btn{width:38px;height:38px}
  .np-control-row .control-btn.play{width:50px;height:50px}
  .np-bottom-tools{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;padding:10px}
  .np-bottom-tools .tiny-btn,.np-bottom-tools .quality-select{width:100%;max-width:none;min-width:0}
  .audio-modal{width:calc(100vw - 20px);max-height:90dvh;padding:17px}
  .eq-presets{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
  .eq-bands{grid-template-columns:repeat(10,43px);gap:6px;overflow-x:auto;justify-content:start;padding:10px 8px}
  .eq-band{min-height:150px}
  .eq-range{height:88px}
  .audio-modal-head h3{font-size:1.05rem}
  .audio-modal-head p{font-size:.76rem}
  .status-toast{bottom:calc(154px + env(safe-area-inset-bottom))}
}
@media(max-width:380px){
  .hero.hero-home{grid-template-columns:minmax(0,1fr) 82px;padding:19px 14px;min-height:250px}
  .hero-home .hero-art-stack{width:98px;margin-left:-16px}
  .hero-home h1{font-size:1.85rem}
  .hero-home .eyebrow{font-size:.52rem}
  .hero-home .primary-btn,.hero-home .secondary-btn{padding:0 9px;font-size:.68rem}
  .song-row{grid-template-columns:38px minmax(0,1fr) 120px;gap:6px}
  .song-cover{width:38px;height:38px;flex-basis:38px}
  .row-actions{width:120px;min-width:120px;flex-basis:120px}
  .row-actions .tiny-btn{width:30px;min-width:30px;flex-basis:30px;height:38px}
  .top-actions .icon-btn:last-child{display:grid}
  .np-art-wrap{max-width:min(58vw,220px)}
}
@media(max-width:900px) and (max-height:560px) and (orientation:landscape){
  .hero.hero-home{min-height:205px;grid-template-columns:minmax(0,1fr) 180px;padding:18px 22px}
  .hero-home .hero-art-stack{width:170px}
  .hero-headphones{max-height:170px}
  .content{padding-bottom:calc(148px + env(safe-area-inset-bottom))}
  .mobile-nav{height:calc(54px + env(safe-area-inset-bottom))}
  .player-dock{bottom:calc(54px + env(safe-area-inset-bottom));height:62px;min-height:62px}
  .dock-cover{width:42px;height:42px;flex-basis:42px}
  .np-layout{grid-template-columns:minmax(170px,.8fr) minmax(250px,1fr);gap:20px;max-width:850px}
  .np-art-wrap{max-width:190px}
}
@media(prefers-reduced-motion:reduce){
  .made-card,.made-card>img,.made-play{transition:none!important}
  .made-card:hover{transform:none}
}


/* My Profile premium presentation */
.profile-page{max-width:1320px;padding-bottom:24px}
.profile-banner{height:258px;border:1px solid var(--glass-border);border-radius:28px;background:radial-gradient(circle at 78% 18%,rgba(192,165,255,.34),transparent 28%),linear-gradient(120deg,#211b32 0%,#51416f 52%,#252033 100%);box-shadow:0 22px 60px rgba(0,0,0,.16)}
.profile-banner-image{filter:blur(0);opacity:.34;transform:scale(1.035);transition:transform .8s,opacity .5s}
.profile-banner:hover .profile-banner-image{transform:scale(1.07);opacity:.42}
.profile-banner-shade{background:linear-gradient(90deg,rgba(17,14,27,.76),rgba(28,22,42,.16) 72%),linear-gradient(0deg,rgba(13,11,20,.48),transparent 60%)}
.profile-banner-label{left:28px;bottom:24px;display:inline-flex;align-items:center;gap:9px;padding:9px 13px;border:1px solid rgba(255,255,255,.2);border-radius:999px;background:rgba(17,14,27,.42);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);font-size:.66rem;letter-spacing:.16em;color:#fff}
.profile-banner-label:before{content:"";width:7px;height:7px;border-radius:50%;background:#C8E47B;box-shadow:0 0 0 4px rgba(200,228,123,.14)}
.profile-header{grid-template-columns:138px minmax(0,1fr) auto;align-items:center;gap:22px;padding:0 30px;margin:-62px 0 30px}
.profile-avatar{width:138px;height:138px;border:6px solid var(--bg);background:linear-gradient(145deg,#c8b8ff,#7861cb 60%,#4b3c82);box-shadow:0 14px 36px rgba(0,0,0,.24);font-size:2.6rem;transition:transform .2s,box-shadow .2s}
.profile-avatar:hover{transform:translateY(-3px);box-shadow:0 18px 42px rgba(0,0,0,.3)}
.profile-avatar:after{content:"";position:absolute;inset:auto 5px 5px auto;width:27px;height:27px;border:3px solid var(--bg);border-radius:50%;background:var(--accent);box-shadow:0 3px 10px rgba(0,0,0,.25)}
.profile-identity{padding:12px 0 0}
.profile-identity .eyebrow{font-size:.66rem;letter-spacing:.18em;color:var(--accent-text)}
.profile-identity h1{font-size:clamp(1.9rem,3.4vw,2.8rem);font-weight:800;letter-spacing:-.055em;line-height:1.03;margin:8px 0 5px}
.profile-handle{font-size:.86rem;font-weight:650;margin:0 0 9px}
.profile-bio{max-width:650px;font-size:.84rem;line-height:1.6;margin:0 0 16px}
.profile-stats{display:flex;gap:9px;flex-wrap:wrap}
.profile-stats span{min-width:112px;display:flex;align-items:center;gap:7px;padding:9px 12px;border:1px solid var(--line);border-radius:13px;background:var(--glass-bg);font-size:.72rem;color:var(--muted)}
.profile-stats strong{font-size:.98rem;color:var(--text);font-weight:800;font-variant-numeric:tabular-nums}
.profile-controls{align-self:center;display:flex;flex-direction:column;gap:8px}
.profile-controls .filter-chip{min-width:128px;min-height:42px;display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:12px;background:var(--glass-bg);border-color:var(--line);font-size:.78rem}
.profile-controls .filter-chip:first-child{background:var(--accent-fill);border-color:transparent;color:#fff}
.profile-controls .filter-chip:hover{transform:translateY(-1px);filter:brightness(1.06)}
.profile-controls .filter-chip svg{width:15px;height:15px}
.profile-edit-panel{padding:22px;border-radius:21px;border-color:var(--glass-border);background:var(--glass-bg);box-shadow:0 14px 38px rgba(0,0,0,.08);margin:-4px 0 26px}
.profile-field{gap:8px}
.profile-field label{font-size:.72rem;letter-spacing:.04em}
.profile-field input,.profile-field textarea{min-height:48px;padding:12px 14px;border-radius:12px;background:var(--bg);border-color:var(--line);transition:border-color .18s,box-shadow .18s}
.profile-field input:focus,.profile-field textarea:focus{outline:0;border-color:var(--accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 16%,transparent)}
.profile-field textarea{min-height:100px}
.profile-edit-actions{align-items:center}
.profile-edit-actions .primary-btn,.profile-edit-actions .plain-btn{min-height:42px}
.profile-section{margin:24px 0 0;padding:22px 22px 24px;border:1px solid var(--line);border-radius:22px;background:var(--glass-bg);box-shadow:0 12px 34px rgba(0,0,0,.045)}
.profile-section>h2,.profile-section .section-head h2{font-size:1.14rem;font-weight:780;letter-spacing:-.025em}
.profile-section>h2{display:flex;align-items:center;gap:9px}
.profile-section>h2:before{content:"";width:4px;height:18px;border-radius:8px;background:linear-gradient(180deg,var(--accent),var(--accent3))}
.profile-section .section-head{margin-bottom:13px}
.profile-section .section-head p{font-size:.76rem}
.profile-section .text-button{border:1px solid var(--line);background:var(--fill-2);padding:0 12px}
.section-note{font-size:.78rem;margin:6px 0 15px;line-height:1.5}
.profile-now-card{position:relative;display:flex;align-items:center;gap:16px;max-width:none;min-height:104px;padding:14px 17px;border-color:var(--glass-border);border-radius:17px;background:linear-gradient(105deg,color-mix(in srgb,var(--accent-fill) 22%,var(--panel)),var(--panel) 68%);overflow:hidden}
.profile-now-card:after{content:"";position:absolute;width:180px;height:180px;right:8%;top:50%;transform:translateY(-50%);border-radius:50%;border:1px solid var(--line);box-shadow:0 0 0 22px color-mix(in srgb,var(--line) 45%,transparent),0 0 0 46px color-mix(in srgb,var(--line) 28%,transparent);pointer-events:none}
.profile-now-card img{width:76px;height:76px;flex:0 0 76px;border-radius:13px;box-shadow:0 8px 20px rgba(0,0,0,.22)}
.profile-now-card>div{position:relative;z-index:1;min-width:0}
.profile-now-card strong{font-size:.98rem;font-weight:750}
.profile-now-card span{font-size:.78rem;margin-top:6px}
.profile-section .search-results-grid{grid-template-columns:repeat(auto-fill,minmax(158px,1fr));gap:12px}
.profile-section .entity-card{padding:10px;border:1px solid transparent;border-radius:16px;background:transparent}
.profile-section .entity-card:hover{border-color:var(--line);background:var(--fill-2);transform:translateY(-2px)}
.profile-section .entity-art{border-radius:13px;aspect-ratio:1;box-shadow:0 8px 18px rgba(0,0,0,.11)}
.profile-section .entity-card strong{font-size:.82rem;margin-top:9px}
.profile-section .entity-card span{font-size:.72rem;margin-top:4px}
.profile-section .artist-profile-art{border-radius:50%;width:78%;margin:0 auto;aspect-ratio:1;background:radial-gradient(circle at 32% 24%,#bdaeff,#7560ba 48%,#302746 100%);box-shadow:inset 0 0 0 6px rgba(255,255,255,.08),0 10px 22px rgba(0,0,0,.14)}
.profile-section .artist-profile-art svg{width:31px;height:31px;filter:drop-shadow(0 3px 6px rgba(0,0,0,.2))}
.profile-section .song-list{gap:4px}
.profile-section .song-row{border-radius:13px}
.profile-footnote{margin:24px 0 0;padding:14px 4px 0;border-top:1px solid var(--line);color:var(--soft);font-size:.72rem;text-align:center}
[data-theme="light"] .profile-section{background:rgba(255,255,255,.76);box-shadow:0 10px 30px rgba(44,35,62,.045)}
[data-theme="light"] .profile-now-card{background:linear-gradient(105deg,#eee9ff,#fff 72%)}
@media(max-width:900px){
  .profile-banner{height:218px;border-radius:23px}
  .profile-header{grid-template-columns:112px minmax(0,1fr);gap:17px;padding:0 22px;margin-top:-52px}
  .profile-avatar{width:112px;height:112px}
  .profile-identity{padding-top:9px}
  .profile-identity h1{font-size:clamp(1.65rem,4.5vw,2.2rem)}
  .profile-controls{grid-column:2;flex-direction:row;justify-content:flex-start;margin:0}
  .profile-controls .filter-chip{min-width:112px}
  .profile-section{padding:19px}
}
@media(max-width:640px){
  .profile-banner{height:174px;border-radius:19px}
  .profile-banner-label{left:14px;bottom:14px;padding:7px 10px;font-size:.56rem}
  .profile-header{grid-template-columns:78px minmax(0,1fr);gap:12px;padding:0 8px;margin-top:-38px;margin-bottom:22px}
  .profile-avatar{width:78px;height:78px;border-width:4px;font-size:1.6rem}
  .profile-avatar:after{width:20px;height:20px;right:2px;bottom:2px;border-width:2px}
  .profile-identity{padding-top:7px}
  .profile-identity .eyebrow{font-size:.56rem;letter-spacing:.12em}
  .profile-identity h1{font-size:1.48rem;margin:5px 0 3px}
  .profile-handle{font-size:.74rem;margin-bottom:6px}
  .profile-bio{font-size:.72rem;line-height:1.45;margin-bottom:11px}
  .profile-stats{grid-column:1/-1;gap:6px}
  .profile-stats span{flex:1;min-width:0;justify-content:center;gap:5px;padding:8px 6px;font-size:.63rem;border-radius:11px}
  .profile-stats strong{font-size:.84rem}
  .profile-controls{grid-column:1/-1;margin:0;gap:7px}
  .profile-controls .filter-chip{flex:1;min-width:0;min-height:39px;font-size:.72rem}
  .profile-section{margin-top:15px;padding:15px 13px 16px;border-radius:17px}
  .profile-section>h2,.profile-section .section-head h2{font-size:1.02rem}
  .profile-section .section-head{gap:8px}
  .profile-section .section-head p{font-size:.69rem;line-height:1.4}
  .profile-section .section-head .text-button{min-height:36px;padding:0 9px;font-size:.7rem;white-space:nowrap}
  .section-note{font-size:.7rem;margin:5px 0 12px}
  .profile-now-card{min-height:84px;gap:11px;padding:10px;border-radius:14px}
  .profile-now-card img{width:60px;height:60px;flex-basis:60px;border-radius:10px}
  .profile-now-card strong{font-size:.82rem}
  .profile-now-card span{font-size:.68rem}
  .profile-now-card:after{right:-14%;opacity:.7}
  .profile-section .search-results-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
  .profile-section .entity-card{padding:7px;border-radius:13px}
  .profile-section .entity-card strong{font-size:.75rem;margin-top:7px}
  .profile-section .entity-card span{font-size:.66rem}
  .profile-section .artist-profile-art{width:72%}
  .profile-section .song-row{grid-template-columns:38px minmax(0,1fr) 120px;gap:6px;padding:7px 2px;min-height:54px}
  .profile-section .song-cover{width:38px;height:38px;flex-basis:38px}
  .profile-section .row-actions{width:120px;min-width:120px;flex-basis:120px}
  .profile-section .row-actions .tiny-btn{width:30px;min-width:30px;flex-basis:30px;height:36px}
  .profile-edit-panel{padding:14px;border-radius:16px;gap:11px}
  .profile-edit-actions .primary-btn,.profile-edit-actions .plain-btn{flex:1;justify-content:center}
  .profile-footnote{margin-top:18px;font-size:.66rem}
}
@media(max-width:380px){
  .profile-banner{height:154px}
  .profile-header{grid-template-columns:68px minmax(0,1fr);gap:9px;margin-top:-32px;padding:0 5px}
  .profile-avatar{width:68px;height:68px;font-size:1.35rem}
  .profile-identity h1{font-size:1.3rem}
  .profile-stats span{font-size:.58rem}
  .profile-section{padding:13px 10px}
  .profile-section .song-row{grid-template-columns:34px minmax(0,1fr) 108px;gap:5px}
  .profile-section .song-cover{width:34px;height:34px;flex-basis:34px}
  .profile-section .row-actions{width:108px;min-width:108px;flex-basis:108px}
  .profile-section .row-actions .tiny-btn{width:27px;min-width:27px;flex-basis:27px}
}


/* Apple Music-inspired profile refinement: artwork-led, quiet chrome, spacious type */
.profile-page{
  max-width:1360px!important;
  padding:0 0 34px!important;
}
.profile-banner{
  height:clamp(250px,30vw,370px)!important;
  position:relative!important;
  overflow:hidden!important;
  border:0!important;
  border-radius:25px!important;
  background:
    radial-gradient(ellipse at 78% 22%,rgba(255,255,255,.16),transparent 34%),
    linear-gradient(112deg,#17171b 0%,#29262e 54%,#111116 100%)!important;
  box-shadow:0 24px 70px rgba(0,0,0,.17)!important;
}
.profile-banner:before{
  content:"";position:absolute;inset:0;z-index:1;pointer-events:none;
  background:linear-gradient(90deg,rgba(0,0,0,.76) 0%,rgba(0,0,0,.24) 54%,rgba(0,0,0,.10) 100%),
             linear-gradient(0deg,rgba(0,0,0,.44),transparent 60%);
}
.profile-banner-image{
  filter:none!important;
  opacity:.72!important;
  transform:scale(1.015)!important;
  object-position:center 42%;
}
.profile-banner:hover .profile-banner-image{transform:scale(1.035)!important;opacity:.82!important}
.profile-banner-shade{z-index:1!important;background:transparent!important}
.profile-banner-label{
  z-index:2;left:30px!important;bottom:26px!important;
  border:0!important;border-radius:0!important;padding:0!important;
  background:transparent!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;
  color:rgba(255,255,255,.84)!important;font-size:.66rem!important;
  letter-spacing:.2em!important;font-weight:750!important;
}
.profile-banner-label:before{width:6px;height:6px;background:#fff;box-shadow:0 0 0 4px rgba(255,255,255,.14)}
.profile-header{
  grid-template-columns:146px minmax(0,1fr) auto!important;
  align-items:end!important;gap:24px!important;
  padding:0 28px!important;margin:-72px 0 34px!important;
}
.profile-avatar{
  position:relative!important;width:146px!important;height:146px!important;
  border:5px solid var(--bg)!important;border-radius:50%!important;
  background:#29262e!important;box-shadow:0 10px 34px rgba(0,0,0,.28)!important;
  font-size:2.8rem!important;font-weight:700!important;
}
.profile-avatar:after{
  content:"";position:absolute;right:4px;bottom:4px;width:25px;height:25px;
  border:3px solid var(--bg);border-radius:50%;background:#f4f1f7;
  box-shadow:0 2px 10px rgba(0,0,0,.2);
}
.profile-avatar:hover{transform:scale(1.025)!important;box-shadow:0 14px 38px rgba(0,0,0,.32)!important}
.profile-identity{padding:0 0 7px!important}
.profile-identity .eyebrow{
  color:var(--soft)!important;font-size:.64rem!important;
  letter-spacing:.2em!important;font-weight:750!important;
}
.profile-identity h1{
  font-size:clamp(2.15rem,4vw,3.35rem)!important;
  line-height:.98!important;letter-spacing:-.065em!important;
  font-weight:780!important;margin:9px 0 5px!important;
}
.profile-handle{font-size:.88rem!important;color:var(--muted)!important;font-weight:550!important;margin:0 0 10px!important}
.profile-bio{max-width:650px!important;font-size:.86rem!important;line-height:1.55!important;color:var(--muted)!important;margin:0 0 18px!important}
.profile-stats{
  display:flex!important;align-items:center!important;gap:0!important;flex-wrap:wrap!important;
  border-top:1px solid var(--line);padding-top:13px;
}
.profile-stats span{
  min-width:0!important;display:flex!important;align-items:baseline!important;gap:7px!important;
  padding:0 17px!important;border:0!important;border-radius:0!important;
  background:transparent!important;font-size:.73rem!important;color:var(--muted)!important;
}
.profile-stats span:first-child{padding-left:0!important}
.profile-stats span+span{border-left:1px solid var(--line)!important}
.profile-stats strong{font-size:1.05rem!important;font-weight:750!important;color:var(--text)!important;letter-spacing:-.03em}
.profile-controls{
  display:flex!important;flex-direction:row!important;align-self:end!important;
  justify-content:flex-end!important;gap:8px!important;padding-bottom:8px;
}
.profile-controls .filter-chip{
  min-width:112px!important;min-height:42px!important;padding:0 15px!important;
  border-radius:999px!important;border:1px solid var(--line)!important;
  background:var(--glass-bg)!important;color:var(--text)!important;
  font-size:.77rem!important;font-weight:650!important;
}
.profile-controls .filter-chip:first-child{
  background:var(--text)!important;color:var(--bg)!important;border-color:transparent!important;
}
.profile-controls .filter-chip:hover{transform:translateY(-1px);filter:brightness(1.04)}
.profile-controls .filter-chip svg{width:15px;height:15px}
.profile-edit-panel{
  margin:0 0 28px!important;padding:22px!important;
  border:1px solid var(--line)!important;border-radius:20px!important;
  background:var(--panel)!important;box-shadow:none!important;
}
.profile-edit-panel .profile-field input,.profile-edit-panel .profile-field textarea{
  border-radius:12px!important;background:var(--bg)!important;
}
.profile-section{
  margin:0!important;padding:27px 8px 29px!important;
  border:0!important;border-bottom:1px solid var(--line)!important;
  border-radius:0!important;background:transparent!important;box-shadow:none!important;
}
.profile-section>h2,.profile-section .section-head h2{
  font-size:1.26rem!important;font-weight:760!important;
  letter-spacing:-.035em!important;margin:0!important;
}
.profile-section>h2:before{display:none!important}
.profile-section .section-head{
  align-items:center!important;margin-bottom:15px!important;
}
.profile-section .section-head p{font-size:.78rem!important;color:var(--soft)!important}
.profile-section .section-head .text-button{
  border:0!important;background:transparent!important;color:var(--accent-text)!important;
  padding:0 8px!important;
}
.section-note{font-size:.8rem!important;color:var(--soft)!important;margin:6px 0 16px!important}
.profile-now-card{
  max-width:none!important;min-height:112px!important;gap:17px!important;
  padding:13px!important;border:1px solid var(--line)!important;
  border-radius:17px!important;
  background:linear-gradient(110deg,var(--panel2),var(--panel) 70%)!important;
  box-shadow:none!important;
}
.profile-now-card:after{right:5%!important;opacity:.48}
.profile-now-card img{
  width:86px!important;height:86px!important;flex:0 0 86px!important;
  border-radius:12px!important;box-shadow:0 7px 22px rgba(0,0,0,.18)!important;
}
.profile-now-card strong{font-size:.98rem!important;font-weight:720!important}
.profile-now-card span{font-size:.77rem!important;color:var(--muted)!important}
.profile-section .search-results-grid{
  display:grid!important;grid-template-columns:repeat(auto-fill,minmax(166px,1fr))!important;gap:8px!important;
}
.profile-section .entity-card{
  padding:8px!important;border:1px solid transparent!important;border-radius:15px!important;
  background:transparent!important;transition:background .18s,transform .18s!important;
}
.profile-section .entity-card:hover{background:var(--fill-2)!important;transform:translateY(-2px)!important}
.profile-section .entity-art{
  aspect-ratio:1!important;border-radius:11px!important;box-shadow:none!important;
}
.profile-section .entity-card strong{font-size:.83rem!important;font-weight:650!important;margin-top:9px!important}
.profile-section .entity-card span{font-size:.73rem!important;color:var(--soft)!important;margin-top:4px!important}
.profile-section .artist-profile-art{
  width:76%!important;margin:0 auto!important;border-radius:50%!important;
  background:linear-gradient(145deg,#d9d5dc,#77727f 52%,#302d35)!important;
  color:#fff!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)!important;
}
.profile-section .artist-profile-art svg{width:31px!important;height:31px!important}
.profile-section .song-list{gap:0!important}
.profile-section .song-row{
  min-height:68px!important;border:0!important;border-bottom:1px solid var(--line)!important;
  border-radius:0!important;background:transparent!important;padding:8px 6px!important;
}
.profile-section .song-row:hover{background:var(--fill-2)!important;border-color:var(--line)!important}
.profile-section .song-cover{border-radius:9px!important}
.profile-footnote{
  margin:22px 0 0!important;padding:14px 0 0!important;
  border:0!important;color:var(--soft)!important;font-size:.72rem!important;text-align:left!important;
}
[data-theme="light"] .profile-banner{box-shadow:0 20px 54px rgba(28,25,36,.12)!important}
[data-theme="light"] .profile-section{background:transparent!important}
[data-theme="light"] .profile-now-card{background:linear-gradient(110deg,#f1eff5,#fff 72%)!important}
@media(max-width:900px){
  .profile-banner{height:clamp(210px,34vw,290px)!important}
  .profile-header{
    grid-template-columns:122px minmax(0,1fr)!important;gap:17px!important;
    padding:0 22px!important;margin-top:-61px!important;
  }
  .profile-avatar{width:122px!important;height:122px!important}
  .profile-identity{padding-bottom:2px!important}
  .profile-controls{grid-column:2!important;justify-content:flex-start!important;padding:0!important}
}
@media(max-width:640px){
  .profile-banner{height:190px!important;border-radius:19px!important}
  .profile-banner-label{left:16px!important;bottom:16px!important;font-size:.57rem!important}
  .profile-header{
    grid-template-columns:82px minmax(0,1fr)!important;gap:12px!important;
    padding:0 7px!important;margin:-42px 0 16px!important;
  }
  .profile-avatar{width:82px!important;height:82px!important;border-width:4px!important;font-size:1.55rem!important}
  .profile-avatar:after{width:19px;height:19px;right:1px;bottom:1px;border-width:2px}
  .profile-identity{padding:7px 0 0!important}
  .profile-identity .eyebrow{font-size:.55rem!important;letter-spacing:.13em!important}
  .profile-identity h1{font-size:1.52rem!important;line-height:1.02!important;margin:6px 0 3px!important}
  .profile-handle{font-size:.72rem!important;margin-bottom:6px!important}
  .profile-bio{grid-column:1/-1;font-size:.72rem!important;line-height:1.45!important;margin:0 0 11px!important}
  .profile-stats{grid-column:1/-1;padding-top:10px!important;gap:0!important}
  .profile-stats span{flex:1;justify-content:center;padding:0 7px!important;gap:5px!important;font-size:.63rem!important}
  .profile-stats span:first-child{padding-left:0!important}
  .profile-stats strong{font-size:.86rem!important}
  .profile-controls{
    grid-column:1/-1!important;display:grid!important;grid-template-columns:1fr 1fr!important;
    gap:7px!important;margin:0!important;padding:0!important;
  }
  .profile-controls .filter-chip{width:100%!important;min-width:0!important;min-height:40px!important;font-size:.72rem!important}
  .profile-section{padding:21px 2px 22px!important}
  .profile-section>h2,.profile-section .section-head h2{font-size:1.08rem!important}
  .profile-section .section-head{gap:8px!important;margin-bottom:12px!important}
  .profile-section .section-head p{font-size:.69rem!important;line-height:1.4!important}
  .profile-section .section-head .text-button{font-size:.7rem!important;min-height:34px!important;white-space:nowrap}
  .section-note{font-size:.7rem!important;margin:5px 0 12px!important}
  .profile-now-card{min-height:82px!important;gap:11px!important;padding:9px!important;border-radius:13px!important}
  .profile-now-card img{width:62px!important;height:62px!important;flex-basis:62px!important;border-radius:9px!important}
  .profile-now-card strong{font-size:.82rem!important}
  .profile-now-card span{font-size:.68rem!important}
  .profile-section .search-results-grid{
    display:flex!important;gap:10px!important;overflow-x:auto!important;
    padding:0 1px 8px!important;scroll-snap-type:x mandatory;
    scrollbar-width:none!important;
  }
  .profile-section .search-results-grid::-webkit-scrollbar{display:none}
  .profile-section .entity-card{
    flex:0 0 43%!important;min-width:0!important;max-width:190px!important;
    padding:5px!important;scroll-snap-align:start;
  }
  .profile-section .entity-card strong{font-size:.75rem!important;margin-top:7px!important}
  .profile-section .entity-card span{font-size:.66rem!important}
  .profile-section .artist-profile-art{width:70%!important}
  .profile-section .song-row{
    grid-template-columns:38px minmax(0,1fr) 120px!important;
    gap:6px!important;min-height:54px!important;padding:6px 1px!important;
  }
  .profile-section .song-cover{width:38px!important;height:38px!important;flex-basis:38px!important}
  .profile-section .row-actions{width:120px!important;min-width:120px!important;flex-basis:120px!important}
  .profile-section .row-actions .tiny-btn{width:30px!important;min-width:30px!important;flex-basis:30px!important;height:36px!important}
  .profile-edit-panel{padding:13px!important;border-radius:14px!important}
  .profile-footnote{font-size:.65rem!important}
}
@media(max-width:380px){
  .profile-banner{height:166px!important}
  .profile-header{grid-template-columns:70px minmax(0,1fr)!important;margin-top:-35px!important;gap:9px!important}
  .profile-avatar{width:70px!important;height:70px!important;font-size:1.3rem!important}
  .profile-identity h1{font-size:1.35rem!important}
  .profile-stats span{font-size:.59rem!important}
  .profile-section{padding:18px 1px!important}
  .profile-section .entity-card{flex-basis:48%!important}
  .profile-section .song-row{grid-template-columns:34px minmax(0,1fr) 108px!important}
  .profile-section .song-cover{width:34px!important;height:34px!important;flex-basis:34px!important}
  .profile-section .row-actions{width:108px!important;min-width:108px!important;flex-basis:108px!important}
  .profile-section .row-actions .tiny-btn{width:27px!important;min-width:27px!important;flex-basis:27px!important}
}
@media(prefers-reduced-motion:reduce){
  .profile-banner-image,.profile-avatar,.profile-section .entity-card{transition:none!important}
}


/* Profile mobile information hierarchy */
@media(max-width:640px){
  .profile-header{display:grid!important;grid-template-columns:82px minmax(0,1fr)!important;align-items:start!important}
  .profile-identity{display:contents!important}
  .profile-header>.profile-avatar{grid-column:1!important;grid-row:1 / span 3!important;align-self:start!important}
  .profile-identity .eyebrow{grid-column:2!important;grid-row:1!important;align-self:end!important}
  .profile-identity h1{grid-column:2!important;grid-row:2!important;align-self:center!important}
  .profile-identity .profile-handle{grid-column:2!important;grid-row:3!important;align-self:start!important}
  .profile-identity .profile-bio{grid-column:1 / -1!important;grid-row:4!important}
  .profile-identity .profile-stats{grid-column:1 / -1!important;grid-row:5!important}
  .profile-header>.profile-controls{grid-column:1 / -1!important;grid-row:6!important}
}
@media(max-width:380px){
  .profile-header{grid-template-columns:70px minmax(0,1fr)!important}
}

</style>
<style id="sonora-apple-inspired">
:root{color-scheme:light;--bg:#fff;--bg2:#f5f5f7;--panel:#fff;--panel2:#f4f4f6;--surface:#e8e8ed;--line:rgba(0,0,0,.085);--text:#1d1d1f;--muted:#6e6e73;--soft:#8e8e93;--accent:#fa233b;--accent2:#d91430;--accent3:#ff9cab;--green:#248a52;--shadow:0 18px 46px rgba(0,0,0,.09);--sidebar:248px;--radius:18px}
[data-theme="light"]{color-scheme:light;--bg:#fff;--bg2:#f5f5f7;--panel:#fff;--panel2:#f4f4f6;--surface:#e8e8ed;--line:rgba(0,0,0,.085);--text:#1d1d1f;--muted:#6e6e73;--soft:#8e8e93;--accent:#fa233b;--accent2:#d91430;--accent3:#ff9cab;--green:#248a52;--shadow:0 18px 46px rgba(0,0,0,.09)}
[data-theme="dark"]{color-scheme:dark;--bg:#111113;--bg2:#19191c;--panel:#202024;--panel2:#29292e;--surface:#37373d;--line:rgba(255,255,255,.09);--text:#f5f5f7;--muted:#b0b0b6;--soft:#85858d;--accent:#ff375f;--accent2:#e92b50;--accent3:#ff9bab;--green:#45c477;--shadow:0 20px 56px rgba(0,0,0,.38)}
html,body{font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",sans-serif;letter-spacing:-.01em}
.app-shell{grid-template-columns:var(--sidebar) minmax(0,1fr);background:var(--bg)}
.sidebar{background:var(--bg2);border-right:1px solid var(--line);padding:25px 14px 18px;gap:27px}
.brand{padding:0 12px;gap:10px}.brand-mark{width:36px;height:36px;border-radius:11px;background:linear-gradient(145deg,#ff536b,#e51d3f);color:#fff;box-shadow:0 5px 14px rgba(250,35,59,.18)}.brand-name{font-family:-apple-system,BlinkMacSystemFont,sans-serif;font-size:17px;letter-spacing:1.6px;font-weight:800}.brand-sub{font-size:8px;letter-spacing:1.6px}
.nav-label{font-size:10px;letter-spacing:1px;color:var(--soft);padding-left:13px}.nav-item{min-height:42px;padding:9px 13px;border-radius:10px;gap:12px;font-size:13px;color:var(--muted);font-weight:550}.nav-item:hover{background:var(--panel2);color:var(--text)}.nav-item.active{background:rgba(250,35,59,.095);color:var(--accent);font-weight:650}.nav-item.active svg{color:var(--accent)}
.side-playlist{border-radius:8px}.side-playlist:hover{background:var(--panel2)}.sidebar-bottom{background:var(--panel);border:1px solid var(--line);border-radius:13px;padding:13px}
.main-column{background:var(--bg)}.topbar{height:72px;flex-basis:72px;padding:0 clamp(18px,3vw,38px);gap:20px;background:color-mix(in srgb,var(--bg) 88%,transparent);border-bottom:1px solid var(--line);backdrop-filter:blur(24px)}
.crumb{font-size:12px;letter-spacing:-.01em;color:var(--text);font-weight:700}.search-wrap{max-width:500px}.searchbox{height:39px;background:var(--panel2);border:0;border-radius:10px;padding:0 13px}.searchbox input{font-size:13px}.shortcut{border:0;background:var(--surface)}
.top-actions{gap:7px}.icon-btn{width:36px;height:36px;border:0;border-radius:50%;background:var(--panel2);color:var(--muted)}.icon-btn:hover{background:var(--surface);color:var(--text);transform:none}
.profile-trigger{width:36px;height:36px;border:0;padding:0;display:grid;place-items:center;border-radius:50%;overflow:hidden;background:var(--panel2);color:var(--muted);cursor:pointer}.profile-trigger img{width:100%;height:100%;object-fit:cover}.profile-trigger svg{width:18px;height:18px}
.content{padding:30px clamp(20px,3vw,42px) 125px;background:var(--bg);scrollbar-width:thin}
.hero{border-radius:20px;min-height:268px;padding:34px 38px;background:linear-gradient(112deg,#b80f2d 0%,#e51d43 52%,#fa6578 100%);box-shadow:none}.hero:after{border-color:rgba(255,255,255,.22);box-shadow:0 0 0 26px rgba(255,255,255,.06),0 0 0 54px rgba(255,255,255,.035),inset 0 0 45px rgba(255,255,255,.06)}
.hero h1{font-family:-apple-system,BlinkMacSystemFont,sans-serif;font-weight:800;letter-spacing:-1.6px}.hero p{font-size:14px;max-width:455px;color:rgba(255,255,255,.84)}.eyebrow{letter-spacing:1.3px}.hero .eyebrow{color:#ffe2e7}
.hero-orb{background:radial-gradient(circle at 30% 26%,#fff0f2,#ff9cab 28%,#f2385d 60%,#a80c2d 82%);box-shadow:0 22px 58px rgba(60,0,16,.24),inset -14px -16px 28px rgba(84,0,18,.32)}
.primary-btn{background:var(--accent);color:#fff;box-shadow:none;border-radius:9px}.primary-btn:hover{background:var(--accent2);transform:translateY(-1px);box-shadow:none}.secondary-btn{border-radius:9px;background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.28)}
.section{margin-top:32px}.section-head{margin-bottom:13px}.section-head h2{font-family:-apple-system,BlinkMacSystemFont,sans-serif;font-size:21px;font-weight:750;letter-spacing:-.55px}.section-head p{font-size:12px;color:var(--soft)}
.quick-grid{gap:10px}.quick-card{border:1px solid var(--line);background:var(--panel);border-radius:12px;padding:9px;box-shadow:0 2px 8px rgba(0,0,0,.025)}.quick-card:hover{background:var(--panel2);border-color:var(--line);transform:translateY(-2px)}
.quick-art{border-radius:8px}.mood-card{border-radius:12px;height:100px}
.song-list{gap:0}.song-row{grid-template-columns:30px 46px minmax(0,1fr) minmax(70px,155px) 48px 110px;gap:12px;padding:8px 9px;border-radius:8px;border-bottom:1px solid var(--line);cursor:pointer}.song-row:hover{background:var(--panel2)}.song-row:active{background:var(--surface)}.song-row:focus-visible{outline:2px solid var(--accent);outline-offset:2px;background:var(--panel2)}
.song-cover{width:46px;height:46px;border-radius:5px}.song-meta strong{font-size:13px;font-weight:600}.song-meta span,.song-album,.song-duration{font-size:11px}.tiny-btn{border-radius:50%}.tiny-btn:hover{background:var(--surface)}
.page-title{font-family:-apple-system,BlinkMacSystemFont,sans-serif;font-size:34px;font-weight:800;letter-spacing:-1.15px}.page-subtitle{font-size:13px;color:var(--muted)}
.filter-chip{border-radius:9px;background:var(--panel2);border:1px solid transparent;padding:8px 13px}.filter-chip.active,.filter-chip:hover{background:rgba(250,35,59,.1);color:var(--accent);border-color:transparent}
.entity-card{padding:8px;border-radius:12px}.entity-card:hover{background:var(--panel2)}.entity-art{border-radius:8px;box-shadow:none}.entity-card strong{font-size:13px;font-weight:650}.entity-card span{font-size:11px}
.player-dock{height:82px;padding:9px 22px;gap:18px;background:color-mix(in srgb,var(--bg2) 88%,transparent);border-top:1px solid var(--line);backdrop-filter:blur(28px);box-shadow:0 -6px 24px rgba(0,0,0,.06)}
.dock-cover{width:50px;height:50px;flex-basis:50px;border-radius:6px}.dock-copy strong{font-size:13px}.dock-copy span{font-size:11px}.dock-like{color:var(--accent)}
.control-line{gap:16px}.control-btn{color:var(--muted)}.control-btn.play{background:var(--text);color:var(--bg);width:32px;height:32px}.progress-line{gap:8px}.range{height:3px;background:var(--surface);accent-color:var(--accent)}.range::-webkit-slider-thumb{width:8px;height:8px;background:var(--accent)}
.timeline-wave{display:none!important}.timeline-control{position:relative;display:flex;align-items:center;min-width:0;width:100%}.wave-seek{position:relative;z-index:1;background:var(--surface)!important}
.np-bg{background:radial-gradient(ellipse at 50% 30%,rgba(250,35,59,.08),transparent 45%),var(--bg)}.np-art{border-radius:14px;box-shadow:0 24px 65px rgba(0,0,0,.16)}.np-title{font-family:-apple-system,BlinkMacSystemFont,sans-serif;letter-spacing:-1.2px}.np-control-row .control-btn.play{background:var(--accent);color:#fff}.np-bottom-tools .tiny-btn{border-radius:9px}
.queue-drawer{background:var(--bg2);backdrop-filter:blur(24px)}.queue-item:hover,.queue-item.current{background:var(--panel2)}.modal{background:var(--panel);border-radius:16px}.field{background:var(--panel2);border-radius:9px}.status-toast{background:var(--text);color:var(--bg)}
.profile-page{max-width:1100px;margin:0 auto}.profile-banner{height:170px;border-radius:18px 18px 0 0;position:relative;overflow:hidden;background:linear-gradient(112deg,#b90f31,#ed3152 58%,#ff8b9a)}
.profile-banner:before,.profile-banner:after{content:"";position:absolute;border:1px solid rgba(255,255,255,.24);border-radius:50%;width:250px;height:250px;right:12%;top:-120px;box-shadow:0 0 0 24px rgba(255,255,255,.05),0 0 0 50px rgba(255,255,255,.035)}.profile-banner:after{width:145px;height:145px;right:18%;top:-70px}
.profile-banner-label{position:absolute;left:25px;bottom:20px;color:rgba(255,255,255,.86);font-size:10px;font-weight:800;letter-spacing:1.8px}
.profile-header{position:relative;display:flex;align-items:flex-end;gap:22px;padding:0 24px 22px;background:var(--panel);border:1px solid var(--line);border-top:0;border-radius:0 0 18px 18px}
.profile-avatar{width:124px;height:124px;flex:0 0 124px;margin-top:-56px;border:5px solid var(--panel);border-radius:50%;background:linear-gradient(140deg,#ff6b7e,#c90e33);display:grid;place-items:center;overflow:hidden;color:#fff;font-size:46px;font-weight:750;position:relative;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.12)}
.profile-avatar img{width:100%;height:100%;object-fit:cover}.profile-identity{min-width:0;flex:1;padding-top:12px}.profile-identity .eyebrow{color:var(--accent);font-size:10px;font-weight:800}.profile-identity h1{font-family:-apple-system,BlinkMacSystemFont,sans-serif;font-size:clamp(26px,3vw,38px);letter-spacing:-1.2px;margin:7px 0 2px}.profile-handle{font-size:13px;color:var(--muted);margin:0}.profile-bio{font-size:13px;color:var(--muted);line-height:1.5;margin:10px 0 0;max-width:620px}
.profile-controls{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;padding-bottom:3px}.profile-stats{display:flex;gap:20px;flex-wrap:wrap;margin-top:13px;color:var(--muted);font-size:11px}.profile-stats strong{color:var(--text);font-size:13px;margin-right:4px}
.profile-edit-panel{margin-top:16px;padding:18px;border:1px solid var(--line);border-radius:15px;background:var(--panel);display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}.profile-field{display:grid;gap:6px;min-width:0}.profile-field label{font-size:11px;font-weight:700;color:var(--muted)}.profile-field input,.profile-field textarea{width:100%;min-width:0;padding:10px 12px;background:var(--panel2);border:1px solid var(--line);border-radius:9px;color:var(--text);font:inherit;font-size:13px}.profile-field textarea{min-height:76px;resize:vertical}.profile-field.full{grid-column:1/-1}.profile-edit-actions{display:flex;justify-content:flex-end;gap:8px;grid-column:1/-1}
.profile-section{margin-top:30px}.profile-section h2{font-size:21px;font-weight:750;letter-spacing:-.5px;margin:0 0 13px}.profile-section .section-note{font-size:12px;color:var(--soft);margin:-7px 0 14px}
.profile-now-card{display:flex;align-items:center;gap:14px;padding:12px;border:1px solid var(--line);border-radius:13px;background:var(--panel);max-width:620px}.profile-now-card img{width:58px;height:58px;object-fit:cover;border-radius:7px}.profile-now-card strong{display:block;font-size:13px}.profile-now-card span{display:block;color:var(--muted);font-size:11px;margin-top:5px}
.artist-profile-art{width:100%;aspect-ratio:1;border-radius:50%;display:grid;place-items:center;background:linear-gradient(140deg,hsl(calc(var(--artist-index,0)*39 + 8) 66% 58%),hsl(calc(var(--artist-index,0)*39 + 32) 58% 38%));color:#fff}.artist-profile-art svg{width:28px;height:28px}.profile-footnote{font-size:11px;color:var(--soft);margin-top:28px}
[hidden]{display:none!important}
[data-theme="dark"] .sidebar-bottom{background:var(--panel);border-color:var(--line)}[data-theme="dark"] .player-dock{background:rgba(25,25,28,.88);box-shadow:0 -8px 30px rgba(0,0,0,.3)}[data-theme="dark"] .profile-header,[data-theme="dark"] .profile-edit-panel,[data-theme="dark"] .profile-now-card{background:var(--panel)}
@media(max-width:1050px){:root{--sidebar:220px}.profile-controls{flex-direction:column}.profile-header{gap:16px}}
@media(max-width:760px){
.app-shell{grid-template-columns:1fr}.sidebar{display:none}.topbar{height:62px;flex-basis:62px;padding:0 12px;gap:9px}.crumb{display:none}.search-wrap{margin:0}.shortcut{display:none}.top-actions{gap:5px}.icon-btn,.profile-trigger{width:34px;height:34px}
.content{padding:16px 13px 170px}.hero{min-height:246px;padding:23px 20px;border-radius:15px}.hero-copy{max-width:76%}.hero h1{font-size:31px}.hero p{font-size:12px}.hero-orb{width:112px;height:112px;right:-1%;top:70%;opacity:.85}.hero:after{width:170px;height:170px;right:-8%;top:72%}
.section{margin-top:26px}.section-head h2{font-size:18px}.quick-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.quick-card{padding:8px;gap:9px}.quick-art{width:42px;height:42px;flex-basis:42px}.quick-card strong{font-size:11px}.quick-card small{font-size:9px}.mood-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.mood-card{height:83px;padding:12px;font-size:12px}
.song-row{grid-template-columns:18px 40px minmax(0,1fr) 78px;gap:7px;padding:7px 2px}.song-cover{width:40px;height:40px}.song-album,.song-duration{display:none}.row-actions{gap:0}.row-actions .tiny-btn{width:27px}
.player-dock{left:7px;right:7px;bottom:calc(63px + env(safe-area-inset-bottom));width:auto;height:68px;grid-template-columns:minmax(0,1fr) auto;gap:8px;padding:6px 9px;border:1px solid var(--line);border-radius:13px}
.dock-cover{width:43px;height:43px;flex-basis:43px}.dock-track{gap:8px}.dock-copy strong{font-size:11px}.dock-copy span{font-size:9px}.dock-like{padding:4px}.dock-controls{grid-column:2;grid-row:1;gap:0}.control-line{gap:10px}.control-line .control-btn[data-action="shuffle"],.control-line .control-btn[data-action="repeat"]{display:none}.control-btn.play{width:31px;height:31px}.progress-line{width:100%;gap:5px}.progress-line span{font-size:8px}.dock-tools{display:none}
.mobile-nav{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));position:fixed;left:0;right:0;bottom:0;height:calc(62px + env(safe-area-inset-bottom));padding:6px 4px env(safe-area-inset-bottom);background:color-mix(in srgb,var(--bg2) 90%,transparent);border-top:1px solid var(--line);backdrop-filter:blur(22px);z-index:10}
.mobile-nav button{font-size:9px;gap:3px;color:var(--soft)}.mobile-nav button svg{width:17px;height:17px}.mobile-nav button.active{color:var(--accent)}
.now-playing .np-layout{grid-template-columns:1fr;gap:18px;padding:0 24px;margin:0 auto 45px;max-width:510px}.np-art-wrap{max-width:min(72vw,350px)}.np-top{padding:15px 16px}.np-top-label{font-size:9px}.np-controls{margin-top:24px}.np-title{font-size:29px}.np-artist{font-size:12px}.np-control-row{margin:19px 0}.np-bottom-tools{flex-wrap:wrap;gap:7px}
.profile-banner{height:128px}.profile-banner-label{left:15px;bottom:15px}.profile-header{padding:0 13px 16px;gap:11px;align-items:flex-start;flex-wrap:wrap}.profile-avatar{width:88px;height:88px;flex-basis:88px;margin-top:-39px;border-width:4px;font-size:34px}.profile-identity{padding-top:7px;flex-basis:calc(100% - 103px)}.profile-identity h1{font-size:26px}.profile-identity .eyebrow{font-size:9px}.profile-handle{font-size:11px}.profile-bio{font-size:11px;margin-top:6px}.profile-stats{gap:11px;margin-top:9px;font-size:10px}.profile-controls{width:100%;flex-direction:row;justify-content:flex-start;padding:0}.profile-edit-panel{grid-template-columns:1fr;padding:13px}.profile-field.full,.profile-edit-actions{grid-column:auto}.profile-section h2{font-size:18px}
}
@media(prefers-reduced-motion:reduce){.quick-card,.entity-card,.nav-item,.icon-btn{transition:none!important}}
</style>
<style id="sonic-boom-total-redesign">
:root{color-scheme:dark;--bg:#080a10;--bg2:#0d111b;--panel:#111725;--panel2:#171f30;--surface:#202b3e;--line:rgba(211,226,255,.10);--text:#f4f7ff;--muted:#a5b0c4;--soft:#718098;--accent:#c9ff4d;--accent2:#9dff63;--accent3:#a78bfa;--green:#78edb3;--shadow:0 24px 80px rgba(0,0,0,.38);--sidebar:258px}
[data-theme="dark"]{color-scheme:dark;--bg:#080a10;--bg2:#0d111b;--panel:#111725;--panel2:#171f30;--surface:#202b3e;--line:rgba(211,226,255,.10);--text:#f4f7ff;--muted:#a5b0c4;--soft:#718098;--accent:#c9ff4d;--accent2:#9dff63;--accent3:#a78bfa;--green:#78edb3;--shadow:0 24px 80px rgba(0,0,0,.38)}
[data-theme="light"]{color-scheme:light;--bg:#f4f6f8;--bg2:#e9edf2;--panel:#fff;--panel2:#f0f3f6;--surface:#e1e7ed;--line:rgba(16,28,45,.10);--text:#111827;--muted:#596578;--soft:#7c8798;--accent:#83bd19;--accent2:#a1d83b;--accent3:#8064d9;--green:#16865a;--shadow:0 24px 60px rgba(28,43,61,.12)}
html,body{font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;letter-spacing:-.025em;background:var(--bg);color:var(--text)}
body{background:radial-gradient(ellipse at 75% -15%,rgba(125,89,255,.12),transparent 32%),radial-gradient(ellipse at 12% 45%,rgba(201,255,77,.035),transparent 30%),var(--bg)}
button,input,select,textarea{font:inherit}button{transition:background .2s ease,border-color .2s ease,transform .2s ease,box-shadow .2s ease}
button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.app-shell{grid-template-columns:var(--sidebar) minmax(0,1fr);background:transparent}
.sidebar{position:relative;isolation:isolate;background:linear-gradient(180deg,#101522,#0b1019);border-right:1px solid var(--line);padding:28px 17px 20px;gap:31px}
.sidebar:before{content:"";position:absolute;z-index:-1;top:0;left:0;right:0;height:200px;background:radial-gradient(ellipse at 0 0,rgba(201,255,77,.09),transparent 68%);pointer-events:none}
.brand{padding:0 10px;gap:12px}.brand-mark{width:42px;height:42px;border-radius:15px;background:linear-gradient(145deg,#d8ff7b,#a4eb2c 55%,#75c51b);color:#0a1010;box-shadow:0 8px 28px rgba(172,244,60,.22);transform:rotate(-5deg)}.brand-mark svg{width:23px;height:23px;stroke-width:2.3}
.brand-name{font-size:18px;font-weight:900;letter-spacing:1.1px;color:#f6f8ff}.brand-sub{color:#75849d;font-size:8px;letter-spacing:2.4px;font-weight:800;margin-top:4px}
.nav-group{gap:6px}.nav-label{color:#67768f;font-size:9px;letter-spacing:2px;font-weight:850;padding:0 13px 9px}
.nav-item{min-height:45px;border-radius:13px;padding:10px 13px;gap:13px;color:#9ba8bd;font-size:12px;font-weight:650}.nav-item svg{width:18px;height:18px;stroke-width:2}
.nav-item:hover{background:rgba(255,255,255,.055);color:#fff;transform:translateX(2px)}
.nav-item.active{color:#10160a;background:linear-gradient(105deg,#d5ff72,#a9ed39);box-shadow:0 7px 24px rgba(190,246,67,.15);font-weight:850}.nav-item.active svg{color:#10160a}
.side-playlist{color:#8795aa;padding:9px 13px;border-radius:10px;font-size:11px}.side-playlist:hover{background:rgba(255,255,255,.06);color:#fff}
.sidebar-bottom{background:linear-gradient(145deg,rgba(201,255,77,.11),rgba(167,139,250,.07));border:1px solid rgba(201,255,77,.14);border-radius:16px;padding:16px}.sidebar-bottom strong{font-size:12px;color:#eaf3dc}.sidebar-bottom p{font-size:10px;color:#8795a9;line-height:1.7}
.main-column{background:transparent;min-width:0}.topbar{height:78px;flex-basis:78px;padding:0 clamp(22px,3.3vw,48px);border-bottom:1px solid var(--line);background:rgba(8,10,16,.72);backdrop-filter:blur(24px)}
.crumb{color:#eef3ff;font-size:12px;font-weight:850;letter-spacing:.3px}.search-wrap{max-width:560px}
.searchbox{height:44px;border:1px solid rgba(255,255,255,.07);border-radius:13px;background:#111827;padding:0 15px;color:#91a0b7}
.searchbox:focus-within{border-color:rgba(201,255,77,.44);box-shadow:0 0 0 4px rgba(201,255,77,.07)}.searchbox input{font-size:12px;color:#f5f7ff}.searchbox input::placeholder{color:#738199}
.shortcut{border:1px solid rgba(255,255,255,.09);background:#1b2434;color:#8492a8;border-radius:7px}.top-actions{gap:9px}
.icon-btn,.profile-trigger{width:39px;height:39px;border:1px solid rgba(255,255,255,.08);border-radius:12px;background:#121a28;color:#aab7ca}
.icon-btn:hover{background:#202b3e;color:var(--accent);border-color:rgba(201,255,77,.28);transform:translateY(-2px)}
.profile-trigger{border-radius:50%;overflow:hidden;background:linear-gradient(145deg,#c9ff4d,#a78bfa);color:#10160a}.profile-trigger img{width:100%;height:100%;object-fit:cover}
.content{padding:32px clamp(22px,3.3vw,48px) 145px;scrollbar-width:thin;scrollbar-color:#34445c transparent}
.home-dashboard{max-width:1600px;margin:0 auto;padding-bottom:14px}
.welcome-row{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;margin:1px 0 24px}.welcome-copy{min-width:0}
.welcome-kicker,.section-kicker{display:flex;align-items:center;gap:9px;color:var(--accent);font-size:9px;font-weight:900;letter-spacing:2.4px;text-transform:uppercase}
.welcome-kicker:before{content:"";width:18px;height:2px;background:var(--accent);box-shadow:0 0 12px var(--accent)}
.dashboard-title{font-size:clamp(34px,4.1vw,56px);font-weight:950;line-height:.98;letter-spacing:-3px;margin:12px 0 8px}.dashboard-title span{color:var(--accent)}
.welcome-subtitle{max-width:560px;margin:0;color:#8c9ab0;font-size:12px;line-height:1.75}
.welcome-badge{display:flex;align-items:center;gap:9px;border:1px solid rgba(201,255,77,.16);background:rgba(201,255,77,.055);padding:10px 13px;border-radius:999px;color:#b7c49b;font-size:9px;font-weight:850;letter-spacing:1.2px;white-space:nowrap;margin-bottom:4px}
.live-dot,.signal-dot{width:7px;height:7px;background:var(--accent);border-radius:50%;box-shadow:0 0 0 5px rgba(201,255,77,.10),0 0 13px var(--accent)}
.hero{min-height:322px;padding:39px 44px;border-radius:26px;border:1px solid rgba(255,255,255,.10);background:radial-gradient(ellipse at 77% 35%,rgba(167,139,250,.31),transparent 35%),radial-gradient(ellipse at 88% 100%,rgba(201,255,77,.14),transparent 32%),linear-gradient(115deg,#182232,#1a1c31 53%,#282044);box-shadow:0 24px 75px rgba(0,0,0,.27);isolation:isolate}
.hero:after{width:340px;height:340px;right:7%;top:52%;border:1px solid rgba(207,255,104,.19);box-shadow:0 0 0 32px rgba(207,255,104,.035),0 0 0 68px rgba(167,139,250,.04),inset 0 0 75px rgba(167,139,250,.12)}
.hero-copy{max-width:55%}.hero .eyebrow{color:#caff65;font-size:9px;letter-spacing:2.3px}
.hero h1{font-size:clamp(36px,4.5vw,62px);font-weight:950;line-height:.98;letter-spacing:-3.2px;margin:15px 0 14px;color:#fff}.hero h1 em{color:var(--accent);font-style:normal}
.hero p{max-width:420px;color:#b4bfd0;font-size:13px;line-height:1.75}.hero-actions{gap:12px;margin-top:23px}
.primary-btn{background:var(--accent);color:#11170b;border-radius:11px;padding:12px 18px;font-size:11px;font-weight:900;box-shadow:0 9px 28px rgba(201,255,77,.18)}
.primary-btn:hover{background:#dcff9a;transform:translateY(-2px);box-shadow:0 12px 32px rgba(201,255,77,.22)}
.secondary-btn{border-radius:11px;background:rgba(255,255,255,.075);border:1px solid rgba(255,255,255,.15);padding:12px 17px;color:#f2f5fc;font-size:11px;font-weight:800}
.secondary-btn:hover{background:rgba(255,255,255,.14);transform:translateY(-2px)}
.hero-art-stack{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(34%,340px);aspect-ratio:1;display:grid;place-items:center;z-index:2}
.hero-record{position:relative;width:78%;aspect-ratio:1;border-radius:50%;padding:13px;background:repeating-radial-gradient(circle at center,#131722 0 3px,#202536 4px 5px,#111620 6px 8px);box-shadow:0 28px 58px rgba(0,0,0,.5),inset 0 0 0 1px rgba(255,255,255,.12);animation:sonicRecordFloat 7s ease-in-out infinite}
.hero-record:before{content:"";position:absolute;inset:-11px;border-radius:50%;border:1px solid rgba(201,255,77,.35);box-shadow:0 0 36px rgba(201,255,77,.13)}
.hero-record img{width:100%;height:100%;object-fit:cover;border-radius:50%;display:block;border:6px solid rgba(12,15,25,.9);background:linear-gradient(135deg,#a78bfa,#c9ff4d)}
.record-hole{position:absolute;left:50%;top:50%;width:18%;aspect-ratio:1;transform:translate(-50%,-50%);border:5px solid #10131e;border-radius:50%;background:#d5ff77;box-shadow:0 0 0 2px rgba(255,255,255,.6)}
.hero-caption{position:absolute;bottom:3%;right:0;color:#d5e5b1;font-size:9px;font-weight:900;letter-spacing:2.5px}
.hero-eq{position:absolute;left:-2%;bottom:14%;display:flex;align-items:center;gap:4px;height:36px}
.hero-eq i{display:block;width:4px;border-radius:9px;background:var(--accent);box-shadow:0 0 12px rgba(201,255,77,.45);animation:sonicEq .85s ease-in-out infinite alternate}
.hero-eq i:nth-child(1){height:12px;animation-delay:-.2s}.hero-eq i:nth-child(2){height:24px;animation-delay:-.5s}.hero-eq i:nth-child(3){height:17px;animation-delay:-.1s}.hero-eq i:nth-child(4){height:32px;animation-delay:-.6s}.hero-eq i:nth-child(5){height:21px;animation-delay:-.3s}.hero-eq i:nth-child(6){height:13px;animation-delay:-.7s}.hero-eq i:nth-child(7){height:28px;animation-delay:-.4s}
.hero-meta{display:flex;gap:17px;flex-wrap:wrap;margin-top:23px;color:#8796ac;font-size:9px;font-weight:800;letter-spacing:1px}.hero-meta span{display:flex;align-items:center;gap:7px}.hero-meta b{color:#e8f1d3}
.stat-strip{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:16px}
.stat-card{display:flex;align-items:center;gap:12px;padding:15px 17px;border:1px solid var(--line);border-radius:15px;background:linear-gradient(115deg,rgba(255,255,255,.045),rgba(255,255,255,.018))}
.stat-icon{width:36px;height:36px;border-radius:11px;background:rgba(201,255,77,.10);color:var(--accent);display:grid;place-items:center;flex:0 0 auto}.stat-icon svg{width:17px;height:17px}
.stat-card strong{display:block;font-size:17px;font-weight:900;color:#f5f7ff}.stat-card span{display:block;color:#7f8da4;font-size:9px;font-weight:750;letter-spacing:1px;margin-top:3px;text-transform:uppercase}
.section{margin-top:35px}.section-head{align-items:center;margin-bottom:16px}.section-head h2{font-size:21px;font-weight:900;letter-spacing:-.8px;margin:0;color:var(--text)}.section-head p{font-size:11px;color:#8391a7;margin:5px 0 0}
.text-button{border:1px solid rgba(201,255,77,.16);background:rgba(201,255,77,.06);border-radius:9px;color:var(--accent);font-size:10px;font-weight:900;padding:9px 13px}.text-button:hover{background:rgba(201,255,77,.13);transform:translateY(-1px)}
.mood-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:13px}
.mood-card{height:120px;border:1px solid rgba(255,255,255,.1);border-radius:17px;padding:17px;align-items:flex-end;font-size:14px;font-weight:900;letter-spacing:-.25px;box-shadow:inset 0 -45px 60px rgba(0,0,0,.18)}
.mood-card:before{width:150px;height:150px;right:-28px;top:-55px;border:1px solid rgba(255,255,255,.20);background:rgba(255,255,255,.075)}.mood-card:after{width:90px;height:90px;right:24px;top:12px;border:1px solid rgba(255,255,255,.25)}
.mood-card:nth-child(1){background:radial-gradient(circle at 78% 20%,#b9ff7f,transparent 35%),linear-gradient(135deg,#1a704e,#123c42)}
.mood-card:nth-child(2){background:radial-gradient(circle at 75% 20%,#9bd8ff,transparent 37%),linear-gradient(135deg,#28518a,#242650)}
.mood-card:nth-child(3){background:radial-gradient(circle at 75% 20%,#ffb1c9,transparent 37%),linear-gradient(135deg,#933f70,#45294f)}
.mood-card:nth-child(4){background:radial-gradient(circle at 75% 20%,#ffd577,transparent 37%),linear-gradient(135deg,#a45a27,#573420)}
.mood-card:hover{transform:translateY(-5px);box-shadow:0 18px 38px rgba(0,0,0,.24),inset 0 -45px 60px rgba(0,0,0,.18);border-color:rgba(255,255,255,.24)}
.song-list{gap:4px}.song-row{position:relative;grid-template-columns:26px 50px minmax(0,1fr) minmax(90px,170px) 48px 166px;gap:13px;padding:9px 12px;border:1px solid transparent;border-radius:13px;border-bottom:1px solid rgba(255,255,255,.055);transition:.18s}
.song-row:hover{background:linear-gradient(90deg,rgba(201,255,77,.07),rgba(167,139,250,.045));border-color:rgba(201,255,77,.11);transform:translateX(3px)}
.song-index{color:#64728a;font-size:10px;font-weight:800}.song-cover{width:50px;height:50px;border-radius:10px;box-shadow:0 7px 18px rgba(0,0,0,.23)}
.song-meta strong{font-size:12px;font-weight:800;color:#edf2ff}.song-meta span,.song-album,.song-duration{font-size:10px;color:#8492a8}
.row-actions{width:166px;min-width:166px;flex:0 0 166px;gap:3px}
.row-actions .tiny-btn{width:38px;min-width:38px;height:38px;flex:0 0 38px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.05);border-radius:11px;color:#8190a8}
.row-actions .tiny-btn:hover{background:rgba(201,255,77,.12);border-color:rgba(201,255,77,.18);color:var(--accent)}
.row-actions .tiny-btn[data-action="play-track"]{background:var(--accent);color:var(--accent-contrast);border-color:var(--accent)}
.empty-state{background:rgba(255,255,255,.025);border:1px dashed rgba(255,255,255,.12);border-radius:16px;padding:28px;color:#8795aa}.loading{color:#a4b1c6}
.search-results-grid{grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:14px}
.entity-card{position:relative;overflow:hidden;padding:10px;border:1px solid transparent;border-radius:16px;background:rgba(255,255,255,.025);text-align:left}
.entity-card:hover{background:#151f2e;border-color:rgba(201,255,77,.16);transform:translateY(-4px);box-shadow:0 16px 32px rgba(0,0,0,.18)}
.entity-art{width:100%;aspect-ratio:1;object-fit:cover;border-radius:11px;box-shadow:0 10px 26px rgba(0,0,0,.25)}
.entity-card strong{font-size:12px;font-weight:850;color:#edf2ff;margin-top:12px}.entity-card span{color:#8090a8;font-size:10px}
.page-title{font-size:clamp(30px,3.6vw,46px);font-weight:950;letter-spacing:-1.8px;margin:8px 0 10px}.page-subtitle{font-size:12px;color:#8795aa;line-height:1.6;margin-bottom:25px}
.filter-row{gap:9px}.filter-chip{padding:9px 14px;border:1px solid rgba(255,255,255,.08);background:#121a28;border-radius:999px;color:#9baac0;font-size:10px;font-weight:800}
.filter-chip.active,.filter-chip:hover{background:rgba(201,255,77,.11);color:var(--accent);border-color:rgba(201,255,77,.27)}
.result-section{margin-top:25px}.result-section-head{display:flex;align-items:center;justify-content:space-between;margin:23px 0 13px}.result-section-head h2{font-size:17px;font-weight:900}.result-section-head span{font-size:10px;color:#7c8ba1}
.quick-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.quick-card{padding:14px;border:1px solid var(--line);border-radius:15px;background:linear-gradient(145deg,#151e2d,#101623);box-shadow:none}
.quick-card:hover{background:#1a2736;border-color:rgba(201,255,77,.2);transform:translateY(-4px)}
.quick-art{width:48px;height:48px;flex-basis:48px;border-radius:12px;background:linear-gradient(145deg,#c9ff4d,#76bd21);color:#11170b}
.quick-card strong{color:#f2f6ff;font-size:12px;font-weight:850}.quick-card small{color:#8593a9;font-size:10px}
.player-dock{height:92px;grid-template-columns:minmax(190px,1fr) minmax(270px,1.15fr) minmax(140px,.75fr);padding:10px 25px;background:rgba(13,18,29,.94);border-top:1px solid rgba(201,255,77,.16);box-shadow:0 -14px 55px rgba(0,0,0,.34);backdrop-filter:blur(30px)}
.dock-cover{width:58px;height:58px;flex-basis:58px;border-radius:10px;box-shadow:0 8px 25px rgba(0,0,0,.35)}
.dock-copy strong{font-size:12px;font-weight:850;color:#f4f7ff}.dock-copy span{font-size:10px;color:#8593a8}.dock-like{color:var(--accent)}
.control-line{gap:19px}.control-btn{color:#8797af}.control-btn:hover{color:var(--accent)}.control-btn.play{width:38px;height:38px;background:var(--accent);color:#11170b;box-shadow:0 6px 20px rgba(201,255,77,.20)}
.progress-line span{color:#8190a5;font-size:9px}.range{background:#303d52;accent-color:var(--accent)}.range::-webkit-slider-thumb{background:var(--accent);box-shadow:0 0 0 4px rgba(201,255,77,.10)}
.now-playing{background:#080a10}.np-bg{background:radial-gradient(ellipse at 50% 38%,rgba(153,113,255,.25),transparent 43%),radial-gradient(ellipse at 15% 80%,rgba(201,255,77,.08),transparent 35%),#080a10}
.np-top{padding:25px clamp(20px,4vw,60px)}.np-top-label{font-size:9px;color:#a3b0c4;letter-spacing:3px;font-weight:900}
.np-layout{max-width:1240px;gap:clamp(45px,8vw,125px)}.np-art-wrap:before{background:radial-gradient(ellipse,rgba(201,255,77,.22),rgba(167,139,250,.13),transparent 68%);filter:blur(32px)}
.np-art{border-radius:22px;border:1px solid rgba(255,255,255,.14);box-shadow:0 35px 110px rgba(0,0,0,.55)}
.np-kicker{color:var(--accent);letter-spacing:2.5px}.np-title{font-size:clamp(34px,4.5vw,58px);font-weight:950;letter-spacing:-2.5px}
.np-artist{color:#bcc7d8;font-size:14px}.np-album{color:#8190a5}.np-controls{margin-top:34px}
.np-control-row .control-btn.play{width:62px;height:62px;background:var(--accent);color:#10160a}
.np-bottom-tools{border-top:1px solid var(--line);padding-top:17px}.quality-select{background:#151e2c;border:1px solid var(--line);border-radius:9px;color:#aab6c9;padding:8px 10px}
.queue-drawer{background:rgba(13,18,29,.98);border-left:1px solid var(--line);backdrop-filter:blur(28px)}.drawer-head h3{font-size:19px;font-weight:900}
.queue-item{border:1px solid transparent}.queue-item:hover,.queue-item.current{background:#172235;border-color:rgba(201,255,77,.13)}.queue-item strong{color:#eff3ff}
.modal{background:#141d2b;border:1px solid rgba(255,255,255,.12);border-radius:18px}.modal h3{font-size:20px;font-weight:900}.modal p{color:#99a7bc}
.field,.profile-field input,.profile-field textarea{background:#0d1420;border:1px solid rgba(255,255,255,.1);border-radius:11px;color:#f4f7ff}
.plain-btn{background:#263247;color:#d1d9e7;border-radius:10px}.status-toast{background:var(--accent);color:#11170b;box-shadow:0 12px 40px rgba(0,0,0,.36)}
.mobile-nav{background:rgba(9,13,21,.96);border-top:1px solid rgba(201,255,77,.12);backdrop-filter:blur(28px)}.mobile-nav button{color:#7f8da4;font-size:9px;font-weight:750}.mobile-nav button.active{color:var(--accent)}
.profile-page{max-width:1200px}.profile-banner{height:220px;border-radius:22px 22px 0 0;background:radial-gradient(circle at 78% 34%,rgba(201,255,77,.62),transparent 18%),radial-gradient(circle at 87% 90%,rgba(167,139,250,.6),transparent 27%),linear-gradient(110deg,#18273a,#232147 65%,#35204c)}
.profile-banner:before,.profile-banner:after{border-color:rgba(201,255,77,.25);box-shadow:0 0 0 28px rgba(201,255,77,.06),0 0 0 58px rgba(167,139,250,.045)}
.profile-banner-label{font-size:9px;letter-spacing:2.5px;color:#deefc1}.profile-header{background:#111a28;border:1px solid var(--line);border-top:0;border-radius:0 0 19px 19px;padding:0 25px 25px}
.profile-avatar{border-color:#111a28;background:linear-gradient(140deg,#c9ff4d,#8f74f4);color:#11170b;box-shadow:0 12px 28px rgba(0,0,0,.35)}
.profile-identity .eyebrow{color:var(--accent)}.profile-identity h1{font-size:clamp(28px,3.4vw,44px);font-weight:950;letter-spacing:-1.6px}
.profile-handle,.profile-bio{color:#9eacc1}.profile-stats{color:#8998af}.profile-stats strong{color:#f4f7ff}
.profile-edit-panel,.profile-now-card{background:#111a28;border:1px solid var(--line);border-radius:15px}.profile-field label{color:#a2b0c5}
.profile-section h2{font-size:21px;font-weight:900}.profile-section .section-note{color:#8594aa}
.hero-entity{background:#141d2b;border:1px solid var(--line);border-radius:20px;padding:22px;margin-bottom:25px}
.entity-actions{display:flex;flex-wrap:wrap;gap:9px;margin-top:17px}.settings-section{border-top:1px solid var(--line);padding-top:13px;margin-top:13px}
.settings-label{color:#aebbd0;font-size:10px;font-weight:850;letter-spacing:1.2px;text-transform:uppercase;margin-bottom:8px}.settings-options{display:flex;gap:8px;flex-wrap:wrap}
.settings-note{color:#8291a7;font-size:10px;line-height:1.6}
@keyframes sonicEq{from{transform:scaleY(.45);opacity:.68}to{transform:scaleY(1);opacity:1}}
@keyframes sonicRecordFloat{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-9px) rotate(3deg)}}
@media(max-width:1150px){:root{--sidebar:220px}.hero{padding:31px}.hero-art-stack{right:4%;width:34%}.song-row{grid-template-columns:22px 46px minmax(0,1fr) 150px;gap:9px}.song-row .song-album,.song-row .song-duration{display:none}.row-actions{width:150px;min-width:150px;flex-basis:150px}.row-actions .tiny-btn{width:35px;min-width:35px;flex-basis:35px}.quick-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:760px){
 body{overflow:hidden}.app-shell{grid-template-columns:1fr}.sidebar{display:none}
 .topbar{height:64px;flex-basis:64px;padding:0 13px;gap:9px}.crumb{display:none}.search-wrap{margin:0;max-width:none}.searchbox{height:40px;padding:0 11px}.searchbox input{font-size:11px}
 .top-actions{gap:5px}.icon-btn,.profile-trigger{width:34px;height:34px;border-radius:11px}.profile-trigger{border-radius:50%}
 .content{padding:18px 14px calc(176px + env(safe-area-inset-bottom))}
 .welcome-row{align-items:flex-start;margin-bottom:17px}.welcome-badge{display:none}
 .dashboard-title{font-size:36px;letter-spacing:-2px;margin:9px 0 6px}.welcome-subtitle{font-size:10px;max-width:330px}
 .hero{min-height:310px;padding:24px 21px;border-radius:20px;align-items:flex-start}.hero-copy{max-width:100%;position:relative;z-index:3}
 .hero h1{font-size:36px;letter-spacing:-2px;max-width:310px;margin:12px 0 9px}.hero p{font-size:10px;line-height:1.6;max-width:275px}
 .hero-actions{margin-top:15px;gap:8px}.primary-btn,.secondary-btn{padding:10px 12px;font-size:10px}
 .hero-art-stack{width:140px;right:2%;top:auto;bottom:-3px;transform:none;opacity:.8}.hero-record{width:88%;padding:7px}.hero-record img{border-width:4px}
 .hero-caption{font-size:7px;right:0;bottom:0}.hero-eq{left:-3%;bottom:13%}
 .hero:after{width:190px;height:190px;right:-8%;top:auto;bottom:-8%;transform:none}
 .hero-meta{margin-top:15px;gap:9px;font-size:8px;max-width:240px}
 .stat-strip{gap:7px;margin-top:10px}.stat-card{padding:10px 8px;gap:7px;border-radius:12px;min-height:61px}
 .stat-icon{width:28px;height:28px;border-radius:9px}.stat-icon svg{width:14px;height:14px}
 .stat-card strong{font-size:14px}.stat-card span{font-size:7px;letter-spacing:.5px}
 .section{margin-top:25px}.section-head{margin-bottom:12px}.section-head h2{font-size:17px}.section-head p{font-size:9px}
 .mood-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.mood-card{height:92px;padding:12px;font-size:11px;border-radius:13px}
 .song-row{grid-template-columns:40px minmax(0,1fr) 112px;gap:8px;padding:7px 5px;min-height:58px}
 .song-index{display:none}.song-cover{width:40px;height:40px;flex-basis:40px;border-radius:9px}.song-album,.song-duration{display:none}
 .row-actions{width:112px;min-width:112px;flex-basis:112px;gap:0}.row-actions .tiny-btn{width:28px;min-width:28px;flex-basis:28px;height:34px;border-radius:9px}
 .song-meta strong{font-size:10px}.song-meta span{font-size:9px}
 .search-results-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.entity-card{padding:7px;border-radius:12px}.entity-card strong{font-size:10px;margin-top:8px}.entity-card span{font-size:9px}
 .quick-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.quick-card{padding:9px;gap:8px}.quick-art{width:38px;height:38px;flex-basis:38px}
 .quick-card strong{font-size:10px}.quick-card small{font-size:8px}
 .page-title{font-size:29px;letter-spacing:-1px}.page-subtitle{font-size:10px;margin-bottom:19px}
 .filter-row{gap:6px}.filter-chip{padding:8px 11px;font-size:9px}
 .player-dock{left:9px;right:9px;bottom:calc(67px + env(safe-area-inset-bottom));height:67px;grid-template-columns:minmax(0,1fr) auto;gap:8px;padding:6px 9px;border:1px solid rgba(201,255,77,.18);border-radius:16px;background:rgba(17,24,37,.96);box-shadow:0 12px 34px rgba(0,0,0,.48)}
 .dock-cover{width:44px;height:44px;flex-basis:44px;border-radius:8px}.dock-track{gap:8px}.dock-copy strong{font-size:10px}.dock-copy span{font-size:8px}.dock-like{padding:4px}
 .dock-controls{grid-column:2;grid-row:1;gap:0}.control-line{gap:9px}
 .control-line .control-btn[data-action="shuffle"],.control-line .control-btn[data-action="repeat"],.control-line .control-btn[data-action="previous"]{display:none}
 .control-btn.play{width:34px;height:34px;border-radius:11px}.progress-line{width:100%;gap:5px}.progress-line span{font-size:7px}.dock-tools{display:none}
 .mobile-nav{grid-template-columns:repeat(6,minmax(0,1fr));height:calc(64px + env(safe-area-inset-bottom));padding:7px 4px env(safe-area-inset-bottom)}
 .mobile-nav button{font-size:8px;gap:4px}.mobile-nav button svg{width:17px;height:17px}
 .now-playing .np-layout{grid-template-columns:1fr;gap:16px;padding:0 22px;margin:0 auto 40px;max-width:480px}
 .np-art-wrap{max-width:min(67vw,310px)}.np-top{padding:13px 14px}.np-top .brand-mark{width:30px;height:30px}
 .np-top .brand-name{font-size:13px}.np-top-label{font-size:8px;letter-spacing:1.5px}
 .np-title{font-size:28px;letter-spacing:-1px}.np-artist{font-size:11px}.np-controls{margin-top:19px}
 .np-control-row{margin:16px 0}.np-control-row .control-btn.play{width:52px;height:52px}
 .np-bottom-tools{justify-content:center;gap:8px}.np-bottom-tools .tiny-btn{font-size:9px}.quality-select{font-size:9px;max-width:98px}
 .profile-banner{height:135px}.profile-header{padding:0 13px 16px;gap:10px;align-items:flex-start;flex-wrap:wrap}
 .profile-avatar{width:82px;height:82px;flex:0 0 82px;margin-top:-37px;border-width:4px;font-size:32px}
 .profile-identity{padding-top:6px;flex:1 1 calc(100% - 100px)}.profile-identity h1{font-size:24px}
 .profile-handle,.profile-bio{font-size:10px}.profile-stats{gap:10px;font-size:9px}.profile-stats strong{font-size:11px}
 .profile-controls{width:100%;flex-direction:row;justify-content:flex-start;padding:0}.profile-edit-panel{grid-template-columns:1fr;padding:12px}.profile-section h2{font-size:17px}
 .hero-entity{grid-template-columns:90px minmax(0,1fr);gap:14px;padding:13px}
}
@media(max-width:390px){
 .content{padding-left:11px;padding-right:11px}.hero{min-height:300px;padding:21px 16px}
 .hero h1{font-size:32px}.hero-art-stack{width:118px;right:-2%}.stat-card{padding:8px 6px}
 .stat-card span{font-size:6.5px}.row-actions{width:100px;min-width:100px;flex-basis:100px}
 .row-actions .tiny-btn{width:25px;min-width:25px;flex-basis:25px}.song-row{grid-template-columns:36px minmax(0,1fr) 100px;gap:6px}
 .song-cover{width:36px;height:36px;flex-basis:36px}.mobile-nav button{font-size:7px}
}
@media(min-width:761px) and (max-width:1050px){
 .welcome-row{align-items:flex-start}.welcome-badge{font-size:8px}.hero{min-height:300px;padding:29px}
 .hero-art-stack{width:32%;right:3%}.hero-copy{max-width:62%}.dashboard-title{font-size:43px}.mood-card{height:105px}
}
@media(max-height:560px) and (orientation:landscape) and (max-width:900px){
 .content{padding-bottom:calc(155px + env(safe-area-inset-bottom))}.hero{min-height:225px}.hero-art-stack{width:150px}
 .player-dock{bottom:calc(60px + env(safe-area-inset-bottom))}
}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.01ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important;transition-duration:.01ms!important}}
@media(max-width:760px){.hero{min-height:380px;padding-bottom:145px}.hero-art-stack{width:126px;right:5%;bottom:2%;top:auto;transform:none;opacity:1}.hero-copy{max-width:100%}.hero-meta{position:relative;z-index:3;max-width:235px}}
</style>
<style id="sonic-boom-monochrome-glass">
:root{
  color-scheme:light;--bg:#fff;--bg2:#f8f8f8;--panel:#fff;--panel2:#f2f2f2;--surface:#e8e8e8;
  --line:rgba(0,0,0,.09);--text:#090909;--muted:#555;--soft:#858585;--accent:#050505;--accent2:#333;
  --accent-contrast:#fff;--active-bg:#111;--active-text:#fff;--glass-bg:rgba(255,255,255,.82);
  --glass-border:rgba(0,0,0,.09);--glass-highlight:rgba(255,255,255,.96);
  --shadow:0 22px 60px rgba(0,0,0,.08);--sidebar:248px
}
body[data-theme="light"]{
  color-scheme:light;--bg:#fff;--bg2:#f8f8f8;--panel:#fff;--panel2:#f2f2f2;--surface:#e8e8e8;
  --line:rgba(0,0,0,.09);--text:#090909;--muted:#555;--soft:#858585;--accent:#050505;--accent2:#333;
  --accent-contrast:#fff;--active-bg:#111;--active-text:#fff;--glass-bg:rgba(255,255,255,.82);
  --glass-border:rgba(0,0,0,.09);--glass-highlight:rgba(255,255,255,.96);--shadow:0 22px 60px rgba(0,0,0,.08)
}
body[data-theme="dark"]{
  color-scheme:dark;--bg:#000;--bg2:#080808;--panel:#0b0b0b;--panel2:#121212;--surface:#242424;
  --line:rgba(255,255,255,.13);--text:#fff;--muted:#c3c3c3;--soft:#909090;--accent:#fff;--accent2:#ddd;
  --accent-contrast:#000;--active-bg:#fff;--active-text:#000;--glass-bg:rgba(10,10,10,.84);
  --glass-border:rgba(255,255,255,.13);--glass-highlight:rgba(255,255,255,.10);--shadow:0 24px 70px rgba(0,0,0,.48)
}
[hidden]{display:none!important}
html,body{background:var(--bg)!important;color:var(--text)!important;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",Arial,sans-serif!important;letter-spacing:-.012em}
body{background:var(--bg)!important;overflow:hidden}
button,input,select,textarea{font:inherit}
.app-shell{height:100dvh;grid-template-columns:var(--sidebar) minmax(0,1fr);background:var(--bg)!important}
.sidebar{background:var(--glass-bg)!important;border-right:1px solid var(--glass-border)!important;padding:24px 14px 14px;gap:24px;backdrop-filter:blur(28px);-webkit-backdrop-filter:blur(28px)}
.brand{padding:0 10px;gap:10px}.brand-mark{width:36px;height:36px;border-radius:12px;background:var(--accent)!important;color:var(--accent-contrast)!important;box-shadow:none!important;border:1px solid var(--line);transform:none}
.brand-mark svg{width:21px;height:21px}.brand-name{font-size:17px;font-weight:850;letter-spacing:-.4px;color:var(--text)!important}.brand-sub{display:none}
.nav-group{gap:4px}.nav-label{font-size:9px;letter-spacing:1.4px;color:var(--soft)!important;padding:0 12px 7px}
.nav-item{min-height:40px;padding:10px 12px;gap:12px;border-radius:12px;color:var(--muted)!important;font-size:12px;font-weight:600}
.nav-item svg{width:17px;height:17px}.nav-item:hover{background:var(--surface)!important;color:var(--text)!important;transform:none}
.nav-item.active{background:var(--active-bg)!important;color:var(--active-text)!important;box-shadow:0 4px 14px rgba(0,0,0,.08)}
.nav-item.active svg{color:var(--active-text)!important}
.side-playlist{font-size:11px;color:var(--muted)!important;border-radius:9px}.side-playlist:hover{background:var(--surface)!important;color:var(--text)!important}
.sidebar-footer{margin-top:auto;display:grid;gap:5px;padding-top:12px;border-top:1px solid var(--line)}
.sidebar-footer-item{width:100%;min-height:38px;display:flex;align-items:center;gap:11px;padding:8px 11px;border-radius:11px;background:transparent;color:var(--muted);font-size:11px;text-align:left}
.sidebar-footer-item>i{display:grid;place-items:center}.sidebar-footer-item svg{width:17px;height:17px}
.sidebar-footer-item:hover{background:var(--surface);color:var(--text)}
.theme-switch{margin-left:auto;width:34px;height:19px;border-radius:99px;background:var(--surface);border:1px solid var(--line);padding:2px;display:flex;align-items:center;transition:.2s}
.theme-switch i{width:13px;height:13px;border-radius:50%;background:var(--text);display:block;transition:.2s}
body[data-theme="dark"] .theme-switch{background:#fff;justify-content:flex-end}
body[data-theme="dark"] .theme-switch i{background:#000}
.sidebar-user{display:flex;align-items:center;gap:10px;width:100%;padding:12px 3px 2px;margin-top:7px;background:transparent;text-align:left;border-top:1px solid var(--line)}
.sidebar-user-avatar{width:35px;height:35px;flex:0 0 35px;border-radius:50%;overflow:hidden;display:grid;place-items:center;background:var(--surface);color:var(--text);font-size:13px;font-weight:800;border:1px solid var(--line)}
.sidebar-user-avatar img{width:100%;height:100%;object-fit:cover}
.sidebar-user-copy{min-width:0;flex:1}.sidebar-user-copy strong,.sidebar-user-copy small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sidebar-user-copy strong{font-size:10px;color:var(--text)}.sidebar-user-copy small{font-size:9px;margin-top:3px;color:var(--muted)}
.sidebar-user>svg{width:14px;height:14px;color:var(--muted)}
.main-column{min-width:0;background:var(--bg)!important}
.topbar{height:72px;flex:0 0 72px;padding:0 clamp(16px,2.5vw,34px);gap:20px;background:var(--glass-bg)!important;border-bottom:1px solid var(--line)!important;backdrop-filter:blur(28px);-webkit-backdrop-filter:blur(28px)}
.crumb{display:none}.search-wrap{max-width:560px;margin-left:0;margin-right:auto}
.searchbox{height:42px;border:1px solid var(--glass-border)!important;border-radius:99px;background:var(--panel2)!important;color:var(--muted)!important;padding:0 15px;box-shadow:none!important}
.searchbox input{font-size:12px;color:var(--text)!important}.searchbox input::placeholder{color:var(--soft)!important}
.searchbox:focus-within{border-color:var(--text)!important;box-shadow:0 0 0 3px var(--line)!important}
.shortcut{background:transparent;color:var(--soft);border-color:var(--line)}
.top-actions{gap:7px}.icon-btn,.profile-trigger{width:36px;height:36px;border-radius:50%;background:var(--panel2)!important;color:var(--text)!important;border:1px solid var(--line)!important;box-shadow:none!important}
.icon-btn:hover,.profile-trigger:hover{background:var(--surface)!important;transform:none}
.profile-trigger{overflow:hidden}.profile-trigger img{width:100%;height:100%;object-fit:cover}
.content{padding:22px clamp(17px,2.5vw,36px) 130px;scrollbar-color:var(--surface) transparent}
.home-dashboard{max-width:1240px;margin:0 auto}
.hero.hero-home{min-height:258px;padding:34px clamp(24px,3vw,42px);border-radius:22px;overflow:hidden;border:1px solid var(--glass-border)!important;
  background:radial-gradient(ellipse at 76% 40%,rgba(128,128,128,.17),transparent 35%),linear-gradient(115deg,var(--panel),var(--panel2) 65%,var(--surface))!important;
  box-shadow:var(--shadow)!important;color:var(--text)!important;isolation:isolate}
.hero.hero-home:after{content:"";position:absolute;width:310px;height:310px;right:6%;top:50%;transform:translateY(-50%);border-radius:50%;border:1px solid var(--line);box-shadow:0 0 0 28px var(--glass-bg),0 0 0 58px var(--line),inset 0 0 50px var(--glass-highlight);z-index:-1}
.hero-copy{max-width:58%;position:relative;z-index:2}
.hero .eyebrow{font-size:9px;letter-spacing:1.7px;color:var(--muted)!important;font-weight:750}
.hero h1{font-size:clamp(36px,4.6vw,58px);line-height:.98;letter-spacing:-2.6px;font-weight:900;margin:14px 0 12px;color:var(--text)!important}
.hero h1 em{color:var(--text)!important;font-style:normal}
.hero p{font-size:13px;line-height:1.6;color:var(--muted)!important;margin:0}
.hero-actions{display:flex;gap:9px;margin-top:20px}
.primary-btn,.control-btn.play{background:var(--accent)!important;color:var(--accent-contrast)!important;border:1px solid var(--accent)!important;box-shadow:none!important;border-radius:99px}
.primary-btn{padding:11px 18px;font-size:11px;font-weight:800}
.primary-btn:hover,.control-btn.play:hover{background:var(--accent2)!important;color:var(--accent-contrast)!important;transform:translateY(-1px)}
.secondary-btn{padding:10px 15px;border-radius:99px;background:var(--glass-bg)!important;color:var(--text)!important;border:1px solid var(--glass-border)!important;font-size:11px;font-weight:700}
.secondary-btn:hover{background:var(--surface)!important}
.hero-art-stack{position:absolute;width:min(34%,330px);height:230px;right:5%;top:50%;transform:translateY(-50%);display:grid;place-items:center;opacity:1;z-index:1}
.hero-headphones{width:100%;height:100%;overflow:visible;filter:drop-shadow(0 22px 25px rgba(0,0,0,.24))}
.section{margin-top:30px}.section-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}
.section-head h2{font-size:19px;font-weight:850;letter-spacing:-.7px;margin:0;color:var(--text)!important}
.section-head p{font-size:11px;color:var(--muted)!important;margin:5px 0 0}
.text-button{padding:7px 2px;border:0;background:transparent!important;color:var(--text)!important;font-size:10px;font-weight:750}
.text-button:hover{text-decoration:underline}
.made-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15px}
.made-card{position:relative;display:block;min-width:0;aspect-ratio:1.05;border-radius:16px;overflow:hidden;padding:0;text-align:left;background:var(--surface);border:1px solid var(--line);isolation:isolate;box-shadow:var(--shadow)}
.made-card>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:grayscale(1);transition:transform .35s ease}
.made-card:hover>img{transform:scale(1.06)}
.made-card-fallback{position:absolute;inset:0;display:grid;place-items:center;background:linear-gradient(145deg,#111,#777);color:#fff}
.made-card-fallback svg{width:48px;height:48px}
.made-card-shade{position:absolute;inset:0;background:linear-gradient(180deg,transparent 24%,rgba(0,0,0,.12) 44%,rgba(0,0,0,.82) 100%);z-index:1}
.made-play{position:absolute;right:12px;bottom:13px;width:29px;height:29px;border-radius:50%;display:grid;place-items:center;background:#fff;color:#000;z-index:2;box-shadow:0 4px 12px rgba(0,0,0,.22)}
.made-play svg{width:14px;height:14px;fill:currentColor}
.made-copy{position:absolute;left:13px;right:47px;bottom:12px;z-index:2;color:#fff}
.made-copy strong{display:block;font-size:12px;font-weight:850;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.made-copy small{display:block;font-size:9px;color:rgba(255,255,255,.8);margin-top:3px}
.song-list{display:grid;gap:3px}
.song-row{border-radius:12px;padding:8px 9px}
.song-row:hover{background:var(--panel2)!important;transform:translateX(2px)}
.song-meta strong{color:var(--text)!important}.song-meta span,.song-album,.song-duration{color:var(--muted)!important}
.song-cover,.entity-art,.dock-cover{border-radius:9px}
.row-actions .tiny-btn,.dock-like,.control-btn,.tiny-btn{color:var(--muted)}
.row-actions .tiny-btn:hover,.dock-like:hover,.control-btn:hover{background:var(--surface)!important;color:var(--text)!important}
.empty-state,.loading{color:var(--muted);border-color:var(--line)}
.page-title{color:var(--text)!important;font-size:clamp(28px,3.4vw,40px);letter-spacing:-1.5px}
.page-subtitle{color:var(--muted)!important}
.filter-chip{background:var(--panel2)!important;color:var(--muted)!important;border:1px solid var(--line)!important}
.filter-chip.active,.filter-chip:hover{background:var(--active-bg)!important;color:var(--active-text)!important;border-color:var(--active-bg)!important}
.entity-card,.quick-card,.stat-card,.profile-edit-panel,.profile-now-card,.hero-entity,.queue-item{background:var(--glass-bg)!important;border:1px solid var(--glass-border)!important;box-shadow:none}
.entity-card:hover,.quick-card:hover,.queue-item:hover,.queue-item.current{background:var(--panel2)!important;border-color:var(--line)!important}
.entity-card strong,.quick-card strong{color:var(--text)!important}.entity-card span,.quick-card small{color:var(--muted)!important}
.quick-art{background:var(--surface)!important;color:var(--text)!important}
.player-dock{left:12px;right:12px;bottom:12px;height:82px;flex-basis:82px;padding:9px 16px;gap:16px;
  background:var(--glass-bg)!important;border:1px solid var(--glass-border)!important;border-radius:18px!important;
  box-shadow:0 14px 42px rgba(0,0,0,.12)!important;backdrop-filter:blur(28px);-webkit-backdrop-filter:blur(28px)}
.dock-cover{width:52px;height:52px;flex-basis:52px}.dock-copy strong{color:var(--text)!important}.dock-copy span{color:var(--muted)!important}
.control-line{gap:17px}.control-btn{color:var(--text)!important}.control-btn.play{width:38px;height:38px}
.progress-line span,.np-progress span{color:var(--muted)!important}
.range{background:var(--surface)!important;accent-color:var(--accent)}
.range::-webkit-slider-thumb{background:var(--accent)!important;border:2px solid var(--bg)!important;box-shadow:none!important}
.range::-moz-range-thumb{background:var(--accent)!important;border:2px solid var(--bg)!important}
.now-playing{background:var(--bg)!important}
.np-bg{background:radial-gradient(ellipse at 50% 30%,var(--surface),transparent 55%)!important;opacity:.42!important}
.np-top{padding:20px clamp(18px,4vw,48px);border-bottom:1px solid var(--line);background:var(--glass-bg);backdrop-filter:blur(24px)}
.np-top-label{color:var(--muted)!important}
.np-layout{max-width:1040px;margin:7vh auto 50px;padding:26px;grid-template-columns:210px minmax(0,1fr);gap:36px;
  border:1px solid var(--glass-border);border-radius:24px;background:var(--glass-bg);box-shadow:var(--shadow)}
.np-art-wrap{max-width:190px}.np-art{border-radius:17px;border:1px solid var(--glass-border);box-shadow:0 18px 44px rgba(0,0,0,.18)}
.np-art-wrap:before{background:radial-gradient(ellipse,var(--glass-highlight),transparent 70%)!important;filter:blur(30px)}
.np-kicker{color:var(--muted)!important}.np-title{color:var(--text)!important;font-size:clamp(27px,4vw,42px);letter-spacing:-1.4px}
.np-artist,.np-album{color:var(--muted)!important}.np-controls{margin-top:24px}
.np-control-row{margin:18px 0}.np-control-row .control-btn.play{width:54px;height:54px}
.np-bottom-tools{border-top:1px solid var(--line);padding-top:15px}.quality-select{background:var(--panel2)!important;border:1px solid var(--line)!important;color:var(--text)!important;border-radius:10px}
.queue-drawer,.modal{background:var(--glass-bg)!important;border-color:var(--glass-border)!important;backdrop-filter:blur(28px)}
.modal h3{color:var(--text)!important}.modal p,.settings-note{color:var(--muted)!important}
.field,.profile-field input,.profile-field textarea{background:var(--panel2)!important;border:1px solid var(--line)!important;color:var(--text)!important}
.plain-btn{background:var(--surface)!important;color:var(--text)!important;border:1px solid var(--line)}
.status-toast{background:var(--active-bg)!important;color:var(--active-text)!important;border:1px solid var(--line)}
.profile-banner{height:165px;position:relative;overflow:hidden;border-radius:19px 19px 0 0;border:1px solid var(--glass-border)!important;
  background:linear-gradient(120deg,var(--surface),var(--panel2),var(--bg2))!important}
.profile-banner-image{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:grayscale(1);opacity:.62}
.profile-banner-shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.48),rgba(0,0,0,.08) 60%,rgba(0,0,0,.28))}
.profile-banner-label{position:absolute;left:20px;bottom:16px;color:#fff!important;font-size:9px;letter-spacing:2px;font-weight:800}
.profile-header{position:relative;margin-top:-40px;z-index:2}
.profile-avatar{background:var(--surface)!important;border:5px solid var(--bg)!important;color:var(--text)!important;box-shadow:0 8px 25px rgba(0,0,0,.14)}
.profile-identity h1,.profile-stats,.profile-stats strong,.profile-section h2{color:var(--text)!important}
.profile-handle,.profile-bio,.section-note,.profile-footnote{color:var(--muted)!important}
.profile-stats{display:flex;gap:20px;flex-wrap:wrap}
.profile-stats strong{font-size:19px;display:block}
.profile-section{margin-top:27px}
.profile-section h2{font-size:18px;letter-spacing:-.5px}
.library-heading{display:flex;justify-content:space-between;align-items:end;gap:14px}
.library-heading .page-subtitle{margin-bottom:0}
.library-create-button{flex:0 0 auto}
.library-tabs{display:flex;gap:8px;margin:23px 0 18px;overflow:auto;padding-bottom:2px}
.library-tab{padding:9px 17px;border-radius:999px;background:var(--panel2);border:1px solid var(--line);color:var(--muted);font-size:11px;font-weight:750;white-space:nowrap}
.library-tab.active{background:var(--active-bg);color:var(--active-text);border-color:var(--active-bg)}
.library-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:17px}
.library-tile{min-width:0;padding:0;text-align:left;background:transparent;border:0;color:var(--text)}
.library-art{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:15px;background:var(--surface);border:1px solid var(--line);filter:grayscale(1)}
.library-art-fallback{display:grid;place-items:center;color:var(--text);background:linear-gradient(145deg,var(--panel2),var(--surface))}
.library-art-fallback svg{width:35px;height:35px}
.library-tile strong{display:block;margin-top:9px;font-size:12px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.library-tile small{display:block;margin-top:4px;color:var(--muted);font-size:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.library-tile:hover .library-art{transform:translateY(-2px);box-shadow:var(--shadow)}
.library-create-tile{display:flex;flex-direction:column;align-items:start}
.library-create-icon{width:100%;aspect-ratio:1;display:grid;place-items:center;border-radius:15px;background:var(--panel2);border:1px dashed var(--muted);color:var(--text)}
.library-create-icon svg{width:34px;height:34px}
.library-song-list{margin-top:4px}
.mobile-nav{display:none;background:var(--glass-bg)!important;border-top:1px solid var(--line)!important;backdrop-filter:blur(26px);-webkit-backdrop-filter:blur(26px)}
.mobile-nav button{color:var(--muted)!important}.mobile-nav button.active{color:var(--text)!important}
.mobile-nav button.active svg{color:var(--text)!important}
@media(max-width:1100px){
  :root{--sidebar:220px}.hero-art-stack{width:31%;right:3%}.hero-copy{max-width:62%}
  .made-grid,.library-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:11px}
  .song-row{grid-template-columns:22px 46px minmax(0,1fr) 156px;gap:8px}
  .song-cover{width:46px;height:46px;flex-basis:46px}.row-actions{width:156px;min-width:156px;flex-basis:156px;gap:0}
  .row-actions .tiny-btn{width:39px;min-width:39px;flex-basis:39px}
}
@media(max-width:760px){
  .app-shell{grid-template-columns:1fr}.sidebar{display:none}
  .topbar{height:64px;flex-basis:64px;padding:0 12px;gap:8px}
  .search-wrap{max-width:none}.searchbox{height:39px;padding:0 12px}.searchbox input{font-size:11px}
  .top-actions{gap:4px}.icon-btn,.profile-trigger{width:33px;height:33px}
  .content{padding:15px 12px 155px}
  .hero.hero-home{min-height:270px;padding:23px 18px 126px;align-items:flex-start}
  .hero-copy{max-width:100%}.hero .eyebrow{font-size:8px}.hero h1{font-size:36px;letter-spacing:-1.8px;margin:10px 0 8px}
  .hero p{font-size:11px}.hero-actions{margin-top:13px}.primary-btn,.secondary-btn{padding:9px 12px;font-size:10px}
  .hero-art-stack{width:140px;height:120px;right:7%;top:auto;bottom:-4px;transform:none;opacity:.96}
  .hero.hero-home:after{width:180px;height:180px;right:-3%;top:auto;bottom:-12%;transform:none}
  .section{margin-top:23px}.section-head{margin-bottom:11px}.section-head h2{font-size:16px}.section-head p{font-size:9px}
  .made-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
  .made-card{aspect-ratio:1.18;border-radius:13px}.made-copy{left:10px;bottom:9px}.made-copy strong{font-size:10px}.made-copy small{font-size:8px}
  .made-play{right:9px;bottom:9px;width:25px;height:25px}
  .song-row{grid-template-columns:40px minmax(0,1fr) 108px;gap:7px;padding:7px 3px;min-height:56px}
  .song-index{display:none}.song-cover{width:40px;height:40px;flex-basis:40px}
  .row-actions{width:108px;min-width:108px;flex-basis:108px;gap:0}
  .row-actions .tiny-btn{width:27px;min-width:27px;flex-basis:27px;height:36px;padding:0}
  .song-meta strong{font-size:clamp(.72rem,3.2vw,.84rem)}.song-meta span{font-size:clamp(.64rem,2.8vw,.72rem)}
  .player-dock{left:7px;right:7px;bottom:calc(62px + env(safe-area-inset-bottom));height:67px;grid-template-columns:minmax(0,1fr) auto;gap:7px;padding:6px 8px;border-radius:15px!important}
  .dock-cover{width:43px;height:43px;flex-basis:43px}.dock-track{gap:8px}.dock-copy strong{font-size:10px}.dock-copy span{font-size:8px}
  .dock-like,.dock-tools,.dock-controls .progress-line,.dock-controls .control-line .secondary-mini{display:none}
  .dock-controls{display:flex;justify-content:end}.control-line{gap:12px}.control-line .control-btn[data-action="shuffle"],.control-line .control-btn[data-action="repeat"],.control-line .control-btn[data-action="previous"]{display:none}
  .control-btn.play{width:35px;height:35px}
  .mobile-nav{position:absolute;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));height:62px;left:0;right:0;bottom:0;z-index:9;padding:6px 8px env(safe-area-inset-bottom)}
  .mobile-nav button{display:grid;justify-items:center;align-content:center;gap:3px;font-size:9px}
  .mobile-nav button svg{width:18px;height:18px}
  .np-layout{grid-template-columns:1fr;gap:17px;margin:18px auto 35px;padding:17px;border-radius:19px;width:calc(100% - 26px)}
  .np-art-wrap{max-width:min(58vw,225px)}.np-top{padding:12px 14px}.np-top .brand-mark{width:30px;height:30px}
  .np-top .brand-name{font-size:13px}.np-top-label{font-size:8px}.np-title{font-size:27px}
  .np-controls{margin-top:18px}.np-control-row{margin:14px 0}.np-control-row .control-btn.play{width:49px;height:49px}
  .np-bottom-tools{justify-content:center;gap:7px;flex-wrap:wrap}.np-bottom-tools .tiny-btn{font-size:9px}
  .quality-select{font-size:9px;max-width:96px}
  .profile-banner{height:125px}.profile-header{padding:0 11px 14px;gap:9px;align-items:flex-start;flex-wrap:wrap}
  .profile-avatar{width:76px;height:76px;flex:0 0 76px;margin-top:-33px}
  .profile-identity{padding-top:4px;flex:1 1 calc(100% - 95px)}.profile-identity h1{font-size:22px}
  .profile-handle,.profile-bio{font-size:9px}.profile-stats{gap:11px;font-size:9px}.profile-stats strong{font-size:14px}
  .profile-controls{width:100%;flex-direction:row;justify-content:flex-start;padding:0}
  .profile-edit-panel{grid-template-columns:1fr;padding:11px}.profile-field.full,.profile-edit-actions{grid-column:auto}
  .library-heading{align-items:start}.library-heading .page-title{font-size:28px}.library-create-button{padding:9px 11px;font-size:9px}
  .library-tabs{gap:6px;margin:16px 0 13px}.library-tab{padding:8px 12px;font-size:10px}
  .library-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}
  .library-tile strong{font-size:11px}.library-tile small{font-size:9px}
}
@media(max-width:390px){
  .content{padding-left:10px;padding-right:10px}
  .hero.hero-home{min-height:260px;padding-left:15px}.hero h1{font-size:32px}
  .hero-art-stack{width:122px;height:110px;right:4%}
  .made-grid{gap:8px}.made-copy strong{font-size:9px}
  .song-row{grid-template-columns:36px minmax(0,1fr) 100px;gap:5px}
  .song-cover{width:36px;height:36px;flex-basis:36px}
  .row-actions{width:100px;min-width:100px;flex-basis:100px}
  .row-actions .tiny-btn{width:25px;min-width:25px;flex-basis:25px}
}
@media(min-width:761px) and (max-width:1050px){
  .hero.hero-home{min-height:235px;padding:28px}.hero-art-stack{width:28%;right:3%}.hero-copy{max-width:65%}
}
@media(max-height:560px) and (orientation:landscape) and (max-width:900px){
  .content{padding-bottom:calc(145px + env(safe-area-inset-bottom))}
  .hero.hero-home{min-height:210px;padding-bottom:20px}.hero-art-stack{width:145px;height:130px;right:4%}
  .player-dock{bottom:calc(56px + env(safe-area-inset-bottom))}
}
@media(prefers-reduced-motion:reduce){
  *,*:before,*:after{animation-duration:.01ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important;transition-duration:.01ms!important}
}

.search-loading{display:flex;align-items:center;gap:8px;min-height:78px;padding:20px;color:var(--muted);font-size:11px}
.search-loading span{width:7px;height:7px;border-radius:50%;background:var(--text);opacity:.28;animation:sonicSearchPulse .8s ease-in-out infinite alternate}
.search-loading span:nth-child(2){animation-delay:.15s}.search-loading span:nth-child(3){animation-delay:.3s}
.search-loading small{margin-left:5px;color:var(--muted);font-size:11px}
@keyframes sonicSearchPulse{to{opacity:.95;transform:translateY(-3px)}}
.search-more-wrap{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:18px 8px 8px}
.search-more-wrap small{color:var(--muted);font-size:10px}
.search-more-wrap button{min-width:142px;justify-content:center}
.search-more-wrap button:disabled{opacity:.55;cursor:wait}
.song-row,.entity-card,.library-tile,.made-card,.nav-item,.icon-btn,.filter-chip{transition:background .16s ease,border-color .16s ease,transform .16s ease,opacity .16s ease}

.quick-pick-note{padding:0 8px 10px;color:var(--muted);font-size:11px;line-height:1.5}

/* Theme-aware playback and row controls */
.row-actions .tiny-btn{
  background:var(--panel2)!important;
  border:1px solid var(--line)!important;
  color:var(--muted)!important;
}
.row-actions .tiny-btn:hover{
  background:var(--surface)!important;
  border-color:var(--line)!important;
  color:var(--text)!important;
}
.row-actions .tiny-btn[data-action="play-track"]{
  background:var(--accent)!important;
  color:var(--accent-contrast)!important;
  border-color:var(--accent)!important;
}
.row-actions .tiny-btn[data-action="play-track"] svg,
.control-btn.play svg,
.primary-btn svg{
  color:inherit!important;
  stroke:currentColor!important;
}
.row-actions .tiny-btn[data-action="play-track"]:hover,
.control-btn.play:hover,
.primary-btn:hover{
  background:var(--accent2)!important;
  color:var(--accent-contrast)!important;
  border-color:var(--accent2)!important;
}
button:focus-visible{
  outline:2px solid var(--text)!important;
  outline-offset:3px;
}

/* Sonic Boom audio lab */
.audio-modal{width:min(720px,calc(100vw - 28px));max-height:min(88dvh,780px);overflow:auto;padding:clamp(18px,3vw,26px)}
.audio-modal-head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
.audio-modal-head h3{margin-bottom:5px}.audio-modal-head p{margin:0 0 18px}.audio-modal-head .icon-btn{flex:0 0 38px}
.audio-section-row{display:flex;align-items:center;justify-content:space-between;gap:12px}.audio-section-row .settings-label{margin:0}
.eq-current{font-size:10px;color:var(--accent);font-weight:800}
.eq-presets{display:flex;gap:7px;flex-wrap:wrap;margin:13px 0 15px}
.eq-preset{border:1px solid var(--line);background:var(--bg2);color:var(--muted);padding:8px 11px;border-radius:10px;font-size:10px;font-weight:700}
.eq-preset.active,.eq-preset:hover{border-color:var(--accent);background:rgba(177,149,255,.14);color:var(--accent)}
.eq-bands{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:7px;padding:15px 10px 12px;border:1px solid var(--line);background:var(--bg2);border-radius:15px}
.eq-band{display:flex;min-width:0;flex-direction:column;align-items:center;gap:7px}.eq-band strong{font-size:9px;color:var(--muted);font-weight:800}
.eq-range{width:25px;height:112px;margin:0;accent-color:var(--accent);cursor:pointer;writing-mode:vertical-lr;direction:rtl;touch-action:pan-x}
.eq-band-value{min-height:12px;font-size:8px;color:var(--soft);font-variant-numeric:tabular-nums;white-space:nowrap}
.audio-effects-title{font-size:10px;letter-spacing:1.4px;text-transform:uppercase;color:var(--soft);font-weight:800;margin:20px 0 10px}
.audio-effects-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.audio-effect-card{min-width:0;display:flex;flex-direction:column;align-items:stretch;gap:9px;padding:14px;border:1px solid var(--line);background:var(--bg2);border-radius:15px;text-align:left;transition:.18s}
.audio-effect-card:hover{border-color:rgba(177,149,255,.35);transform:translateY(-1px)}
.audio-effect-card.active{border-color:var(--accent);background:linear-gradient(145deg,rgba(177,149,255,.16),var(--bg2) 78%);box-shadow:inset 0 0 0 1px rgba(177,149,255,.08)}
.audio-effect-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
.audio-effect-icon{width:34px;height:34px;border-radius:11px;display:grid;place-items:center;background:var(--panel2);color:var(--accent);font-size:16px}
.audio-effect-icon svg{width:18px;height:18px}.audio-effect-state{font-size:9px;letter-spacing:1px;font-weight:900;color:var(--soft)}
.audio-effect-card.active .audio-effect-state{color:var(--accent)}
.audio-effect-card strong{font:800 13px 'Manrope',sans-serif;color:var(--text)}
.audio-effect-card small{font-size:10px;line-height:1.45;color:var(--muted)}
.audio-modal-note{margin:14px 0 0!important;padding:11px 12px;border:1px solid var(--line);border-radius:12px;background:var(--panel2);font-size:10px!important;line-height:1.55!important;color:var(--muted)!important}
.np-bottom-tools{flex-wrap:wrap;gap:10px}
@media(max-width:560px){.audio-modal{padding:17px}.eq-bands{grid-template-columns:repeat(5,minmax(0,1fr));row-gap:14px;padding:14px 8px}.eq-range{height:94px}.audio-effects-grid{gap:8px}.audio-effect-card{padding:11px}.audio-effect-card strong{font-size:12px}.audio-effect-card small{font-size:9px}}


.control-btn{position:relative;transition:color .18s,background .18s,transform .18s,box-shadow .18s}
.control-btn.active{color:var(--accent-text);background:var(--fill-2);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--accent-text) 22%,transparent)}
.control-btn.active svg{filter:drop-shadow(0 0 6px color-mix(in srgb,var(--accent-text) 42%,transparent))}
.control-btn.mode-active{animation:modeActivate .22s ease-out}
.repeat-one-indicator{position:absolute;right:4px;top:3px;min-width:12px;height:12px;border-radius:50%;display:grid;place-items:center;background:var(--accent-fill);color:#fff;font-size:8px;font-weight:850;line-height:1;box-shadow:0 2px 8px rgba(0,0,0,.22)}
@keyframes modeActivate{0%{transform:scale(.88)}65%{transform:scale(1.12)}100%{transform:scale(1)}}
.timeline-control{position:relative;display:flex;align-items:center;flex:1;min-width:0}
.range.wave-seek{height:5px;background:linear-gradient(90deg,var(--accent) 0%,var(--accent2) var(--seek-progress,0%),var(--surface) var(--seek-progress,0%),var(--surface) 100%);transition:background .12s linear;box-shadow:0 0 0 1px color-mix(in srgb,var(--accent-text) 8%,transparent)}
.range.wave-seek::-webkit-slider-thumb{width:11px;height:11px;border:2px solid var(--bg2);box-shadow:0 0 0 2px var(--accent2);transition:box-shadow .18s,transform .18s}
.range.wave-seek::-moz-range-thumb{width:11px;height:11px;border:2px solid var(--bg2);box-shadow:0 0 0 2px var(--accent2);transition:box-shadow .18s,transform .18s}
.is-playing .range.wave-seek::-webkit-slider-thumb{animation:seekPulse 1.5s ease-in-out infinite}
.is-playing .range.wave-seek::-moz-range-thumb{animation:seekPulse 1.5s ease-in-out infinite}
@keyframes seekPulse{0%,100%{box-shadow:0 0 0 2px var(--accent2),0 0 0 4px color-mix(in srgb,var(--accent2) 10%,transparent)}50%{box-shadow:0 0 0 3px var(--accent2),0 0 0 8px color-mix(in srgb,var(--accent2) 22%,transparent)}}
.discover-playlist-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px}
.discover-playlist-card{position:relative;display:grid;grid-template-columns:94px minmax(0,1fr);gap:13px;align-items:center;text-align:left;padding:11px 42px 11px 11px;min-height:116px;background:var(--panel);border:1px solid var(--line);border-radius:17px;color:var(--text);transition:transform .18s,border-color .18s,background .18s;overflow:hidden}
.discover-playlist-card:hover{transform:translateY(-3px);background:var(--panel2);border-color:var(--accent-text)}
.discover-cover-grid{width:94px;height:94px;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;overflow:hidden;border-radius:12px;background:linear-gradient(135deg,var(--accent-fill),var(--accent2))}
.discover-cover-grid img{width:100%;height:100%;object-fit:cover;min-width:0;min-height:0}
.discover-cover-empty{grid-column:1/-1;grid-row:1/-1;display:grid;place-items:center;font-size:34px;color:#fff}
.discover-playlist-copy{min-width:0;display:grid;gap:6px}
.discover-playlist-copy strong{font-size:.92rem;font-weight:760}
.discover-playlist-copy small{font-size:.74rem;color:var(--muted);line-height:1.4}
.discover-play-icon{position:absolute;right:12px;bottom:12px;width:29px;height:29px;border-radius:50%;display:grid;place-items:center;background:var(--accent-fill);color:#fff;box-shadow:0 5px 14px rgba(0,0,0,.16)}
.discover-play-icon svg{width:13px;height:13px;fill:currentColor}
.discover-playlist-hero{display:grid;grid-template-columns:160px minmax(0,1fr);gap:24px;align-items:center;padding:23px;margin:15px 0 27px;border-radius:22px;background:var(--panel);border:1px solid var(--line)}
.discover-cover-large{width:160px;height:160px;border-radius:16px}
.discover-back{margin:0 0 10px}
@media(max-width:760px){.discover-playlist-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.discover-playlist-card{grid-template-columns:1fr;gap:9px;padding:9px;min-height:0}.discover-playlist-card .discover-cover-grid{width:100%;height:auto;aspect-ratio:1}.discover-playlist-copy{padding:0 3px 25px}.discover-playlist-copy strong{font-size:.82rem}.discover-playlist-copy small{font-size:.68rem}.discover-play-icon{right:9px;bottom:9px;width:25px;height:25px}.discover-playlist-hero{grid-template-columns:100px minmax(0,1fr);gap:13px;padding:13px}.discover-cover-large{width:100px;height:100px}}
@media(prefers-reduced-motion:reduce){.control-btn,.range.wave-seek,.discover-playlist-card{transition:none!important}.control-btn.mode-active,.is-playing .range.wave-seek::-webkit-slider-thumb,.is-playing .range.wave-seek::-moz-range-thumb{animation:none!important}}

</style>
<style id="sonic-boom-premium-timeline">
/* Premium animated seek timeline */
#nowPlaying .np-timeline-card{
  margin-top:30px;padding:15px 17px 13px;border:1px solid var(--line);border-radius:17px;
  background:linear-gradient(145deg,color-mix(in srgb,var(--panel) 91%,var(--accent) 9%),color-mix(in srgb,var(--panel2) 94%,transparent));
  box-shadow:0 14px 34px rgba(0,0,0,.10),inset 0 1px 0 rgba(255,255,255,.08);
  position:relative;overflow:visible
}
#nowPlaying .np-timeline-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 1px 5px}
#nowPlaying .np-timeline-head>span:first-child{font-size:9px;font-weight:800;letter-spacing:1.65px;color:var(--muted)}
#nowPlaying .np-timeline-hint{font-size:8px;font-weight:700;letter-spacing:1.05px;color:var(--soft);white-space:nowrap}
#nowPlaying .np-progress{display:flex;align-items:center;gap:12px;width:100%;margin:0}
#nowPlaying .np-progress>span{min-width:31px;text-align:center;font-size:10px;font-weight:700;color:var(--muted);font-variant-numeric:tabular-nums}
.timeline-control{position:relative!important;display:flex!important;align-items:center;flex:1 1 auto!important;min-width:0!important;height:45px!important;isolation:isolate;overflow:visible}
.timeline-wave{position:absolute!important;inset:0!important;z-index:0;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:2px!important;padding:0 2px!important;overflow:hidden;pointer-events:none}
.timeline-wave i{display:block;flex:1 1 0;min-width:1px;max-width:4px;height:var(--bar-height);border-radius:999px;background:color-mix(in srgb,var(--muted) 42%,transparent);opacity:.55;transform:scaleY(.58);transform-origin:center;transition:background .24s,opacity .24s,filter .24s}
.timeline-wave i.is-played{background:linear-gradient(180deg,#ffc978 0%,#ff9dba 32%,#ad8bff 69%,#69dfff 100%);opacity:.98;filter:drop-shadow(0 0 2px rgba(173,139,255,.22))}
.timeline-wave i.is-head{filter:drop-shadow(0 0 7px rgba(173,139,255,.72));transform:scaleY(1.08)}
.timeline-wave.playing i{animation:sonic-timeline-breathe var(--bar-speed,.8s) ease-in-out infinite alternate;animation-delay:calc(var(--bar-index)*-29ms)}
.timeline-wave.playing i.is-played{filter:drop-shadow(0 0 4px rgba(173,139,255,.34))}
.timeline-control:after{content:"";position:absolute;z-index:2;top:5px;bottom:5px;left:var(--hover-x,0%);width:1px;background:rgba(255,255,255,.62);box-shadow:0 0 8px rgba(177,138,255,.55);opacity:0;pointer-events:none}
.timeline-control.is-hovering:after{opacity:.9}
.wave-seek{position:absolute!important;inset:0!important;z-index:3;width:100%!important;height:100%!important;margin:0!important;padding:0!important;appearance:none!important;-webkit-appearance:none!important;background:transparent!important;border:0!important;border-radius:0!important;cursor:pointer;opacity:1!important;touch-action:pan-y}
.wave-seek::-webkit-slider-runnable-track{height:45px;background:transparent}
.wave-seek::-moz-range-track{height:45px;background:transparent}
.wave-seek::-webkit-slider-thumb{-webkit-appearance:none;width:9px;height:23px;margin-top:11px;border:2px solid var(--bg);border-radius:999px;background:var(--text);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 25%,transparent),0 0 15px color-mix(in srgb,var(--accent) 70%,transparent);transition:transform .16s,box-shadow .16s}
.wave-seek::-moz-range-thumb{width:9px;height:23px;border:2px solid var(--bg);border-radius:999px;background:var(--text);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 25%,transparent),0 0 15px color-mix(in srgb,var(--accent) 70%,transparent)}
.timeline-control.is-hovering .wave-seek::-webkit-slider-thumb{transform:scale(1.13)}
.timeline-tooltip{position:absolute;z-index:5;left:var(--hover-x,0%);top:-2px;transform:translate(-50%,-100%);padding:5px 8px;border:1px solid var(--line);border-radius:7px;background:var(--text);color:var(--bg);font-size:9px;font-weight:800;font-variant-numeric:tabular-nums;box-shadow:0 5px 18px rgba(0,0,0,.2);opacity:0;visibility:hidden;pointer-events:none;white-space:nowrap;transition:opacity .12s}
.timeline-control.is-hovering .timeline-tooltip{opacity:1;visibility:visible}
#playerDock .timeline-control{height:28px!important}
#playerDock .timeline-wave{gap:1px!important}
#playerDock .timeline-wave i{max-width:3px}
#playerDock .wave-seek::-webkit-slider-runnable-track{height:28px}
#playerDock .wave-seek::-moz-range-track{height:28px}
#playerDock .wave-seek::-webkit-slider-thumb{width:7px;height:17px;margin-top:5.5px}
#playerDock .wave-seek::-moz-range-thumb{width:7px;height:17px}
#playerDock .timeline-tooltip{top:-1px}
@keyframes sonic-timeline-breathe{0%{transform:scaleY(.45);opacity:.62}100%{transform:scaleY(1.04);opacity:1}}
@media(max-width:900px){
  #nowPlaying .np-timeline-card{margin-top:25px;padding:13px 13px 11px}
  #nowPlaying .np-progress{gap:8px}
  #nowPlaying .np-timeline-hint{font-size:7px;letter-spacing:.7px}
  .timeline-control{height:40px!important}
  .wave-seek::-webkit-slider-runnable-track,.wave-seek::-moz-range-track{height:40px}
}
@media(max-width:600px){
  #nowPlaying .np-timeline-card{margin-top:22px;padding:12px 10px 10px;border-radius:14px}
  #nowPlaying .np-timeline-head>span:first-child{font-size:8px}
  #nowPlaying .np-timeline-hint{font-size:7px}
  #nowPlaying .np-progress>span{min-width:28px;font-size:9px}
  .timeline-wave{gap:1px!important}
  .timeline-tooltip{display:none}
}
@media(hover:none){.timeline-tooltip{display:none!important}.timeline-control:after{display:none}}
@media(prefers-reduced-motion:reduce){
  .timeline-wave.playing i{animation:none!important;transform:none!important}
  .timeline-wave i,.wave-seek::-webkit-slider-thumb{transition:none!important}
}
[data-theme="light"] .timeline-wave i{background:rgba(30,25,42,.20)}
[data-theme="light"] .timeline-wave i.is-played{filter:drop-shadow(0 0 2px rgba(118,88,213,.18))}
</style>
<style id="sonic-boom-equalizer-presets">
#equalizerModal .audio-modal{width:min(820px,calc(100vw - 24px));max-height:min(90dvh,900px);overflow-y:auto;padding:clamp(16px,3vw,26px)}
#equalizerModal .eq-overview{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:15px 16px;margin:20px 0 18px;border:1px solid var(--line);border-radius:17px;background:linear-gradient(135deg,var(--glass-bg),var(--fill-2))}
#equalizerModal .eq-overline{font-size:.63rem;font-weight:850;letter-spacing:.14em;color:var(--soft);text-transform:uppercase}
#equalizerModal .eq-profile-line{display:flex;align-items:center;flex-wrap:wrap;gap:10px;margin-top:6px}
#equalizerModal .eq-profile-line strong{font-size:1.1rem;font-weight:800;letter-spacing:-.03em}
#equalizerModal .eq-headroom{font-size:.7rem;color:var(--muted);font-variant-numeric:tabular-nums}
#equalizerModal .eq-power-button{display:flex;align-items:center;gap:8px;min-height:39px;padding:0 12px;border:1px solid var(--line);border-radius:999px;background:var(--fill-2);color:var(--muted);font-size:.75rem;font-weight:750;white-space:nowrap}
#equalizerModal .eq-power-button[aria-pressed="true"]{border-color:rgba(117,171,144,.4);background:rgba(80,160,120,.12);color:var(--text)}
#equalizerModal .eq-power-dot{width:8px;height:8px;border-radius:50%;background:var(--soft)}
#equalizerModal .eq-power-button[aria-pressed="true"] .eq-power-dot{background:#48b47c;box-shadow:0 0 0 4px rgba(72,180,124,.12)}
#equalizerModal .eq-section-heading{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 1px 10px}
#equalizerModal .eq-section-heading strong{font-size:.8rem;font-weight:800}
#equalizerModal .eq-section-heading span{font-size:.68rem;color:var(--soft)}
#equalizerModal .eq-presets{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin:0 0 20px}
#equalizerModal .eq-preset{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:4px;min-width:0;min-height:66px;padding:10px 12px;border:1px solid var(--line);border-radius:14px;background:var(--fill-2);color:var(--text);text-align:left;white-space:normal}
#equalizerModal .eq-preset:hover:not(:disabled){border-color:color-mix(in srgb,var(--accent) 38%,var(--line));background:var(--fill-2)}
#equalizerModal .eq-preset[aria-pressed="true"]{border-color:color-mix(in srgb,var(--accent) 58%,var(--line));background:color-mix(in srgb,var(--accent) 12%,var(--fill-2));color:var(--text);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--accent) 12%,transparent)}
#equalizerModal .eq-preset:disabled{opacity:.45;cursor:not-allowed}
#equalizerModal .eq-preset-name{font-size:.78rem;font-weight:800;color:var(--text)}
#equalizerModal .eq-preset small{font-size:.66rem;color:var(--muted);line-height:1.35;font-weight:500}
#equalizerModal .eq-bands{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:7px;padding:12px 10px;margin:0;border:1px solid var(--line);border-radius:17px;background:var(--glass-bg)}
#equalizerModal .eq-band{display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:7px;min-width:0;min-height:154px;padding:10px 3px;border:1px solid transparent;border-radius:12px;background:var(--fill-2)}
#equalizerModal .eq-band strong{font-size:.65rem;color:var(--muted);font-weight:750;white-space:nowrap}
#equalizerModal .eq-range{width:25px;height:88px;margin:0;accent-color:var(--accent);writing-mode:vertical-rl;direction:rtl;touch-action:pan-y;cursor:pointer}
#equalizerModal .eq-range:disabled{opacity:.35;cursor:not-allowed}
#equalizerModal .eq-band-value{display:block;min-width:38px;min-height:12px;text-align:center;font-size:.68rem;color:var(--accent-text);font-variant-numeric:tabular-nums;white-space:nowrap}
#equalizerModal .eq-bottom-row{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:13px 1px 0}
#equalizerModal .eq-safety-note{max-width:470px;margin:0;color:var(--soft);font-size:.69rem;line-height:1.5}
#equalizerModal .eq-reset-button{flex:0 0 auto;min-height:36px;padding:0 12px;border:1px solid var(--line);border-radius:10px;background:var(--fill-2);color:var(--text);font-size:.7rem;font-weight:750}
#equalizerModal .audio-effects-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:9px}
@media(max-width:760px){
  #equalizerModal .audio-modal{width:calc(100vw - 20px);max-height:90dvh;padding:17px}
  #equalizerModal .eq-overview{padding:13px;margin:15px 0}
  #equalizerModal .eq-presets{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin-bottom:15px}
  #equalizerModal .eq-preset{min-height:60px;padding:9px 10px}
  #equalizerModal .eq-bands{grid-template-columns:repeat(5,minmax(0,1fr));gap:7px;padding:9px}
  #equalizerModal .eq-band{min-height:140px;padding:9px 3px}
  #equalizerModal .eq-range{height:78px}
  #equalizerModal .eq-bottom-row{align-items:flex-start;flex-direction:column}
  #equalizerModal .eq-reset-button{align-self:flex-end}
}
</style>
  <style id="sonic-boom-queue-stability">
    .queue-list{flex:1;min-height:0;align-content:start;padding:2px 2px 14px}
    .queue-item{display:grid!important;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px;padding:8px 7px!important;border-radius:14px!important}
    .queue-item.current{border-color:rgba(182,154,255,.34)!important;background:rgba(182,154,255,.09)!important}
    .queue-track{display:flex;align-items:center;gap:11px;min-width:0;width:100%;padding:0;background:transparent;text-align:left}
    .queue-track img{width:46px;height:46px;flex:0 0 46px;border-radius:10px;object-fit:cover;background:var(--surface)}
    .queue-copy{display:block;min-width:0;flex:1}
    .queue-copy strong{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;color:var(--text)}
    .queue-copy small{display:block;margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10px;color:var(--muted)}
    .queue-now-pill{display:flex;align-items:center;gap:5px;padding:6px 8px;border-radius:999px;background:rgba(182,154,255,.14);color:var(--accent);font-size:8px;font-weight:800;letter-spacing:.8px;white-space:nowrap}
    .queue-now-pill svg{width:12px;height:12px}
    .queue-actions{display:flex;align-items:center;gap:2px}
    .queue-action{width:28px;height:30px;display:grid;place-items:center;border-radius:8px;background:transparent;color:var(--muted)}
    .queue-action:hover:not(:disabled){background:var(--surface);color:var(--text)}
    .queue-action:disabled{opacity:.2;cursor:not-allowed}
    .queue-action.remove:hover:not(:disabled){color:#ff8c9b}
    .queue-action svg{width:15px;height:15px}
    .song-row .row-actions{gap:2px}
    .song-row .row-actions .tiny-btn{width:26px;flex:0 0 26px}
    .song-row{grid-template-columns:34px 44px minmax(0,1fr) minmax(70px,130px) 52px 138px}
    @media(max-width:1050px){
      .song-row{grid-template-columns:25px 42px minmax(0,1fr) 45px 138px}
    }
    @media(max-width:760px){
      .song-row{grid-template-columns:18px 40px minmax(0,1fr) 130px;gap:7px}
      .song-row .row-actions{gap:0}
      .song-row .row-actions .tiny-btn{width:26px;flex-basis:26px}
    }
    @media(max-width:420px){
      .queue-drawer{padding:20px 14px calc(18px + env(safe-area-inset-bottom))}
      .queue-actions{gap:0}
      .queue-action{width:26px}
      .queue-now-pill{font-size:7px;padding:5px 6px}
    }
  </style>
  <style id="sonic-boom-artist-artwork">
    .artist-profile-art{position:relative;overflow:hidden}
    .artist-profile-initial{position:relative;z-index:0;display:grid;place-items:center;width:100%;height:100%;font:800 clamp(25px,4vw,38px)/1 'Manrope',sans-serif;letter-spacing:-1px;color:rgba(255,255,255,.94);text-shadow:0 4px 18px rgba(0,0,0,.2);background:radial-gradient(circle at 28% 22%,rgba(255,255,255,.22),transparent 38%),linear-gradient(145deg,#50436f,#9279c7 58%,#c184ae)}
    .artist-profile-image{position:absolute;inset:0;z-index:1;width:100%;height:100%;object-fit:cover;border-radius:inherit;background:var(--surface);transition:opacity .2s}
    .artist-profile-image.is-broken{display:none}
    .artist-profile-image:not([src]){display:none}
  </style>

  <style id="sonic-boom-minimal-profile">
    /* Quiet, compact profile layout inspired by Navidrome's section-first music UI. */
    .profile-banner{display:none!important}
    .profile-page{
      display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);
      column-gap:30px;row-gap:0;max-width:1240px;margin:0 auto;padding:30px 0 42px;
    }
    .profile-header{
      grid-column:1/-1;display:grid;grid-template-columns:72px minmax(0,1fr) auto;
      align-items:center;gap:18px;padding:8px 0 22px;margin:0 0 4px!important;
      border:0;border-bottom:1px solid var(--line);border-radius:0;background:transparent;
    }
    .profile-avatar{
      width:72px;height:72px;flex:0 0 72px;margin:0;border:1px solid var(--line);
      border-radius:50%;background:var(--panel2);color:var(--text);font-size:27px;
      font-weight:750;box-shadow:none;
    }
    .profile-avatar:hover{border-color:var(--muted);box-shadow:none;transform:none}
    .profile-avatar img{width:100%;height:100%;object-fit:cover;border-radius:inherit}
    .profile-identity{min-width:0}
    .profile-identity .eyebrow{font-size:9px;line-height:1.2;letter-spacing:1.7px;color:var(--muted);font-weight:750}
    .profile-identity h1{font-size:clamp(24px,2.5vw,31px);line-height:1.12;margin:5px 0 3px;letter-spacing:-1.05px;font-weight:760}
    .profile-handle{font-size:11px;margin:0 0 5px;color:var(--muted)}
    .profile-bio{font-size:12px;line-height:1.45;margin:0;color:var(--soft);max-width:540px}
    .profile-stats{display:flex;align-items:center;gap:0;margin-top:13px;font-size:10px;color:var(--muted)}
    .profile-stats span{display:flex;align-items:baseline;gap:5px;padding:0 13px;border-right:1px solid var(--line);white-space:nowrap}
    .profile-stats span:first-child{padding-left:0}
    .profile-stats span:last-child{border-right:0}
    .profile-stats strong{font-size:14px;font-weight:750;color:var(--text);font-variant-numeric:tabular-nums}
    .profile-controls{display:flex;align-items:center;justify-content:flex-end;gap:7px}
    .profile-controls .filter-chip{
      min-height:34px;padding:0 12px;border-radius:9px;background:transparent;
      border:1px solid var(--line);color:var(--muted);font-size:10px;font-weight:700;
    }
    .profile-controls .filter-chip:hover{background:var(--fill-2);border-color:var(--muted);color:var(--text)}
    .profile-controls .filter-chip svg{width:13px;height:13px;margin-right:4px}
    .profile-edit-panel{
      grid-column:1/-1;margin:2px 0 12px;padding:15px;border-radius:12px;
      background:var(--panel2);border:1px solid var(--line);box-shadow:none;
    }
    .profile-section{min-width:0;margin:21px 0 0}
    .profile-section:nth-of-type(1){grid-column:1/-1;margin-top:17px}
    .profile-section:nth-of-type(2){grid-column:1}
    .profile-section:nth-of-type(3){grid-column:2}
    .profile-section:nth-of-type(4){grid-column:1}
    .profile-section:nth-of-type(5){grid-column:2}
    .profile-section>h2,.profile-section .section-head h2{
      margin:0;font-size:15px;line-height:1.3;font-weight:750;letter-spacing:-.25px;color:var(--text)
    }
    .profile-section .section-head{align-items:center;margin-bottom:5px}
    .profile-section .section-note,.profile-section .section-head p{
      margin:4px 0 10px;font-size:10px;line-height:1.45;color:var(--muted)
    }
    .profile-now-card{
      display:flex;align-items:center;gap:11px;max-width:none;min-height:64px;padding:8px 0;
      border:0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);
      border-radius:0;background:transparent;
    }
    .profile-now-card img{width:46px;height:46px;flex:0 0 46px;border-radius:7px;object-fit:cover}
    .profile-now-card strong{font-size:11px;font-weight:700}
    .profile-now-card span{font-size:10px;color:var(--muted);margin-top:3px}
    .profile-section>.empty-state{
      padding:16px 8px;border:1px dashed var(--line);border-radius:10px;
      color:var(--muted);font-size:10px;background:transparent;
    }
    .profile-section>.empty-state svg{width:18px;height:18px;margin-bottom:5px}
    .profile-section .search-results-grid{
      display:grid;grid-template-columns:repeat(auto-fill,minmax(105px,1fr));gap:5px;
      margin:7px 0 0;
    }
    .profile-section .entity-card{padding:7px;border:1px solid transparent;border-radius:11px;background:transparent}
    .profile-section .entity-card:hover{background:var(--fill-2);border-color:var(--line)}
    .profile-section .entity-art,.profile-section .artist-profile-art{
      width:100%;aspect-ratio:1;border-radius:8px;box-shadow:none;
    }
    .profile-section .entity-card strong{margin-top:7px;font-size:10px;font-weight:700}
    .profile-section .entity-card>span{margin-top:3px;font-size:9px;color:var(--muted)}
    .profile-section .song-list{margin-top:6px;gap:0}
    .profile-section .song-row{min-height:55px;padding:6px 2px;border-bottom:1px solid var(--line)}
    .profile-section .song-cover{width:38px;height:38px;flex-basis:38px;border-radius:7px}
    .profile-section .song-meta strong{font-size:10px}
    .profile-section .song-meta span{font-size:9px}
    .profile-footnote{
      grid-column:1/-1;margin:24px 0 0;padding-top:12px;
      border-top:1px solid var(--line);font-size:9px;color:var(--muted);
    }
    @media(max-width:900px){
      .profile-page{grid-template-columns:minmax(0,1fr);column-gap:0;padding-top:22px}
      .profile-header{grid-column:1;grid-template-columns:58px minmax(0,1fr);gap:12px;padding:3px 0 16px}
      .profile-avatar{width:58px;height:58px;flex-basis:58px;font-size:22px}
      .profile-identity h1{font-size:23px;letter-spacing:-.7px}
      .profile-controls{grid-column:1/-1;justify-content:flex-start;margin-top:2px}
      .profile-section:nth-of-type(n){grid-column:1;margin-top:20px}
      .profile-section:nth-of-type(1){margin-top:14px}
      .profile-section .search-results-grid{grid-template-columns:repeat(auto-fill,minmax(92px,1fr))}
      .profile-edit-panel,.profile-footnote{grid-column:1}
    }
    @media(max-width:480px){
      .profile-page{padding-bottom:24px}
      .profile-header{grid-template-columns:52px minmax(0,1fr);gap:10px}
      .profile-avatar{width:52px;height:52px;flex-basis:52px;font-size:20px}
      .profile-identity h1{font-size:21px}
      .profile-bio{font-size:10px}
      .profile-stats{gap:0;margin-top:10px;flex-wrap:wrap}
      .profile-stats span{padding:0 8px;font-size:9px}
      .profile-stats span:first-child{padding-left:0}
      .profile-stats strong{font-size:12px}
      .profile-controls .filter-chip{min-height:32px;padding:0 10px}
      .profile-section .search-results-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:3px}
    }
  </style>

<style id="sonic-boom-mobile-song-row-spacing">
/* Mobile: keep song identity separate from its action controls. */
@media(max-width:640px){
  .song-list{gap:9px!important}
  .song-row{
    display:grid!important;
    grid-template-columns:44px minmax(0,1fr)!important;
    grid-template-areas:"cover meta" "actions actions";
    align-items:center!important;
    column-gap:11px!important;
    row-gap:10px!important;
    min-height:0!important;
    padding:10px!important;
    margin:0!important;
    border:1px solid var(--line)!important;
    border-radius:14px!important;
    background:var(--panel)!important;
  }
  .song-index{display:none!important}
  .song-row .song-cover{
    grid-area:cover;
    display:block!important;
    width:44px!important;height:44px!important;flex:0 0 44px!important;
    border-radius:9px!important;
  }
  .song-row .song-meta{
    grid-area:meta;
    min-width:0!important;
    align-self:center!important;
  }
  .song-row .row-actions{
    grid-area:actions;
    display:grid!important;
    grid-template-columns:repeat(5,minmax(0,1fr))!important;
    align-items:center!important;
    justify-content:stretch!important;
    width:100%!important;min-width:0!important;max-width:none!important;
    flex:none!important;gap:8px!important;
    overflow:visible!important;
  }
  .song-row .row-actions .tiny-btn{
    display:grid!important;place-items:center!important;
    width:100%!important;min-width:0!important;max-width:none!important;
    height:40px!important;min-height:40px!important;flex:none!important;
    margin:0!important;padding:0!important;
    border-radius:10px!important;
  }
  .song-row .row-actions .tiny-btn svg{width:17px!important;height:17px!important}
  .song-row .row-actions .tiny-btn[data-action="play-track"]{border-radius:11px!important}
  .song-meta strong{font-size:clamp(.78rem,3.4vw,.9rem)!important;line-height:1.25}
  .song-meta span{font-size:clamp(.68rem,2.9vw,.76rem)!important;margin-top:4px!important}
}
@media(max-width:380px){
  .song-row{grid-template-columns:40px minmax(0,1fr)!important;padding:9px!important;row-gap:8px!important}
  .song-row .song-cover{width:40px!important;height:40px!important;flex-basis:40px!important}
  .song-row .row-actions{gap:6px!important}
  .song-row .row-actions .tiny-btn{height:38px!important;min-height:38px!important}
}
</style>


<style id="sonic-boom-mobile-profile-tab">
@media(max-width:760px){
  .mobile-nav button[data-page="profile"]{
    min-width:0;min-height:52px;padding:6px 4px;
    display:grid;grid-template-rows:20px auto;
    justify-items:center;align-content:center;gap:4px;
    border-radius:12px;font-size:9px;line-height:1;white-space:nowrap;
  }
  .mobile-nav button[data-page="profile"] svg{width:19px;height:19px}
  .mobile-nav button[data-page="profile"].active{
    background:var(--fill-2)!important;color:var(--text)!important;
  }
  .mobile-nav button[data-page="profile"].active svg{color:var(--accent-text)!important}
  .mobile-nav button[data-page="profile"]:focus-visible{outline-offset:-2px}
  #content:has(.profile-page){scroll-behavior:auto!important}
  .profile-page{scroll-margin-top:0}
}
</style>


<style id="sonic-boom-profile-song-rows">
/* Keep the My Profile listening lists compact and aligned on phones. */
@media(max-width:640px){
  .profile-section{margin-top:17px!important}
  .profile-section .section-head{margin-bottom:5px!important}
  .profile-section .song-list{
    display:grid!important;
    gap:0!important;
    margin-top:4px!important;
  }
  .profile-section .song-row{
    display:grid!important;
    grid-template-columns:38px minmax(0,1fr) 148px!important;
    grid-template-areas:none!important;
    align-items:center!important;
    column-gap:7px!important;
    row-gap:0!important;
    min-height:52px!important;
    padding:6px 4px!important;
    margin:0!important;
    border:0!important;
    border-bottom:1px solid var(--line)!important;
    border-radius:7px!important;
    background:transparent!important;
    transform:none!important;
  }
  .profile-section .song-row:hover{background:var(--fill-2)!important}
  .profile-section .song-index{display:none!important}
  .profile-section .song-row .song-cover{
    grid-area:auto!important;
    grid-column:1!important;
    width:38px!important;height:38px!important;flex:0 0 38px!important;
    border-radius:7px!important;
  }
  .profile-section .song-row .song-meta{
    grid-area:auto!important;
    grid-column:2!important;
    min-width:0!important;
    align-self:center!important;
  }
  .profile-section .song-meta strong{
    display:block!important;
    font-size:11px!important;
    line-height:1.2!important;
    white-space:nowrap!important;
    overflow:hidden!important;
    text-overflow:ellipsis!important;
  }
  .profile-section .song-meta span{
    display:block!important;
    margin-top:3px!important;
    font-size:9px!important;
    line-height:1.2!important;
    white-space:nowrap!important;
    overflow:hidden!important;
    text-overflow:ellipsis!important;
  }
  .profile-section .song-row .row-actions{
    grid-area:auto!important;
    grid-column:3!important;
    display:flex!important;
    flex-direction:row!important;
    align-items:center!important;
    justify-content:flex-end!important;
    gap:2px!important;
    width:148px!important;
    min-width:148px!important;
    max-width:148px!important;
    flex:0 0 148px!important;
    overflow:visible!important;
  }
  .profile-section .song-row .row-actions .tiny-btn{
    display:grid!important;
    place-items:center!important;
    width:28px!important;
    min-width:28px!important;
    max-width:28px!important;
    height:34px!important;
    min-height:34px!important;
    flex:0 0 28px!important;
    margin:0!important;
    padding:0!important;
    border-radius:8px!important;
  }
  .profile-section .song-row .row-actions .tiny-btn svg{
    width:14px!important;height:14px!important;
  }
}
@media(max-width:380px){
  .profile-section .song-row{
    grid-template-columns:35px minmax(0,1fr) 142px!important;
    column-gap:5px!important;
    padding-left:2px!important;padding-right:2px!important;
  }
  .profile-section .song-row .song-cover{
    width:35px!important;height:35px!important;flex-basis:35px!important;
  }
  .profile-section .song-row .row-actions{
    width:142px!important;min-width:142px!important;max-width:142px!important;flex-basis:142px!important;
    gap:1px!important;
  }
  .profile-section .song-row .row-actions .tiny-btn{
    width:27px!important;min-width:27px!important;max-width:27px!important;flex-basis:27px!important;
  }
}
</style>


<style id="sonic-boom-landscape-profile-fix">
/* Landscape phones: switch to the mobile shell instead of squeezing desktop columns. */
@media (orientation:landscape) and (max-width:1100px) and (max-height:600px){
  .app-shell{grid-template-columns:minmax(0,1fr)!important}
  .sidebar{display:none!important}
  .main-column{min-width:0!important;min-height:0!important;width:100%!important}
  .topbar{
    height:56px!important;flex:0 0 56px!important;
    padding:0 16px!important;gap:10px!important;
  }
  .search-wrap{max-width:620px!important;margin-left:0!important;margin-right:auto!important}
  .searchbox{height:38px!important}
  .top-actions{gap:6px!important}
  .icon-btn,.profile-trigger{width:34px!important;height:34px!important}
  .content{
    min-height:0!important;
    padding:16px 20px calc(132px + env(safe-area-inset-bottom))!important;
    scroll-behavior:auto!important;
  }

  /* Use the full landscape width for profile sections and artist cards. */
  .profile-page{
    grid-template-columns:minmax(0,1fr)!important;
    column-gap:0!important;row-gap:0!important;
    max-width:100%!important;padding:18px 0 30px!important;
  }
  .profile-header{
    grid-column:1!important;
    grid-template-columns:58px minmax(0,1fr) auto!important;
    align-items:center!important;gap:13px!important;
    padding:5px 0 14px!important;margin:0 0 2px!important;
  }
  .profile-avatar{width:58px!important;height:58px!important;flex-basis:58px!important;font-size:22px!important}
  .profile-identity h1{font-size:clamp(20px,3vw,27px)!important}
  .profile-bio{font-size:11px!important}
  .profile-stats{margin-top:8px!important;gap:0!important;flex-wrap:wrap!important}
  .profile-stats span{padding:0 10px!important;font-size:9px!important}
  .profile-stats span:first-child{padding-left:0!important}
  .profile-stats strong{font-size:13px!important}
  .profile-controls{grid-column:auto!important;flex-direction:row!important;justify-content:flex-end!important;gap:6px!important;margin:0!important}
  .profile-controls .filter-chip{min-height:32px!important;padding:0 10px!important;font-size:9px!important}
  .profile-edit-panel{grid-column:1!important;margin:8px 0!important}
  .profile-section:nth-of-type(n){grid-column:1!important;margin-top:18px!important;min-width:0!important}
  .profile-section:nth-of-type(1){margin-top:14px!important}
  .profile-section .search-results-grid{
    grid-template-columns:repeat(auto-fill,minmax(122px,1fr))!important;
    gap:12px!important;margin-top:8px!important;
  }
  .profile-section .entity-card{min-width:0!important;padding:7px!important}
  .profile-section .artist-profile-art,
  .profile-section .entity-art{
    width:100%!important;aspect-ratio:1!important;
    border-radius:12px!important;
  }
  .profile-section .entity-card strong{font-size:10px!important;margin-top:6px!important}
  .profile-section .entity-card>span{font-size:9px!important;margin-top:2px!important}

  /* One clear full-width track row: artwork, readable metadata, then separated actions. */
  .profile-section .song-list{display:grid!important;gap:6px!important;margin-top:7px!important}
  .profile-section .song-row{
    display:grid!important;
    grid-template-columns:42px minmax(0,1fr) 184px!important;
    grid-template-areas:none!important;
    align-items:center!important;
    column-gap:11px!important;row-gap:0!important;
    width:100%!important;min-width:0!important;min-height:56px!important;
    margin:0!important;padding:7px 10px!important;
    border:1px solid var(--line)!important;border-radius:12px!important;
    background:var(--panel)!important;transform:none!important;
  }
  .profile-section .song-row:hover{background:var(--panel2)!important}
  .profile-section .song-index{display:none!important}
  .profile-section .song-row .song-cover{
    grid-column:1!important;grid-area:auto!important;
    width:42px!important;height:42px!important;flex:0 0 42px!important;
    border-radius:8px!important;
  }
  .profile-section .song-row .song-meta{
    grid-column:2!important;grid-area:auto!important;
    min-width:0!important;overflow:hidden!important;
  }
  .profile-section .song-meta strong{
    display:block!important;font-size:11px!important;line-height:1.25!important;
    white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;
  }
  .profile-section .song-meta span{
    display:block!important;margin-top:3px!important;font-size:9px!important;
    white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;
  }
  .profile-section .song-row .row-actions{
    grid-column:3!important;grid-area:auto!important;
    display:flex!important;flex-direction:row!important;
    align-items:center!important;justify-content:flex-end!important;
    gap:3px!important;width:184px!important;min-width:184px!important;
    max-width:184px!important;flex:0 0 184px!important;overflow:visible!important;
  }
  .profile-section .song-row .row-actions .tiny-btn{
    display:grid!important;place-items:center!important;
    width:34px!important;min-width:34px!important;max-width:34px!important;
    height:36px!important;min-height:36px!important;flex:0 0 34px!important;
    margin:0!important;padding:0!important;border-radius:9px!important;
  }
  .profile-section .song-row .row-actions .tiny-btn svg{width:15px!important;height:15px!important}

  /* Replace the desktop sidebar with the same compact bottom navigation used on phones. */
  .mobile-nav{
    position:absolute!important;display:grid!important;
    grid-template-columns:repeat(4,minmax(0,1fr))!important;
    height:56px!important;left:0!important;right:0!important;bottom:0!important;
    z-index:9!important;padding:3px 12px env(safe-area-inset-bottom)!important;
    background:var(--glass-bg)!important;border-top:1px solid var(--line)!important;
    backdrop-filter:blur(24px) saturate(180%)!important;
    -webkit-backdrop-filter:blur(24px) saturate(180%)!important;
  }
  .mobile-nav button{
    display:grid!important;justify-items:center!important;align-content:center!important;
    gap:3px!important;min-height:48px!important;border-radius:11px!important;
    font-size:9px!important;line-height:1!important;white-space:nowrap!important;
  }
  .mobile-nav button svg{width:18px!important;height:18px!important}
  .player-dock{
    left:10px!important;right:10px!important;bottom:calc(58px + env(safe-area-inset-bottom))!important;
    height:58px!important;flex-basis:58px!important;
    grid-template-columns:minmax(0,1fr) auto!important;
    gap:8px!important;padding:5px 10px!important;border-radius:14px!important;
  }
  .dock-cover{width:42px!important;height:42px!important;flex-basis:42px!important}
  .dock-like,.dock-tools,.dock-controls .progress-line{display:none!important}
  .dock-controls{display:flex!important;justify-content:flex-end!important}
  .dock-controls .control-line{gap:9px!important}
  .dock-controls .control-line .control-btn[data-action="shuffle"],
  .dock-controls .control-line .control-btn[data-action="repeat"],
  .dock-controls .control-line .control-btn[data-action="previous"]{display:none!important}
}
@media (orientation:landscape) and (max-width:1100px) and (max-height:600px) and (max-width:760px){
  .profile-header{grid-template-columns:52px minmax(0,1fr)!important}
  .profile-avatar{width:52px!important;height:52px!important;flex-basis:52px!important}
  .profile-controls{grid-column:1/-1!important;justify-content:flex-start!important}
}
</style>


<style id="sonic-boom-profile-action-spacing">
@media (max-width:640px) and (orientation:portrait){
  .profile-section .song-list{gap:8px!important;margin-top:8px!important}
  .profile-section .song-row{
    grid-template-columns:42px minmax(0,1fr)!important;
    grid-template-areas:"cover meta" "actions actions"!important;
    column-gap:11px!important;row-gap:9px!important;
    min-height:0!important;padding:10px!important;
    border:1px solid var(--line)!important;border-radius:13px!important;
    background:var(--panel)!important;
  }
  .profile-section .song-row .song-cover{
    grid-column:1!important;grid-row:1!important;grid-area:cover!important;
    width:42px!important;height:42px!important;flex-basis:42px!important;
    border-radius:9px!important;
  }
  .profile-section .song-row .song-meta{
    grid-column:2!important;grid-row:1!important;grid-area:meta!important;min-width:0!important;
  }
  .profile-section .song-row .row-actions{
    grid-column:1/-1!important;grid-row:2!important;grid-area:actions!important;
    display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;
    align-items:center!important;justify-content:stretch!important;
    width:100%!important;min-width:0!important;max-width:none!important;
    flex:none!important;gap:9px!important;
  }
  .profile-section .song-row .row-actions .tiny-btn{
    display:grid!important;place-items:center!important;
    width:100%!important;min-width:0!important;max-width:none!important;
    height:40px!important;min-height:40px!important;flex:none!important;
    margin:0!important;padding:0!important;border-radius:10px!important;
  }
  .profile-section .song-row .row-actions .tiny-btn svg{width:16px!important;height:16px!important}
}
@media (max-width:380px) and (orientation:portrait){
  .profile-section .song-row{grid-template-columns:38px minmax(0,1fr)!important;padding:9px!important;row-gap:8px!important}
  .profile-section .song-row .song-cover{width:38px!important;height:38px!important;flex-basis:38px!important}
  .profile-section .song-row .row-actions{gap:7px!important}
  .profile-section .song-row .row-actions .tiny-btn{height:38px!important;min-height:38px!important}
}
@media (orientation:landscape) and (max-width:1100px) and (max-height:600px){
  .profile-section .song-row{
    grid-template-columns:46px minmax(0,1fr) 220px!important;
    column-gap:14px!important;padding:8px 12px!important;min-height:62px!important;
  }
  .profile-section .song-row .song-cover{width:46px!important;height:46px!important;flex-basis:46px!important}
  .profile-section .song-row .row-actions{
    width:220px!important;min-width:220px!important;max-width:220px!important;flex-basis:220px!important;
    gap:8px!important;
  }
  .profile-section .song-row .row-actions .tiny-btn{
    width:36px!important;min-width:36px!important;max-width:36px!important;flex:0 0 36px!important;
    height:40px!important;min-height:40px!important;border-radius:10px!important;
  }
  .profile-section .song-row .row-actions .tiny-btn svg{width:16px!important;height:16px!important}
}
</style>


<style id="sonic-boom-premium-profile">
/* Premium personal listening space: layered glass surfaces, clear hierarchy, calm spacing. */
.profile-page{
  max-width:1280px!important;
  column-gap:18px!important;
  row-gap:18px!important;
  padding-top:18px!important;
}
.profile-header{
  position:relative!important;
  isolation:isolate;
  overflow:hidden;
  grid-template-columns:86px minmax(0,1fr) auto!important;
  align-items:center!important;
  gap:20px!important;
  padding:23px 25px!important;
  margin:0 0 2px!important;
  border:1px solid var(--glass-border)!important;
  border-radius:23px!important;
  background:linear-gradient(115deg,var(--glass-bg),var(--panel2) 68%,var(--panel))!important;
  box-shadow:var(--shadow)!important;
}
.profile-header:before{
  content:"";position:absolute;z-index:-1;right:9%;top:-125px;
  width:300px;height:300px;border-radius:50%;
  background:radial-gradient(circle, color-mix(in srgb,var(--accent) 19%,transparent),transparent 68%);
  pointer-events:none;
}
.profile-avatar{
  position:relative!important;
  width:86px!important;height:86px!important;flex:0 0 86px!important;
  margin:0!important;padding:0!important;overflow:hidden!important;
  border:3px solid var(--glass-border)!important;
  border-radius:50%!important;
  background:linear-gradient(145deg,var(--surface),var(--panel2))!important;
  color:var(--text)!important;
  font-size:30px!important;font-weight:800!important;
  box-shadow:0 10px 30px rgba(0,0,0,.22),0 0 0 5px color-mix(in srgb,var(--accent) 10%,transparent)!important;
  transition:transform .2s,border-color .2s,box-shadow .2s!important;
}
.profile-avatar:hover{
  transform:translateY(-2px)!important;
  border-color:var(--accent)!important;
  box-shadow:0 13px 32px rgba(0,0,0,.24),0 0 0 6px color-mix(in srgb,var(--accent) 13%,transparent)!important;
}
.profile-avatar img{width:100%!important;height:100%!important;object-fit:cover!important;border-radius:inherit!important}
.profile-identity{position:relative;z-index:1;min-width:0}
.profile-identity .eyebrow{
  display:inline-flex;align-items:center;gap:7px;
  font-size:9px!important;letter-spacing:1.9px!important;
  color:var(--accent-text)!important;font-weight:850!important;
}
.profile-identity .eyebrow:before{
  content:"";width:15px;height:2px;border-radius:99px;background:var(--accent);
}
.profile-identity h1{
  font-size:clamp(27px,3vw,36px)!important;
  line-height:1.04!important;letter-spacing:-1.35px!important;
  margin:7px 0 4px!important;font-weight:850!important;
}
.profile-handle{font-size:11px!important;margin:0 0 7px!important;color:var(--accent-text)!important;font-weight:650}
.profile-bio{font-size:12px!important;line-height:1.55!important;max-width:560px!important;color:var(--muted)!important}
.profile-stats{
  display:flex!important;align-items:center!important;flex-wrap:wrap!important;
  gap:7px!important;margin-top:15px!important;
}
.profile-stats span{
  display:flex!important;align-items:center!important;gap:6px!important;
  padding:7px 10px!important;border:1px solid var(--line)!important;
  border-radius:10px!important;background:var(--fill-2)!important;
  color:var(--muted)!important;font-size:10px!important;font-weight:650;
  white-space:nowrap;
}
.profile-stats strong{
  color:var(--text)!important;font-size:14px!important;font-weight:850!important;
  font-variant-numeric:tabular-nums;
}
.profile-controls{
  position:relative;z-index:1;
  display:flex!important;align-items:center!important;justify-content:flex-end!important;
  flex-direction:row!important;flex-wrap:wrap!important;gap:8px!important;
}
.profile-controls .filter-chip{
  display:inline-flex!important;align-items:center!important;justify-content:center!important;
  min-height:38px!important;padding:0 14px!important;
  border:1px solid var(--glass-border)!important;border-radius:11px!important;
  background:var(--fill-2)!important;color:var(--text)!important;
  font-size:10px!important;font-weight:750!important;
  box-shadow:0 4px 14px rgba(0,0,0,.06);
  transition:transform .18s,background .18s,border-color .18s!important;
}
.profile-controls .filter-chip:hover{
  transform:translateY(-1px)!important;background:var(--surface)!important;
  border-color:var(--accent)!important;
}
.profile-controls .filter-chip[data-action="edit-profile"]{
  background:var(--accent)!important;color:var(--bg)!important;
  border-color:var(--accent)!important;
}
.profile-controls .filter-chip[data-action="edit-profile"]:hover{background:var(--accent2)!important}
.profile-controls .filter-chip svg{width:14px!important;height:14px!important;margin-right:6px!important}

.profile-edit-panel{
  grid-column:1/-1!important;
  margin:0!important;padding:19px!important;
  border:1px solid var(--glass-border)!important;border-radius:18px!important;
  background:var(--glass-bg)!important;box-shadow:var(--shadow)!important;
}
.profile-field label{font-size:10px!important;letter-spacing:.3px;font-weight:750!important}
.profile-field input,.profile-field textarea{
  border-radius:11px!important;min-height:42px!important;
  background:var(--panel2)!important;border:1px solid var(--line)!important;
}
.profile-edit-actions{gap:8px!important}
.profile-edit-actions .plain-btn,.profile-edit-actions .primary-btn{min-height:38px;border-radius:10px}

.profile-section{
  min-width:0!important;
  margin:0!important;padding:18px!important;
  border:1px solid var(--glass-border)!important;
  border-radius:18px!important;
  background:var(--glass-bg)!important;
  box-shadow:0 10px 30px rgba(0,0,0,.07)!important;
}
.profile-section:nth-of-type(1){grid-column:1/-1!important;margin-top:0!important}
.profile-section:nth-of-type(2){grid-column:1!important}
.profile-section:nth-of-type(3){grid-column:2!important}
.profile-section:nth-of-type(4){grid-column:1!important}
.profile-section:nth-of-type(5){grid-column:2!important}
.profile-section>h2,.profile-section .section-head h2{
  display:flex;align-items:center;gap:9px;
  margin:0!important;font-size:16px!important;line-height:1.25!important;
  font-weight:850!important;letter-spacing:-.35px!important;color:var(--text)!important;
}
.profile-section>h2:before,.profile-section .section-head h2:before{
  content:"";width:3px;height:17px;flex:0 0 3px;border-radius:99px;
  background:var(--accent);
}
.profile-section .section-head{
  align-items:center!important;gap:12px!important;margin:0 0 9px!important;
}
.profile-section .section-note,.profile-section .section-head p{
  margin:5px 0 0!important;font-size:10px!important;line-height:1.45!important;color:var(--muted)!important;
}
.profile-section .section-head .text-button{
  min-height:30px;padding:0 9px!important;border:1px solid var(--line)!important;
  border-radius:9px!important;background:var(--fill-2)!important;color:var(--accent-text)!important;
}
.profile-section .section-head .text-button:hover{background:var(--surface)!important;text-decoration:none!important}

.profile-now-card{
  display:flex!important;align-items:center!important;gap:13px!important;
  width:100%!important;max-width:none!important;min-height:76px!important;
  margin-top:12px!important;padding:10px 12px!important;
  border:1px solid var(--line)!important;border-radius:14px!important;
  background:linear-gradient(100deg,var(--panel2),var(--panel))!important;
}
.profile-now-card img{
  width:54px!important;height:54px!important;flex:0 0 54px!important;
  border-radius:10px!important;object-fit:cover!important;
  box-shadow:0 5px 16px rgba(0,0,0,.18);
}
.profile-now-card strong{display:block;font-size:12px!important;font-weight:800!important;color:var(--text)!important}
.profile-now-card span{display:block;font-size:10px!important;color:var(--muted)!important;margin-top:4px!important}
.profile-section>.empty-state{
  margin-top:11px!important;padding:22px 14px!important;
  border:1px dashed var(--glass-border)!important;border-radius:14px!important;
  background:var(--panel2)!important;color:var(--muted)!important;
}
.profile-section .search-results-grid{
  display:grid!important;
  grid-template-columns:repeat(auto-fill,minmax(126px,1fr))!important;
  gap:10px!important;margin:12px 0 0!important;
}
.profile-section .entity-card{
  min-width:0!important;padding:8px!important;
  border:1px solid transparent!important;border-radius:14px!important;
  background:transparent!important;text-align:left!important;
  transition:background .18s,border-color .18s,transform .18s!important;
}
.profile-section .entity-card:hover{
  background:var(--panel2)!important;border-color:var(--line)!important;
  transform:translateY(-2px)!important;
}
.profile-section .entity-art,.profile-section .artist-profile-art{
  display:block;width:100%!important;aspect-ratio:1!important;
  border-radius:11px!important;box-shadow:0 7px 18px rgba(0,0,0,.13)!important;
  overflow:hidden;
}
.profile-section .entity-card strong{
  margin-top:9px!important;font-size:11px!important;font-weight:800!important;
  color:var(--text)!important;
}
.profile-section .entity-card>span{
  margin-top:4px!important;font-size:9px!important;color:var(--muted)!important;
}
.profile-section .song-list{margin-top:10px!important}
.profile-footnote{
  grid-column:1/-1!important;margin:0!important;padding:13px 3px 0!important;
  border-top:1px solid var(--line)!important;font-size:9px!important;
  color:var(--soft)!important;text-align:center;
}

@media(min-width:901px){
  .profile-section:nth-of-type(2),.profile-section:nth-of-type(3),
  .profile-section:nth-of-type(4),.profile-section:nth-of-type(5){align-self:start}
}
@media(max-width:900px){
  .profile-page{
    grid-template-columns:minmax(0,1fr)!important;
    column-gap:0!important;row-gap:13px!important;
    padding-top:12px!important;
  }
  .profile-header{
    grid-column:1!important;
    grid-template-columns:68px minmax(0,1fr)!important;
    gap:13px!important;padding:16px!important;
    margin:0!important;
  }
  .profile-avatar{width:68px!important;height:68px!important;flex-basis:68px!important;font-size:24px!important}
  .profile-identity h1{font-size:clamp(23px,5vw,30px)!important}
  .profile-controls{grid-column:1/-1!important;justify-content:flex-start!important;margin:3px 0 0!important}
  .profile-controls .filter-chip{min-height:36px!important}
  .profile-section:nth-of-type(n){grid-column:1!important;margin:0!important}
  .profile-section:nth-of-type(1){margin:0!important}
  .profile-section{padding:15px!important}
  .profile-section .search-results-grid{
    grid-template-columns:repeat(auto-fill,minmax(112px,1fr))!important;gap:8px!important;
  }
  .profile-edit-panel,.profile-footnote{grid-column:1!important}
}
@media(max-width:480px){
  .profile-page{row-gap:11px!important;padding-top:8px!important}
  .profile-header{grid-template-columns:58px minmax(0,1fr)!important;gap:11px!important;padding:14px!important}
  .profile-avatar{width:58px!important;height:58px!important;flex-basis:58px!important;font-size:21px!important}
  .profile-identity h1{font-size:22px!important}
  .profile-bio{font-size:10px!important}
  .profile-stats{gap:6px!important;margin-top:11px!important}
  .profile-stats span{padding:6px 8px!important;font-size:9px!important}
  .profile-stats strong{font-size:12px!important}
  .profile-controls{gap:7px!important}
  .profile-controls .filter-chip{min-height:35px!important;padding:0 11px!important;font-size:9px!important}
  .profile-section{padding:13px!important;border-radius:15px!important}
  .profile-section>h2,.profile-section .section-head h2{font-size:14px!important}
  .profile-section .search-results-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:5px!important}
  .profile-section .entity-card{padding:5px!important}
  .profile-section .entity-card strong{font-size:9px!important;margin-top:6px!important}
  .profile-section .entity-card>span{font-size:8px!important}
  .profile-now-card{min-height:66px!important;padding:8px!important}
  .profile-now-card img{width:46px!important;height:46px!important;flex-basis:46px!important}
}
@media (orientation:landscape) and (max-width:1100px) and (max-height:600px){
  .profile-page{row-gap:12px!important;padding-top:12px!important}
  .profile-header{padding:14px 17px!important;grid-template-columns:60px minmax(0,1fr) auto!important}
  .profile-avatar{width:60px!important;height:60px!important;flex-basis:60px!important}
  .profile-controls{grid-column:auto!important;justify-content:flex-end!important;margin:0!important}
  .profile-section{padding:14px!important}
  .profile-section .search-results-grid{grid-template-columns:repeat(auto-fill,minmax(116px,1fr))!important;gap:9px!important}
}
</style>


<style id="sonic-boom-live-lyrics">
.lyrics-open-button{
  display:inline-flex;align-items:center;gap:9px;min-height:38px;
  margin:10px 0 0;padding:0 13px;border:1px solid var(--glass-border);
  border-radius:11px;background:var(--glass-bg);color:var(--text);
  font-size:11px;font-weight:800;transition:background .18s,border-color .18s,transform .18s;
}
.lyrics-open-button:hover:not(:disabled){background:var(--panel2);border-color:var(--accent);transform:translateY(-1px)}
.lyrics-open-button:disabled,.lyrics-dock-button:disabled{opacity:.45;cursor:not-allowed}
.lyrics-open-button svg{width:17px;height:17px;color:var(--accent-text)}
.lyrics-open-button small{margin-left:3px;font-size:8px;letter-spacing:1px;color:var(--muted);font-weight:750}
.lyrics-dock-button{color:var(--accent-text)!important}
.lyrics-backdrop{z-index:48;padding:16px}
.lyrics-modal{
  width:min(760px,100%);height:min(84dvh,800px);max-height:850px;min-height:320px;
  display:flex;flex-direction:column;overflow:hidden;padding:0;
  border:1px solid var(--glass-border);border-radius:24px;
  background:var(--bg2);box-shadow:0 30px 100px rgba(0,0,0,.45);
  animation:lyricsRise .22s ease-out;
}
@keyframes lyricsRise{from{opacity:0;transform:translateY(12px) scale(.99)}to{opacity:1;transform:translateY(0) scale(1)}}
.lyrics-modal-head{
  display:flex;align-items:center;justify-content:space-between;gap:15px;
  padding:17px 19px;border-bottom:1px solid var(--line);
  background:var(--glass-bg);backdrop-filter:blur(20px);
}
.lyrics-track-heading{display:flex;align-items:center;gap:13px;min-width:0}
.lyrics-cover{width:52px;height:52px;flex:0 0 52px;border-radius:11px;object-fit:cover;background:var(--surface);box-shadow:0 5px 18px rgba(0,0,0,.2)}
.lyrics-track-copy{min-width:0}
.lyrics-eyebrow{display:flex;align-items:center;gap:6px;font-size:8px;letter-spacing:1.4px;color:var(--accent-text);font-weight:850}
.lyrics-eyebrow svg{width:13px;height:13px}
.lyrics-track-copy h2{margin:5px 0 2px;font-size:17px;line-height:1.2;letter-spacing:-.4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lyrics-track-copy p{margin:0;font-size:10px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lyrics-head-actions{display:flex;align-items:center;gap:11px;flex:0 0 auto}
.lyrics-status{padding:6px 9px;border:1px solid var(--line);border-radius:99px;background:var(--fill-2);font-size:9px;font-weight:750;color:var(--muted);white-space:nowrap}
.lyrics-status.is-synced{color:var(--green);border-color:color-mix(in srgb,var(--green) 32%,var(--line))}
.lyrics-content{
  position:relative;flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;
  padding:24px clamp(18px,5vw,54px) 34px;scrollbar-width:thin;scrollbar-color:var(--surface) transparent;
  background:radial-gradient(ellipse at 50% 0%,color-mix(in srgb,var(--accent) 8%,transparent),transparent 62%),var(--bg2);
}
.lyrics-lines{display:flex;flex-direction:column;align-items:stretch;gap:9px;max-width:570px;margin:0 auto}
.lyric-line{
  display:block;width:100%;padding:9px 12px;border:1px solid transparent;border-radius:11px;
  background:transparent;color:var(--muted);text-align:left;
  font-size:clamp(15px,2.2vw,20px);line-height:1.55;font-weight:650;
  opacity:.56;transform:translateX(0);transition:color .18s,opacity .18s,background .18s,border-color .18s,transform .18s;
}
.lyric-line:hover{opacity:.9;background:var(--fill-2);color:var(--text)}
.lyric-line.active{
  opacity:1;color:var(--text);font-weight:850;
  background:linear-gradient(100deg,color-mix(in srgb,var(--accent) 16%,transparent),transparent 88%);
  border-color:color-mix(in srgb,var(--accent) 23%,transparent);
  transform:translateX(4px);
}
.lyric-line-time{display:block;margin-bottom:2px;font-size:8px;letter-spacing:1px;color:var(--soft);font-weight:750;opacity:.8}
.lyric-line.active .lyric-line-time{color:var(--accent-text)}
.lyrics-plain{max-width:560px;margin:0 auto;text-align:center;font-size:16px;line-height:2;font-weight:600;color:var(--text);white-space:pre-wrap}
.lyrics-plain p{margin:0 0 8px}
.lyrics-placeholder{min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:11px;text-align:center;color:var(--muted)}
.lyrics-placeholder>svg{width:39px;height:39px;color:var(--accent);opacity:.8}
.lyrics-placeholder strong{font-size:17px;color:var(--text)}
.lyrics-placeholder span{font-size:11px}
.lyrics-placeholder .lyrics-message{max-width:380px;line-height:1.6}
.lyrics-modal-foot{
  display:flex;align-items:center;justify-content:space-between;gap:12px;
  padding:12px 17px;border-top:1px solid var(--line);background:var(--glass-bg);
  font-size:9px;color:var(--muted);
}
.lyrics-modal-foot>div{display:flex;align-items:center;gap:8px}
.lyrics-modal-foot>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lyrics-modal-foot .primary-btn,.lyrics-modal-foot .plain-btn{min-height:35px;padding:0 14px;border-radius:10px;font-size:10px}
.lyrics-retry[hidden]{display:none!important}
.lyrics-loading-dot{width:6px;height:6px;border-radius:50%;display:inline-block;background:var(--accent);margin-right:6px;box-shadow:0 0 0 4px color-mix(in srgb,var(--accent) 13%,transparent);animation:lyricsPulse 1s infinite alternate}
@keyframes lyricsPulse{to{opacity:.4;transform:scale(.8)}}
@media(max-width:600px){
  .lyrics-backdrop{padding:0;align-items:end}
  .lyrics-modal{width:100%;height:min(88dvh,760px);max-height:calc(100dvh - env(safe-area-inset-top));min-height:280px;border-radius:22px 22px 0 0;border-bottom:0}
  .lyrics-modal-head{padding:13px 14px}
  .lyrics-cover{width:44px;height:44px;flex-basis:44px}
  .lyrics-track-copy h2{font-size:14px;max-width:52vw}
  .lyrics-status{font-size:8px;padding:5px 7px}
  .lyrics-head-actions{gap:7px}
  .lyrics-head-actions .icon-btn{width:32px;height:32px}
  .lyrics-content{padding:20px 15px calc(24px + env(safe-area-inset-bottom))}
  .lyric-line{font-size:16px;padding:8px 10px}
  .lyrics-plain{font-size:14px;line-height:1.9}
  .lyrics-modal-foot{padding:10px 13px calc(10px + env(safe-area-inset-bottom))}
}
@media (orientation:landscape) and (max-height:600px){
  .lyrics-modal{height:calc(100dvh - 24px);max-height:none;width:min(850px,calc(100vw - 24px));border-radius:17px}
  .lyrics-modal-head{padding:9px 14px}
  .lyrics-cover{width:40px;height:40px;flex-basis:40px}
  .lyrics-content{padding-top:12px;padding-bottom:16px}
  .lyrics-lines{gap:4px}
  .lyric-line{font-size:15px;padding:5px 10px}
  .lyrics-modal-foot{padding:8px 13px}
}
@media(prefers-reduced-motion:reduce){.lyrics-modal,.lyric-line{animation:none!important;transition:none!important}}
</style>


<style id="sonic-boom-profile-row-alignment">
/* One shared track-row grid for every My Profile listening list. */
.profile-section .song-list{
  display:grid!important;
  gap:6px!important;
  margin-top:11px!important;
}
.profile-section .song-row{
  display:grid!important;
  grid-template-columns:24px 48px minmax(0,1fr) 194px!important;
  grid-template-areas:"index cover meta actions"!important;
  align-items:center!important;
  justify-content:stretch!important;
  gap:13px!important;
  width:100%!important;
  min-width:0!important;
  min-height:72px!important;
  padding:9px 12px!important;
  margin:0!important;
  border:1px solid var(--line)!important;
  border-radius:14px!important;
  background:var(--panel)!important;
  box-sizing:border-box!important;
  transform:none!important;
}
.profile-section .song-row:hover{
  background:var(--panel2)!important;
  border-color:var(--glass-border)!important;
}
.profile-section .song-index{
  grid-area:index!important;
  display:grid!important;
  place-items:center!important;
  width:24px!important;
  min-width:0!important;
  color:var(--muted)!important;
  font-size:11px!important;
  font-weight:750!important;
  font-variant-numeric:tabular-nums!important;
}
.profile-section .song-row .song-cover{
  grid-area:cover!important;
  display:block!important;
  width:48px!important;
  height:48px!important;
  min-width:48px!important;
  min-height:48px!important;
  flex:none!important;
  margin:0!important;
  object-fit:cover!important;
  border-radius:9px!important;
}
.profile-section .song-row .song-meta{
  grid-area:meta!important;
  display:flex!important;
  flex-direction:column!important;
  justify-content:center!important;
  align-items:flex-start!important;
  gap:4px!important;
  min-width:0!important;
  width:100%!important;
  margin:0!important;
  overflow:hidden!important;
  text-align:left!important;
}
.profile-section .song-row .song-meta strong,
.profile-section .song-row .song-meta span{
  display:block!important;
  width:100%!important;
  min-width:0!important;
  margin:0!important;
  overflow:hidden!important;
  text-overflow:ellipsis!important;
  white-space:nowrap!important;
  text-align:left!important;
}
.profile-section .song-row .song-meta strong{
  color:var(--text)!important;
  font-size:12px!important;
  line-height:1.3!important;
  font-weight:800!important;
}
.profile-section .song-row .song-meta span{
  color:var(--muted)!important;
  font-size:10px!important;
  line-height:1.3!important;
}
.profile-section .song-row .song-album,
.profile-section .song-row .song-duration{
  display:none!important;
}
.profile-section .song-row .row-actions{
  grid-area:actions!important;
  display:grid!important;
  grid-template-columns:repeat(5,minmax(0,1fr))!important;
  align-items:center!important;
  justify-content:stretch!important;
  justify-self:end!important;
  gap:5px!important;
  width:194px!important;
  min-width:194px!important;
  max-width:194px!important;
  margin:0!important;
  padding:0!important;
  overflow:visible!important;
}
.profile-section .song-row .row-actions .tiny-btn{
  display:grid!important;
  place-items:center!important;
  width:100%!important;
  min-width:0!important;
  max-width:none!important;
  height:38px!important;
  min-height:38px!important;
  margin:0!important;
  padding:0!important;
  flex:none!important;
  border-radius:10px!important;
  box-sizing:border-box!important;
}
.profile-section .song-row .row-actions .tiny-btn svg{
  width:16px!important;
  height:16px!important;
}

/* Portrait phones: identity first, then a full-width evenly spaced action rail. */
@media(max-width:640px) and (orientation:portrait){
  .profile-section .song-list{gap:8px!important;margin-top:10px!important}
  .profile-section .song-row{
    grid-template-columns:20px 44px minmax(0,1fr)!important;
    grid-template-areas:"index cover meta" "actions actions actions"!important;
    column-gap:10px!important;
    row-gap:9px!important;
    min-height:0!important;
    padding:10px!important;
    border-radius:13px!important;
  }
  .profile-section .song-index{
    width:20px!important;
    font-size:10px!important;
  }
  .profile-section .song-row .song-cover{
    width:44px!important;height:44px!important;
    min-width:44px!important;min-height:44px!important;
  }
  .profile-section .song-row .song-meta{gap:4px!important}
  .profile-section .song-row .song-meta strong{font-size:11px!important}
  .profile-section .song-row .song-meta span{font-size:9px!important}
  .profile-section .song-row .row-actions{
    grid-column:1/-1!important;
    grid-row:2!important;
    justify-self:stretch!important;
    width:100%!important;
    min-width:0!important;
    max-width:none!important;
    gap:8px!important;
  }
  .profile-section .song-row .row-actions .tiny-btn{
    height:40px!important;
    min-height:40px!important;
    border-radius:10px!important;
  }
}
@media(max-width:380px) and (orientation:portrait){
  .profile-section .song-row{
    grid-template-columns:18px 40px minmax(0,1fr)!important;
    column-gap:8px!important;
    padding:9px!important;
  }
  .profile-section .song-index{width:18px!important;font-size:9px!important}
  .profile-section .song-row .song-cover{
    width:40px!important;height:40px!important;
    min-width:40px!important;min-height:40px!important;
  }
  .profile-section .song-row .row-actions{gap:6px!important}
  .profile-section .song-row .row-actions .tiny-btn{height:38px!important;min-height:38px!important}
}

/* Landscape phones keep all identity fields and controls on one aligned baseline. */
@media(orientation:landscape) and (max-width:1100px) and (max-height:600px){
  .profile-section .song-row{
    grid-template-columns:22px 46px minmax(0,1fr) 194px!important;
    grid-template-areas:"index cover meta actions"!important;
    gap:12px!important;
    min-height:66px!important;
    padding:8px 11px!important;
  }
  .profile-section .song-row .song-cover{
    width:46px!important;height:46px!important;
    min-width:46px!important;min-height:46px!important;
  }
  .profile-section .song-row .row-actions{
    grid-column:4!important;
    grid-row:1!important;
    width:194px!important;min-width:194px!important;max-width:194px!important;
    gap:5px!important;
  }
  .profile-section .song-row .row-actions .tiny-btn{height:38px!important;min-height:38px!important}
}
</style>


<style id="sonic-boom-smooth-discover">
.discover-playlist-grid{align-content:start;contain:layout style}
.discover-playlist-card{
  min-width:0;min-height:112px;will-change:transform;
  transition:transform .18s ease,border-color .18s ease,background .18s ease,opacity .18s ease;
}
.discover-playlist-card:not(:disabled):hover{transform:translateY(-2px)}
.discover-playlist-card.is-unavailable{
  opacity:.7;cursor:default;filter:saturate(.65);
}
.discover-playlist-card.is-unavailable .discover-play-icon{
  color:var(--muted);background:var(--fill-2);
}
.discover-playlist-copy{min-width:0}
.discover-playlist-copy strong,.discover-playlist-copy small{
  display:block;overflow:hidden;text-overflow:ellipsis;
}
.discover-playlist-copy small{line-height:1.45}
.discover-notice{
  display:flex;align-items:center;justify-content:space-between;gap:12px;
  margin:14px 0;padding:11px 13px;border:1px solid var(--line);
  border-radius:13px;background:var(--glass-bg);color:var(--muted);
  font-size:11px;line-height:1.45;
}
.discover-notice.is-subtle{background:transparent}
.discover-notice .filter-chip{flex:0 0 auto;min-height:34px;padding:0 12px}
.discover-local-note{
  margin:0 0 8px;padding:10px 12px;border:1px solid var(--line);
  border-radius:11px;background:var(--glass-bg);color:var(--muted);
  font-size:10px;line-height:1.45;
}
.discover-skeleton-card{pointer-events:none;border-color:var(--line);background:var(--panel)}
.discover-skeleton-card .discover-cover-grid,
.discover-skeleton-card .discover-playlist-copy strong,
.discover-skeleton-card .discover-playlist-copy small,
.discover-skeleton-card .discover-play-icon{
  background:linear-gradient(100deg,var(--fill-2) 20%,var(--surface) 38%,var(--fill-2) 58%);
  background-size:200% 100%;animation:discoverShimmer 1.25s linear infinite;
}
.discover-skeleton-card .discover-cover-grid{min-height:88px}
.discover-skeleton-card .discover-playlist-copy strong{height:12px;width:72%;border-radius:8px}
.discover-skeleton-card .discover-playlist-copy small{height:9px;width:92%;margin-top:10px;border-radius:8px}
.discover-skeleton-card .discover-play-icon{width:34px;height:34px;border-radius:50%}
@keyframes discoverShimmer{to{background-position:-200% 0}}
@media(max-width:640px){
  .discover-notice{align-items:flex-start;font-size:10px}
  .discover-notice .filter-chip{min-height:32px}
  .discover-playlist-card{min-height:104px}
}
@media(prefers-reduced-motion:reduce){
  .discover-playlist-card,.discover-skeleton-card *{animation:none!important;transition:none!important}
}
</style>


<style id="sonic-boom-smooth-live-lyrics">
.lyrics-content{
  scroll-behavior:auto!important;
  overflow-anchor:none;
  scrollbar-gutter:stable;
}
.lyrics-lines{
  padding-block:clamp(54px,13vh,112px);
  contain:layout style;
}
.lyric-line{
  contain:layout style;
  transition:color .24s ease,opacity .24s ease,background .24s ease,border-color .24s ease,transform .24s ease;
}
.lyric-line.active{transform:translateX(3px)}
@media(prefers-reduced-motion:reduce){
  .lyrics-content{scroll-behavior:auto!important}
  .lyric-line{transition:none!important}
}
</style>
<style id="sonic-boom-live-lyrics-apple-smooth">
.lyrics-content{
  scroll-behavior:auto!important;
  overflow-anchor:none;
  overscroll-behavior:contain;
  scrollbar-gutter:stable;
  padding:clamp(34px,7vh,64px) clamp(16px,4vw,42px);
  background:radial-gradient(ellipse at 50% 42%,color-mix(in srgb,var(--accent) 7%,transparent),transparent 68%),var(--bg2);
  -webkit-mask-image:linear-gradient(to bottom,transparent 0%,#000 10%,#000 90%,transparent 100%);
  mask-image:linear-gradient(to bottom,transparent 0%,#000 10%,#000 90%,transparent 100%);
}
.lyrics-lines{
  gap:clamp(13px,2.1vh,22px);
  max-width:640px;
  padding-block:clamp(76px,17vh,142px);
}
.lyric-line{
  min-height:48px;
  padding:12px 17px;
  border:1px solid transparent;
  border-radius:0;
  background:transparent;
  color:var(--soft);
  text-align:center;
  font-size:clamp(18px,2.6vw,25px);
  line-height:1.34;
  font-weight:700;
  letter-spacing:-.45px;
  opacity:.25;
  filter:blur(.2px);
  transform:scale(.955);
  box-shadow:none;
  transition:color .42s cubic-bezier(.22,.61,.36,1),opacity .52s cubic-bezier(.22,.61,.36,1),transform .58s cubic-bezier(.22,.61,.36,1),filter .42s ease,background .42s ease;
  will-change:opacity,transform;
}
.lyric-line.near{
  opacity:.62;
  color:var(--muted);
  filter:none;
  transform:scale(.985);
}
.lyric-line.active{
  opacity:1;
  color:var(--text);
  font-weight:850;
  background:transparent;
  border-color:transparent;
  box-shadow:none;
  filter:none;
  transform:scale(1.015);
  text-shadow:0 0 30px color-mix(in srgb,var(--accent) 18%,transparent);
}
.lyric-line:hover:not(.active){
  opacity:.82;
  color:var(--text);
  background:color-mix(in srgb,var(--text) 4%,transparent);
}
.lyric-line-time{
  opacity:0;
  transform:translateY(3px);
  margin-bottom:5px;
  transition:opacity .3s ease,transform .3s ease;
}
.lyric-line.active .lyric-line-time{
  opacity:.48;
  transform:translateY(0);
  color:var(--accent-text);
}
@media(max-width:600px){
  .lyrics-content{padding:clamp(26px,6vh,46px) 13px calc(24px + env(safe-area-inset-bottom))}
  .lyrics-lines{gap:clamp(12px,2vh,18px);padding-block:clamp(74px,15vh,120px)}
  .lyric-line{font-size:clamp(17px,5vw,21px);min-height:46px;padding:10px 12px;letter-spacing:-.25px}
}
@media(orientation:landscape) and (max-height:600px){
  .lyrics-content{padding:16px 20px}
  .lyrics-lines{gap:7px;padding-block:42px}
  .lyric-line{font-size:16px;min-height:40px;padding:7px 10px}
}
@media(prefers-reduced-motion:reduce){
  .lyrics-content{-webkit-mask-image:none;mask-image:none}
  .lyric-line{filter:none;transform:none;will-change:auto}
}
</style>


<style id="sonic-boom-hover-color-reveal">
/* Theme-aware colour reveal: only the item under the pointer changes. */
body[data-theme="light"]{
  --hover-accent:#7655d8;
  --hover-accent-2:#df6c9c;
  --hover-ink:#fff;
  --hover-edge:rgba(118,85,216,.26);
  --hover-shadow:rgba(118,85,216,.13);
}
body[data-theme="dark"]{
  --hover-accent:#c2a0ff;
  --hover-accent-2:#71dce8;
  --hover-ink:#171020;
  --hover-edge:rgba(194,160,255,.34);
  --hover-shadow:rgba(122,82,205,.28);
}

/* Restore the source artwork's real colours when its own card is hovered. */
.made-card>img,.library-art,.profile-banner-image{
  transition:filter .72s cubic-bezier(.22,.61,.36,1),opacity .72s ease,transform .58s cubic-bezier(.22,.61,.36,1);
}
.made-card:is(:hover,:focus-visible)>img,
.library-tile:is(:hover,:focus-visible) .library-art{
  filter:grayscale(0) saturate(1.22) contrast(1.035)!important;
}
.profile-banner:is(:hover,:focus-within) .profile-banner-image{
  filter:grayscale(0) saturate(1.2) contrast(1.025)!important;
  opacity:.86!important;
}
.made-card:is(:hover,:focus-visible),
.library-tile:is(:hover,:focus-visible){
  border-color:var(--hover-edge)!important;
  box-shadow:0 12px 30px var(--hover-shadow)!important;
}
.made-card:is(:hover,:focus-visible) .made-card-fallback,
.library-tile:is(:hover,:focus-visible) .library-art-fallback{
  background:linear-gradient(140deg,var(--hover-accent),var(--hover-accent-2))!important;
}
.profile-banner:is(:hover,:focus-within){
  box-shadow:0 0 0 1px var(--hover-edge),0 14px 34px var(--hover-shadow)!important;
}

/* A small, local colour wash for monochrome controls and interactive rows. */
:where(
  .nav-item,.side-playlist,.sidebar-footer-item,.sidebar-user,
  .icon-btn,.profile-trigger,.filter-chip,.tiny-btn,.control-btn,
  .dock-like,.secondary-btn,.library-tab,.lyrics-open-button,
  .lyrics-dock-button,.song-row,.discover-playlist-card,
  .entity-card,.searchbox
):is(:hover,:focus-visible),
button[data-action]:is(:hover,:focus-visible):not(.primary-btn):not(.control-btn.play),
button[data-page]:is(:hover,:focus-visible){
  color:var(--hover-accent)!important;
  background:linear-gradient(115deg,
    color-mix(in srgb,var(--hover-accent) 13%,transparent),
    color-mix(in srgb,var(--hover-accent-2) 8%,transparent))!important;
  border-color:var(--hover-edge)!important;
  box-shadow:0 0 0 1px color-mix(in srgb,var(--hover-accent) 12%,transparent) inset,
    0 8px 24px var(--hover-shadow)!important;
}
:where(
  .nav-item,.sidebar-footer-item,.icon-btn,.profile-trigger,
  .filter-chip,.tiny-btn,.control-btn,.dock-like,
  .lyrics-open-button,.lyrics-dock-button
):is(:hover,:focus-visible) :is(svg,i),
button[data-action]:is(:hover,:focus-visible):not(.primary-btn):not(.control-btn.play) :is(svg,i),
button[data-page]:is(:hover,:focus-visible) :is(svg,i){
  color:var(--hover-accent)!important;
}
.primary-btn:is(:hover,:focus-visible),
.control-btn.play:is(:hover,:focus-visible){
  background:var(--hover-accent)!important;
  border-color:var(--hover-accent)!important;
  color:var(--hover-ink)!important;
  box-shadow:0 8px 24px var(--hover-shadow)!important;
}

/* The home hero picks up a theme-matched tint without recolouring the whole page. */
.hero.hero-home:is(:hover,:focus-within){
  background:
    radial-gradient(ellipse at 78% 38%,color-mix(in srgb,var(--hover-accent) 19%,transparent),transparent 37%),
    radial-gradient(ellipse at 18% 92%,color-mix(in srgb,var(--hover-accent-2) 13%,transparent),transparent 42%),
    linear-gradient(115deg,var(--panel),color-mix(in srgb,var(--hover-accent) 8%,var(--panel2)) 65%,var(--surface))!important;
  border-color:var(--hover-edge)!important;
}
.hero.hero-home .hero-headphones{
  transition:filter .65s ease;
}
.hero.hero-home:is(:hover,:focus-within) .hero-headphones{
  filter:drop-shadow(0 20px 28px var(--hover-shadow)) saturate(1.18);
}

@media(prefers-reduced-motion:reduce){
  .made-card>img,.library-art,.profile-banner-image,
  .hero.hero-home .hero-headphones{
    transition:none!important;
  }
}
</style>


  <link rel="preconnect" href="https://api.fontshare.com">
  <link rel="stylesheet" id="sonic-boom-satoshi-font" href="https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,700,900&display=swap">
  <style id="sonic-boom-satoshi-typography">
    /* One consistent type family across every page and dynamically rendered surface. */
    html,body,body *{
      font-family:"Satoshi",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif!important;
    }
    html,body{
      font-synthesis:weight;
      text-rendering:optimizeLegibility;
    }
  </style>


  <style id="sonic-boom-light-timeline-contrast">
    /* Keep the entire timeline colourful in light mode; played bars stay more vivid. Dark mode is untouched. */
    body[data-theme="light"] .timeline-wave i{
      background:linear-gradient(180deg,#f4b44f 0%,#ed83a5 34%,#9a7be9 68%,#63b9d0 100%);
      opacity:.78;
      filter:saturate(.92);
    }
    body[data-theme="light"] .timeline-wave i.is-played{
      background:linear-gradient(180deg,#ffb52e 0%,#ff5f91 32%,#8651e8 68%,#21a9cf 100%);
      opacity:1;
      filter:saturate(1.18) drop-shadow(0 1px 3px rgba(91,58,151,.24));
    }
    body[data-theme="light"] .timeline-wave i.is-head{
      filter:saturate(1.2) drop-shadow(0 0 7px rgba(104,76,185,.5));
      transform:scaleY(1.08);
    }
    body[data-theme="light"] .timeline-wave.playing i{
      opacity:.9;
    }
    body[data-theme="light"] .timeline-wave.playing i.is-played{
      filter:saturate(1.22) drop-shadow(0 0 4px rgba(104,76,185,.46));
    }
    body[data-theme="light"] .timeline-control:after{
      background:rgba(80,55,130,.72);
      box-shadow:0 0 8px rgba(118,88,213,.28);
    }
  </style>


  <style id="sonic-boom-intelligent-search">
    .search-suggestions{
      position:absolute;left:0;right:0;top:calc(100% + 9px);z-index:40;
      max-height:min(68vh,560px);overflow:auto;padding:9px;
      border:1px solid var(--line);border-radius:17px;
      background:color-mix(in srgb,var(--panel) 96%,transparent);
      -webkit-backdrop-filter:blur(24px);backdrop-filter:blur(24px);
      box-shadow:0 22px 65px rgba(0,0,0,.28);
      animation:sonicSearchDrop .16s ease both;
    }
    .search-suggestions[hidden]{display:none}
    .search-suggestion-heading{
      display:flex;align-items:center;justify-content:space-between;
      padding:7px 9px 9px;color:var(--soft);font-size:9px;
      font-weight:800;letter-spacing:1.5px;text-transform:uppercase;
    }
    .search-suggestion-heading button{
      padding:4px 6px;background:transparent;color:var(--accent);
      font-size:10px;font-weight:700;
    }
    .search-suggestion-item{
      width:100%;display:flex;align-items:center;gap:11px;
      padding:8px;border-radius:11px;background:transparent;
      color:var(--text);text-align:left;transition:background .16s,transform .16s;
    }
    .search-suggestion-item:hover,.search-suggestion-item:focus-visible,
    .search-suggestion-item.is-active{background:var(--panel2);outline:none}
    .search-suggestion-item:active{transform:scale(.99)}
    .search-suggestion-art{
      width:39px;height:39px;flex:0 0 39px;border-radius:9px;
      object-fit:cover;background:var(--surface);display:grid;place-items:center;
      color:var(--muted);font-size:15px;
    }
    .search-suggestion-copy{min-width:0;flex:1}
    .search-suggestion-copy strong{
      display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
      font-size:12px;font-weight:700;
    }
    .search-suggestion-copy small{
      display:block;margin-top:3px;color:var(--soft);font-size:10px;
      white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
    }
    .search-suggestion-kind{
      flex:0 0 auto;color:var(--soft);font-size:9px;text-transform:uppercase;
      letter-spacing:.8px;font-weight:700;
    }
    .search-landing{margin-top:24px;display:grid;gap:23px}
    .search-landing-section{min-width:0}
    .search-landing-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:11px}
    .search-landing-head strong{font:700 12px "Satoshi",sans-serif;color:var(--text)}
    .search-landing-head button{background:transparent;color:var(--accent);font-size:10px;font-weight:700}
    .search-chip-list{display:flex;flex-wrap:wrap;gap:8px}
    .search-history-chip{
      display:inline-flex;align-items:center;gap:7px;max-width:100%;
      padding:9px 12px;border:1px solid var(--line);border-radius:999px;
      background:var(--panel);color:var(--muted);font-size:11px;
      transition:border-color .18s,background .18s,color .18s,transform .18s;
    }
    .search-history-chip:hover{background:var(--panel2);border-color:rgba(177,149,255,.38);color:var(--text);transform:translateY(-1px)}
    .search-correction{
      display:flex;align-items:center;justify-content:space-between;gap:12px;
      padding:12px 14px;margin:0 0 18px;border:1px solid rgba(177,149,255,.22);
      border-radius:13px;background:linear-gradient(100deg,rgba(177,149,255,.10),rgba(177,149,255,.035));
      color:var(--muted);font-size:11px;
    }
    .search-correction strong{color:var(--text);font-weight:800}
    .search-correction button{background:transparent;color:var(--accent);font-size:11px;font-weight:800;white-space:nowrap}
    .search-suggestion-loading{padding:17px 12px;color:var(--soft);font-size:11px}
    @keyframes sonicSearchDrop{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:translateY(0)}}
    @media(max-width:760px){
      .search-suggestions{top:calc(100% + 7px);max-height:60vh;border-radius:14px;padding:7px}
      .search-suggestion-item{gap:9px;padding:7px}
      .search-suggestion-art{width:36px;height:36px;flex-basis:36px}
      .search-correction{align-items:flex-start;flex-direction:column;gap:7px}
      .search-history-chip{font-size:10px;padding:8px 10px}
    }
    @media(prefers-reduced-motion:reduce){.search-suggestions{animation:none}.search-history-chip,.search-suggestion-item{transition:none}}
  </style>


<style id="sonic-boom-immersive-profile">
.profile-page{position:relative!important;isolation:isolate;max-width:1320px!important;margin:0 auto!important;display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;gap:18px!important;padding:18px 0 34px!important}
.profile-page:before{content:"";position:absolute;z-index:-1;pointer-events:none;width:70vw;height:480px;max-width:900px;left:50%;top:-85px;transform:translateX(-50%);background:radial-gradient(ellipse,color-mix(in srgb,var(--accent) 12%,transparent),transparent 68%);filter:blur(22px)}
.profile-banner{display:block!important;grid-column:1/-1!important;position:relative!important;isolation:isolate;overflow:hidden!important;height:clamp(190px,24vw,285px)!important;margin:0!important;border:1px solid var(--glass-border)!important;border-radius:26px!important;background:radial-gradient(circle at 75% 27%,color-mix(in srgb,var(--accent) 48%,transparent),transparent 28%),linear-gradient(125deg,#181421,#45345f 55%,#171721)!important;box-shadow:0 25px 75px rgba(0,0,0,.22),inset 0 1px 0 rgba(255,255,255,.11)!important}
.profile-banner-image{display:block!important;position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:cover!important;filter:saturate(1.08) contrast(1.04)!important;opacity:.62!important;transform:scale(1.06);animation:sonicProfileDrift 24s ease-in-out infinite alternate}
.profile-banner-shade{position:absolute!important;inset:0!important;background:linear-gradient(90deg,rgba(10,8,18,.88),rgba(12,10,21,.53) 48%,rgba(12,10,21,.12)),linear-gradient(0deg,rgba(10,8,18,.65),transparent 72%)!important}
.profile-banner-orbit{position:absolute;right:9%;top:50%;width:clamp(145px,19vw,220px);aspect-ratio:1;transform:translateY(-50%);border-radius:50%;border:1px solid rgba(255,255,255,.22);box-shadow:0 0 0 20px rgba(255,255,255,.035),0 0 0 48px rgba(255,255,255,.025),inset 0 0 55px rgba(255,255,255,.1);pointer-events:none}
.profile-banner-orbit:before,.profile-banner-orbit:after{content:"";position:absolute;inset:13%;border-radius:50%;border:1px solid rgba(255,255,255,.23);transform:rotate(-28deg) scaleX(1.3)}
.profile-banner-orbit:after{inset:27%;border-color:rgba(255,255,255,.16);transform:rotate(34deg) scaleX(1.2)}
.profile-banner-copy{position:absolute;z-index:2;left:clamp(18px,3vw,34px);top:50%;width:min(58%,580px);transform:translateY(-50%);display:grid;gap:9px;color:#fff}
.profile-banner-copy>span{font-size:9px;font-weight:900;letter-spacing:2.6px;color:rgba(255,255,255,.76)}
.profile-banner-copy strong{font-size:clamp(22px,3.1vw,38px);font-weight:900;line-height:1.02;letter-spacing:-1.15px;text-wrap:balance;text-shadow:0 4px 25px rgba(0,0,0,.25)}
.profile-banner-copy small{color:rgba(255,255,255,.72);font-size:11px;line-height:1.4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.profile-banner-label{position:absolute!important;left:clamp(18px,3vw,34px)!important;bottom:17px!important;z-index:3!important;display:inline-flex;align-items:center;gap:7px;padding:7px 10px!important;border:1px solid rgba(255,255,255,.18)!important;border-radius:999px!important;background:rgba(13,10,20,.36)!important;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);color:rgba(255,255,255,.82)!important;font-size:8px!important;letter-spacing:1.6px!important}
.profile-banner-label span{opacity:.55}
.profile-header{grid-column:1/-1!important;display:grid!important;grid-template-columns:82px minmax(0,1fr) auto!important;gap:17px!important;align-items:center!important;margin:-38px 15px 0!important;padding:17px 19px!important;border:1px solid var(--glass-border)!important;border-radius:21px!important;background:color-mix(in srgb,var(--panel) 88%,transparent)!important;-webkit-backdrop-filter:blur(23px) saturate(155%);backdrop-filter:blur(23px) saturate(155%);box-shadow:0 18px 48px rgba(0,0,0,.18),inset 0 1px 0 rgba(255,255,255,.07)!important;z-index:4!important}
.profile-avatar{width:82px!important;height:82px!important;flex:0 0 82px!important;border:3px solid color-mix(in srgb,var(--accent) 38%,var(--glass-border))!important;box-shadow:0 9px 30px rgba(0,0,0,.26),0 0 0 6px color-mix(in srgb,var(--accent) 9%,transparent)!important}
.profile-identity h1{font-size:clamp(24px,3vw,33px)!important;letter-spacing:-1.2px!important}
.profile-stats{gap:7px!important;margin-top:12px!important}
.profile-stats span{min-height:34px;padding:7px 10px!important;border:1px solid var(--glass-border)!important;border-radius:11px!important;background:var(--fill-2)!important}
.profile-section{min-width:0!important;position:relative!important;overflow:hidden;margin:0!important;padding:17px!important;border:1px solid var(--glass-border)!important;border-radius:19px!important;background:linear-gradient(145deg,color-mix(in srgb,var(--panel) 96%,var(--accent) 4%),var(--glass-bg))!important;box-shadow:0 12px 33px rgba(0,0,0,.075),inset 0 1px 0 rgba(255,255,255,.045)!important;animation:sonicProfileRise .55s cubic-bezier(.2,.7,.2,1) both}
.profile-section:nth-of-type(1){grid-column:1/-1!important}.profile-section:nth-of-type(2){grid-column:1!important}.profile-section:nth-of-type(3){grid-column:2!important}.profile-section:nth-of-type(4){grid-column:1!important}.profile-section:nth-of-type(5){grid-column:2!important}
.profile-section:nth-of-type(1){animation-delay:.04s}.profile-section:nth-of-type(2){animation-delay:.09s}.profile-section:nth-of-type(3){animation-delay:.14s}.profile-section:nth-of-type(4){animation-delay:.19s}.profile-section:nth-of-type(5){animation-delay:.24s}
.profile-section>h2,.profile-section .section-head h2{font-size:15px!important;font-weight:850!important}
.profile-section .section-note,.profile-section .section-head p{font-size:10px!important}
.profile-now-card{position:relative!important;isolation:isolate;overflow:hidden!important;display:flex!important;align-items:center!important;gap:13px!important;min-height:96px!important;margin-top:13px!important;padding:12px 14px!important;border:1px solid var(--glass-border)!important;border-radius:16px!important;background:linear-gradient(110deg,var(--panel2),var(--panel))!important;box-shadow:0 9px 26px rgba(0,0,0,.13),inset 0 1px 0 rgba(255,255,255,.07)!important}
.profile-now-backdrop{position:absolute;z-index:-2;inset:-35%;pointer-events:none;background-image:linear-gradient(100deg,rgba(12,10,18,.82),rgba(12,10,18,.56)),var(--profile-now-art);background-size:cover;background-position:center;filter:blur(28px) saturate(1.25);opacity:.55;transform:scale(1.1)}
.profile-now-card:after{content:"";position:absolute;z-index:-1;inset:0;pointer-events:none;background:linear-gradient(90deg,rgba(255,255,255,.035),transparent 65%)}
.profile-now-cover{width:70px!important;height:70px!important;flex:0 0 70px!important;border-radius:13px!important;object-fit:cover!important;box-shadow:0 9px 23px rgba(0,0,0,.3)!important}
.profile-now-copy{flex:1;min-width:0;position:relative;z-index:1}
.profile-now-copy strong{display:block!important;color:#fff!important;font-size:13px!important;font-weight:850!important;line-height:1.25;margin-top:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.profile-now-copy span:last-child{display:block!important;color:rgba(255,255,255,.72)!important;font-size:10px!important;margin-top:4px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.profile-now-copy .profile-now-kicker{color:rgba(255,255,255,.78)!important;font-size:8px!important;font-weight:900!important;letter-spacing:1.55px!important;margin:0!important}
.profile-now-wave{display:flex;align-items:center;gap:3px;height:28px;margin-left:auto;flex:0 0 auto}
.profile-now-wave i{display:block;width:3px;height:var(--profile-wave-height,10px);border-radius:9px;background:linear-gradient(180deg,#f7d36b,#b28aff,#6edbe8);opacity:.9;transform-origin:center;animation:sonicProfileWave .78s ease-in-out infinite alternate;animation-delay:var(--profile-wave-delay,0ms)}
.profile-now-wave i:nth-child(1){--profile-wave-height:9px;--profile-wave-delay:-.12s}.profile-now-wave i:nth-child(2){--profile-wave-height:20px;--profile-wave-delay:-.48s}.profile-now-wave i:nth-child(3){--profile-wave-height:13px;--profile-wave-delay:-.28s}.profile-now-wave i:nth-child(4){--profile-wave-height:24px;--profile-wave-delay:-.62s}.profile-now-wave i:nth-child(5){--profile-wave-height:11px;--profile-wave-delay:-.36s}
.profile-now-open{position:relative;z-index:1;display:grid;place-items:center;width:36px;height:36px;flex:0 0 36px;border:1px solid rgba(255,255,255,.2);border-radius:50%;background:rgba(255,255,255,.12);color:#fff;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);transition:transform .2s,background .2s}
.profile-now-open:hover{transform:translate(2px,-2px);background:rgba(255,255,255,.22)}.profile-now-open svg{width:16px;height:16px}
.profile-section .search-results-grid{gap:9px!important}.profile-section .entity-card{border-radius:14px!important;padding:7px!important;transition:transform .22s ease,background .22s ease,border-color .22s ease!important}.profile-section .entity-card:hover{transform:translateY(-3px)!important}.profile-section .entity-art{border-radius:12px!important}.profile-section .artist-profile-art{border-radius:50%!important;overflow:hidden!important}
@keyframes sonicProfileDrift{from{transform:scale(1.04) translate3d(-.5%,0,0)}to{transform:scale(1.13) translate3d(.7%,-.4%,0)}}
@keyframes sonicProfileRise{from{opacity:0;transform:translateY(9px)}to{opacity:1;transform:translateY(0)}}
@keyframes sonicProfileWave{from{transform:scaleY(.48);opacity:.56}to{transform:scaleY(1);opacity:1}}
@media(max-width:900px){
  .profile-page{grid-template-columns:minmax(0,1fr)!important;row-gap:13px!important;padding:12px 0 28px!important}
  .profile-banner{grid-column:1!important;height:198px!important;border-radius:22px!important}
  .profile-header{grid-column:1!important;grid-template-columns:70px minmax(0,1fr)!important;gap:12px!important;margin:-48px 9px 0!important;padding:14px!important;border-radius:18px!important}
  .profile-avatar{width:70px!important;height:70px!important;flex-basis:70px!important}
  .profile-identity h1{font-size:clamp(22px,5vw,29px)!important}
  .profile-identity .eyebrow{font-size:8px!important;letter-spacing:1.45px!important}.profile-bio{font-size:10px!important;line-height:1.4!important}
  .profile-stats{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:6px!important}
  .profile-stats span{min-width:0!important;display:grid!important;gap:2px!important;justify-items:start!important;padding:7px 8px!important;white-space:normal!important;font-size:8px!important}.profile-stats strong{font-size:14px!important}
  .profile-controls{grid-column:1/-1!important;justify-content:flex-start!important;flex-direction:row!important;margin:0!important}
  .profile-section{grid-column:1!important;padding:15px!important;border-radius:17px!important}.profile-section:nth-of-type(n){grid-column:1!important}.profile-section:nth-of-type(1){margin:0!important}
  .profile-section:nth-of-type(2),.profile-section:nth-of-type(3){padding:14px!important}
  .profile-section:nth-of-type(2) .search-results-grid,.profile-section:nth-of-type(3) .search-results-grid{display:flex!important;gap:10px!important;overflow-x:auto!important;padding:2px 2px 8px!important;margin:10px -2px 0!important;scrollbar-width:none!important;scroll-snap-type:x mandatory!important}
  .profile-section:nth-of-type(2) .search-results-grid::-webkit-scrollbar,.profile-section:nth-of-type(3) .search-results-grid::-webkit-scrollbar{display:none}
  .profile-section:nth-of-type(2) .entity-card,.profile-section:nth-of-type(3) .entity-card{flex:0 0 116px!important;min-width:116px!important;scroll-snap-align:start!important;padding:6px!important}
  .profile-section:nth-of-type(3) .artist-profile-art{width:90px!important;height:90px!important;margin:0 auto}
  .profile-section:nth-of-type(2) .entity-art{width:100%!important;height:auto!important;aspect-ratio:1!important}
  .profile-now-card{min-height:86px!important;padding:10px!important;gap:10px!important}.profile-now-cover{width:60px!important;height:60px!important;flex-basis:60px!important}.profile-now-wave{gap:2px}
  .profile-section:nth-of-type(4),.profile-section:nth-of-type(5){padding:14px!important}
}
@media(max-width:480px){
  .profile-page{row-gap:11px!important;padding-top:7px!important}.profile-banner{height:164px!important;border-radius:18px!important}
  .profile-banner-copy{left:17px!important;width:68%!important;gap:7px!important}.profile-banner-copy>span{font-size:7px!important;letter-spacing:1.7px!important}
  .profile-banner-copy strong{font-size:23px!important;letter-spacing:-.7px!important}.profile-banner-copy small{font-size:9px!important;max-width:100%}
  .profile-banner-label{left:15px!important;bottom:12px!important;padding:6px 8px!important;font-size:7px!important}.profile-banner-orbit{right:-6%!important;width:130px!important;opacity:.7}
  .profile-header{grid-template-columns:58px minmax(0,1fr)!important;gap:9px!important;margin:-37px 6px 0!important;padding:12px!important}
  .profile-avatar{width:58px!important;height:58px!important;flex-basis:58px!important}
  .profile-identity h1{font-size:21px!important;margin:4px 0 2px!important}.profile-bio{font-size:9px!important}
  .profile-stats{gap:5px!important;margin-top:9px!important}.profile-stats span{padding:6px!important;font-size:7px!important}.profile-stats strong{font-size:13px!important}
  .profile-controls .filter-chip{min-height:33px!important;padding:0 10px!important;font-size:9px!important}
  .profile-section{padding:13px!important;border-radius:15px!important}.profile-section>h2,.profile-section .section-head h2{font-size:14px!important}
  .profile-now-card{min-height:76px!important;padding:8px!important}.profile-now-cover{width:49px!important;height:49px!important;flex-basis:49px!important}
  .profile-now-wave{display:none!important}.profile-now-open{width:31px;height:31px;flex-basis:31px}
  .profile-section:nth-of-type(2) .entity-card,.profile-section:nth-of-type(3) .entity-card{flex-basis:106px!important;min-width:106px!important}
  .profile-section:nth-of-type(3) .artist-profile-art{width:78px!important;height:78px!important}
}
@media(prefers-reduced-motion:reduce){.profile-banner-image,.profile-section,.profile-now-wave i{animation:none!important;transition:none!important}}
</style>


<style id="sonic-boom-profile-landscape-alignment-v2">
/* Fix tablet / phone landscape: later profile styling must not restore a two-column grid. */
@media (orientation:landscape) and (max-width:1100px) and (max-height:600px){
  .profile-page{
    display:grid!important;
    grid-template-columns:minmax(0,1fr)!important;
    grid-auto-flow:row!important;
    align-content:start!important;
    row-gap:10px!important;
    column-gap:0!important;
    width:100%!important;
    max-width:none!important;
    padding:8px 0 18px!important;
    margin:0!important;
  }
  .profile-banner,
  .profile-header,
  .profile-edit-panel,
  .profile-section,
  .profile-footnote{
    grid-column:1/-1!important;
    width:100%!important;
    min-width:0!important;
    margin:0!important;
  }
  .profile-banner{
    height:132px!important;
    min-height:132px!important;
    border-radius:16px!important;
  }
  .profile-banner-copy{
    left:20px!important;
    width:min(64%,620px)!important;
    gap:5px!important;
  }
  .profile-banner-copy strong{font-size:clamp(20px,3vw,29px)!important}
  .profile-banner-label{left:20px!important;bottom:10px!important}
  .profile-banner-orbit{right:8%!important;width:124px!important}
  .profile-header{
    display:grid!important;
    grid-template-columns:64px minmax(0,1fr) auto!important;
    grid-template-rows:auto!important;
    align-items:center!important;
    justify-items:stretch!important;
    gap:12px!important;
    padding:12px 14px!important;
    border-radius:15px!important;
  }
  .profile-avatar{
    grid-column:1!important;grid-row:1!important;
    width:64px!important;height:64px!important;
    min-width:64px!important;flex:0 0 64px!important;
    margin:0!important;
  }
  .profile-identity{
    display:block!important;
    grid-column:2!important;grid-row:1!important;
    width:100%!important;min-width:0!important;
    align-self:center!important;
    text-align:left!important;
  }
  .profile-identity .eyebrow,
  .profile-identity h1,
  .profile-identity .profile-handle,
  .profile-identity .profile-bio{
    display:block!important;
    width:100%!important;
    max-width:none!important;
    text-align:left!important;
    overflow-wrap:normal!important;
    word-break:normal!important;
  }
  .profile-identity h1{
    margin:3px 0!important;
    font-size:clamp(20px,2.4vw,27px)!important;
    line-height:1.08!important;
    white-space:nowrap!important;
  }
  .profile-handle{margin:0 0 4px!important;font-size:10px!important;line-height:1.2!important}
  .profile-bio{
    margin:0!important;
    font-size:10px!important;
    line-height:1.35!important;
    white-space:normal!important;
  }
  .profile-stats{
    display:flex!important;
    align-items:center!important;
    justify-content:flex-start!important;
    flex-wrap:wrap!important;
    gap:5px!important;
    width:100%!important;
    margin:7px 0 0!important;
  }
  .profile-stats span{
    display:inline-flex!important;
    align-items:center!important;
    gap:5px!important;
    min-width:0!important;
    min-height:25px!important;
    padding:4px 7px!important;
    white-space:nowrap!important;
    font-size:9px!important;
  }
  .profile-stats strong{font-size:11px!important}
  .profile-controls{
    display:flex!important;
    grid-column:3!important;grid-row:1!important;
    align-self:center!important;
    justify-content:flex-end!important;
    align-items:center!important;
    flex-direction:row!important;
    flex-wrap:nowrap!important;
    gap:6px!important;
    width:auto!important;
    min-width:0!important;
    margin:0!important;
    padding:0!important;
  }
  .profile-controls .filter-chip{
    display:inline-flex!important;
    align-items:center!important;
    justify-content:center!important;
    min-height:34px!important;
    padding:0 9px!important;
    margin:0!important;
    white-space:nowrap!important;
    font-size:9px!important;
  }
  .profile-section:nth-of-type(n){
    grid-column:1/-1!important;
    width:100%!important;
    margin:0!important;
    padding:12px 14px!important;
    min-width:0!important;
  }
  .profile-section>h2,
  .profile-section .section-head h2{
    margin:0!important;
    line-height:1.25!important;
  }
  .profile-section .section-note,
  .profile-section .section-head p{margin:3px 0 7px!important}
  .profile-section .search-results-grid{
    grid-template-columns:repeat(auto-fill,minmax(112px,1fr))!important;
    gap:8px!important;
    margin:7px 0 0!important;
  }
  .profile-section .entity-card{min-width:0!important;padding:5px!important}
  .profile-section .entity-art,
  .profile-section .artist-profile-art{
    width:100%!important;height:auto!important;
    aspect-ratio:1!important;
  }
  .profile-now-card{margin-top:7px!important;min-height:72px!important}
  .profile-now-cover{width:52px!important;height:52px!important;flex-basis:52px!important}
  .profile-edit-panel{margin:0!important}
  .profile-footnote{padding:8px 2px 0!important}
}
</style>

  <style id="sonic-boom-cinematic-now-playing">
    /* Cinematic Now Playing: artwork-led, balanced, responsive. Existing playback controls and IDs remain wired. */
    #nowPlaying{isolation:isolate}
    #nowPlaying .np-bg{z-index:0;overflow:hidden;isolation:isolate;background:
      radial-gradient(ellipse at 50% 25%,color-mix(in srgb,var(--accent) 13%,transparent),transparent 54%),
      var(--bg)}
    #nowPlaying .np-bg::before{content:"";position:absolute;inset:-5%;z-index:0;
      background-image:var(--np-artwork,none);background-position:center;background-size:cover;
      opacity:.22;filter:blur(48px) saturate(1.35);transform:scale(1.08);
      transition:opacity .55s ease,filter .55s ease}
    #nowPlaying .np-bg::after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;
      background:linear-gradient(180deg,color-mix(in srgb,var(--bg) 28%,transparent),color-mix(in srgb,var(--bg) 72%,transparent) 58%,var(--bg)),
      radial-gradient(ellipse at 18% 42%,color-mix(in srgb,var(--accent2) 11%,transparent),transparent 52%),
      radial-gradient(ellipse at 88% 76%,color-mix(in srgb,var(--accent3) 10%,transparent),transparent 46%)}
    #nowPlaying .np-top{z-index:4;border-bottom:1px solid var(--line);background:color-mix(in srgb,var(--bg) 72%,transparent);
      backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px)}
    #nowPlaying .np-top .brand{gap:10px}
    #nowPlaying .np-top .brand-name{font-size:17px;letter-spacing:1.8px}
    #nowPlaying .np-top-label{font-size:9px;letter-spacing:2.2px;font-weight:850}
    #nowPlaying .np-layout.np-cinematic-layout{position:relative;z-index:2;display:grid;
      grid-template-columns:minmax(270px,.88fr) minmax(360px,1fr);align-items:center;
      width:min(1160px,100%);max-width:1160px;gap:clamp(34px,6vw,78px);
      margin:clamp(22px,4vh,48px) auto 58px;padding:0 clamp(20px,3vw,34px);
      border:0;border-radius:0;background:transparent;box-shadow:none}
    #nowPlaying .np-art-wrap{width:100%;max-width:470px;margin:auto;isolation:isolate}
    #nowPlaying .np-art-wrap::before{inset:9% -8%;z-index:-1;
      background:radial-gradient(ellipse,color-mix(in srgb,var(--accent) 34%,transparent),color-mix(in srgb,var(--accent3) 15%,transparent) 46%,transparent 72%);
      filter:blur(36px);opacity:.92}
    #nowPlaying .np-art{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:26px;
      border:1px solid color-mix(in srgb,var(--text) 12%,transparent);
      box-shadow:0 34px 95px rgba(0,0,0,.28),0 0 0 1px rgba(255,255,255,.08) inset;
      transition:box-shadow .35s ease,transform .45s cubic-bezier(.2,.7,.2,1)}
    #nowPlaying.is-playing .np-art{box-shadow:0 38px 105px rgba(0,0,0,.32),0 0 42px color-mix(in srgb,var(--accent) 17%,transparent)}
    #nowPlaying .np-info{width:100%;min-width:0}
    #nowPlaying .np-kicker{font-size:10px;font-weight:850;letter-spacing:2.25px;color:var(--accent)}
    #nowPlaying .np-title{font-size:clamp(32px,4.1vw,54px);line-height:1.04;letter-spacing:-1.8px;
      font-weight:900;margin:13px 0 9px;color:var(--text);overflow-wrap:anywhere}
    #nowPlaying .np-artist{font-size:14px;line-height:1.5;color:var(--muted);font-weight:650}
    #nowPlaying .np-album{font-size:12px;line-height:1.5;color:var(--soft);margin-top:5px}
    #nowPlaying .np-lyrics-button{display:flex;align-items:center;gap:11px;width:min(100%,310px);min-height:53px;
      margin:19px 0 0;padding:9px 12px;border:1px solid var(--glass-border);border-radius:15px;
      background:var(--glass-bg);color:var(--text);text-align:left;
      box-shadow:0 8px 26px rgba(0,0,0,.055),inset 0 1px 0 var(--glass-highlight);
      backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)}
    #nowPlaying .np-lyrics-button>svg{width:19px;height:19px;flex:0 0 auto;color:var(--accent)}
    #nowPlaying .np-lyrics-copy{display:grid;gap:3px;min-width:0;flex:1}
    #nowPlaying .np-lyrics-copy strong{font-size:12px;font-weight:850;line-height:1.2}
    #nowPlaying .np-lyrics-copy small{margin:0;font-size:8px;letter-spacing:1px;color:var(--muted);font-weight:750}
    #nowPlaying .np-lyrics-status{display:inline-flex;align-items:center;justify-content:center;min-width:55px;min-height:23px;
      padding:3px 7px;border-radius:999px;background:color-mix(in srgb,var(--accent) 13%,transparent);
      color:var(--accent);font-size:8px;font-weight:900;letter-spacing:.65px;white-space:nowrap}
    #nowPlaying .np-lyrics-status[data-mode="synced"]{background:rgba(38,138,91,.13);color:#218252}
    #nowPlaying .np-lyrics-status[data-mode="loading"]{background:color-mix(in srgb,var(--accent2) 16%,transparent)}
    #nowPlaying .np-lyrics-button:disabled{opacity:.62}
    #nowPlaying .np-controls{margin-top:23px}
    #nowPlaying .np-timeline-card{margin:0;padding:14px 15px 10px;border:1px solid var(--glass-border);
      border-radius:17px;background:var(--glass-bg);
      box-shadow:0 12px 32px rgba(0,0,0,.06),inset 0 1px 0 var(--glass-highlight);
      backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
    #nowPlaying .np-timeline-head{margin:0 1px 5px;display:flex;align-items:center;justify-content:space-between;gap:10px}
    #nowPlaying .np-timeline-head>span:first-child{font-size:9px;font-weight:900;letter-spacing:1.6px;color:var(--muted)}
    #nowPlaying .np-timeline-hint{font-size:8px;font-weight:800;letter-spacing:.8px;color:var(--soft)}
    #nowPlaying .np-progress{display:flex;align-items:center;gap:10px;min-width:0}
    #nowPlaying .np-progress>span{min-width:32px;text-align:center;font-size:10px;font-weight:750;color:var(--muted);font-variant-numeric:tabular-nums}
    #nowPlaying .np-progress .timeline-control{height:45px}
    #nowPlaying .np-control-row{display:flex;align-items:center;justify-content:space-between;gap:clamp(8px,2vw,18px);
      margin:17px 5px 20px}
    #nowPlaying .np-control-row .control-btn{position:relative;display:grid;place-items:center;width:43px;height:43px;flex:0 0 auto;
      border:1px solid var(--glass-border);border-radius:50%;background:var(--glass-bg);color:var(--text);
      box-shadow:0 6px 20px rgba(0,0,0,.045);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
      transition:transform .18s ease,background .18s ease,border-color .18s ease,color .18s ease}
    #nowPlaying .np-control-row .control-btn:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--accent) 42%,var(--glass-border))}
    #nowPlaying .np-control-row .control-btn svg{width:19px;height:19px}
    #nowPlaying .np-control-row .control-btn.active{color:var(--accent)}
    #nowPlaying .np-control-row .control-btn.play{width:59px;height:59px;background:linear-gradient(145deg,var(--accent),var(--accent2));
      border:0;color:#fff;box-shadow:0 10px 30px color-mix(in srgb,var(--accent) 28%,transparent)}
    #nowPlaying .np-control-row .control-btn.play svg{width:23px;height:23px;fill:currentColor}
    #nowPlaying .np-settings-heading{margin:3px 0 9px;padding:0 2px;color:var(--muted);
      font-size:9px;font-weight:900;letter-spacing:1.75px}
    #nowPlaying .np-bottom-tools{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;
      margin:0;padding:0;border:0;background:transparent}
    #nowPlaying .np-setting-tile{display:flex;align-items:center;justify-content:center;gap:7px;min-width:0;min-height:50px;
      padding:8px 9px;border:1px solid var(--glass-border);border-radius:13px;background:var(--glass-bg);
      color:var(--text);font-size:10px;font-weight:750;text-align:center;
      box-shadow:0 6px 20px rgba(0,0,0,.035),inset 0 1px 0 var(--glass-highlight);
      backdrop-filter:blur(15px);-webkit-backdrop-filter:blur(15px);
      transition:transform .18s ease,border-color .18s ease,background .18s ease}
    #nowPlaying .np-setting-tile:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--accent) 40%,var(--glass-border))}
    #nowPlaying .np-setting-tile>svg{width:15px;height:15px;flex:0 0 auto;color:var(--accent)}
    #nowPlaying .np-select-tile{display:flex;flex-direction:column;align-items:stretch;justify-content:center;gap:4px;padding:7px 8px}
    #nowPlaying .np-setting-top{display:flex;align-items:center;justify-content:center;gap:5px;min-width:0;line-height:1}
    #nowPlaying .np-setting-top svg{width:13px;height:13px;flex:0 0 auto;color:var(--accent)}
    #nowPlaying .np-setting-top span{font-size:9px;font-weight:800;color:var(--muted)}
    #nowPlaying .np-select-tile select{display:block;width:100%;min-width:0;height:19px;padding:0 2px;border:0;outline:0;
      background:transparent;color:var(--text);font-size:10px;font-weight:750;text-align:center;text-align-last:center;cursor:pointer}
    #nowPlaying .np-select-tile select option{background:var(--panel);color:var(--text)}
    /* Apple Music-inspired player settings layout */
    #nowPlaying .np-settings-section{margin-top:2px;padding-top:2px}
    #nowPlaying .np-settings-heading{margin:0 0 11px;padding:0 2px;color:var(--muted);font-size:9px;font-weight:900;letter-spacing:1.75px}
    #nowPlaying .np-settings-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin-bottom:10px}
    #nowPlaying .np-setting-action{min-height:54px;display:flex;align-items:center;justify-content:center;gap:9px;padding:10px 12px;border:1px solid var(--glass-border);border-radius:15px;background:var(--glass-bg);color:var(--text);font-size:11px;font-weight:750;box-shadow:0 7px 22px rgba(0,0,0,.035),inset 0 1px 0 var(--glass-highlight);backdrop-filter:blur(15px);-webkit-backdrop-filter:blur(15px);transition:background .18s ease,border-color .18s ease,transform .18s ease}
    #nowPlaying .np-setting-action:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--accent) 42%,var(--glass-border));background:color-mix(in srgb,var(--accent) 8%,var(--glass-bg))}
    #nowPlaying .np-setting-action svg{width:16px;height:16px;color:var(--accent);flex:0 0 auto}
    #nowPlaying .np-settings-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
    #nowPlaying .np-setting-row{min-width:0;min-height:54px;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border:1px solid var(--glass-border);border-radius:14px;background:var(--glass-bg);box-shadow:inset 0 1px 0 var(--glass-highlight);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
    #nowPlaying .np-setting-row-label{display:flex;align-items:center;gap:9px;min-width:0;color:var(--muted);font-size:11px;font-weight:700;white-space:nowrap}
    #nowPlaying .np-setting-row-label svg{width:15px;height:15px;flex:0 0 auto;color:var(--accent)}
    #nowPlaying .np-setting-row select{width:auto;max-width:56%;min-width:0;height:30px;padding:0 19px 0 8px;border:0;border-radius:8px;background:color-mix(in srgb,var(--surface) 78%,transparent);color:var(--text);font-size:11px;font-weight:800;text-align:right;text-align-last:right;cursor:pointer}
    #nowPlaying .np-setting-row select option{background:var(--panel);color:var(--text)}
    #nowPlaying .np-lyrics-status{font-size:8px}
    #nowPlaying .np-timeline-hint{font-size:8px;color:var(--soft);letter-spacing:.55px}
    body[data-theme="light"] #nowPlaying .np-setting-action,body[data-theme="light"] #nowPlaying .np-setting-row{background:rgba(255,255,255,.72);border-color:rgba(45,32,68,.10)}
    @media(max-width:900px){#nowPlaying .np-settings-list{grid-template-columns:repeat(2,minmax(0,1fr))}}
    @media(max-width:760px){
      #nowPlaying .np-settings-section{margin-top:0}
      #nowPlaying .np-settings-heading{margin-bottom:9px}
      #nowPlaying .np-settings-actions{gap:7px;margin-bottom:8px}
      #nowPlaying .np-setting-action{min-height:49px;gap:7px;padding:9px 6px;border-radius:13px;font-size:10px}
      #nowPlaying .np-setting-action svg{width:15px;height:15px}
      #nowPlaying .np-settings-list{grid-template-columns:1fr;gap:7px}
      #nowPlaying .np-setting-row{min-height:49px;padding:8px 12px;border-radius:12px}
      #nowPlaying .np-setting-row-label{font-size:11px}
      #nowPlaying .np-setting-row select{height:29px;max-width:58%;font-size:11px}
    }
    body[data-theme="light"] #nowPlaying .np-bg::before{opacity:.17;filter:blur(50px) saturate(1.2)}
    body[data-theme="light"] #nowPlaying .np-art{box-shadow:0 26px 70px rgba(39,29,58,.16),0 0 0 1px rgba(255,255,255,.8) inset}
    body[data-theme="light"] #nowPlaying .np-setting-tile{background:rgba(255,255,255,.67);border-color:rgba(45,32,68,.10)}
    @media(max-width:900px){
      #nowPlaying .np-layout.np-cinematic-layout{grid-template-columns:minmax(220px,.78fr) minmax(320px,1fr);gap:26px;padding:0 22px}
      #nowPlaying .np-art-wrap{max-width:390px}
      #nowPlaying .np-title{font-size:clamp(29px,4vw,43px)}
      #nowPlaying .np-bottom-tools{grid-template-columns:repeat(3,minmax(0,1fr))}
    }
    @media(max-width:760px){
      #nowPlaying .np-top{height:60px;padding:9px 15px}
      #nowPlaying .np-top .brand-name{font-size:14px}
      #nowPlaying .np-layout.np-cinematic-layout{display:flex;flex-direction:column;align-items:stretch;gap:0;
        width:100%;max-width:520px;margin:6px auto 24px;padding:0 20px}
      #nowPlaying .np-art-wrap{width:min(64vw,270px);max-width:270px;margin:6px auto 18px}
      #nowPlaying .np-art{border-radius:21px}
      #nowPlaying .np-info{text-align:left}
      #nowPlaying .np-title{font-size:clamp(27px,7.2vw,34px);line-height:1.08;letter-spacing:-.9px;margin:8px 0 6px}
      #nowPlaying .np-artist{font-size:13px}
      #nowPlaying .np-album{font-size:11px;margin-top:4px}
      #nowPlaying .np-lyrics-button{width:100%;min-height:50px;margin-top:14px}
      #nowPlaying .np-controls{margin-top:16px}
      #nowPlaying .np-timeline-card{padding:11px 11px 8px;border-radius:14px}
      #nowPlaying .np-progress{gap:7px}
      #nowPlaying .np-progress>span{min-width:29px;font-size:9px}
      #nowPlaying .np-progress .timeline-control{height:38px}
      #nowPlaying .np-control-row{gap:7px;margin:13px 3px 16px}
      #nowPlaying .np-control-row .control-btn{width:38px;height:38px}
      #nowPlaying .np-control-row .control-btn svg{width:17px;height:17px}
      #nowPlaying .np-control-row .control-btn.play{width:51px;height:51px}
      #nowPlaying .np-control-row .control-btn.play svg{width:20px;height:20px}
      #nowPlaying .np-settings-heading{margin-bottom:8px}
      #nowPlaying .np-bottom-tools{grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
      #nowPlaying .np-setting-tile{min-height:47px;padding:7px 6px;gap:5px;font-size:10px}
      #nowPlaying .np-select-tile{min-height:51px;padding:6px 5px}
      #nowPlaying .np-setting-top span{font-size:8px}
      #nowPlaying .np-select-tile select{font-size:9px}
    }
    @media(max-width:380px){
      #nowPlaying .np-layout.np-cinematic-layout{padding-left:15px;padding-right:15px}
      #nowPlaying .np-art-wrap{width:min(59vw,226px)}
      #nowPlaying .np-bottom-tools{gap:6px}
      #nowPlaying .np-setting-tile{font-size:9px}
    }
    @media(max-width:900px) and (orientation:landscape) and (max-height:600px){
      #nowPlaying .np-layout.np-cinematic-layout{display:grid;flex-direction:initial;align-items:center;grid-template-columns:175px minmax(0,1fr);gap:24px;max-width:900px;margin:0 auto 18px;padding:0 24px}
      #nowPlaying .np-art-wrap{max-width:175px}
      #nowPlaying .np-title{font-size:clamp(25px,4vw,34px)}
      #nowPlaying .np-controls{margin-top:13px}
      #nowPlaying .np-control-row{margin:10px 3px}
      #nowPlaying .np-control-row .control-btn{width:34px;height:34px}
      #nowPlaying .np-control-row .control-btn.play{width:44px;height:44px}
      #nowPlaying .np-setting-tile{min-height:40px;padding:5px}
      #nowPlaying .np-bottom-tools{grid-template-columns:repeat(4,minmax(0,1fr))}
    }
    @media(prefers-reduced-motion:reduce){
      #nowPlaying .np-art,#nowPlaying .np-control-row .control-btn,#nowPlaying .np-setting-tile{transition:none!important}
      #nowPlaying .np-control-row .control-btn:hover,#nowPlaying .np-setting-tile:hover{transform:none!important}
    }
  </style>

  <style id="sonic-boom-intelligent-dynamic-background">
    @property --np-bg-c1{syntax:"<color>";inherits:true;initial-value:#705bc4}
    @property --np-bg-c2{syntax:"<color>";inherits:true;initial-value:#bd7197}
    @property --np-bg-c3{syntax:"<color>";inherits:true;initial-value:#438f97}
    #nowPlaying .np-bg{
      --np-bg-c1:#705bc4;--np-bg-c2:#bd7197;--np-bg-c3:#438f97;
      background:
        radial-gradient(ellipse at 50% 28%,color-mix(in srgb,var(--np-bg-c1) 20%,transparent),transparent 58%),
        var(--bg);
      transition:background-color 1.2s ease;
    }
    #nowPlaying .np-ambient-orb{
      position:absolute;z-index:1;display:block;width:58vw;height:58vw;max-width:900px;max-height:900px;
      border-radius:50%;pointer-events:none;will-change:transform,opacity;opacity:.46;
      filter:blur(76px) saturate(1.35);mix-blend-mode:screen;
      transition:opacity 1.5s ease,filter 1.5s ease;
    }
    #nowPlaying .np-ambient-orb-a{
      left:-21%;top:-24%;
      background:radial-gradient(circle at 48% 48%,var(--np-bg-c1) 0%,color-mix(in srgb,var(--np-bg-c1) 58%,transparent) 34%,transparent 70%);
      animation:np-ambient-drift-a 21s ease-in-out infinite alternate;
    }
    #nowPlaying .np-ambient-orb-b{
      right:-22%;bottom:-31%;width:64vw;height:64vw;
      background:radial-gradient(circle at 48% 48%,var(--np-bg-c2) 0%,color-mix(in srgb,var(--np-bg-c2) 56%,transparent) 36%,transparent 72%);
      animation:np-ambient-drift-b 25s ease-in-out infinite alternate;
    }
    #nowPlaying .np-ambient-orb-c{
      left:34%;top:28%;width:42vw;height:42vw;opacity:.30;
      background:radial-gradient(circle at 48% 48%,var(--np-bg-c3) 0%,color-mix(in srgb,var(--np-bg-c3) 48%,transparent) 35%,transparent 72%);
      animation:np-ambient-drift-c 28s ease-in-out infinite alternate;
    }
    #nowPlaying .np-bg::before{transition:opacity 1.2s ease,filter 1.2s ease,transform 1.8s ease}
    #nowPlaying .np-bg::after{z-index:2}
    body[data-theme="dark"] #nowPlaying .np-ambient-orb{opacity:.48;mix-blend-mode:screen;filter:blur(76px) saturate(1.45)}
    body[data-theme="light"] #nowPlaying .np-ambient-orb{opacity:.30;mix-blend-mode:multiply;filter:blur(88px) saturate(1.12)}
    body[data-theme="light"] #nowPlaying .np-bg::after{
      background:
        linear-gradient(180deg,color-mix(in srgb,var(--bg) 18%,transparent),color-mix(in srgb,var(--bg) 57%,transparent) 58%,var(--bg)),
        radial-gradient(ellipse at 18% 42%,color-mix(in srgb,var(--np-bg-c1) 10%,transparent),transparent 52%),
        radial-gradient(ellipse at 88% 76%,color-mix(in srgb,var(--np-bg-c2) 9%,transparent),transparent 46%);
    }
    @keyframes np-ambient-drift-a{0%{transform:translate3d(0,0,0) scale(.92)}100%{transform:translate3d(11vw,8vh,0) scale(1.12)}}
    @keyframes np-ambient-drift-b{0%{transform:translate3d(0,0,0) scale(1.04)}100%{transform:translate3d(-12vw,-9vh,0) scale(.88)}}
    @keyframes np-ambient-drift-c{0%{transform:translate3d(-5vw,2vh,0) scale(.90)}100%{transform:translate3d(8vw,-7vh,0) scale(1.13)}}
    @media(max-width:760px){
      #nowPlaying .np-ambient-orb{width:86vw;height:86vw;filter:blur(62px)}
      #nowPlaying .np-ambient-orb-b{width:92vw;height:92vw}
      #nowPlaying .np-ambient-orb-c{width:64vw;height:64vw}
    }
    @media(prefers-reduced-motion:reduce){
      #nowPlaying .np-ambient-orb{animation:none!important;transition:none!important}
      #nowPlaying .np-bg::before{transition:none!important}
    }
  </style>

  <style id="sonic-boom-premium-interactions">
    #playerDock .dock-track,#nowPlaying .np-art,#nowPlaying .np-top{touch-action:pan-y;-webkit-user-select:none;user-select:none}
    #nowPlaying .np-art{-webkit-user-drag:none}
    #nowPlaying .lyric-line[aria-current="true"]{outline:0}
    @media(prefers-reduced-motion:reduce){#nowPlaying .lyric-line{transition:none!important}}
  </style>
  <style id="sonic-boom-swipe-navigation">
    #nowPlaying .np-layout,#nowPlaying .np-info{touch-action:pan-y}
    #nowPlaying .np-swipe-hint{display:none;align-items:center;justify-content:center;gap:7px;margin:12px auto 0;color:var(--muted);font-size:9px;font-weight:800;letter-spacing:1.35px;opacity:.78;pointer-events:none}
    #nowPlaying .np-swipe-hint svg{width:13px;height:13px;opacity:.68}
    @media(hover:none) and (pointer:coarse){
      #nowPlaying .np-swipe-hint{display:flex}
    }
    @media(prefers-reduced-motion:reduce){
      #nowPlaying .np-swipe-hint{transition:none}
    }
  </style>

  <style id="sonic-boom-apple-player-settings">
    /* A calmer, Apple Music-inspired settings sheet: quick actions above one joined list. */
    #nowPlaying .np-settings-section{margin-top:22px;padding:0}
    #nowPlaying .np-settings-heading-row{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 2px 12px}
    #nowPlaying .np-settings-heading{margin:0;padding:0;color:var(--text);font-size:10px;font-weight:850;letter-spacing:1.55px}
    #nowPlaying .np-settings-caption{color:var(--soft);font-size:8px;font-weight:750;letter-spacing:1.2px;white-space:nowrap}
    #nowPlaying .np-settings-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin:0 0 12px}
    #nowPlaying .np-setting-action{min-width:0;min-height:75px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;padding:7px 4px;border:0;border-radius:15px;background:transparent;color:var(--muted);font-size:10px;font-weight:700;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none;transition:background .18s ease,color .18s ease,transform .18s ease}
    #nowPlaying .np-setting-action>svg,#nowPlaying .np-setting-action>span:first-child{width:40px;height:40px;display:grid;place-items:center;border-radius:50%;background:color-mix(in srgb,var(--accent) 13%,var(--panel2));color:var(--accent);font-size:19px;line-height:40px}
    #nowPlaying .np-setting-action>svg{padding:11px}
    #nowPlaying .np-setting-action>span:last-child{font-size:10px;line-height:1.2;font-weight:750;color:var(--muted)}
    #nowPlaying .np-setting-action:hover{background:color-mix(in srgb,var(--accent) 6%,transparent);transform:translateY(-1px)}
    #nowPlaying .np-setting-action[aria-pressed="true"]>span:first-child{background:color-mix(in srgb,var(--accent) 22%,var(--panel2));color:var(--accent)}
    #nowPlaying .np-setting-action[aria-pressed="true"]>span:last-child{color:var(--accent)}
    #nowPlaying .np-settings-card{overflow:hidden;border:1px solid var(--glass-border);border-radius:18px;background:linear-gradient(145deg,color-mix(in srgb,var(--glass-bg) 94%,var(--panel)),color-mix(in srgb,var(--panel) 90%,transparent));box-shadow:0 10px 28px rgba(0,0,0,.055),inset 0 1px 0 var(--glass-highlight);backdrop-filter:blur(18px) saturate(140%);-webkit-backdrop-filter:blur(18px) saturate(140%)}
    #nowPlaying .np-settings-list{display:grid;grid-template-columns:1fr;gap:0}
    #nowPlaying .np-setting-row{position:relative;display:grid;grid-template-columns:34px minmax(0,1fr) auto;align-items:center;gap:11px;min-width:0;min-height:67px;padding:10px 14px;border:0;border-radius:0;background:transparent;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none}
    #nowPlaying .np-setting-row+.np-setting-row:before{content:"";position:absolute;top:0;left:59px;right:14px;height:1px;background:var(--line)}
    #nowPlaying .np-setting-row-icon{width:32px;height:32px;display:grid;place-items:center;border-radius:10px;background:color-mix(in srgb,var(--accent) 11%,var(--panel2));color:var(--accent)}
    #nowPlaying .np-setting-row-icon svg{width:16px;height:16px;stroke-width:1.8}
    #nowPlaying .np-setting-row-copy{display:grid;gap:4px;min-width:0}
    #nowPlaying .np-setting-row-copy strong{overflow:hidden;color:var(--text);font-size:11px;font-weight:760;line-height:1.2;text-overflow:ellipsis;white-space:nowrap}
    #nowPlaying .np-setting-row-copy small{overflow:hidden;color:var(--soft);font-size:9px;font-weight:500;line-height:1.2;text-overflow:ellipsis;white-space:nowrap}
    #nowPlaying .np-setting-value{position:relative;display:flex;align-items:center;min-width:0;padding-right:13px}
    #nowPlaying .np-setting-value:after{content:"";position:absolute;right:1px;top:50%;width:6px;height:6px;border-top:1.5px solid var(--soft);border-right:1.5px solid var(--soft);transform:translateY(-65%) rotate(45deg);pointer-events:none}
    #nowPlaying .np-setting-value select{appearance:none;-webkit-appearance:none;max-width:128px;min-width:0;height:34px;padding:0 5px 0 9px;border:0;border-radius:8px;outline:0;background:transparent;color:var(--text);font-size:10px;font-weight:750;text-align:right;text-align-last:right;cursor:pointer}
    #nowPlaying .np-setting-value select option{background:var(--panel);color:var(--text)}
    #nowPlaying .np-lyrics-status{padding:4px 8px;border:1px solid color-mix(in srgb,var(--accent) 24%,transparent);border-radius:999px;background:color-mix(in srgb,var(--accent) 10%,transparent);color:var(--accent);font-size:8px;font-weight:850;letter-spacing:.8px}
    #nowPlaying .np-timeline-card{border-color:var(--glass-border);background:linear-gradient(145deg,color-mix(in srgb,var(--glass-bg) 94%,var(--panel)),color-mix(in srgb,var(--panel) 90%,transparent));box-shadow:inset 0 1px 0 var(--glass-highlight)}
    body[data-theme="light"] #nowPlaying .np-settings-card{background:rgba(255,255,255,.78);border-color:rgba(45,32,68,.10);box-shadow:0 10px 28px rgba(52,35,76,.07),inset 0 1px 0 rgba(255,255,255,.8)}
    body[data-theme="light"] #nowPlaying .np-setting-row+.np-setting-row:before{background:rgba(36,24,55,.09)}
    @media(max-width:760px){
      #nowPlaying .np-settings-section{margin-top:18px}
      #nowPlaying .np-settings-heading-row{margin-bottom:9px}
      #nowPlaying .np-settings-actions{gap:3px;margin-bottom:9px}
      #nowPlaying .np-setting-action{min-height:68px;gap:6px;border-radius:13px;font-size:9px}
      #nowPlaying .np-setting-action>svg,#nowPlaying .np-setting-action>span:first-child{width:37px;height:37px;line-height:37px}
      #nowPlaying .np-setting-action>svg{padding:10px}
      #nowPlaying .np-setting-action>span:last-child{font-size:9px}
      #nowPlaying .np-setting-row{grid-template-columns:32px minmax(0,1fr) auto;min-height:64px;gap:9px;padding:9px 11px}
      #nowPlaying .np-setting-row+.np-setting-row:before{left:52px;right:11px}
      #nowPlaying .np-setting-row-icon{width:30px;height:30px;border-radius:9px}
      #nowPlaying .np-setting-row-copy strong{font-size:10px}
      #nowPlaying .np-setting-row-copy small{font-size:8px}
      #nowPlaying .np-setting-value select{max-width:112px;height:32px;font-size:10px}
    }
    @media(max-width:360px){
      #nowPlaying .np-setting-row{grid-template-columns:29px minmax(0,1fr) auto;gap:7px;padding-left:9px;padding-right:9px}
      #nowPlaying .np-setting-row+.np-setting-row:before{left:45px;right:9px}
      #nowPlaying .np-setting-value select{max-width:98px;font-size:9px}
    }
  </style>
  <style id="sonic-boom-performance-polish">
    /* Keep the visualizer motion on the compositor instead of recalculating bar layout. */
    .visualizer i{height:38px;transform:scaleY(.18);transform-origin:center;will-change:transform}
    @keyframes wave{from{transform:scaleY(.18)}to{transform:scaleY(1)}}
    @media(max-width:760px){
      /* Lighter blur layers help mid-range Android phones keep scrolling and playback UI fluid. */
      .topbar,.player-dock{
        -webkit-backdrop-filter:blur(12px)!important;
        backdrop-filter:blur(12px)!important;
      }
      #nowPlaying .np-ambient-orb{
        filter:blur(34px) saturate(1.1)!important;
        mix-blend-mode:normal!important;
        opacity:.28!important;
      }
      #nowPlaying .np-ambient-orb-c{display:none!important}
    }
    @media(prefers-reduced-motion:reduce){
      .visualizer i{animation:none!important;transform:scaleY(.45)!important}
      #nowPlaying .np-ambient-orb{animation:none!important}
    }
  </style>
  <style id="sonic-boom-profile-clean-layout">
    /* My Profile now opens directly on the identity card, without the song banner or removed sections. */
    .profile-page{grid-template-columns:minmax(0,1fr)!important;row-gap:16px!important}
    .profile-page>.profile-header,.profile-page>.profile-edit-panel,
    .profile-page>.profile-section,.profile-page>.profile-footnote{
      grid-column:1/-1!important;width:100%!important;min-width:0!important;
    }
    .profile-page>.profile-header{margin:0!important}
  </style>
<style id="sonic-boom-pure-typography-home">
/* Pure Typography home: spacious editorial type, one quiet sound signature. */
.home-dashboard{width:100%;max-width:1180px;margin:0 auto}
.hero.hero-home.hero-typography{
  position:relative;display:flex!important;flex-direction:column;align-items:stretch;justify-content:center;
  grid-template-columns:1fr!important;gap:0!important;width:100%;min-height:clamp(370px,46vh,470px);
  margin:0;padding:clamp(32px,5.2vw,70px) clamp(4px,2vw,24px) 42px;
  overflow:visible;border:0!important;border-bottom:1px solid var(--line)!important;border-radius:0!important;
  background:transparent!important;box-shadow:none!important;color:var(--text)!important;isolation:auto;
}
.hero.hero-home.hero-typography:before,.hero.hero-home.hero-typography:after{content:none!important;display:none!important}
.type-hero-kicker{
  display:flex;align-items:center;gap:9px;margin:0 0 clamp(35px,5vh,54px);
  color:var(--muted);font-size:10px;font-weight:750;letter-spacing:.19em;line-height:1.4;text-transform:uppercase;
}
.type-hero-kicker span{color:var(--accent);opacity:.8}
.hero.hero-home.hero-typography .hero-copy{
  position:relative;z-index:1;width:100%;max-width:100%;padding:0;margin:0;
}
.hero.hero-home.hero-typography .type-hero-title{
  display:block;margin:0 0 18px!important;padding:0;color:var(--text)!important;
  font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Segoe UI",sans-serif;
  font-size:clamp(4rem,9.4vw,8.25rem)!important;font-weight:790!important;
  line-height:.91!important;letter-spacing:-.088em!important;
}
.hero.hero-home.hero-typography .type-hero-title span,
.hero.hero-home.hero-typography .type-hero-title em{display:block;font-style:normal}
.hero.hero-home.hero-typography .type-hero-title span{color:var(--text)!important}
.hero.hero-home.hero-typography .type-hero-title em{margin-top:.055em;color:#7459C8!important}
[data-theme="dark"] .hero.hero-home.hero-typography .type-hero-title em{color:#B9A5FF!important}
.hero.hero-home.hero-typography .hero-copy>p{
  margin:0!important;color:var(--muted)!important;font-size:clamp(14px,1.35vw,17px)!important;
  font-weight:450;line-height:1.55;letter-spacing:-.015em;
}
.type-waveform{display:flex;align-items:center;width:152px;height:28px;margin:22px 0 2px;overflow:visible}
.type-waveform svg{display:block;width:152px;height:28px;overflow:visible}
.type-wave-bar{fill:#8B72DA;transform-box:fill-box;transform-origin:center;animation:typeWavePulse 1.18s ease-in-out infinite}
[data-theme="dark"] .type-wave-bar{fill:#B9A5FF}
.type-wave-bar:nth-child(3n){animation-delay:-.36s}
.type-wave-bar:nth-child(3n+1){animation-delay:-.72s}
.type-wave-bar:nth-child(4n){animation-delay:-.18s}
@keyframes typeWavePulse{0%,100%{transform:scaleY(.42);opacity:.48}50%{transform:scaleY(1);opacity:1}}
.hero.hero-home.hero-typography .type-hero-actions{
  display:flex;align-items:center;gap:24px;flex-wrap:wrap;margin:24px 0 0!important;
}
.hero.hero-home.hero-typography .type-play-button{
  min-height:46px;padding:0 21px!important;border:0!important;border-radius:999px!important;
  background:#7459C8!important;color:#fff!important;box-shadow:none!important;
  font-size:13px!important;font-weight:700!important;letter-spacing:-.01em;
}
.hero.hero-home.hero-typography .type-play-button svg{width:15px;height:15px;fill:currentColor}
.hero.hero-home.hero-typography .type-play-button:hover{background:#6046B2!important;transform:translateY(-1px)}
[data-theme="dark"] .hero.hero-home.hero-typography .type-play-button{background:#B9A5FF!important;color:#17131F!important}
[data-theme="dark"] .hero.hero-home.hero-typography .type-play-button:hover{background:#C9B8FF!important}
.hero.hero-home.hero-typography .type-explore-button{
  display:inline-flex;align-items:center;gap:8px;min-height:42px;padding:0!important;
  border:0!important;border-radius:0!important;background:transparent!important;
  color:var(--text)!important;font-size:13px!important;font-weight:650!important;
}
.hero.hero-home.hero-typography .type-explore-button svg{width:15px;height:15px;transition:transform .18s ease}
.hero.hero-home.hero-typography .type-explore-button:hover{background:transparent!important;color:var(--accent)!important}
.hero.hero-home.hero-typography .type-explore-button:hover svg{transform:translate(2px,-2px)}
.home-dashboard>.section{margin-top:42px}
.home-dashboard>.made-for-section{margin-top:35px}
.home-dashboard .section-head{align-items:end;margin-bottom:16px}
.home-dashboard .section-head h2{font-size:clamp(18px,1.8vw,22px);font-weight:760;letter-spacing:-.045em;color:var(--text)}
.home-dashboard .section-head p{font-size:12px;line-height:1.5;color:var(--muted)}
.home-dashboard .text-button{font-size:11px;font-weight:700;color:var(--accent-text)}
.home-dashboard .made-grid{gap:14px}
.home-dashboard .made-card{border-radius:15px;box-shadow:none}
.home-dashboard .song-row{border-radius:12px}
@media(max-width:900px){
  .hero.hero-home.hero-typography{min-height:370px;padding:38px 3px 34px}
  .type-hero-kicker{margin-bottom:42px;font-size:9px}
  .hero.hero-home.hero-typography .type-hero-title{font-size:clamp(3.65rem,10.2vw,6rem)!important}
  .home-dashboard>.section{margin-top:35px}
}
@media(max-width:540px){
  .hero.hero-home.hero-typography{min-height:365px;padding:31px 2px 30px}
  .type-hero-kicker{margin-bottom:39px;font-size:8px;letter-spacing:.16em}
  .hero.hero-home.hero-typography .type-hero-title{
    margin-bottom:16px!important;font-size:clamp(2.7rem,12.2vw,4rem)!important;
    letter-spacing:-.082em!important;line-height:.94!important;
  }
  .hero.hero-home.hero-typography .hero-copy>p{font-size:14px!important}
  .type-waveform{margin-top:19px}
  .hero.hero-home.hero-typography .type-hero-actions{gap:19px;margin-top:20px!important}
  .hero.hero-home.hero-typography .type-play-button{min-height:44px;padding:0 18px!important;font-size:12px!important}
  .hero.hero-home.hero-typography .type-explore-button{font-size:12px!important}
  .home-dashboard>.made-for-section{margin-top:29px}
  .home-dashboard>.section{margin-top:32px}
  .home-dashboard .section-head h2{font-size:18px}
  .home-dashboard .section-head p{font-size:11px}
  .home-dashboard .made-grid{gap:10px}
}
@media(max-width:360px){
  .hero.hero-home.hero-typography .type-hero-title{font-size:clamp(2.55rem,11.8vw,2.85rem)!important}
  .hero.hero-home.hero-typography .type-hero-actions{gap:15px}
}
@media(prefers-reduced-motion:reduce){
  .type-wave-bar{animation:none!important;transform:scaleY(.65);opacity:.82}
  .type-explore-button svg{transition:none!important}
}
</style>
<style id="sonic-boom-performance-lyrics-v2">
/* Keep long lyric lists cheap to paint and smooth to scroll in mobile WebViews. */
.lyrics-content{
  -webkit-overflow-scrolling:touch;
  touch-action:pan-y;
  overflow-anchor:none;
  -webkit-mask-image:none!important;
  mask-image:none!important;
  scroll-behavior:auto!important;
}
.lyrics-lines{contain:layout style}
.lyric-line{
  will-change:auto!important;
  filter:none!important;
  transform:none!important;
  text-shadow:none!important;
  transition:opacity .16s ease,color .16s ease,background-color .16s ease!important;
}
.lyric-line.near{opacity:.7;filter:none!important;transform:none!important}
.lyric-line.active{
  opacity:1;
  filter:none!important;
  transform:none!important;
  text-shadow:none!important;
  background:color-mix(in srgb,var(--accent) 9%,transparent);
}
@media(prefers-reduced-motion:reduce){
  .lyric-line{transition:none!important}
  .lyrics-content{scroll-behavior:auto!important}
}
</style>
<style id="sonic-boom-resso-live-lyrics">
  .lyrics-backdrop{
    padding:0;
    background:rgba(4,5,10,.74);
    backdrop-filter:blur(18px);
    -webkit-backdrop-filter:blur(18px);
  }
  .lyrics-modal{
    width:min(1120px,100vw);
    height:min(94dvh,940px);
    max-height:100dvh;
    min-height:0;
    border:1px solid color-mix(in srgb,var(--glass-border) 70%,transparent);
    border-radius:28px;
    background:
      radial-gradient(ellipse at 50% -8%,color-mix(in srgb,var(--accent) 18%,transparent),transparent 58%),
      linear-gradient(160deg,color-mix(in srgb,var(--bg2) 94%,var(--accent) 6%),var(--bg2) 52%);
    box-shadow:0 36px 120px rgba(0,0,0,.52);
  }
  .lyrics-modal-head{
    flex:0 0 auto;
    background:color-mix(in srgb,var(--bg2) 86%,transparent);
    backdrop-filter:blur(24px);
    -webkit-backdrop-filter:blur(24px);
    padding:17px clamp(18px,3vw,34px);
  }
  .lyrics-cover{
    width:48px;height:48px;flex-basis:48px;border-radius:12px;
  }
  .lyrics-track-copy h2{font-size:clamp(15px,1.8vw,19px);font-weight:850}
  .lyrics-content{
    display:flex;
    align-items:center;
    justify-content:center;
    padding:clamp(18px,4vh,46px) clamp(14px,4vw,56px);
    background:
      radial-gradient(ellipse at 50% 48%,color-mix(in srgb,var(--accent) 8%,transparent),transparent 64%),
      transparent;
    -webkit-mask-image:linear-gradient(to bottom,transparent 0%,#000 11%,#000 89%,transparent 100%);
    mask-image:linear-gradient(to bottom,transparent 0%,#000 11%,#000 89%,transparent 100%);
  }
  .lyrics-lines{
    width:min(100%,760px);
    gap:clamp(15px,2.8vh,28px);
    padding-block:clamp(92px,19vh,170px);
    margin:auto;
  }
  .lyric-line{
    min-height:0;
    padding:10px 12px;
    color:var(--soft);
    font-size:clamp(19px,2.55vw,29px);
    line-height:1.34;
    font-weight:680;
    letter-spacing:-.55px;
    text-align:center;
    opacity:.22;
    filter:none!important;
    transform:scale(.965)!important;
    border-radius:16px;
    background:transparent;
    text-shadow:none;
    transition:color .28s ease,opacity .38s ease,transform .38s cubic-bezier(.2,.75,.25,1),background .28s ease!important;
  }
  .lyric-line.near{
    opacity:.61;
    color:var(--muted);
    filter:none!important;
    transform:scale(.99)!important;
  }
  .lyric-line.active{
    opacity:1;
    color:var(--text);
    font-weight:900;
    filter:none!important;
    transform:scale(1)!important;
    background:color-mix(in srgb,var(--accent) 8%,transparent);
    border-color:color-mix(in srgb,var(--accent) 13%,transparent);
    text-shadow:0 0 34px color-mix(in srgb,var(--accent) 18%,transparent);
    box-shadow:0 10px 42px color-mix(in srgb,var(--accent) 7%,transparent);
  }
  .lyric-line-time{
    display:block;
    opacity:0;
    margin-bottom:6px;
    color:var(--accent-text);
    font-size:9px;
    font-weight:850;
    letter-spacing:1.6px;
    transform:translateY(4px);
    transition:opacity .2s ease,transform .2s ease;
  }
  .lyric-line.active .lyric-line-time{opacity:.74;transform:translateY(0)}
  .lyrics-modal-foot{
    flex:0 0 auto;
    padding:12px clamp(15px,3vw,30px);
    background:color-mix(in srgb,var(--bg2) 88%,transparent);
    backdrop-filter:blur(22px);
    -webkit-backdrop-filter:blur(22px);
  }
  .lyrics-status.is-synced{
    color:var(--green);
    background:color-mix(in srgb,var(--green) 8%,var(--fill-2));
    border-color:color-mix(in srgb,var(--green) 28%,var(--line));
  }
  @media(max-width:600px){
    .lyrics-backdrop{padding:0;align-items:stretch}
    .lyrics-modal{
      width:100vw;height:100dvh;max-height:100dvh;min-height:0;
      border:0;border-radius:0;box-shadow:none;
      padding-bottom:env(safe-area-inset-bottom);
    }
    .lyrics-modal-head{
      padding:calc(12px + env(safe-area-inset-top)) 15px 13px;
      gap:8px;
    }
    .lyrics-cover{width:42px;height:42px;flex-basis:42px}
    .lyrics-track-copy h2{font-size:14px;max-width:48vw}
    .lyrics-track-copy p{font-size:10px;max-width:48vw}
    .lyrics-status{font-size:8px;padding:5px 7px}
    .lyrics-head-actions{gap:6px}
    .lyrics-head-actions .icon-btn{width:32px;height:32px}
    .lyrics-content{
      padding:12px 12px 20px;
      -webkit-mask-image:linear-gradient(to bottom,transparent 0%,#000 9%,#000 91%,transparent 100%);
      mask-image:linear-gradient(to bottom,transparent 0%,#000 9%,#000 91%,transparent 100%);
    }
    .lyrics-lines{gap:clamp(13px,2.5vh,21px);padding-block:clamp(85px,18vh,145px)}
    .lyric-line{font-size:clamp(20px,5.7vw,26px);line-height:1.3;padding:10px 9px;letter-spacing:-.45px}
    .lyrics-modal-foot{padding:10px 13px calc(10px + env(safe-area-inset-bottom))}
  }
  @media(orientation:landscape) and (max-height:600px){
    .lyrics-modal{width:100vw;height:100dvh;max-height:100dvh;border:0;border-radius:0}
    .lyrics-modal-head{padding:7px 16px}
    .lyrics-cover{width:34px;height:34px;flex-basis:34px}
    .lyrics-content{padding:6px 18px}
    .lyrics-lines{gap:5px;padding-block:40px}
    .lyric-line{font-size:clamp(16px,3.2vh,21px);padding:5px 8px}
    .lyrics-modal-foot{padding:5px 14px}
  }
  @media(prefers-reduced-motion:reduce){
    .lyrics-modal,.lyric-line,.lyric-word{
      animation:none!important;
      transition:none!important;
    }
    .lyric-line,.lyric-line.near,.lyric-line.active{transform:none!important}
    .lyrics-content{scroll-behavior:auto!important}
  }
</style>
  <style id="sonic-boom-mobile-touch-and-system-fixes">
    button,a,[role="button"],[data-page],[data-action]{
      -webkit-tap-highlight-color:transparent;
    }
    @media(hover:none) and (pointer:coarse){
      button:not(:disabled),a,[role="button"],[data-page],[data-action],[data-query],
      .song-row[data-track-row],.dock-track{
        -webkit-tap-highlight-color:transparent;
        touch-action:manipulation;
        transition-duration:90ms!important;
        transition-timing-function:cubic-bezier(.2,.75,.25,1)!important;
      }
      button:not(:disabled):active,a:active,[role="button"]:active,[data-page]:active,
      [data-action]:active,[data-query]:active{
        transform:scale(.965)!important;
        filter:brightness(.96);
      }
      .song-row[data-track-row]:active{transform:scale(.992)!important;background:var(--panel2)!important}
      .dock-track:active{transform:scale(.985)!important;opacity:.88}
      .control-btn.play:active{transform:scale(.93)!important}
      .lyric-line:active{transform:scale(.985)!important}
    }
    @media(max-width:760px){
      .topbar{
        height:calc(68px + env(safe-area-inset-top,0px))!important;
        flex-basis:calc(68px + env(safe-area-inset-top,0px))!important;
        padding:env(safe-area-inset-top,0px) 14px 0!important;
      }
      .mobile-nav{
        height:calc(62px + env(safe-area-inset-bottom,0px))!important;
        padding:6px 8px env(safe-area-inset-bottom,0px)!important;
      }
      .player-dock{bottom:calc(62px + env(safe-area-inset-bottom,0px))!important}
      .status-toast{bottom:calc(136px + env(safe-area-inset-bottom,0px))}
      #nowPlaying .np-top{padding-top:calc(12px + env(safe-area-inset-top,0px))}
      #nowPlaying .np-layout{padding-bottom:calc(17px + env(safe-area-inset-bottom,0px))}
      body.keyboard-open .mobile-nav,
      body.keyboard-open .player-dock{
        opacity:0!important;pointer-events:none!important;transform:translateY(115%)!important;
      }
      body.keyboard-open .content{
        padding-bottom:calc(20px + env(safe-area-inset-bottom,0px))!important;
      }
    }
    @media(prefers-reduced-motion:reduce){
      button,a,[role="button"],[data-page],[data-action],[data-query]{
        transition-duration:.01ms!important;
      }
    }
  </style>
<style id="sonic-boom-adaptive-performance">
    /* Keep the layered glass look while lowering the cost of large blur surfaces on tablets and phones. */
    @media(max-width:900px){
      .sidebar,.topbar,.mobile-nav,.player-dock,.queue-drawer,#nowPlaying .np-top{
        -webkit-backdrop-filter:blur(10px)!important;
        backdrop-filter:blur(10px)!important;
      }
      #nowPlaying .np-ambient-orb{
        filter:blur(22px) saturate(1.08)!important;
        mix-blend-mode:normal!important;
        opacity:.22!important;
      }
      #nowPlaying .np-art-wrap:before{filter:blur(15px)!important}
      .timeline-wave.playing i.is-played{filter:none!important}
    }
    @media(max-width:760px){
      .content{-webkit-overflow-scrolling:touch}
      #nowPlaying .np-ambient-orb-c{display:none!important}
      .sidebar{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
    }
    @media(prefers-reduced-motion:reduce){
      #nowPlaying .np-ambient-orb{animation:none!important;transition:none!important}
      .timeline-wave.playing i{animation:none!important;filter:none!important}
    }
  </style>
<style id="sonic-boom-discover-large-playlists">
    .discover-more-wrap{display:flex;align-items:center;justify-content:space-between;gap:14px;margin:18px 0 30px;padding:13px 15px;border:1px solid var(--line);border-radius:14px;background:var(--panel)}
    .discover-more-wrap small{color:var(--muted);font-size:11px}
    .discover-more-wrap .secondary-btn{min-height:40px;white-space:nowrap}
    @media(max-width:520px){.discover-more-wrap{align-items:stretch;flex-direction:column}.discover-more-wrap .secondary-btn{width:100%}}
  </style>
  <script>
    (function(){
      try{
        const ua=navigator.userAgent||"";
        const memory=Number(navigator.deviceMemory)||0;
        const cores=Number(navigator.hardwareConcurrency)||0;
        const connection=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
        const reducedMotion=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const lowPower=(memory>0&&memory<=4)||(cores>0&&cores<=4)||(connection&&connection.saveData);
        if(/Android/i.test(ua)||lowPower||reducedMotion)document.documentElement.classList.add("sonic-performance");
      }catch(error){}
    })();
  </script>
  <style id="sonic-boom-performance-mode">
    html.sonic-performance .topbar,
    html.sonic-performance .player-dock{
      -webkit-backdrop-filter:none!important;
      backdrop-filter:none!important;
      background:var(--panel)!important;
    }
    html.sonic-performance .sidebar,
    html.sonic-performance .queue-drawer,
    html.sonic-performance .modal{
      -webkit-backdrop-filter:none!important;
      backdrop-filter:none!important;
    }
    html.sonic-performance #nowPlaying .np-ambient-orb{
      animation:none!important;
      transition:none!important;
      filter:blur(22px) saturate(1.05)!important;
      mix-blend-mode:normal!important;
      opacity:.18!important;
      will-change:auto!important;
    }
    html.sonic-performance #nowPlaying .np-ambient-orb-c{display:none!important}
    html.sonic-performance #nowPlaying .np-bg::before{transition:none!important}
    html.sonic-performance .visualizer i{will-change:auto}
    html.sonic-performance .content{scroll-behavior:auto!important}
    html.sonic-performance .quick-card,
    html.sonic-performance .mood-card,
    html.sonic-performance .song-row,
    html.sonic-performance .entity-card,
    html.sonic-performance .icon-btn,
    html.sonic-performance .primary-btn,
    html.sonic-performance .secondary-btn{transition-duration:.12s!important}
  </style>
  <style id="sonic-boom-liquid-timeline">
    /* Liquid Fill: a thin glowing pool with a softly moving surface and a fluid leading bead. */
    .timeline-wave{
      display:block!important;
      border-radius:999px;
      background:linear-gradient(var(--surface),var(--surface)) center/100% 7px no-repeat!important;
      overflow:hidden!important;
    }
    .timeline-wave>i{display:none!important}
    .timeline-wave::before{
      content:"";
      position:absolute;
      z-index:1;
      left:0;
      top:50%;
      width:var(--seek-progress,0%);
      height:8px;
      border-radius:999px;
      transform:translateY(-50%);
      background:linear-gradient(100deg,var(--accent2) 0%,var(--accent) 42%,var(--accent3) 72%,var(--accent2) 100%);
      background-size:220% 100%;
      background-position:0% 50%;
      box-shadow:0 0 10px color-mix(in srgb,var(--accent) 34%,transparent);
      opacity:.95;
      will-change:background-position;
    }
    .timeline-wave.has-progress::before{animation:sonic-liquid-flow 3.2s linear infinite}
    .timeline-wave::after{
      content:"";
      position:absolute;
      z-index:2;
      left:var(--seek-progress,0%);
      top:50%;
      width:12px;
      height:12px;
      border:2px solid var(--bg);
      border-radius:52% 48% 54% 46% / 48% 56% 44% 52%;
      background:radial-gradient(circle at 34% 30%,#fff 0%,#eadbff 28%,var(--accent) 68%,var(--accent2) 100%);
      box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 22%,transparent),0 0 13px color-mix(in srgb,var(--accent) 58%,transparent);
      transform:translate(-50%,-50%);
      opacity:0;
      pointer-events:none;
    }
    .timeline-wave.has-progress::after{opacity:1}
    .timeline-wave.playing::after{animation:sonic-liquid-bead 1.7s ease-in-out infinite}
    .timeline-wave:not(.playing)::before{animation-play-state:paused}
    .timeline-wave:not(.playing)::after{animation-play-state:paused}
    .wave-seek::-webkit-slider-thumb{
      width:10px!important;height:10px!important;margin-top:12px!important;
      border:2px solid var(--bg)!important;border-radius:50%!important;
      background:#fff!important;
      box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 22%,transparent),0 0 11px color-mix(in srgb,var(--accent) 58%,transparent)!important;
    }
    .wave-seek::-moz-range-thumb{
      width:10px!important;height:10px!important;
      border:2px solid var(--bg)!important;border-radius:50%!important;
      background:#fff!important;
      box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 22%,transparent),0 0 11px color-mix(in srgb,var(--accent) 58%,transparent)!important;
    }
    #playerDock .wave-seek::-webkit-slider-thumb{margin-top:9px!important}
    @media(max-width:900px){
      #nowPlaying .wave-seek::-webkit-slider-thumb{margin-top:15px!important}
    }
    @keyframes sonic-liquid-flow{
      from{background-position:0% 50%}
      to{background-position:220% 50%}
    }
    @keyframes sonic-liquid-bead{
      0%,100%{border-radius:52% 48% 54% 46% / 48% 56% 44% 52%;transform:translate(-50%,-50%) scale(1)}
      50%{border-radius:44% 56% 46% 54% / 57% 43% 57% 43%;transform:translate(-50%,-50%) scale(1.10)}
    }
    html.sonic-performance .timeline-wave.has-progress::before{animation-duration:5s;box-shadow:none;will-change:auto}
    html.sonic-performance .timeline-wave.playing::after{animation-duration:2.4s;box-shadow:0 0 0 2px color-mix(in srgb,var(--accent) 18%,transparent)}
    @media(prefers-reduced-motion:reduce){
      .timeline-wave.has-progress::before,.timeline-wave.playing::after{animation:none!important}
      .timeline-wave::before{will-change:auto}
    }
  </style>
  <style id="sonic-boom-home-live-lyrics">
    .home-live-lyrics{
      position:relative;isolation:isolate;overflow:hidden;min-height:310px;margin:26px 0 8px;
      border:1px solid rgba(255,255,255,.13);border-radius:25px;background:#100d19;color:#fff;
      box-shadow:0 20px 52px rgba(0,0,0,.18);
    }
    .home-live-lyrics-backdrop{position:absolute;inset:-22px;z-index:-2;overflow:hidden;opacity:.25;pointer-events:none}
    .home-live-lyrics-backdrop img{width:100%;height:100%;object-fit:cover;filter:blur(34px) saturate(1.25);transform:scale(1.12)}
    .home-live-lyrics:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(115deg,rgba(12,10,20,.97) 0%,rgba(18,13,29,.87) 52%,rgba(12,10,20,.96) 100%);pointer-events:none}
    .home-live-lyrics-content{position:relative;padding:clamp(17px,3vw,25px);min-width:0}
    .home-live-lyrics-head{display:flex;align-items:center;justify-content:space-between;gap:14px}
    .home-live-track{display:flex;align-items:center;gap:13px;min-width:0}
    .home-live-cover{width:55px;height:55px;flex:0 0 55px;border-radius:13px;object-fit:cover;background:rgba(255,255,255,.1);box-shadow:0 7px 22px rgba(0,0,0,.3)}
    .home-live-track-copy{min-width:0}
    .home-live-eyebrow{display:flex;align-items:center;gap:7px;margin-bottom:6px;font-size:8px;letter-spacing:1.5px;font-weight:850;color:#d4b7ff}
    .home-live-dot{width:6px;height:6px;flex:0 0 6px;border-radius:50%;background:#b99aff;box-shadow:0 0 0 4px rgba(185,154,255,.12)}
    .home-live-lyrics.has-track .home-live-dot{background:#8df0c5;box-shadow:0 0 0 4px rgba(141,240,197,.12)}
    .home-live-track-copy h2{margin:0;color:#fff;font-size:clamp(14px,2vw,17px);font-weight:800;letter-spacing:-.35px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .home-live-track-copy p{margin:4px 0 0;color:rgba(255,255,255,.60);font-size:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .home-live-open{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:37px;flex:0 0 auto;padding:0 12px;border:1px solid rgba(255,255,255,.18);border-radius:11px;background:rgba(255,255,255,.08);color:#fff;font-size:10px;font-weight:800;transition:background .16s,border-color .16s}
    .home-live-open:hover{background:rgba(255,255,255,.14);border-color:rgba(210,184,255,.45)}
    .home-live-open svg{width:15px;height:15px;color:#d4b7ff}
    .home-live-lyrics-stage{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;min-height:190px;margin:11px auto 7px;max-width:760px;text-align:center;overflow:hidden}
    .home-live-lyric-line{display:block;width:100%;min-height:26px;padding:3px 8px;border:0;background:transparent;color:rgba(255,255,255,.48);font-size:clamp(12px,1.65vw,16px);font-weight:650;line-height:1.45;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;transition:opacity .24s,color .24s,transform .24s}
    .home-live-lyric-line.is-near{color:rgba(255,255,255,.65);opacity:.78}
    .home-live-lyric-line.is-distant{color:rgba(255,255,255,.35);opacity:.46;font-size:clamp(11px,1.4vw,14px)}
    .home-live-lyric-line.is-active,.home-live-lyric-line.is-upcoming{min-height:45px;color:#fff;opacity:1;font-size:clamp(19px,3.4vw,32px);font-weight:900;letter-spacing:-.75px;line-height:1.25;text-shadow:0 2px 24px rgba(182,145,255,.3)}
    .home-live-lyric-line.is-active{animation:homeLyricArrive .34s cubic-bezier(.2,.7,.2,1) both}
    .home-live-lyric-line.is-empty{visibility:hidden}
    .home-live-lyric-word{display:inline;color:inherit;opacity:.58;transition:opacity .12s,color .12s,text-shadow .12s}
    .home-live-lyric-word.played{opacity:.82}
    .home-live-lyric-word.active{opacity:1;color:#e4d2ff;text-shadow:0 0 16px rgba(195,158,255,.55)}
    .home-live-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;min-height:170px;padding:12px;text-align:center}
    .home-live-empty-mark{display:grid;place-items:center;width:37px;height:37px;border:1px solid rgba(214,190,255,.24);border-radius:50%;background:rgba(214,190,255,.09);color:#d9c5ff;font-size:20px}
    .home-live-empty strong{font-size:16px;font-weight:850;color:#fff}
    .home-live-empty>span:last-of-type{max-width:420px;color:rgba(255,255,255,.58);font-size:11px;line-height:1.55}
    .home-live-retry{margin-top:3px;padding:8px 13px;border:1px solid rgba(255,255,255,.2);border-radius:9px;background:rgba(255,255,255,.1);color:#fff;font-size:10px;font-weight:800}
    .home-live-plain-lines{width:100%;max-width:680px;text-align:center}
    .home-live-plain-lines p{margin:6px 0;color:rgba(255,255,255,.68);font-size:clamp(13px,2vw,18px);font-weight:700;line-height:1.5}
    .home-live-plain-lines p.is-active{color:#fff;font-size:clamp(18px,3vw,27px);font-weight:900}
    .home-live-lyrics-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:11px;border-top:1px solid rgba(255,255,255,.11);color:rgba(255,255,255,.48);font-size:8px;font-weight:750;letter-spacing:.8px}
    .home-live-tap-hint{white-space:nowrap;letter-spacing:.2px;font-weight:600}
    @keyframes homeLyricArrive{from{opacity:.45;transform:translateY(7px) scale(.985)}to{opacity:1;transform:translateY(0) scale(1)}}
    html.sonic-performance .home-live-lyrics-backdrop img{filter:blur(20px) saturate(1.08)}
    html.sonic-performance .home-live-lyric-line.is-active{animation-duration:.18s}
    @media(max-width:600px){
      .home-live-lyrics{min-height:285px;margin:21px 0 4px;border-radius:20px}
      .home-live-lyrics-content{padding:15px 12px 12px}
      .home-live-cover{width:45px;height:45px;flex-basis:45px;border-radius:10px}
      .home-live-open{min-height:34px;padding:0 9px;font-size:9px}
      .home-live-open span{display:none}
      .home-live-lyrics-stage{min-height:178px;gap:5px;margin:8px auto 6px}
      .home-live-lyric-line{font-size:12px;min-height:23px}
      .home-live-lyric-line.is-active,.home-live-lyric-line.is-upcoming{font-size:clamp(19px,6vw,25px);min-height:48px;white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
      .home-live-lyric-line.is-near{font-size:11px}
      .home-live-lyric-line.is-distant{font-size:10px}
      .home-live-lyrics-foot{font-size:7px;letter-spacing:.45px}
      .home-live-empty{min-height:160px}
    }
    @media(prefers-reduced-motion:reduce){
      .home-live-lyric-line.is-active{animation:none!important}
      .home-live-lyric-line,.home-live-lyric-word{transition:none!important}
    }
  </style>
</head>
<body data-theme="dark">
  <script id="sonic-boom-theme-bootstrap">
    (function(){
      var theme = "light";
      try {
        var migrated = localStorage.getItem("sonora-visual-refresh-v2") === "true";
        var savedTheme = localStorage.getItem("sonora-theme");
        if (!migrated) {
          theme = "dark";
          localStorage.setItem("sonora-theme", "dark");
          localStorage.setItem("sonora-visual-refresh-v2", "true");
        } else {
          theme = savedTheme === "dark" ? "dark" : "light";
        }
      } catch (error) {
        theme = "light";
      }
      document.body.setAttribute("data-theme", theme);
      var themeMeta = document.querySelector('meta[name="theme-color"]');
      if (themeMeta) themeMeta.setAttribute("content", theme === "dark" ? "#000000" : "#ffffff");
    })();
  </script>
  <div class="app-shell">
    <aside class="sidebar">
      <div class="brand"><div class="brand-mark"><i data-lucide="audio-lines"></i></div><div><div class="brand-name">Sonic Boom</div><span class="brand-sub">YOUR SOUND, YOUR SPACE</span></div></div>
      <div class="nav-group">
        <div class="nav-label" data-i18n="menu">MENU</div>
        <button class="nav-item active" data-page="home"><i data-lucide="house"></i><span data-i18n="home">Listen Now</span></button>
        <button class="nav-item" data-page="discover"><i data-lucide="compass"></i><span data-i18n="discover">New</span></button>
        <button class="nav-item" data-page="search"><i data-lucide="search"></i><span data-i18n="search">Search</span></button>
        <button class="nav-item" data-page="library"><i data-lucide="library"></i><span data-i18n="yourLibrary">Library</span></button>
        <button class="nav-item" data-page="profile"><i data-lucide="user"></i><span data-i18n="profile">Music Profile</span></button>
      </div>
      <div class="nav-group">
        <div class="nav-label" data-i18n="yourCollection">YOUR COLLECTION</div>
        <button class="nav-item" data-page="liked"><i data-lucide="heart"></i><span data-i18n="likedSongs">Liked Songs</span></button>
        <button class="nav-item" data-page="recent"><i data-lucide="clock-3"></i><span data-i18n="recentlyPlayed">Recently Played</span></button>
        <button class="nav-item" data-action="new-playlist"><i data-lucide="plus-square"></i><span data-i18n="createPlaylist">Create Playlist</span></button>
      </div>
      <div class="nav-group" style="min-height:0;flex:1">
        <div class="nav-label" data-i18n="yourPlaylists">YOUR PLAYLISTS</div>
        <div class="sidebar-playlists" id="sidebarPlaylists"><div class="search-hint">Your playlists will appear here.</div></div>
      </div>
      <div class="sidebar-footer">
        <button class="sidebar-footer-item" data-action="open-settings"><i data-lucide="settings"></i><span>Settings</span></button>
        <button class="sidebar-footer-item" id="sidebarThemeToggle" data-action="toggle-theme" aria-label="Toggle appearance"><i data-lucide="sun-moon"></i><span id="sidebarThemeLabel">Light Mode</span><span class="theme-switch"><i></i></span></button>
        <button class="sidebar-user" data-page="profile">
          <span class="sidebar-user-avatar" id="sidebarUserAvatar">M</span>
          <span class="sidebar-user-copy"><strong id="sidebarUserName">Music Lover</strong><small id="sidebarUserHandle">@musiclover</small></span>
          <i data-lucide="chevron-right"></i>
        </button>
      </div>
    </aside>
    <section class="main-column">
      <header class="topbar">
        <div class="crumb" id="crumb">YOUR SOUNDTRACK</div>
        <div class="search-wrap">
          <label class="searchbox"><i data-lucide="search"></i><input id="globalSearch" type="search" placeholder="Search songs, artists, albums, playlists..." autocomplete="off" aria-label="Search the music catalogue" aria-autocomplete="list" aria-controls="searchSuggestions" aria-expanded="false"><span class="shortcut">Ctrl K</span></label>
          <div class="search-suggestions" id="searchSuggestions" role="listbox" aria-label="Search suggestions" hidden></div>
        </div>
        <div class="top-actions">
          <button class="profile-trigger" id="profileTrigger" data-page="profile" title="Music Profile" aria-label="Open Music Profile"><i data-lucide="user"></i></button>
          <button class="icon-btn" id="themeToggle" title="Switch theme"><i data-lucide="sun-moon"></i></button>
          <button class="icon-btn" id="settingsButton" title="Settings"><i data-lucide="sliders-horizontal"></i></button>
        </div>
      </header>
      <main class="content" id="content" tabindex="-1">
        <div class="home-dashboard">
          <section class="hero hero-home hero-typography">
            <div class="type-hero-kicker">SONIC BOOM <span aria-hidden="true">/</span> DISCOVER YOUR SOUND</div>
            <div class="hero-copy type-hero-copy">
              <h1 class="type-hero-title"><span>Good Music.</span><em>Better Vibes.</em></h1>
              <p>Discover. Play. Repeat.</p>
              <div class="type-waveform" aria-hidden="true"><svg viewBox="0 0 152 28" focusable="false"><rect class="type-wave-bar" x="8" y="11.5" width="4" height="5" rx="2"/><rect class="type-wave-bar" x="14" y="10" width="4" height="8" rx="2"/><rect class="type-wave-bar" x="20" y="7.5" width="4" height="13" rx="2"/><rect class="type-wave-bar" x="26" y="10.5" width="4" height="7" rx="2"/><rect class="type-wave-bar" x="32" y="5.5" width="4" height="17" rx="2"/><rect class="type-wave-bar" x="38" y="8.5" width="4" height="11" rx="2"/><rect class="type-wave-bar" x="44" y="3" width="4" height="22" rx="2"/><rect class="type-wave-bar" x="50" y="6.5" width="4" height="15" rx="2"/><rect class="type-wave-bar" x="56" y="10" width="4" height="8" rx="2"/><rect class="type-wave-bar" x="62" y="7.5" width="4" height="13" rx="2"/><rect class="type-wave-bar" x="68" y="2.5" width="4" height="23" rx="2"/><rect class="type-wave-bar" x="74" y="6.5" width="4" height="15" rx="2"/><rect class="type-wave-bar" x="80" y="9.5" width="4" height="9" rx="2"/><rect class="type-wave-bar" x="86" y="4" width="4" height="20" rx="2"/><rect class="type-wave-bar" x="92" y="7.5" width="4" height="13" rx="2"/><rect class="type-wave-bar" x="98" y="10.5" width="4" height="7" rx="2"/><rect class="type-wave-bar" x="104" y="5.5" width="4" height="17" rx="2"/><rect class="type-wave-bar" x="110" y="8.5" width="4" height="11" rx="2"/><rect class="type-wave-bar" x="116" y="2.5" width="4" height="23" rx="2"/><rect class="type-wave-bar" x="122" y="6.5" width="4" height="15" rx="2"/><rect class="type-wave-bar" x="128" y="10" width="4" height="8" rx="2"/><rect class="type-wave-bar" x="134" y="7.5" width="4" height="13" rx="2"/><rect class="type-wave-bar" x="140" y="11.5" width="4" height="5" rx="2"/></svg></div>
              <div class="hero-actions type-hero-actions">
                <button class="primary-btn type-play-button" id="playFeatured" data-action="play-featured" disabled><i data-lucide="play"></i> Play Now</button>
                <button class="secondary-btn type-explore-button" data-page="discover">Explore Music <i data-lucide="arrow-up-right"></i></button>
              </div>
            </div>
          </section>
          <section class="section personalized-section">
            <div class="section-head"><div><h2>Picked for You</h2><p id="recommendationContext">Learning your listening taste…</p></div><button class="text-button" data-action="refresh-recommendations"><i data-lucide="refresh-cw"></i> Refresh picks</button></div>
            <div id="homePersonalized" class="song-list"><div class="loading">Building your personal mix…</div></div>
          </section>
          <section class="section">
            <div class="section-head"><div><h2>Fresh Finds</h2><p>Popular tracks from the live catalogue.</p></div><button class="text-button" data-page="search">See All <span aria-hidden="true">→</span></button></div>
            <div id="freshFinds" class="song-list"><div class="loading">Tuning into the catalogue…</div></div>
          </section>
          <section class="section">
            <div class="section-head"><div><h2>Recently Played</h2><p>Pick up where the music left off.</p></div><button class="text-button" data-page="recent">See All <span aria-hidden="true">→</span></button></div>
            <div id="homeRecent" class="song-list"><div class="empty-state">Your recent tracks will appear here after you play some music.</div></div>
          </section>
        </div></main>
      <div class="player-dock" id="playerDock" style="display:none">
        <div class="dock-track" data-action="open-player"><img class="dock-cover" id="dockCover" alt=""><div class="dock-copy"><strong id="dockTitle">Nothing playing</strong><span id="dockArtist">Choose a song to begin</span></div><button class="dock-like" id="dockLike" data-action="toggle-current-like" aria-label="Like song"><i data-lucide="heart"></i></button></div>
        <div class="dock-controls"><div class="control-line"><button class="control-btn" data-action="shuffle" title="Shuffle"><i data-lucide="shuffle"></i></button><button class="control-btn" data-action="previous" title="Previous"><i data-lucide="skip-back"></i></button><button class="control-btn play" data-action="toggle-play" title="Play or pause"><i data-lucide="play"></i></button><button class="control-btn" data-action="next" title="Next"><i data-lucide="skip-forward"></i></button><button class="control-btn" data-action="repeat" title="Repeat"><i data-lucide="repeat"></i></button></div><div class="progress-line"><span id="dockElapsed">0:00</span><div class="timeline-control"><input class="range wave-seek" id="dockSeek" type="range" min="0" max="1000" value="0" aria-label="Seek through the song"></div><span id="dockDuration">0:00</span></div></div>
        <div class="dock-tools"><button class="tiny-btn" data-action="open-queue" title="Queue"><i data-lucide="list-music"></i></button><button class="tiny-btn lyrics-dock-button" data-action="open-lyrics" title="Live Lyrics" aria-label="Open live lyrics" disabled><i data-lucide="captions"></i></button><button class="tiny-btn" data-action="open-player" title="Full player"><i data-lucide="maximize-2"></i></button><i data-lucide="volume-2" style="width:16px;color:var(--muted)"></i><input class="range volume" id="volumeControl" type="range" min="0" max="1" step="0.01" value="0.8"></div>
      </div>
    </section>
  </div>
  <nav class="mobile-nav" aria-label="Primary navigation">
    <button class="active" data-page="home" aria-current="page"><i data-lucide="house"></i><span data-i18n="home">Home</span></button>
    <button data-page="search"><i data-lucide="search"></i><span data-i18n="search">Search</span></button>
    <button data-page="library"><i data-lucide="library"></i><span data-i18n="library">Library</span></button>
    <button data-page="profile"><i data-lucide="user"></i><span data-i18n="profile">Profile</span></button>
  </nav>
  <section class="now-playing" id="nowPlaying" aria-hidden="true">
    <div class="np-bg" aria-hidden="true"><span class="np-ambient-orb np-ambient-orb-a"></span><span class="np-ambient-orb np-ambient-orb-b"></span><span class="np-ambient-orb np-ambient-orb-c"></span></div>
    <header class="np-top">
      <div class="brand"><div class="brand-mark"><i data-lucide="audio-lines"></i></div><div class="brand-name">Sonic Boom</div></div>
      <div class="np-top-label">NOW PLAYING</div>
      <button class="icon-btn" data-action="close-player" aria-label="Close player"><i data-lucide="chevron-down"></i></button>
    </header>
    <div class="np-layout np-cinematic-layout">
      <div class="np-art-wrap">
        <img class="np-art" id="npCover" alt="Album artwork">
        <div class="np-swipe-hint" aria-hidden="true"><i data-lucide="chevron-left"></i><span>SWIPE TO CHANGE TRACK</span><i data-lucide="chevron-right"></i></div>
      </div>
      <div class="np-info">
        <div class="np-kicker">NOW IN YOUR SOUNDTRACK</div>
        <h1 class="np-title" id="npTitle">Choose a song</h1>
        <div class="np-artist" id="npArtist">Your next favourite is waiting.</div>
        <div class="np-album" id="npAlbum"></div>

        <button class="lyrics-open-button np-lyrics-button" data-action="open-lyrics" disabled aria-label="Open live lyrics">
          <i data-lucide="captions"></i>
          <span class="np-lyrics-copy"><strong data-i18n="liveLyrics">Live Lyrics</strong><small data-i18n="lyricsSyncHint">SYNCED TO YOUR SONG</small></span>
          <span class="np-lyrics-status" id="npLyricsStatus" data-mode="idle">READY</span>
        </button>

        <div class="np-controls">
          <div class="np-timeline-card">
            <div class="np-timeline-head"><span data-i18n="trackTimeline">TRACK TIMELINE</span><span class="np-timeline-hint" data-i18n="seekHint">DRAG TO SEEK</span></div>
            <div class="np-progress">
              <span id="npElapsed">0:00</span>
              <div class="timeline-control"><input class="range wave-seek" id="npSeek" type="range" min="0" max="1000" value="0" aria-label="Seek through the song"></div>
              <span id="npDuration">0:00</span>
            </div>
          </div>
          <div class="np-control-row">
            <button class="control-btn" data-action="shuffle" title="Shuffle" aria-label="Shuffle"><i data-lucide="shuffle"></i></button>
            <button class="control-btn" data-action="previous" title="Previous" aria-label="Previous track"><i data-lucide="skip-back"></i></button>
            <button class="control-btn play" data-action="toggle-play" title="Play or pause" aria-label="Play"><i data-lucide="play"></i></button>
            <button class="control-btn" data-action="next" title="Next" aria-label="Next track"><i data-lucide="skip-forward"></i></button>
            <button class="control-btn" data-action="repeat" title="Repeat" aria-label="Repeat"><i data-lucide="repeat"></i></button>
          </div>
        </div>

        <section class="np-settings-section" aria-label="Player settings">
          <div class="np-settings-heading-row">
            <div class="np-settings-heading">LISTENING SETTINGS</div>
            <span class="np-settings-caption">MAKE IT YOURS</span>
          </div>
          <div class="np-settings-actions" role="group" aria-label="Quick player actions">
            <button class="np-setting-action" data-action="toggle-current-like" aria-label="Like song">
              <i data-lucide="heart"></i><span>Like</span>
            </button>
            <button class="np-setting-action" data-action="open-queue" aria-label="Open queue">
              <i data-lucide="list-music"></i><span>Queue</span>
            </button>
          </div>
          <div class="np-settings-card">
            <div class="np-settings-list">
<label class="np-setting-row" title="Sleep timer">
                <span class="np-setting-row-icon"><i data-lucide="moon"></i></span>
                <span class="np-setting-row-copy"><strong>Sleep timer</strong><small>Stop playback automatically</small></span>
                <span class="np-setting-value"><select id="sleepSelect" aria-label="Sleep timer"><option value="0">Off</option><option value="15">15 min</option><option value="30">30 min</option><option value="45">45 min</option><option value="60">60 min</option></select></span>
              </label>
</div>
          </div>
        </section>
      </div>
    </div>
  </section>

  <div class="modal-backdrop lyrics-backdrop" id="lyricsModal" aria-hidden="true">
    <section class="lyrics-modal" role="dialog" aria-modal="true" aria-labelledby="lyricsTitle">
      <header class="lyrics-modal-head">
        <div class="lyrics-track-heading">
          <img id="lyricsCover" src="" alt="" class="lyrics-cover">
          <div class="lyrics-track-copy">
            <span class="lyrics-eyebrow"><i data-lucide="audio-lines"></i><span data-i18n="lyricsEyebrow">SONIC BOOM · LIVE LYRICS</span></span>
            <h2 id="lyricsTitle">Choose a song</h2>
            <p id="lyricsArtist">Lyrics will follow the music.</p>
          </div>
        </div>
        <div class="lyrics-head-actions">
          <span class="lyrics-status" id="lyricsStatus">Waiting for a song</span>
          <button class="icon-btn" data-action="close-lyrics" aria-label="Close lyrics"><i data-lucide="x"></i></button>
        </div>
      </header>
      <div class="lyrics-content" id="lyricsContent" aria-live="polite">
        <div class="lyrics-placeholder"><i data-lucide="captions"></i><strong>Your song, your words.</strong><span>Start playing a track to load its lyrics.</span></div>
      </div>
      <footer class="lyrics-modal-foot">
        <span id="lyricsSource">Lyrics provided by LRCLIB</span>
        <div><button class="plain-btn lyrics-retry" id="lyricsRetry" data-action="retry-lyrics" data-i18n="lyricsTryAgain" hidden>Try again</button><button class="primary-btn" data-action="close-lyrics" data-i18n="lyricsDone">Done</button></div>
      </footer>
    </section>
  </div>

  <aside class="queue-drawer" id="queueDrawer" aria-label="Up next queue" aria-hidden="true"><div class="drawer-head"><div><h3>Up next</h3><p class="page-subtitle" id="queueCount" style="margin:5px 0 0">Your listening queue</p></div><button class="icon-btn" data-action="close-queue"><i data-lucide="x"></i></button></div><div class="queue-list" id="queueList"><div class="empty-state">Your queue is empty.</div></div><button class="plain-btn" data-action="clear-queue" style="margin-top:auto">Clear queue</button></aside>
  <div class="modal-backdrop" id="playlistModal"><div class="modal"><h3 id="modalTitle">Create a playlist</h3><p id="modalDescription">Give this collection a name. You can change it any time.</p><input class="field" id="playlistName" maxlength="50" placeholder="e.g. Late night drives"><div class="modal-actions"><button class="plain-btn" data-action="close-modal">Cancel</button><button class="primary-btn" data-action="save-playlist">Create playlist</button></div></div></div>

    <div class="queue-backdrop" id="queueBackdrop" aria-hidden="true"></div>

  <div class="modal-backdrop" id="settingsModal" aria-hidden="true">
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="settingsTitle">
      <h3 id="settingsTitle">Settings</h3>
      <p>Make Sonic Boom feel right for your listening space.</p>
      <div class="settings-section">
        <div class="settings-label">Appearance</div>
        <div class="settings-options">
          <button class="filter-chip" data-action="theme-dark">Dark</button>
          <button class="filter-chip" data-action="theme-light">Light</button>
        </div>
      </div>
      <div class="settings-section">
        <div class="settings-label" data-i18n="interaction">Interaction</div>
        <div class="settings-options">
          <button class="filter-chip" id="hapticsToggle" data-action="toggle-haptics" aria-pressed="false">Haptic feedback: Off</button>
        </div>
        <p class="settings-note" data-i18n="hapticsNote">Optional vibration feedback on supported mobile browsers.</p>
      </div>
      <div class="settings-section">
        <div class="settings-label">Sound</div>
        <div class="settings-options">
          <button class="filter-chip" data-action="open-equalizer"><i data-lucide="sliders-horizontal"></i> Equalizer &amp; Soundstage</button>
        </div>
        <p class="settings-note">Choose an equalizer preset or fine-tune the 10-band sound controls.</p>
      </div>
      <div class="settings-section">
        <div class="settings-label">Playback</div>
        <div class="settings-options">
          <button class="filter-chip" id="crossfadeToggle" data-action="toggle-crossfade" aria-pressed="false">Crossfade: Off</button>
        </div>
        <p class="settings-note">Blend the end of one song into the next. Crossfade duration is 5 seconds.</p>
      </div>
      <div class="settings-section">
        <div class="settings-label">Listening data</div>
        <div class="settings-options">
          <button class="filter-chip" data-action="clear-history">Clear recent history</button>
          <button class="filter-chip" data-action="open-queue-from-settings">Open queue</button>
        </div>
      </div>
      <p class="settings-note">Likes, playlists and history are stored in this browser on this device.</p>
      <div class="modal-actions"><button class="primary-btn" data-action="close-settings">Done</button></div>
    </div>
  </div>

  <div class="modal-backdrop" id="equalizerModal" aria-hidden="true">
    <div class="modal audio-modal eq-modal" role="dialog" aria-modal="true" aria-labelledby="equalizerTitle">
      <div class="audio-modal-head">
        <div><h3 id="equalizerTitle">Equalizer</h3><p>Make small, precise changes to the sound without pushing your music into distortion.</p></div>
        <button class="icon-btn" data-action="close-equalizer" aria-label="Close equalizer"><i data-lucide="x"></i></button>
      </div>

      <div class="eq-overview">
        <div>
          <div class="eq-overline">10-band graphic equalizer</div>
          <div class="eq-profile-line"><strong id="eqPresetName">Balanced</strong><span class="eq-headroom" id="eqHeadroomValue">Auto headroom · 0 dB</span></div>
        </div>
        <button class="eq-power-button" id="eqPowerToggle" data-action="toggle-eq" aria-pressed="true">
          <span class="eq-power-dot"></span><span id="eqPowerLabel">EQ On</span>
        </button>
      </div>

      <div class="eq-section-heading"><strong>Listening profiles</strong><span>Gentle, balanced tuning</span></div>
      <div class="eq-presets">
        <button class="eq-preset" data-action="eq-preset" data-preset="Balanced" aria-pressed="true"><span class="eq-preset-name">Balanced</span><small>Natural, unchanged tone</small></button>
        <button class="eq-preset" data-action="eq-preset" data-preset="Bass" aria-pressed="false"><span class="eq-preset-name">Bass</span><small>More low-end weight</small></button>
        <button class="eq-preset" data-action="eq-preset" data-preset="Vocal" aria-pressed="false"><span class="eq-preset-name">Vocal</span><small>Clearer voice presence</small></button>
        <button class="eq-preset" data-action="eq-preset" data-preset="Warm" aria-pressed="false"><span class="eq-preset-name">Warm</span><small>Softer, warmer balance</small></button>
        <button class="eq-preset" data-action="eq-preset" data-preset="Bright" aria-pressed="false"><span class="eq-preset-name">Bright</span><small>More detail and air</small></button>
        <button class="eq-preset" data-action="eq-preset" data-preset="Acoustic" aria-pressed="false"><span class="eq-preset-name">Acoustic</span><small>Gentle body and clarity</small></button>
      </div>

      <div class="eq-section-heading"><strong>Fine tuning</strong><span>±6 dB · 0.5 dB steps</span></div>
      <div class="eq-bands" aria-label="10-band equalizer">
        <label class="eq-band"><strong>31 Hz</strong><input class="eq-range" type="range" min="-6" max="6" step="0.5" value="0" data-eq-band="0" aria-label="31 hertz"><output class="eq-band-value" id="eqValue0">0 dB</output></label>
        <label class="eq-band"><strong>62 Hz</strong><input class="eq-range" type="range" min="-6" max="6" step="0.5" value="0" data-eq-band="1" aria-label="62 hertz"><output class="eq-band-value" id="eqValue1">0 dB</output></label>
        <label class="eq-band"><strong>125 Hz</strong><input class="eq-range" type="range" min="-6" max="6" step="0.5" value="0" data-eq-band="2" aria-label="125 hertz"><output class="eq-band-value" id="eqValue2">0 dB</output></label>
        <label class="eq-band"><strong>250 Hz</strong><input class="eq-range" type="range" min="-6" max="6" step="0.5" value="0" data-eq-band="3" aria-label="250 hertz"><output class="eq-band-value" id="eqValue3">0 dB</output></label>
        <label class="eq-band"><strong>500 Hz</strong><input class="eq-range" type="range" min="-6" max="6" step="0.5" value="0" data-eq-band="4" aria-label="500 hertz"><output class="eq-band-value" id="eqValue4">0 dB</output></label>
        <label class="eq-band"><strong>1 kHz</strong><input class="eq-range" type="range" min="-6" max="6" step="0.5" value="0" data-eq-band="5" aria-label="1 kilohertz"><output class="eq-band-value" id="eqValue5">0 dB</output></label>
        <label class="eq-band"><strong>2 kHz</strong><input class="eq-range" type="range" min="-6" max="6" step="0.5" value="0" data-eq-band="6" aria-label="2 kilohertz"><output class="eq-band-value" id="eqValue6">0 dB</output></label>
        <label class="eq-band"><strong>4 kHz</strong><input class="eq-range" type="range" min="-6" max="6" step="0.5" value="0" data-eq-band="7" aria-label="4 kilohertz"><output class="eq-band-value" id="eqValue7">0 dB</output></label>
        <label class="eq-band"><strong>8 kHz</strong><input class="eq-range" type="range" min="-6" max="6" step="0.5" value="0" data-eq-band="8" aria-label="8 kilohertz"><output class="eq-band-value" id="eqValue8">0 dB</output></label>
        <label class="eq-band"><strong>16 kHz</strong><input class="eq-range" type="range" min="-6" max="6" step="0.5" value="0" data-eq-band="9" aria-label="16 kilohertz"><output class="eq-band-value" id="eqValue9">0 dB</output></label>
      </div>
      <div class="eq-bottom-row">
        <p class="eq-safety-note">Auto headroom reduces output only when the EQ adds gain, helping keep peaks clean and prevent clipping.</p>
        <button class="eq-reset-button" data-action="reset-eq">Reset to Balanced</button>
      </div>

      <div class="audio-effects-title">Spatial audio</div>
      <div class="audio-effects-grid">
        <button class="audio-effect-card" id="dolbyAtmosToggle" data-action="toggle-dolby-atmos" aria-pressed="false"><span class="audio-effect-top"><span class="audio-effect-icon"><i data-lucide="sparkles"></i></span><span class="audio-effect-state" id="dolbyAtmosState">OFF</span></span><strong>Spatial audio</strong><small>HRTF binaural processing for a wider, headphone-friendly soundstage.</small></button>
      </div>
      <p class="audio-modal-note">Spatial audio uses HRTF binaural simulation, not Dolby-certified Atmos decoding. Headphones give the clearest effect.</p>
    </div>
  </div>

  <div class="status-toast" id="toast" role="status" aria-live="polite"></div>
  <input id="profileAvatarInput" type="file" accept="image/*" hidden aria-label="Choose profile photo">
  <audio id="audioPlayer" preload="metadata" crossorigin="anonymous"></audio>
  <audio id="audioPlayerSecondary" preload="metadata" crossorigin="anonymous" hidden aria-hidden="true"></audio>
  <script>

(function(){
  "use strict";
  const $=(selector,root)=> (root||document).querySelector(selector);
  const $$=(selector,root)=>Array.from((root||document).querySelectorAll(selector));
  const audioDecks=[$("#audioPlayer"),$("#audioPlayerSecondary")];
  let activeDeckIndex=0;
  let audio=audioDecks[activeDeckIndex];
  let spareAudio=audioDecks[1-activeDeckIndex];
  audioDecks.forEach(function(player){player.crossOrigin="anonymous";player.preload="auto";player.volume=1;});
  const API_BASE="https://jiosaavn-api.shagunchauhan299.workers.dev";
  const lyricsCache=new Map();
  let lyricsTrackKey="",lyricsTrack=null,lyricsMode="idle",lyricsRecord=null;
  let lyricsLines=[],lyricsPlainLines=[],lyricsWordLines=[],lyricsErrorMessage="",lyricsActiveIndex=-1,lyricsRequestId=0;
  let lyricsRetryAfterAt=0,lyricsLastRequestAt=0,lyricsRequestQueue=Promise.resolve();
  let lyricsLineNodes=[],lyricsFetchAbortController=null;
  let lyricsAutoScrollResumeTimer=0,lyricsAutoScrollPausedUntil=0;

  function nativeTouchFeedbackPlugin(){return window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.TouchFeedback?window.Capacitor.Plugins.TouchFeedback:null;}
  let hapticsEnabled=read("sonora-haptics",!!nativeTouchFeedbackPlugin())===true;
  const strings={
    en:{menu:"Sonic Boom",home:"Listen Now",search:"Search",discover:"New",yourLibrary:"Library",library:"Library",likedSongs:"Songs",recentlyPlayed:"Recently Played",createPlaylist:"New Playlist",yourCollection:"YOUR LIBRARY",yourPlaylists:"PLAYLISTS",profile:"My Profile",searchPlaceholder:"Search songs, artists, albums, playlists...",searchTitle:"Find your next favourite",searchSubtitle:"Search songs, artists, albums and playlists. We will help you get the spelling right.",recentSearches:"Recent searches",clearSearchHistory:"Clear",popularSearches:"Popular searches",searchSuggestions:"Suggestions",didYouMean:"Did you mean",searchFor:"Search for",searchNoSuggestions:"No quick matches yet. Search the full catalogue.",searchHint:"Try a song, artist, album or mood",trackTimeline:"TRACK TIMELINE",seekHint:"DRAG TO SEEK",freshFinds:"Fresh finds",madeFor:"Made for your moments",yourTaste:"Your music, your way",audioTitle:"Equalizer & Spatial Audio",audioSubtitle:"Fine-tune your sound with genre-ready profiles.",eqPresets:"Equalizer presets",presetFlat:"Flat",presetBassBoost:"Bass Boost",presetVocal:"Vocal",presetTrebleBoost:"Treble Boost",presetPop:"Pop",presetRock:"Rock",presetJazz:"Jazz",presetClassical:"Classical",presetDance:"Dance",presetHipHop:"Hip-Hop",presetAcoustic:"Acoustic",presetPodcast:"Podcast",presetRAndB:"R&B",presetElectronic:"Electronic",presetCustom:"Custom",immersiveModes:"Spatial audio",dolbyAtmos:"Dolby Atmos",dolbyAtmosDesc:"HRTF binaural spatial processing for a wider headphone soundstage.",audioModeNote:"Spatial audio uses HRTF binaural simulation, not Dolby-certified Atmos decoding. Headphones give the clearest effect.",liveLyrics:"Live Lyrics",lyricsSyncHint:"SYNCED TO YOUR SONG",lyricsEyebrow:"SONIC BOOM · LIVE LYRICS",lyricsDone:"Done",lyricsTryAgain:"Try again",interaction:"Interaction",hapticsOn:"Haptic feedback: On",hapticsOff:"Haptic feedback: Off",hapticsUnavailable:"Haptics unavailable on this device",hapticsNote:"Optional vibration feedback on supported mobile browsers.",keyboardShortcuts:"Shortcuts: Space/K play-pause · N/P next-previous · ←/→ seek · Shift+←/→ skip · M mute · +/- volume · Esc close"},
    hi:{menu:"Sonic Boom",home:"अभी सुनें",search:"खोजें",discover:"नया",yourLibrary:"लाइब्रेरी",library:"लाइब्रेरी",likedSongs:"गाने",recentlyPlayed:"हाल ही में सुने",createPlaylist:"नई प्लेलिस्ट",yourCollection:"आपकी लाइब्रेरी",yourPlaylists:"प्लेलिस्ट",profile:"मेरी प्रोफ़ाइल",searchPlaceholder:"गाने, कलाकार, एल्बम, प्लेलिस्ट खोजें...",searchTitle:"अपना अगला पसंदीदा गाना खोजें",searchSubtitle:"गाने, कलाकार, एल्बम और प्लेलिस्ट खोजें। स्पेलिंग में मदद भी मिलेगी।",recentSearches:"हाल की खोज",clearSearchHistory:"हटाएँ",popularSearches:"लोकप्रिय खोज",searchSuggestions:"सुझाव",didYouMean:"क्या आपका मतलब था",searchFor:"खोजें",searchNoSuggestions:"अभी कोई त्वरित सुझाव नहीं मिला। पूरी लाइब्रेरी में खोजें।",searchHint:"गाना, कलाकार, एल्बम या मूड खोजें",trackTimeline:"गाने की टाइमलाइन",seekHint:"आगे बढ़ाने के लिए खींचें",freshFinds:"नए गाने",madeFor:"आपके मूड के लिए",yourTaste:"आपका संगीत, आपका अंदाज़",audioTitle:"इक्वलाइज़र और स्पेशियल ऑडियो",audioSubtitle:"अलग-अलग म्यूज़िक स्टाइल के लिए तैयार साउंड प्रोफ़ाइल चुनें।",eqPresets:"इक्वलाइज़र प्रीसेट",presetFlat:"फ्लैट",presetBassBoost:"बास बूस्ट",presetVocal:"वोकल",presetTrebleBoost:"ट्रेबल बूस्ट",presetPop:"पॉप",presetRock:"रॉक",presetJazz:"जैज़",presetClassical:"क्लासिकल",presetDance:"डांस",presetHipHop:"हिप-हॉप",presetAcoustic:"एकॉस्टिक",presetPodcast:"पॉडकास्ट",presetRAndB:"आर एंड बी",presetElectronic:"इलेक्ट्रॉनिक",presetCustom:"कस्टम",immersiveModes:"स्पेशियल ऑडियो",dolbyAtmos:"Dolby Atmos",dolbyAtmosDesc:"हेडफ़ोन पर ज्यादा चौड़ा साउंडस्टेज देने के लिए HRTF बाइनॉरल स्पेशियल प्रोसेसिंग।",audioModeNote:"स्पेशियल ऑडियो HRTF बाइनॉरल सिमुलेशन का उपयोग करता है, Dolby-प्रमाणित Atmos डिकोडिंग नहीं। इसका सबसे अच्छा असर हेडफ़ोन पर मिलता है।",liveLyrics:"लाइव लिरिक्स",lyricsSyncHint:"गाने के साथ सिंक",lyricsEyebrow:"SONIC BOOM · लाइव लिरिक्स",lyricsDone:"बंद करें",lyricsTryAgain:"फिर कोशिश करें",interaction:"इंटरैक्शन",hapticsOn:"हैप्टिक फ़ीडबैक: चालू",hapticsOff:"हैप्टिक फ़ीडबैक: बंद",hapticsUnavailable:"इस डिवाइस पर हैप्टिक्स उपलब्ध नहीं",hapticsNote:"सपोर्टेड मोबाइल ब्राउज़र पर वैकल्पिक वाइब्रेशन फ़ीडबैक।",keyboardShortcuts:"शॉर्टकट: Space/K चलाएँ-रोकें · N/P अगला-पिछला · ←/→ आगे-पीछे · Shift+←/→ ट्रैक बदलें · M म्यूट · +/- आवाज़ · Esc बंद करें"}
  };
  if(!read("sonora-visual-refresh-v2",false)){save("sonora-theme","dark");save("sonora-visual-refresh-v2",true)}
  const state={
    page:"home",query:"",searchType:"all",libraryFilter:"playlists",results:[],searchPage:1,searchTotal:0,searchLimit:30,searchLoadingMore:false,searchHasMore:false,searchSource:"songs",searchArtistId:"",searchArtistName:"",current:null,queue:[],queueIndex:-1,streamIndex:-1,streamSwitching:false,
    liked:read("sonora-liked",[]),history:read("sonora-history",[]),playlists:read("sonora-playlists",[]),
    theme:read("sonora-theme","light"),language:"en",
    profile:read("sonora-profile",{name:"Music Lover",handle:"musiclover",bio:"Collecting songs, one listen at a time.",avatar:""}),
    shuffle:false,repeat:"off",streams:[],searchRequest:0,featured:null,discoverPlaylists:{},discoverCurrentId:"",listeningProfile:read("sonora-listening-profile-v1",{version:1,tracks:{}}),recommendationFeedback:read("sonora-recommendation-feedback-v1",[]),recommendations:[],recommendationRequest:0
  };
  if(!state.listeningProfile||typeof state.listeningProfile!=="object"||!state.listeningProfile.tracks||typeof state.listeningProfile.tracks!=="object")state.listeningProfile={version:1,tracks:{}};
  if(!Array.isArray(state.recommendationFeedback))state.recommendationFeedback=[];
  let activeListeningSession=null;
  let recommendationRefreshTimer=0;
  let recentSearches=read("sonora-search-history",[]);
  if(!Array.isArray(recentSearches))recentSearches=[];
  let searchSuggestTimer=0,searchSuggestRequest=0;
  const EQ_FREQUENCIES=[31,62,125,250,500,1000,2000,4000,8000,16000];
  const EQ_SETTINGS_VERSION=2;
  const EQ_BAND_LIMIT=6;
  const EQ_PRESETS={
    "Balanced":[0,0,0,0,0,0,0,0,0,0],
    "Bass":[0.5,1.2,2,1.4,0.5,0,0,0,0,0],
    "Vocal":[-0.8,-0.4,0,0.8,1.4,1.8,1.1,0.3,0,-0.3],
    "Warm":[1.2,1,0.6,0.3,0,-0.4,-0.7,-0.5,0,0],
    "Bright":[0,0,0,0,0,0.5,0.9,1.3,1.4,0.9],
    "Acoustic":[0.4,0.7,0.5,0.2,0.7,1.1,1.1,0.7,0.3,0]
  };
  const savedAudioSettings=read("sonora-audio-settings",{});
  const hasCurrentEqSettings=!!(savedAudioSettings&&savedAudioSettings.eqVersion===EQ_SETTINGS_VERSION);
  const supportedAudioPresets=Object.keys(EQ_PRESETS).concat(["Custom"]);
  const storedAudioSettings={
    eqVersion:EQ_SETTINGS_VERSION,
    bands:hasCurrentEqSettings&&Array.isArray(savedAudioSettings.bands)?savedAudioSettings.bands:[],
    eqEnabled:hasCurrentEqSettings?savedAudioSettings.eqEnabled!==false:true,
    dolbyAtmos:!!(savedAudioSettings&&savedAudioSettings.dolbyAtmos),
    preset:hasCurrentEqSettings&&supportedAudioPresets.includes(savedAudioSettings.preset)?savedAudioSettings.preset:"Balanced",
    crossfadeEnabled:savedAudioSettings&&typeof savedAudioSettings.crossfadeEnabled==="boolean"?savedAudioSettings.crossfadeEnabled:Number(savedAudioSettings&&savedAudioSettings.crossfadeSeconds)>0
  };
  // Legacy profiles are reset once because their large boosts could overload the output.
  try{localStorage.setItem("sonora-audio-settings",JSON.stringify(storedAudioSettings))}catch(e){}
  const audioSettings={
    eqVersion:EQ_SETTINGS_VERSION,
    bands:EQ_FREQUENCIES.map(function(_,index){const value=Number(storedAudioSettings.bands[index])||0;return Math.round(Math.max(-EQ_BAND_LIMIT,Math.min(EQ_BAND_LIMIT,value))*2)/2}),
    eqEnabled:storedAudioSettings.eqEnabled!==false,
    dolbyAtmos:!!storedAudioSettings.dolbyAtmos,
    preset:storedAudioSettings.preset||"Balanced",
    crossfadeEnabled:!!storedAudioSettings.crossfadeEnabled
  };
  const trackMap=new Map();
  const originalArtworkCache=read("sonora-original-artwork",{});
  const artistArtworkCache=read("sonora-artist-artwork",{});
  const artistArtworkJobs=new Map();
  const artworkJobs=new Map();
  const artworkQueue=[];
  let artworkActive=0;
  let searchTimer=0,toastTimer=0,sleepTimerId=0,playRequestId=0,streamStallTimer=0;
  let audioContext=null,mediaSources=[],deckGains=[],audioFilters=[],eqResponseFilters=[],audioGraph=null,audioGraphFailed=false;
  let eqHeadroomDb=0,eqSaveTimer=0;
  let crossfadeInProgress=false,crossfadeRequest=0,crossfadeTickTimer=0;
  let audioResumePromise=null,audioResumeRetryAfter=0;
  function resumeAudioContext(force){
    if(!audioContext||audioContext.state==="running")return Promise.resolve(true);
    if(audioContext.state==="closed")return Promise.resolve(false);
    if(force)audioResumeRetryAfter=0;
    if(Date.now()<audioResumeRetryAfter)return Promise.resolve(false);
    if(audioResumePromise)return audioResumePromise;
    audioResumePromise=audioContext.resume().then(function(){
      audioResumeRetryAfter=0;
      return audioContext&&audioContext.state==="running";
    }).catch(function(error){
      audioResumeRetryAfter=Date.now()+1800;
      console.warn("AudioContext resume was blocked; playback will retry after another user action.",error);
      return false;
    }).finally(function(){audioResumePromise=null});
    return audioResumePromise;
  }

  const iconPaths={
    "audio-lines":'<path d="M2 10v4M6 7v10M10 4v16M14 8v8M18 5v14M22 10v4"/>',
    house:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    compass:'<circle cx="12" cy="12" r="9"/><path d="m16.2 7.8-2.5 5.9-5.9 2.5 2.5-5.9z"/>',
    library:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z"/><path d="M4 7h16M8 3v17"/>',
    heart:'<path d="M20.8 8.8c0 5.2-8.8 11.2-8.8 11.2S3.2 14 3.2 8.8A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.8 2.7Z"/>',
    "clock-3":'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    "plus-square":'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 8v8M8 12h8"/>',
    "sun-moon":'<path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/><circle cx="12" cy="12" r="4"/><path d="M19 3a6 6 0 0 0 2 11 8 8 0 0 1-2-11Z"/>',
    "sliders-horizontal":'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',
    play:'<path d="m8 5 11 7-11 7z" fill="currentColor" stroke="none"/>',
    pause:'<path d="M8 5h3v14H8zM15 5h3v14h-3z" fill="currentColor" stroke="none"/>',
    shuffle:'<path d="m18 14 3 3-3 3M3 7h2.5c5 0 7 10 12 10H21M18 4l3 3-3 3M3 17h2.5c1.5 0 2.7-1.1 3.8-2.7M14 9.7c1.1-1.6 2.2-2.7 3.5-2.7H21"/>',
    "skip-back":'<path d="M5 5v14M19 5 8 12l11 7z"/>',
    "skip-forward":'<path d="M19 5v14M5 5l11 7-11 7z"/>',
    repeat:'<path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/>',
    "list-music":'<path d="M10 5h11M10 10h11M10 15h6"/><path d="M4 18V6l5-1v12"/><circle cx="3.5" cy="18" r="2"/>',
    "maximize-2":'<path d="M15 3h6v6M14 10l7-7M9 21H3v-6M10 14l-7 7"/>',
    "volume-2":'<path d="M4 10v4h4l5 4V6l-5 4z"/><path d="M17 9a5 5 0 0 1 0 6M19 5a10 10 0 0 1 0 14"/>',
    "chevron-down":'<path d="m6 9 6 6 6-6"/>',
    x:'<path d="m6 6 12 12M18 6 6 18"/>',
    "list-plus":'<path d="M3 6h13M3 11h13M3 16h8"/><path d="M18 15v7M14.5 18.5h7"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    "music-2":'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    sparkles:'<path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7zM19 15l1 2.5 2.5 1-2.5 1L19 22l-1-2.5-2.5-1 2.5-1z"/>',
    check:'<path d="m5 12 4 4L19 6"/>',
    disc:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 3v2M21 12h-2"/>',
    user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    arrow:'<path d="M7 17 17 7M7 7h10v10"/>'
  };
  function iconMarkup(name){
    return '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(iconPaths[name]||iconPaths.disc)+'</svg>';
  }
  function icons(root){
    const scope=root&&typeof root.querySelectorAll==="function"?root:document;
    scope.querySelectorAll("[data-lucide]").forEach(function(node){
      const svg=iconMarkup(node.getAttribute("data-lucide"));
      if(node.tagName.toLowerCase()==="i"){node.outerHTML=svg}
      else{node.innerHTML=svg}
    });
  }
  function read(key,fallback){try{const value=localStorage.getItem(key);return value?JSON.parse(value):fallback}catch(e){return fallback}}
  function save(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch(e){toast("This browser could not save your library.")}}
  // Artwork-led ambient background palette.
  let ambientPaletteColors=[[112,91,196],[193,112,151],[67,143,151]];
  let ambientArtworkUrl="";
  let ambientPaletteRequest=0;
  const ambientPaletteCache=new Map();

  function clampAmbient(value,min,max){return Math.max(min,Math.min(max,value))}
  function ambientRgbToHsl(r,g,b){
    r/=255;g/=255;b/=255;
    const max=Math.max(r,g,b),min=Math.min(r,g,b),delta=max-min;
    let h=0,s=0,l=(max+min)/2;
    if(delta){
      s=delta/(1-Math.abs(2*l-1));
      if(max===r)h=((g-b)/delta)%6;
      else if(max===g)h=(b-r)/delta+2;
      else h=(r-g)/delta+4;
      h=(h*60+360)%360;
    }
    return [h,s,l];
  }
  function ambientHslToRgb(h,s,l){
    h=((h%360)+360)%360;
    const c=(1-Math.abs(2*l-1))*s;
    const x=c*(1-Math.abs((h/60)%2-1));
    const m=l-c/2;
    let rgb;
    if(h<60)rgb=[c,x,0];
    else if(h<120)rgb=[x,c,0];
    else if(h<180)rgb=[0,c,x];
    else if(h<240)rgb=[0,x,c];
    else if(h<300)rgb=[x,0,c];
    else rgb=[c,0,x];
    return rgb.map(function(value){return Math.round((value+m)*255)});
  }
  function ambientPaletteForTheme(colors,theme){
    return colors.map(function(color,index){
      const hsl=ambientRgbToHsl(color[0],color[1],color[2]);
      const variation=[0,.035,-.025][index]||0;
      if(theme==="light"){
        return ambientHslToRgb(hsl[0],clampAmbient(hsl[1]*.62+.10,.22,.58),clampAmbient(.72+(hsl[2]-.5)*.16+variation,.64,.82));
      }
      return ambientHslToRgb(hsl[0],clampAmbient(hsl[1]*1.12,.42,.94),clampAmbient(.34+hsl[2]*.24+variation,.29,.57));
    });
  }
  function applyAmbientPalette(colors,theme){
    const background=$("#nowPlaying .np-bg");
    if(!background)return;
    const themed=ambientPaletteForTheme(colors||ambientPaletteColors,theme||state.theme);
    ["--np-bg-c1","--np-bg-c2","--np-bg-c3"].forEach(function(key,index){
      const color=themed[index]||themed[0];
      background.style.setProperty(key,"rgb("+color[0]+" "+color[1]+" "+color[2]+")");
    });
    background.dataset.paletteTheme=theme||state.theme;
  }
  function fallbackAmbientPalette(seed){
    let hash=2166136261;
    const value=String(seed||"sonic-boom");
    for(let i=0;i<value.length;i++){hash^=value.charCodeAt(i);hash=Math.imul(hash,16777619)}
    const hue=(hash>>>0)%360;
    return [hue,hue+83,hue+187].map(function(item,index){
      return ambientHslToRgb(item, index===0?.72:.62, index===0?.48:.52);
    });
  }
  function extractArtworkPalette(url){
    return new Promise(function(resolve){
      const image=new Image();
      let settled=false;
      const finish=function(palette){if(settled)return;settled=true;resolve(palette)};
      image.crossOrigin="anonymous";
      image.decoding="async";
      image.onload=function(){
        try{
          const canvas=document.createElement("canvas");
          canvas.width=40;canvas.height=40;
          const context=canvas.getContext("2d",{willReadFrequently:true});
          if(!context){finish(null);return}
          context.drawImage(image,0,0,40,40);
          const pixels=context.getImageData(0,0,40,40).data;
          const buckets=Array.from({length:72},function(){return {r:0,g:0,b:0,score:0,hue:0,light:0}});
          for(let i=0;i<pixels.length;i+=4){
            const alpha=pixels[i+3]/255;
            if(alpha<.55)continue;
            const rgb=[pixels[i],pixels[i+1],pixels[i+2]];
            const hsl=ambientRgbToHsl(rgb[0],rgb[1],rgb[2]);
            if(hsl[2]<.07||hsl[2]>.94||hsl[1]<.16)continue;
            const hueBin=Math.min(23,Math.floor(hsl[0]/15));
            const lightBin=Math.min(2,Math.floor(hsl[2]*3));
            const bucket=buckets[hueBin*3+lightBin];
            const weight=alpha*(.45+hsl[1]);
            bucket.r+=rgb[0]*weight;bucket.g+=rgb[1]*weight;bucket.b+=rgb[2]*weight;
            bucket.score+=weight;bucket.hue+=hsl[0]*weight;bucket.light+=hsl[2]*weight;
          }
          const ranked=buckets.filter(function(bucket){return bucket.score>0}).sort(function(a,b){return b.score-a.score});
          if(!ranked.length){finish(null);return}
          const chosen=[];
          ranked.forEach(function(bucket){
            if(chosen.length>=3)return;
            const hue=bucket.hue/bucket.score,light=bucket.light/bucket.score;
            const distinct=chosen.every(function(item){
              const otherHue=item.hue;
              const hueGap=Math.min(Math.abs(hue-otherHue),360-Math.abs(hue-otherHue));
              return hueGap>32||Math.abs(light-item.light)>.13;
            });
            if(distinct)chosen.push({bucket:bucket,hue:hue,light:light});
          });
          if(chosen.length<3){
            ranked.forEach(function(bucket){
              if(chosen.length>=3)return;
              if(chosen.some(function(item){return item.bucket===bucket}))return;
              chosen.push({bucket:bucket,hue:bucket.hue/bucket.score,light:bucket.light/bucket.score});
            });
          }
          const palette=chosen.slice(0,3).map(function(item){
            const bucket=item.bucket;
            return [Math.round(bucket.r/bucket.score),Math.round(bucket.g/bucket.score),Math.round(bucket.b/bucket.score)];
          });
          while(palette.length<3){
            const base=ambientRgbToHsl(palette[0][0],palette[0][1],palette[0][2]);
            palette.push(ambientHslToRgb(base[0]+palette.length*67,clampAmbient(base[1],.45,.85),clampAmbient(base[2]+(palette.length%2?.10:-.08),.30,.72)));
          }
          finish(palette);
        }catch(error){finish(null)}
      };
      image.onerror=function(){finish(null)};
      image.src=url;
      setTimeout(function(){finish(null)},4500);
    });
  }
  function setAmbientArtwork(url){
    const background=$("#nowPlaying .np-bg");
    if(!background)return;
    let artworkUrl="";
    try{
      if(url){
        const parsed=new URL(String(url),location.href);
        if(parsed.protocol==="https:"||parsed.protocol==="http:")artworkUrl=parsed.href;
      }
    }catch(error){}
    if(artworkUrl){
      const cssUrl='url("'+artworkUrl.replace(/["\\\r\n]/g,"")+'")';
      background.style.setProperty("--np-artwork",cssUrl);
    }else background.style.removeProperty("--np-artwork");
    if(artworkUrl===ambientArtworkUrl)return;
    ambientArtworkUrl=artworkUrl;
    const request=++ambientPaletteRequest;
    const cached=artworkUrl&&ambientPaletteCache.get(artworkUrl);
    const fallback=cached||fallbackAmbientPalette(artworkUrl||"sonic-boom-default");
    ambientPaletteColors=fallback;
    applyAmbientPalette(ambientPaletteColors,state.theme);
    if(!artworkUrl||cached)return;
    // Palette extraction is decorative. Run it only when the browser has idle time,
    // so decoding a new cover never competes with scrolling or audio controls.
    scheduleSonicIdleTask(function(){
      if(request!==ambientPaletteRequest)return;
      extractArtworkPalette(artworkUrl).then(function(palette){
        if(request!==ambientPaletteRequest||!palette)return;
        ambientPaletteColors=palette;
        ambientPaletteCache.set(artworkUrl,palette);
        if(ambientPaletteCache.size>48){
          const oldest=ambientPaletteCache.keys().next().value;
          ambientPaletteCache.delete(oldest);
        }
        applyAmbientPalette(ambientPaletteColors,state.theme);
      });
    },2200);
  }


  function connectAtmosReflections(context,spatialBus,spatialMix){
    // Extra cross-ear reflections reinforce the HRTF virtual-speaker image.
    // They are deliberately low-level and filtered to avoid harsh combing.
    spatialBus.connect(spatialMix);
    const splitter=context.createChannelSplitter(2);
    const merger=context.createChannelMerger(2);
    splitter.channelCount=2;
    splitter.channelCountMode="explicit";
    splitter.channelInterpretation="discrete";
    spatialBus.connect(splitter);
    const taps=[
      {input:0,output:1,time:.014,gain:.19},
      {input:1,output:0,time:.019,gain:.17}
    ];
    taps.forEach(function(tap){
      const delay=context.createDelay(.08);
      delay.delayTime.value=tap.time;
      const tone=context.createBiquadFilter();
      tone.type="lowpass";
      tone.frequency.value=6800;
      tone.Q.value=.707;
      const level=context.createGain();
      level.gain.value=tap.gain;
      splitter.connect(delay,tap.input,0);
      delay.connect(tone);
      tone.connect(level);
      level.connect(merger,0,tap.output);
    });
    merger.connect(spatialMix);
    return {splitter:splitter,merger:merger};
  }
   function saveAudioSettings(){audioSettings.eqVersion=EQ_SETTINGS_VERSION;save("sonora-audio-settings",audioSettings)}
   function updateCrossfadeToggleUI(){
     const toggle=$("#crossfadeToggle");if(!toggle)return;
     const enabled=!!audioSettings.crossfadeEnabled;
     toggle.textContent="Crossfade: "+(enabled?"On":"Off");
     toggle.classList.toggle("active",enabled);
     toggle.setAttribute("aria-pressed",String(enabled));
   }
  function calculateEqHeadroomDb(){
    if(!audioContext||!eqResponseFilters.length)return 0;
    const sampleCount=768;
    const maxFrequency=Math.max(1000,Math.min(20000,(audioContext.sampleRate||44100)*.45));
    const frequencies=new Float32Array(sampleCount);
    const combined=new Float32Array(sampleCount);combined.fill(1);
    const magnitude=new Float32Array(sampleCount);
    const phase=new Float32Array(sampleCount);
    for(let index=0;index<sampleCount;index++)frequencies[index]=20*Math.pow(maxFrequency/20,index/(sampleCount-1));
    const targetBands=audioSettings.eqEnabled?audioSettings.bands:EQ_FREQUENCIES.map(function(){return 0});
    eqResponseFilters.forEach(function(filter,index){
      filter.gain.value=targetBands[index]||0;
      filter.getFrequencyResponse(frequencies,magnitude,phase);
      for(let point=0;point<sampleCount;point++)combined[point]*=Math.max(0.000001,magnitude[point]);
    });
    let peakDb=0;
    for(let point=0;point<sampleCount;point++){
      const level=20*Math.log10(Math.max(0.000001,combined[point]));
      if(level>peakDb)peakDb=level;
    }
    return Math.max(0,peakDb+1);
  }
  function updateEqHeadroomDisplay(){
    const node=$("#eqHeadroomValue");if(!node)return;
    node.textContent=eqHeadroomDb>.05?"Auto headroom · −"+eqHeadroomDb.toFixed(1)+" dB":"Auto headroom · 0 dB";
  }
  function applyAudioSettings(){
    if(!audioGraph||!audioContext)return;
    const now=audioContext.currentTime;
    const targetBands=audioSettings.eqEnabled?audioSettings.bands:EQ_FREQUENCIES.map(function(){return 0});
    eqHeadroomDb=calculateEqHeadroomDb();
    audioFilters.forEach(function(filter,index){
      filter.gain.cancelScheduledValues(now);
      filter.gain.setTargetAtTime(targetBands[index]||0,now,.075);
    });
    audioGraph.eqHeadroom.gain.cancelScheduledValues(now);
    audioGraph.eqHeadroom.gain.setTargetAtTime(Math.pow(10,-eqHeadroomDb/20),now,.09);
    const spatial=audioSettings.dolbyAtmos;
    audioGraph.directLeft.gain.setTargetAtTime(spatial?.38:1,now,.14);
    audioGraph.directRight.gain.setTargetAtTime(spatial?.38:1,now,.14);
    audioGraph.spatialMix.gain.setTargetAtTime(spatial?.88:0,now,.14);
    updateEqHeadroomDisplay();
  }
  function configureHrtfPanner(panner,x){
    // HRTF renders each mono channel as a virtual source around the listener.
    // Keep distance attenuation disabled so spatial positioning does not lower volume.
    try{panner.panningModel="HRTF"}catch(error){panner.panningModel="equalpower"}
    panner.distanceModel="linear";
    panner.refDistance=1;
    panner.maxDistance=10000;
    panner.rolloffFactor=0;
    panner.coneInnerAngle=360;
    panner.coneOuterAngle=360;
    panner.coneOuterGain=1;
    if(panner.positionX&&typeof panner.positionX.setValueAtTime==="function"){
      const now=audioContext.currentTime;
      panner.positionX.setValueAtTime(x,now);
      panner.positionY.setValueAtTime(0,now);
      panner.positionZ.setValueAtTime(-.85,now);
    }else if(typeof panner.setPosition==="function"){
      panner.setPosition(x,0,-.82);
    }
  }
  function ensureAudioGraph(){
    if(audioGraph){resumeAudioContext();return true}
    if(audioGraphFailed)return false;
    const activeSource=audio.currentSrc||audio.src;
    if(!activeSource){toast("Start a song before enabling audio effects.");return false}
    // Music streams are cross-origin. The audio elements are configured with
    // crossOrigin="anonymous" before any stream is loaded, so Web Audio may process them.
    if(audio.crossOrigin!=="anonymous"){
      toast("Reload the song before using audio effects.");
      return false;
    }
    const AudioContextConstructor=window.AudioContext||window.webkitAudioContext;
    if(!AudioContextConstructor){audioGraphFailed=true;toast("Audio effects are unavailable; music playback will continue normally.");return false}
    let safeBypass=null,deckMixer=null;
    try{
      audioContext=new AudioContextConstructor();
      const contextForRecovery=audioContext;
      audioContext.addEventListener("statechange",function(){
        if(contextForRecovery!==audioContext)return;
        if(contextForRecovery.state==="suspended"&&!audio.paused)resumeAudioContext();
        if(contextForRecovery.state==="running"&&audioGraph&&audioGraph.safeBypass){
          const now=contextForRecovery.currentTime;
          audioGraph.safeBypass.gain.cancelScheduledValues(now);
          audioGraph.safeBypass.gain.setTargetAtTime(0,now,.055);
        }
      });
      mediaSources=audioDecks.map(function(player){return audioContext.createMediaElementSource(player)});
      deckGains=audioDecks.map(function(_,index){const gain=audioContext.createGain();gain.gain.value=index===activeDeckIndex?1:0;return gain});
      deckMixer=audioContext.createGain();deckMixer.channelCount=2;deckMixer.channelCountMode="explicit";deckMixer.channelInterpretation="speakers";
      mediaSources.forEach(function(source,index){source.connect(deckGains[index]);deckGains[index].connect(deckMixer)});
      safeBypass=audioContext.createGain();safeBypass.gain.value=1;deckMixer.connect(safeBypass);safeBypass.connect(audioContext.destination);
      let previous=deckMixer;
      audioFilters=EQ_FREQUENCIES.map(function(frequency){
        const filter=audioContext.createBiquadFilter();
        filter.type="peaking";filter.frequency.value=frequency;filter.Q.value=1.15;filter.gain.value=0;
        previous.connect(filter);previous=filter;return filter;
      });
      eqResponseFilters=EQ_FREQUENCIES.map(function(frequency){
        const probe=audioContext.createBiquadFilter();
        probe.type="peaking";probe.frequency.value=frequency;probe.Q.value=1.15;probe.gain.value=0;
        return probe;
      });
      const eqHeadroom=audioContext.createGain();eqHeadroom.gain.value=1;
      previous.connect(eqHeadroom);previous=eqHeadroom;
      const splitter=audioContext.createChannelSplitter(2);splitter.channelCount=2;splitter.channelCountMode="explicit";splitter.channelInterpretation="discrete";
      const merger=audioContext.createChannelMerger(2),directLeft=audioContext.createGain(),directRight=audioContext.createGain();
      const hrtfLeft=audioContext.createPanner(),hrtfRight=audioContext.createPanner();configureHrtfPanner(hrtfLeft,-1.05);configureHrtfPanner(hrtfRight,1.05);
      const spatialBus=audioContext.createGain();spatialBus.channelCount=2;spatialBus.channelCountMode="explicit";spatialBus.channelInterpretation="speakers";
      const spatialMix=audioContext.createGain();spatialMix.gain.value=0;
      const stereoSum=audioContext.createGain();stereoSum.channelCount=2;stereoSum.channelCountMode="explicit";stereoSum.channelInterpretation="speakers";
      previous.connect(splitter);
      splitter.connect(directLeft,0);directLeft.connect(merger,0,0);
      splitter.connect(directRight,1);directRight.connect(merger,0,1);
      splitter.connect(hrtfLeft,0);splitter.connect(hrtfRight,1);hrtfLeft.connect(spatialBus);hrtfRight.connect(spatialBus);
      connectAtmosReflections(audioContext,spatialBus,spatialMix);
      merger.connect(stereoSum);spatialMix.connect(stereoSum);
      const master=audioContext.createGain();
      // Keep the music path transparent: avoid broadband compression and makeup gain,
      // which can flatten transients and make already-mastered tracks sound less clear.
      // A fast, low-ceiling limiter is retained only as a final clipping guard.
      const limiter=audioContext.createDynamicsCompressor();
      limiter.threshold.value=-1;
      limiter.knee.value=0;
      limiter.ratio.value=20;
      limiter.attack.value=.002;
      limiter.release.value=.1;
      stereoSum.connect(master);
      master.gain.value=1;
      master.connect(limiter);
      limiter.connect(audioContext.destination);
      audioGraph={safeBypass:safeBypass,deckGains:deckGains,directLeft:directLeft,directRight:directRight,spatialMix:spatialMix,eqHeadroom:eqHeadroom};
      applyAudioSettings();
      resumeAudioContext().then(function(running){
        if(running&&audioGraph&&audioGraph.safeBypass){
          const now=audioContext.currentTime;
          audioGraph.safeBypass.gain.setTargetAtTime(0,now,.055);
        }
      });
      return true;
    }catch(error){
      try{
        if(safeBypass){
          deckGains.forEach(function(gain){gain.gain.setValueAtTime(1,audioContext.currentTime)});
          safeBypass.gain.setValueAtTime(1,audioContext.currentTime);
        }else if(deckMixer){
          deckGains.forEach(function(gain){gain.gain.setValueAtTime(1,audioContext.currentTime)});
          deckMixer.connect(audioContext.destination);
        }else{
          mediaSources.forEach(function(source){source.disconnect();source.connect(audioContext.destination)});
        }
      }catch(fallbackError){console.warn("Could not restore direct audio output.",fallbackError)}
      audioGraph=null;audioFilters=[];eqResponseFilters=[];audioGraphFailed=true;
      if(audioContext&&audioContext.state==="suspended")audioContext.resume().catch(function(){});
      console.warn("Audio effects unavailable; direct playback is preserved.",error);toast("Audio effects unavailable; music playback will continue normally.");
      return false;
    }
  }
  function updateAudioEffectsUI(){
    const modal=$("#equalizerModal");if(!modal)return;
    const enabled=audioSettings.eqEnabled!==false;
    $$("[data-eq-band]",modal).forEach(function(input){
      const index=Number(input.dataset.eqBand),value=audioSettings.bands[index]||0;
      input.value=String(value);input.disabled=!enabled;
      const label=$("#eqValue"+index,modal);
      if(label)label.textContent=(value>0?"+":"")+value.toFixed(1).replace(/\.0$/,"")+" dB";
    });
    $("#eqPresetName",modal).textContent=audioSettings.preset||"Custom";
    $$(".eq-preset",modal).forEach(function(button){
      const active=button.dataset.preset===audioSettings.preset;
      button.classList.toggle("active",active);button.setAttribute("aria-pressed",String(active));button.disabled=!enabled;
    });
    const power=$("#eqPowerToggle",modal);
    power.classList.toggle("is-off",!enabled);power.setAttribute("aria-pressed",String(enabled));
    $("#eqPowerLabel",modal).textContent=enabled?"EQ On":"EQ Off";
    const atmos=$("#dolbyAtmosToggle",modal);
    atmos.classList.toggle("active",audioSettings.dolbyAtmos);atmos.setAttribute("aria-pressed",String(audioSettings.dolbyAtmos));
    $("#dolbyAtmosState",modal).textContent=audioSettings.dolbyAtmos?"ON":"OFF";
    updateEqHeadroomDisplay();
  }
  function setEqualizerPreset(name){
    if(!Object.prototype.hasOwnProperty.call(EQ_PRESETS,name)||!audioSettings.eqEnabled)return;
    audioSettings.bands=EQ_PRESETS[name].slice();audioSettings.preset=name;
    if(!audioGraph)ensureAudioGraph();
    applyAudioSettings();saveAudioSettings();updateAudioEffectsUI();toast(name+" profile applied");
  }
  function resetEqualizer(){
    audioSettings.eqEnabled=true;
    audioSettings.bands=EQ_PRESETS.Balanced.slice();
    audioSettings.preset="Balanced";
    if(!audioGraph)ensureAudioGraph();
    applyAudioSettings();saveAudioSettings();updateAudioEffectsUI();toast("Equalizer reset to Balanced");
  }
  function toggleEqualizer(){
    audioSettings.eqEnabled=!audioSettings.eqEnabled;
    if(audioSettings.eqEnabled&&!audioGraph)ensureAudioGraph();
    applyAudioSettings();saveAudioSettings();updateAudioEffectsUI();
    toast(audioSettings.eqEnabled?"Equalizer on":"Equalizer bypassed");
  }
  function esc(value){return String(value==null?"":value).replace(/[&<>"']/g,function(ch){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]})}
  function imageOf(value){
    if(Array.isArray(value)){
      const choices=value.filter(function(item){return item&&(item.url||item.link)}).slice();
      const dimensions=function(item){
        const quality=String(item.quality||item.label||"");
        const match=quality.match(/(\d{2,4})\s*x\s*(\d{2,4})/i);
        return match?Number(match[1])*Number(match[2]):0;
      };
      choices.sort(function(a,b){return dimensions(b)-dimensions(a)});
      const best=choices[0];
      return best?(best.url||best.link):"";
    }
    if(typeof value==="string")return value;
    return value&&typeof value==="object"?(value.url||value.link||""):"";
  }
  function artistOf(value){
    if(typeof value==="string"){
      const text=value.trim();
      return !text||/^(?:\\[object Object\\][,\\s]*)+$/i.test(text)||text.includes("[object Object]")?"":text;
    }
    if(Array.isArray(value)){
      return value.map(function(item){
        if(typeof item==="string")return item.trim();
        if(!item||typeof item!=="object")return "";
        return artistOf(item.name||item.title||item.label||item.artist||item.artists||item.primary);
      }).filter(Boolean).filter(function(name,index,all){return all.findIndex(function(other){return other.toLowerCase()===name.toLowerCase()})===index}).join(", ");
    }
    if(value&&typeof value==="object"){
      if(Array.isArray(value.primary))return artistOf(value.primary);
      if(Array.isArray(value.items))return artistOf(value.items);
      if(value.name||value.title||value.label)return artistOf(value.name||value.title||value.label);
      if(value.artist)return artistOf(value.artist);
    }
    return "";
  }
  function normalizeSong(raw){
    const s=raw||{},artists=s.artists||{},more=s.more_info||{};
    const artist=artistOf(s.primaryArtists)||artistOf(s.singers)||artistOf(artists)||artistOf(s.artist)||artistOf(more.artistMap)||artistOf(more.singers)||"Unknown artist";
    return {id:String(s.id||s.songId||""),title:s.name||s.title||"Unknown title",artist:artist,album:(s.album&&s.album.name)||s.album||"",image:imageOf(s.image)||imageOf(s.thumbnail)||imageOf(s.album&&s.album.image)||imageOf(s.album&&s.album.thumbnail)||imageOf(more.image)||"",duration:Number(s.duration||0),url:s.url||"",language:s.language||"",downloadUrl:s.downloadUrl||[],raw:s.raw||s};
  }
  function toast(message){
    const node=$("#toast");if(!node)return;
    node.textContent=message;node.classList.add("show");
    clearTimeout(toastTimer);toastTimer=setTimeout(function(){node.classList.remove("show")},2600);
  }
  async function api(path){
    const endpoint=API_BASE+"/api"+(path.charAt(0)==="/"?"":"/")+path;
    let lastError=null;
    for(let attempt=0;attempt<2;attempt++){
      const controller=new AbortController();
      const timeout=setTimeout(function(){controller.abort()},14000);
      try{
        const response=await fetch(endpoint,{headers:{accept:"application/json"},signal:controller.signal});
        let body;
        try{body=await response.json()}catch(error){throw new Error("The music service returned an unreadable response.")}
        if(body&&body.success===false){
          const rejected=new Error(body.message||"The music service could not complete that request.");
          rejected.retryable=false;
          throw rejected;
        }
        if(!response.ok){
          const failure=new Error("Music service request failed ("+response.status+").");
          failure.retryable=response.status===429||response.status>=500;
          throw failure;
        }
        if(!body||!Object.prototype.hasOwnProperty.call(body,"data"))throw new Error("The music service returned no data.");
        return body.data;
      }catch(error){
        lastError=error;
        if(error&&error.retryable===false)throw error;
        if(attempt===1)throw error;
        await new Promise(function(resolve){setTimeout(resolve,300*(attempt+1))});
      }finally{clearTimeout(timeout)}
    }
    throw lastError||new Error("The music service is unavailable.");
  }
  function setTheme(theme){
    state.theme=theme==="light"?"light":"dark";
    document.body.setAttribute("data-theme",state.theme);
    applyAmbientPalette(ambientPaletteColors,state.theme);
    save("sonora-theme",state.theme);
    const meta=$('meta[name="theme-color"]');if(meta)meta.content=state.theme==="dark"?"#000000":"#ffffff";
    const label=state.theme==="dark"?"Dark Mode":"Light Mode";
    const sideLabel=$("#sidebarThemeLabel");if(sideLabel)sideLabel.textContent=label;
    const themeButton=$("#themeToggle");
    if(themeButton){
      const next=state.theme==="dark"?"Switch to light theme":"Switch to dark theme";
      themeButton.title=next;themeButton.setAttribute("aria-label",next);
    }
    const sideButton=$("#sidebarThemeToggle");
    if(sideButton)sideButton.setAttribute("aria-pressed",String(state.theme==="dark"));
    $$('[data-action="theme-dark"]').forEach(function(button){
      button.classList.toggle("active",state.theme==="dark");button.setAttribute("aria-pressed",String(state.theme==="dark"));
    });
    $$('[data-action="theme-light"]').forEach(function(button){
      button.classList.toggle("active",state.theme==="light");button.setAttribute("aria-pressed",String(state.theme==="light"));
    });
  }
  function setLanguage(){
    state.language="en";save("sonora-language","en");
    $$("[data-i18n]").forEach(function(node){const key=node.getAttribute("data-i18n");if(strings.en[key])node.textContent=strings.en[key]});
    $("#globalSearch").placeholder=strings.en.searchPlaceholder;
    updateHapticsToggle();
  }
  function hapticsSupported(){return !!nativeTouchFeedbackPlugin()||(typeof navigator!=="undefined"&&typeof navigator.vibrate==="function")}
  function updateHapticsToggle(){
    const button=$("#hapticsToggle");if(!button)return;
    const copy=strings[state.language]||strings.en;
    const supported=hapticsSupported();
    button.disabled=!supported;
    button.textContent=supported?(hapticsEnabled?copy.hapticsOn:copy.hapticsOff):copy.hapticsUnavailable;
    button.classList.toggle("active",supported&&hapticsEnabled);
    button.setAttribute("aria-pressed",String(supported&&hapticsEnabled));
    button.title=copy.hapticsNote;
  }
  let lastHapticAt=0;
  function triggerHaptic(kind){
    if(!hapticsEnabled||!hapticsSupported())return;
    const now=Date.now();
    if(now-lastHapticAt<180)return;
    lastHapticAt=now;
    const nativeFeedback=nativeTouchFeedbackPlugin();
    if(nativeFeedback&&typeof nativeFeedback.impact==="function"){
      try{
        const pending=nativeFeedback.impact({style:kind==="confirm"?"confirm":"light"});
        if(pending&&typeof pending.catch==="function")pending.catch(function(){});
        return;
      }catch(error){}
    }
    try{navigator.vibrate(kind==="track"?[8,18,8]:kind==="confirm"?12:7)}catch(error){}
  }
  let nowPlayingCloseTimer=0;
  function openNowPlaying(){
    const view=$("#nowPlaying");if(!view||!state.current)return false;
    const wasOpen=view.classList.contains("open");
    clearTimeout(nowPlayingCloseTimer);
    view.style.display="block";
    view.classList.remove("closing");
    view.setAttribute("aria-hidden","false");
    if(!wasOpen){
      view.scrollTop=0;
      requestAnimationFrame(function(){
        requestAnimationFrame(function(){
          if(view.style.display==="block"&&!view.classList.contains("closing"))view.classList.add("open");
        });
      });
    }
    return !wasOpen;
  }
  function closeNowPlaying(){
    const view=$("#nowPlaying");
    if(!view||(!view.classList.contains("open")&&!view.classList.contains("closing")&&view.style.display!=="block"))return false;
    view.classList.remove("open");
    view.classList.add("closing");
    view.setAttribute("aria-hidden","true");
    clearTimeout(nowPlayingCloseTimer);
    nowPlayingCloseTimer=setTimeout(function(){
      if(!view.classList.contains("open")){
        view.classList.remove("closing");
        view.style.display="";
      }
    },380);
    return true;
  }
  function nav(page){
    if(state.page===page)return;
    state.page=page;
    $$("[data-page]").forEach(function(node){
      const active=node.dataset.page===page;
      node.classList.toggle("active",active);
      if(active)node.setAttribute("aria-current","page");else node.removeAttribute("aria-current");
    });
    const pageLabels={home:"Listen Now",discover:"New",search:"Search",library:"Library",liked:"Songs",recent:"Recently Played",profile:"Music Profile"};
    $("#crumb").textContent=pageLabels[page]||page.toUpperCase().replace("-"," ");
    if(page==="home")renderHome();
    else if(page==="search")renderSearchPage();
    else if(page==="discover")renderDiscover();
    else if(page==="library")renderLibrary();
    else if(page==="liked")renderLiked();
    else if(page==="recent")renderRecent();
    else if(page==="profile"){
      renderProfile();
      const profileContent=$("#content");
      if(profileContent){
        profileContent.style.scrollBehavior="auto";
        profileContent.scrollTop=0;
        profileContent.scrollTo(0,0);
        requestAnimationFrame(function(){
          if(profileContent.isConnected){profileContent.scrollTop=0;profileContent.scrollTo(0,0);}
        });
      }
    }
    else if(page.indexOf("playlist:")===0)renderPlaylist(page.slice(9));
    icons();
  }
  function formatTime(seconds){const n=Math.floor(Number(seconds)||0);return Math.floor(n/60)+":"+String(n%60).padStart(2,"0")}
  let timelineSeekInputs=[];
  let playbackUiFrame=0,playbackUiLastFrame=0,playbackUiLastLyrics=0,playbackUiLastSecond=-1,playbackUiTrackId="";
  function renderPlaybackUiFrame(timestamp,forceLyrics){
    const currentTime=Number.isFinite(audio.currentTime)?Math.max(0,audio.currentTime):0;
    const duration=Number.isFinite(audio.duration)&&audio.duration>0?audio.duration:0;
    const trackId=state.current&&state.current.id!=null?String(state.current.id):"";
    if(trackId!==playbackUiTrackId){playbackUiTrackId=trackId;playbackUiLastSecond=-1}
    const seekValue=duration>0?Math.max(0,Math.min(1000,(currentTime/duration)*1000)):0;
    const dockSeek=$("#dockSeek"),npSeek=$("#npSeek");
    if(dockSeek&&Math.abs((Number(dockSeek.value)||0)-seekValue)>.25)dockSeek.value=String(seekValue);
    if(npSeek&&Math.abs((Number(npSeek.value)||0)-seekValue)>.25)npSeek.value=String(seekValue);
    const second=Math.floor(currentTime);
    if(second!==playbackUiLastSecond){
      const elapsed=formatTime(currentTime),dockElapsed=$("#dockElapsed"),npElapsed=$("#npElapsed");
      if(dockElapsed)dockElapsed.textContent=elapsed;
      if(npElapsed)npElapsed.textContent=elapsed;
      playbackUiLastSecond=second;
    }
    updateTimelineWaves();
    if(forceLyrics||!playbackUiLastLyrics||timestamp-playbackUiLastLyrics>=64){
      syncLyricsToTime(currentTime);
      syncHomeLyricsToTime(currentTime,false);
      playbackUiLastLyrics=timestamp;
    }
  }
  function playbackUiTick(timestamp){
    playbackUiFrame=0;
    if(audio.paused||audio.ended||document.visibilityState==="hidden")return;
    if(!playbackUiLastFrame||timestamp-playbackUiLastFrame>=32){
      playbackUiLastFrame=timestamp;
      renderPlaybackUiFrame(timestamp,false);
    }
    playbackUiFrame=window.requestAnimationFrame(playbackUiTick);
  }
  function startPlaybackUiLoop(){
    if(playbackUiFrame||audio.paused||audio.ended||document.visibilityState==="hidden")return;
    playbackUiLastFrame=0;
    playbackUiFrame=window.requestAnimationFrame(playbackUiTick);
  }
  function stopPlaybackUiLoop(renderFinal){
    if(playbackUiFrame)window.cancelAnimationFrame(playbackUiFrame);
    playbackUiFrame=0;playbackUiLastFrame=0;
    if(renderFinal!==false)renderPlaybackUiFrame(performance.now(),true);
  }
  function buildTimelineWaves(){
    timelineSeekInputs=$$(".wave-seek");
    timelineSeekInputs.forEach(function(input){
      const control=input.closest(".timeline-control");
      if(!control)return;
      let wave=control.querySelector(".timeline-wave");
      if(!wave){
        wave=document.createElement("div");
        wave.className="timeline-wave";
        wave.setAttribute("aria-hidden","true");
        control.insertBefore(wave,input);
      }
      const isDock=!!control.closest("#playerDock");
      const barCount=isDock?84:112;
      if(wave.children.length!==barCount){
        const fragment=document.createDocumentFragment();
        const maxHeight=isDock?21:30;
        for(let index=0;index<barCount;index++){
          const bar=document.createElement("i");
          const shape=(Math.sin(index*.43)*.42+Math.sin(index*.17+1.1)*.34+Math.cos(index*.79)*.24);
          const amplitude=.16+Math.abs(shape)*.84;
          const height=Math.round(4+amplitude*(maxHeight-4));
          bar.style.setProperty("--bar-index",String(index));
          bar.style.setProperty("--bar-height",height+"px");
          fragment.appendChild(bar);
        }
        wave.replaceChildren(fragment);
        wave._sonicBars=Array.from(wave.children);
        wave._sonicPlayedCount=-1;
        wave._sonicHeadIndex=-2;
      }else if(!wave._sonicBars){
        wave._sonicBars=Array.from(wave.children);
        wave._sonicPlayedCount=-1;
        wave._sonicHeadIndex=-2;
      }
      wave.style.setProperty("--bar-speed",isDock?".72s":".88s");
      input._sonicTimelineWave=wave;
      if(!control.querySelector(".timeline-tooltip")){
        const tooltip=document.createElement("span");
        tooltip.className="timeline-tooltip";
        tooltip.setAttribute("aria-hidden","true");
        tooltip.textContent="0:00";
        control.appendChild(tooltip);
      }
      if(control.dataset.timelineReady!=="true"){
        control.dataset.timelineReady="true";
        control.addEventListener("pointermove",function(event){
          const duration=Number(audio.duration)||0;
          if(!duration)return;
          const rect=control.getBoundingClientRect();
          const ratio=Math.max(0,Math.min(1,(event.clientX-rect.left)/Math.max(1,rect.width)));
          const tooltip=control.querySelector(".timeline-tooltip");
          if(tooltip)tooltip.textContent=formatTime(duration*ratio);
          control.style.setProperty("--hover-x",(ratio*100).toFixed(2)+"%");
          control.classList.add("is-hovering");
        });
        control.addEventListener("pointerleave",function(){control.classList.remove("is-hovering")});
      }
    });
    updateTimelineWaves();
  }
  function updateTimelineWaves(){
    const duration=Number.isFinite(audio.duration)&&audio.duration>0?audio.duration:0;
    const currentTime=Number.isFinite(audio.currentTime)?Math.max(0,audio.currentTime):0;
    const progress=duration>0?Math.max(0,Math.min(100,(currentTime/duration)*100)):0;
    if(!timelineSeekInputs.length||timelineSeekInputs.some(function(input){return !input.isConnected}))timelineSeekInputs=$$(".wave-seek");
    const progressValue=progress.toFixed(3)+"%";
    const ariaValue=Math.round(progress)+" percent played";
    const playing=!audio.paused&&!audio.ended;
    timelineSeekInputs.forEach(function(input){
      if(!input.isConnected)return;
      if(input.style.getPropertyValue("--seek-progress")!==progressValue)input.style.setProperty("--seek-progress",progressValue);
      if(input.getAttribute("aria-valuetext")!==ariaValue)input.setAttribute("aria-valuetext",ariaValue);
      const control=input.closest(".timeline-control");
      let wave=input._sonicTimelineWave;
      if(!wave||!wave.isConnected){
        wave=control&&control.querySelector(".timeline-wave");
        input._sonicTimelineWave=wave||null;
      }
      if(!wave)return;
      if(wave.style.getPropertyValue("--seek-progress")!==progressValue)wave.style.setProperty("--seek-progress",progressValue);
      const hasProgress=progress>0;
      if(wave.classList.contains("has-progress")!==hasProgress)wave.classList.toggle("has-progress",hasProgress);
      if(wave.classList.contains("playing")!==playing)wave.classList.toggle("playing",playing);
      const bars=wave._sonicBars||(wave._sonicBars=Array.from(wave.children));
      const playedCount=duration>0?Math.min(bars.length,Math.floor((progress/100)*bars.length)):0;
      const headIndex=duration>0?Math.min(bars.length-1,Math.floor((progress/100)*bars.length)):-1;
      if(wave._sonicPlayedCount!==playedCount||wave._sonicHeadIndex!==headIndex){
        bars.forEach(function(bar,index){
          const played=index<playedCount;
          const head=index===headIndex;
          if(bar.classList.contains("is-played")!==played)bar.classList.toggle("is-played",played);
          if(bar.classList.contains("is-head")!==head)bar.classList.toggle("is-head",head);
        });
        wave._sonicPlayedCount=playedCount;
        wave._sonicHeadIndex=headIndex;
      }
    });
    const dock=$("#playerDock"),now=$("#nowPlaying");
    if(dock&&dock.classList.contains("is-playing")!==playing)dock.classList.toggle("is-playing",playing);
    if(now&&now.classList.contains("is-playing")!==playing)now.classList.toggle("is-playing",playing);
  }
  function resumeTimelineAnimation(){
    if(document.visibilityState==="hidden")return;
    window.requestAnimationFrame(function(){
      if(document.visibilityState==="hidden")return;
      updatePlayButtons();
      renderPlaybackUiFrame(performance.now(),true);
      if(!audio.paused&&!audio.ended)startPlaybackUiLoop();
    });
  }
  // WebView CSS animations are throttled  // WebView CSS animations are throttled while Android backgrounds the app.
  // Re-sync the audio position and restart waveform motion when it becomes visible again.
  document.addEventListener("visibilitychange",function(){
    if(document.visibilityState==="visible")resumeTimelineAnimation();
    else stopPlaybackUiLoop(false);
  });
  window.addEventListener("pageshow",function(){resumeTimelineAnimation()});
  window.addEventListener("focus",function(){resumeTimelineAnimation()});
  window.addEventListener("resume",function(){resumeTimelineAnimation()});
  try{
    const nativeApp=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.App;
    if(nativeApp&&typeof nativeApp.addListener==="function"){
      Promise.resolve(nativeApp.addListener("appStateChange",function(event){
        if(event&&event.isActive)resumeTimelineAnimation();
      })).catch(function(){});
    }
  }catch(error){}
  function isLiked(id){return state.liked.some(function(t){return String(t.id)===String(id)})}
  function artworkText(value){
    return String(value||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim();
  }
  function isCompilationArtwork(album){
    return /\b(trending love songs|love songs? forever|romantic hits|timeless love songs|wedding love songs|hot hits|bollywood chartbusters|top romantic hits|best of \d{4}|1 min insta viral mix|love notes|pyaar unlimited|velvet strings|khwaabon ki dhoop|heartbeat diaries|endless love tracks|winter diaries|weekend chills|weekend wali vibes|soft love|romance reloaded|valentines special|evening vibes|bollywood love lounge|bollywood chillout|couple dance bollywood|happy vibes|happy wali feelings|mashup|lounge vol|viral mix)\b/i.test(String(album||""));
  }
  function artworkArtistOverlap(trackArtist,candidateArtist){
    const left=String(trackArtist||"").split(",").map(artworkText).filter(x=>x.length>2);
    const right=artworkText(candidateArtist);
    return left.filter(name=>right.includes(name)||name.split(" ").filter(Boolean).some(part=>part.length>3&&right.includes(part))).length;
  }
  function scoreArtworkCandidate(track,candidate){
    const image=imageOf(candidate.image);
    if(!image)return -999;
    if(image===track.image)return -999;
    const name=artworkText(candidate.albumName||candidate.title||"");
    const songName=artworkText(candidate.songTitle||"");
    const title=artworkText(track.title);
    const baseTitle=title.replace(/\b(trending version|radio version|female|male|lofi mix|remix)\b/g,"").trim();
    let score=0;
    if(songName){
      if(songName===title||songName===baseTitle)score+=11;
      else if(songName.includes(baseTitle)||baseTitle.includes(songName))score+=6;
      else return -999;
    }
    if(name===baseTitle||name===title)score+=9;
    else if(baseTitle&&name.includes(baseTitle))score+=7;
    else{
      const titleWords=baseTitle.split(" ").filter(x=>x.length>3);
      const matched=titleWords.filter(x=>name.includes(x)).length;
      score+=Math.min(6,matched*2);
    }
    const expectedAlbum=artworkText(track.album);
    if(expectedAlbum&&name){
      if(name===expectedAlbum)score+=15;
      else if(name.includes(expectedAlbum)||expectedAlbum.includes(name))score+=7;
      else if(!songName)score-=12;
      else score-=4;
    }
    score+=Math.min(4,artworkArtistOverlap(track.artist,candidate.artist))*6;
    if(isCompilationArtwork(candidate.albumName))score-=22;
    if(/\b(vocals only|slowed|reverb|lofi|instrumental|karaoke|cover version|remix|radio version|trending version)\b/i.test(String(candidate.albumName||"")))score-=16;
    if(/original motion picture|soundtrack|\bfrom\b/i.test(String(candidate.albumName||"")))score+=4;
    const year=Number(candidate.year||0);
    if(year>1900&&year<2025)score+=5;
    return score;
  }
  function applyOriginalArtwork(track,image){
    if(!track||!image)return;
    track.image=image;
    trackMap.set(String(track.id),track);
    $$("img[data-track-cover]").forEach(function(node){
      if(node.getAttribute("data-track-cover")!==String(track.id))return;
      const previous=node.src;
      node.onerror=function(){node.onerror=null;node.src=previous;node.style.opacity=".3"};
      node.style.opacity="";node.src=image;
    });
    if(state.current&&String(state.current.id)===String(track.id)){
      const np=$("#npArt"),dock=$("#dockCover");
      if(np)np.src=image;if(dock)dock.src=image;
    }
  }
  function chooseOriginalArtwork(track,data){
    const candidates=[];
    const albums=(data&&data.albums&&data.albums.results)||[];
    albums.forEach(function(album){
      candidates.push({albumName:album.title||album.name,artist:album.artist,image:album.image,year:album.year});
    });
    const songs=(data&&data.songs&&data.songs.results)||(data&&data.results)||[];
    songs.forEach(function(song){
      candidates.push({
        albumName:(song.album&&song.album.name)||song.album||"",
        songTitle:song.name||song.title||"",
        artist:song.primaryArtists||artistOf(song.artists||song.singers),
        image:song.image,
        year:song.year
      });
    });
    let best=null,bestScore=-999;
    candidates.forEach(function(candidate){
      const score=scoreArtworkCandidate(track,candidate);
      if(score>bestScore){bestScore=score;best={image:imageOf(candidate.image),score:score};}
    });
    return best&&best.score>=10?best:null;
  }
  async function findOriginalArtwork(track){
    const title=String(track.title||"").trim();
    if(!title)return "";
    let best=null;
    try{
      const data=await api("/search?query="+encodeURIComponent((title+" "+String(track.artist||"")).trim()));
      best=chooseOriginalArtwork(track,data);
    }catch(error){}
    if(best&&best.score>=17)return best.image;
    try{
      const query=(title+" "+String(track.artist||"")).trim();
      const data=await api("/search/songs?query="+encodeURIComponent(query)+"&page=0&limit=30");
      const candidate=chooseOriginalArtwork(track,{results:(data&&data.results)||[]});
      if(candidate&&(!best||candidate.score>best.score))best=candidate;
    }catch(error){}
    return best&&best.score>=10?best.image:"";
  }
  let artworkPumpScheduled=false;
  function scheduleSonicIdleTask(callback,timeout){
    if(typeof window.requestIdleCallback==="function"){
      window.requestIdleCallback(callback,{timeout:timeout||1600});
    }else{
      window.setTimeout(callback,350);
    }
  }
  function scheduleArtworkPump(){
    if(artworkPumpScheduled||artworkActive>=1||!artworkQueue.length)return;
    artworkPumpScheduled=true;
    scheduleSonicIdleTask(function(){
      artworkPumpScheduled=false;
      pumpArtworkQueue();
    },1800);
  }
  function pumpArtworkQueue(){
    if(artworkActive>=1||!artworkQueue.length)return;
    const track=artworkQueue.shift();
    artworkActive++;
    findOriginalArtwork(track).then(function(image){
      originalArtworkCache[String(track.id)]=image||null;
      const keys=Object.keys(originalArtworkCache);
      if(keys.length>240)keys.slice(0,keys.length-200).forEach(function(key){delete originalArtworkCache[key]});
      save("sonora-original-artwork",originalArtworkCache);
      if(image)applyOriginalArtwork(track,image);
    }).catch(function(){}).finally(function(){
      artworkActive=Math.max(0,artworkActive-1);
      artworkJobs.delete(String(track.id));
      scheduleArtworkPump();
    });
  }
  function queueOriginalArtwork(track){
    if(!track||!track.id)return;
    const id=String(track.id);
    if(artworkJobs.has(id))return;
    if(Object.prototype.hasOwnProperty.call(originalArtworkCache,id)){
      if(originalArtworkCache[id]){applyOriginalArtwork(track,originalArtworkCache[id]);return}
      delete originalArtworkCache[id];
    }
    // Re-check catalogue art for visible rows too: some search responses attach a generic compilation cover.
    // Keep the queue bounded so artwork validation never floods the API.
    if(artworkQueue.length>=60&&!isCompilationArtwork(track.album)&&track.image)return;
    artworkJobs.set(id,true);
    artworkQueue.push(track);
    scheduleArtworkPump();
  }
  const streamMetadataQueue=[];
  const streamMetadataScheduled=new Set();
  let streamMetadataActive=0,streamMetadataPumpScheduled=false;
  function scheduleStreamMetadataPump(){
    if(streamMetadataPumpScheduled||streamMetadataActive>=1||!streamMetadataQueue.length)return;
    streamMetadataPumpScheduled=true;
    scheduleSonicIdleTask(function(){
      streamMetadataPumpScheduled=false;
      pumpTrackStreamMetadata();
    },2000);
  }
  function scheduleTrackStreamMetadata(track){
    if(!track||!track.id||(Array.isArray(track.downloadUrl)&&track.downloadUrl.some(function(item){return item&&item.url})))return;
    const id=String(track.id);
    if(streamMetadataScheduled.has(id)||streamMetadataScheduled.size>=40)return;
    streamMetadataScheduled.add(id);
    streamMetadataQueue.push(track);
    scheduleStreamMetadataPump();
  }
  function pumpTrackStreamMetadata(){
    if(streamMetadataActive>=1||!streamMetadataQueue.length)return;
    const track=streamMetadataQueue.shift();
    streamMetadataActive++;
    api("/songs/"+encodeURIComponent(track.id)).then(function(data){
      const detail=Array.isArray(data)?data[0]:data;
      const streams=(detail&&detail.downloadUrl||[]).filter(function(item){return item&&item.url});
      if(streams.length){
        const cached=trackMap.get(String(track.id))||track;
        cached.downloadUrl=streams;
        trackMap.set(String(track.id),cached);
      }
    }).catch(function(error){
      console.warn("Could not pre-load stream metadata for "+track.id,error);
    }).finally(function(){
      streamMetadataActive--;
      scheduleStreamMetadataPump();
    });
  }
  function trackRow(track,index,reason,options){
    options=options||{};
    trackMap.set(String(track.id),track);
    if(!options.deferAssets){
      scheduleTrackStreamMetadata(track);
      queueOriginalArtwork(track);
    }
    const reasonMarkup=reason?'<small style="display:block;margin-top:3px;font-size:10px;font-weight:500;color:var(--muted)">'+esc(reason)+'</small>':'';
    const feedbackMarkup=reason?'<button class="tiny-btn" data-action="hide-recommendation" data-id="'+esc(track.id)+'" title="Not for me" aria-label="Not interested in '+esc(track.title)+'">×</button>':'';
    return '<div class="song-row" data-track-row="'+esc(track.id)+'" role="group" tabindex="0" aria-label="Song '+esc(track.title)+' by '+esc(track.artist||"Unknown artist")+'. Press Enter or Space to play."><span class="song-index">'+(index+1)+'</span><img class="song-cover" data-track-cover="'+esc(track.id)+'" src="'+esc(track.image)+'" alt="'+esc(track.title)+' cover" loading="lazy" onerror="this.style.opacity=.25"><div class="song-meta"><strong>'+esc(track.title)+'</strong><span>'+esc(track.artist||"Unknown artist")+'</span>'+reasonMarkup+'</div><div class="song-album">'+esc(track.album||track.language||"")+'</div><div class="song-duration">'+formatTime(track.duration)+'</div><div class="row-actions"><button class="tiny-btn" data-action="toggle-like" data-id="'+esc(track.id)+'" title="Like song" aria-label="Like '+esc(track.title)+'" aria-pressed="'+isLiked(track.id)+'">'+(isLiked(track.id)?'<span aria-hidden="true">♥</span>':iconPaths.heart?'<i data-lucide="heart"></i>':'')+'</button><button class="tiny-btn" data-action="add-to-queue-next" data-id="'+esc(track.id)+'" title="Play next" aria-label="Play '+esc(track.title)+' next"><i data-lucide="skip-forward"></i></button><button class="tiny-btn" data-action="add-to-queue" data-id="'+esc(track.id)+'" title="Add to queue" aria-label="Add '+esc(track.title)+' to queue"><i data-lucide="list-plus"></i></button><button class="tiny-btn" data-action="add-to-playlist" data-id="'+esc(track.id)+'" title="Add to playlist" aria-label="Add '+esc(track.title)+' to playlist"><i data-lucide="plus"></i></button><button class="tiny-btn" data-action="play-track" data-id="'+esc(track.id)+'" title="Play '+esc(track.title)+'" aria-label="Play '+esc(track.title)+'"><i data-lucide="play"></i></button>'+feedbackMarkup+'</div></div>';
  }
  function entityCard(item,type,index){
    const title=item.title||item.name||"Untitled";
    const artist=item.artist||item.subtitle||artistOf(item.artists)||item.description||type;
    const cover=type==="artists"?usableArtistArtwork(item.image):imageOf(item.image);
    if(type==="artists"){
      const initials=title.split(/\s+/).filter(Boolean).slice(0,2).map(function(part){return part.charAt(0)}).join("").toUpperCase();
      return '<button class="entity-card" data-action="open-entity" data-type="'+type+'" data-id="'+esc(item.id)+'" aria-label="Open '+esc(title)+'"><div class="entity-art artist-profile-art"><span class="artist-profile-initial">'+esc(initials||"♪")+'</span><img class="artist-profile-image" data-artist-artwork-index="'+(Number(index)||0)+'" data-fallback-src="'+esc(cover)+'" '+(cover?'src="'+esc(cover)+'"':'')+' alt="'+esc(title)+' portrait" loading="lazy"></div><strong>'+esc(title)+'</strong><span>'+esc(artist)+'</span></button>';
    }
    return '<button class="entity-card" data-action="open-entity" data-type="'+type+'" data-id="'+esc(item.id)+'" aria-label="Open '+esc(title)+'"><img class="entity-art" src="'+esc(cover||"")+'" alt="" loading="lazy" onerror="this.style.opacity=.25"><strong>'+esc(title)+'</strong><span>'+esc(artist)+'</span></button>';
  }
  function sectionHeading(title,count){
    return '<div class="result-section-head"><h2>'+title+'</h2><span>'+(count||0)+' results</span></div>';
  }

  const globalSearchResponseCache=new Map();
  const globalSearchRequestsInFlight=new Map();
  async function getGlobalSearchData(query){
    const clean=String(query||"").trim();
    const key=clean.toLowerCase();
    const cached=globalSearchResponseCache.get(key);
    if(cached&&cached.expiresAt>Date.now())return cached.data;
    if(globalSearchRequestsInFlight.has(key))return globalSearchRequestsInFlight.get(key);
    const pending=api("/search?query="+encodeURIComponent(clean)).then(function(data){
      globalSearchResponseCache.set(key,{data:data,expiresAt:Date.now()+60000});
      if(globalSearchResponseCache.size>60)globalSearchResponseCache.delete(globalSearchResponseCache.keys().next().value);
      return data;
    }).finally(function(){
      if(globalSearchRequestsInFlight.get(key)===pending)globalSearchRequestsInFlight.delete(key);
    });
    globalSearchRequestsInFlight.set(key,pending);
    return pending;
  }
  function searchText(key){
    return strings[state.language]&&strings[state.language][key]||strings.en[key]||key;
  }
  function normalizedSearchText(value){
    return String(value||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim();
  }
  function searchSimilarity(left,right){
    const a=normalizedSearchText(left),b=normalizedSearchText(right);
    if(!a||!b)return 0;
    if(a===b)return 1;
    if(Math.abs(a.length-b.length)>Math.max(4,Math.ceil(Math.max(a.length,b.length)*.45)))return 0;
    let previous=Array.from({length:b.length+1},function(_,i){return i});
    for(let i=1;i<=a.length;i++){
      const current=[i];
      for(let j=1;j<=b.length;j++){
        current[j]=Math.min(current[j-1]+1,previous[j]+1,previous[j-1]+(a[i-1]===b[j-1]?0:1));
      }
      previous=current;
    }
    return Math.max(0,1-previous[b.length]/Math.max(a.length,b.length));
  }
  function searchTopMatch(data,query,kind){
    const items=data&&data.topQuery&&Array.isArray(data.topQuery.results)?data.topQuery.results:[];
    return items.find(function(item){
      const itemKind=String(item&&item.type||"").toLowerCase();
      const title=item&&(item.title||item.name)||"";
      return item&&item.id&&(!kind||itemKind===kind)&&searchSimilarity(query,title)>=.72;
    })||null;
  }
  function searchCorrectionMarkup(data){
    const items=data&&data.topQuery&&Array.isArray(data.topQuery.results)?data.topQuery.results:[];
    const query=state.query;
    if(!query||!items.length)return "";
    const match=items.find(function(item){
      const title=item&&(item.title||item.name)||"";
      return title&&normalizedSearchText(title)!==normalizedSearchText(query)&&searchSimilarity(query,title)>=.72;
    });
    if(!match)return "";
    const title=match.title||match.name;
    return '<div class="search-correction"><span>'+esc(searchText("didYouMean"))+' <strong>'+esc(title)+'</strong>?</span><button type="button" data-action="run-search-query" data-query="'+esc(title)+'">'+esc(searchText("searchFor"))+' '+esc(title)+' →</button></div>';
  }
  function recordSearchQuery(query){
    const clean=String(query||"").trim().replace(/\s+/g," ");
    if(clean.length<2)return;
    recentSearches=[clean].concat(recentSearches.filter(function(item){return normalizedSearchText(item)!==normalizedSearchText(clean)})).slice(0,8);
    save("sonora-search-history",recentSearches);
    renderRecentSearchChips();
  }
  function renderRecentSearchChips(){
    const target=$("#searchRecentChips");
    if(!target)return;
    target.innerHTML=recentSearches.length?recentSearches.map(function(query){
      return '<button class="search-history-chip" type="button" data-action="run-search-query" data-query="'+esc(query)+'"><i data-lucide="clock-3"></i><span>'+esc(query)+'</span></button>';
    }).join(""):'<span class="search-hint">'+esc(searchText("searchHint"))+'</span>';
    icons();
  }
  function searchLandingMarkup(){
    const popular=["Arijit Singh","Tum Hi Ho","Haryanvi Hits","Punjabi Hits","Workout Hindi"];
    return '<div class="search-landing">'+
      '<section class="search-landing-section"><div class="search-landing-head"><strong>'+esc(searchText("recentSearches"))+'</strong>'+(recentSearches.length?'<button type="button" data-action="clear-search-history">'+esc(searchText("clearSearchHistory"))+'</button>':'')+'</div><div class="search-chip-list" id="searchRecentChips">'+(recentSearches.length?recentSearches.map(function(query){return '<button class="search-history-chip" type="button" data-action="run-search-query" data-query="'+esc(query)+'"><i data-lucide="clock-3"></i><span>'+esc(query)+'</span></button>'}).join(""):'<span class="search-hint">'+esc(searchText("searchHint"))+'</span>')+'</div></section>'+
      '<section class="search-landing-section"><div class="search-landing-head"><strong>'+esc(searchText("popularSearches"))+'</strong></div><div class="search-chip-list">'+popular.map(function(query){return '<button class="search-history-chip" type="button" data-action="run-search-query" data-query="'+esc(query)+'"><i data-lucide="trending-up"></i><span>'+esc(query)+'</span></button>'}).join("")+'</div></section>'+
    '</div>';
  }
  function hideSearchSuggestions(){
    const panel=$("#searchSuggestions"),input=$("#globalSearch");
    if(panel)panel.hidden=true;
    if(input)input.setAttribute("aria-expanded","false");
  }
  function renderSearchSuggestionItems(data,query){
    const panel=$("#searchSuggestions");
    if(!panel)return;
    const items=[],seen=new Set();
    function add(item,kind,titleOverride){
      if(!item)return;
      const title=String(titleOverride||item.title||item.name||"").trim();
      if(!title)return;
      const key=kind+"|"+normalizedSearchText(title);
      if(seen.has(key))return;
      seen.add(key);
      const subtitle=kind==="song"?(item.primaryArtists||item.singers||item.description||"Song"):
        kind==="artist"?(item.description||"Artist"):
        kind==="album"?(item.artist||item.description||"Album"):
        kind==="playlist"?(item.description||"Playlist"):kind;
      items.push({title:title,kind:kind,subtitle:String(subtitle||kind),image:imageOf(item.image)});
    }
    const top=data&&data.topQuery&&Array.isArray(data.topQuery.results)?data.topQuery.results:[];
    top.slice(0,2).forEach(function(item){add(item,String(item.type||"").toLowerCase())});
    const groups=[
      ["song",data&&data.songs&&data.songs.results],
      ["artist",data&&data.artists&&data.artists.results],
      ["album",data&&data.albums&&data.albums.results],
      ["playlist",data&&data.playlists&&data.playlists.results]
    ];
    groups.forEach(function(group){
      (Array.isArray(group[1])?group[1]:[]).slice(0,group[0]==="song"?4:2).forEach(function(item){add(item,group[0])});
    });
    const buttons=items.slice(0,7).map(function(item){
      const queryValue=item.title;
      const art=item.image?'<img class="search-suggestion-art" src="'+esc(item.image)+'" alt="" loading="lazy">':'<span class="search-suggestion-art"><i data-lucide="'+(item.kind==="artist"?"user-round":item.kind==="album"?"disc-3":item.kind==="playlist"?"list-music":"music-2")+'"></i></span>';
      return '<button type="button" class="search-suggestion-item" role="option" data-action="select-search-suggestion" data-query="'+esc(queryValue)+'" data-kind="'+esc(item.kind)+'">'+art+'<span class="search-suggestion-copy"><strong>'+esc(item.title)+'</strong><small>'+esc(item.subtitle)+'</small></span><span class="search-suggestion-kind">'+esc(item.kind)+'</span></button>';
    }).join("");
    panel.innerHTML='<div class="search-suggestion-heading">'+esc(searchText("searchSuggestions"))+'</div>'+
      (buttons||'<div class="search-suggestion-loading">'+esc(searchText("searchNoSuggestions"))+'</div>')+
      '<button type="button" class="search-suggestion-item" role="option" data-action="run-search-query" data-query="'+esc(query)+'"><span class="search-suggestion-art"><i data-lucide="search"></i></span><span class="search-suggestion-copy"><strong>'+esc(searchText("searchFor"))+' “'+esc(query)+'”</strong><small>'+esc(searchText("searchHint"))+'</small></span><span class="search-suggestion-kind">↵</span></button>';
    panel.hidden=false;
    $("#globalSearch").setAttribute("aria-expanded","true");
    icons();
  }
  async function loadSearchSuggestions(query){
    const clean=String(query||"").trim(),request=++searchSuggestRequest;
    const panel=$("#searchSuggestions");
    if(clean.length<2){showRecentSearchSuggestions();return}
    if(panel){panel.innerHTML='<div class="search-suggestion-loading">'+esc(searchText("searchSuggestions"))+'…</div>';panel.hidden=false}
    $("#globalSearch").setAttribute("aria-expanded","true");
    try{
      const data=await getGlobalSearchData(clean);
      if(request!==searchSuggestRequest||$("#globalSearch").value.trim()!==clean)return;
      renderSearchSuggestionItems(data,clean);
    }catch(error){
      if(request!==searchSuggestRequest)return;
      renderSearchSuggestionItems({},clean);
    }
  }
  function showRecentSearchSuggestions(){
    const panel=$("#searchSuggestions");
    if(!panel)return;
    const rows=recentSearches.slice(0,6);
    const content=rows.length?rows.map(function(query){
      return '<button type="button" class="search-suggestion-item" role="option" data-action="run-search-query" data-query="'+esc(query)+'"><span class="search-suggestion-art"><i data-lucide="clock-3"></i></span><span class="search-suggestion-copy"><strong>'+esc(query)+'</strong><small>'+esc(searchText("recentSearches"))+'</small></span><span class="search-suggestion-kind">↵</span></button>';
    }).join(""):'<div class="search-suggestion-loading">'+esc(searchText("searchHint"))+'</div>';
    panel.innerHTML='<div class="search-suggestion-heading"><span>'+esc(searchText("recentSearches"))+'</span>'+(rows.length?'<button type="button" data-action="clear-search-history">'+esc(searchText("clearSearchHistory"))+'</button>':'')+'</div>'+content;
    panel.hidden=false;
    $("#globalSearch").setAttribute("aria-expanded","true");
    icons();
  }
  function chooseSearchQuery(query,kind){
    const clean=String(query||"").trim();
    if(!clean)return;
    clearTimeout(searchTimer);clearTimeout(searchSuggestTimer);
    $("#globalSearch").value=clean;
    hideSearchSuggestions();
    state.searchType=kind==="artist"?"songs":kind==="album"?"albums":kind==="playlist"?"playlists":kind==="song"?"songs":"all";
    navIfNeeded();
    performSearch(clean,state.searchType);
  }

  const searchResponseCache=new Map();
  const searchRequestsInFlight=new Map();
  async function searchSongs(query,type,limit,page){
    const clean=String(query||"").trim();
    const encoded=encodeURIComponent(clean);
    const pageNumber=Math.max(1,Number(page)||1);
    const resultLimit=Math.max(1,Math.min(50,Number(limit)||30));
    const searchType=type||"all";
    const key=[searchType,clean.toLowerCase(),pageNumber,resultLimit].join("|");
    const cached=searchResponseCache.get(key);
    if(cached&&cached.expiresAt>Date.now())return cached.data;
    if(searchRequestsInFlight.has(key))return searchRequestsInFlight.get(key);
    const request=searchType==="all"
      ?getGlobalSearchData(clean)
      :api("/search/"+searchType+"?query="+encoded+"&page="+pageNumber+"&limit="+resultLimit);
    const pending=request.then(function(data){
      const rows=searchType==="all"
        ?(data&&data.songs&&Array.isArray(data.songs.results)?data.songs.results:[])
        :(data&&Array.isArray(data.results)?data.results:[]);
      // Cache successful results longer; briefly cache empty results to avoid rapid retry loops.
      searchResponseCache.set(key,{data:data,expiresAt:Date.now()+(rows.length?90000:12000)});
      if(searchResponseCache.size>80)searchResponseCache.delete(searchResponseCache.keys().next().value);
      return data;
    }).finally(function(){
      if(searchRequestsInFlight.get(key)===pending)searchRequestsInFlight.delete(key);
    });
    searchRequestsInFlight.set(key,pending);
    return pending;
  }
  function quickPickSongs(){
    return [
      normalizeSong({
        id:"aRZbUYD7",name:"Tum Hi Ho",primaryArtists:"Mithoon, Arijit Singh",album:"Aashiqui 2",
        image:[{quality:"500x500",url:"https://c.saavncdn.com/430/Aashiqui-2-Hindi-2013-500x500.jpg"}],
        duration:262,language:"hindi",url:"https://www.jiosaavn.com/song/tum-hi-ho/EToxUyFpcwQ"
      }),
      normalizeSong({
        id:"-IVxR0G5",name:"Apna Bana Le",primaryArtists:"Sachin-Jigar, Arijit Singh, Amitabh Bhattacharya",album:"Endless Love Tracks",
        image:[{quality:"500x500",url:"https://c.saavncdn.com/184/Endless-Love-Tracks-Hindi-2026-20261207234904-500x500.jpg"}],
        duration:261,language:"hindi",url:""
      }),
      normalizeSong({
        id:"URItmq7h",name:"Believer",primaryArtists:"Aish",album:"AiSh: The Covers Collection",
        image:[{quality:"500x500",url:"https://c.saavncdn.com/078/AiSh-The-Covers-Collection-Hindi-2022-20260710184759-500x500.jpg"}],
        duration:144,language:"hindi",url:""
      })
    ];
  }
  function ensureListeningProfile(){
    if(!state.listeningProfile||typeof state.listeningProfile!=="object")state.listeningProfile={version:1,tracks:{}};
    if(!state.listeningProfile.tracks||typeof state.listeningProfile.tracks!=="object")state.listeningProfile.tracks={};
    state.listeningProfile.version=1;
    return state.listeningProfile;
  }
  function listeningArtistNames(value){
    return String(value||"").split(/,|\s+feat\.?\s+|\s+ft\.?\s+|\s+featuring\s+/i).map(function(name){return name.trim()}).filter(function(name){return name&&name.length>1});
  }
  function persistListeningSession(finalize,completed){
    const session=activeListeningSession;
    if(!session)return;
    const profile=ensureListeningProfile();
    const previous=profile.tracks[session.id]||{id:session.id,title:session.track.title,artist:session.track.artist,album:session.track.album,language:session.track.language,plays:0,seconds:0,completed:0,lastPlayedAt:0};
    const pending=Math.max(0,session.listenedSeconds-session.persistedSeconds);
    previous.seconds=Math.max(0,Number(previous.seconds)||0)+pending;
    previous.lastPlayedAt=Date.now();
    previous.title=session.track.title||previous.title;
    previous.artist=session.track.artist||previous.artist;
    previous.album=session.track.album||previous.album;
    previous.language=session.track.language||previous.language;
    if(completed&&!session.completionSaved){
      previous.completed=Math.max(0,Number(previous.completed)||0)+1;
      session.completionSaved=true;
    }
    profile.tracks[session.id]=previous;
    profile.updatedAt=Date.now();
    session.persistedSeconds=session.listenedSeconds;
    save("sonora-listening-profile-v1",profile);
    if(finalize)activeListeningSession=null;
  }
  function beginListeningSession(track){
    if(!track||!track.id)return;
    const id=String(track.id);
    if(activeListeningSession&&activeListeningSession.id===id)return;
    if(activeListeningSession){
      updateListeningProgress(audio);
      persistListeningSession(true,false);
    }
    const profile=ensureListeningProfile();
    const previous=profile.tracks[id]||{id:id,title:track.title,artist:track.artist,album:track.album,language:track.language,plays:0,seconds:0,completed:0,lastPlayedAt:0};
    previous.id=id;
    previous.title=track.title||previous.title;
    previous.artist=track.artist||previous.artist;
    previous.album=track.album||previous.album;
    previous.language=track.language||previous.language;
    previous.plays=Math.max(0,Number(previous.plays)||0)+1;
    previous.lastPlayedAt=Date.now();
    profile.tracks[id]=previous;
    profile.updatedAt=Date.now();
    const keys=Object.keys(profile.tracks);
    if(keys.length>300){
      keys.sort(function(a,b){return (Number(profile.tracks[a].lastPlayedAt)||0)-(Number(profile.tracks[b].lastPlayedAt)||0)});
      keys.slice(0,keys.length-300).forEach(function(key){delete profile.tracks[key]});
    }
    save("sonora-listening-profile-v1",profile);
    activeListeningSession={id:id,track:{id:id,title:track.title,artist:track.artist,album:track.album,language:track.language,duration:Number(track.duration)||0},lastAudioTime:Number(audio.currentTime)||0,listenedSeconds:0,persistedSeconds:0,completionSaved:false};
  }
  function updateListeningProgress(player){
    const session=activeListeningSession;
    if(!session||player!==audio||!state.current||String(state.current.id)!==session.id)return;
    const currentTime=Math.max(0,Number(player.currentTime)||0);
    const delta=currentTime-session.lastAudioTime;
    if(!player.paused&&delta>0&&delta<=15)session.listenedSeconds+=delta;
    session.lastAudioTime=currentTime;
    if(session.listenedSeconds-session.persistedSeconds>=12)persistListeningSession(false,false);
  }
  function finishListeningSession(completed){
    if(!activeListeningSession)return;
    updateListeningProgress(audio);
    const duration=Number(activeListeningSession.track.duration)||Number(audio.duration)||0;
    const completion=!!completed||(duration>0&&activeListeningSession.listenedSeconds/duration>=.68);
    persistListeningSession(true,completion);
    if(state.page==="home")schedulePersonalizedRefresh();
  }
  function schedulePersonalizedRefresh(){
    if(state.page!=="home")return;
    clearTimeout(recommendationRefreshTimer);
    recommendationRefreshTimer=setTimeout(function(){loadPersonalizedRecommendations(true)},1600);
  }
  function buildTasteProfile(){
    const artistScores=Object.create(null),languageScores=Object.create(null);
    function add(track,weight){
      if(!track||!track.id||!Number.isFinite(weight)||weight<=0)return;
      const names=listeningArtistNames(track.artist);
      names.forEach(function(name){
        const key=name.toLocaleLowerCase();
        if(!artistScores[key])artistScores[key]={name:name,score:0};
        artistScores[key].score+=weight/Math.max(1,names.length);
      });
      const language=String(track.language||"").trim().toLocaleLowerCase();
      if(language){
        if(!languageScores[language])languageScores[language]={name:language,score:0};
        languageScores[language].score+=weight;
      }
    }
    const profile=ensureListeningProfile();
    state.liked.forEach(function(track){add(track,4.2)});
    state.history.slice(0,50).forEach(function(track,index){
      const record=profile.tracks[String(track.id)];
      if(record){
        const listened=Math.min(3,Math.max(0,Number(record.seconds)||0)/150)+Math.min(1.2,Math.max(0,Number(record.completed)||0)*.6);
        add(track,Math.max(.2,listened)/(1+index*.08));
      }else add(track,2.1/(1+index*.11));
    });
    Object.keys(profile.tracks).forEach(function(id){
      const record=profile.tracks[id];
      const days=record.lastPlayedAt?Math.max(0,(Date.now()-Number(record.lastPlayedAt))/86400000):90;
      const recency=Math.max(.18,Math.exp(-days/48));
      const listeningWeight=Math.min(6,Math.max(0,Number(record.plays)||0)*.52)+Math.min(4,Math.max(0,Number(record.seconds)||0)/180)*.55+Math.min(3,Math.max(0,Number(record.completed)||0)*.55);
      add(record,Math.max(.15,listeningWeight)*recency);
    });
    const topArtists=Object.keys(artistScores).map(function(key){return artistScores[key]}).sort(function(a,b){return b.score-a.score}).slice(0,5);
    const topLanguages=Object.keys(languageScores).map(function(key){return languageScores[key]}).sort(function(a,b){return b.score-a.score}).slice(0,3);
    return {topArtists:topArtists,topLanguages:topLanguages,hasTaste:topArtists.length>0||topLanguages.length>0};
  }
  function renderPersonalizedRecommendations(){
    const target=$("#homePersonalized");
    if(!target)return;
    const context=$("#recommendationContext");
    const taste=buildTasteProfile();
    if(context){
      if(taste.topArtists.length){
        context.textContent="Built around "+taste.topArtists.slice(0,3).map(function(item){return item.name}).join(", ")+(taste.topLanguages.length?" · "+taste.topLanguages[0].name+" music":"")+" · learns as you listen";
      }else if(taste.topLanguages.length){
        context.textContent="Based on your "+taste.topLanguages[0].name+" listening · play and like more songs to sharpen the picks";
      }else{
        context.textContent="Your first few listens will help Sonic Boom learn your sound.";
      }
    }
    const rows=(state.recommendations||[]).filter(function(item){return item&&item.track&&item.track.id});
    if(rows.length){
      target.innerHTML=rows.slice(0,10).map(function(item,index){return trackRow(item.track,index,item.reason||"Picked for your taste")}).join("");
    }else{
      target.innerHTML='<div class="empty-state"><i data-lucide="sparkles"></i><div>Your personalised picks are warming up.</div><p>Play a few songs or like tracks to build your taste profile.</p></div>';
    }
    icons(target);
  }
  async function loadPersonalizedRecommendations(force){
    const request=++state.recommendationRequest;
    const cache=read("sonora-recommendation-cache-v1",null);
    if(!force&&cache&&Array.isArray(cache.items)&&cache.items.length&&Date.now()-Number(cache.savedAt)<8*60*1000){
      state.recommendations=cache.items;
      renderPersonalizedRecommendations();
      return;
    }
    const taste=buildTasteProfile();
    const context=$("#recommendationContext");
    if(context&&taste.hasTaste)context.textContent="Finding new tracks around your favourite artists and listening habits…";
    try{
      if(!taste.hasTaste){
        const data=await searchSongs("trending hindi songs","songs",30,1);
        if(request!==state.recommendationRequest)return;
        const rows=(data&&Array.isArray(data.results)?data.results:[]).map(normalizeSong).filter(function(track){return track.id});
        const hidden=new Set(state.recommendationFeedback.map(String));
        state.recommendations=rows.filter(function(track){return !hidden.has(String(track.id))}).slice(0,10).map(function(track){return {track:track,reason:"A popular starting point"}});
        if(!state.recommendations.length){
          const fallback=quickPickSongs().filter(function(track){return !hidden.has(String(track.id))});
          state.recommendations=fallback.slice(0,8).map(function(track){return {track:track,reason:"A popular starting point"}});
        }
        save("sonora-recommendation-cache-v1",{savedAt:Date.now(),items:state.recommendations});
        renderPersonalizedRecommendations();
        return;
      }
      const maxArtistScore=taste.topArtists.length?Math.max.apply(null,taste.topArtists.map(function(item){return item.score})):1;
      const queries=taste.topArtists.slice(0,3).map(function(item){return {query:item.name,type:"artist",name:item.name,score:item.score}});
      if(taste.topLanguages.length)queries.push({query:taste.topLanguages[0].name+" songs",type:"language",name:taste.topLanguages[0].name});
      if(!queries.length)queries.push({query:"Hindi songs",type:"language",name:"hindi"});
      const outcomes=await Promise.allSettled(queries.map(function(query){return searchSongs(query.query,"songs",25,1).then(function(data){return {query:query,data:data}})}));
      if(request!==state.recommendationRequest)return;
      const heard=new Set();
      state.history.concat(state.liked).forEach(function(track){if(track&&track.id)heard.add(String(track.id))});
      if(state.current&&state.current.id)heard.add(String(state.current.id));
      const hidden=new Set(state.recommendationFeedback.map(String));
      const candidates=new Map();
      outcomes.forEach(function(outcome){
        if(outcome.status!=="fulfilled")return;
        const query=outcome.value.query,data=outcome.value.data;
        const rows=data&&Array.isArray(data.results)?data.results:[];
        rows.forEach(function(raw,index){
          const track=normalizeSong(raw);
          if(!track.id||heard.has(String(track.id))||hidden.has(String(track.id)))return;
          const names=listeningArtistNames(track.artist);
          let matchedArtist=null,artistAffinity=0;
          names.forEach(function(name){
            const match=taste.topArtists.find(function(item){return item.name.toLocaleLowerCase()===name.toLocaleLowerCase()});
            if(match&&match.score>artistAffinity){matchedArtist=match;artistAffinity=match.score}
          });
          const language=String(track.language||"").toLocaleLowerCase();
          const languageMatch=!!(taste.topLanguages.length&&language===taste.topLanguages[0].name);
          const rankScore=Math.max(0,1-index/28);
          const affinityScore=matchedArtist?4.1*(artistAffinity/maxArtistScore):0;
          const varietyScore=matchedArtist?0:.55;
          const languageScore=languageMatch?1.15:0;
          const sourceScore=query.type==="artist"?1.25:.85;
          const score=sourceScore+rankScore+affinityScore+varietyScore+languageScore;
          const reason=matchedArtist?"Because you listen to "+matchedArtist.name:query.type==="language"?"More "+query.name+" music for your taste":"A fresh pick from your favourite artists";
          const existing=candidates.get(String(track.id));
          if(!existing||score>existing.score)candidates.set(String(track.id),{track:track,score:score,reason:reason});
        });
      });
      const ranked=Array.from(candidates.values()).sort(function(a,b){return b.score-a.score});
      const selected=[],artistCounts=Object.create(null);
      ranked.forEach(function(item){
        if(selected.length>=10)return;
        const primary=listeningArtistNames(item.track.artist)[0]||"unknown";
        const key=primary.toLocaleLowerCase();
        if((artistCounts[key]||0)>=3)return;
        artistCounts[key]=(artistCounts[key]||0)+1;
        selected.push({track:item.track,reason:item.reason});
      });
      if(!selected.length){
        const fallback=state.liked.concat(state.history).filter(function(track,index,all){return track&&track.id&&all.findIndex(function(other){return String(other.id)===String(track.id)})===index}).slice(0,8);
        state.recommendations=fallback.map(function(track){return {track:track,reason:"From your own listening library"}});
      }else{
        state.recommendations=selected;
      }
      save("sonora-recommendation-cache-v1",{savedAt:Date.now(),items:state.recommendations});
      renderPersonalizedRecommendations();
    }catch(error){
      console.warn("Personalised recommendations could not refresh.",error);
      if(request!==state.recommendationRequest)return;
      if(!state.recommendations.length){
        state.recommendations=state.liked.concat(state.history).filter(function(track,index,all){return track&&track.id&&all.findIndex(function(other){return String(other.id)===String(track.id)})===index}).slice(0,8).map(function(track){return {track:track,reason:"From your own listening library"}});
      }
      renderPersonalizedRecommendations();
    }
  }
  function renderQuickPickCards(tracks){
    const target=$("#homeMadeFor");if(!target)return;
    tracks.forEach(function(track){trackMap.set(String(track.id),track);scheduleTrackStreamMetadata(track)});
    target.innerHTML=tracks.map(function(track){
      return '<button class="made-card" data-action="play-track" data-id="'+esc(track.id)+'" aria-label="Play '+esc(track.title)+'">'+
        '<img src="'+esc(track.image)+'" alt="" loading="lazy">'+
        '<span class="made-card-shade"></span><span class="made-play"><i data-lucide="play"></i></span>'+
        '<span class="made-copy"><strong>'+esc(track.title)+'</strong><small>'+esc(track.artist)+'</small></span></button>';
    }).join("");
    icons();
  }
  function showHomeTracks(rows){
    // Keep the instant Aashiqui 2 pick at the top when live recommendations arrive.
    // This prevents the initial poster from flashing away during the home-page upgrade.
    const tracks=(rows||[]).map(normalizeSong).filter(function(t){return t.id});
    state.results=tracks;
    const target=$("#freshFinds");
    if(!target)return;
    target.innerHTML=tracks.length?tracks.slice(0,10).map(trackRow).join(""):'<div class="empty-state">No tracks came back from the service. Try Search.</div>';
    icons();
  }
  function renderHome(){
    const content=$("#content");
    if(!content.querySelector(".home-dashboard"))content.innerHTML=
      '<div class="home-dashboard">'+
        '<section class="hero hero-home hero-typography">'+
          '<div class="type-hero-kicker">SONIC BOOM <span aria-hidden="true">/</span> DISCOVER YOUR SOUND</div>'+
          '<div class="hero-copy type-hero-copy">'+
            '<h1 class="type-hero-title"><span>Good Music.</span><em>Better Vibes.</em></h1>'+
            '<p>Discover. Play. Repeat.</p>'+
            '<div class="type-waveform" aria-hidden="true"><svg viewBox="0 0 152 28" focusable="false"><rect class="type-wave-bar" x="8" y="11.5" width="4" height="5" rx="2"/><rect class="type-wave-bar" x="14" y="10" width="4" height="8" rx="2"/><rect class="type-wave-bar" x="20" y="7.5" width="4" height="13" rx="2"/><rect class="type-wave-bar" x="26" y="10.5" width="4" height="7" rx="2"/><rect class="type-wave-bar" x="32" y="5.5" width="4" height="17" rx="2"/><rect class="type-wave-bar" x="38" y="8.5" width="4" height="11" rx="2"/><rect class="type-wave-bar" x="44" y="3" width="4" height="22" rx="2"/><rect class="type-wave-bar" x="50" y="6.5" width="4" height="15" rx="2"/><rect class="type-wave-bar" x="56" y="10" width="4" height="8" rx="2"/><rect class="type-wave-bar" x="62" y="7.5" width="4" height="13" rx="2"/><rect class="type-wave-bar" x="68" y="2.5" width="4" height="23" rx="2"/><rect class="type-wave-bar" x="74" y="6.5" width="4" height="15" rx="2"/><rect class="type-wave-bar" x="80" y="9.5" width="4" height="9" rx="2"/><rect class="type-wave-bar" x="86" y="4" width="4" height="20" rx="2"/><rect class="type-wave-bar" x="92" y="7.5" width="4" height="13" rx="2"/><rect class="type-wave-bar" x="98" y="10.5" width="4" height="7" rx="2"/><rect class="type-wave-bar" x="104" y="5.5" width="4" height="17" rx="2"/><rect class="type-wave-bar" x="110" y="8.5" width="4" height="11" rx="2"/><rect class="type-wave-bar" x="116" y="2.5" width="4" height="23" rx="2"/><rect class="type-wave-bar" x="122" y="6.5" width="4" height="15" rx="2"/><rect class="type-wave-bar" x="128" y="10" width="4" height="8" rx="2"/><rect class="type-wave-bar" x="134" y="7.5" width="4" height="13" rx="2"/><rect class="type-wave-bar" x="140" y="11.5" width="4" height="5" rx="2"/></svg></div>'+
            '<div class="hero-actions type-hero-actions">'+
              '<button class="primary-btn type-play-button" id="playFeatured" data-action="play-featured" disabled><i data-lucide="play"></i> Play Now</button>'+
              '<button class="secondary-btn type-explore-button" data-page="discover">Explore Music <i data-lucide="arrow-up-right"></i></button>'+
            '</div>'+
          '</div>'+
        '</section>'+
        '<section class="home-live-lyrics" id="homeLiveLyrics" aria-label="Live synced lyrics">'+
          '<div class="home-live-lyrics-backdrop" aria-hidden="true"><img id="homeLyricsBackdrop" alt=""></div>'+
          '<div class="home-live-lyrics-content">'+
            '<div class="home-live-lyrics-head">'+
              '<div class="home-live-track">'+
                '<img class="home-live-cover" id="homeLyricsCover" alt="">'+
                '<div class="home-live-track-copy">'+
                  '<div class="home-live-eyebrow"><span class="home-live-dot"></span><span id="homeLyricsStatus">YOUR MUSIC, YOUR LYRICS</span></div>'+
                  '<h2 id="homeLyricsTitle">Lyrics live here</h2>'+
                  '<p id="homeLyricsArtist">Play a song to start the experience</p>'+
                '</div>'+
              '</div>'+
              '<button class="home-live-open" type="button" data-action="open-lyrics" aria-label="Open full-screen lyrics"><i data-lucide="captions"></i><span>Full lyrics</span></button>'+
            '</div>'+
            '<div class="home-live-lyrics-stage" id="homeLyricsStage" aria-live="polite">'+
              '<div class="home-live-empty"><span class="home-live-empty-mark">♪</span><strong>Your song. Your words.</strong><span>Play any track and watch the lyrics move with the music.</span></div>'+
            '</div>'+
            '<div class="home-live-lyrics-foot"><span id="homeLyricsFooter">A lyric moment, always in sync.</span><span class="home-live-tap-hint">Tap a line to jump to it</span></div>'+
          '</div>'+
        '</section>'+
        '<section class="section personalized-section">'+
          '<div class="section-head"><div><h2>Picked for You</h2><p id="recommendationContext">Learning your listening taste…</p></div><button class="text-button" data-action="refresh-recommendations"><i data-lucide="refresh-cw"></i> Refresh picks</button></div>'+
          '<div id="homePersonalized" class="song-list"><div class="loading">Building your personal mix…</div></div>'+
        '</section>'+
        '<section class="section">'+
          '<div class="section-head"><div><h2>Fresh Finds</h2><p>Popular tracks from the live catalogue.</p></div><button class="text-button" data-page="search">See All <span aria-hidden="true">→</span></button></div>'+
          '<div id="freshFinds" class="song-list"><div class="loading">Tuning into the catalogue…</div></div>'+
        '</section>'+
        '<section class="section">'+
          '<div class="section-head"><div><h2>Recently Played</h2><p>Pick up where the music left off.</p></div><button class="text-button" data-page="recent">See All <span aria-hidden="true">→</span></button></div>'+
          '<div id="homeRecent" class="song-list">'+(state.history.length?state.history.slice(0,5).map(trackRow).join(""):'<div class="empty-state">Your recent tracks will appear here after you play some music.</div>')+'</div>'+
        '</section>'+
      '</div>';
    const recentTarget=$("#homeRecent");
    if(recentTarget)recentTarget.innerHTML=state.history.length?state.history.slice(0,5).map(trackRow).join(""):'<div class="empty-state">Your recent tracks will appear here after you play some music.</div>';
    icons();
    renderHomeLyrics(true);
    if(state.current&&(lyricsTrackKey!==lyricsTrackKeyFor(state.current)||lyricsMode==="idle"))loadLyricsForTrack(state.current,false);
    const cached=read("sonora-recommendation-cache-v1",null);
    if(cached&&Array.isArray(cached.items))state.recommendations=cached.items;
    renderPersonalizedRecommendations();
    loadPersonalizedRecommendations(false);
    searchSongs("trending hindi songs","songs",20,1).then(function(data){
      const rows=data&&Array.isArray(data.results)?data.results:[];
      const tracks=rows.map(normalizeSong).filter(function(track){return track.id});
      if(!tracks.length)return;
      showHomeTracks(rows);
      state.featured=tracks[0]||null;
      const playButton=$("#playFeatured");
      if(playButton&&state.featured){playButton.dataset.id=state.featured.id;playButton.disabled=false}
    }).catch(function(error){
      const quickPicks=quickPickSongs();
      showHomeTracks(quickPicks);
      state.featured=quickPicks[0]||null;
      const playButton=$("#playFeatured");
      if(playButton&&state.featured){playButton.dataset.id=state.featured.id;playButton.disabled=false}
      const target=$("#freshFinds");
      if(target){target.innerHTML='<div class="quick-pick-note">Live catalogue is taking a break. Try again when your connection returns.</div>'+quickPicks.map(trackRow).join("");icons()}
    });
  }
  function renderSearchPage(){
    const content=$("#content");
    const filters=["all","songs","albums","artists","playlists"];
    content.innerHTML=
      '<h1 class="page-title" data-i18n="searchTitle">'+esc(searchText("searchTitle"))+'</h1><p class="page-subtitle" data-i18n="searchSubtitle">'+esc(searchText("searchSubtitle"))+'</p>'+
      '<div class="filter-row" role="group" aria-label="Search categories">'+filters.map(function(t){return '<button class="filter-chip '+(state.searchType===t?"active":"")+'" data-search-type="'+t+'" aria-pressed="'+(state.searchType===t)+'">'+(t==="all"?"All":t.charAt(0).toUpperCase()+t.slice(1))+'</button>'}).join("")+'</div>'+
      '<div id="searchResults" aria-live="polite">'+(state.query?'<div class="loading">Searching…</div>':searchLandingMarkup())+'</div>';
    icons();
    if(state.query)performSearch(state.query,state.searchType);
  }
  function songIdentityKey(item){
    if(!item)return "";
    const track=normalizeSong(item);
    const title=artworkText(track.title);
    if(!title)return "";
    const primary=item.artists&&Array.isArray(item.artists.primary)?item.artists.primary:[];
    let artists=primary.map(function(artist){return artist&&String(artist.id||artworkText(artist.name)||"")}).filter(Boolean);
    if(!artists.length){
      const source=item.primaryArtists||item.singers||item.artist||track.artist||"";
      if(Array.isArray(source))artists=source.map(function(artist){return String(artist&&(artist.id||artist.name||artist.title)||"")});
      else artists=String(source).split(",");
      artists=artists.map(artworkText).filter(Boolean);
    }
    artists=Array.from(new Set(artists)).sort();
    const duration=Math.round(Number(track.duration)||0);
    const language=artworkText(item.language||item.lang||track.language||"");
    return title+"|"+artists.join(",")+"|"+(duration>0?duration:"unknown")+"|"+language;
  }
  function songSourceScore(item){
    const album=String((item&&item.album&&item.album.name)||item&&item.album||"");
    let score=album?8:0;
    if(isCompilationArtwork(album))score-=55;
    if(/\b(original motion picture soundtrack|original soundtrack|motion picture soundtrack|soundtrack)\b/i.test(album))score+=32;
    if(/\b(hits|mix|playlist|collection|chartbusters|top|best of|revisited|essentials|vibes|romantic|love|chill|repeat|workout|party|wedding|viral|trending|road trip|mood|weekend|daily|season)\b/i.test(album))score-=24;
    const year=Number(item&&item.year||0);
    if(year>1900&&year<2025)score+=2;
    const plays=Number(item&&item.playCount||0);
    if(plays>0)score+=Math.min(4,Math.log10(plays+1)/3);
    return score;
  }
  function mergeSearchSongItems(){
    const merged=[],byId=new Map(),byIdentity=new Map();
    for(let listIndex=0;listIndex<arguments.length;listIndex++){
      const list=arguments[listIndex];
      (Array.isArray(list)?list:[]).forEach(function(item){
        if(!item)return;
        const normalized=normalizeSong(item);
        if(!normalized.id)return;
        const id=String(normalized.id),identity=songIdentityKey(item);
        if(byId.has(id)){
          const oldIndex=byId.get(id);
          if(songSourceScore(item)>songSourceScore(merged[oldIndex]))merged[oldIndex]=item;
          return;
        }
        if(identity&&byIdentity.has(identity)){
          const oldIndex=byIdentity.get(identity);
          if(songSourceScore(item)>songSourceScore(merged[oldIndex])){
            const oldId=String(normalizeSong(merged[oldIndex]).id);
            byId.delete(oldId);merged[oldIndex]=item;byId.set(id,oldIndex);
          }
          return;
        }
        const index=merged.length;
        merged.push(item);byId.set(id,index);
        if(identity)byIdentity.set(identity,index);
      });
    }
    return merged;
  }
  async function findExactArtist(query){
    const key=artworkText(query);
    if(!key)return null;
    const data=await api("/search/artists?query="+encodeURIComponent(query)+"&page=1&limit=10");
    const results=Array.isArray(data&&data.results)?data.results:[];
    return results.find(function(item){return artworkText(item&&(item.name||item.title))===key&&item.id})||null;
  }
  async function fetchArtistSongPages(artistId,startPage,pageCount,request){
    const pages=Array.from({length:pageCount},function(_,index){return startPage+index});
    const outcomes=await Promise.allSettled(pages.map(function(page){
      return api("/artists/"+encodeURIComponent(artistId)+"/songs?page="+page+"&sortBy=popularity&sortOrder=desc");
    }));
    if(request!=null&&request!==state.searchRequest)return null;
    const songLists=[],totals=[];
    let lastPage=startPage-1;
    outcomes.forEach(function(outcome,index){
      if(outcome.status!=="fulfilled")return;
      const data=outcome.value||{};
      const songs=Array.isArray(data.songs)?data.songs:Array.isArray(data.results)?data.results:[];
      if(songs.length){songLists.push(songs);lastPage=pages[index]}
      if(Number(data.total)>0)totals.push(Number(data.total));
    });
    return {items:mergeSearchSongItems.apply(null,songLists),total:totals.length?Math.max.apply(null,totals):0,lastPage:lastPage};
  }
  function searchMoreMarkup(){
    const count=state.results.length;
    if(!count)return "";
    return '<div class="search-more-wrap" id="searchMore">'+
      (state.searchHasMore?'<button class="filter-chip" data-action="load-more-songs" '+(state.searchLoadingMore?'disabled':'')+'>'+ (state.searchLoadingMore?'Loading more…':'Load more songs')+'</button>':'')+
      '<small>Showing '+count+' unique songs</small></div>';
  }
  function updateSearchMoreControl(){
    const wrap=$("#searchMore");if(!wrap)return;
    wrap.innerHTML=searchMoreMarkup().replace(/^<div[^>]*>|<\/div>$/g,"");
  }
  function renderResults(data,type){
    const target=$("#searchResults");if(!target)return;
    const correction=searchCorrectionMarkup(data);
    if(type==="all"){
      const songItems=mergeSearchSongItems((data&&data.songs&&Array.isArray(data.songs.results))?data.songs.results:[]);
      const groups=[
        {title:"Songs",type:"songs",items:songItems.filter(function(item){return normalizeSong(item).id})},
        {title:"Albums",type:"albums",items:((data&&data.albums&&data.albums.results)||[]).filter(function(item){return item&&item.id})},
        {title:"Artists",type:"artists",items:((data&&data.artists&&data.artists.results)||[]).filter(function(item){return item&&item.id})},
        {title:"Playlists",type:"playlists",items:((data&&data.playlists&&data.playlists.results)||[]).filter(function(item){return item&&item.id})}
      ].filter(function(group){return group.items.length});
      state.results=groups.filter(function(group){return group.type==="songs"}).flatMap(function(group){return group.items.map(normalizeSong)});
      if(!groups.length){
        target.innerHTML=correction+'<div class="empty-state"><i data-lucide="search"></i><div>No matches came back for this search.</div><p>Try the song title with its artist name, or check the spelling.</p><button class="filter-chip" data-action="retry-search">Try again</button></div>';
        icons();return;
      }
      target.innerHTML=correction+groups.map(function(group){
        let content;
        if(group.type==="songs"){
          content='<div class="song-list" id="searchSongRows">'+group.items.map(function(item,index){return trackRow(normalizeSong(item),index)}).join("")+'</div>'+searchMoreMarkup();
        }else{
          content='<div class="search-results-grid">'+group.items.map(function(item,index){return entityCard(item,group.type,index)}).join("")+'</div>';
        }
        return '<section class="result-section"><div class="result-section-head"><h2>'+group.title+'</h2><span>'+group.items.length+' results</span></div>'+content+'</section>';
      }).join("");
    }else if(type==="songs"){
      const rows=mergeSearchSongItems((data&&Array.isArray(data.results))?data.results:[]);
      state.results=rows.map(normalizeSong).filter(function(track){return track.id});
      if(!state.results.length){
        target.innerHTML=correction+'<div class="empty-state"><i data-lucide="search"></i><div>No songs matched this query in the current catalogue.</div><p>Try adding the artist name or removing extra words.</p><button class="filter-chip" data-action="retry-search">Try again</button></div>';
      }else{
        target.innerHTML=correction+'<div class="song-list" id="searchSongRows">'+state.results.map(trackRow).join("")+'</div>'+searchMoreMarkup();
      }
    }else{
      const rows=(data&&Array.isArray(data.results))?data.results:[];
      if(!rows.length){
        target.innerHTML=correction+'<div class="empty-state">No matches found. Try another spelling or a broader search.</div>';
      }else{
        const filteredRows=rows.filter(function(item){return item&&item.id});
        target.innerHTML=correction+'<div class="search-results-grid">'+filteredRows.map(function(item,index){return entityCard(item,type,index)}).join("")+'</div>';
      }
    }
    icons();
    const artistItems=type==="artists"?(Array.isArray(data&&data.results)?data.results:[]).filter(function(item){return item&&item.id}):type==="all"?((data&&data.artists&&data.artists.results)||[]).filter(function(item){return item&&item.id}):[];
    if(artistItems.length){
      const recentArtists=artistItems.map(function(item){return {name:item.name||item.title||"Unknown artist",fallbackImage:usableArtistArtwork(item.image)}});
      bindRecentArtistImages(target);
      loadRecentArtistArtwork(recentArtists,target);
    }
  }
  async function performSearch(query,type){
    const clean=String(query||"").trim();
    if(!clean){state.query="";state.results=[];state.searchHasMore=false;state.searchArtistId="";state.searchSource="songs";return}
    state.query=clean;state.searchType=type||state.searchType;
    const request=++state.searchRequest;
    state.searchPage=1;state.searchTotal=0;state.searchHasMore=false;state.searchLoadingMore=false;
    state.searchSource="songs";state.searchArtistId="";state.searchArtistName="";state.results=[];
    const target=$("#searchResults");
    if(target)target.innerHTML='<div class="search-loading"><span></span><span></span><span></span><small>Searching the full catalogue…</small></div>';
    try{
      let data={};
      if(state.searchType==="all"){
        const outcomes=await Promise.allSettled([
          getGlobalSearchData(clean),
          searchSongs(clean,"songs",state.searchLimit,1)
        ]);
        if(request!==state.searchRequest)return;
        const globalData=outcomes[0].status==="fulfilled"?(outcomes[0].value||{}):{};
        let songsData=outcomes[1].status==="fulfilled"?(outcomes[1].value||{}):{results:[]};
        let merged=mergeSearchSongItems(
          Array.isArray(songsData.results)?songsData.results:[],
          globalData.songs&&Array.isArray(globalData.songs.results)?globalData.songs.results:[],
          globalData.topQuery&&Array.isArray(globalData.topQuery.results)?globalData.topQuery.results.filter(function(item){return item&&item.type==="song"}):[]
        );
        const topArtist=searchTopMatch(globalData,clean,"artist");
        if(topArtist){
          const catalogue=await fetchArtistSongPages(topArtist.id,0,4,request);
          if(request!==state.searchRequest)return;
          if(catalogue&&catalogue.items.length){
            merged=catalogue.items;
            state.searchSource="artist";state.searchArtistId=String(topArtist.id);state.searchArtistName=topArtist.title||topArtist.name||clean;
            state.searchPage=Math.max(0,catalogue.lastPage);state.searchTotal=catalogue.total||merged.length;
          }
        }
        if(!merged.length){
          const relaxed=clean.replace(/[-_]+/g," ").replace(/\s+/g," ").trim();
          if(relaxed&&relaxed!==clean){
            try{
              songsData=await searchSongs(relaxed,"songs",state.searchLimit,1);
              if(request!==state.searchRequest)return;
              merged=mergeSearchSongItems(Array.isArray(songsData.results)?songsData.results:[]);
            }catch(error){}
          }
        }
        if(outcomes[0].status==="rejected"&&outcomes[1].status==="rejected"&&!merged.length){
          throw outcomes[1].reason||outcomes[0].reason||new Error("Search is temporarily unavailable.");
        }
        data=globalData;
        data.songs=Object.assign({},data.songs||{},{results:merged});
        if(state.searchSource!=="artist"){
          state.searchSource="songs";state.searchPage=1;state.searchTotal=Number(songsData.total)||merged.length;
        }
        state.searchHasMore=state.searchTotal>merged.length;
      }else if(state.searchType==="songs"){
        const outcomes=await Promise.allSettled([
          searchSongs(clean,"songs",state.searchLimit,1),
          findExactArtist(clean),
          getGlobalSearchData(clean)
        ]);
        if(request!==state.searchRequest)return;
        let songsData=outcomes[0].status==="fulfilled"?(outcomes[0].value||{}):{results:[]};
        const exactArtist=outcomes[1].status==="fulfilled"?outcomes[1].value:null;
        const globalData=outcomes[2].status==="fulfilled"?(outcomes[2].value||{}):{};
        let rows=mergeSearchSongItems(Array.isArray(songsData.results)?songsData.results:[],globalData.songs&&Array.isArray(globalData.songs.results)?globalData.songs.results:[]);
        const matchedArtist=exactArtist||searchTopMatch(globalData,clean,"artist");
        if(matchedArtist){
          const catalogue=await fetchArtistSongPages(matchedArtist.id,0,4,request);
          if(request!==state.searchRequest)return;
          if(catalogue&&catalogue.items.length){
            rows=catalogue.items;
            state.searchSource="artist";state.searchArtistId=String(matchedArtist.id);state.searchArtistName=matchedArtist.name||matchedArtist.title||clean;
            state.searchPage=Math.max(0,catalogue.lastPage);state.searchTotal=catalogue.total||rows.length;
          }
        }
        if(state.searchSource!=="artist"){
          if(outcomes[0].status==="rejected"&&!rows.length)throw outcomes[0].reason||new Error("Search is temporarily unavailable.");
          if(!rows.length){
            const relaxed=clean.replace(/[-_]+/g," ").replace(/\s+/g," ").trim();
            if(relaxed&&relaxed!==clean){
              try{
                const retry=await searchSongs(relaxed,"songs",state.searchLimit,1);
                if(request!==state.searchRequest)return;
                if(Array.isArray(retry.results)&&retry.results.length)songsData=retry;
              }catch(error){}
            }
            rows=Array.isArray(songsData.results)?songsData.results:[];
          }
          rows=mergeSearchSongItems(rows);
          state.searchSource="songs";state.searchPage=1;state.searchTotal=Number(songsData.total)||rows.length;
        }
        data={results:rows,total:state.searchTotal,topQuery:globalData.topQuery};
        state.searchHasMore=state.searchTotal>rows.length;
      }else{
        data=await searchSongs(clean,state.searchType,30,1);
        if(request!==state.searchRequest)return;
      }
      if(request!==state.searchRequest)return;
      renderResults(data,state.searchType);
      const hasMatches=state.searchType==="all"?["songs","albums","artists","playlists"].some(function(key){return data&&data[key]&&Array.isArray(data[key].results)&&data[key].results.length>0}):!!(data&&Array.isArray(data.results)&&data.results.length);
      if(hasMatches)recordSearchQuery(clean);
      hideSearchSuggestions();
    }catch(error){
      if(request!==state.searchRequest)return;
      if(target)target.innerHTML='<div class="empty-state"><i data-lucide="wifi-off"></i><div>Search could not reach the music catalogue.</div><p>'+esc(error.message||"Please try again.")+'</p><button class="filter-chip" data-action="retry-search">Try again</button></div>';
      icons();
    }
  }
  async function loadMoreSearchSongs(){
    if(state.searchLoadingMore||!state.searchHasMore||!state.query)return;
    const request=state.searchRequest,query=state.query,source=state.searchSource||"songs";
    let page=Number(state.searchPage)||1,total=Number(state.searchTotal)||0;
    state.searchLoadingMore=true;updateSearchMoreControl();
    try{
      const addedItems=[],known=new Set(state.results.map(function(track){return songIdentityKey(track&&track.raw||track)}).filter(Boolean));
      let scanned=0,reachedEnd=false;
      while(scanned<5&&addedItems.length<10){
        page++;
        const response=source==="artist"&&state.searchArtistId?
          await api("/artists/"+encodeURIComponent(state.searchArtistId)+"/songs?page="+page+"&sortBy=popularity&sortOrder=desc"):
          await searchSongs(query,"songs",state.searchLimit,page);
        if(request!==state.searchRequest||query!==state.query)return;
        const rawRows=source==="artist"?(Array.isArray(response&&response.songs)?response.songs:Array.isArray(response&&response.results)?response.results:[]):(Array.isArray(response&&response.results)?response.results:[]);
        if(Number(response&&response.total)>0)total=Math.max(total,Number(response.total));
        if(!rawRows.length){reachedEnd=true;break}
        mergeSearchSongItems(rawRows).forEach(function(item){
          const key=songIdentityKey(item);
          if(!key||known.has(key))return;
          known.add(key);addedItems.push(item);
        });
        scanned++;
      }
      state.searchPage=page;state.searchTotal=Math.max(total,state.searchTotal,state.results.length+addedItems.length);
      if(addedItems.length){
        const added=addedItems.map(normalizeSong).filter(function(track){return track.id});
        state.results=state.results.concat(added);
        const rows=$("#searchSongRows");
        if(rows)rows.insertAdjacentHTML("beforeend",added.map(trackRow).join(""));
        icons();
        state.searchHasMore=!reachedEnd&&(state.searchTotal===0||state.results.length<state.searchTotal);
      }else{
        state.searchHasMore=!reachedEnd&&(state.searchTotal===0||state.results.length<state.searchTotal);
        toast(reachedEnd?"No more unique songs were found. Try a more specific search.":"These pages only had duplicates. Tap Load more to scan further.");
      }
    }catch(error){
      toast("More songs could not load. Please tap Load more to retry.");
    }finally{
      if(request===state.searchRequest){state.searchLoadingMore=false;updateSearchMoreControl()}
    }
  }
  const DISCOVER_CATEGORIES=[
    {id:"haryanvi",title:"Haryanvi Hits",subtitle:"Desi beats and regional favourites",query:"Haryanvi hit songs",fallbacks:["Haryanvi DJ songs","Haryanvi songs"],language:"haryanvi",matchTerms:["haryanvi"],playlistIds:["945460735","171187849","1134770917"]},
    {id:"bollywood",title:"Bollywood Hits",subtitle:"Big-screen favourites and chartbusters",query:"Hindi hit songs",fallbacks:["Bollywood chartbusters","Bollywood songs"],language:"hindi",matchTerms:["hit"],playlistIds:["1080335349","49","6689255"]},
    {id:"90s",title:"90s Bollywood",subtitle:"Golden-era Hindi melodies",query:"90s Hindi hits",fallbacks:["90s Bollywood songs","Hindi 1990s"],language:"hindi",matchTerms:["1990","90s"],playlistIds:["1167751266","154546827","1208889803"]},
    {id:"2000s",title:"2000s Bollywood",subtitle:"The soundtrack of the 2000s",query:"2000s Hindi songs",fallbacks:["Hindi 2000s","Best of 2000s Hindi"],language:"hindi",matchTerms:["2000"],playlistIds:["1167751270","810634923"]},
    {id:"items",title:"Item Songs",subtitle:"Dance-floor Bollywood anthems",query:"Bollywood dance hits",fallbacks:["Best of dance Hindi","Hindi dance songs"],language:"hindi",matchTerms:["dance"],playlistIds:["932189657","154546827"]},
    {id:"punjabi",title:"Punjabi Hits",subtitle:"Bhangra, pop and modern Punjabi",query:"Punjabi hit songs",fallbacks:["Punjabi pop songs","Punjabi songs"],language:"punjabi",matchTerms:["punjabi"],playlistIds:["4144832"]},
    {id:"romantic",title:"Romantic Hindi",subtitle:"Love songs for every mood",query:"Bollywood love songs",fallbacks:["Hindi romantic songs","Most loved romantic songs"],language:"hindi",matchTerms:["love","romantic"],playlistIds:["1208889749","773510276","10301457"]},
    {id:"party",title:"Party Mix",subtitle:"Dance and celebration favourites",query:"Bollywood party hits",fallbacks:["Hindi party hits","House party hits"],language:"hindi",matchTerms:["party"],playlistIds:["1191147489","79653434"]}
  ];
  function discoverCoverTracks(playlist){
    const selected=[],seen=new Set();
    (playlist&&playlist.tracks||[]).forEach(function(track){
      const image=track.image||"";
      if(image&&!seen.has(image)&&selected.length<4){
        seen.add(image);selected.push(track);
      }
    });
    return selected;
  }
  const DISCOVER_CACHE_KEY="sonora-discover-cache-v2-75";
  const DISCOVER_TRACK_TARGET=75;
  const DISCOVER_PAGE_SIZE=25;
  const DISCOVER_MAX_SOURCE_PLAYLISTS=4;
  const DISCOVER_CACHE_TTL=15*60*1000;
  const DISCOVER_CACHE_MAX_AGE=7*24*60*60*1000;
  let discoverLoadPromise=null;
  let discoverRequestToken=0;
  function serializeDiscoverTrack(track){
    const item=normalizeSong(track);
    // Cache lightweight metadata only. Stream URLs are fetched when a track is played.
    return {id:item.id,title:item.title,artist:item.artist,album:item.album,image:item.image,duration:item.duration,language:item.language};
  }
  function readDiscoverSnapshot(){
    const snapshot=read(DISCOVER_CACHE_KEY,null);
    if(!snapshot||!Number(snapshot.savedAt)||!Array.isArray(snapshot.playlists))return null;
    if(Date.now()-Number(snapshot.savedAt)>DISCOVER_CACHE_MAX_AGE)return null;
    const byId=new Map(snapshot.playlists.map(function(item){return [String(item.id),item]}));
    return {
      savedAt:Number(snapshot.savedAt),
      playlists:DISCOVER_CATEGORIES.map(function(category){
        const stored=byId.get(category.id);
        return Object.assign({},category,{
          tracks:stored&&Array.isArray(stored.tracks)?stored.tracks.map(normalizeSong).filter(function(track){return track.id}):[]
        });
      }),
      popular:Array.isArray(snapshot.popular)?snapshot.popular.map(normalizeSong).filter(function(track){return track.id}):[]
    };
  }
  function writeDiscoverSnapshot(playlists,popular){
    const hasTracks=(playlists||[]).some(function(item){return item.tracks&&item.tracks.length})||(popular||[]).length;
    if(!hasTracks)return;
    const snapshot={
      savedAt:Date.now(),
      playlists:(playlists||[]).map(function(item){
        return {id:item.id,tracks:(item.tracks||[]).slice(0,DISCOVER_TRACK_TARGET).map(serializeDiscoverTrack)};
      }),
      popular:(popular||[]).slice(0,20).map(serializeDiscoverTrack)
    };
    save(DISCOVER_CACHE_KEY,snapshot);
  }
  function discoverSkeletonCards(){
    return Array.from({length:8},function(){
      return '<div class="discover-playlist-card discover-skeleton-card" aria-hidden="true"><span class="discover-cover-grid"></span><span class="discover-playlist-copy"><strong></strong><small></small></span><span class="discover-play-icon"></span></div>';
    }).join("");
  }
  function discoverPlaylistCard(playlist){
    const tracks=Array.isArray(playlist.tracks)?playlist.tracks:[];
    const ready=tracks.length>0;
    const covers=discoverCoverTracks(playlist).map(function(track){
      return '<img data-track-cover="'+esc(track.id)+'" src="'+esc(track.image||"")+'" alt="" loading="lazy" decoding="async" onerror="this.style.opacity=.2">';
    }).join("");
    const opener=ready
      ?'<button class="discover-playlist-card" data-action="open-discover-playlist" data-id="'+esc(playlist.id)+'">'
      :'<div class="discover-playlist-card is-unavailable" aria-disabled="true">';
    const closer=ready?"</button>":"</div>";
    const count=ready?tracks.length+" songs":"Catalogue temporarily unavailable";
    return opener+
      '<span class="discover-cover-grid">'+(covers||'<span class="discover-cover-empty">♫</span>')+'</span>'+
      '<span class="discover-playlist-copy"><strong>'+esc(playlist.title)+'</strong><small>'+esc(count)+' · '+esc(playlist.subtitle)+'</small></span>'+
      '<span class="discover-play-icon">'+(ready?'<i data-lucide="play"></i>':'<i data-lucide="clock-3"></i>')+'</span>'+closer;
  }
  function renderDiscoverPopular(popular){
    const target=$("#discoverResults"),title=$("#discoverPopularTitle"),description=$("#discoverPopularDescription");
    if(!target)return;
    const rows=(popular||[]).filter(function(track){return track&&track.id});
    if(rows.length){
      state.results=rows;
      if(title)title.textContent="Popular right now";
      if(description)description.textContent="Fresh tracks from the live catalogue.";
      target.innerHTML=rows.map(trackRow).join("");
      return;
    }
    const localTracks=[];
    const seen=new Set();
    state.history.concat(state.liked).forEach(function(track){
      if(!track||!track.id||seen.has(String(track.id)))return;
      seen.add(String(track.id));localTracks.push(track);
    });
    if(localTracks.length){
      state.results=localTracks.slice(0,12);
      if(title)title.textContent="Your recent listens";
      if(description)description.textContent="Your saved listening stays available while the catalogue reconnects.";
      target.innerHTML='<div class="discover-local-note">Showing your own listening history while fresh recommendations are unavailable.</div>'+state.results.map(trackRow).join("");
    }else{
      state.results=[];
      if(title)title.textContent="Popular right now";
      if(description)description.textContent="Fresh tracks from the catalogue.";
      target.innerHTML='<div class="empty-state">Popular tracks are temporarily unavailable. Your songs and playlists remain safe in Library.</div>';
    }
  }
  function renderDiscoverSnapshot(playlists,popular,notice){
    const target=$("#discoverPlaylistGrid");
    if(!target||state.page!=="discover"||state.discoverCurrentId)return;
    state.discoverPlaylists={};
    (playlists||[]).forEach(function(playlist){state.discoverPlaylists[playlist.id]=playlist});
    target.innerHTML=(playlists||[]).map(discoverPlaylistCard).join("");
    const noticeNode=$("#discoverNotice");
    if(noticeNode){
      const hasAny=(playlists||[]).some(function(item){return item.tracks&&item.tracks.length});
      const allAvailable=(playlists||[]).length&&(playlists||[]).every(function(item){return item.tracks&&item.tracks.length>=DISCOVER_TRACK_TARGET});
      if(notice&&notice.message){
        noticeNode.innerHTML='<div class="discover-notice" role="status"><span>'+esc(notice.message)+'</span><button class="filter-chip" data-action="retry-discover">Retry</button></div>';
      }else if(!hasAny){
        noticeNode.innerHTML='<div class="discover-notice" role="status"><span>The music catalogue is temporarily returning no tracks. Try again shortly.</span><button class="filter-chip" data-action="retry-discover">Retry</button></div>';
      }else if(!allAvailable){
        noticeNode.innerHTML='<div class="discover-notice is-subtle" role="status"><span>Some mixes could not reach 75 tracks from the catalogue yet. Available songs are still ready to play.</span><button class="filter-chip" data-action="retry-discover">Retry</button></div>';
      }else{
        noticeNode.innerHTML="";
      }
    }
    renderDiscoverPopular(popular||[]);
    icons();
  }
  function discoverLoadMoreMarkup(playlist,visibleCount){
    const total=playlist&&playlist.tracks?playlist.tracks.length:0;
    if(visibleCount>=total)return "";
    const next=Math.min(DISCOVER_PAGE_SIZE,total-visibleCount);
    return '<div class="discover-more-wrap" id="discoverLoadMore"><small>Showing '+visibleCount+' of '+total+' songs</small><button class="secondary-btn" data-action="load-more-discover">Load next '+next+' songs</button></div>';
  }
  function loadMoreDiscoverTracks(){
    const playlist=state.discoverCurrentId&&state.discoverPlaylists[state.discoverCurrentId];
    const list=$("#discoverTracklist");
    if(!playlist||!list)return;
    const start=Math.max(0,Number(state.discoverVisibleCount)||0);
    if(start>=playlist.tracks.length)return;
    const end=Math.min(playlist.tracks.length,start+DISCOVER_PAGE_SIZE);
    const markup=playlist.tracks.slice(start,end).map(function(track,index){
      return trackRow(track,start+index,null,{deferAssets:true});
    }).join("");
    if(markup)list.insertAdjacentHTML("beforeend",markup);
    state.discoverVisibleCount=end;
    const more=$("#discoverLoadMore");
    if(more){
      if(end>=playlist.tracks.length)more.remove();
      else{
        const label=more.querySelector("small"),button=more.querySelector("button");
        if(label)label.textContent="Showing "+end+" of "+playlist.tracks.length+" songs";
        if(button)button.textContent="Load next "+Math.min(DISCOVER_PAGE_SIZE,playlist.tracks.length-end)+" songs";
      }
    }
    icons(list);
  }
  function renderDiscoverPlaylist(id){
    const playlist=state.discoverPlaylists[id];
    if(!playlist||!Array.isArray(playlist.tracks)||!playlist.tracks.length){
      toast("This mix is temporarily unavailable. Try refreshing New.");
      return;
    }
    state.discoverCurrentId=id;
    state.discoverVisibleCount=Math.min(DISCOVER_PAGE_SIZE,playlist.tracks.length);
    const content=$("#content");
    const covers=discoverCoverTracks(playlist).map(function(track){
      return '<img data-track-cover="'+esc(track.id)+'" src="'+esc(track.image||"")+'" alt="" loading="lazy" decoding="async" onerror="this.style.opacity=.2">';
    }).join("");
    const rows=playlist.tracks.slice(0,state.discoverVisibleCount).map(function(track,index){
      return trackRow(track,index,null,{deferAssets:true});
    }).join("");
    content.innerHTML=
      '<button class="text-button discover-back" data-action="back-to-discover">‹ All playlists</button>'+
      '<div class="discover-playlist-hero"><div class="discover-cover-grid discover-cover-large">'+covers+'</div><div><div class="eyebrow">SONIC BOOM MIX</div><h1 class="page-title">'+esc(playlist.title)+'</h1><p class="page-subtitle">'+esc(playlist.subtitle)+' · '+playlist.tracks.length+' songs</p><button class="primary-btn" data-action="play-discover-playlist" data-id="'+esc(id)+'"><i data-lucide="play"></i> Play all</button></div></div>'+
      '<div class="section-head"><div><h2>Tracklist</h2><p>'+playlist.tracks.length+' songs from the live JioSaavn catalogue.</p></div></div>'+
      '<div class="song-list" id="discoverTracklist">'+rows+'</div>'+
      discoverLoadMoreMarkup(playlist,state.discoverVisibleCount);
    icons();
  }
  function discoverPlaylistLanguageMatches(item,category){
    const language=String(item&&item.language||"").toLowerCase();
    return !category.language||!language||language===category.language||language.indexOf(category.language)>=0;
  }
  function chooseDiscoverPlaylists(results,category){
    const rows=(results||[]).filter(function(item){return item&&item.id});
    const languageRows=rows.filter(function(item){return discoverPlaylistLanguageMatches(item,category)});
    const candidates=languageRows.length?languageRows:rows;
    const terms=category.matchTerms||[];
    const matching=terms.length?candidates.filter(function(item){
      const name=String(item.name||item.title||"").toLowerCase();
      return terms.some(function(term){return name.indexOf(term)>=0});
    }):[];
    return (matching.length?matching:candidates).slice(0,5);
  }
  function chooseDiscoverPlaylist(results,category){
    return chooseDiscoverPlaylists(results,category)[0]||null;
  }
  async function fetchDiscoverPlaylistTracks(playlistId,page){
    const pageNumber=Math.max(0,Number(page)||0);
    const data=await api("/playlists?id="+encodeURIComponent(playlistId)+"&page="+pageNumber+"&limit="+DISCOVER_PAGE_SIZE);
    const rows=data&&Array.isArray(data.songs)?data.songs:[];
    return {data:data||{},tracks:rows.map(normalizeSong).filter(function(track){return track&&track.id}).slice(0,DISCOVER_PAGE_SIZE)};
  }
  async function appendDiscoverSourcePlaylist(playlistId,tracks,seen){
    let firstData=null;
    const maxPages=Math.ceil(DISCOVER_TRACK_TARGET/DISCOVER_PAGE_SIZE);
    for(let page=0;page<maxPages&&tracks.length<DISCOVER_TRACK_TARGET;page++){
      const result=await fetchDiscoverPlaylistTracks(playlistId,page);
      if(!firstData)firstData=result.data;
      result.tracks.forEach(function(track){
        const key=String(track.id);
        if(seen.has(key)||tracks.length>=DISCOVER_TRACK_TARGET)return;
        seen.add(key);tracks.push(track);
      });
      const total=Number(result.data&&result.data.songCount)||0;
      if(result.tracks.length<DISCOVER_PAGE_SIZE)break;
      if(total>0&&(page+1)*DISCOVER_PAGE_SIZE>=total)break;
    }
    return firstData;
  }
  async function loadDiscoverCategory(category){
    const tried=new Set(),tracks=[],seen=new Set();
    let sourcePlaylistId="",sourcePlaylistName="";
    async function addSource(playlistId,displayName){
      const key=String(playlistId||"");
      if(!key||tried.has(key)||tried.size>=DISCOVER_MAX_SOURCE_PLAYLISTS||tracks.length>=DISCOVER_TRACK_TARGET)return;
      tried.add(key);
      try{
        const data=await appendDiscoverSourcePlaylist(key,tracks,seen);
        if(data&&tracks.length&&!sourcePlaylistId){
          sourcePlaylistId=key;
          sourcePlaylistName=String(data.name||displayName||"");
        }
      }catch(error){
        console.warn("Discover playlist "+key+" could not load.",error);
      }
    }
    const ids=Array.isArray(category.playlistIds)?category.playlistIds:[];
    for(const playlistId of ids){
      await addSource(playlistId,"");
      if(tracks.length>=DISCOVER_TRACK_TARGET)break;
    }
    if(tracks.length<DISCOVER_TRACK_TARGET){
      const queries=[category.query].concat(category.fallbacks||[]).filter(Boolean);
      for(const query of queries){
        if(tracks.length>=DISCOVER_TRACK_TARGET)break;
        try{
          const search=await api("/search/playlists?query="+encodeURIComponent(query)+"&page=0&limit=20");
          const candidates=chooseDiscoverPlaylists(search&&search.results,category);
          for(const candidate of candidates){
            await addSource(candidate.id,candidate.name||candidate.title||"");
            if(tracks.length>=DISCOVER_TRACK_TARGET)break;
          }
        }catch(error){
          console.warn("Discover fallback search failed for "+category.title+".",error);
        }
      }
    }
    return Object.assign({},category,{
      tracks:tracks.slice(0,DISCOVER_TRACK_TARGET),
      sourcePlaylistId:sourcePlaylistId,
      sourcePlaylistName:sourcePlaylistName,
      targetReached:tracks.length>=DISCOVER_TRACK_TARGET
    });
  }
  async function loadDiscoverCategories(){
    const playlists=new Array(DISCOVER_CATEGORIES.length);
    let nextIndex=0;
    async function worker(){
      while(nextIndex<DISCOVER_CATEGORIES.length){
        const index=nextIndex++;
        try{playlists[index]=await loadDiscoverCategory(DISCOVER_CATEGORIES[index])}
        catch(error){
          console.warn("Discover category failed:",DISCOVER_CATEGORIES[index].title,error);
          playlists[index]=Object.assign({},DISCOVER_CATEGORIES[index],{tracks:[],sourcePlaylistId:"",sourcePlaylistName:"",targetReached:false});
        }
      }
    }
    await Promise.all([worker(),worker()]);
    return playlists;
  }
  function refreshDiscoverData(force){
    if(discoverLoadPromise&&!force)return discoverLoadPromise;
    const request=++discoverRequestToken;
    const task=loadDiscoverCategories().then(function(playlists){
      if(request!==discoverRequestToken)return;
      const popularSource=playlists.find(function(item){return item.id==="bollywood"&&item.tracks.length})||
        playlists.find(function(item){return item.tracks.length});
      const popular=popularSource?popularSource.tracks.slice(0,15):[];
      const loaded=playlists.some(function(item){return item.tracks.length>0});
      if(loaded)writeDiscoverSnapshot(playlists,popular);
      if(state.page==="discover"&&!state.discoverCurrentId){
        renderDiscoverSnapshot(playlists,popular,loaded?null:{message:"JioSaavn playlists could not be loaded. Your saved music is untouched."});
      }
      return {playlists:playlists,popular:popular,loaded:loaded};
    }).catch(function(error){
      console.warn("Discover refresh failed.",error);
      if(request===discoverRequestToken&&state.page==="discover"&&!state.discoverCurrentId){
        renderDiscoverSnapshot(DISCOVER_CATEGORIES.map(function(category){return Object.assign({},category,{tracks:[]})}),[],{message:"JioSaavn playlists could not be reached. Please retry in a moment."});
      }
      return {loaded:false};
    });
    discoverLoadPromise=task;
    task.then(function(){if(discoverLoadPromise===task)discoverLoadPromise=null},function(){if(discoverLoadPromise===task)discoverLoadPromise=null});
    return task;
  }
  function renderDiscover(forceRefresh){
    const content=$("#content");
    state.discoverCurrentId="";
    content.innerHTML=
      '<h1 class="page-title">Made for every mood</h1><p class="page-subtitle">75 songs per mood mix, fetched in small pages for a smooth listening experience.</p>'+
      '<div id="discoverNotice"></div>'+
      '<div id="discoverPlaylistGrid" class="discover-playlist-grid">'+discoverSkeletonCards()+'</div>'+
      '<section class="section"><div class="section-head"><div><h2 id="discoverPopularTitle">Popular right now</h2><p id="discoverPopularDescription">Fresh tracks from the catalogue.</p></div></div><div id="discoverResults" class="song-list"><div class="loading">Loading popular tracks…</div></div></section>';
    icons();
    const cached=readDiscoverSnapshot();
    if(cached){
      renderDiscoverSnapshot(cached.playlists,cached.popular,{
        message:Date.now()-cached.savedAt>DISCOVER_CACHE_TTL?"Showing your saved mixes while fresh recommendations update.":""
      });
      if(!forceRefresh&&Date.now()-cached.savedAt<=DISCOVER_CACHE_TTL)return;
    }
    refreshDiscoverData(!!forceRefresh);
  }
    function renderLibrary(){
    const content=$("#content");
    const filter=state.libraryFilter||"playlists";
    const allTracks=state.liked.concat(state.history).filter(function(track,index,all){
      return all.findIndex(function(item){return String(item.id)===String(track.id)})===index;
    });
    const artists=[];
    const albums=[];
    allTracks.forEach(function(track){
      const artist=String(track.artist||"").split(",")[0].trim();
      const album=String(track.album||"").trim();
      if(artist&&!artists.some(function(item){return item.name.toLowerCase()===artist.toLowerCase()}))artists.push({name:artist,image:track.image});
      if(album&&!albums.some(function(item){return item.name.toLowerCase()===album.toLowerCase()}))albums.push({name:album,image:track.image,artist:track.artist||""});
    });
    const tabs=["playlists","artists","albums","songs"];
    let body="";
    function tile(title,subtitle,image,attrs){
      const artwork=image?'<img class="library-art" src="'+esc(image)+'" alt="" loading="lazy">':'<div class="library-art library-art-fallback"><i data-lucide="music-2"></i></div>';
      return '<button class="library-tile" '+attrs+'>'+artwork+'<strong>'+esc(title)+'</strong><small>'+esc(subtitle)+'</small></button>';
    }
    if(filter==="playlists"){
      const cards=[];
      cards.push(tile("Liked Songs",state.liked.length+" songs",state.liked[0]&&state.liked[0].image,'data-page="liked"'));
      cards.push(tile("Recently Played",state.history.length+" tracks",state.history[0]&&state.history[0].image,'data-page="recent"'));
      state.playlists.forEach(function(playlist){
        cards.push(tile(playlist.name,playlist.tracks.length+" songs",playlist.tracks[0]&&playlist.tracks[0].image,'data-action="open-playlist" data-id="'+esc(playlist.id)+'"'));
      });
      body=cards.join("")+'<button class="library-tile library-create-tile" data-action="new-playlist"><span class="library-create-icon"><i data-lucide="plus"></i></span><strong>Create Playlist</strong><small>Make a collection of your own</small></button>';
    }else if(filter==="artists"){
      body=artists.length?artists.slice(0,24).map(function(item){return tile(item.name,"Artist",item.image,'data-query="'+esc(item.name)+'"')}).join(""):'<div class="empty-state">Artists you play will appear here.</div>';
    }else if(filter==="albums"){
      body=albums.length?albums.slice(0,24).map(function(item){return tile(item.name,item.artist,item.image,'data-query="'+esc(item.name+" "+item.artist)+'"')}).join(""):'<div class="empty-state">Albums from your listening history will appear here.</div>';
    }else{
      body=allTracks.length?'<div class="song-list library-song-list">'+allTracks.map(trackRow).join("")+'</div>':'<div class="empty-state">Your saved and recently played songs will appear here.</div>';
    }
    content.innerHTML=
      '<div class="library-page"><div class="library-heading"><div><div class="section-kicker">YOUR MUSIC COLLECTION</div><h1 class="page-title">Your Library</h1><p class="page-subtitle">Everything you keep close, in one place.</p></div><button class="primary-btn library-create-button" data-action="new-playlist"><i data-lucide="plus"></i> Create</button></div>'+
      '<div class="library-tabs" role="tablist" aria-label="Library categories">'+tabs.map(function(tab){return '<button class="library-tab '+(filter===tab?"active":"")+'" data-library-filter="'+tab+'" role="tab" aria-selected="'+(filter===tab)+'">'+tab.charAt(0).toUpperCase()+tab.slice(1)+'</button>'}).join("")+'</div>'+
      '<div class="library-grid" id="libraryContent">'+body+'</div></div>';
    icons();
  }
  function refreshProfileTrigger(){
    const button=$("#profileTrigger");
    const profile=state.profile||{};
    if(button){
      button.innerHTML=profile.avatar?'<img src="'+esc(profile.avatar)+'" alt="">':'<i data-lucide="user"></i>';
      button.title=profile.name||"Music Profile";
    }
    const sideAvatar=$("#sidebarUserAvatar");
    if(sideAvatar)sideAvatar.innerHTML=profileAvatarMarkup();
    const sideName=$("#sidebarUserName");if(sideName)sideName.textContent=profile.name||"Music Lover";
    const sideHandle=$("#sidebarUserHandle");if(sideHandle)sideHandle.textContent="@"+(profile.handle||"musiclover");
    icons();
  }
  function profileAvatarMarkup(){
    const profile=state.profile||{};
    return profile.avatar?'<img src="'+esc(profile.avatar)+'" alt="Profile photo">':esc((profile.name||"M").trim().charAt(0).toUpperCase()||"M");
  }
  function usableArtistArtwork(value){
    const image=imageOf(value);
    if(!image||/(artist-default|default-music|default-film|share-image|placeholder|no-image)/i.test(image))return "";
    return image;
  }
  async function findRecentArtistArtwork(name){
    const key=artworkText(name);
    if(!key)return "";
    const data=await api("/search/artists?query="+encodeURIComponent(name)+"&page=1&limit=10");
    const results=Array.isArray(data&&data.results)?data.results:[];
    const exact=results.find(function(item){return artworkText(item&&item.name)===key});
    if(!exact)return "";
    let image=usableArtistArtwork(exact.image);
    if(image)return image;
    if(exact.id){
      try{
        const detail=await api("/artists/"+encodeURIComponent(exact.id));
        image=usableArtistArtwork(detail&&detail.image);
        if(image)return image;
      }catch(error){}
    }
    return "";
  }
  async function loadRecentArtistArtwork(artists,root){
    for(let offset=0;offset<artists.length;offset+=3){
      const batch=artists.slice(offset,offset+3);
      await Promise.all(batch.map(async function(artist,localIndex){
        const index=offset+localIndex,key=artworkText(artist.name);
        const node=$('[data-artist-artwork-index="'+index+'"]',root);
        if(!node||!key)return;
        const fallback=usableArtistArtwork(artist.fallbackImage);
        const cached=usableArtistArtwork(artistArtworkCache[key]);
        if(cached){
          node.dataset.fallbackSrc=fallback;
          if(node.getAttribute("src")!==cached){node.classList.remove("is-broken");node.src=cached}
          return;
        }
        let pending=artistArtworkJobs.get(key);
        if(!pending){
          pending=findRecentArtistArtwork(artist.name).then(function(image){
            if(image){artistArtworkCache[key]=image;save("sonora-artist-artwork",artistArtworkCache)}
            return image;
          }).catch(function(){return ""}).finally(function(){artistArtworkJobs.delete(key)});
          artistArtworkJobs.set(key,pending);
        }
        const image=await pending;
        if(!node.isConnected)return;
        node.dataset.fallbackSrc=fallback;
        const resolved=usableArtistArtwork(image)||fallback;
        if(resolved){node.classList.remove("is-broken");node.src=resolved}
      }));
    }
  }
  function bindRecentArtistImages(root){
    $$("[data-artist-artwork-index]",root).forEach(function(node){
      node.addEventListener("error",function(){
        const fallback=usableArtistArtwork(node.dataset.fallbackSrc||"");
        if(fallback&&node.getAttribute("src")!==fallback){
          node.classList.remove("is-broken");node.src=fallback;return;
        }
        node.classList.add("is-broken");
      });
      node.addEventListener("load",function(){node.classList.remove("is-broken")});
    });
  }
  function renderProfile(){
    const content=$("#content");
    const profile=state.profile||{name:"Music Lover",handle:"musiclover",bio:"",avatar:""};
    const artists=[];
    state.history.forEach(function(track){
      const artist=String(track.artist||"").split(",")[0].trim();
      const key=artworkText(artist);
      const existing=artists.find(function(item){return artworkText(item.name)===key});
      if(artist&&!existing)artists.push({name:artist,fallbackImage:usableArtistArtwork(track.image)});
      else if(existing&&!existing.fallbackImage&&track.image)existing.fallbackImage=usableArtistArtwork(track.image);
    });
    const visibleArtists=artists.slice(0,8);
    const artistCards=visibleArtists.length?visibleArtists.map(function(artist,index){
      const key=artworkText(artist.name);
      const fallback=usableArtistArtwork(artist.fallbackImage);
      const image=usableArtistArtwork(artistArtworkCache[key])||fallback;
      const initials=artist.name.split(/\s+/).filter(Boolean).slice(0,2).map(function(part){return part.charAt(0)}).join("").toUpperCase();
      return '<button class="entity-card" data-query="'+esc(artist.name)+'"><div class="artist-profile-art" style="--artist-index:'+index+'"><span class="artist-profile-initial">'+esc(initials||"♪")+'</span><img class="artist-profile-image" data-artist-artwork-index="'+index+'" data-fallback-src="'+esc(fallback)+'" '+(image?'src="'+esc(image)+'"':'')+' alt="'+esc(artist.name)+' portrait" loading="lazy"></div><strong>'+esc(artist.name)+'</strong><span>Recently played artist</span></button>';
    }).join(""):'<div class="empty-state">Artists you listen to will appear here.</div>';
    content.innerHTML=
      '<div class="profile-page">'+
        '<div class="profile-header">'+
          '<button class="profile-avatar" data-action="choose-avatar" aria-label="Change profile photo">'+profileAvatarMarkup()+'</button>'+
          '<div class="profile-identity"><div class="eyebrow">MUSIC PROFILE</div><h1>'+esc(profile.name||"Music Lover")+'</h1><p class="profile-handle">@'+esc(profile.handle||"musiclover")+'</p><p class="profile-bio">'+esc(profile.bio||"A little about the music you love.")+'</p></div>'+
          '<div class="profile-controls"><button class="filter-chip" data-action="edit-profile"><i data-lucide="pencil"></i> Edit Profile</button><button class="filter-chip" data-action="share-profile"><i data-lucide="share-2"></i> Share</button></div>'+
        '</div>'+
        '<div class="profile-edit-panel" id="profileEditPanel" hidden>'+
          '<div class="profile-field"><label for="profileName">Display name</label><input id="profileName" maxlength="40" value="'+esc(profile.name||"")+'" placeholder="Your name"></div>'+
          '<div class="profile-field"><label for="profileHandle">Username</label><input id="profileHandle" maxlength="24" value="'+esc(profile.handle||"")+'" placeholder="yourhandle"></div>'+
          '<div class="profile-field full"><label for="profileBio">Bio</label><textarea id="profileBio" maxlength="160" placeholder="Tell people a little about your music taste">'+esc(profile.bio||"")+'</textarea></div>'+
          '<div class="profile-edit-actions"><button class="plain-btn" data-action="cancel-profile-edit">Cancel</button><button class="primary-btn" data-action="save-profile">Save Changes</button></div>'+
        '</div>'+
        '<section class="profile-section"><h2>Recently Played Artists</h2><div class="search-results-grid">'+artistCards+'</div></section>'+
        '<p class="profile-footnote">Your music profile is saved privately in this browser.</p>'+
      '</div>';
    icons();
    bindRecentArtistImages(content);
    loadRecentArtistArtwork(visibleArtists,content);
  }
  function saveProfile(){
    const name=$("#profileName").value.trim();
    const handle=$("#profileHandle").value.trim().replace(/^@+/,"").replace(/[^a-zA-Z0-9_.-]/g,"");
    const bio=$("#profileBio").value.trim();
    if(!name){toast("Add a display name first.");return}
    if(!handle){toast("Add a username first.");return}
    state.profile={...state.profile,name:name,handle:handle,bio:bio};
    save("sonora-profile",state.profile);
    refreshProfileTrigger();renderProfile();toast("Music profile updated");
  }
  function handleProfileAvatar(file){
    if(!file)return;
    if(!file.type||file.type.indexOf("image/")!==0){toast("Choose an image file.");return}
    if(file.size>6*1024*1024){toast("Choose a photo smaller than 6 MB.");return}
    const reader=new FileReader();
    reader.onload=function(){
      const image=new Image();
      image.onload=function(){
        const canvas=document.createElement("canvas"),size=512,scale=Math.min(1,size/Math.max(image.width,image.height));
        canvas.width=Math.max(1,Math.round(image.width*scale));canvas.height=Math.max(1,Math.round(image.height*scale));
        const context=canvas.getContext("2d");context.drawImage(image,0,0,canvas.width,canvas.height);
        state.profile.avatar=canvas.toDataURL("image/jpeg",.84);
        save("sonora-profile",state.profile);refreshProfileTrigger();
        if(state.page==="profile")renderProfile();
        toast("Profile photo updated");
      };
      image.onerror=function(){toast("That photo could not be opened.")};
      image.src=String(reader.result||"");
    };
    reader.onerror=function(){toast("The photo could not be read.")};
    reader.readAsDataURL(file);
  }
  function renderLiked(){
    const content=$("#content");
    content.innerHTML='<h1 class="page-title">Liked Songs</h1><p class="page-subtitle">All the tracks you wanted to keep close.</p>'+
      (state.liked.length?'<div class="song-list">'+state.liked.map(trackRow).join("")+'</div>':'<div class="empty-state"><i data-lucide="heart"></i><div>Your liked songs will live here. Tap the heart beside any track to save it.</div></div>');
    icons();
  }
  function renderRecent(){
    const content=$("#content");
    content.innerHTML='<h1 class="page-title">Recently Played</h1><p class="page-subtitle">Your listening trail, saved on this device.</p>'+
      (state.history.length?'<div class="song-list">'+state.history.map(trackRow).join("")+'</div>':'<div class="empty-state"><i data-lucide="clock-3"></i><div>Play a song and it will appear here.</div></div>');
    icons();
  }
  function renderPlaylist(id){
    const playlist=state.playlists.find(function(p){return String(p.id)===String(id)});
    const content=$("#content");if(!playlist){nav("library");return}
    content.innerHTML=
      '<div class="hero-entity"><div class="entity-art" style="display:grid;place-items:center;background:linear-gradient(135deg,#6f58a6,#c6a8c3)"><i data-lucide="music-2"></i></div><div><div class="eyebrow">YOUR COLLECTION</div><h1>'+esc(playlist.name)+'</h1><p>'+playlist.tracks.length+' songs · Saved on this device</p><div class="entity-actions"><button class="primary-btn" data-action="play-playlist" data-id="'+esc(id)+'"><i data-lucide="play"></i> Play all</button><button class="filter-chip" data-action="rename-playlist" data-id="'+esc(id)+'">Rename</button><button class="filter-chip" data-action="delete-playlist" data-id="'+esc(id)+'">Delete</button></div></div></div>'+
      (playlist.tracks.length?'<div class="song-list">'+playlist.tracks.map(trackRow).join("")+'</div>':'<div class="empty-state">This playlist is ready for its first song. Add tracks from Search.</div>');
    icons();
  }
  function refreshSidebar(){
    const node=$("#sidebarPlaylists");
    if(!node)return;
    node.innerHTML=state.playlists.length?state.playlists.map(function(p){return '<button class="side-playlist" data-action="open-playlist" data-id="'+esc(p.id)+'">'+esc(p.name)+'</button>'}).join(""):'<div class="search-hint">Your playlists will appear here.</div>';
    icons();
  }
  function updateLikeButtons(){
    const current=state.current;
    const liked=!!(current&&isLiked(current.id));
    const heart=iconMarkup("heart");
    const dock=$("#dockLike");
    if(dock){dock.innerHTML=liked?'<span aria-hidden="true">♥</span>':heart;dock.setAttribute("aria-pressed",String(liked));dock.setAttribute("aria-label",liked?"Remove from Liked Songs":"Add to Liked Songs")}
    const now=$("#nowPlaying");
    if(now){const btn=$('[data-action="toggle-current-like"]',now);if(btn){btn.innerHTML=liked?'<span aria-hidden="true">♥</span><span>Liked</span>':heart+'<span>Like</span>';btn.setAttribute("aria-pressed",String(liked))}}
  }
  function toggleLike(id){
    const track=trackMap.get(String(id))||state.current;if(!track)return;
    if(isLiked(track.id))state.liked=state.liked.filter(function(t){return String(t.id)!==String(track.id)});
    else state.liked.unshift(track);
    save("sonora-liked",state.liked);updateLikeButtons();
    if(state.page==="liked")renderLiked();
    schedulePersonalizedRefresh();
    toast(isLiked(track.id)?"Added to Liked Songs":"Removed from Liked Songs");
  }
  function addHistory(track){
    state.history=[track].concat(state.history.filter(function(t){return String(t.id)!==String(track.id)})).slice(0,80);
    save("sonora-history",state.history);
    const home=$("#homeRecent");if(home)home.innerHTML=state.history.slice(0,4).map(trackRow).join("");
    schedulePersonalizedRefresh();
  }
  
  function lyricsTrackKeyFor(track){
    return track?String(track.id||"")+"|"+String(track.title||"")+"|"+String(track.artist||""):"";
  }
  function normalizeLyricsText(value){
    return String(value||"").toLocaleLowerCase()
      .replace(/\([^)]*(?:official|lyrics?|video|audio|remaster|version|from\s+)[^)]*\)/gi," ")
      .replace(/\s*[([]\s*(?:ft\.?|feat\.?|featuring)\s+[^)\]]+[)\]]/gi," ")
      .replace(/[^\p{L}\p{N}]+/gu,"");
  }
  async function requestLrclib(url,requestId,signal){
    const perform=async function(){
      if(typeof requestId==="number"&&requestId!==lyricsRequestId)return null;
      if(signal&&signal.aborted)return null;
      const cooldown=lyricsRetryAfterAt-Date.now();
      if(cooldown>0)throw new Error("Lyrics service is busy. Try again in "+Math.ceil(cooldown/1000)+" seconds.");
      const spacing=Math.max(0,1350-(Date.now()-lyricsLastRequestAt));
      if(spacing)await new Promise(function(resolve){setTimeout(resolve,spacing)});
      if(typeof requestId==="number"&&requestId!==lyricsRequestId)return null;
      if(signal&&signal.aborted)return null;
      lyricsLastRequestAt=Date.now();

      const controller=new AbortController();
      const abortFromParent=function(){controller.abort()};
      if(signal){
        signal.addEventListener("abort",abortFromParent,{once:true});
        if(signal.aborted)controller.abort();
      }
      const timeout=setTimeout(function(){controller.abort()},8500);
      try{
        const response=await fetch(url,{
          method:"GET",
          headers:{
            "Accept":"application/json",
            "Lrclib-Client":"Sonic Boom/1.0 (https://github.com/shagun299/jiosaavn-api-)"
          },
          signal:controller.signal
        });
        if(response.status===404)return null;
        if(response.status===429||response.status===503){
          const retry=response.headers.get("Retry-After");
          let waitMs=Number(retry)*1000;
          if(!Number.isFinite(waitMs)||waitMs<=0){const retryDate=Date.parse(retry||"");waitMs=Number.isFinite(retryDate)?Math.max(0,retryDate-Date.now()):5000}
          if(waitMs<=0)waitMs=5000;
          lyricsRetryAfterAt=Math.max(lyricsRetryAfterAt,Date.now()+waitMs);
          throw new Error("Lyrics service is busy. Try again in "+Math.ceil(waitMs/1000)+" seconds.");
        }
        if(!response.ok)throw new Error("Lyrics service returned status "+response.status+".");
        const type=response.headers.get("content-type")||"";
        if(type.indexOf("json")===-1)throw new Error("Lyrics service returned an unexpected response.");
        return await response.json();
      }finally{
        clearTimeout(timeout);
        if(signal)signal.removeEventListener("abort",abortFromParent);
      }
    };
    const pending=lyricsRequestQueue.then(perform,perform);
    lyricsRequestQueue=pending.then(function(){return undefined},function(){return undefined});
    return pending;
  }
  function chooseLrclibMatch(results,track,syncedOnly){
    if(!Array.isArray(results)||!results.length)return null;
    const title=normalizeLyricsText(track.title),album=normalizeLyricsText(track.album);
    const artistAliases=listeningArtistNames(track.artist).map(normalizeLyricsText).filter(function(name){return name.length>1});
    const duration=Number(track.duration)||0;
    let best=null,bestScore=-Infinity;
    results.forEach(function(item){
      if(!item||item.instrumental||(syncedOnly&&!item.syncedLyrics&&!lyricsRecordHasSync(item)))return;
      const candidateTitle=normalizeLyricsText(item.trackName||item.name);
      const candidateArtist=normalizeLyricsText(item.artistName);
      const candidateAlbum=normalizeLyricsText(item.albumName);
      if(!candidateTitle||!candidateArtist)return;
      let score=0;
      if(candidateTitle===title)score+=65;
      else if(candidateTitle.indexOf(title)>=0||title.indexOf(candidateTitle)>=0)score+=40;
      else return;
      const exactArtist=artistAliases.some(function(name){return candidateArtist===name});
      const partialArtist=artistAliases.some(function(name){return candidateArtist.indexOf(name)>=0||name.indexOf(candidateArtist)>=0});
      if(exactArtist)score+=40;
      else if(partialArtist)score+=28;
      else return;
      if(album&&candidateAlbum===album)score+=8;
      const candidateDuration=Number(item.duration)||0;
      if(duration&&candidateDuration){
        const difference=Math.abs(duration-candidateDuration);
        if(difference<=3)score+=15;
        else if(difference<=10)score+=7;
        else if(difference>20)score-=25;
      }
      if(item.syncedLyrics||item.hasWordSync)score+=3;
      if(score>bestScore){bestScore=score;best=item}
    });
    return bestScore>=75?best:null;
  }
  async function fetchNativeJioSaavnLyrics(track,requestId,signal){
    if(!track||!track.id||signal&&signal.aborted)return null;
    const controller=new AbortController();
    const abortFromParent=function(){controller.abort()};
    if(signal){
      signal.addEventListener("abort",abortFromParent,{once:true});
      if(signal.aborted)controller.abort();
    }
    const timeout=setTimeout(function(){controller.abort()},4500);
    try{
      const endpoint=API_BASE+"/api/songs/"+encodeURIComponent(String(track.id))+"/lyrics";
      const response=await fetch(endpoint,{
        method:"GET",
        headers:{accept:"application/json"},
        signal:controller.signal
      });
      if(!response.ok)return null;
      const body=await response.json();
      if(typeof requestId==="number"&&requestId!==lyricsRequestId)return null;
      if(signal&&signal.aborted)return null;
      if(body&&body.success===false)return null;
      const data=body&&body.data;
      if(!data||data.hasLyrics===false)return null;
      const lyrics=String(data.lyrics||"").trim();
      if(!lyrics)return null;
      const timed=parseSyncedLyrics(lyrics);
      return {
        trackName:track.title||"",
        artistName:track.artist||"",
        albumName:track.album||"",
        duration:Number(track.duration)||0,
        plainLyrics:lyrics,
        syncedLyrics:timed.length?lyrics:"",
        lyricsSource:"JioSaavn",
        lyricsCopyright:data.copyright||null,
        snippet:data.snippet||null
      };
    }catch(error){
      return null;
    }finally{
      clearTimeout(timeout);
      if(signal)signal.removeEventListener("abort",abortFromParent);
    }
  }
  function lyricsRecordHasSync(record){return !!(record&&(record.syncedLyrics||(record.hasWordSync&&record.lyricsfile)));}
  async function fetchLyricsRecord(track,requestId,signal){
    const title=String(track.title||"").trim();
    if(!title)throw new Error("This track has no usable title for lyrics lookup.");
    if(signal&&signal.aborted)return null;

    const providerController=new AbortController();
    const abortProviderRequests=function(){providerController.abort()};
    if(signal){
      signal.addEventListener("abort",abortProviderRequests,{once:true});
      if(signal.aborted)providerController.abort();
    }
    const providerSignal=providerController.signal;
    let native=null,searchMatches=null,searchError=null;
    const nativePromise=fetchNativeJioSaavnLyrics(track,requestId,providerSignal).then(function(value){
      native=value;return value;
    }).catch(function(){return null});

    // Search by title first, then match any one of the track's credited artists.
    // JioSaavn often returns multiple primary artists (composer + singer), while
    // LRCLIB stores only the performing artist. A combined-artist exact lookup misses those tracks.
    const searchParams=new URLSearchParams({track_name:title});
    const searchPromise=requestLrclib("https://lrclib.net/api/search?"+searchParams.toString(),requestId,providerSignal).then(function(value){
      searchMatches=Array.isArray(value)?value:[];
      return searchMatches;
    }).catch(function(error){
      searchError=error;
      return [];
    });

    try{
      // Prefer timestamped lyrics from either provider as soon as a verified match is found.
      let synced=null;
      try{
        synced=await Promise.any([
          nativePromise.then(function(record){return lyricsRecordHasSync(record)?record:Promise.reject(null)}),
          searchPromise.then(function(matches){
            const match=chooseLrclibMatch(matches,track,true);
            return match?Object.assign({},match,{lyricsSource:"LRCLIB"}):Promise.reject(null);
          })
        ]);
      }catch(error){}
      if(synced){
        providerController.abort();
        return synced;
      }

      await Promise.all([nativePromise,searchPromise]);
      if(typeof requestId==="number"&&requestId!==lyricsRequestId)return null;
      if(signal&&signal.aborted)return null;

      // Keep plain lyrics available when no timestamped version exists.
      const plainMatch=chooseLrclibMatch(searchMatches,track,false);
      const plainCandidates=[
        native&&native.plainLyrics?native:null,
        plainMatch&&plainMatch.plainLyrics?Object.assign({},plainMatch,{lyricsSource:"LRCLIB"}):null
      ].filter(Boolean);
      if(plainCandidates.length)return plainCandidates[0];

      if(native&&native.instrumental)return native;
      if(searchError)throw searchError;
      return null;
    }finally{
      if(signal)signal.removeEventListener("abort",abortProviderRequests);
    }
  }
  function parseLyricsFileScalar(raw){
    const value=String(raw==null?"":raw).trim();
    if(value.length>=2&&value[0]==="'"&&value[value.length-1]==="'")return value.slice(1,-1).replace(/''/g,"'");
    if(value.length>=2&&value[0]==='"'&&value[value.length-1]==='"'){
      try{return JSON.parse(value)}catch(error){return value.slice(1,-1)}
    }
    return value;
  }
  function parseLyricsFile(raw){
    const source=String(raw||"");
    if(!source||source.length>262144)return [];
    const rows=source.split(/\r?\n/);
    const parsed=[];
    let inLines=false,currentLine=null,currentWord=null,lineIndent=2,wordsIndent=-1;
    function setValue(target,key,value){
      if(!target)return;
      if(key==="text")target.text=parseLyricsFileScalar(value);
      else if(key==="start_ms"||key==="end_ms"){
        const number=Number(parseLyricsFileScalar(value));
        if(Number.isFinite(number)&&number>=0)target[key]=number;
      }
    }
    function finishLine(){
      if(!currentLine)return;
      currentLine.text=String(currentLine.text||"");
      currentLine.words=(currentLine.words||[]).filter(function(word){return word.text&&Number.isFinite(word.start_ms)});
      if(currentLine.text&&Number.isFinite(currentLine.start_ms)&&currentLine.words.length){
        currentLine.words.sort(function(a,b){return a.start_ms-b.start_ms});
        parsed.push(currentLine);
      }
      currentLine=null;currentWord=null;wordsIndent=-1;
    }
    for(let index=0;index<rows.length&&parsed.length<3000;index++){
      const rawLine=rows[index];
      if(!rawLine.trim()||/^\s*#/.test(rawLine))continue;
      const indent=(rawLine.match(/^ */)||[""])[0].length;
      const content=rawLine.trim();
      if(indent===0){
        if(/^lines\s*:/.test(content)){inLines=true;continue}
        if(inLines)break;
        continue;
      }
      if(!inLines)continue;
      const item=/^-\s*([A-Za-z_][\w-]*)\s*:\s*(.*)$/.exec(content);
      if(item){
        if(!currentLine||indent<=lineIndent){
          finishLine();
          currentLine={text:"",start_ms:NaN,end_ms:NaN,words:[]};
          lineIndent=indent;
          setValue(currentLine,item[1],item[2]);
        }else{
          if(currentLine.words.length>=500)continue;
          currentWord={text:"",start_ms:NaN,end_ms:NaN};
          currentLine.words.push(currentWord);
          if(wordsIndent<0)wordsIndent=indent-2;
          setValue(currentWord,item[1],item[2]);
        }
        continue;
      }
      const property=/^([A-Za-z_][\w-]*)\s*:\s*(.*)$/.exec(content);
      if(!property||!currentLine)continue;
      const key=property[1],value=property[2];
      if(key==="words"){wordsIndent=indent;currentWord=null;continue}
      if(currentWord&&wordsIndent>=0&&indent>wordsIndent)setValue(currentWord,key,value);
      else setValue(currentLine,key,value);
    }
    finishLine();
    return parsed;
  }
  function parseSyncedLyrics(raw){

    const parsed=[],timestampPattern=/\[(\d{1,2}):(\d{2})(?:[.:](\d{1,3}))?\]/g;
    String(raw||"").split(/\r?\n/).forEach(function(rawLine){
      const matches=Array.from(rawLine.matchAll(timestampPattern));
      if(!matches.length)return;
      const text=rawLine.replace(timestampPattern,"").trim();
      if(!text)return;
      matches.forEach(function(match){
        const fraction=match[3]||"0";
        parsed.push({
          time:Number(match[1])*60+Number(match[2])+Number(fraction)/Math.pow(10,fraction.length),
          text:text
        });
      });
    });
    parsed.sort(function(a,b){return a.time-b.time});
    return parsed.filter(function(line,index,all){return index===0||line.time!==all[index-1].time||line.text!==all[index-1].text});
  }
  let homeLyricsTrackKey="",homeLyricsViewSignature="",homeLyricsActiveIndex=-2,homeLyricsNodes=[];
  function activeLyricsLineIndex(seconds){
    if(!lyricsLines.length)return -1;
    let low=0,high=lyricsLines.length-1,active=-1;
    while(low<=high){
      const middle=(low+high)>>1;
      if(lyricsLines[middle].time<=seconds){active=middle;low=middle+1}else high=middle-1;
    }
    return active;
  }
  function homeLyricsStatusText(mode){
    const labels={
      idle:lyricsText("READY WHEN YOU ARE","तैयार हैं"),
      loading:lyricsText("FINDING LYRICS","लिरिक्स खोज रहे हैं"),
      synced:lyricsText("LIVE SYNC","लाइव सिंक"),
      plain:lyricsText("LYRICS AVAILABLE","लिरिक्स उपलब्ध"),
      instrumental:lyricsText("INSTRUMENTAL","इंस्ट्रूमेंटल"),
      "not-found":lyricsText("NO LYRICS FOUND","लिरिक्स नहीं मिले"),
      error:lyricsText("TRY AGAIN","फिर कोशिश करें")
    };
    return labels[mode]||labels.idle;
  }
  function homeLyricsEmptyMarkup(icon,title,message,action){
    return '<div class="home-live-empty"><span class="home-live-empty-mark">'+(icon==="music"?"♪":"✦")+'</span><strong>'+esc(title)+'</strong><span>'+esc(message)+'</span>'+(action||"")+'</div>';
  }
  function renderHomeLyrics(force){
    const card=$("#homeLiveLyrics");
    if(!card)return;
    const stage=$("#homeLyricsStage"),cover=$("#homeLyricsCover"),backdrop=$("#homeLyricsBackdrop");
    const title=$("#homeLyricsTitle"),artist=$("#homeLyricsArtist"),status=$("#homeLyricsStatus"),footer=$("#homeLyricsFooter");
    if(!stage||!title||!artist||!status||!footer)return;
    const track=state.current;
    const key=track?lyricsTrackKeyFor(track):"";
    if(track){
      if(cover&&cover.src!==track.image)cover.src=track.image||"";
      if(backdrop&&backdrop.src!==track.image)backdrop.src=track.image||"";
      title.textContent=track.title||"Unknown track";
      artist.textContent=track.artist||"Unknown artist";
      card.classList.add("has-track");
    }else{
      if(cover)cover.removeAttribute("src");
      if(backdrop)backdrop.removeAttribute("src");
      title.textContent=lyricsText("Lyrics live here","लिरिक्स यहाँ दिखेंगे");
      artist.textContent=lyricsText("Play a song to start the experience","शुरू करने के लिए कोई गाना चलाएँ");
      card.classList.remove("has-track");
    }
    status.textContent=homeLyricsStatusText(track?lyricsMode:"idle");
    if(!track){
      const signature="no-track";
      if(force||homeLyricsViewSignature!==signature){
        stage.innerHTML=homeLyricsEmptyMarkup("music",lyricsText("Your song. Your words.","आपका गाना, आपके लिरिक्स।"),lyricsText("Play any track and watch the lyrics move with the music.","कोई भी गाना चलाएँ और लिरिक्स को म्यूज़िक के साथ चलते देखें।"));
        footer.textContent=lyricsText("A lyric moment, always in sync.","हर धुन के साथ चलते लिरिक्स।");
        homeLyricsNodes=[];homeLyricsViewSignature=signature;homeLyricsTrackKey="";
      }
      return;
    }
    if(lyricsMode==="synced"&&lyricsLines.length){
      const seconds=Number.isFinite(audio.currentTime)?Math.max(0,audio.currentTime):0;
      const active=activeLyricsLineIndex(seconds);
      const center=active<0?0:active;
      const signature=key+"|synced|"+active;
      if(force||signature!==homeLyricsViewSignature){
        const offsets=[-2,-1,0,1,2];
        stage.innerHTML=offsets.map(function(offset){
          const index=center+offset,line=lyricsLines[index];
          if(!line)return '<div class="home-live-lyric-line is-empty" aria-hidden="true"></div>';
          const wordLine=lyricsWordLines[index];
          const lyricText=wordLine&&wordLine.words&&wordLine.words.length
            ?wordLine.words.map(function(word,wordIndex){return '<span class="home-live-lyric-word" data-home-word-index="'+wordIndex+'">'+esc(word.text)+'</span>'}).join("")
            :esc(line.text);
          const appearance=offset===0?(active<0?"is-upcoming":"is-active"):Math.abs(offset)===1?"is-near":"is-distant";
          return '<button type="button" class="home-live-lyric-line '+appearance+'" data-action="seek-home-lyric" data-seconds="'+Number(line.time).toFixed(3)+'" data-home-lyrics-index="'+index+'" aria-label="Jump to lyric: '+esc(line.text)+'">'+lyricText+'</button>';
        }).join("");
        homeLyricsNodes=Array.from(stage.querySelectorAll("[data-home-lyrics-index]"));
        homeLyricsTrackKey=key;homeLyricsActiveIndex=active;homeLyricsViewSignature=signature;
      }
      footer.textContent=lyricsWordLines.length?lyricsText("WORD-BY-WORD SYNC · LIVE","शब्द-दर-शब्द सिंक · लाइव"):lyricsText("SYNCED WITH YOUR MUSIC","म्यूज़िक के साथ सिंक");
      syncHomeLyricsWordToTime(seconds,active<0?0:active);
      return;
    }
    const signature=key+"|"+lyricsMode;
    if(!force&&signature===homeLyricsViewSignature)return;
    homeLyricsNodes=[];homeLyricsTrackKey=key;homeLyricsActiveIndex=-2;homeLyricsViewSignature=signature;
    if(lyricsMode==="loading"){
      stage.innerHTML=homeLyricsEmptyMarkup("sparkles",lyricsText("Finding your lyrics","लिरिक्स खोज रहे हैं"),lyricsText("Matching this track and preparing the live words.","इस गाने के सही लिरिक्स खोजे जा रहे हैं।"));
      footer.textContent=lyricsText("Your lyrics are on their way.","लिरिक्स लोड हो रहे हैं।");
    }else if(lyricsMode==="plain"&&lyricsPlainLines.length){
      stage.innerHTML='<div class="home-live-plain-lines">'+lyricsPlainLines.slice(0,4).map(function(line,index){return '<p class="'+(index===0?"is-active":"")+'">'+esc(line)+'</p>'}).join("")+'</div>';
      footer.textContent=lyricsText("LYRICS AVAILABLE · NOT TIMESTAMPED","लिरिक्स उपलब्ध · टाइम-सिंक नहीं");
    }else if(lyricsMode==="instrumental"){
      stage.innerHTML=homeLyricsEmptyMarkup("music",lyricsText("Let the music speak.","म्यूज़िक को बोलने दें।"),lyricsText("This track is marked as instrumental.","यह इंस्ट्रूमेंटल ट्रैक है।"));
      footer.textContent=lyricsText("INSTRUMENTAL TRACK","इंस्ट्रूमेंटल ट्रैक");
    }else if(lyricsMode==="error"||lyricsMode==="not-found"){
      const message=lyricsMode==="error"?(lyricsErrorMessage||lyricsText("Lyrics could not be loaded. Check your connection and retry.","लिरिक्स लोड नहीं हो पाए। कनेक्शन जाँचकर फिर कोशिश करें।")):lyricsText("No matching lyrics were found for this song yet.","इस गाने के मैचिंग लिरिक्स अभी नहीं मिले।");
      const label=lyricsMode==="error"?lyricsText("Retry lyrics","फिर कोशिश करें"):lyricsText("Search again","दोबारा खोजें");
      stage.innerHTML=homeLyricsEmptyMarkup("sparkles",lyricsMode==="error"?lyricsText("Lyrics are taking a break.","लिरिक्स अभी उपलब्ध नहीं हैं।"):lyricsText("The words are not available yet.","लिरिक्स अभी नहीं मिले।"),message,'<button class="home-live-retry" type="button" data-action="retry-lyrics">'+esc(label)+'</button>');
      footer.textContent=lyricsText("Lyrics availability depends on the song.","लिरिक्स की उपलब्धता गाने पर निर्भर करती है।");
    }else{
      stage.innerHTML=homeLyricsEmptyMarkup("music",lyricsText("Your song. Your words.","आपका गाना, आपके लिरिक्स।"),lyricsText("Start playing to load synced lyrics.","सिंक्ड लिरिक्स के लिए गाना चलाएँ।"));
      footer.textContent=lyricsText("A lyric moment, always in sync.","हर धुन के साथ चलते लिरिक्स।");
    }
  }
  function syncHomeLyricsWordToTime(seconds,lineIndex){
    const line=lyricsWordLines[lineIndex];
    const node=homeLyricsNodes.find(function(item){return Number(item.dataset.homeLyricsIndex)===lineIndex});
    if(!line||!line.words||!line.words.length||!node)return;
    const wordNodes=node.querySelectorAll(".home-live-lyric-word");
    let activeWord=-1;
    for(let index=0;index<line.words.length;index++){
      const word=line.words[index],next=line.words[index+1];
      const start=Number(word.start_ms)/1000;
      const finish=Number.isFinite(word.end_ms)?Number(word.end_ms)/1000:next?Number(next.start_ms)/1000:Number.isFinite(line.end_ms)?Number(line.end_ms)/1000:Infinity;
      if(seconds>=start&&seconds<finish){activeWord=index;break}
      if(seconds>=start)activeWord=index;
    }
    wordNodes.forEach(function(word,index){
      word.classList.toggle("active",index===activeWord);
      word.classList.toggle("played",activeWord>=0&&index<activeWord);
    });
  }
  function syncHomeLyricsToTime(seconds,force){
    if(state.page!=="home"||!$("#homeLiveLyrics"))return;
    renderHomeLyrics(!!force);
    if(lyricsMode==="synced"&&lyricsLines.length){
      const active=activeLyricsLineIndex(seconds);
      syncHomeLyricsWordToTime(seconds,active<0?0:active);
    }
  }
  function renderLyricsPlaceholder(icon,title,message){
    return '<div class="lyrics-placeholder"><i data-lucide="'+esc(icon)+'"></i><strong>'+esc(title)+'</strong><span class="lyrics-message">'+esc(message)+'</span></div>';
  }
  function updateLyricsButtonState(){
    const available=!!state.current;
    $$('[data-action="open-lyrics"]').forEach(function(button){
      button.disabled=!available;
      button.setAttribute("aria-disabled",String(!available));
      button.classList.toggle("is-active",!!($("#lyricsModal")&&$("#lyricsModal").classList.contains("open")));
    });
    const badge=$("#npLyricsStatus");
    if(badge){
      const labels={
        idle:lyricsText("READY","तैयार"),
        loading:lyricsText("LOADING","लोड हो रहे हैं"),
        synced:lyricsText("SYNCED","सिंक"),
        plain:lyricsText("AVAILABLE","उपलब्ध"),
        instrumental:lyricsText("INSTRUMENTAL","इंस्ट्रूमेंटल"),
        "not-found":lyricsText("NOT FOUND","नहीं मिले"),
        error:lyricsText("RETRY","फिर कोशिश करें")
      };
      badge.textContent=labels[lyricsMode]||labels.idle;
      badge.dataset.mode=lyricsMode||"idle";
    }
  }
  function renderLyricsPanel(){
    const track=state.current||lyricsTrack;
    const cover=$("#lyricsCover"),title=$("#lyricsTitle"),artist=$("#lyricsArtist");
    const status=$("#lyricsStatus"),content=$("#lyricsContent"),retry=$("#lyricsRetry");
    if(!cover||!title||!artist||!status||!content||!retry)return;
    stopLyricsAutoScroll(true);
    lyricsLineNodes=[];
    if(track){
      cover.src=track.image||"";
      title.textContent=track.title||"Unknown track";
      artist.textContent=track.artist||"Unknown artist";
    }else{
      cover.removeAttribute("src");title.textContent="Choose a song";artist.textContent="Lyrics will follow the music.";
    }
    const source=$("#lyricsSource");
    if(source){
      const provider=lyricsRecord&&lyricsRecord.lyricsSource==="JioSaavn"
        ?lyricsText("JioSaavn lyrics","JioSaavn लिरिक्स")
        :lyricsRecord&&lyricsRecord.lyricsSource==="LRCLIB"
          ?lyricsText("Lyrics provided by LRCLIB","LRCLIB से लिरिक्स")
          :lyricsText("Lyrics source unavailable","लिरिक्स स्रोत उपलब्ध नहीं");
      const copyright=lyricsRecord&&(lyricsRecord.lyricsCopyright||lyricsRecord.copyright);
      source.textContent=provider+(copyright?" · "+String(copyright):"");
      source.title=copyright?String(copyright):provider;
    }
    retry.hidden=!(lyricsMode==="not-found"||lyricsMode==="error");
    status.classList.toggle("is-synced",lyricsMode==="synced");
    if(lyricsMode==="loading"){
      status.textContent=lyricsText("Loading","लोड हो रहे हैं");
      content.innerHTML=renderLyricsPlaceholder("loader-circle",lyricsText("Finding your lyrics","आपके गाने के लिरिक्स खोज रहे हैं"),lyricsText("Matching the song title, artist and duration.","गाने का नाम, कलाकार और अवधि मिलाई जा रही है।"));
    }else if(lyricsMode==="synced"){
      status.textContent=lyricsText(lyricsWordLines.length?"Word sync":"Live sync",lyricsWordLines.length?"शब्द-दर-शब्द सिंक":"लाइव सिंक");
      content.innerHTML='<div class="lyrics-lines">'+lyricsLines.map(function(line,index){
        const wordLine=lyricsWordLines[index];
        const lyricText=wordLine&&wordLine.words.length
          ?wordLine.words.map(function(word,wordIndex){return '<span class="lyric-word" data-word-index="'+wordIndex+'">'+esc(word.text)+'</span>'}).join("")
          :esc(line.text);
        return '<button class="lyric-line" type="button" data-action="seek-lyrics" data-seconds="'+line.time.toFixed(3)+'" data-lyrics-index="'+index+'"><span class="lyric-line-time">'+formatTime(line.time)+'</span><span class="lyric-text">'+lyricText+'</span></button>';
      }).join("")+'</div>';
      lyricsLineNodes=Array.from(content.querySelectorAll(".lyric-line"));
    }else if(lyricsMode==="plain"){
      status.textContent=lyricsText("Plain lyrics","साधारण लिरिक्स");
      content.innerHTML='<div class="lyrics-plain">'+lyricsPlainLines.map(function(line){return '<p>'+esc(line)+'</p>'}).join("")+'</div>';
    }else if(lyricsMode==="instrumental"){
      status.textContent=lyricsText("Instrumental","इंस्ट्रूमेंटल");
      content.innerHTML=renderLyricsPlaceholder("music-2",lyricsText("Instrumental track","इंस्ट्रूमेंटल ट्रैक"),lyricsText("This track is marked as instrumental, so there are no lyrics to display.","इस ट्रैक को इंस्ट्रूमेंटल के रूप में मार्क किया गया है, इसलिए लिरिक्स उपलब्ध नहीं हैं।"));
    }else if(lyricsMode==="not-found"){
      status.textContent=lyricsText("Not found","नहीं मिले");
      content.innerHTML=renderLyricsPlaceholder("captions",lyricsText("Lyrics not found","लिरिक्स नहीं मिले"),lyricsText("No matching lyrics are available for this track yet. You can try again later.","इस गाने के लिए अभी मैचिंग लिरिक्स उपलब्ध नहीं हैं। बाद में फिर कोशिश करें।"));
    }else if(lyricsMode==="error"){
      status.textContent=lyricsText("Unavailable","उपलब्ध नहीं");
      content.innerHTML=renderLyricsPlaceholder("wifi-off",lyricsText("Could not load lyrics","लिरिक्स लोड नहीं हो पाए"),lyricsErrorMessage||lyricsText("Check your connection and try again.","इंटरनेट कनेक्शन जाँचें और फिर कोशिश करें।"));
    }else{
      status.textContent=lyricsText("Waiting","इंतज़ार");
      content.innerHTML=renderLyricsPlaceholder("captions",lyricsText("Your song, your words","आपका गाना, आपके लिरिक्स"),lyricsText("Start playing a track to load its lyrics.","लिरिक्स देखने के लिए कोई गाना चलाएँ।"));
    }
    if(lyricsMode==="synced")syncLyricsToTime(audio.currentTime||0,true,true);
    updateLyricsButtonState();
    icons(content);
    bindLyricsAutoScrollInteractions();
  }
  function stopLyricsAutoScroll(resetPause){
    if(lyricsAutoScrollResumeTimer){
      clearTimeout(lyricsAutoScrollResumeTimer);
      lyricsAutoScrollResumeTimer=0;
    }
    if(resetPause)lyricsAutoScrollPausedUntil=0;
    const content=$("#lyricsContent");
    if(content&&typeof content.scrollTo==="function"){
      content.scrollTo({top:content.scrollTop,behavior:"auto"});
    }
  }
  function pauseLyricsAutoScroll(){
    const modal=$("#lyricsModal");
    if(!modal||!modal.classList.contains("open"))return;
    lyricsAutoScrollPausedUntil=Date.now()+4800;
    const content=$("#lyricsContent");
    if(content&&typeof content.scrollTo==="function"){
      content.scrollTo({top:content.scrollTop,behavior:"auto"});
    }
    if(lyricsAutoScrollResumeTimer)clearTimeout(lyricsAutoScrollResumeTimer);
    lyricsAutoScrollResumeTimer=setTimeout(function(){
      lyricsAutoScrollResumeTimer=0;
      if(Date.now()<lyricsAutoScrollPausedUntil)return;
      lyricsAutoScrollPausedUntil=0;
      const current=$("#lyricsModal");
      if(current&&current.classList.contains("open")&&lyricsMode==="synced"){
        syncLyricsToTime(audio.currentTime||0,true,false);
      }
    },4850);
  }
  function bindLyricsAutoScrollInteractions(){
    const content=$("#lyricsContent");
    if(!content||content.dataset.autoScrollBound==="true")return;
    content.dataset.autoScrollBound="true";
    // Pause only when the listener actually scrolls, not when they tap a lyric to seek.
    content.addEventListener("wheel",pauseLyricsAutoScroll,{passive:true});
    content.addEventListener("touchmove",pauseLyricsAutoScroll,{passive:true});
    content.addEventListener("pointermove",pauseLyricsAutoScroll,{passive:true});
  }
  function scheduleLyricsAutoScroll(line,immediate){
    const content=$("#lyricsContent");
    if(!content||!line||Date.now()<lyricsAutoScrollPausedUntil)return;
    const contentRect=content.getBoundingClientRect();
    const lineRect=line.getBoundingClientRect();
    const desired=content.scrollTop+lineRect.top-contentRect.top-content.clientTop+(lineRect.height-content.clientHeight)/2;
    const maxScroll=Math.max(0,content.scrollHeight-content.clientHeight);
    const target=Math.max(0,Math.min(maxScroll,desired));
    if(Math.abs(target-content.scrollTop)<12)return;
    const reducedMotion=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior=immediate||reducedMotion?"auto":"smooth";
    if(typeof content.scrollTo==="function")content.scrollTo({top:target,behavior:behavior});
    else content.scrollTop=target;
  }
  function syncLyricsWordToTime(seconds,lineIndex){
    const line=lyricsWordLines[lineIndex],button=lyricsLineNodes[lineIndex];
    if(!line||!line.words||!line.words.length||!button)return;
    const wordNodes=button.querySelectorAll(".lyric-word");
    let activeWord=-1;
    for(let index=0;index<line.words.length;index++){
      const word=line.words[index],next=line.words[index+1];
      const start=Number(word.start_ms)/1000;
      const finish=Number.isFinite(word.end_ms)?Number(word.end_ms)/1000:next?Number(next.start_ms)/1000:Number.isFinite(line.end_ms)?Number(line.end_ms)/1000:Infinity;
      if(seconds>=start&&seconds<finish){activeWord=index;break}
      if(seconds>=start)activeWord=index;
    }
    wordNodes.forEach(function(node,index){
      node.classList.toggle("active",index===activeWord);
      node.classList.toggle("played",activeWord>=0&&index<activeWord);
    });
  }
  function syncLyricsToTime(seconds,force,immediate){
    const modal=$("#lyricsModal");
    if(!modal||!modal.classList.contains("open")||lyricsMode!=="synced"||!lyricsLines.length)return;
    let low=0,high=lyricsLines.length-1,active=-1;
    while(low<=high){
      const middle=(low+high)>>1;
      if(lyricsLines[middle].time<=seconds){active=middle;low=middle+1}else high=middle-1;
    }
    if(!force&&active===lyricsActiveIndex){
      if(active>=0)syncLyricsWordToTime(seconds,active);
      return;
    }
    const previous=lyricsActiveIndex;
    if(previous>=0){
      syncLyricsWordToTime(-Infinity,previous);
      const previousStart=Math.max(0,previous-2);
      const previousEnd=Math.min(lyricsLineNodes.length-1,previous+2);
      for(let index=previousStart;index<=previousEnd;index++){
        const line=lyricsLineNodes[index];
        if(!line)continue;
        line.classList.remove("active","near");
        line.removeAttribute("aria-current");
      }
    }
    lyricsActiveIndex=active;
    if(active>=0){
      const focusStart=Math.max(0,active-2);
      const focusEnd=Math.min(lyricsLineNodes.length-1,active+2);
      for(let index=focusStart;index<=focusEnd;index++){
        const line=lyricsLineNodes[index];
        if(!line)continue;
        if(index===active){
          line.classList.add("active");
          line.classList.remove("near");
          line.setAttribute("aria-current","true");
        }else{
          line.classList.add("near");
          line.removeAttribute("aria-current");
        }
      }
      const current=lyricsLineNodes[active];
      if(current)scheduleLyricsAutoScroll(current,!!immediate);
      syncLyricsWordToTime(seconds,active);
    }else{
      stopLyricsAutoScroll();
    }
  }
  async function loadLyricsForTrack(track,force){
    if(!track)return;
    const key=lyricsTrackKeyFor(track);
    if(!key)return;
    if(!force&&lyricsTrackKey===key&&lyricsMode!=="idle")return;

    if(lyricsFetchAbortController){
      lyricsFetchAbortController.abort();
      lyricsFetchAbortController=null;
    }
    stopLyricsAutoScroll(true);
    const request=++lyricsRequestId;
    lyricsTrackKey=key;lyricsTrack=track;lyricsRecord=null;lyricsLines=[];lyricsPlainLines=[];lyricsWordLines=[];lyricsErrorMessage="";lyricsActiveIndex=-1;
    lyricsLineNodes=[];
    lyricsMode="loading";
    homeLyricsViewSignature="";
    renderHomeLyrics(true);
    if(force)lyricsCache.delete(key);
    if(!force&&lyricsCache.has(key)){
      const cached=lyricsCache.get(key);
      applyLyricsRecord(cached);
      return;
    }
    const controller=new AbortController();
    lyricsFetchAbortController=controller;
    renderLyricsPanel();
    renderHomeLyrics(true);
    try{
      const record=await fetchLyricsRecord(track,request,controller.signal);
      if(request!==lyricsRequestId||lyricsTrackKey!==key||controller.signal.aborted)return;
      lyricsCache.set(key,record);
      if(lyricsCache.size>80)lyricsCache.delete(lyricsCache.keys().next().value);
      applyLyricsRecord(record);
    }catch(error){
      if(request!==lyricsRequestId||lyricsTrackKey!==key||controller.signal.aborted)return;
      lyricsMode="error";
      lyricsErrorMessage=error&&error.message?error.message:"Lyrics service is temporarily unavailable.";
      renderLyricsPanel();
      renderHomeLyrics(true);
    }finally{
      if(lyricsFetchAbortController===controller)lyricsFetchAbortController=null;
    }
  }
  function applyLyricsRecord(record){
    lyricsRecord=record||null;lyricsLines=[];lyricsPlainLines=[];lyricsWordLines=[];lyricsErrorMessage="";
    if(record&&record.instrumental){
      lyricsMode="instrumental";
    }else if(record&&record.hasWordSync&&record.lyricsfile){
      lyricsWordLines=parseLyricsFile(record.lyricsfile);
      if(lyricsWordLines.length){
        lyricsLines=lyricsWordLines.map(function(line){return {time:Number(line.start_ms)/1000,text:line.text}});
        lyricsMode="synced";
      }else if(record.syncedLyrics){
        lyricsLines=parseSyncedLyrics(record.syncedLyrics);
        lyricsMode=lyricsLines.length?"synced":"not-found";
      }else if(record.plainLyrics){
        lyricsPlainLines=String(record.plainLyrics).split(/\r?\n/).map(function(line){return line.trim()}).filter(Boolean);
        lyricsMode=lyricsPlainLines.length?"plain":"not-found";
      }else{
        lyricsMode="not-found";
      }
    }else if(record&&record.syncedLyrics){
      lyricsLines=parseSyncedLyrics(record.syncedLyrics);
      if(lyricsLines.length){
        lyricsMode="synced";
      }else if(record.plainLyrics){
        lyricsPlainLines=String(record.plainLyrics).split(/\r?\n/).map(function(line){return line.trim()}).filter(Boolean);
        lyricsMode=lyricsPlainLines.length?"plain":"not-found";
      }else{
        lyricsMode="not-found";
      }
    }else if(record&&record.plainLyrics){
      lyricsPlainLines=String(record.plainLyrics).split(/\r?\n/).map(function(line){return line.trim()}).filter(Boolean);
      lyricsMode=lyricsPlainLines.length?"plain":"not-found";
    }else{
      lyricsMode="not-found";
    }
    renderLyricsPanel();
    renderHomeLyrics(true);
  }
  function openLyrics(){
    if(!state.current){toast(lyricsText("Play a song first to open Live Lyrics.","लाइव लिरिक्स देखने के लिए पहले कोई गाना चलाएँ।"));return}
    const modal=$("#lyricsModal");
    if(!modal)return;
    modal.classList.add("open");modal.setAttribute("aria-hidden","false");
    updateLyricsButtonState();
    if(lyricsTrackKey!==lyricsTrackKeyFor(state.current)||lyricsMode==="idle")loadLyricsForTrack(state.current,false);
    else renderLyricsPanel();
    const closeButton=$('[data-action="close-lyrics"]',modal);
    if(closeButton)closeButton.focus({preventScroll:true});
  }
  function closeLyrics(){
    const modal=$("#lyricsModal");
    if(!modal)return;
    stopLyricsAutoScroll();
    modal.classList.remove("open");modal.setAttribute("aria-hidden","true");
    updateLyricsButtonState();
  }

  function updatePlayerUI(){
    const track=state.current;if(!track)return;
    track.title=cleanTrackTitle(track.title);
    $("#playerDock").style.display="grid";
    $("#dockCover").src=track.image||"";
    $("#dockTitle").textContent=track.title;
    $("#dockArtist").textContent=track.artist||"Unknown artist";
    $("#npCover").src=track.image||"";
    // Keep palette extraction and background styling isolated from playback state.
    try{setAmbientArtwork(track.image||"")}catch(artworkError){console.warn("Ambient artwork update skipped.",artworkError)}
    $("#npTitle").textContent=track.title;
    $("#npArtist").textContent=track.artist||"Unknown artist";
    $("#npAlbum").textContent=track.album||"";
    document.title=track.title+" · Sonic Boom";
    updateLikeButtons();updatePlayButtons();
    const queueDrawer=$("#queueDrawer");
    if(queueDrawer&&queueDrawer.classList.contains("open"))renderQueue();
    const lyricsModal=$("#lyricsModal");
    if((lyricsModal&&lyricsModal.classList.contains("open"))||state.page==="home"){
      loadLyricsForTrack(track,false);
    }else if(lyricsTrackKey!==lyricsTrackKeyFor(track)){
      lyricsRequestId++;
      if(lyricsFetchAbortController){lyricsFetchAbortController.abort();lyricsFetchAbortController=null}
      lyricsTrackKey=lyricsTrackKeyFor(track);
      lyricsTrack=track;
      lyricsMode="idle";lyricsRecord=null;lyricsLines=[];lyricsPlainLines=[];lyricsWordLines=[];lyricsActiveIndex=-1;
      homeLyricsViewSignature="";
    }
    renderHomeLyrics(true);
    updateLyricsButtonState();
  }
  function updatePlaybackControlUI(){
    $$('[data-action="shuffle"]').forEach(function(button){
      button.classList.toggle("active",state.shuffle);
      button.classList.toggle("mode-active",state.shuffle);
      button.setAttribute("aria-pressed",String(state.shuffle));
      button.setAttribute("aria-label",state.shuffle?"Shuffle on":"Shuffle off");
      button.title=state.shuffle?"Shuffle on":"Shuffle off";
    });
    $$('[data-action="repeat"]').forEach(function(button){
      const mode=state.repeat,enabled=mode!=="off";
      button.classList.toggle("active",enabled);
      button.classList.toggle("mode-active",enabled);
      button.dataset.repeatMode=mode;
      button.setAttribute("aria-pressed",String(enabled));
      const label=mode==="one"?"Repeat current song":mode==="all"?"Repeat playlist":"Repeat off";
      button.setAttribute("aria-label",label);button.title=label;
      let badge=button.querySelector(".repeat-one-indicator");
      if(mode==="one"&&!badge){
        badge=document.createElement("span");badge.className="repeat-one-indicator";
        badge.textContent="1";badge.setAttribute("aria-hidden","true");button.appendChild(badge);
      }else if(mode!=="one"&&badge)badge.remove();
    });
  }
  function updatePlayButtons(){
    const playing=!audio.paused;
    const playbackIcon=iconMarkup(playing?"pause":"play");
    updatePlaybackControlUI();
    $$('[data-action="toggle-play"]').forEach(function(btn){
      btn.innerHTML=playbackIcon;
      btn.setAttribute("aria-label",playing?"Pause":"Play");btn.setAttribute("aria-pressed",String(playing));
    });
    updateTimelineWaves();
  }
  function streamUrl(stream){return stream&&stream.url?stream.url:""}
  function cleanTrackTitle(title){
    const cleaned=String(title||"").replace(/\s*\(\s*From\s+["“][^)"”]*["”]\s*\)/gi,"").replace(/\s{2,}/g," ").trim();
    return cleaned||"Unknown track";
  }
  async function playTrack(track,collection){
    if(!track||!track.id){toast("Choose a song first.");return}
    cancelCrossfade();
    clearTimeout(streamStallTimer);streamStallTimer=0;
    const request=++playRequestId;
    if(activeListeningSession&&String(activeListeningSession.id)!==String(track.id))finishListeningSession(false);
    if(collection&&collection.length){state.queue=collection.slice();state.queueIndex=state.queue.findIndex(function(item){return String(item.id)===String(track.id)})}
    else{
      const found=state.queue.findIndex(function(item){return String(item.id)===String(track.id)});
      if(found>=0)state.queueIndex=found;else{state.queue=[track];state.queueIndex=0}
    }
    state.current=track;state.streams=[];state.streamIndex=-1;state.streamSwitching=true;
    // A non-critical artwork/UI error must never prevent the audio request from starting.
    try{updatePlayerUI()}catch(uiError){console.warn("Player UI update failed; continuing playback.",uiError)}
    try{
      let streams=(track.downloadUrl||[]).filter(function(item){return item&&item.url}).slice();
      streams.sort(function(a,b){return qualityScore(b.quality)-qualityScore(a.quality)});
      let detail=null;
      // Search results already contain playable URLs. Start one immediately, while the
      // original tap is still a valid browser user gesture (important on mobile Chrome).
      if(streams.length){
        state.streams=streams;
        let started=false,lastError=null;
        for(let index=0;index<streams.length;index++){
          if(request!==playRequestId)return;
          state.streamIndex=index;
          audio.pause();audio.src=streamUrl(streams[index]);audio.load();
          try{await audio.play();started=true;break}catch(playError){lastError=playError}
        }
        if(!started)throw lastError||new Error("This track could not start on any available quality.");
      }else{
        const data=await api("/songs/"+encodeURIComponent(track.id));
        detail=Array.isArray(data)?data[0]:data;
        if(request!==playRequestId)return;
        streams=(detail&&detail.downloadUrl||[]).filter(function(item){return item&&item.url}).slice();
        streams.sort(function(a,b){return qualityScore(b.quality)-qualityScore(a.quality)});
        if(!streams.length)throw new Error("No playable stream is available for this result.");
        state.streams=streams;
        let started=false,lastError=null;
        for(let index=0;index<streams.length;index++){
          if(request!==playRequestId)return;
          state.streamIndex=index;
          audio.pause();audio.src=streamUrl(streams[index]);audio.load();
          try{await audio.play();started=true;break}catch(playError){lastError=playError}
        }
        if(!started)throw lastError||new Error("This track could not start on any available quality.");
      }
      if(request!==playRequestId)return;
      state.streamSwitching=false;
      if(detail){
        const exactCover=imageOf(detail.image)||imageOf(detail.thumbnail)||imageOf(detail.more_info&&detail.more_info.image);
        if(exactCover)applyOriginalArtwork(track,exactCover);
      }
      beginListeningSession(track);
      addHistory(track);updateMediaSession();
    }catch(error){
      if(request!==playRequestId)return;
      state.streamSwitching=false;updatePlayButtons();
      if(error&&error.name==="NotAllowedError"&&(audio.currentSrc||audio.src)){
        toast("Track is loaded. Tap Play once to start audio.");
        return;
      }
      toast(error.message||"Could not play this song. Try another track.");
    }
  }
  async function recoverFailedStream(player,reason){
    if(player!==audio||!state.current||state.streamSwitching||crossfadeInProgress)return false;
    const request=playRequestId,track=state.current;
    const resumeAt=Math.max(0,Number(player.currentTime)||0);
    state.streamSwitching=true;
    let streams=Array.isArray(state.streams)?state.streams.slice():[];
    let nextIndex=Math.max(-1,Number(state.streamIndex)||0)+1;
    if(nextIndex>=streams.length){
      try{
        const data=await api("/songs/"+encodeURIComponent(track.id));
        if(request!==playRequestId||player!==audio||state.current!==track)return false;
        const detail=Array.isArray(data)?data[0]:data;
        const refreshed=(detail&&detail.downloadUrl||[]).filter(function(item){return item&&item.url}).slice();
        refreshed.sort(function(a,b){return qualityScore(b.quality)-qualityScore(a.quality)});
        const known=new Set(streams.map(function(item){return streamUrl(item)}));
        refreshed.forEach(function(item){if(item.url&&!known.has(item.url)){known.add(item.url);streams.push(item)}});
        state.streams=streams;
      }catch(error){}
    }
    if(request!==playRequestId||player!==audio||state.current!==track)return false;
    if(nextIndex>=streams.length){
      state.streamSwitching=false;
      toast(reason==="stalled"?"The stream stopped responding. Try another track.":"This stream failed and no backup quality is available.");
      updatePlayButtons();return false;
    }
    clearTimeout(streamStallTimer);streamStallTimer=0;
    for(let index=nextIndex;index<streams.length;index++){
      if(request!==playRequestId||player!==audio||state.current!==track)return false;
      const stream=streams[index];if(!streamUrl(stream))continue;
      state.streamIndex=index;
      player.pause();
      const restorePosition=function(){
        player.removeEventListener("loadedmetadata",restorePosition);
        if(request!==playRequestId||player!==audio||state.current!==track||resumeAt<=1)return;
        if(Number.isFinite(player.duration)&&player.duration>0){
          try{player.currentTime=Math.min(resumeAt,Math.max(0,player.duration-.5))}catch(error){}
        }
      };
      player.addEventListener("loadedmetadata",restorePosition);
      player.src=streamUrl(stream);player.load();
      try{
        await player.play();
        if(request!==playRequestId||player!==audio||state.current!==track)return false;
        state.streamSwitching=false;
        toast("Recovered playback using "+(stream.quality||"a backup stream"));
        return true;
      }catch(error){
        player.removeEventListener("loadedmetadata",restorePosition);
        if(request!==playRequestId||player!==audio||state.current!==track)return false;
        if(error&&error.name==="NotAllowedError"){
          state.streamSwitching=false;toast("Tap Play once to resume audio.");updatePlayButtons();return false;
        }
      }
    }
    if(request===playRequestId&&player===audio&&state.current===track){
      state.streamSwitching=false;
      toast("Backup streams could not start. Try another track.");
      updatePlayButtons();
    }
    return false;
  }
  function scheduleStreamRecovery(player,reason){
    if(player!==audio||!state.current||state.streamSwitching||crossfadeInProgress)return;
    clearTimeout(streamStallTimer);
    const request=playRequestId,observedTime=Number(player.currentTime)||0;
    streamStallTimer=setTimeout(function(){
      streamStallTimer=0;
      if(request!==playRequestId||player!==audio||player.paused||!state.current||state.streamSwitching)return;
      if((Number(player.currentTime)||0)<=observedTime+.25)recoverFailedStream(player,reason);
    },9000);
  }
  function qualityScore(value){const found=String(value||"").match(/\d+/);return found?Number(found[0]):0}
  const CROSSFADE_IN=Float32Array.from({length:64},function(_,i){return Math.sin((i/63)*(Math.PI/2))});
  const CROSSFADE_OUT=Float32Array.from(CROSSFADE_IN).reverse();
  function cancelCrossfade(){
    crossfadeRequest++;clearInterval(crossfadeTickTimer);crossfadeTickTimer=0;crossfadeInProgress=false;
    if(spareAudio){spareAudio.pause();try{spareAudio.currentTime=0}catch(error){}spareAudio.volume=1}
    if(audioGraph&&audioGraph.deckGains){
      const now=audioContext.currentTime;
      audioGraph.deckGains.forEach(function(gain,index){gain.gain.cancelScheduledValues(now);gain.gain.setValueAtTime(index===activeDeckIndex?1:0,now)});
    }
    audioDecks.forEach(function(player){player.volume=1});
  }
  function nextQueueTarget(){
    if(!state.queue.length)return null;
    const currentIndex=state.current?syncQueueCurrentIndex():-1;
    const activeIndex=state.current?state.queueIndex:-1;
    let index=-1;
    if(state.shuffle&&state.queue.length>(activeIndex>=0?1:0)){
      const candidates=state.queue.map(function(_,queueIndex){return queueIndex}).filter(function(queueIndex){return queueIndex!==activeIndex});
      if(candidates.length)index=candidates[Math.floor(Math.random()*candidates.length)];
    }else{
      index=activeIndex+1;
      if(index>=state.queue.length){if(state.repeat==="all")index=0;else return null}
    }
    if(index<0||!state.queue[index])return null;
    if(index===activeIndex&&state.queue.length>1)return null;
    return {track:state.queue[index],index:index};
  }
  async function crossfadeToTrack(track,index){
     if(!track||crossfadeInProgress)return;
     const duration=5;
    crossfadeInProgress=true;
    const request=++crossfadeRequest,outgoing=audio,incoming=audioDecks[1-activeDeckIndex];
    try{
      if(audioContext&&audioContext.state!=="running")await resumeAudioContext();
      let detail=null;
      let streams=(track.downloadUrl||[]).filter(function(item){return item&&item.url}).slice();
      if(!streams.length){
        try{const result=await api("/songs/"+encodeURIComponent(track.id));detail=Array.isArray(result)?result[0]:result;streams=(detail&&detail.downloadUrl)||[]}catch(error){}
      }
      if(request!==crossfadeRequest)return;
      streams=streams.filter(function(item){return item&&item.url}).slice();
      streams.sort(function(a,b){return qualityScore(b.quality)-qualityScore(a.quality)});
      if(!streams.length)throw new Error("No playable stream is available for the next song.");
      incoming.pause();incoming.src=streams[0].url;incoming.load();incoming.volume=1;incoming.playbackRate=outgoing.playbackRate;
      if(audioGraph&&audioGraph.deckGains){
        const now=audioContext.currentTime;
        const from=audioGraph.deckGains[activeDeckIndex].gain,to=audioGraph.deckGains[1-activeDeckIndex].gain;
        from.cancelScheduledValues(now);to.cancelScheduledValues(now);
        from.setValueAtTime(from.value,now);to.setValueAtTime(to.value,now);
        from.setValueCurveAtTime(CROSSFADE_OUT,now,duration);
        to.setValueCurveAtTime(CROSSFADE_IN,now,duration);
      }else{incoming.volume=0;outgoing.volume=1}
      await incoming.play();
      if(request!==crossfadeRequest)return;
      if(!(audioGraph&&audioGraph.deckGains)){
        const start=performance.now();
        crossfadeTickTimer=setInterval(function(){
          const p=Math.min(1,(performance.now()-start)/(duration*1000));
          outgoing.volume=Math.cos(p*Math.PI/2);incoming.volume=Math.sin(p*Math.PI/2);
        },25);
      }
      await new Promise(function(resolve){window.setTimeout(resolve,duration*1000+70)});
      if(request!==crossfadeRequest)return;
      clearInterval(crossfadeTickTimer);crossfadeTickTimer=0;outgoing.pause();
      activeDeckIndex=1-activeDeckIndex;audio=audioDecks[activeDeckIndex];spareAudio=audioDecks[1-activeDeckIndex];
      audio.volume=1;spareAudio.volume=1;
      if(audioGraph&&audioGraph.deckGains){
        const now=audioContext.currentTime;
        audioGraph.deckGains.forEach(function(gain,i){gain.gain.cancelScheduledValues(now);gain.gain.setValueAtTime(i===activeDeckIndex?1:0,now)});
      }
      track.title=cleanTrackTitle(track.title);
      state.current=track;state.queueIndex=index;state.streams=streams;state.streamIndex=0;
      state.streamSwitching=false;
      if(detail){
        const cover=imageOf(detail.image)||imageOf(detail.thumbnail)||imageOf(detail.more_info&&detail.more_info.image);
        if(cover)applyOriginalArtwork(track,cover);
      }
      addHistory(track);updatePlayerUI();updateMediaSession();crossfadeInProgress=false;updateTimelineWaves();
    }catch(error){
      if(request!==crossfadeRequest)return;
      clearInterval(crossfadeTickTimer);crossfadeTickTimer=0;incoming.pause();incoming.volume=1;outgoing.volume=1;
      if(audioGraph&&audioGraph.deckGains){
        const now=audioContext.currentTime;
        audioGraph.deckGains.forEach(function(gain,i){gain.gain.cancelScheduledValues(now);gain.gain.setValueAtTime(i===activeDeckIndex?1:0,now)});
      }
      crossfadeInProgress=false;toast(error.message||"Crossfade could not start. The current song will continue.");
    }
  }
  function maybeStartCrossfade(){
    if(!audioSettings.crossfadeEnabled||crossfadeInProgress||audio.paused||state.repeat==="one")return;
     const duration=Number(audio.duration)||0;if(!duration)return;
     const remaining=duration-(Number(audio.currentTime)||0);
     if(remaining<=5&&remaining>.15){
       const target=nextQueueTarget();
       if(target)crossfadeToTrack(target.track,target.index);
     }
  }
  function syncQueueCurrentIndex(){
    if(!state.current){state.queueIndex=-1;return -1}
    if(!Array.isArray(state.queue))state.queue=[];
    let index=state.queue.findIndex(function(item){return String(item.id)===String(state.current.id)});
    if(index<0){state.queue.unshift(state.current);index=0}
    state.queueIndex=index;
    return index;
  }
  function addTrackToQueue(track,position){
    if(!track||!track.id)return false;
    if(!Array.isArray(state.queue))state.queue=[];
    if(state.current&&!state.queue.some(function(item){return String(item.id)===String(state.current.id)}))state.queue.unshift(state.current);
    syncQueueCurrentIndex();
    const existingIndex=state.queue.findIndex(function(item){return String(item.id)===String(track.id)});
    if(existingIndex>=0){
      if(position==="next"&&existingIndex!==state.queueIndex){
        const moved=state.queue.splice(existingIndex,1)[0];
        const currentIndex=syncQueueCurrentIndex();
        const insertion=state.current?currentIndex+1:0;
        state.queue.splice(insertion,0,moved);
        syncQueueCurrentIndex();renderQueue();toast("Moved to play next");return true;
      }
      renderQueue();toast(existingIndex===state.queueIndex?"This song is already playing":"This song is already in your queue");return false;
    }
    if(position==="next"){
      const insertion=state.current?state.queueIndex+1:0;
      state.queue.splice(Math.max(0,insertion),0,track);
    }else state.queue.push(track);
    syncQueueCurrentIndex();renderQueue();toast(position==="next"?"Added to play next":"Added to queue");
    return true;
  }
  function removeQueueTrack(index){
    if(!Number.isInteger(index)||index<0||index>=state.queue.length)return;
    if(index===syncQueueCurrentIndex()){toast("The currently playing song stays in the queue");return}
    state.queue.splice(index,1);syncQueueCurrentIndex();renderQueue();toast("Removed from queue");
  }
  function moveQueueTrack(index,direction){
    const currentIndex=syncQueueCurrentIndex();
    const firstUpcoming=state.current?currentIndex+1:0;
    const nextIndex=index+direction;
    if(!Number.isInteger(index)||index<firstUpcoming||index>=state.queue.length||nextIndex<firstUpcoming||nextIndex>=state.queue.length)return;
    const moved=state.queue.splice(index,1)[0];
    state.queue.splice(nextIndex,0,moved);
    syncQueueCurrentIndex();renderQueue();
  }
  function clearQueue(){
    state.queue=state.current?[state.current]:[];
    state.queueIndex=state.current?0:-1;
    renderQueue();toast(state.current?"Up next cleared":"Queue cleared");
  }
  function nextTrack(useCrossfade){
    const target=nextQueueTarget();
    if(!target){updatePlayButtons();return false}
    if(useCrossfade&&audioSettings.crossfadeEnabled){crossfadeToTrack(target.track,target.index);return true}
    state.queueIndex=target.index;playTrack(target.track);return true;
  }
  function previousTrack(forcePrevious){
    if(!forcePrevious&&audio.currentTime>4){audio.currentTime=0;return true}
    const currentIndex=syncQueueCurrentIndex();
    let previousIndex=currentIndex-1;
    if(previousIndex<0&&state.repeat==="all"&&state.queue.length)previousIndex=state.queue.length-1;
    if(previousIndex>=0&&state.queue[previousIndex]){state.queueIndex=previousIndex;playTrack(state.queue[previousIndex]);return true}
    audio.currentTime=0;return false;
  }
  function renderQueue(){
    const list=$("#queueList");if(!list)return;
    const currentIndex=syncQueueCurrentIndex();
    if(!state.queue.length){list.innerHTML='<div class="empty-state">Your queue is empty. Add a track to keep the music going.</div>';$("#queueCount").textContent="Nothing queued";return}
    const upcoming=Math.max(0,state.queue.length-(currentIndex>=0?1:0));
    $("#queueCount").textContent=state.queue.length+" tracks · "+upcoming+" up next";
    const firstUpcoming=state.current?currentIndex+1:0;
    list.innerHTML=state.queue.map(function(track,index){
      const current=index===currentIndex&&!!state.current;
      return '<div class="queue-item '+(current?"current":"")+'" role="group">'+
        '<button class="queue-track" data-action="play-queue-index" data-index="'+index+'" aria-label="Play '+esc(track.title)+'">'+
          '<img src="'+esc(track.image||"")+'" alt="" loading="lazy">'+
          '<span class="queue-copy"><strong>'+esc(track.title||"Unknown title")+'</strong><small>'+esc(track.artist||"Unknown artist")+'</small></span>'+
        '</button>'+
        (current?'<span class="queue-now-pill"><i data-lucide="volume-2"></i> NOW PLAYING</span>':
          '<div class="queue-actions">'+
            '<button class="queue-action" data-action="move-queue-item" data-index="'+index+'" data-direction="up" title="Move up" aria-label="Move '+esc(track.title)+' up" '+(index<=firstUpcoming?'disabled':'')+'><i data-lucide="chevron-up"></i></button>'+
            '<button class="queue-action" data-action="move-queue-item" data-index="'+index+'" data-direction="down" title="Move down" aria-label="Move '+esc(track.title)+' down" '+(index>=state.queue.length-1?'disabled':'')+'><i data-lucide="chevron-down"></i></button>'+
            '<button class="queue-action remove" data-action="remove-queue-track" data-index="'+index+'" title="Remove" aria-label="Remove '+esc(track.title)+' from queue"><i data-lucide="x"></i></button>'+
          '</div>')+
        '</div>';
    }).join("");
    icons();
  }
  function openQueue(){
    $("#queueDrawer").classList.add("open");$("#queueDrawer").setAttribute("aria-hidden","false");
    $("#queueBackdrop").classList.add("open");$("#queueBackdrop").setAttribute("aria-hidden","false");
    renderQueue();
  }
  function closeQueue(){
    $("#queueDrawer").classList.remove("open");$("#queueDrawer").setAttribute("aria-hidden","true");
    $("#queueBackdrop").classList.remove("open");$("#queueBackdrop").setAttribute("aria-hidden","true");
  }
  let nativeMediaActionListenerReady=false,lastNativePlaybackSync=0;
  function initializeNativeMediaControls(){
    const plugin=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.MediaControls;
    if(!plugin||nativeMediaActionListenerReady)return;
    nativeMediaActionListenerReady=true;
    plugin.addListener("mediaAction",function(event){
      const action=event&&event.action;
      if(action==="play")audio.play().catch(function(e){console.warn("Notification play failed",e)});
      else if(action==="pause")audio.pause();
      else if(action==="next")nextTrack();
      else if(action==="previous")previousTrack();
      else if(action==="seek"&&Number.isFinite(Number(event.position)))audio.currentTime=Math.max(0,Math.min(audio.duration||0,Number(event.position)/1000));
      syncNativeMediaPlayback(true);
    }).catch(function(e){nativeMediaActionListenerReady=false;console.warn("Media controls listener failed",e)});
  }
  function syncNativeMediaPlayback(force){
    const plugin=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.MediaControls;
    if(!plugin||!state.current)return;
    const now=Date.now();if(!force&&now-lastNativePlaybackSync<5000)return;lastNativePlaybackSync=now;
    try{plugin.updatePlayback({title:state.current.title||"Sonic Boom",artist:state.current.artist||"Unknown artist",album:state.current.album||"",artworkUrl:state.current.image||"",isPlaying:!audio.paused,duration:Number.isFinite(audio.duration)?Math.round(audio.duration*1000):0,position:Math.round((audio.currentTime||0)*1000)}).catch(function(e){console.warn("Native playback sync failed",e)})}catch(e){console.warn("Native media service unavailable",e)}
  }
  function updateMediaSession(){
    if(!state.current)return;
    initializeNativeMediaControls();
    if("mediaSession" in navigator){try{
      navigator.mediaSession.metadata=new MediaMetadata({title:state.current.title,artist:state.current.artist,album:state.current.album,artwork:state.current.image?[{src:state.current.image,sizes:"512x512",type:"image/jpeg"}]:[]});
      navigator.mediaSession.setActionHandler("play",function(){audio.play()});
      navigator.mediaSession.setActionHandler("pause",function(){audio.pause()});
      navigator.mediaSession.setActionHandler("previoustrack",previousTrack);
      navigator.mediaSession.setActionHandler("nexttrack",nextTrack);
      navigator.mediaSession.setActionHandler("seekto",function(event){if(event.seekTime!=null)audio.currentTime=event.seekTime});
    }catch(e){}}
    syncNativeMediaPlayback(true);
  }
  function makePlaylist(){
    const name=$("#playlistName").value.trim();if(!name){toast("Add a playlist name first.");return}
    const id=String(Date.now());
    state.playlists.unshift({id:id,name:name,tracks:[],createdAt:new Date().toISOString()});
    save("sonora-playlists",state.playlists);refreshSidebar();
    $("#playlistModal").classList.remove("open");$("#playlistModal").setAttribute("aria-hidden","true");$("#playlistName").value="";
    toast("Playlist created");if(state.page==="library")renderLibrary();
  }
  function playPlaylist(id){
    const playlist=state.playlists.find(function(p){return String(p.id)===String(id)});
    if(!playlist||!playlist.tracks.length){toast("This playlist has no songs yet.");return}
    playlist.tracks.forEach(function(t){trackMap.set(String(t.id),t)});
    playTrack(playlist.tracks[0],playlist.tracks);
  }
  function routeAction(action,node){
    const id=node&&node.dataset?node.dataset.id:"";
    const track=trackMap.get(String(id));
    const activePlaylist=state.page.indexOf("playlist:")===0?state.playlists.find(function(p){return String(p.id)===state.page.slice(9)}):null;
    const activeDiscoverPlaylist=state.page==="discover"&&state.discoverCurrentId&&state.discoverPlaylists[state.discoverCurrentId];
    const activeCollection=state.page==="liked"?state.liked:state.page==="recent"?state.history:activePlaylist?activePlaylist.tracks:activeDiscoverPlaylist?activeDiscoverPlaylist.tracks:state.results;
    if(action==="play-track"&&track)playTrack(track,activeCollection.length?activeCollection:null);
    else if(action==="add-to-queue"&&track)addTrackToQueue(track,"end");
    else if(action==="add-to-queue-next"&&track)addTrackToQueue(track,"next");
    else if(action==="remove-queue-track")removeQueueTrack(Number(node.dataset.index));
    else if(action==="move-queue-item")moveQueueTrack(Number(node.dataset.index),node.dataset.direction==="up"?-1:1);
    else if(action==="add-to-playlist"&&track){
      if(!state.playlists.length){toast("Create a playlist first.");return}
      const choice=prompt("Choose a playlist number:\n"+state.playlists.map(function(p,i){return (i+1)+". "+p.name}).join("\n"));
      if(choice===null)return;
      const playlist=state.playlists[Number(choice)-1];
      if(playlist){if(!playlist.tracks.some(function(t){return String(t.id)===String(track.id)}))playlist.tracks.push(track);save("sonora-playlists",state.playlists);toast("Added to "+playlist.name)}
    }else if(action==="toggle-like")toggleLike(id);
    else if(action==="toggle-current-like"&&state.current)toggleLike(state.current.id);
    else if(action==="hide-recommendation"){
      const hidden=String(id||"");
      if(hidden){
        state.recommendationFeedback=[hidden].concat(state.recommendationFeedback.filter(function(item){return String(item)!==hidden})).slice(0,200);
        save("sonora-recommendation-feedback-v1",state.recommendationFeedback);
        state.recommendations=state.recommendations.filter(function(item){return !item.track||String(item.track.id)!==hidden});
        save("sonora-recommendation-cache-v1",{savedAt:Date.now(),items:state.recommendations});
        renderPersonalizedRecommendations();
        loadPersonalizedRecommendations(true);
      }
    }
    else if(action==="refresh-recommendations")loadPersonalizedRecommendations(true);
    else if(action==="play-featured"&&state.featured)playTrack(state.featured,state.results.length?state.results:null);
    else if(action==="open-player"&&state.current){if(openNowPlaying())triggerHaptic("light")}
    else if(action==="open-lyrics"){openLyrics();triggerHaptic("light")}
    else if(action==="close-lyrics")closeLyrics();
    else if(action==="retry-lyrics"&&state.current)loadLyricsForTrack(state.current,true);
    else if(action==="seek-lyrics"||action==="seek-home-lyric"){
      const seconds=Number(node&&node.dataset?node.dataset.seconds:NaN);
      if(Number.isFinite(seconds)&&audio.duration){
        if(action==="seek-lyrics")stopLyricsAutoScroll(true);
        audio.currentTime=Math.max(0,Math.min(audio.duration,seconds));
        syncLyricsToTime(audio.currentTime,true,true);
        syncHomeLyricsToTime(audio.currentTime,true);
      }
    }
    else if(action==="close-player"){if(closeNowPlaying())triggerHaptic("light")}
    else if(action==="toggle-haptics"){
      if(!hapticsSupported()){updateHapticsToggle();toast(strings[state.language].hapticsUnavailable);return}
      hapticsEnabled=!hapticsEnabled;save("sonora-haptics",hapticsEnabled);updateHapticsToggle();
      if(hapticsEnabled)triggerHaptic("confirm");
      toast(hapticsEnabled?strings[state.language].hapticsOn:strings[state.language].hapticsOff);
    }
    else if(action==="toggle-play"){
      if(!state.current){toast("Choose a song first.");return}
      if(audio.paused){
        if(!audio.currentSrc&&!audio.src){playTrack(state.current);return}
        audio.play().catch(function(error){
          if(!audio.currentSrc&&!audio.src)playTrack(state.current);
          else toast(error&&error.name==="NotAllowedError"?"Tap Play again to allow audio playback.":"Playback could not start. Try another track.");
        });
      }else audio.pause();
    }else if(action==="next"){triggerHaptic("track");nextTrack(true)}
    else if(action==="previous"){triggerHaptic("track");previousTrack()}
    else if(action==="shuffle"){
      state.shuffle=!state.shuffle;updatePlaybackControlUI();toast(state.shuffle?"Shuffle on":"Shuffle off");
    }else if(action==="repeat"){
      state.repeat=state.repeat==="off"?"all":state.repeat==="all"?"one":"off";
      updatePlaybackControlUI();toast(state.repeat==="one"?"Repeat current song":state.repeat==="all"?"Repeat playlist":"Repeat off");
    }else if(action==="open-discover-playlist"){
      renderDiscoverPlaylist(id);
    }else if(action==="play-discover-playlist"){
      const playlist=state.discoverPlaylists[id];if(playlist&&playlist.tracks.length)playTrack(playlist.tracks[0],playlist.tracks);
    }else if(action==="load-more-discover"){
      loadMoreDiscoverTracks();
    }else if(action==="back-to-discover"){
      renderDiscover();
    }else if(action==="retry-discover"){
      refreshDiscoverData(true);
    }else if(action==="open-queue")openQueue();
    else if(action==="close-queue")closeQueue();
    else if(action==="clear-queue")clearQueue();
    else if(action==="new-playlist"){$("#playlistModal").classList.add("open");$("#playlistModal").setAttribute("aria-hidden","false");}
    else if(action==="close-modal"){$("#playlistModal").classList.remove("open");$("#playlistModal").setAttribute("aria-hidden","true");}
    else if(action==="save-playlist")makePlaylist();
    else if(action==="play-queue-index"){
      const index=Number(node.dataset.index);if(state.queue[index]){state.queueIndex=index;playTrack(state.queue[index],state.queue)}
    }else if(action==="open-playlist")nav("playlist:"+id);
    else if(action==="play-playlist")playPlaylist(id);
    else if(action==="rename-playlist"){
      const playlist=state.playlists.find(function(p){return String(p.id)===String(id)});
      if(playlist){const name=prompt("Rename playlist",playlist.name);if(name&&name.trim()){playlist.name=name.trim();save("sonora-playlists",state.playlists);refreshSidebar();renderPlaylist(id)}}
    }else if(action==="delete-playlist"){
      if(confirm("Delete this playlist?")){state.playlists=state.playlists.filter(function(p){return String(p.id)!==String(id)});save("sonora-playlists",state.playlists);refreshSidebar();nav("library")}
    }else if(action==="search-prompt"){
      nav("search");$("#globalSearch").focus();
    }else if(action==="select-search-suggestion"){
      chooseSearchQuery(node&&node.dataset?node.dataset.query:"",node&&node.dataset?node.dataset.kind:"");
    }else if(action==="run-search-query"){
      chooseSearchQuery(node&&node.dataset?node.dataset.query:"","all");
    }else if(action==="clear-search-history"){
      recentSearches=[];save("sonora-search-history",recentSearches);renderRecentSearchChips();showRecentSearchSuggestions();
      if(state.page==="search"&&!state.query){const target=$("#searchResults");if(target)target.innerHTML=searchLandingMarkup();icons();}
    }else if(action==="open-entity")openEntity(node.dataset.type,id);
    else if(action==="choose-avatar"){$("#profileAvatarInput").click();}
    else if(action==="edit-profile"){$("#profileEditPanel").hidden=false;$("#profileName").focus();}
    else if(action==="cancel-profile-edit"){$("#profileEditPanel").hidden=true;}
    else if(action==="save-profile")saveProfile();
    else if(action==="share-profile"){
      const profile=state.profile||{},message="I'm listening on Sonic Boom. "+(profile.name||"Music Lover")+" (@"+(profile.handle||"musiclover")+")";
      if(navigator.share){navigator.share({title:"Sonic Boom Music Profile",text:message}).catch(function(){});}
      else if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(message).then(function(){toast("Profile details copied")}).catch(function(){toast("Sharing is not available in this browser")})}
      else toast("Sharing is not available in this browser");
    }
    else if(action==="load-more-songs")loadMoreSearchSongs();
    else if(action==="retry-search")performSearch(state.query,state.searchType);
    else if(action==="open-equalizer"){
      updateAudioEffectsUI();
      $("#equalizerModal").classList.add("open");$("#equalizerModal").setAttribute("aria-hidden","false");
    }else if(action==="close-equalizer"){
      $("#equalizerModal").classList.remove("open");$("#equalizerModal").setAttribute("aria-hidden","true");
    }else if(action==="toggle-dolby-atmos"){
      const next=!audioSettings.dolbyAtmos;
      if(next&&!ensureAudioGraph()){audioSettings.dolbyAtmos=false;saveAudioSettings();updateAudioEffectsUI();return}
      audioSettings.dolbyAtmos=next;
      resumeAudioContext();
      saveAudioSettings();applyAudioSettings();updateAudioEffectsUI();
      toast(audioSettings.dolbyAtmos?"Dolby Atmos spatial mode on":"Dolby Atmos spatial mode off");
    }else if(action==="eq-preset")setEqualizerPreset(node&&node.dataset?node.dataset.preset:"");
    else if(action==="toggle-eq")toggleEqualizer();
    else if(action==="reset-eq")resetEqualizer();
    else if(action==="open-settings"){$("#settingsModal").classList.add("open");$("#settingsModal").setAttribute("aria-hidden","false");updateCrossfadeToggleUI();}
     else if(action==="toggle-crossfade"){
       audioSettings.crossfadeEnabled=!audioSettings.crossfadeEnabled;
       if(!audioSettings.crossfadeEnabled)cancelCrossfade();
       saveAudioSettings();updateCrossfadeToggleUI();
       toast(audioSettings.crossfadeEnabled?"Crossfade on · 5 seconds":"Crossfade off");
     }
     else if(action==="close-settings"){$("#settingsModal").classList.remove("open");$("#settingsModal").setAttribute("aria-hidden","true");}
    else if(action==="toggle-theme"){setTheme(state.theme==="dark"?"light":"dark")}
    else if(action==="theme-dark"){setTheme("dark");toast("Dark appearance")}
    else if(action==="theme-light"){setTheme("light");toast("Light appearance")}
    else if(action==="clear-history"){
      if(confirm("Clear your recently played history?")){state.history=[];save("sonora-history",state.history);state.listeningProfile={version:1,tracks:{}};activeListeningSession=null;save("sonora-listening-profile-v1",state.listeningProfile);state.recommendations=[];save("sonora-recommendation-cache-v1",{savedAt:0,items:[]});if(state.page==="recent")renderRecent();if(state.page==="home"){renderPersonalizedRecommendations();loadPersonalizedRecommendations(true)}toast("Listening history cleared")}
    }else if(action==="open-queue-from-settings"){openQueue();$("#settingsModal").classList.remove("open");$("#settingsModal").setAttribute("aria-hidden","true")}
  }
  function entityHero(type,data,cover,title,subtitle,actions){
    return '<div class="hero-entity"><img src="'+esc(cover||"")+'" alt="" onerror="this.style.opacity=.25"><div><div class="eyebrow">'+esc(type)+'</div><h1>'+esc(title||"Untitled")+'</h1><p>'+esc(subtitle||"")+'</p><div class="entity-actions">'+actions+'</div></div></div>';
  }
  async function openEntity(type,id){
    const content=$("#content");
    content.innerHTML='<div class="loading">Opening '+esc(type.slice(0,-1))+'…</div>';
    try{
      if(type==="albums"){
        const data=await api("/albums?id="+encodeURIComponent(id));
        const songs=(data&&data.songs?data.songs:[]).map(normalizeSong).filter(function(t){return t.id});
        content.innerHTML=entityHero("ALBUM",data,imageOf(data.image),data.name,(artistOf(data.artists)||"Album")+" · "+(data.year||"JioSaavn"),'<button class="primary-btn" data-action="play-entity" data-id="'+esc(id)+'"><i data-lucide="play"></i> Play album</button>')+
          '<section class="section"><div class="section-head"><div><h2>Tracks</h2><p>'+(data.songCount||songs.length)+' songs</p></div></div><div class="song-list">'+songs.map(trackRow).join("")+'</div></section>';
        state.entityTracks=songs;
      }else if(type==="artists"){
        const results=await Promise.allSettled([
          api("/artists/"+encodeURIComponent(id)),
          api("/artists/"+encodeURIComponent(id)+"/songs?page=0&sortBy=popularity&sortOrder=desc"),
          api("/artists/"+encodeURIComponent(id)+"/albums?page=0&sortBy=popularity&sortOrder=desc")
        ]);
        const artist=results[0].status==="fulfilled"?results[0].value:{};
        const songData=results[1].status==="fulfilled"?results[1].value:{};
        const albumData=results[2].status==="fulfilled"?results[2].value:{};
        const songs=(artist.topSongs||songData.songs||[]).map(normalizeSong).filter(function(t){return t.id});
        const albums=artist.topAlbums||albumData.albums||[];
        const artistCover=usableArtistArtwork(artist.image)||(songs[0]&&usableArtistArtwork(songs[0].image))||"";
        content.innerHTML=entityHero("ARTIST",artist,artistCover,artist.name,artist.bio||((artist.followerCount||"")+" followers"),'<button class="primary-btn" data-action="play-entity" data-id="'+esc(id)+'"><i data-lucide="play"></i> Play top songs</button>')+
          '<section class="section"><div class="section-head"><div><h2>Popular songs</h2><p>Most played from this artist.</p></div></div><div class="song-list">'+songs.map(trackRow).join("")+'</div></section>'+
          '<section class="section"><div class="section-head"><div><h2>Albums</h2><p>More from this artist.</p></div></div><div class="search-results-grid">'+albums.map(function(item){return entityCard(item,"albums")}).join("")+'</div></section>';
        state.entityTracks=songs;
      }else if(type==="playlists"){
        const data=await api("/playlists?id="+encodeURIComponent(id)+"&limit=30");
        const songs=(data&&data.songs?data.songs:[]).map(normalizeSong).filter(function(t){return t.id});
        content.innerHTML=entityHero("PLAYLIST",data,imageOf(data.image),data.name,data.description||((data.songCount||songs.length)+" songs"),'<button class="primary-btn" data-action="play-entity" data-id="'+esc(id)+'"><i data-lucide="play"></i> Play playlist</button>')+
          '<section class="section"><div class="section-head"><div><h2>Tracklist</h2><p>'+(data.songCount||songs.length)+' songs</p></div></div><div class="song-list">'+songs.map(trackRow).join("")+'</div></section>';
        state.entityTracks=songs;
      }
      icons();
    }catch(error){content.innerHTML='<div class="empty-state">This catalogue page could not be opened. '+esc(error.message)+'</div>'}
  }
  function playEntity(){const songs=state.entityTracks||[];if(!songs.length){toast("No tracks available for this collection.");return}playTrack(songs[0],songs)}
  window.__sonicBoomHandleHardwareBack=function(){
    const active=document.activeElement;
    if(active&&active.matches&&active.matches("input,textarea,select,[contenteditable='true']")){
      active.blur();
      hideSearchSuggestions();
      return true;
    }
    const lyrics=$("#lyricsModal");
    if(lyrics&&lyrics.classList.contains("open")){closeLyrics();return true}
    const equalizer=$("#equalizerModal");
    if(equalizer&&equalizer.classList.contains("open")){equalizer.classList.remove("open");equalizer.setAttribute("aria-hidden","true");return true}
    const settings=$("#settingsModal");
    if(settings&&settings.classList.contains("open")){settings.classList.remove("open");settings.setAttribute("aria-hidden","true");return true}
    const playlistModal=$("#playlistModal");
    if(playlistModal&&playlistModal.classList.contains("open")){playlistModal.classList.remove("open");playlistModal.setAttribute("aria-hidden","true");return true}
    const queue=$("#queueDrawer");
    if(queue&&queue.classList.contains("open")){closeQueue();return true}
    const edit=$("#profileEditPanel");
    if(edit&&!edit.hidden){edit.hidden=true;return true}
    const suggestions=$("#searchSuggestions");
    if(suggestions&&!suggestions.hidden){hideSearchSuggestions();return true}
    const player=$("#nowPlaying");
    if(player&&player.classList.contains("open")){closeNowPlaying();return true}
    if(state.page!=="home"){nav("home");return true}
    return false;
  };
  document.addEventListener("click",function(event){
    const pageButton=event.target.closest("[data-page]");
    if(pageButton){nav(pageButton.dataset.page);return}
    const libraryTab=event.target.closest("[data-library-filter]");
    if(libraryTab){state.libraryFilter=libraryTab.dataset.libraryFilter||"playlists";renderLibrary();return}
    const mood=event.target.closest("[data-query]");
    if(mood){$("#globalSearch").value=mood.dataset.query;nav("search");performSearch(mood.dataset.query,"all");return}
    const tab=event.target.closest("[data-search-type]");
    if(tab){
      state.searchType=tab.dataset.searchType;
      $$(".filter-chip[data-search-type]").forEach(function(button){const active=button.dataset.searchType===state.searchType;button.classList.toggle("active",active);button.setAttribute("aria-pressed",String(active))});
      if(state.query)performSearch(state.query,state.searchType);
      return;
    }
    const action=event.target.closest("[data-action]");
    if(action){
      if(action.dataset.action==="play-entity"){playEntity();return}
      routeAction(action.dataset.action,action);
      return;
    }
    const songRow=event.target.closest(".song-row[data-track-row]");
    if(songRow&&!event.target.closest(".row-actions")){
      routeAction("play-track",{dataset:{id:songRow.dataset.trackRow}});
      return;
    }
    if(event.target===$("#lyricsModal"))closeLyrics();
    if(event.target===$("#queueBackdrop"))closeQueue();
    if(event.target===$("#playlistModal")){$("#playlistModal").classList.remove("open");$("#playlistModal").setAttribute("aria-hidden","true");}
    if(event.target===$("#settingsModal")){$("#settingsModal").classList.remove("open");$("#settingsModal").setAttribute("aria-hidden","true");}
    if(event.target===$("#equalizerModal")){$("#equalizerModal").classList.remove("open");$("#equalizerModal").setAttribute("aria-hidden","true");}
  });
  document.addEventListener("pointerdown",function(event){
    if(event.pointerType==="mouse")return;
    const target=event.target&&event.target.closest?event.target.closest("button:not(:disabled),a,[role='button'],[data-page],[data-action],[data-query],.song-row[data-track-row],.dock-track"):null;
    if(!target||target.hasAttribute("data-haptic-ignore"))return;
    triggerHaptic("light");
  },{passive:true});
  function syncSoftKeyboardLayout(){
    const viewport=window.visualViewport;
    const keyboardOpen=!!(viewport&&window.innerHeight-viewport.height>Math.max(140,window.innerHeight*.18));
    document.body.classList.toggle("keyboard-open",keyboardOpen);
  }
  if(window.visualViewport){
    window.visualViewport.addEventListener("resize",syncSoftKeyboardLayout,{passive:true});
    window.visualViewport.addEventListener("scroll",syncSoftKeyboardLayout,{passive:true});
  }
  window.addEventListener("resize",syncSoftKeyboardLayout,{passive:true});
  document.addEventListener("focusin",function(){setTimeout(syncSoftKeyboardLayout,80)});
  document.addEventListener("focusout",function(){setTimeout(syncSoftKeyboardLayout,120)});
  $("#globalSearch").addEventListener("focus",function(){
    if(this.value.trim())loadSearchSuggestions(this.value.trim());else showRecentSearchSuggestions();
  });
  $("#globalSearch").addEventListener("input",function(){
    const query=this.value.trim();
    clearTimeout(searchTimer);clearTimeout(searchSuggestTimer);
    if(!query){
      state.query="";state.searchRequest++;searchSuggestRequest++;
      if(state.page==="search"){$("#searchResults").innerHTML=searchLandingMarkup();icons()}
      showRecentSearchSuggestions();
      return;
    }
    if(state.page!=="search")nav("search");
    searchSuggestTimer=setTimeout(function(){loadSearchSuggestions(query)},170);
    searchTimer=setTimeout(function(){performSearch(query,state.searchType)},420);
  });
  $("#globalSearch").addEventListener("keydown",function(event){
    if(event.key==="ArrowDown"){
      const panel=$("#searchSuggestions"),first=panel&&!panel.hidden?panel.querySelector(".search-suggestion-item"):null;
      if(first){event.preventDefault();first.focus()}
    }else if(event.key==="Escape"){
      hideSearchSuggestions();
    }else if(event.key==="Enter"){
      event.preventDefault();
      clearTimeout(searchTimer);clearTimeout(searchSuggestTimer);
      const query=this.value.trim();
      if(query){navIfNeeded();performSearch(query,state.searchType)}
      hideSearchSuggestions();
    }
  });
  document.addEventListener("pointerdown",function(event){
    if(!(event.target.closest&&event.target.closest(".search-wrap")))hideSearchSuggestions();
  },{passive:true});
  function navIfNeeded(){if(state.page!=="search")nav("search")}
  $("#profileAvatarInput").addEventListener("change",function(){handleProfileAvatar(this.files&&this.files[0]);this.value=""});
  $("#themeToggle").addEventListener("click",function(){setTheme(state.theme==="dark"?"light":"dark")});
  $("#settingsButton").addEventListener("click",function(){routeAction("open-settings",this)});
  document.addEventListener("input",function(event){
    const input=event.target.closest&&event.target.closest("[data-eq-band]");
    if(!input||!audioSettings.eqEnabled)return;
    const index=Number(input.dataset.eqBand);if(index<0||index>=EQ_FREQUENCIES.length)return;
    const value=Math.round(Math.max(-EQ_BAND_LIMIT,Math.min(EQ_BAND_LIMIT,Number(input.value)||0))*2)/2;
    audioSettings.bands[index]=value;
    audioSettings.preset="Custom";
    input.value=String(value);
    const label=$("#eqValue"+index);if(label)label.textContent=(value>0?"+":"")+value.toFixed(1).replace(/\.0$/,"")+" dB";
    $("#eqPresetName").textContent="Custom";
    $(".eq-preset").forEach(function(button){button.classList.remove("active");button.setAttribute("aria-pressed","false")});
    if(!audioGraph)ensureAudioGraph();
    applyAudioSettings();
    clearTimeout(eqSaveTimer);eqSaveTimer=setTimeout(function(){saveAudioSettings()},180);
  });
  let lastShortcutVolume=Number($("#volumeControl").value)||.8;
  $("#volumeControl").addEventListener("input",function(event){
    const volume=Math.max(0,Math.min(1,Number(event.target.value)||0));
    audioDecks.forEach(function(player){player.volume=volume});
    if(volume>0)lastShortcutVolume=volume;
  });
  function seek(input){if(audio.duration){audio.currentTime=(Number(input.value)/1000)*audio.duration;updateTimelineWaves()}}
  $("#dockSeek").addEventListener("input",function(event){seek(event.target)});
  $("#npSeek").addEventListener("input",function(event){seek(event.target)});
  $("#sleepSelect").addEventListener("change",function(){
    clearTimeout(sleepTimerId);const minutes=Number(this.value);
    if(!minutes){toast("Sleep timer off");return}
    sleepTimerId=setTimeout(function(){audio.pause();$("#sleepSelect").value="0";toast("Sleep timer finished")},minutes*60000);
    toast("Sleep timer set for "+minutes+" minutes");
  });
  audioDecks.forEach(function(player){
    player.addEventListener("timeupdate",function(){
      if(player!==audio)return;
      updateListeningProgress(player);
      startPlaybackUiLoop();
      if(audio.paused)renderPlaybackUiFrame(performance.now(),true);
      syncNativeMediaPlayback(false);
      clearTimeout(streamStallTimer);streamStallTimer=0;
      if(!audio.paused&&audioContext&&audioContext.state!=="running")resumeAudioContext();
      maybeStartCrossfade();
    });
    player.addEventListener("loadedmetadata",function(){
      if(player!==audio)return;
      $("#dockDuration").textContent=formatTime(audio.duration);$("#npDuration").textContent=formatTime(audio.duration);
      renderPlaybackUiFrame(performance.now(),true);
      syncNativeMediaPlayback(true);
    });
    player.addEventListener("seeking",function(){
      if(player===audio&&activeListeningSession&&state.current&&String(state.current.id)===activeListeningSession.id)activeListeningSession.lastAudioTime=Math.max(0,Number(player.currentTime)||0);
    });
    player.addEventListener("seeked",function(){
      if(player===audio&&activeListeningSession&&state.current&&String(state.current.id)===activeListeningSession.id)activeListeningSession.lastAudioTime=Math.max(0,Number(player.currentTime)||0);
      if(player===audio)renderPlaybackUiFrame(performance.now(),true);
    });
    player.addEventListener("play",function(){
      if(player!==audio)return;
      startPlaybackUiLoop();
      const savedEffectsActive=audioSettings.dolbyAtmos||audioSettings.crossfadeEnabled||(audioSettings.eqEnabled&&audioSettings.bands.some(function(value){return value!==0}));
      if(savedEffectsActive&&!audioGraph)ensureAudioGraph();
      resumeAudioContext(true);
      if("mediaSession" in navigator){try{navigator.mediaSession.playbackState="playing"}catch(error){}}
      syncNativeMediaPlayback(true);
      clearTimeout(streamStallTimer);streamStallTimer=0;
      updatePlayButtons();
    });
    player.addEventListener("playing",function(){
      if(player===audio){
        beginListeningSession(state.current);
        clearTimeout(streamStallTimer);streamStallTimer=0;
        resumeTimelineAnimation();
      }
    });
    player.addEventListener("pause",function(){
      if(player===audio){stopPlaybackUiLoop(true);updateListeningProgress(player);persistListeningSession(false,false);clearTimeout(streamStallTimer);streamStallTimer=0;if("mediaSession" in navigator){try{navigator.mediaSession.playbackState="paused"}catch(error){}}syncNativeMediaPlayback(true);updatePlayButtons()}
    });
    player.addEventListener("waiting",function(){if(player===audio)scheduleStreamRecovery(player,"buffering")});
    player.addEventListener("stalled",function(){if(player===audio)scheduleStreamRecovery(player,"stalled")});
    player.addEventListener("ended",function(){
      if(player!==audio||crossfadeInProgress)return;
      finishListeningSession(true);
      if(state.repeat==="one"){audio.currentTime=0;audio.play().catch(function(){updatePlayButtons();toast("Playback could not restart.")});return}
      nextTrack(false);
    });
    player.addEventListener("error",function(){if(player===audio&&state.current)recoverFailedStream(player,"error")});
  });
  document.addEventListener("keydown",function(event){
    const target=event.target instanceof Element?event.target:null;
    const key=String(event.key||"").toLowerCase();
    const editing=!!(target&&(target.matches("input,textarea,select,[contenteditable='true']")||target.isContentEditable));
    if(editing){if(event.key==="Escape")target.blur();return}
    const focusedSongRow=target&&target.closest(".song-row[data-track-row]");
    if(focusedSongRow&&target===focusedSongRow&&(event.key==="Enter"||event.code==="Space")){
      event.preventDefault();routeAction("play-track",{dataset:{id:focusedSongRow.dataset.trackRow}});return;
    }
    if((event.ctrlKey||event.metaKey)&&key==="k"){
      event.preventDefault();$("#globalSearch").focus();return;
    }
    if(event.key==="Escape"){
      closeLyrics();closeNowPlaying();closeQueue();
      $("#playlistModal").classList.remove("open");$("#playlistModal").setAttribute("aria-hidden","true");
      $("#settingsModal").classList.remove("open");$("#settingsModal").setAttribute("aria-hidden","true");
      $("#equalizerModal").classList.remove("open");$("#equalizerModal").setAttribute("aria-hidden","true");
      return;
    }
    const focusedControl=!!(target&&target.closest("button,a,[role='button']"));
    if(focusedControl)return;
    if(event.code==="Space"||key==="k"){
      event.preventDefault();routeAction("toggle-play",{});return;
    }
    if(key==="?" ){
      toast(strings[state.language].keyboardShortcuts);
      return;
    }
    if(!state.current)return;
    if(event.shiftKey&&(key==="arrowleft"||key==="arrowright")){
      event.preventDefault();
      if(key==="arrowleft"){triggerHaptic("track");previousTrack()}
      else{triggerHaptic("track");nextTrack(true)}
      return;
    }
    if(key==="n"||key==="p"){
      event.preventDefault();
      if(key==="n"){triggerHaptic("track");nextTrack(true)}
      else{triggerHaptic("track");previousTrack()}
      return;
    }
    if(key==="arrowright"||key==="arrowleft"){
      event.preventDefault();
      if(!Number.isFinite(audio.duration)||audio.duration<=0)return;
      audio.currentTime=Math.max(0,Math.min(audio.duration,audio.currentTime+(key==="arrowright"?10:-10)));
      return;
    }
    if(key==="m"){
      event.preventDefault();
      const slider=$("#volumeControl");
      const current=Math.max(0,Math.min(1,Number(slider.value)||0));
      slider.value=String(current>0?0:lastShortcutVolume||.8);
      slider.dispatchEvent(new Event("input",{bubbles:true}));
      toast(current>0?"Muted":"Unmuted");
      return;
    }
    if(key==="+"||key==="="||key==="-"){
      event.preventDefault();
      const slider=$("#volumeControl");
      const current=Math.max(0,Math.min(1,Number(slider.value)||0));
      slider.value=String(Math.max(0,Math.min(1,current+(key==="-"?-.05:.05))));
      slider.dispatchEvent(new Event("input",{bubbles:true}));
    }
  });

  function bindTouchSwipe(element,callback){
    if(!element||typeof callback!=="function")return;
    let start=null;
    element.addEventListener("touchstart",function(event){
      if(event.touches.length!==1){start=null;return}
      const point=event.touches[0];
      start={x:point.clientX,y:point.clientY,at:Date.now(),target:event.target};
    },{passive:true});
    element.addEventListener("touchend",function(event){
      if(!start||event.changedTouches.length!==1){start=null;return}
      const point=event.changedTouches[0];
      const gesture={dx:point.clientX-start.x,dy:point.clientY-start.y,duration:Date.now()-start.at,startTarget:start.target};
      start=null;
      if(gesture.duration>1000||Math.hypot(gesture.dx,gesture.dy)<28)return;
      callback(gesture);
    },{passive:true});
    element.addEventListener("touchcancel",function(){start=null},{passive:true});
  }
  function setupPremiumGestures(){
    const dock=$("#playerDock"),nowPlaying=$("#nowPlaying");
    const interactiveSwipeTargets="button,input,select,textarea,a,[role='slider'],.np-control-row,.np-progress,.np-bottom-tools,.np-lyrics-button,.lyrics-modal,.queue-drawer";
    bindTouchSwipe(dock,function(gesture){
      if(!state.current||nowPlaying.classList.contains("open"))return;
      if(gesture.startTarget.closest&&gesture.startTarget.closest("button,input,select,textarea,.dock-controls,.dock-tools"))return;
      if(gesture.dy<-48&&Math.abs(gesture.dx)<72){
        if(openNowPlaying())triggerHaptic("light");
      }
    });
    bindTouchSwipe(nowPlaying,function(gesture){
      if(!nowPlaying.classList.contains("open")||nowPlaying.scrollTop>3)return;
      if(gesture.startTarget.closest&&gesture.startTarget.closest("button,input,select,textarea,.np-control-row,.np-progress,.np-bottom-tools,.lyrics-modal"))return;
      if(gesture.dy>62&&Math.abs(gesture.dx)<Math.max(48,Math.abs(gesture.dy)*.8)){
        if(closeNowPlaying())triggerHaptic("light");
      }
    });
    // Horizontal swipes work across the player canvas, not just the album cover.
    // Explicit controls and seek surfaces keep their normal touch behaviour.
    bindTouchSwipe(nowPlaying,function(gesture){
      if(!state.current||!nowPlaying.classList.contains("open"))return;
      if(gesture.startTarget.closest&&gesture.startTarget.closest(interactiveSwipeTargets))return;
      const horizontal=Math.abs(gesture.dx),vertical=Math.abs(gesture.dy);
      if(horizontal<64||horizontal<vertical*1.25)return;
      const changed=gesture.dx<0?nextTrack(true):previousTrack(true);
      if(changed)triggerHaptic("track");
    });
  }
  setupPremiumGestures();
  buildTimelineWaves();
  updatePlaybackControlUI();
  setTheme(state.theme);setLanguage();refreshSidebar();refreshProfileTrigger();updateCrossfadeToggleUI();audioDecks.forEach(function(player){player.volume=.8});renderHome();icons();
  if("serviceWorker" in navigator&&location.protocol==="https:"){navigator.serviceWorker.register("/sw.js").catch(function(){})}
})();

</script>
</body>
</html>`

MusicPlayer.get('/', (c) => c.html(page))
MusicPlayer.get('/manifest.webmanifest', (c) =>
  c.json({
    name: 'Sonic Boom Music Player',
    short_name: 'Sonic Boom',
    description: 'Your sound, your space.',
    start_url: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#000000',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }]
  })
)
MusicPlayer.get('/icon.svg', (c) =>
  c.body(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="30" fill="#000"/><rect x="7" y="7" width="114" height="114" rx="25" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="2"/><path d="M20 67h10l8-22 13 42 12-58 13 58 9-28 8 8h15" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="64" cy="64" r="4" fill="#fff"/></svg>',
    200,
    { 'Content-Type': 'image/svg+xml; charset=utf-8', 'Cache-Control': 'public, max-age=86400' }
  )
)
MusicPlayer.get('/sw.js', (c) =>
  c.body(
    "const CACHE='sonic-boom-shell-v1';self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['/','/manifest.webmanifest','/icon.svg'])));self.skipWaiting()});self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||u.pathname.startsWith('/api/'))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok&&u.pathname==='/'){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request)))})",
    200,
    { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'no-cache' }
  )
)

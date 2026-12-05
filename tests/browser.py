from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from pathlib import Path
import os
os.chdir(Path(__file__).resolve().parents[1])
server=ThreadingHTTPServer(('127.0.0.1',0),SimpleHTTPRequestHandler)
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 c=b.new_context(viewport={'width':1000,'height':750}); page=c.new_page(); errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
 page.goto(url);page.locator('#start').wait_for();page.screenshot(path='/mnt/data/cosmic-menu.png');page.locator('#start').click();page.wait_for_timeout(2300);assert page.locator('#overlay').is_hidden();page.keyboard.down('z');page.wait_for_timeout(1400);page.keyboard.up('z');page.screenshot(path='/mnt/data/cosmic-game.png');page.keyboard.press('p');assert page.locator('#pause').inner_text()=='Continuar';page.keyboard.press('p');assert page.locator('#pause').inner_text()=='Pausa';page.locator('#sound').click();assert page.locator('#sound').get_attribute('aria-pressed')=='false';page.evaluate('navigator.serviceWorker.ready');page.wait_for_function('!!navigator.serviceWorker.controller');c.set_offline(True);page.reload();assert page.locator('#start').is_visible();page.locator('#start').click();assert page.locator('#overlay').is_hidden();assert not errors,errors;print('PASS: start, render, keyboard, pause/resume, mute, service worker, offline reload and start; zero page errors');c.set_offline(False);b.close()
server.shutdown()

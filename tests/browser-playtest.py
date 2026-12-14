"""Real browser input smoke/progression tests. No simulation state mutation."""
import json, time, pathlib, hashlib
from playwright.sync_api import sync_playwright

ROOT=pathlib.Path(__file__).resolve().parents[1]
OUT=ROOT/'.makefun-kit'
OUT.mkdir(exist_ok=True)
report={'method':'real-browser-input','checks':[],'trace':[],'errors':[]}
def check(name,condition,detail=''):
    report['checks'].append({'id':name,'pass':bool(condition),'actual':detail})
    print(('PASS ' if condition else 'FAIL ')+name+' '+str(detail),flush=True)
def state(page): return page.evaluate('lumenwake.snapshot()')
def wait_state(page,name,timeout=15000):
    page.wait_for_function('(s)=>lumenwake.snapshot().state===s',arg=name,timeout=timeout)
def cast(page):
    page.keyboard.down('Space');page.wait_for_timeout(800);page.keyboard.up('Space')
    wait_state(page,'bite')
    page.keyboard.down('Space');page.keyboard.up('Space');wait_state(page,'fight')
def land(page,capture=False):
    hold=False;direction=None;start=time.monotonic();captured=False
    while time.monotonic()-start<70:
        s=state(page)
        if s['state']!='fight': break
        need=(not s['surging']) and s['tension']<.68 or s['tension']<.23
        if need!=hold:
            (page.keyboard.down if need else page.keyboard.up)('Space');hold=need
        key='KeyA' if s['pull']>0 else 'KeyD'
        actual='a' if key=='KeyA' else 'd'
        if direction!=actual:
            if direction: page.keyboard.up(direction)
            page.keyboard.down(actual);direction=actual
        if capture and not captured and s['progress']>.4 and not s['surging'] and s['tension']<.72:
            page.screenshot(path=str(ROOT/'screenshots/01-line-and-water.jpg'),type='jpeg',quality=87)
            captured=True
        report['trace'].append({k:s[k] for k in ['state','time','fish','tension','stamina','progress','pull','surging']})
        page.wait_for_timeout(80)
    page.keyboard.up('Space')
    if direction:page.keyboard.up(direction)
    return state(page)
with sync_playwright() as p:
    browser=p.chromium.launch()
    page=browser.new_page(viewport={'width':1280,'height':800},device_scale_factor=1)
    page.on('pageerror',lambda e:report['errors'].append(str(e)))
    page.on('requestfailed',lambda r:report['errors'].append(r.url+': '+str(r.failure)))
    page.goto('http://127.0.0.1:8080')
    page.evaluate('localStorage.clear()');page.reload();page.wait_for_timeout(600)
    report['browser']=browser.version
    check('fresh-start',state(page)['state']=='idle')
    check('fonts',page.evaluate('document.fonts.check("15px Bahnschrift")'))
    page.screenshot(path=str(OUT/'first-screen.png'))
    page.locator('#sound').click()
    check('sound-toggle',page.locator('#sound').inner_text()=='Sound on')
    cast(page)
    check('cast-bite-hook',state(page)['state']=='fight')
    s=land(page,True)
    check('skill-policy-lands-fish',s['state']=='caught',s['state'])
    if s['state']=='caught':
        check('catch-dialog',page.locator('#catchDialog').is_visible())
        page.reload();page.wait_for_timeout(200)
        check('pending-catch-survives-reload',state(page)['state']=='caught' and state(page)['save']['totalCaught']==1)
        page.screenshot(path=str(ROOT/'screenshots/02-catch-discovery.jpg'),type='jpeg',quality=87)
        page.locator('#keep').click()
        check('counted-catch',state(page)['save']['totalCaught']==1 and len(state(page)['save']['hold'])==1)
        page.keyboard.press('i')
        check('catch-log-opens',page.locator('#panelTitle').inner_text()=='Catch log')
        before=state(page)['save']['money']
        page.locator('[data-sell="all"]').click()
        check('sale-updates-funds',state(page)['save']['money']>before and not state(page)['save']['hold'])
        page.locator('#closePanel').click()
        page.keyboard.press('g');before=state(page)['save']['money']
        page.locator('[data-upgrade="rod"]:not([disabled])').click()
        check('rod-upgrade',state(page)['save']['gear']['rod']==1 and state(page)['save']['money']==before-130)
        page.locator('[data-tab="lures"]').click()
        page.locator('[data-lure="1"]').click()
        check('lure-purchase-equip',state(page)['save']['bait']==1)
        page.locator('[data-tab="supplies"]').click()
        before=state(page)['save']['sonar']
        page.locator('[data-supply="sonar"]').click()
        check('supply-purchase',state(page)['save']['sonar']==before+3)
        page.locator('#closePanel').click()
    # Do-nothing failure and retry must remain possible.
    wait_state(page,'idle');cast(page);page.wait_for_timeout(7000)
    check('no-input-loses-fish',state(page)['state'] in ['escaped','idle'],state(page)['state'])
    wait_state(page,'idle')
    # A continuous reel with no steering must snap the line.
    cast(page);page.keyboard.down('Space')
    page.wait_for_function('lumenwake.snapshot().state!=="fight"',timeout=22000)
    check('mashing-policy-loses',state(page)['state']=='escaped',state(page)['state'])
    page.keyboard.up('Space');wait_state(page,'idle')
    # Another catch demonstrates repeatability and release progression.
    cast(page);s=land(page)
    check('retry-can-land',s['state']=='caught')
    if s['state']=='caught':
        page.locator('#release').click()
        check('release-research',state(page)['save']['research']>0)
    page.keyboard.press('q');page.keyboard.press('e')
    check('consumables-spent',state(page)['save']['chum']==1)
    page.keyboard.press('b');check('bestiary-30',page.locator('.fish-card').count()==30)
    page.locator('[data-filter="Mythic"]').click();check('rarity-filter',page.locator('.fish-card').count()==6)
    page.screenshot(path=str(ROOT/'screenshots/04-field-guide.jpg'),type='jpeg',quality=87)
    page.locator('#closePanel').click();page.keyboard.press('g')
    page.locator('[data-tab="rod"]').click()
    page.screenshot(path=str(ROOT/'screenshots/03-outfitter.jpg'),type='jpeg',quality=87)
    page.locator('#closePanel').click();page.keyboard.press('m')
    check('chart-5-zones',page.locator('.zone-card').count()==5)
    check('locked-zone-no-travel',page.locator('[data-travel="4"]').is_disabled())
    page.locator('#closePanel').click();page.keyboard.press('p');s=state(page);page.wait_for_timeout(350)
    check('pause-stops-clock',abs(state(page)['time']-s['time'])<.02)
    # Frozen frame equivalence, using the game's actual pause state.
    page.locator('#pauseDialog').evaluate('(e)=>e.style.visibility="hidden"')
    page.wait_for_timeout(200)
    # Compare the frozen game scene, excluding real-time toast dismissal and focus chrome.
    import base64
    a=base64.b64decode(page.locator('#sea').evaluate('(c)=>c.toDataURL().split(",")[1]'))
    page.wait_for_timeout(100)
    b=base64.b64decode(page.locator('#sea').evaluate('(c)=>c.toDataURL().split(",")[1]'))
    check('frozen-render-sha256',hashlib.sha256(a).hexdigest()==hashlib.sha256(b).hexdigest(),hashlib.sha256(a).hexdigest())
    page.locator('#pauseDialog').evaluate('(e)=>e.style.visibility=""')
    page.locator('#resume').click();check('resume',not state(page)['paused'])
    saved=state(page)['save']['totalCaught'];page.reload();page.wait_for_timeout(300)
    check('reload-persistence',state(page)['save']['totalCaught']==saved)
    for width,height in [(1280,800),(1440,900),(768,900),(390,844)]:
        page.set_viewport_size({'width':width,'height':height});page.wait_for_timeout(100)
        check('viewport-'+str(width),page.evaluate('document.documentElement.scrollWidth<=innerWidth'))
        page.screenshot(path=str(OUT/f'viewport-{width}.png'))
        for panel in ['bestiary','shop','inventory','chart']:
            page.locator('[data-panel="'+panel+'"]').click();page.wait_for_timeout(50)
            overflow=page.locator('#panel').evaluate('(e)=>({w:e.scrollWidth,c:e.clientWidth})')
            check(f'{panel}-overflow-{width}',overflow['w']<=overflow['c']+1,overflow)
            page.locator('#closePanel').click()
    report['geometry']=page.evaluate('''()=>({svg:[...document.querySelectorAll('svg')].map(e=>({bbox:e.getBBox().width,rect:e.getBoundingClientRect().width})),buttons:[...document.querySelectorAll('body>header button, .bottom-bar button,.left-rail button')].filter(e=>e.getBoundingClientRect().width).map(e=>({id:e.id,w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height}))})''')
    check('no-browser-errors',not report['errors'],report['errors'])
    browser.close()
(OUT/'browser-report.json').write_text(json.dumps(report,indent=2))
assert all(c['pass'] for c in report['checks']), 'Some browser checks failed'

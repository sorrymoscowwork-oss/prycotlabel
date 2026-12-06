import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const read=p=>readFileSync(p,'utf8');
const fail=m=>{console.error('PRYCOT LOGO LOCK FAILED: '+m);process.exit(1)};
const css=read('logo-lock.css');
for(const token of ['height:22px!important','max-height:22px!important','height:16px!important','max-height:16px!important','min(21vw,115px)','min(21vw,85px)','.v3-brand img.v3-logo','.brand img.admin-logo','.pl-live-release header.release-topbar','.brand-logo img.logo']) if(!css.includes(token)) fail('missing rule '+token);
const expected='7b71069fb85ef54db6f29dbfc83f0c75cfa8fa8b';
const actual=execFileSync('git',['rev-parse','HEAD:images/prycot-header-logo.svg'],{encoding:'utf8'}).trim();
if(actual!==expected) fail('canonical SVG asset changed');
for(const p of ['site-navigation-v3.js','site-navigation.js','admin.html','prycotlink.html','blog-article-template.html','blog-carhartt-how-workwear-became-part-of-music-culture.html','blog-prycot-is-not-just-distribution.html','blog-stolicabolgarii-dorogobuzh-grime.html','blog-stolicabolgarii-dorogobuzh-grime-ru.html','index.html','blog.html']) if(!read(p).includes('logo-lock.css?v=20261206-locked-v1')) fail(p+' missing logo lock');
for(const p of ['site-navigation-v3.js','site-navigation.js']) if(!read(p).includes('/logo-lock.css?v=20261206-locked-v1')) fail(p+' missing lock injection');
const html=execFileSync('git',['ls-files','*.html'],{encoding:'utf8'}).trim().split('\n').filter(Boolean);
for(const p of html) { const matches=[...read(p).matchAll(/(?:src|href)=["']([^"']*prycot-header-logo[^"']*)["']/g)]; for(const m of matches) if(!m[1].startsWith('/images/prycot-header-logo.svg?')) fail(p+' noncanonical source '+m[1]); if(matches.length && !read(p).includes('logo-lock.css?v=20261206-locked-v1')) fail(p+' uses logo without canonical logo lock'); }
console.log('PRYCOT logo lock: OK');

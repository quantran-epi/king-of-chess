import {build} from 'esbuild'
import {copyFileSync,readFileSync,writeFileSync} from 'node:fs'
for(let file of ['app','bot'])await build({entryPoints:['src/'+file+'.js'],outfile:'dist/'+file+'.js',bundle:true,format:'iife',minify:true,target:'es2020',legalComments:'none'})
let notice=''
for(let packageName of ['three','chess.js','lucide','@fontsource/cormorant-garamond','@fontsource/be-vietnam-pro']){
 notice+='\n'+packageName+'\n'+readFileSync('node_modules/'+packageName+'/LICENSE','utf8')
}
writeFileSync('dist/credits.txt',notice)
for(let [name,weight] of [['cormorant-garamond',700],['be-vietnam-pro',400],['be-vietnam-pro',600]])for(let subset of ['latin','vietnamese'])copyFileSync('node_modules/@fontsource/'+name+'/files/'+name+'-'+subset+'-'+weight+'-normal.woff2','dist/'+subset+weight+'.woff2')

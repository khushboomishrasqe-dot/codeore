import sharp from 'sharp'
import { once } from 'node:events'
const bg=await sharp('public/art/vipani.webp').resize(1000,1300).jpeg({quality:92}).toBuffer()
const img='data:image/jpeg;base64,'+bg.toString('base64')
for(let i=0;i<192;i++){
 const sc=Math.floor(i/64),t=i%64/64,u=1-(1-t)**4, x=270*(1-u)
 const picture=(scale,cx,cy)=>`<image x="${cx-500*scale}" y="${cy-650*scale}" width="${1000*scale}" height="${1300*scale}" xlink:href="${img}"/>`
 const txt=(text,size,y,color='#f4f1ea')=>`<text x="270" y="${y}" font-size="${size}" fill="${color}" font-family="DejaVu Sans" font-weight="bold" letter-spacing="-3" text-anchor="middle">${text}</text>`
 const art=sc===0?picture(1.08+t*.18,260-90*t,470)+'<rect width="540" height="960" fill="#101014" opacity=".35"/>'+txt('A little',95,413+x)+txt('sunshine.',96,516+x):
 sc===1?`<rect width="540" height="960" fill="#ff541f"/><clipPath id="a"><circle cx="270" cy="370" r="${u*220}"/></clipPath><g clip-path="url(#a)">${picture(.8,320,300+60*t)}</g>`+txt('Fresh from',80,708+x,'#101014')+txt('the grove.',80,797+x,'#101014'):
 `<rect width="540" height="960" fill="#101014"/><g transform="translate(270,320) rotate(${360*u})">${Array.from({length:12},(_,j)=>`<ellipse cx="0" cy="-80" rx="20" ry="68" fill="#ff541f" transform="rotate(${j*30})"/>`).join('')}</g>`+txt('Fresh picks.',74,600+x)+txt('Order today.',54,680+x,'#ff541f')
 const layer=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="540" height="960">${art}<circle cx="270" cy="480" r="${Math.max(0,(t-.86)*4200)}" fill="${['#ff541f','#101014','#f4f1ea'][sc]}"/></svg>`
 const frame=await sharp(Buffer.from(layer)).jpeg({quality:94}).toBuffer()
 if(!process.stdout.write(frame))await once(process.stdout,'drain')
}

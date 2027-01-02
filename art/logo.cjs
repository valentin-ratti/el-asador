const paths={
 S:[83,'M82 36H53V32Q53 24 42 24Q32 24 32 32Q32 40 51 47Q83 57 83 83Q83 121 42 121Q0 121 0 84H30V88Q30 97 42 97Q52 97 52 89Q52 80 34 74Q1 63 1 36Q1 0 43 0Q82 0 82 36Z'],
 D:[85,'M0 2H44Q85 2 85 43V80Q85 119 44 119H0ZM31 28V93H41Q54 93 54 78V43Q54 28 41 28Z'],
 Y:[90,'M0 2H33L45 45L58 2H90L60 74V119H30V74Z'],' ':[25,''],
 '¡':[32,'M1 119V97L6 42H26L31 97V119ZM16 0A16 16 0 1 1 15.8 0Z'],
 '!':[32,'M1 1V23L6 78H26L31 23V1ZM16 88A16 16 0 1 1 15.8 88Z'],
 ',':[31,'M2 88H30V113L16 136H1L10 118H2Z'],
 B:[84,'M0 2H49Q82 2 82 32Q82 53 67 58Q84 62 84 84Q84 119 52 119H0ZM31 26V49H40Q52 49 52 37Q52 26 41 26ZM31 71V95H42Q53 95 53 83Q53 71 41 71Z'],
 J:[77,'M5 2H76V85Q76 121 38 121Q0 121 0 86V64H29V84Q29 95 37 95Q45 95 45 84V29H5Z'],
 F:[77,'M0 2H77V29H31V50H69V77H31V119H0Z'],
 E:[77,'M0 2H77V28H31V47H69V72H31V93H77V119H0Z'],
 R:[87,'M0 2H48Q83 2 83 42Q83 68 67 74L87 119H53L38 81H31V119H0ZM31 28V56H42Q53 56 53 42Q53 28 42 28Z'],
 U:[86,'M0 2H31V80Q31 94 43 94T55 80V2H86V85Q86 121 43 121T0 85Z'],
 L:[66,'M0 2H31V91H66V119H0Z'],
 T:[79,'M0 2H79V29H55V119H24V29H0Z'],
 I:[32,'M0 2H32V119H0Z'],
 M:[107,'M0 119V2H37L54 57L70 2H107V119H78V57L64 98H43L29 57V119Z'],
 O:[84,'M34 0H50Q84 0 84 34V85Q84 121 50 121H34Q0 121 0 85V34Q0 0 34 0ZM42 26Q31 26 31 38V82Q31 95 42 95T53 82V38Q53 26 42 26Z'],
 C:[82,'M82 47H51V37Q51 26 41 26T31 37V84Q31 95 41 95T51 84V71H82V88Q82 121 47 121H34Q0 121 0 88V33Q0 0 34 0H47Q82 0 82 33Z'],
 H:[85,'M0 2H31V46H54V2H85V119H54V73H31V119H0Z'],
 A:[92,'M0 119 23 2H69L92 119H61L58 98H34L30 119ZM38 74H54L46 31Z'],
 N:[89,'M0 2H31L60 60V2H89V119H59L30 61V119H0Z'],
 G:[86,'M85 42H54V37Q54 26 43 26Q31 26 31 38V83Q31 96 43 96Q55 96 55 84V76H42V52H86V90Q86 121 47 121H35Q0 121 0 87V35Q0 0 34 0H48Q85 0 85 34Z']
};
function row(id,str,x,y,w,h){
 const n=[...str].reduce((a,k)=>a+paths[k][0]+8,-8);
 let r='<g id="'+id+'" stroke-linejoin="round" fill-rule="evenodd" transform="translate('+x+' '+y+') scale('+w/n+' '+h/121+')">';
 let p=0;

 for(let k of str){
   if(k!==" ")r+='<path transform="translate('+p+' 0)" d="'+paths[k][1]+'"/>';p+=paths[k][0]+8;
 }
 return r+'</g>';
}
const out=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-15 -37 978 511" stroke-linejoin="round" stroke-linecap="round"><title>El asador</title><defs>
<linearGradient id="cream" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".63" stop-color="#fffdf5"/><stop offset="1" stop-color="#ffeecb"/></linearGradient>
<linearGradient id="orange" x2="0" y2="1"><stop stop-color="#ffce32"/><stop offset=".54" stop-color="#ff9c18"/><stop offset="1" stop-color="#ff7415"/></linearGradient>
${row('top','EL',185,0,244,149)}${row('bottom','ASADOR',0,173,802,154)}</defs>
<g transform="translate(112 108) rotate(-5.4) skewX(-14)">
 <g fill="#132437" stroke="#132437" stroke-width="24">
 <use xlink:href="#top" y="11"/><use xlink:href="#top"/>
 <use xlink:href="#bottom" y="11"/><use xlink:href="#bottom"/>
 <path d="M16 198H-29M5 231H-49M5 264H-24M185 42H145M185 72H120M185 102H148M793 222H833M793 250H855M793 278H825"/>
 </g>
 <path d="M-29 198H-8M-49 231H-8M-24 264H-8" stroke="#ffa122" stroke-width="8"/>
 <path d="M133 72H164M152 42H164M160 102H164M814 222H833M814 250H855M814 278H825" stroke="#fff8de" stroke-width="8"/>
 <use xlink:href="#top" y="10" fill="#a3b5bf" stroke="#a3b5bf" stroke-width="3"/>
 <use xlink:href="#top" fill="url(#cream)" stroke="url(#cream)" stroke-width="3"/>
 <use xlink:href="#bottom" y="9" stroke="#ce4810" fill="#ce4810" stroke-width="3"/>
 <use xlink:href="#bottom" fill="url(#orange)" stroke="url(#orange)" stroke-width="3"/>
 <g transform="translate(450 -14) skewX(12) rotate(9 105 86)">
 <g id="chef" stroke="#132437">
 <g transform="translate(208 0) rotate(18 25 95)">
  <path d="M17 152V56Q-4 54 -4 30V-12M17 56Q38 54 38 30V-12" fill="none" stroke-width="25"/>
  <path d="M17 152V56Q-4 54 -4 30V-12M17 56Q38 54 38 30V-12" fill="none" stroke="#eafaff" stroke-width="8"/>
  <rect x="2" y="87" width="31" height="89" rx="10" stroke-width="10" fill="#ef7333"/>
  <circle cx="17" cy="102" r="4" stroke="none" fill="#ffeba8"/>
 </g>
 <path d="M7 91Q1 34 53 25C102 17 86 72 147 47C211 20 232 91 196 131C152 185 118 157 71 167Q10 178 7 91" fill="#b94e1c" stroke-width="13"/>
 <path d="M7 73Q2 29 52 19C102 7 90 58 144 33C188 14 228 57 191 111C164 150 132 141 80 150Q-1 161 7 73Z" fill="#ffbd55" stroke-width="11"/>
 <path d="M22 76Q21 34 56 34C94 32 100 71 155 46C199 30 206 82 174 112C149 132 130 119 75 135Q28 142 22 76Z" fill="#ef5825" stroke-width="0"/>
 <path d="M46 76L35 99M65 82L50 113M167 61L151 93M182 71L168 102" stroke="#ab3115" stroke-width="10"/>
 <path d="M63 78L59 56C20 59 9 9 48-4Q59 -50 105 -29C152 -42 167 13 135 28L141 52Z" fill="#fffbee" stroke-width="11"/>
 <path d="M79 62L73 44M118 50L113 33" fill="none" stroke="#bfc8cd" stroke-width="8"/>
 <path d="M69 70L131 49" stroke="#dee6e6" stroke-width="8"/>
 <g fill="#132437" stroke="none"><ellipse cx="83" cy="96" rx="8" ry="11"/><ellipse cx="135" cy="83" rx="8" ry="11"/></g>
 <path d="M101 103Q112 117 123 98" stroke-width="7" fill="none"/>
 <path d="M70 113L79 111M144 97L151 95" stroke="#ffd46a" stroke-width="6"/>
 </g>
 <g fill="#ff8825" stroke="#132437" stroke-width="8"><path d="M153 3L170 -26L175 2L167 16Z"/><path d="M184 17L211 -3L198 27Z"/></g>
 </g>
</g></svg>`;
require('fs').writeFileSync('dist/logo.svg',out);
require('fs').writeFileSync('dist/icon.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -76 300 301" stroke-linecap="round" stroke-linejoin="round">'+out.slice(out.indexOf('<g id="chef"'),out.indexOf(' <g fill="#ff8825"'))+'</svg>');

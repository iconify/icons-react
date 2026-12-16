import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.cnvzlwytm {
  fill: var(--svg-color--0095ff, #0095ff);
  d: path("M18.95 16.87a.5.5 0 0 0-.44.75l3.9 6.75c.2.34.68.34.86 0l3.87-6.75a.5.5 0 0 0-.44-.75h-1.2c-.34 0-.58.35-.54.7q.07.56-.14 1.04c-.32.7-1.07 1.03-2 1.03s-1.7-.34-2-1.03q-.23-.5-.16-1.04c.05-.35-.2-.7-.54-.7zm2.68.28a.5.5 0 0 1 .4-.3h1.6q.3 0 .4.3q.25.74.05 1.11c-.13.3-.5.56-1.26.56s-1.12-.26-1.26-.56c-.11-.24-.13-.62.06-1.1");
}

.d5s7ettbt {
  fill: var(--svg-color--05e3fc, #05e3fc);
  d: path("M20.1 12.55a.5.5 0 0 0 .02.52c.3.4.7.6.9.6c.35.04.76-.14 1.14-.79s.34-1.1.15-1.37c-.16-.23-.48-.43-1-.5a.5.5 0 0 0-.5.2zm3.18-4.01a.5.5 0 0 0-.87 0l-.58 1.02c-.18.3.01.7.33.83q.53.22.83.64c.45.63.36 1.44-.1 2.25s-1.14 1.3-1.9 1.22a2 2 0 0 1-.98-.4c-.28-.2-.7-.17-.88.13l-.62 1.07a.5.5 0 0 0 .44.75h2.56a.4.4 0 0 1 .36.6c-.42.75-.45 1.29-.3 1.61c.14.3.5.56 1.26.56s1.13-.26 1.27-.56c.15-.32.12-.86-.3-1.6a.4.4 0 0 1 .36-.61h2.57a.5.5 0 0 0 .43-.75z");
}

.d6v7tgb1x {
  stop-color: var(--svg-color--fd0, #fd0);
}

.eyb1unbgz {
  d: path("M144 237a7 7 0 0 1-12 0L1 11C-2 6 2 0 7 0h262c5 0 9 6 6 11l-18 31a5.7 5.7 0 0 0 5 8.5c11.7.1 18.5 3.6 21.4 7.6c2.6 3.7 3.3 10-2 19s-11 12-15.5 11.4c-5-.4-11.4-4.5-17.3-14.7a5.7 5.7 0 0 0-10 0z");
}

.f9rjrqbny {
  stop-color: var(--svg-color--ff5242, #ff5242);
}

.mh571uh9x {
  fill: var(--svg-color--04a3ff, #04a3ff);
  d: path("M27.16 11.3a.5.5 0 0 1-.43-.75l1.16-2.02a.5.5 0 0 1 .87 0l1.17 2.02a.5.5 0 0 1-.44.75zm1.57 3.59a.5.5 0 0 1-.86 0l-1.15-2.02a.5.5 0 0 1 .44-.75h2.33a.5.5 0 0 1 .43.76z");
}

.mqx5z6byj {
  d: path("m1 11l131 226.8c2.7 4.7 9.4 4.7 12.1 0l94.7-164a5.7 5.7 0 0 1 10 0c6 10.2 12.3 14.3 17.2 14.8c4.5.4 10.2-2 15.5-11.3s4.7-15.4 2-19.1c-3-4-9.6-7.5-21.4-7.6a5.7 5.7 0 0 1-4.9-8.6l17.9-31A7 7 0 0 0 269 0h-92c-5 0-8 5-8 10c1 5 0 10-2 14c-4 10-15 15-28 15s-23-5-28-15c-2-4-2-9-2-14c.8-5-2.5-10-7.4-10H7C1.6 0-1.7 6 1 11");
}

.yyrcqqb8l {
  fill: var(--svg-color--f70, #f70);
  d: path("m2.06 8.12l9.4 16.25a.5.5 0 0 0 .86 0l.83-1.43l-9-15.57H2.5a.5.5 0 0 0-.44.75");
}
</style><path class="cnvzlwytm"/><path class="d5s7ettbt"/><g fill="url(#SVGAvDyyciE)" transform="translate(2 7.37)scale(.07165)"><path class="eyb1unbgz"/><path class="mqx5z6byj"/></g><path class="yyrcqqb8l"/><path class="mh571uh9x"/><defs><linearGradient id="SVGAvDyyciE" x1="206" x2="145" y1="0" y2="224" gradientUnits="userSpaceOnUse"><stop class="f9rjrqbny"/><stop offset="1" class="d6v7tgb1x"/></linearGradient></defs>`,
		"fallback": "vscode-icons:file-type-wesl",
	});
}

export default Component;

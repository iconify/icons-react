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
		"content": `<style>.c50-8jbbo {
  fill: var(--svg-color--c057ea, #c057ea);
  d: path("m9.04 6.97l-.37.12l-.03.04v.6l.04.03h.04l.15-.24l.05-.03h.05l.24.2q.07 0 .07-.03V7.1l.02-.04V7a.04.04 0 0 0-.05-.02h-.1zM8.67 8a.04.04 0 0 0-.04.05v.24q0 .04.03.04q.36.1.53.3h.05q.03 0 .03-.03V8h-.12zm1.2-.56a.04.04 0 0 0-.05.05V9.5q0 .04.05.04h.5q.06 0 .07-.04v-2a.04.04 0 0 0-.04-.06zM8.15 10.3a.1.1 0 0 1-.07-.06V9.1H8a3 3 0 0 1-.58.59l-.04-.02l-.05-.06v-.08a4 4 0 0 0 .6-1.51L7.9 8h-.5l-.04-.05l-.02-.08a.1.1 0 0 1 .1-.1h.6q.04 0 .04-.03v-.5h-.05l-.6.08q-.07 0-.08-.04l-.02-.06a.1.1 0 0 1 .05-.08a6 6 0 0 0 1.43-.7l.04.02l.48.38v.05q.02.03 0 .05L9.3 7l.05.03h.02l.42.18h.67l.14-.2a.1.1 0 0 1 .1 0l.45.32q.05.05.02.1a.3.3 0 0 1-.13.1l-.03.03v2.4c0 .08-.2.18-.5.18a.1.1 0 0 1-.06-.07V9.8a.04.04 0 0 0-.04-.04h-.53a.04.04 0 0 0-.05.04v.2c0 .05-.1.23-.5.23l-.05-.1v-.9a.04.04 0 0 0-.07-.08a.3.3 0 0 1-.2.05a.3.3 0 0 1-.16-.09l-.03-.04a1 1 0 0 0-.1-.3a.04.04 0 0 0-.05-.02a.04.04 0 0 0-.03.05v1.3c-.02.13-.2.2-.4.2z");
}

.d2kvgvbvc {
  fill-rule: evenodd;
}

.gfy_s4b2q {
  stop-color: var(--svg-color--ececec, #ececec);
}

.hv64kqbuz {
  fill: var(--svg-color--1595e0, #1595e0);
  d: path("M9.9 14.5a.5.5 0 0 0-.42.23q-.2.3-.2 1.1q0 .78.2 1.14q.16.24.43.24q.64.02.63-1.35q0-.84-.2-1.13a.5.5 0 0 0-.43-.23m0 3.04c-.78 0-1.22-.54-1.27-1.53v-.05h-.4v.95c0 .18.01.21.03.23s.04.03.2.03q.05 0 .06.07v.2q0 .04-.07.04H7.38a.1.1 0 0 1-.07-.07v-.2q0-.03.07-.04c.22 0 .24-.02.24-.27v-2.1c0-.18-.01-.21-.03-.23s-.05-.03-.21-.03a.1.1 0 0 1-.07-.07v-.2q0-.04.07-.04h1.1q.04 0 .05.07v.2q0 .03-.07.04c-.15 0-.17 0-.19.02s-.03.06-.03.25v.76q0 .05.04.05h.3q.07 0 .07-.04c.08-.9.53-1.41 1.26-1.41c.8 0 1.26.61 1.26 1.69q0 .85-.35 1.3q-.35.38-.92.38");
}

.m-xvmlbfh {
  fill: var(--svg-color--000, #000);
  d: path("M25 11h78c4.8 0 6.6.5 8.37 1.47s3.2 2.36 4.16 4.16S117 20.2 117 25.1v77.8c0 4.9-.5 6.7-1.47 8.47s-2.37 3.2-4.16 4.16s-3.57 1.47-8.47 1.47H25c-4.8 0-6.6-.5-8.37-1.47q-2.7-1.46-4.16-4.16c-1.45-2.7-1.47-3.57-1.47-8.47V25c0-4.8.5-6.6 1.5-8.4a10 10 0 0 1 4.13-4.13C18.4 11.5 20.2 11 25 11");
}

.n3082_b6w {
  stop-color: var(--svg-color--ffb822, #ffb822);
}

.n52mgrb1s {
  opacity: var(--svg-opacity--0-4, 0.4);
}

.nb2hdhb7l {
  fill-opacity: var(--svg-fill-opacity--0-1, 0.1);
  d: path("M4.9 12h22.2v.2H4.9zm0 7.5h22.2v.2H4.9z");
}

.p4s_2y3zr {
  fill: none;
  stroke: var(--svg-color--411400, #411400);
  stroke-opacity: 0.3;
  d: path("M103 11.5c4.66 0 6.4.5 8.14 1.4a9.5 9.5 0 0 1 3.95 3.96c1 1.8 1.4 3.5 1.4 8.2v78c0 4.6-.5 6.3-1.4 8a9.5 9.5 0 0 1-3.95 4.03c-1.74.93-3.48 1.41-8.24 1.41H25c-4.66 0-6.4-.5-8.14-1.4a9.5 9.5 0 0 1-3.95-3.96c-1-1.8-1.4-3.5-1.4-8.2V25c0-4.66.47-6.4 1.4-8.14a9.5 9.5 0 0 1 3.95-3.95c1.75-.93 3.48-1.41 8.24-1.41z");
}

.pfsdhbbki {
  opacity: var(--svg-opacity--0-3, 0.3);
}

.r569shb7i {
  stop-color: var(--svg-color--e26c00, #e26c00);
}

.vc--wpv5i {
  stop-color: var(--svg-color--fff, #fff);
}

.x9r7cyblo {
  fill: var(--svg-color--000, #000);
  d: path("M23 18h82c1.65 0 2.3.2 2.95.5q1 .6 1.5 1.6c.36.6.55 1.25.55 3.03v81.74c0 1.8-.2 2.4-.5 3.1a3.6 3.6 0 0 1-1.6 1.5c-.6.34-1.25.53-3.03.53H23c-1.65 0-2.3-.2-2.95-.53a3.6 3.6 0 0 1-1.5-1.5c-.36-.67-.55-1.3-.55-3.1V23c0-1.66.2-2.3.53-2.95q.53-1 1.52-1.52c.6-.3 1.3-.5 3-.5");
}

.zcp69mq9a {
  fill: var(--svg-color--e3450d, #e3450d);
  d: path("M9.56 22.04h-.02l-1.16-.42l-.08-.05l-.02-.1v-.07l.1-.13l.05-.08l.12-.02l.04.01l1.06.63q.04.03.03.08l-.06.1zm-.35.84l-.04.03l-.29.79a.04.04 0 0 0 .04.05h.64v-.05l-.31-.8zm.6 2.15q-.2 0-.25-.05q-.06-.05-.07-.18q0-.14.08-.17q.07-.04.23-.04h.06a.04.04 0 0 0 .03-.06l-.13-.33l-.04-.02h-1l-.03.03l-.11.32v.04l.04.02h.1q.14 0 .2.04q.08.06.08.17q0 .15-.07.18q-.1.05-.25.05h-.6q-.15 0-.2-.05q-.09-.05-.09-.18q0-.14.08-.17q.05-.04.2-.04q.02 0 .02-.03l.68-1.8v-.05l-.04-.02h-.17q-.15 0-.23-.05t-.08-.17t.08-.18s.1-.05.3-.05h.6q.17 0 .23.05t.1.14l.85 2.13q0 .03.04.03a.3.3 0 0 1 .17.04q.07.06.07.17t-.07.18q-.05.05-.2.05z");
}
</style><defs><filter id="SVGzSXxrdlW"><feOffset dy="2" in="SourceAlpha"/><feGaussianBlur stdDeviation="1.5"/><feComposite in2="SourceAlpha" operator="out"/></filter><filter id="SVGR6UTYdyU"><feGaussianBlur in="SourceAlpha" result="b" stdDeviation=".5"/><feOffset dy="2"/><feComposite in2="SourceAlpha" k2="-1" k3="1" operator="arithmetic"/><feColorMatrix result="m" values="0 0 0 0 1 0 0 0 0 .805 0 0 0 0 .249 0 0 0 1 0"/><feOffset dy="-2" in="b"/><feComposite in2="SourceAlpha" k2="-1" k3="1" operator="arithmetic"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .4 0"/><feMerge><feMergeNode in="m"/><feMergeNode/></feMerge></filter><filter id="SVGZ46LmbzI"><feOffset dy="1" in="SourceAlpha"/><feGaussianBlur stdDeviation="1"/></filter><linearGradient id="SVGXW7Ewczp" x1="11" x2="117" y1="11" y2="117" gradientUnits="userSpaceOnUse"><stop class="n3082_b6w"/><stop offset="1" class="r569shb7i"/></linearGradient><linearGradient id="SVGNQkpLcLM" x1="18" x2="110" y1="18" y2="110" gradientUnits="userSpaceOnUse"><stop class="vc--wpv5i"/><stop offset="1" class="gfy_s4b2q"/></linearGradient><path id="SVGvkepweok" class="m-xvmlbfh"/><path id="SVGk0edfuao" class="x9r7cyblo"/></defs><g class="d2kvgvbvc"><g transform="translate(.55 .4)scale(.24138)"><use filter="url(#SVGzSXxrdlW)" href="#SVGvkepweok" class="pfsdhbbki"/><use fill="url(#SVGXW7Ewczp)" href="#SVGvkepweok"/><use filter="url(#SVGR6UTYdyU)" href="#SVGvkepweok"/><path class="p4s_2y3zr"/><use filter="url(#SVGZ46LmbzI)" href="#SVGk0edfuao" class="n52mgrb1s"/><use fill="url(#SVGNQkpLcLM)" href="#SVGk0edfuao"/></g><path class="nb2hdhb7l"/><path class="zcp69mq9a"/><path class="hv64kqbuz"/><path class="c50-8jbbo"/></g>`,
		"fallback": "vscode-icons:file-type-poedit",
	});
}

export default Component;

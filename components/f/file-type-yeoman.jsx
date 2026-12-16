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
		"content": `<style>.fglt3pbrm {
  cx: 15.98px;
  cy: 14px;
  r: 3.13px;
  fill: var(--svg-color--050505, #050505);
}

.irwr7mb3u {
  fill: var(--svg-color--4f1907, #4f1907);
  d: path("M8.98 29.9a9.2 9.2 0 0 1-6.35-1.33s2.32-5.62 6.87-6.76s6.48 1.17 6.48 1.17c.02 2.3-3.13 6.43-7 6.93");
}

.l6vesgecu {
  fill: var(--svg-color--050505, #050505);
  d: path("M28.63 19.2H3.35l-.78-2.35h26.86Z");
}

.qg1tn-atg {
  fill: var(--svg-color--4f1907, #4f1907);
  d: path("M15.98 22.98s1.94-2.3 6.48-1.17s6.88 6.76 6.88 6.76a9.2 9.2 0 0 1-6.35 1.34c-3.88-.5-7.03-4.63-7-6.93");
}

.t7tnylbcj {
  fill: var(--svg-color--dd002a, #dd002a);
  d: path("M15.98 16.74A2.74 2.74 0 1 1 18.72 14a2.74 2.74 0 0 1-2.74 2.74m0-5.13A2.38 2.38 0 1 0 18.37 14a2.4 2.4 0 0 0-2.39-2.38Zm0 4.36A1.98 1.98 0 1 1 17.96 14a2 2 0 0 1-1.98 1.97m0-3.7a1.71 1.71 0 1 0 1.72 1.7a1.7 1.7 0 0 0-1.7-1.7Zm.5 1.02l.9-.65l-.7.87l1.1-.28l-.96.6l1.1.1l-1.1.2l1 .5l-1.08-.2l.73.83l-.93-.6l.37 1.05l-.65-.9l-.02 1.12l-.28-1.08l-.43 1l.1-1.08l-.75.8l.5-.98l-1 .46l.83-.74l-1.1.07l1.03-.4l-1.06-.3h1.12l-.88-.7l1.03.4l-.56-.93l.8.77l-.2-1.1l.5 1l.22-1.07l.1 1.11l.6-.9Z");
}

.udyoxcbur {
  fill: var(--svg-color--050505, #050505);
  d: path("m25.7 16.85l1.7-9.82S24.85 2 16.04 2C5.34 2 4.56 7.03 4.56 7.03l1.72 9.82Z");
}

.vr2ni6znx {
  fill: var(--svg-color--dd002a, #dd002a);
  d: path("m5.55 12.64l.73 4.2H25.7l.72-4.2z");
}

.yheihnbxw {
  d: path("M0 0h32v32H0z");
}
</style><g transform="translate(2.02 2.02)scale(.87375)"><defs><clipPath id="SVGseksXbjI"><path class="yheihnbxw"/></clipPath><filter id="SVGrqkYoeJf"><feGaussianBlur in="SourceAlpha" stdDeviation="4"/><feOffset dx=".1" dy=".1" result="o"/><feFlood flood-color="#c4c7ce"/><feComposite in2="o" operator="in"/></filter></defs><g clip-path="url(#SVGseksXbjI)"><use filter="url(#SVGrqkYoeJf)" href="#SVGs65CfQvQ"/><use filter="url(#SVGrqkYoeJf)" href="#SVGfi2vwsoM"/><use filter="url(#SVGrqkYoeJf)" href="#SVGHY0Nveit"/><use filter="url(#SVGrqkYoeJf)" href="#SVGeM2Vheod"/><use filter="url(#SVGrqkYoeJf)" href="#SVGfkXPXbvL"/><use filter="url(#SVGrqkYoeJf)" href="#SVGkekcTdGB"/><use filter="url(#SVGrqkYoeJf)" href="#SVGZBIh8cqc"/><path id="SVGs65CfQvQ" class="udyoxcbur"/><path id="SVGfi2vwsoM" class="vr2ni6znx"/><path id="SVGHY0Nveit" class="l6vesgecu"/><circle id="SVGeM2Vheod" class="fglt3pbrm"/><path id="SVGfkXPXbvL" class="t7tnylbcj"/><path id="SVGkekcTdGB" class="qg1tn-atg"/><path id="SVGZBIh8cqc" class="irwr7mb3u"/></g></g>`,
		"fallback": "vscode-icons:file-type-yeoman",
	});
}

export default Component;

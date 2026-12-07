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
		"content": `<style>.a8hvbwhii {
  fill: var(--svg-color--fffdb9, #fffdb9);
  d: path("M3.02 2.95h.6l-.18.6H3.2Z");
}

.dxaog29xj {
  width: 1.53px;
  height: 2.76px;
  x: 0.78px;
  y: 1.37px;
  fill: var(--svg-color--ff1f29, #ff1f29);
  rx: 0.68px;
}

.g-k6fel1o {
  fill: var(--svg-color--ff1f29, #ff1f29);
  d: path("M3.18 1.28h.32v6.5a.16.16 0 0 1-.32 0ZM1.85 6.86l.65.12l-.65.14Zm0 .34l.65.12l-.65.14Zm0 .34l.65.12l-.65.14Zm2.9-.68l-.6.12l.6.14Zm0 .34l-.6.12l.6.14Zm0 .34l-.6.1l.6.16ZM1.9 5.22h2.81v.16H1.9Z");
}

.gvw9u1bpw {
  cx: 1.545px;
  cy: 2.2px;
  r: 0.12px;
  fill: var(--svg-color--ff1f29, #ff1f29);
}

.h5bmw4bfz {
  fill: none;
  stroke: var(--svg-color--ff1f29, #ff1f29);
  stroke-linecap: round;
  stroke-width: var(--svg-stroke-width--0-3px, 0.3px);
  d: path("M2.15.4h0m.545 0h0m.545 0h0m.545 0h0m.545 0h0");
}

.i7dvz02vd {
  width: 1.13px;
  height: 2.36px;
  x: 0.98px;
  y: 1.57px;
  fill: var(--svg-color--fffdb9, #fffdb9);
  rx: 0.5px;
}

.j9t2vlfjo {
  fill: var(--svg-color--fffdb9, #fffdb9);
  d: path("M28.46 13.18q-4.56-.16-9.12-.35q-1.7-4.25-3.43-8.5c-1.06 2.87-2.14 5.7-3.15 8.6c-3.05.18-6.1.46-9.13.65c2.4 1.87 4.76 3.78 7.16 5.64c-.69 2.96-1.48 5.9-2.19 8.85q.46-.26.88-.54q3.35-2.26 6.72-4.48c2.27 1.38 7.43 4.6 7.75 4.8q-1.23-4.4-2.49-8.77zm-1.73.59l-6.02 5.04l2.14 7.56l-6.64-4.11l-6.52 4.33l1.86-7.61l-6.09-4.85l7.76-.55l2.7-7.35l2.98 7.27Z");
}

.n_ef6-axe {
  fill: var(--svg-color--fffdb9, #fffdb9);
  d: path("M1.86.7c0-1.3.84-2.15 1.43-2.33C3.88-1.45 4.71-.6 4.71.7Zm-.11.25h3v.18h-3Zm.15.33h2.81v7.03H1.9Zm-.15 7.17h3v.18h-3Zm.59.45h2.07l-.59 1.56l-.1-.3l-.33 1.43l-.34-1.43l-.1.3Zm.51 0l.51.85l.49-.85Z");
}

.or57kcbna {
  fill: var(--svg-color--ff1f29, #ff1f29);
  d: path("m3.32 3.14l.14.52h-.28Z");
}

.oz8q3nbav {
  fill: var(--svg-color--ff1f29, #ff1f29);
  d: path("M15.8 2h.02c1.38 3.32 2.7 6.66 4.07 9.99c3.36.11 6.71.3 10.1.41v.6q-3.76 3.2-7.56 6.37c1 3.45 1.96 6.92 2.94 10.4q-4.57-2.85-9.18-5.7l-8.9 5.96h-.07q1.32-5.22 2.58-10.4l-7.82-6.2v-.52c3.4-.3 6.8-.46 10.1-.74c1.23-3.37 2.51-6.73 3.71-10.1");
}

.sj1h4vb5a {
  d: path("m26.7 13.8l-6 5l2.15 7.57l-6.65-4.11l-6.5 4.34l1.85-7.6l-6.05-4.9l7.7-.5l2.7-7.4l3 7.3Z");
}

.v5mvcrbov {
  cx: 3.32px;
  cy: 3.25px;
  r: 0.54px;
  fill: var(--svg-color--ff1f29, #ff1f29);
}
</style><g transform="translate(.124 .062)scale(.9942)"><clipPath id="SVGBBaUFbSj"><path class="sj1h4vb5a"/></clipPath><path class="oz8q3nbav"/><g clip-path="url(#SVGBBaUFbSj)"><g id="SVGGjgSDbkf" transform="matrix(.87 -.493 .4934 .8698 12.4 15.2)"><path class="n_ef6-axe"/><path class="g-k6fel1o"/><circle class="v5mvcrbov"/><path class="a8hvbwhii"/><path class="or57kcbna"/><path class="h5bmw4bfz"/></g><use x="-2.98" y="1.73" href="#SVGGjgSDbkf"/></g><g transform="matrix(.87 -.493 .4934 .8698 12.4 15.2)"><rect class="dxaog29xj"/><rect class="i7dvz02vd"/><circle class="gvw9u1bpw"/></g><path class="j9t2vlfjo"/></g>`,
		"fallback": "vscode-icons:file-type-jpm",
	});
}

export default Component;

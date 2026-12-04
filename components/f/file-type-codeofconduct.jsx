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
		"content": `<style>.cqcohq-ez {
  fill: none;
  stroke: var(--svg-color--755838, #755838);
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.411 13.608a5.7 5.7 0 0 0 2.018 1.748c1.557.803 3.49.83 5.068.069a5.77 5.77 0 0 0 3.102-4.009l6.54 4.809");
}

.t-ju2kb7g {
  width: 2.244px;
  height: 10.03px;
  x: 15.891px;
  y: -5.869px;
  fill: var(--svg-color--755838, #755838);
  ry: 1.496px;
}

.v372-vb_u {
  fill: none;
  stroke: var(--svg-color--755838, #755838);
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-961px, 1.961px);
  d: path("M16 26.84C7.449 20.556 3.173 15.094 3.173 10.997S6.88 4.169 10.87 4.169A5.35 5.35 0 0 1 16 7.72a5.35 5.35 0 0 1 5.13-3.55c3.991 0 7.697 2.73 7.697 6.828c0 4.097-4.276 9.56-12.827 15.841z");
}

.x6esv031i {
  width: 0.102px;
  height: 3.801px;
  x: -6.621px;
  y: 25.979px;
  fill: none;
  stroke: var(--svg-color--755838, #755838);
  stroke-width: var(--svg-stroke-width--2-256px, 2.256px);
  ry: 0.072px;
}

.yet8fvbii {
  width: 0.102px;
  height: 3.801px;
  x: -2.376px;
  y: 26.751px;
  fill: none;
  stroke: var(--svg-color--755838, #755838);
  stroke-width: var(--svg-stroke-width--2-256px, 2.256px);
  ry: 0.072px;
}
</style><g transform="translate(0 .496)"><path class="v372-vb_u"/><rect transform="rotate(42.116)scale(1 .9999)skewX(-.81)" class="t-ju2kb7g"/><path class="cqcohq-ez"/><rect transform="matrix(.59655 -.80257 .7961 .60517 0 0)" class="yet8fvbii"/><rect transform="matrix(.59655 -.80257 .7961 .60517 0 0)" class="x6esv031i"/></g>`,
		"fallback": "vscode-icons:file-type-codeofconduct",
	});
}

export default Component;

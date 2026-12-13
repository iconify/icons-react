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
		"content": `<style>.i-ew1zbho {
  fill: var(--svg-color--abd038, #abd038);
  d: path("m13.09 14.89l1.52-2.39c-2.6.2-5 .87-7.04 1.9c.3.59.72 1.33 1.03 1.9q1.63-.61 3.49-.8c.4-.04.77-.27 1-.61");
}

.sfeflsmzc {
  fill: var(--svg-color--ee332d, #ee332d);
  d: path("M22.59 18.64a4 4 0 0 0 1.88.35L30 19a13 13 0 0 0-6.26-5.08l-4.24 2.83c1.78.87 2.53 1.63 3.09 1.9");
}

.v58ycd3ng {
  fill: var(--svg-color--3dae2b, #3dae2b);
  d: path("M2 19.55h1.31c.36 0 .7-.14.94-.4q1.07-1.17 2.6-2.03c.35-.2.55-.6.48-1l-.23-1.47a12 12 0 0 0-5.1 4.9");
}

.ygu0tsbdx {
  fill: var(--svg-color--f2ba1a, #f2ba1a);
  d: path("m15.15 12.47l-1 2.98q1.69.07 3.2.5c.6.16 1.25.1 1.8-.18l4.05-2.07a20 20 0 0 0-8.05-1.23");
}
</style><path class="i-ew1zbho"/><path class="sfeflsmzc"/><path class="ygu0tsbdx"/><path class="v58ycd3ng"/>`,
		"fallback": "vscode-icons:file-type-opencl",
	});
}

export default Component;

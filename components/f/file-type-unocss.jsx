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
		"content": `<style>.ibq3s5bdo {
  fill: var(--svg-color--858585, #858585);
  d: path("M17 23.39a6.43 6.43 0 1 1 12.86 0a6.43 6.43 0 0 1-12.87 0");
}

.p4z55o6jf {
  fill: var(--svg-color--4d4d4d, #4d4d4d);
  d: path("M15 23.39a6.43 6.43 0 1 1-12.86 0V17.6c0-.35.29-.64.64-.64h11.58c.36 0 .65.29.65.64z");
}

.u1zbfcosm {
  stroke-width: var(--svg-stroke-width--0-13px, 0.13px);
}

.xngusmb1x {
  fill: var(--svg-color--ccc, #ccc);
  d: path("M17 8.61a6.43 6.43 0 0 1 12.86 0v5.79a.64.64 0 0 1-.64.64H17.64a.64.64 0 0 1-.65-.64z");
}
</style><g class="u1zbfcosm"><path class="ibq3s5bdo"/><path class="xngusmb1x"/><path class="p4z55o6jf"/></g>`,
		"fallback": "vscode-icons:file-type-unocss",
	});
}

export default Component;

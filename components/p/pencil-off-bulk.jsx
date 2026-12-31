import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.popaz21gp {
  d: path("M1.293 3.707a.999.999 0 1 1 1.414-1.414l19 19a.999.999 0 1 1-1.414 1.414Z");
}

.zx16ecbfo {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m10.914 7.672l3.379-3.379a2.414 2.414 0 0 1 3.414 0l2 2a2.414 2.414 0 0 1 0 3.414l-3.379 3.379Zm3.293 7.535l-5.5 5.5A1 1 0 0 1 8 21H4a1 1 0 0 1-1-1v-4c0-.265.105-.52.293-.707l5.5-5.5Z");
}
</style><g class="cuyn6tgcc"><path class="zx16ecbfo"/><path class="popaz21gp"/></g>`,
		"fallback": "coolicons:pencil-off-bulk",
	});
}

export default Component;

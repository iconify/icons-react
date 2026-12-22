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

.m6_h-kijs {
  d: path("M9.999 2h4a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V4a2 2 0 0 1 1.999-2M21 16a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2Z");
}

.qva63ebzw {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15 14a3 3 0 0 0-2.493 1.323a3.004 3.004 0 0 0 .993 4.282a1 1 0 0 1 .5.866V21a1 1 0 0 1-1 1H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6a1 1 0 0 1-1 1Z");
}
</style><g class="cuyn6tgcc"><path class="qva63ebzw"/><path class="m6_h-kijs"/></g>`,
		"fallback": "coolicons:clipboard-minus-corner-bulk",
	});
}

export default Component;

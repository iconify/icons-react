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

.dcjlsbbce {
  d: path("M3 10a2 2 0 0 1 2-2h6V5a1.25 1.25 0 0 1 .14-.582c.371-.712 1.242-.835 1.932-.549c.237.098.453.242.635.424l6 6a2.414 2.414 0 0 1 0 3.414l-6 6a2 2 0 0 1-.635.424c-.69.286-1.561.163-1.932-.549A1.25 1.25 0 0 1 11 19v-3H5a2 2 0 0 1-2-2Zm2 4h6a2 2 0 0 1 2 2v1.586l5.293-5.293a.414.414 0 0 0 0-.586L13 6.414V8a2 2 0 0 1-2 2H5Z");
}

.dexly9e6l {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 14v-4a2 2 0 0 1 2-2h6V5a1.25 1.25 0 0 1 .14-.582c.371-.712 1.242-.835 1.932-.549c.237.098.453.242.635.424l6 6a2.414 2.414 0 0 1 0 3.414l-6 6a2 2 0 0 1-.635.424c-.69.286-1.561.163-1.932-.549A1.25 1.25 0 0 1 11 19v-3H5a2 2 0 0 1-2-2");
}
</style><g class="cuyn6tgcc"><path class="dexly9e6l"/><path class="dcjlsbbce"/></g>`,
		"fallback": "coolicons:arrow-big-right-bulk",
	});
}

export default Component;

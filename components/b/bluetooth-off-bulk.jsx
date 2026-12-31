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

.m29qabboo {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m2.707 1.293l20 20a.999.999 0 1 1-1.414 1.414l-20-20a.999.999 0 1 1 1.414-1.414");
}

.q5-0smbsq {
  d: path("M11 5a1.25 1.25 0 0 1 .14-.582c.371-.712 1.242-.835 1.932-.549c.237.098.453.242.635.424l2 2a2.414 2.414 0 0 1 0 3.414a.999.999 0 1 1-1.414-1.414a.414.414 0 0 0 0-.586l-1.357-1.356A.999.999 0 0 1 11 6Zm.293 6.293A1 1 0 0 1 13 12v5.586l2.293-2.293a.999.999 0 1 1 1.414 1.414l-3 3a2 2 0 0 1-.635.424c-.69.286-1.561.163-1.932-.549A1.25 1.25 0 0 1 11 19v-4.586l-2.293 2.293a.999.999 0 1 1-1.414-1.414Z");
}
</style><g class="cuyn6tgcc"><path class="m29qabboo"/><path class="q5-0smbsq"/></g>`,
		"fallback": "coolicons:bluetooth-off-bulk",
	});
}

export default Component;

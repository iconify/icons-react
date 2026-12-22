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

.dgy-fnb-a {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 20v-4c0-.265.105-.52.293-.707l11-11a2.414 2.414 0 0 1 3.414 0l2 2a2.414 2.414 0 0 1 0 3.414l-11 11A1 1 0 0 1 8 21H4a1 1 0 0 1-1-1");
}

.y4dgebc2v {
  d: path("m3.293 15.293l11-11a2.414 2.414 0 0 1 3.414 0l2 2a2.414 2.414 0 0 1 0 3.414l-11 11A1 1 0 0 1 8 21H4a1 1 0 0 1-1-1v-4c0-.265.105-.52.293-.707M5 19h2.586L18.293 8.293a.414.414 0 0 0 0-.586l-2-2a.414.414 0 0 0-.586 0L5 16.414Z");
}
</style><g class="cuyn6tgcc"><path class="dgy-fnb-a"/><path class="y4dgebc2v"/></g>`,
		"fallback": "coolicons:pencil-alt-bulk",
	});
}

export default Component;

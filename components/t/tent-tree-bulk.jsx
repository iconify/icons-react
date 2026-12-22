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
		"content": `<style>.bsnh0h8_r {
  d: path("m21.09 8.56l.759 5.309A1.87 1.87 0 0 1 20 16h-1v4h2a1 1 0 0 1 0 2H3a1 1 0 0 1-1-.986V21c0-.155.036-.308.106-.447L6.882 11l-.319-.637l-.013-.027l-1.444-2.889a.999.999 0 1 1 1.788-.894L8 8.764l1.106-2.211a1 1 0 0 1 1.842.128l.001.002a1 1 0 0 1-.055.764L9.45 10.336l-.013.027l-.319.637l4.5 9H17v-4h-1a1.87 1.87 0 0 1-1.849-2.131l.759-5.309a1.566 1.566 0 0 1-.253-1.932l1.971-3.285a1.6 1.6 0 0 1 2.744 0l1.971 3.285a1.566 1.566 0 0 1-.253 1.932m-2.08-.419a1 1 0 0 1 .359-.916L18 4.944l-1.369 2.281a1 1 0 0 1 .359.916L16.153 14h3.694ZM11.382 20L8 13.236L4.618 20Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.qhy3hwbel {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m14.657 6.628l1.971-3.285a1.6 1.6 0 0 1 2.744 0l1.971 3.285a1.566 1.566 0 0 1-.253 1.932l.759 5.309A1.87 1.87 0 0 1 20 16h-4a1.87 1.87 0 0 1-1.849-2.131l.759-5.309a1.566 1.566 0 0 1-.253-1.932m-5.763 3.925l5 10A1 1 0 0 1 13 22H3a1 1 0 0 1-.894-1.447l5-10a.998.998 0 0 1 1.788 0");
}
</style><g class="cuyn6tgcc"><path class="qhy3hwbel"/><path class="bsnh0h8_r"/></g>`,
		"fallback": "coolicons:tent-tree-bulk",
	});
}

export default Component;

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

.hp5p-wbnk {
  d: path("M13.707 8.707L12.414 10H14a1.002 1.002 0 0 1 .707 1.707l-3 3a.999.999 0 1 1-1.414-1.414L11.586 12H10a1.002 1.002 0 0 1-.707-1.707l3-3a.999.999 0 1 1 1.414 1.414M3 9h1a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m17 0h1a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2");
}

.j5hrs8bwf {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15 19H9v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-1.171A3 3 0 0 1 3 16v-5.056a4.94 4.94 0 0 1 .528-2.236L5 5.764A5 5 0 0 1 9.472 3h5.056A5 5 0 0 1 19 5.764l1.472 2.944c.35.694.53 1.46.528 2.236V16c0 1.27-.803 2.405-2 2.829V20a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1Z");
}
</style><g class="cuyn6tgcc"><path class="j5hrs8bwf"/><path class="hp5p-wbnk"/></g>`,
		"fallback": "coolicons:car-electric-bulk-round",
	});
}

export default Component;

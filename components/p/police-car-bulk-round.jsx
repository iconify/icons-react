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

.muzqk0b2u {
  d: path("M8 6H7a1 1 0 0 1 0-2h1a1 1 0 0 1 0 2m9 0h-1a1 1 0 0 1 0-2h1a1 1 0 0 1 0 2m-6-1h2a1 1 0 0 1 1 1v1h1.528A5 5 0 0 1 20 9.764L20.618 11H21a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2h.382L4 9.764A5 5 0 0 1 8.472 7H10V6a1 1 0 0 1 1-1M8.472 9a3 3 0 0 0-2.683 1.658L5.618 11h12.764l-.171-.342A3 3 0 0 0 15.528 9ZM8 14h.01a1 1 0 0 1 0 2H8a1 1 0 0 1 0-2m8 0h.01a1 1 0 0 1 0 2H16a1 1 0 0 1 0-2");
}

.paybf001r {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9 19v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-1.171A3 3 0 0 1 3 16v-3.056a4.94 4.94 0 0 1 .528-2.236l.578-1.155A4.62 4.62 0 0 1 8.236 7h7.528c1.749 0 3.348.988 4.13 2.553l.578 1.155c.35.694.53 1.46.528 2.236V16c0 1.27-.803 2.405-2 2.829V20a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-1Zm9.382-8l-.171-.342l-.002-.004A3 3 0 0 0 15.528 9H8.472a3 3 0 0 0-2.681 1.654L5.618 11Z");
}
</style><g class="cuyn6tgcc"><path class="paybf001r"/><path class="muzqk0b2u"/></g>`,
		"fallback": "coolicons:police-car-bulk-round",
	});
}

export default Component;

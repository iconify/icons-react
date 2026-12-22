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

.o7y632yya {
  d: path("M14 6h-4a1 1 0 0 1 0-2h4a1 1 0 0 1 0 2M3 13a1 1 0 0 1 0-2h.382l1.171-2.342A3 3 0 0 1 7.236 7h9.528a3 3 0 0 1 2.683 1.658L20.618 11H21a1 1 0 0 1 0 2Zm15.382-2l-.724-1.447A1 1 0 0 0 16.764 9H7.236a1 1 0 0 0-.894.553L5.618 11ZM8 14h.01a1 1 0 0 1 0 2H8a1 1 0 0 1 0-2m8 0h.01a1 1 0 0 1 0 2H16a1 1 0 0 1 0-2");
}

.pch1fqbmg {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9 19v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-1.171A3 3 0 0 1 3 16v-3.528a3 3 0 0 1 .317-1.342l1.236-2.472A3 3 0 0 1 7.236 7h9.528a3 3 0 0 1 2.683 1.658l1.236 2.472c.21.417.318.876.317 1.342V16c0 1.27-.803 2.405-2 2.829V20a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-1Zm9.382-8l-.724-1.447A1 1 0 0 0 16.764 9H7.236a1 1 0 0 0-.894.553L5.618 11Z");
}
</style><g class="cuyn6tgcc"><path class="pch1fqbmg"/><path class="o7y632yya"/></g>`,
		"fallback": "coolicons:taxi-bulk",
	});
}

export default Component;

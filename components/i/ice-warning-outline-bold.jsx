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
		"content": `<style>.i8vylwb1k {
  d: path("M15 12v5m-2.5 0 5 -5");
}

.mm71im9oq {
  d: path("M9 10v5m-2.5 0 5 -5");
}

.nm1j_m59p {
  d: path("m12 2 9.5 16.5h-19Z");
}

.s0phu2bbs {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2-5px, 2.5px);
}
</style><g class="s0phu2bbs"><path class="nm1j_m59p"/><path class="mm71im9oq"/><path class="i8vylwb1k"/></g>`,
		"fallback": "iconmind:ice-warning-outline-bold",
	});
}

export default Component;

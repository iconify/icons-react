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
		"content": `<style>.c2eb0u2bn {
  fill: currentColor;
  d: path("M8 12.5h8V17H8Z");
  opacity: var(--svg-opacity--0-2, 0.2);
  stroke: none;
}

.g6gzwmwby {
  fill: currentColor;
  d: path("M16 5.5a1 1 0 1 0 2 0 1 1 0 1 0 -2 0");
  opacity: var(--svg-opacity--0-2, 0.2);
  stroke: none;
}

.i-oorkbhz {
  d: path("M3 8.5h18");
}

.k6b5p7x3j {
  d: path("M16 5.5a1 1 0 1 0 2 0 1 1 0 1 0 -2 0");
}

.mzsthfbrb {
  fill: currentColor;
  d: path("M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2H5a2 2 0 0 1 -2 -2Z");
  opacity: var(--svg-opacity--0-2, 0.2);
  stroke: none;
}

.nzpsuduik {
  d: path("M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2H5a2 2 0 0 1 -2 -2Z");
}

.s0phu2bbs {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2-5px, 2.5px);
}

.z77cz-bdw {
  d: path("M8 12.5h8V17H8Z");
}
</style><g class="s0phu2bbs"><path class="mzsthfbrb"/><path class="g6gzwmwby"/><path class="c2eb0u2bn"/><path class="nzpsuduik"/><path class="i-oorkbhz"/><path class="k6b5p7x3j"/><path class="z77cz-bdw"/></g>`,
		"fallback": "iconmind:oven-duotone-bold",
	});
}

export default Component;

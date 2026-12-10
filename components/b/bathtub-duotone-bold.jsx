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
		"content": `<style>.as-9e0bit {
  d: path("M3 8.5h18v4a4 4 0 0 1 -4 4H7a4 4 0 0 1 -4 -4Z");
}

.gwnb14bji {
  d: path("M3 8.5v-4");
}

.jnpf6fbqg {
  d: path("M6 16v2.5");
}

.nfoii3b3c {
  d: path("M18 16v2.5");
}

.s0phu2bbs {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2-5px, 2.5px);
}

.t6icjz88u {
  fill: currentColor;
  d: path("M3 8.5h18v4a4 4 0 0 1 -4 4H7a4 4 0 0 1 -4 -4Z");
  opacity: var(--svg-opacity--0-2, 0.2);
  stroke: none;
}
</style><g class="s0phu2bbs"><path class="t6icjz88u"/><path class="as-9e0bit"/><path class="jnpf6fbqg"/><path class="nfoii3b3c"/><path class="gwnb14bji"/></g>`,
		"fallback": "iconmind:bathtub-duotone-bold",
	});
}

export default Component;

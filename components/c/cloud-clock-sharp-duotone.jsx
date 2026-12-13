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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.s8sdj3bso {
  stroke-opacity: 0.4;
  d: path("M17.5015 6.5323L17.2136 6.0283C16.1803 4.2193 14.2325 3 12 3C8.6863 3 6 5.6863 6 9C3.7909 9 2 10.7909 2 13C2 15.2091 3.7909 17 6 17L8.1186 17");
}

.tupdxfb8k {
  d: path("M16.5 10C19.5376 10 22 12.4624 22 15.5C22 18.5376 19.5376 21 16.5 21C13.4624 21 11 18.5376 11 15.5C11 12.4624 13.4624 10 16.5 10Z");
}

.v7zh8bcqp {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M16.5 10C19.5376 10 22 12.4624 22 15.5C22 18.5376 19.5376 21 16.5 21C13.4624 21 11 18.5376 11 15.5C11 12.4624 13.4624 10 16.5 10ZM15 16L15 13.1L17 13.1L17 15L18.9 15L18.9 17L16 17C15.4477 17 15 16.5523 15 16Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="s8sdj3bso"/><path clip-rule="evenodd" class="v7zh8bcqp"/><path class="tupdxfb8k"/></g>`,
		"fallback": "keyline-icons:cloud-clock-sharp-duotone",
	});
}

export default Component;

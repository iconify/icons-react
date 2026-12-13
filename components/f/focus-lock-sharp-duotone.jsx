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
		"content": `<style>.bva1_yyba {
  fill: currentColor;
  d: path("M12 10L16 10C16.5523 10 17 10.4477 17 11L17 17C17 17.5523 16.5523 18 16 18L8 18C7.4477 18 7 17.5523 7 17L7 11C7 10.4477 7.4477 10 8 10L12 10Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.m-rom16pb {
  stroke-opacity: 0.4;
  d: path("M3 9L3 3L9 3M15 3L21 3L21 9M21 15L21 21L15 21M9 21L3 21L3 15");
}

.urg1bur5n {
  d: path("M9.5 11L9.5 9.5C9.5 8.1193 10.6193 7 12 7C13.3807 7 14.5 8.1193 14.5 9.5L14.5 11");
}
</style><g class="gp_8x1bzb"><path class="m-rom16pb"/><path class="bva1_yyba"/><path class="urg1bur5n"/></g>`,
		"fallback": "keyline-icons:focus-lock-sharp-duotone",
	});
}

export default Component;

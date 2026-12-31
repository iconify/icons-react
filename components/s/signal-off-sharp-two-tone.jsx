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
		"content": `<style>.ahhqo1b4s {
  d: path("M1.7071 1.7071L22.2929 22.2929");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.i5ccmkvbb {
  stroke-opacity: 0.4;
  d: path("M7 21L7 15M12 21L12 12M17 21L17 17M17 12.3431L17 7M22 17.3431L22 3");
}

.xco-bxbdz {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M1 19L3 19L3 21L1 21Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="i5ccmkvbb"/><path class="ahhqo1b4s"/><path class="xco-bxbdz"/></g>`,
		"fallback": "keyline-icons:signal-off-sharp-two-tone",
	});
}

export default Component;

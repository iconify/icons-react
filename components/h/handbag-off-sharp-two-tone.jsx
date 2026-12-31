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

.vci72o_ea {
  d: path("M20 20L20 21L4 21L4 7L7 7M1.7071 1.7071L22.2929 22.2929");
}

.zgu86zb5h {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21 21C21 21.5523 20.5523 22 20 22L4 22C3.4477 22 3 21.5523 3 21L3 7C3 6.4477 3.4477 6 4 6L6 6ZM8.6543 3.2843C9.5725 2.4576 10.7644 2 12 2C14.376 2 16.4238 3.672 16.899 6L20 6C20.5523 6 21 6.4477 21 7L21 17.3431L9.6569 6L14.8284 6C14.4047 4.8016 13.2713 4 12 4C11.2586 4 10.5435 4.2746 9.9926 4.7706Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="zgu86zb5h"/><path class="vci72o_ea"/></g>`,
		"fallback": "keyline-icons:handbag-off-sharp-two-tone",
	});
}

export default Component;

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
		"content": `<style>.cjv_zubpm {
  d: path("M23 16L16 16L16 23M21.2929 21.2929L16.1464 16.1464");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ifllrxbhy {
  stroke-opacity: 0.4;
  d: path("M2 12L22 12C22 6.4771 17.5228 2 12 2C6.4771 2 2 6.4771 2 12C2 17.5228 6.4771 22 12 22C9.3333 19 8 15.5 8 12C8 8.5 9.3333 5 12 2M12 2C14.6667 5 16 8.5 16 12");
}
</style><g class="gp_8x1bzb"><path class="ifllrxbhy"/><path class="cjv_zubpm"/></g>`,
		"fallback": "keyline-icons:globe-arrow-in-up-left-sharp-duotone",
	});
}

export default Component;

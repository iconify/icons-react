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

.ks_exo5we {
  fill: currentColor;
  d: path("M5 2L19 2C20.6569 2 22 3.3431 22 5L12.7071 9C12.2846 9.2817 11.7154 9.2817 11.2929 9L2 5C2 3.3431 3.3432 2 5 2Z");
  stroke: none;
}

.tmiildziq {
  d: path("M11 18L2 18L2 2L22 2L22 11M2 5L11.2929 9C11.7154 9.2817 12.2846 9.2817 12.7071 9L22 5M18 20C18 21.1046 17.1046 22 16 22C14.8954 22 14 21.1046 14 20C14 18.8954 14.8954 18 16 18C17.1046 18 18 18.8954 18 20ZM17.4142 18.5858L21.5 14.5L21.7929 14.2071M20.4393 15.5607L22 17.1214L22.2929 17.4143");
}
</style><g class="gp_8x1bzb"><path class="ks_exo5we"/><path class="tmiildziq"/></g>`,
		"fallback": "keyline-icons:mail-key-sharp-fill",
	});
}

export default Component;

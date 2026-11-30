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

.l2gb4od4n {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  fill-rule: evenodd;
  d: path("M20 20.12L20 22C20 22.5523 19.5523 23 19 23L5 23C4.4477 23 4 22.5523 4 22L4 4.12L11.0048 11.1248C9.2772 11.5672 8 13.1345 8 15C8 17.2091 9.7909 19 12 19C13.8655 19 15.4328 17.7228 15.8752 15.9952ZM4.702 1.0451C4.7961 1.0158 4.8962 1 5 1L19 1C19.5523 1 20 1.4477 20 2L20 16.3431ZM14 15C14 16.1046 13.1046 17 12 17C10.8954 17 10 16.1046 10 15C10 13.8954 10.8954 13 12 13C13.1046 13 14 13.8954 14 15Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="l2gb4od4n"/><path class="ahhqo1b4s"/></g>`,
		"fallback": "keyline-icons:speaker-off-sharp-duotone",
	});
}

export default Component;

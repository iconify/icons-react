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
		"content": `<style>.frc1gtbar {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 10H3V4h18Zm-9.465 5a3.99 3.99 0 0 0 0 4.011V20H3v-6h8.535Z");
}

.ft5dv1b6b {
  fill: none;
}

.uy8vnsbtj {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 4h18v6H3zm8.535 16H3v-6h8.535M7 7zm0 10zm8 0h6");
}
</style><g class="ft5dv1b6b"><path class="frc1gtbar"/><path class="uy8vnsbtj"/></g>`,
		"fallback": "coolicons:server-minus-corner-duotone-sharp",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ue39_qbex {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M36.496 13.504c4 5.343 4 15.65 0 20.992M13.504 11.504c5.343-4 15.65-4 20.992 0M11.504 34.496c-4-5.343-4-15.65 0-20.992m22.992 22.992c-5.343 4-15.65 4-20.992 0m5.717-19.275h.174c1.484 0 2.55.403 3.401 1.485");
}

.yxji119oy {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M15.654 17.654a3.5 3.5 0 0 1 1.698-.433h1.87m2.248 7.309a3.5 3.5 0 0 0-1.86-.53h-2.265c-1.913 0-3.464-1.516-3.464-3.386c0-1.27.715-2.379 1.773-2.96m7.39 9.302a3.38 3.38 0 0 0-1.573-2.427m-2.25 6.25h.39c1.91 0 3.46-1.515 3.46-3.383v-.014q0-.216-.027-.426m-7.468 3.468c.569.249 1.22.355 1.98.355h1.665m-5.066-1.486c.415.528.88.894 1.421 1.13M32.78 17.221h1.34m-5.34 0h4m-5.748 1.748v-1.748h1.748m-1.748 5.748v-4m0 6.062V22.97m0 6.061v-4m0 5.748v-1.748m5.884-4.657a1.667 1.667 0 0 1-1.667 1.667a1.667 1.667 0 0 1-1.668-1.667a1.667 1.667 0 0 1 1.668-1.667a1.667 1.667 0 0 1 1.667 1.667");
}
</style><path class="ue39_qbex"/><path class="yxji119oy"/>`,
		"fallback": "arcticons:sf-express",
	});
}

export default Component;

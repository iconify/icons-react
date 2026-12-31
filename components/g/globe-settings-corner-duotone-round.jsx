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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.hl9m4vpcq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19.03 9.547a4.006 4.006 0 0 0-5.421 1.322a5 5 0 0 0-.224.131a4 4 0 0 0-3.808 3.391l-.046 4.581V19c0 .611.14 1.214.409 1.763a9.002 9.002 0 0 1 1.831-17.76a9 9 0 0 1 9.125 7.622Z");
}

.zg879cbpf {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M20.706 9.71A9 9 0 0 0 12 3a9 9 0 0 0-9 9a9 9 0 0 0 6.285 8.583M12 3c-2.21 0-4 4.03-4 9c0 1.696.208 3.283.571 4.637M12 3c1.765 0 3.262 2.571 3.794 6.138M3 12h7.073M14 17a3 3 0 1 0 6 0a3 3 0 0 0-6 0m3-3v-1m2.598 2.5l.866-.5m-.866 3.5l.866.5M17 20v1m-2.598-2.5l-.866.5m.866-3.5l-.866-.5");
}
</style><g class="ft5dv1b6b"><path class="hl9m4vpcq"/><path class="zg879cbpf"/></g>`,
		"fallback": "coolicons:globe-settings-corner-duotone-round",
	});
}

export default Component;

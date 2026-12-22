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
		"content": `<style>.zn7o2obrv {
  fill: currentColor;
  d: path("m7.907 7.679l5.386-5.386a.999.999 0 1 1 1.414 1.414L14.414 4l1.293 1.293a1 1 0 0 1-.845 1.697a1.001 1.001 0 0 1-1.698.846l-1.292-1.293l-2.551 2.55a3.83 3.83 0 1 1-1.414-1.414M13 18a5 5 0 1 1 10.001.001A5 5 0 0 1 13 18m2 0a3 3 0 1 0 6 0a3 3 0 0 0-6 0m4-1a1 1 0 0 1 0 2h-1a1 1 0 0 1-1-1v-1a1 1 0 0 1 2 0");
}
</style><path class="zn7o2obrv"/>`,
		"fallback": "coolicons:key-clock-corner-fill-round",
	});
}

export default Component;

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
		"content": `<style>.eqrd7pbom {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.5 9.22H17.726M42.5 24H17.726M42.5 38.78H17.726m-.011-7.384H5.5m12.215-14.792H5.5");
}
</style><path class="eqrd7pbom"/>`,
		"fallback": "arcticons:epos-connect",
	});
}

export default Component;

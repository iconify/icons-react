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
		"content": `<style>.eapmflbbm {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M37.828 12.462a2.82 2.82 0 0 0-1.379-2.401l-7.363-4.262a1.8 1.8 0 0 0-1.84 0c-.569.328-.92.941-.92 1.598v16.128a2.82 2.82 0 0 0 1.38 2.4l8.743 5.066a2.77 2.77 0 0 1 1.38 2.4zm-27.658-.047a2.82 2.82 0 0 1 1.38-2.401l7.363-4.262a1.8 1.8 0 0 1 1.84 0c.569.328.919.941.919 1.598v16.128a2.82 2.82 0 0 1-1.38 2.4l-8.742 5.066a2.77 2.77 0 0 0-1.38 2.4z");
}

.p0docxbas {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M10.17 33.345a2.82 2.82 0 0 0 1.38 2.4l11.07 6.393a2.81 2.81 0 0 0 2.76 0l11.07-6.392a2.77 2.77 0 0 0 1.38-2.401m-6.466-5.328l-7.145 4.116a.51.51 0 0 1-.46 0l-7.144-4.116");
}

.xk3ydhbnh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m31.363 28.018l-7.144 4.116a.51.51 0 0 1-.46 0l-7.145-4.116m-5.064 7.728l11.07 6.393a2.81 2.81 0 0 0 2.76 0l11.07-6.393a2.77 2.77 0 0 0 1.38-2.401");
}
</style><path class="p0docxbas"/><path class="xk3ydhbnh"/><path class="eapmflbbm"/>`,
		"fallback": "arcticons:unbound",
	});
}

export default Component;

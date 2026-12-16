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
		"content": `<style>.q4u383b-c {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M10.126 43.5a32 32 0 0 1 9.373-22.628M14.126 5.001a3.5 3.5 0 0 0-3.443 2.872a18.8 18.8 0 0 0 0 6.753a3.5 3.5 0 0 0 6.886 0a18.8 18.8 0 0 0 0-6.753A3.5 3.5 0 0 0 14.126 5m15.451-.428a3.5 3.5 0 0 0-3.072.853a24.2 24.2 0 0 0-4.672 5.844a3.5 3.5 0 0 0 5.398 4.318a24.2 24.2 0 0 0 4.678-5.84a3.5 3.5 0 0 0-2.332-5.175m.168 13.611a3.5 3.5 0 0 0-3.191 6.137a24.8 24.8 0 0 0 6.693 3.492a3.5 3.5 0 0 0 3.191-6.14a24.8 24.8 0 0 0-6.693-3.489");
}
</style><path class="q4u383b-c"/>`,
		"fallback": "arcticons:keikyu-store",
	});
}

export default Component;

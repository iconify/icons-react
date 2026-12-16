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
		"content": `<style>.bgp_7bwir {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M19.132 3.08C7.578 5.755.382 17.292 3.06 28.847A21.48 21.48 0 0 0 19.132 44.92m9.734.001c11.555-2.676 18.752-14.213 16.075-25.767A21.48 21.48 0 0 0 28.866 3.079");
}
</style><path class="bgp_7bwir"/>`,
		"fallback": "arcticons:rustdesk-alt",
	});
}

export default Component;

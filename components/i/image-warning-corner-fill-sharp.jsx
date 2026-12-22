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
		"content": `<style>.efmpsebjm {
  fill: currentColor;
  d: path("M16.633 12.327a1 1 0 0 0-1.394.02L13 14.586l-4.293-4.293a1 1 0 0 0-1.414 0L2 15.586V3a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v9.347a1 1 0 0 1-1.749.662a3.02 3.02 0 0 0-3.618-.682m-5.475-5.106a2 2 0 1 0 3.684 1.558a2 2 0 0 0-3.684-1.558m2.503 9.561a.94.94 0 0 1 1.315.67q.005.019.024.02V21a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-2.676a1 1 0 0 0 .293-.203L8 12.414l4.293 4.293A1 1 0 0 0 13 17h.003c.229-.001.451-.08.629-.225a.03.03 0 0 0 .029.007M19 15v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="efmpsebjm"/>`,
		"fallback": "coolicons:image-warning-corner-fill-sharp",
	});
}

export default Component;

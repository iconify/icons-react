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
		"content": `<style>.eg2o96fqe {
  fill: currentColor;
  d: path("M3 2h4a1 1 0 0 1 0 2H5.414l4.293 4.293a.999.999 0 1 1-1.414 1.414L4 5.414V7a1 1 0 0 1-2 0V3a1 1 0 0 1 1-1m19 1v4a1 1 0 0 1-2 0V5.414l-4.293 4.293a.999.999 0 1 1-1.414-1.414L18.586 4H17a1 1 0 0 1 0-2h4a.997.997 0 0 1 1 1M2 21v-4a1 1 0 0 1 2 0v1.586l4.293-4.293a.999.999 0 1 1 1.414 1.414L5.414 20H7a1 1 0 0 1 0 2H3a.997.997 0 0 1-1-1m18.999 1H17a1 1 0 0 1 0-2h1.586l-4.293-4.293a.999.999 0 1 1 1.414-1.414L20 18.586V17a1 1 0 0 1 2 0v4a1 1 0 0 1-1 1Z");
}
</style><path class="eg2o96fqe"/>`,
		"fallback": "coolicons:expand-alt-fill-sharp",
	});
}

export default Component;

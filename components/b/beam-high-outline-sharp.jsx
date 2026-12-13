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
		"content": `<style>.yx2xsbcwu {
  fill: currentColor;
  d: path("M18.565 8.135q-.436-1.933-1.124-3.031L5 9.527v4.927l12.44 4.442q.689-1.117 1.124-3.04T19 12t-.436-3.866M20 12q0 2.494-.587 4.656t-1.607 3.442L4 15.162V8.819l13.806-4.917q1.019 1.28 1.607 3.442T20 12M5 9.527v4.927z");
}
</style><path class="yx2xsbcwu"/>`,
		"fallback": "material-symbols-light:beam-high-outline-sharp",
	});
}

export default Component;

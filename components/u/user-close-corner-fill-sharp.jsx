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
		"content": `<style>.pal7-3bcp {
  fill: currentColor;
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m9 13.004c-.002.251.029.504.09.747A1 1 0 0 1 12.121 22H3a1 1 0 0 1-1-1a7 7 0 0 1 .938-3.499a7 7 0 0 1 9.561-2.564c.31.178.501.508.501.866V20Zm3.707-4.711L18 16.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414");
}
</style><path class="pal7-3bcp"/>`,
		"fallback": "coolicons:user-close-corner-fill-sharp",
	});
}

export default Component;

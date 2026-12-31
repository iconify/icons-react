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
		"content": `<style>.ixtljbccz {
  fill: currentColor;
  d: path("m3.707 1.293l19 19a.999.999 0 1 1-1.414 1.414l-3.494-3.493c-1.502 1.609-3.39 2.809-5.393 3.7a1 1 0 0 1-.812 0C6.495 19.647 3.001 15.712 3 10V6a1 1 0 0 1 1-1q.285 0 .569-.017L2.293 2.707a.999.999 0 1 1 1.414-1.414m14.791 11.963L8.971 3.729q1.281-.66 2.429-1.529a1 1 0 0 1 1.2 0C14.754 3.815 17.262 4.999 20 5a1 1 0 0 1 1 1v4c0 1.645-.302 3.291-.953 4.805Z");
}
</style><path class="ixtljbccz"/>`,
		"fallback": "coolicons:shield-off-fill-sharp",
	});
}

export default Component;

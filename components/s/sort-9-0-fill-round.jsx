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
		"content": `<style>.lxb_5hbsn {
  fill: currentColor;
  d: path("M3.293 17.707a.999.999 0 1 1 1.414-1.414L6 17.586V4a1 1 0 0 1 2 0v13.586l1.293-1.293a.999.999 0 1 1 1.414 1.414l-3 3a1 1 0 0 1-1.414 0Zm13.374-8.725A3 3 0 1 1 20 6a5.9 5.9 0 0 1-.633 2.683A5.9 5.9 0 0 1 17.6 10.8a1.002 1.002 0 0 1-1.593-.68a1 1 0 0 1 .393-.92q.138-.104.267-.218m1.04-3.689a.999.999 0 1 0-1.414 1.414a.999.999 0 1 0 1.414-1.414M14 16a3 3 0 1 1 6 0v2a3 3 0 1 1-6 0Zm2 0v2a1 1 0 0 0 2 0v-2a1 1 0 0 0-2 0");
}
</style><path class="lxb_5hbsn"/>`,
		"fallback": "coolicons:sort-9-0-fill-round",
	});
}

export default Component;

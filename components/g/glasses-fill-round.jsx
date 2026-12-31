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
		"content": `<style>.nfmq96puu {
  fill: currentColor;
  d: path("m2.132 13.851l1.557-7.464A3 3 0 0 1 6.626 4H8a1 1 0 0 1 0 2H6.626a1 1 0 0 0-.979.796L4.88 10.47A5.004 5.004 0 0 1 11.901 14h.198a5.007 5.007 0 0 1 7.021-3.53l-.767-3.674A1 1 0 0 0 17.374 6H16a1 1 0 0 1 0-2h1.374a3 3 0 0 1 2.937 2.387l1.557 7.464a5 5 0 0 1-6.403 5.907A5 5 0 0 1 12.099 16h-.198a5.002 5.002 0 1 1-9.769-2.149");
}
</style><path class="nfmq96puu"/>`,
		"fallback": "coolicons:glasses-fill-round",
	});
}

export default Component;

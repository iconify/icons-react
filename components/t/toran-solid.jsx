import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k_opqwueh.css';
import '../../css/a/a9tic6bhm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k_opqwueh wm-k"/><path class="a9tic6bhm wm-a"/></g>`,
		"fallback": "withicons:toran-solid",
	});
}

export default Component;

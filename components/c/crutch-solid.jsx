import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/diwa51c9a.css';
import '../../css/h/h68qsrbmr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="diwa51c9a wm-k"/><path class="h68qsrbmr wm-a"/></g>`,
		"fallback": "withicons:crutch-solid",
	});
}

export default Component;

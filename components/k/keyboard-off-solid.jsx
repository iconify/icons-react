import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r141nl75y.css';
import '../../css/a/a245uxbjt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r141nl75y wm-k"/><path class="a245uxbjt wm-s"/></g>`,
		"fallback": "withicons:keyboard-off-solid",
	});
}

export default Component;

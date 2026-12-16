import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ugk9a1boo.css';
import '../../css/f/f94u40bnh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ugk9a1boo wm-k"/><path class="f94u40bnh wm-a"/></g>`,
		"fallback": "withicons:wreath-solid",
	});
}

export default Component;

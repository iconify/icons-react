import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ax9gu8bkq.css';
import '../../css/z/znzhb7d6e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ax9gu8bkq secondary"/><path class="primary znzhb7d6e"/></g>`,
		"fallback": "iconaut:drawbar-trailer-duotone",
	});
}

export default Component;

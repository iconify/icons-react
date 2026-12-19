import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ujfethb6w.css';
import '../../css/q/qo03vg9hl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ujfethb6w"/><path class="qo03vg9hl"/></g>`,
		"fallback": "fmicon:messages-bold",
	});
}

export default Component;

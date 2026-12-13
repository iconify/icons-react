import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xdjs5-y_n.css';
import '../../css/j/jkx3yqdvr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary xdjs5-y_n"/><path class="jkx3yqdvr primary"/></g>`,
		"fallback": "iconaut:moonrise-duotone",
	});
}

export default Component;

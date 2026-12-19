import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q01io_0oy.css';
import '../../css/s/szhxe8alw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="q01io_0oy"/><path class="szhxe8alw"/></g>`,
		"fallback": "fmicon:clipboard-text-bold",
	});
}

export default Component;

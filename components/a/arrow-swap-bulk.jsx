import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u9c7lsb8x.css';
import '../../css/j/jlck6bb3e.css';
import '../../css/u/uuhgkibve.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u9c7lsb8x"/><path class="jlck6bb3e"/><path class="uuhgkibve"/></g>`,
		"fallback": "fmicon:arrow-swap-bulk",
	});
}

export default Component;

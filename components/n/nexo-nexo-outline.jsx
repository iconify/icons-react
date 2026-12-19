import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i67cy1bog.css';
import '../../css/i/i7zlylbqn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i67cy1bog"/><path class="i7zlylbqn"/></g>`,
		"fallback": "fmicon:nexo-nexo-outline",
	});
}

export default Component;

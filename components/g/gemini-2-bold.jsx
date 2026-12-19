import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xeekd7qiu.css';
import '../../css/e/eunvl0gnt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xeekd7qiu"/><path class="eunvl0gnt"/></g>`,
		"fallback": "fmicon:gemini-2-bold",
	});
}

export default Component;

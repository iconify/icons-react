import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d54ysk9by.css';
import '../../css/g/gdhwahbmu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d54ysk9by"/><path class="gdhwahbmu"/></g>`,
		"fallback": "fmicon:next-bold",
	});
}

export default Component;

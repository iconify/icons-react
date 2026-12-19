import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t1d7s03eh.css';
import '../../css/z/zkbf0zbss.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t1d7s03eh"/><path class="zkbf0zbss"/></g>`,
		"fallback": "fmicon:arrow-2-bold",
	});
}

export default Component;

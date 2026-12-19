import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m-z8wqobp.css';
import '../../css/e/ezvsahj0r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="m-z8wqobp"/><path class="ezvsahj0r"/></g>`,
		"fallback": "fmicon:arrow-2-bulk",
	});
}

export default Component;

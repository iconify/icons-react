import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/otkw_yqcp.css';
import '../../css/b/b2q765b5z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="otkw_yqcp"/><path class="b2q765b5z"/></g>`,
		"fallback": "fmicon:arrow-left-bulk",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/ya_1b8hrl.css';
import '../../css/r/rq2-rtbms.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ya_1b8hrl"/><path class="rq2-rtbms"/></g>`,
		"fallback": "fmicon:auto-brightness-bold",
	});
}

export default Component;

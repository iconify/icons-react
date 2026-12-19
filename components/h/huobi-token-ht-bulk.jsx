import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yd4ga5mrf.css';
import '../../css/r/r5nagx7xo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yd4ga5mrf"/><path class="r5nagx7xo"/></g>`,
		"fallback": "fmicon:huobi-token-ht-bulk",
	});
}

export default Component;

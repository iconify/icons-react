import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/ryznnu6ph.css';
import '../../css/d/dvbf27byb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ryznnu6ph"/><path class="dvbf27byb"/></g>`,
		"fallback": "fmicon:ticket-bulk",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/d/d3m_21b9n.css';
import '../../css/s/s5eggcbjs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="d3m_21b9n"/><path class="s5eggcbjs"/></g>`,
		"fallback": "fmicon:quote-up-circle-bulk",
	});
}

export default Component;

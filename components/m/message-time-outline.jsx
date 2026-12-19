import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dg5pu0b3j.css';
import '../../css/h/h9ucw_b0u.css';
import '../../css/f/fea-6mn9b.css';
import '../../css/l/ljtrztbdy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dg5pu0b3j"/><path class="h9ucw_b0u"/><path class="fea-6mn9b"/><path class="ljtrztbdy"/></g>`,
		"fallback": "fmicon:message-time-outline",
	});
}

export default Component;

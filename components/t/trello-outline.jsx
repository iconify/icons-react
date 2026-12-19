import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/w/wipy8sbwr.css';
import '../../css/c/ctkb7yb_q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="wipy8sbwr"/><path class="ctkb7yb_q"/></g>`,
		"fallback": "fmicon:trello-outline",
	});
}

export default Component;

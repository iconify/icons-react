import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/p/pjhj7rb0v.css';
import '../../css/e/erb8o1b_l.css';
import '../../css/x/xh3omoblk.css';
import '../../css/n/ng24iabuf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="pjhj7rb0v"/><path class="erb8o1b_l"/><path class="xh3omoblk"/><path class="ng24iabuf"/></g>`,
		"fallback": "matita:chart-bar-horizontal",
	});
}

export default Component;

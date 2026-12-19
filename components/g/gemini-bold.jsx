import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uzsu8ojkd.css';
import '../../css/t/tygm_bcjw.css';
import '../../css/v/ve_9tyjzz.css';
import '../../css/f/fyswgsbty.css';
import '../../css/d/d-i9iwjgx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="uzsu8ojkd"/><path class="tygm_bcjw"/><path class="ve_9tyjzz"/><path class="fyswgsbty"/><path class="d-i9iwjgx"/></g>`,
		"fallback": "fmicon:gemini-bold",
	});
}

export default Component;

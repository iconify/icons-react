import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qal_ipbwq.css';
import '../../css/x/x7w_abykk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qal_ipbwq"/><path class="x7w_abykk"/></g>`,
		"fallback": "withicons:arrow-big-left-duo",
	});
}

export default Component;

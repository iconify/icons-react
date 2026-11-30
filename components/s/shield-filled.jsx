import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l0sdepzth.css';
import '../../css/e/ezzhmbj5r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l0sdepzth"/><path class="ezzhmbj5r"/></g>`,
		"fallback": "kineticons:shield-filled",
	});
}

export default Component;

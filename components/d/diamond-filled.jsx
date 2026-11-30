import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xap-bg2mx.css';
import '../../css/e/e75q6ub4o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xap-bg2mx"/><path class="e75q6ub4o"/></g>`,
		"fallback": "kineticons:diamond-filled",
	});
}

export default Component;

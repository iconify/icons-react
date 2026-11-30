import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zistk-b0s.css';
import '../../css/o/ohjmc4f6f.css';
import '../../css/h/hgjyjobhk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zistk-b0s"/><path class="zistk-b0s"/><path class="ohjmc4f6f"/><path class="hgjyjobhk"/></g>`,
		"fallback": "kineticons:message-alert-duotone",
	});
}

export default Component;

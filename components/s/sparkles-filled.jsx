import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vmj6z7bqh.css';
import '../../css/y/yvyd3hb-g.css';
import '../../css/d/dfnyc8x4g.css';
import '../../css/k/kwwfpvb8j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vmj6z7bqh"/><path class="yvyd3hb-g"/><path class="dfnyc8x4g"/><path class="kwwfpvb8j"/></g>`,
		"fallback": "kineticons:sparkles-filled",
	});
}

export default Component;

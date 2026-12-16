import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q3rc1srvw.css';
import '../../css/s/sava3rbel.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="q3rc1srvw"/><path class="sava3rbel wm-s"/></g>`,
		"fallback": "withicons:folder-pen",
	});
}

export default Component;

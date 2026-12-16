import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q2nddvb4y.css';
import '../../css/u/uv8u97b6h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="q2nddvb4y"/><path class="uv8u97b6h wm-a"/></g>`,
		"fallback": "withicons:folder-input",
	});
}

export default Component;

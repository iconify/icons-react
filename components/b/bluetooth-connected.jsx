import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/qabh6cbvk.css';
import '../../css/n/nsdyqkb4w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="qabh6cbvk"/><path class="nsdyqkb4w"/></g>`,
		"fallback": "withicons-bauhaus:bluetooth-connected",
	});
}

export default Component;

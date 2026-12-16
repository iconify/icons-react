import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/d/d94do7e7x.css';
import '../../css/u/uq1ivsf4x.css';
import '../../css/y/yww0gjbev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="d94do7e7x"/><path class="uq1ivsf4x"/><path class="yww0gjbev"/></g>`,
		"fallback": "withicons-bauhaus:drafting-compass",
	});
}

export default Component;

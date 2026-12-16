import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/r/r7ozbypvi.css';
import '../../css/y/yf98y-bsg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="r7ozbypvi"/><path class="yf98y-bsg"/></g>`,
		"fallback": "withicons-bauhaus:message-square-more",
	});
}

export default Component;

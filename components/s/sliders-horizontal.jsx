import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/a/a55127bjb.css';
import '../../css/q/q2wk4vsoz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="a55127bjb wm-k"/><path class="q2wk4vsoz wm-a"/></g>`,
		"fallback": "withicons-bauhaus:sliders-horizontal",
	});
}

export default Component;

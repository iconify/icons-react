import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/h/hc7kko15j.css';
import '../../css/d/dimdjxbqk.css';
import '../../css/x/x5uyt7b4d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="hc7kko15j wm-k"/><path class="dimdjxbqk wm-a"/><path class="wm-s x5uyt7b4d"/></g>`,
		"fallback": "withicons-bauhaus:toaster",
	});
}

export default Component;

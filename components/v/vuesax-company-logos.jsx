import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/l/lt4oc8n2q.css';
import '../../css/f/fsxxrybyk.css';
import '../../css/h/h14_5bc1k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="lt4oc8n2q"/><path class="fsxxrybyk"/><path class="h14_5bc1k"/></g>`,
		"fallback": "fmicon:vuesax-company-logos",
	});
}

export default Component;

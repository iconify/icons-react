import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e99hiubds.css';
import '../../css/t/t9aaxfbgn.css';
import '../../css/n/nbib5l08z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="e99hiubds"/><path class="t9aaxfbgn"/><path class="nbib5l08z"/></g>`,
		"fallback": "kineticons:arrow-up-line",
	});
}

export default Component;

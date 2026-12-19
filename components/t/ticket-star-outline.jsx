import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vdoyy0bcu.css';
import '../../css/s/szuce50jo.css';
import '../../css/g/ge1fs9h9f.css';
import '../../css/m/mu-q1fhmd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vdoyy0bcu"/><path class="szuce50jo"/><path class="ge1fs9h9f"/><path class="mu-q1fhmd"/></g>`,
		"fallback": "fmicon:ticket-star-outline",
	});
}

export default Component;

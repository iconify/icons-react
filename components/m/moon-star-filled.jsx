import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/ouf-x7mgk.css';
import '../../css/w/w_w-chmtz.css';
import '../../css/r/rf9p1tfnt.css';
import '../../css/x/x-d3d5b2l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ouf-x7mgk"/><path class="w_w-chmtz"/><path class="rf9p1tfnt"/><path class="x-d3d5b2l"/></g>`,
		"fallback": "kineticons:moon-star-filled",
	});
}

export default Component;

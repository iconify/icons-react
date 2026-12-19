import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/hnlxabc_q.css';
import '../../css/y/ys9v__nww.css';
import '../../css/n/ntj1p2jgt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="hnlxabc_q"/><path class="ys9v__nww"/></g><path class="ntj1p2jgt"/></g>`,
		"fallback": "fmicon:heart-duotone",
	});
}

export default Component;

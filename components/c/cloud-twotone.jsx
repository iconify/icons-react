import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/s/sl5vt5blo.css';
import '../../css/s/s1lhljb_q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="sl5vt5blo"/><path class="s1lhljb_q"/></g>`,
		"fallback": "fmicon:cloud-twotone",
	});
}

export default Component;

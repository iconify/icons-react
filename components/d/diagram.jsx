import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/i/id4gool7d.css';
import '../../css/z/z0rkc85tk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="id4gool7d"/><path class="z0rkc85tk"/></g>`,
		"fallback": "fmicon:diagram",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/u/um2fuujok.css';
import '../../css/f/fe85c90co.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="um2fuujok"/><path class="fe85c90co"/></g>`,
		"fallback": "fmicon:js-twotone",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/w/wbdxz3boq.css';
import '../../css/b/bgn2402ta.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="wbdxz3boq"/><path class="bgn2402ta"/></g>`,
		"fallback": "fmicon:like-twotone",
	});
}

export default Component;

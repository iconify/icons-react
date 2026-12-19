import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/c/c-s4z5hxk.css';
import '../../css/y/ylax5-j2b.css';
import '../../css/d/dibtb6b1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="c-s4z5hxk"/><path class="ylax5-j2b"/><path class="dibtb6b1s"/></g>`,
		"fallback": "fmicon:tag-2",
	});
}

export default Component;

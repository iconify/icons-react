import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/p/pkei23b-q.css';
import '../../css/j/jsxmgtpdt.css';
import '../../css/u/uixc7cfhg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="pkei23b-q"/><path class="jsxmgtpdt"/><path class="uixc7cfhg"/></g>`,
		"fallback": "biskit:more-vertical",
	});
}

export default Component;

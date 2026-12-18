import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/b/b-a5jcb8u.css';
import '../../css/k/k6_ltbvij.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="b-a5jcb8u"/><path class="k6_ltbvij"/></g>`,
		"fallback": "biskit:send-3",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/w/war-pfbed.css';
import '../../css/v/vbjdnhbug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="war-pfbed"/><path class="vbjdnhbug"/></g>`,
		"fallback": "biskit:volume-low",
	});
}

export default Component;

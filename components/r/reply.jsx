import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/a/atar-ab5n.css';
import '../../css/f/facwgna4l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="atar-ab5n"/><path class="facwgna4l"/></g>`,
		"fallback": "biskit:reply",
	});
}

export default Component;

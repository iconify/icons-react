import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/e/ewsd_7trd.css';
import '../../css/c/clve3zbnh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="ewsd_7trd"/><path class="clve3zbnh"/></g>`,
		"fallback": "biskit:redo-2",
	});
}

export default Component;

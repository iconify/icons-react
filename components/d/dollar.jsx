import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/d/d0_840bjm.css';
import '../../css/p/pk-q7jblt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="d0_840bjm"/><path class="pk-q7jblt"/></g>`,
		"fallback": "biskit:dollar",
	});
}

export default Component;

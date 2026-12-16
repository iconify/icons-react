import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/r/rmjh9_cmy.css';
import '../../css/f/fd45p8brd.css';
import '../../css/n/nkp-eeb4l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="rmjh9_cmy"/><path class="fd45p8brd wm-a"/><path class="nkp-eeb4l wm-s"/></g>`,
		"fallback": "withicons:shopping-cart-x-solid",
	});
}

export default Component;

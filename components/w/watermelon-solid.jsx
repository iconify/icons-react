import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/d/d6ztt2bsh.css';
import '../../css/y/y2xnncbdv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="d6ztt2bsh"/><path class="wm-s y2xnncbdv"/></g>`,
		"fallback": "withicons:watermelon-solid",
	});
}

export default Component;

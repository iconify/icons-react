import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ij4gmt8wl.css';
import '../../css/m/mzltn1bsz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ij4gmt8wl secondary"/><path class="mzltn1bsz primary"/></g>`,
		"fallback": "iconaut:video-user-duotone",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w5s5gzzmg.css';
import '../../css/f/f6de6gbsb.css';
import '../../css/m/mt_eo0bxe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w5s5gzzmg"/><path class="f6de6gbsb"/><path class="mt_eo0bxe"/></g>`,
		"fallback": "fmicon:backward-15-seconds-bold",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f_s_whocm.css';
import '../../css/h/hv5_embkp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="f_s_whocm secondary"/><path class="hv5_embkp primary"/></g>`,
		"fallback": "iconaut:text-height-duotone",
	});
}

export default Component;

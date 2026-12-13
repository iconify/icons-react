import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u5w_aibks.css';
import '../../css/f/fws34zljz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary u5w_aibks"/><path class="fws34zljz primary"/></g>`,
		"fallback": "iconaut:nodejs-duotone",
	});
}

export default Component;

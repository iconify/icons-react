import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u6ddrct6c.css';
import '../../css/f/fcmoyqbmm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u6ddrct6c"/><path class="fcmoyqbmm"/></g>`,
		"fallback": "fmicon:lamp-bulk",
	});
}

export default Component;

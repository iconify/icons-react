import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/ydl_ig43f.css';
import '../../css/w/wn1o0eb6j.css';
import '../../css/h/hegybfbwn.css';
import '../../css/w/w40s51f_p.css';
import '../../css/x/x8gk90bok.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ydl_ig43f"/><path class="wn1o0eb6j"/><path class="hegybfbwn"/><path class="w40s51f_p"/><path class="x8gk90bok"/></g>`,
		"fallback": "fmicon:gameboy-bulk",
	});
}

export default Component;

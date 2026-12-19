import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/d/ddh2tylrh.css';
import '../../css/f/f53g510nh.css';
import '../../css/i/ipym-rfrv.css';
import '../../css/c/c6cwlpb-p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="ddh2tylrh"/><path class="f53g510nh"/><path class="ipym-rfrv"/><path class="c6cwlpb-p"/></g>`,
		"fallback": "fmicon:arrange-square-outline",
	});
}

export default Component;

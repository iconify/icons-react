import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/v/vx1iokbid.css';
import '../../css/f/f391v_3by.css';
import '../../css/h/hrsr2vsun.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="vx1iokbid"/><path class="f391v_3by"/><path class="hrsr2vsun"/></g>`,
		"fallback": "fmicon:xd-outline",
	});
}

export default Component;

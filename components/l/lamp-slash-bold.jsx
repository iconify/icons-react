import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tjto7-buv.css';
import '../../css/m/mxxtw3bpm.css';
import '../../css/t/t-uhgm0gb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tjto7-buv"/><path class="mxxtw3bpm"/><path class="t-uhgm0gb"/></g>`,
		"fallback": "fmicon:lamp-slash-bold",
	});
}

export default Component;

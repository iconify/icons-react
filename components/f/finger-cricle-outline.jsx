import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/muh2glplc.css';
import '../../css/t/ttf8vwbpq.css';
import '../../css/q/qwg57kboo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="muh2glplc"/><path class="ttf8vwbpq"/><path class="qwg57kboo"/></g>`,
		"fallback": "fmicon:finger-cricle-outline",
	});
}

export default Component;

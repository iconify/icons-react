import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wxfpqjbod.css';
import '../../css/m/moqcbwbfd.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wxfpqjbod"/><path class="moqcbwbfd"/><path class="muh2glplc"/></g>`,
		"fallback": "fmicon:link-circle-outline",
	});
}

export default Component;

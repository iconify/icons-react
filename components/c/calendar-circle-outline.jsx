import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/muh2glplc.css';
import '../../css/s/sg52v7nez.css';
import '../../css/c/cl9a4ewns.css';
import '../../css/p/pi4pvc2kr.css';
import '../../css/h/h142cv_cl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="muh2glplc"/><path class="sg52v7nez"/><path class="cl9a4ewns"/><path class="pi4pvc2kr"/><path class="h142cv_cl"/></g>`,
		"fallback": "fmicon:calendar-circle-outline",
	});
}

export default Component;

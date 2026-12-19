import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/muh2glplc.css';
import '../../css/z/z13ohc56m.css';
import '../../css/r/rouiw-lvs.css';
import '../../css/v/vuiml4bmd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="muh2glplc"/><path class="z13ohc56m"/><path class="rouiw-lvs"/><path class="vuiml4bmd"/></g>`,
		"fallback": "fmicon:spotify-outline",
	});
}

export default Component;

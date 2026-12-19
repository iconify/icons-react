import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/muh2glplc.css';
import '../../css/n/nr953gbyz.css';
import '../../css/h/hha1ldbru.css';
import '../../css/c/c0ai-fbxf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="muh2glplc"/><path class="nr953gbyz"/><path class="hha1ldbru"/><path class="c0ai-fbxf"/></g>`,
		"fallback": "fmicon:autonio-niox-outline",
	});
}

export default Component;

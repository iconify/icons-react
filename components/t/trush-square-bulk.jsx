import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tth3z9bhk.css';
import '../../css/b/bnd2k1bpu.css';
import '../../css/y/y2g_9fhjf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tth3z9bhk"/><path class="bnd2k1bpu"/><path class="y2g_9fhjf"/></g>`,
		"fallback": "fmicon:trush-square-bulk",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e69xxeidc.css';
import '../../css/c/c7dyvgcfl.css';
import '../../css/w/wef09x2se.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e69xxeidc"/><path class="c7dyvgcfl"/><path clip-rule="evenodd" class="wef09x2se"/></g>`,
		"fallback": "fmicon:favorite-chart-bulk",
	});
}

export default Component;

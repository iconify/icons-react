import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ucwaivfgl.css';
import '../../css/a/aidg_ybvy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ucwaivfgl"/><path class="aidg_ybvy"/></g>`,
		"fallback": "fmicon:forward-5-seconds-bulk",
	});
}

export default Component;

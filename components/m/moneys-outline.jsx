import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zhy3b2e-n.css';
import '../../css/y/yt8wlwbdo.css';
import '../../css/s/sj710-0gh.css';
import '../../css/o/o8wh2pbfa.css';
import '../../css/o/ofw6u82zm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zhy3b2e-n"/><path class="yt8wlwbdo"/><path class="sj710-0gh"/><path class="o8wh2pbfa"/><path class="ofw6u82zm"/></g>`,
		"fallback": "fmicon:moneys-outline",
	});
}

export default Component;

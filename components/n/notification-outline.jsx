import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sq8zu8bsw.css';
import '../../css/v/vvt_yr4cw.css';
import '../../css/z/zierkmxwh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="sq8zu8bsw"/><path class="vvt_yr4cw"/><path class="zierkmxwh"/></g>`,
		"fallback": "fmicon:notification-outline",
	});
}

export default Component;

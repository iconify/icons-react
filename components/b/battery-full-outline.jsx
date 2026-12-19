import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zxymiqw1x.css';
import '../../css/d/dvcea3bee.css';
import '../../css/w/wuus676cp.css';
import '../../css/k/k6eu-hsqd.css';
import '../../css/l/l8464acbv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zxymiqw1x"/><path class="dvcea3bee"/><path class="wuus676cp"/><path class="k6eu-hsqd"/><path class="l8464acbv"/></g>`,
		"fallback": "fmicon:battery-full-outline",
	});
}

export default Component;

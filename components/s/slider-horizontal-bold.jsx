import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yzhxbyxrb.css';
import '../../css/m/m4slbqlxr.css';
import '../../css/e/eezhpityo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yzhxbyxrb"/><path class="m4slbqlxr"/><path class="eezhpityo"/></g>`,
		"fallback": "fmicon:slider-horizontal-bold",
	});
}

export default Component;

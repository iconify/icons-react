import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o5rihubfz.css';
import '../../css/o/o5m5ppvmj.css';
import '../../css/u/u5wxm67-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="o5rihubfz"/><path class="o5m5ppvmj"/><path class="u5wxm67-j"/></g>`,
		"fallback": "fmicon:slider-horizontal-2-outline",
	});
}

export default Component;

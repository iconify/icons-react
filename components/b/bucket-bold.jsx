import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r4zu-pb_a.css';
import '../../css/v/v026g4akn.css';
import '../../css/q/qiyo2ub3k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r4zu-pb_a"/><path class="v026g4akn"/><path class="qiyo2ub3k"/></g>`,
		"fallback": "fmicon:bucket-bold",
	});
}

export default Component;

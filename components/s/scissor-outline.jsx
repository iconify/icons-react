import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lv-_d5b7i.css';
import '../../css/w/wvcbv69il.css';
import '../../css/e/e4_ovqbrh.css';
import '../../css/z/zlnomxbjq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lv-_d5b7i"/><path class="wvcbv69il"/><path class="e4_ovqbrh"/><path class="zlnomxbjq"/></g>`,
		"fallback": "fmicon:scissor-outline",
	});
}

export default Component;

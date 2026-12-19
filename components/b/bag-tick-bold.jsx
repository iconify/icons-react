import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/keto4qxtj.css';
import '../../css/n/n0fz8_b7i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="keto4qxtj"/><path class="n0fz8_b7i"/></g>`,
		"fallback": "fmicon:bag-tick-bold",
	});
}

export default Component;

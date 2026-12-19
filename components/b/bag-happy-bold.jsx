import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/keto4qxtj.css';
import '../../css/p/pwyd2z5qx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="keto4qxtj"/><path class="pwyd2z5qx"/></g>`,
		"fallback": "fmicon:bag-happy-bold",
	});
}

export default Component;

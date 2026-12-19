import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/keto4qxtj.css';
import '../../css/e/ejya0qrwx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="keto4qxtj"/><path class="ejya0qrwx"/></g>`,
		"fallback": "fmicon:bag-cross-bold",
	});
}

export default Component;

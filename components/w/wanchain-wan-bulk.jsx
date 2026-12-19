import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/i/ipp438bcn.css';
import '../../css/b/b9tw2cbdk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="ipp438bcn"/><path class="b9tw2cbdk"/></g>`,
		"fallback": "fmicon:wanchain-wan-bulk",
	});
}

export default Component;

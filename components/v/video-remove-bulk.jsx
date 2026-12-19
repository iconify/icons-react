import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gt_0d1bjn.css';
import '../../css/q/qzyum5-6f.css';
import '../../css/g/g5fo3rhkx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gt_0d1bjn"/><path class="qzyum5-6f"/><path class="g5fo3rhkx"/></g>`,
		"fallback": "fmicon:video-remove-bulk",
	});
}

export default Component;

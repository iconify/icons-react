import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/unvv9hbyo.css';
import '../../css/z/ztatgs_si.css';
import '../../css/e/e4huvq9ck.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="unvv9hbyo"/><path class="ztatgs_si"/><path class="e4huvq9ck"/></g>`,
		"fallback": "fmicon:shield-slash-bulk",
	});
}

export default Component;

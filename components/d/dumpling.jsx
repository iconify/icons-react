import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/y/y_48tybwt.css';
import '../../css/l/ln84477bd.css';
import '../../css/p/p4x3cubuq.css';
import '../../css/e/ep45xfboi.css';
import '../../css/r/rcvsywbbj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-shadow y_48tybwt"/><path class="ln84477bd"/><path class="p4x3cubuq"/><path class="ep45xfboi wm-shine"/><path class="rcvsywbbj"/></g>`,
		"fallback": "withicons-retro:dumpling",
	});
}

export default Component;

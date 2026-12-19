import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/j/jhcqyxb4k.css';
import '../../css/t/tsfws1acb.css';
import '../../css/t/tbdvsbxgc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="jhcqyxb4k"/><path class="tsfws1acb"/><path class="tbdvsbxgc"/></g>`,
		"fallback": "fmicon:spotify-bulk",
	});
}

export default Component;

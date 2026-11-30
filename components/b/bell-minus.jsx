import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qnls-0b9x.css';
import '../../css/x/x1cb4sb8r.css';
import '../../css/z/z7f10hs4z.css';
import '../../css/x/xwvlfs1oj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="qnls-0b9x"/><path class="x1cb4sb8r"/><path class="z7f10hs4z"/><path class="xwvlfs1oj"/></g>`,
		"fallback": "kubai-line:bell-minus",
	});
}

export default Component;

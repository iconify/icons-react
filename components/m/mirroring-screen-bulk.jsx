import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pzzffqeec.css';
import '../../css/k/kyw3-mbmh.css';
import '../../css/q/qipyot8lq.css';
import '../../css/d/dxu44qbae.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pzzffqeec"/><path class="kyw3-mbmh"/><path class="qipyot8lq"/><path class="dxu44qbae"/></g>`,
		"fallback": "fmicon:mirroring-screen-bulk",
	});
}

export default Component;

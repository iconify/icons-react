import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w-7eq0bwk.css';
import '../../css/v/v0qx2sbgo.css';
import '../../css/v/vwsnhtbks.css';
import '../../css/i/i58vyeb_g.css';
import '../../css/e/en_z84b8i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w-7eq0bwk"/><path class="v0qx2sbgo"/><path class="vwsnhtbks"/><path class="i58vyeb_g"/><path class="en_z84b8i"/></g>`,
		"fallback": "fmicon:gallery-slash-bulk",
	});
}

export default Component;

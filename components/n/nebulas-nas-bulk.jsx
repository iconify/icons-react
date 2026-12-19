import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/s/sh597ibqz.css';
import '../../css/i/icsh73pji.css';
import '../../css/w/wltvlofdg.css';
import '../../css/c/cm7gpebhg.css';
import '../../css/e/eznv9xb3v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="sh597ibqz"/><path class="icsh73pji"/><path class="wltvlofdg"/><path class="cm7gpebhg"/><path class="eznv9xb3v"/></g>`,
		"fallback": "fmicon:nebulas-nas-bulk",
	});
}

export default Component;

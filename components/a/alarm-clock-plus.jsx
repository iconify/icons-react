import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/b3bfkybmo.css';
import '../../css/d/d45l1ubbl.css';
import '../../css/o/o_adubbjn.css';
import '../../css/z/z6596dbqk.css';
import '../../css/d/dsr-3-bzv.css';
import '../../css/p/p-oel8bws.css';
import '../../css/k/knovgqb-v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="b3bfkybmo wm-shadow"/><path class="d45l1ubbl"/><path class="o_adubbjn"/><path class="z6596dbqk"/><path class="dsr-3-bzv"/><path class="p-oel8bws"/><path class="knovgqb-v wm-s"/></g>`,
		"fallback": "withicons-retro:alarm-clock-plus",
	});
}

export default Component;

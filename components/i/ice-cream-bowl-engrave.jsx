import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/utuddtb7j.css';
import '../../css/y/y95qhuy_l.css';
import '../../css/r/rbbcsvbox.css';
import '../../css/o/ou785qbjd.css';
import '../../css/m/mlrnwjczr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="utuddtb7j wm-k"/><path class="wm-a y95qhuy_l"/><path class="rbbcsvbox wm-shadow"/><path class="ou785qbjd wm-k"/><path class="mlrnwjczr wm-a"/></g>`,
		"fallback": "withicons:ice-cream-bowl-engrave",
	});
}

export default Component;

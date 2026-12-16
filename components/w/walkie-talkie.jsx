import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/a/ackhlgylr.css';
import '../../css/r/rbvvluoyq.css';
import '../../css/j/j2-3hev7r.css';
import '../../css/n/nh5tt3bev.css';
import '../../css/k/krk2p5bqd.css';
import '../../css/f/fshy8yxgv.css';
import '../../css/g/gatdgkvut.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGINyjEdHv" x1="10" x2="14" y1="1.51" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="ackhlgylr wm-k"/><path class="rbvvluoyq wm-a"/><path class="j2-3hev7r wm-deco"/><path class="nh5tt3bev wm-k"/><path fill="url(#SVGINyjEdHv)" class="krk2p5bqd wm-k"/><path class="fshy8yxgv wm-a"/><path class="gatdgkvut wm-shadow"/></g>`,
		"fallback": "withicons-valentine:walkie-talkie",
	});
}

export default Component;

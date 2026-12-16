import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/z/zk6nwbbtb.css';
import '../../css/q/qkr0fsgfu.css';
import '../../css/w/wby7wh3gq.css';
import '../../css/p/ped5tgb6y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGH854iddR" x1="10" x2="14" y1="2.5" y2="21.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="wm-k zk6nwbbtb"/><path fill="url(#SVGH854iddR)" class="qkr0fsgfu wm-k"/><path class="wby7wh3gq wm-shadow"/><path class="ped5tgb6y wm-shine"/></g>`,
		"fallback": "withicons-valentine:abacus",
	});
}

export default Component;

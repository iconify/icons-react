import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/f/fokn3iepj.css';
import '../../css/o/ob-z99bko.css';
import '../../css/k/kmtx3jbqd.css';
import '../../css/y/yi1xawb7z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGPQ6nGwMH" x1="10.25" x2="14.25" y1="2.01" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="fokn3iepj wm-k"/><path class="ob-z99bko wm-deco"/><path fill="url(#SVGPQ6nGwMH)" class="kmtx3jbqd wm-k"/><path class="wm-shadow yi1xawb7z"/></g>`,
		"fallback": "withicons-valentine:arrow-big-right",
	});
}

export default Component;

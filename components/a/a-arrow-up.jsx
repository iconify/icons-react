import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/d/dc8adpb5l.css';
import '../../css/f/flfabgbcx.css';
import '../../css/i/i2ox56ygk.css';
import '../../css/o/o1iwx1mtx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGRZNuvcjX" x1="10.25" x2="14.25" y1="4" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="dc8adpb5l wm-k"/><path class="flfabgbcx wm-deco"/><path fill="url(#SVGRZNuvcjX)" class="i2ox56ygk wm-k"/><path class="o1iwx1mtx wm-shadow"/></g>`,
		"fallback": "withicons-valentine:a-arrow-up",
	});
}

export default Component;

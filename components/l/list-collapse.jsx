import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/o/oaobgzbod.css';
import '../../css/k/kq3ziubua.css';
import '../../css/o/oxw3r9bvs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG2odD2dVo" x1="10.25" x2="14.25" y1="3.02" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="oaobgzbod wm-k"/><path class="kq3ziubua wm-deco"/><path fill="url(#SVG2odD2dVo)" class="oxw3r9bvs wm-k"/></g>`,
		"fallback": "withicons-valentine:list-collapse",
	});
}

export default Component;

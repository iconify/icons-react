import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/g/gtu5yltnf.css';
import '../../css/c/c3g6iu_-i.css';
import '../../css/h/hib0m_b9s.css';
import '../../css/a/a6q4fubfl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGhqTHFOcz" x1="10" x2="14" y1="4" y2="20" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="gtu5yltnf wm-k"/><path class="c3g6iu_-i wm-deco"/><path fill="url(#SVGhqTHFOcz)" class="hib0m_b9s wm-k"/><path class="a6q4fubfl wm-shadow"/></g>`,
		"fallback": "withicons-valentine:move-diagonal",
	});
}

export default Component;

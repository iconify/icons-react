import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/m/matjm2b1h.css';
import '../../css/y/yqdknkcku.css';
import '../../css/s/sxoh8nbri.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGxZql1bfq" x1="10" x2="14" y1="18.26" y2="20.75" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="matjm2b1h wm-k"/><path class="wm-deco yqdknkcku"/><path fill="url(#SVGxZql1bfq)" class="sxoh8nbri wm-k"/></g>`,
		"fallback": "withicons-valentine:signal-zero",
	});
}

export default Component;

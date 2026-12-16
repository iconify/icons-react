import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/x/xweot4b4x.css';
import '../../css/w/wwsyzbbbn.css';
import '../../css/e/e-swl4pdq.css';
import '../../css/u/uzugbacik.css';
import '../../css/g/ga1p9gghh.css';
import '../../css/s/s49pb4b2u.css';
import '../../css/g/gy5vs6buq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGINyjEdHv" x1="10" x2="14" y1="1.51" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="wm-k xweot4b4x"/><path class="wm-deco wwsyzbbbn"/><path class="e-swl4pdq wm-k"/><path fill="url(#SVGINyjEdHv)" class="uzugbacik wm-k"/><path class="ga1p9gghh wm-shadow"/><path class="s49pb4b2u wm-shine"/><path class="gy5vs6buq wm-shine"/></g>`,
		"fallback": "withicons-valentine:map-pin-house",
	});
}

export default Component;

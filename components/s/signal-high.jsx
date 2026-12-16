import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/w/w5rilnb1l.css';
import '../../css/n/n21nm4boo.css';
import '../../css/u/u2u4g6bne.css';
import '../../css/q/qyt8yjeno.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGQSAlKc3t" x1="9.87" x2="13.87" y1="7.5" y2="20.75" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="w5rilnb1l wm-k"/><path class="n21nm4boo wm-deco"/><path fill="url(#SVGQSAlKc3t)" class="u2u4g6bne wm-k"/><path class="qyt8yjeno wm-shadow"/></g>`,
		"fallback": "withicons-valentine:signal-high",
	});
}

export default Component;

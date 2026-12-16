import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/w/ws4-kkoaz.css';
import '../../css/s/si5qyvb2q.css';
import '../../css/p/p3a53nwoq.css';
import '../../css/p/pch0fcbiq.css';
import '../../css/w/wxofxjnap.css';
import '../../css/p/puce-kirs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGB5kjTd7Q" x1="10.03" x2="14.03" y1="4.5" y2="19.89" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="wm-k ws4-kkoaz"/><path class="si5qyvb2q wm-a"/><path class="p3a53nwoq wm-deco"/><path fill="url(#SVGB5kjTd7Q)" class="pch0fcbiq wm-k"/><path class="wm-a wxofxjnap"/><path class="puce-kirs wm-shadow"/></g>`,
		"fallback": "withicons-valentine:list-video",
	});
}

export default Component;

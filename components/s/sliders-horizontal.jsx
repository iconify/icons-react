import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/z/zt27l6l4b.css';
import '../../css/f/fz7tg7bti.css';
import '../../css/t/tc4hz4l9c.css';
import '../../css/i/iq29cp97m.css';
import '../../css/g/gpcr9kbiu.css';
import '../../css/n/nwhh2ubti.css';
import '../../css/x/x5a9vcyeb.css';
import '../../css/w/w9h5e0bxt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGH854iddR" x1="10" x2="14" y1="2.5" y2="21.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="wm-k zt27l6l4b"/><path class="fz7tg7bti wm-a"/><path class="tc4hz4l9c wm-deco"/><path fill="url(#SVGH854iddR)" class="iq29cp97m wm-k"/><path class="gpcr9kbiu wm-a"/><path class="nwhh2ubti wm-shadow"/><path class="wm-shine x5a9vcyeb"/><path class="w9h5e0bxt wm-shine"/></g>`,
		"fallback": "withicons-valentine:sliders-horizontal",
	});
}

export default Component;

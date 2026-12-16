import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/o/o4goti3df.css';
import '../../css/r/r8i2wqv8r.css';
import '../../css/k/k03f3x6xp.css';
import '../../css/x/xhkxddcqd.css';
import '../../css/s/syhn2tqci.css';
import '../../css/w/w3rjj3baq.css';
import '../../css/q/q8gst9bgu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGZhU8NwZS" cx="7.2" cy="7.13" r="25.62" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient></defs><path class="o4goti3df wm-shadow"/><path fill="url(#SVGZhU8NwZS)" class="r8i2wqv8r wm-k"/><path class="k03f3x6xp wm-k"/><path class="wm-k xhkxddcqd"/><path class="syhn2tqci wm-shine"/><path class="w3rjj3baq wm-s"/><path class="q8gst9bgu wm-s"/></g>`,
		"fallback": "withicons-rangoli:camera-plus",
	});
}

export default Component;

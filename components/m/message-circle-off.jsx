import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/r/ro2-b4bpa.css';
import '../../css/c/cpite-39t.css';
import '../../css/r/rhwddcyrq.css';
import '../../css/p/p7shhrbbj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGq9C8Ld2g" cx="7.42" cy="6.1" r="26.54" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient></defs><path class="ro2-b4bpa wm-shadow"/><path fill="url(#SVGq9C8Ld2g)" class="cpite-39t wm-k"/><path class="rhwddcyrq wm-shine"/><path class="p7shhrbbj wm-s"/></g>`,
		"fallback": "withicons-rangoli:message-circle-off",
	});
}

export default Component;

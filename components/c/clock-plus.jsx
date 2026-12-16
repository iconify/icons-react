import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/m/my1v-ebfe.css';
import '../../css/m/m-wb4moex.css';
import '../../css/c/cfht13bmt.css';
import '../../css/r/ru5a8eb0w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGssztEN0r" cx="7.42" cy="6.18" r="26.47" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient></defs><path class="my1v-ebfe wm-shadow"/><path fill="url(#SVGssztEN0r)" class="m-wb4moex wm-k"/><path class="cfht13bmt wm-shine"/><path class="ru5a8eb0w wm-s"/></g>`,
		"fallback": "withicons-rangoli:clock-plus",
	});
}

export default Component;

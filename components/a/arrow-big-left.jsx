import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/n/nfc2w2bus.css';
import '../../css/r/r5n4mzb7o.css';
import '../../css/u/udik3ie5x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGHhiF7byy" cx="7.28" cy="6.46" r="25.52" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient></defs><path class="nfc2w2bus wm-shadow"/><path fill="url(#SVGHhiF7byy)" class="r5n4mzb7o wm-k"/><path class="udik3ie5x wm-shine"/></g>`,
		"fallback": "withicons-rangoli:arrow-big-left",
	});
}

export default Component;

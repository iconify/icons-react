import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/k/kz28ehb_j.css';
import '../../css/a/a887lccaa.css';
import '../../css/j/j9jr-lx3a.css';
import '../../css/t/tbizbrb7g.css';
import '../../css/w/wps6igb5b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGFXzhPeEy" x1="10" x2="14" y1="1.52" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="kz28ehb_j wm-k"/><path class="a887lccaa wm-deco"/><path fill="url(#SVGFXzhPeEy)" class="j9jr-lx3a wm-k"/><path class="tbizbrb7g wm-shadow"/><path class="wm-shine wps6igb5b"/></g>`,
		"fallback": "withicons-valentine:person-walking",
	});
}

export default Component;

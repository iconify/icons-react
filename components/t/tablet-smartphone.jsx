import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/s/sfx89pbpy.css';
import '../../css/y/y32cw8k1q.css';
import '../../css/i/itidqhb8g.css';
import '../../css/i/i4rpsbbkd.css';
import '../../css/w/w6syazbla.css';
import '../../css/h/hlja3db0z.css';
import '../../css/d/d6y0lp67r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGXCy6ndkR" x1="9" x2="15" y1="2" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGXCy6ndkR)" class="sfx89pbpy"/><path class="wm-a y32cw8k1q"/><path class="itidqhb8g wm-shine"/><path class="i4rpsbbkd wm-shine"/><path class="w6syazbla wm-shine"/><path class="hlja3db0z wm-shine"/><path class="d6y0lp67r wm-shine"/></g>`,
		"fallback": "withicons-utsav:tablet-smartphone",
	});
}

export default Component;

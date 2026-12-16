import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/b/blq-gzbka.css';
import '../../css/j/jc5edoz2i.css';
import '../../css/x/x-uhlebfc.css';
import '../../css/h/h-258lkfm.css';
import '../../css/x/xclrt1s_v.css';
import '../../css/w/wrw8jr1fo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGma61DdJq" cx="7.86" cy="6.58" r="23.49" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGDCUexbkg" x1="4" x2="20" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="blq-gzbka wm-shadow"/><path fill="url(#SVGma61DdJq)" class="jc5edoz2i wm-k"/><path fill="url(#SVGDCUexbkg)" class="wm-a x-uhlebfc"/><path class="h-258lkfm wm-shine"/><path class="wm-deco xclrt1s_v"/><path class="wm-deco wrw8jr1fo"/></g>`,
		"fallback": "withicons-rangoli:chart-radar",
	});
}

export default Component;

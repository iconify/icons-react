import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/c/ceyw_kb7f.css';
import '../../css/p/pvag3c5ri.css';
import '../../css/y/y5-ya_rke.css';
import '../../css/p/p8c_a8big.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGPtBSEdWF" x1="10" x2="14" y1="2" y2="22.49" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="ceyw_kb7f wm-k"/><path class="pvag3c5ri wm-deco"/><path fill="url(#SVGPtBSEdWF)" class="wm-k y5-ya_rke"/><path class="p8c_a8big wm-shadow"/></g>`,
		"fallback": "withicons-valentine:arrow-big-down",
	});
}

export default Component;

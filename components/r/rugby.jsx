import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/d/dtad7xbta.css';
import '../../css/o/oogc8ib8g.css';
import '../../css/u/uc9f5eb7b.css';
import '../../css/e/eybf7wbzc.css';
import '../../css/e/epedck6bc.css';
import '../../css/y/ypz2dq08i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG2ywAgewJ" x1="10" x2="14" y1="2.98" y2="21.02" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="dtad7xbta wm-k"/><path class="oogc8ib8g wm-deco"/><path fill="url(#SVG2ywAgewJ)" class="uc9f5eb7b wm-k"/><path class="eybf7wbzc wm-shadow"/><path class="epedck6bc wm-shine"/><path class="wm-shine ypz2dq08i"/></g>`,
		"fallback": "withicons-valentine:rugby",
	});
}

export default Component;

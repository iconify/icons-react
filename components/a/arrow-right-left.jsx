import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pnjr8_b7e.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vkghwac4g.css';
import '../../css/a/a937s988w.css';
import '../../css/p/pkunsybnc.css';
import '../../css/x/xw7n-32vl.css';
import '../../css/q/q-o2k-fzm.css';
import '../../css/i/io24kwb-p.css';
import '../../css/m/mpftn4byy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGdNxJfcos" x1="2.1" x2="21.9" y1="2.6" y2="21.4" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient><linearGradient id="SVGbFX54fzr" x1="1.9" x2="22.1" y1="6.4" y2="17.6" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient></defs><path class="pkunsybnc wm-a"/><path fill="url(#SVGdNxJfcos)" class="wm-a xw7n-32vl"/><path class="q-o2k-fzm wm-k"/><path class="io24kwb-p wm-k"/><path fill="url(#SVGbFX54fzr)" class="mpftn4byy wm-k"/></g>`,
		"fallback": "withicons-suite:arrow-right-left",
	});
}

export default Component;

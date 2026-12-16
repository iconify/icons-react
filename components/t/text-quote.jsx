import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pnjr8_b7e.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vkghwac4g.css';
import '../../css/a/a937s988w.css';
import '../../css/f/f1spyi7lj.css';
import '../../css/m/mm1n11dec.css';
import '../../css/v/v8bylhd-l.css';
import '../../css/e/eyetuh35b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGWh8TydNh" x1="3.1" x2="4.9" y1="4.1" y2="19.9" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient><linearGradient id="SVGNwWhzcHB" x1="8.9" x2="22.1" y1="4.9" y2="19.1" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient></defs><path class="f1spyi7lj wm-a"/><path fill="url(#SVGWh8TydNh)" class="mm1n11dec wm-a"/><path class="v8bylhd-l wm-k"/><path fill="url(#SVGNwWhzcHB)" class="eyetuh35b wm-k"/></g>`,
		"fallback": "withicons-suite:text-quote",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pnjr8_b7e.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vkghwac4g.css';
import '../../css/a/a937s988w.css';
import '../../css/y/yq_9bgilr.css';
import '../../css/k/kz_hr6b2h.css';
import '../../css/e/eclsolm0h.css';
import '../../css/n/nnut33bvl.css';
import '../../css/v/vpawgxbjl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGwGKZmdxs" x1="15.6" x2="21.4" y1="5.1" y2="18.9" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient><linearGradient id="SVGjTXWacEg" x1="1.9" x2="21.6" y1="4.4" y2="19.6" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient></defs><path class="wm-a yq_9bgilr"/><path fill="url(#SVGwGKZmdxs)" class="kz_hr6b2h wm-a"/><path class="eclsolm0h wm-k"/><path class="nnut33bvl wm-k"/><path fill="url(#SVGjTXWacEg)" class="vpawgxbjl wm-k"/></g>`,
		"fallback": "withicons-suite:trending-up-down",
	});
}

export default Component;

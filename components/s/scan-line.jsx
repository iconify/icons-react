import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pnjr8_b7e.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vkghwac4g.css';
import '../../css/a/a937s988w.css';
import '../../css/f/fdd1tabjk.css';
import '../../css/n/n37ki5sfc.css';
import '../../css/d/d5k52v8qj.css';
import '../../css/q/q9wltc9ea.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGyQEnQLGS" x1="1.1" x2="22.9" y1="11.1" y2="12.9" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient><linearGradient id="SVGvfR8Bc2Q" x1="1.9" x2="22.1" y1="1.9" y2="22.1" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient></defs><path class="fdd1tabjk wm-a"/><path fill="url(#SVGyQEnQLGS)" class="n37ki5sfc wm-a"/><path class="d5k52v8qj wm-k"/><path fill="url(#SVGvfR8Bc2Q)" class="q9wltc9ea wm-k"/></g>`,
		"fallback": "withicons-suite:scan-line",
	});
}

export default Component;

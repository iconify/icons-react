import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/a/a5ke_q-oc.css';
import '../../css/u/ufhyd-bxp.css';
import '../../css/w/w-lejnrll.css';
import '../../css/y/y0j-o5owo.css';
import '../../css/k/k916ulrkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="a5ke_q-oc wm-shadow"/><path class="ufhyd-bxp wm-shadow"/><path class="w-lejnrll"/><path class="y0j-o5owo"/><path class="k916ulrkn"/></g>`,
		"fallback": "withicons-brutal:square-play",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/s/s7mhihbxx.css';
import '../../css/l/ldlkyo7wl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="s7mhihbxx"/><path class="ldlkyo7wl"/></g>`,
		"fallback": "fmicon:monero-xmr-twotone",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/dl3ard_ew.css';
import '../../css/e/ezvsahj0r.css';
import '../../css/t/tbjcf7byo.css';
import '../../css/w/wcovryb3e.css';
import '../../css/r/rbevymkqc.css';
import '../../css/d/di0u2k0pr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="dl3ard_ew"/><path class="ezvsahj0r"/></g><path class="tbjcf7byo"/><path class="wcovryb3e"/><path class="rbevymkqc"/><path class="di0u2k0pr"/></g>`,
		"fallback": "fmicon:arrow-2-duotone",
	});
}

export default Component;

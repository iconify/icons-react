import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/ltucckbhg.css';
import '../../css/r/ricmdxwbp.css';
import '../../css/o/od2rfnbhy.css';
import '../../css/i/ijy_ecc-e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path pathLength="100" class="ltucckbhg"/><path class="ricmdxwbp"/><path class="od2rfnbhy"/><path class="ijy_ecc-e"/></g>`,
		"fallback": "fmicon:dice-broken",
	});
}

export default Component;

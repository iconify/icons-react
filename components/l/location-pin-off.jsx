import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fdd7q9_qb.css';
import '../../css/n/nj5_1jday.css';
import '../../css/n/nrqhey-8k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="fdd7q9_qb"/><path class="nj5_1jday"/><path class="nrqhey-8k"/></g>`,
		"fallback": "biskit:location-pin-off",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/s/srcd9sb6i.css';
import '../../css/d/ddzaks8_u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="srcd9sb6i wm-k"/><path class="ddzaks8_u wm-a"/></g>`,
		"fallback": "withicons:rose-bouquet-solid",
	});
}

export default Component;
